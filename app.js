(()=>{var qh=0,_c=1,Zh=2;var yc=1,bo=2,ui=3,Mi=0,dn=1,rn=2,Ai=0,li=1,Qi=2,Mc=3,Sc=4,Yh=5,qi=100,Qh=101,$h=102,Jh=103,Kh=104,jh=200,eu=201,tu=202,nu=203,Xa=204,qa=205,iu=206,ru=207,su=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,wo=0,To=1,Co=2,or=3,Eo=4,Ao=5,Lo=6,Ro=7,Io=0,fu=1,du=2,Li=0,pu=1,mu=2,gu=3,vu=4,xu=5,_u=6,Po=7;var bc=300,gr=301,vr=302,Do=303,Uo=304,ea=306,Si=1e3,Wi=1001,Za=1002,In=1003,yu=1004;var ta=1005;var ei=1006,No=1007;var $i=1008;var Vn=1009,wc=1010,Tc=1011,ts=1012,Fo=1013,Ji=1014,ii=1015,ns=1016,Oo=1017,Bo=1018,is=1020,Cc=35902,Ec=35899,Ac=1021,Lc=1022,Zn=1023,Hr=1026,rs=1027,zo=1028,ko=1029,Rc=1030,Vo=1031;var Go=1033,na=33776,ia=33777,ra=33778,sa=33779,Ho=35840,Wo=35841,Xo=35842,qo=35843,Zo=36196,Yo=37492,Qo=37496,$o=37808,Jo=37809,Ko=37810,jo=37811,el=37812,tl=37813,nl=37814,il=37815,rl=37816,sl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,fl=36495,dl=36283,pl=36284,ml=36285,gl=36286;var Cs=2300,Ya=2301,Ha=2302,ac=2400,oc=2401,lc=2402;var Mu=3200,xr=3201;var vl=0,Su=1,Ri="",kt="srgb",lr="srgb-linear",Es="linear",Wt="srgb";var ar=7680;var cc=519,bu=512,wu=513,Tu=514,Ic=515,Cu=516,Eu=517,Au=518,Lu=519,hc=35044,aa=35048;var Pc="300 es",jn=2e3,As=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,Qa=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Xf(i,e){return(i%e+e)%e}function Dl(i,e,t){return(1-t)*i+t*e}function ms(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],v=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==v){let m=1-o,p=c*f+l*d+h*v+u*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let A=Math.sqrt(M),C=Math.atan2(A,p*S);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}let x=o*S;if(c=c*m+f*x,l=l*m+d*x,h=h*m+v*x,u=u*m+_*x,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],f=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+h*u+c*d-l*f,e[t+1]=c*v+h*f+l*u-o*d,e[t+2]=l*v+h*d+o*f-c*u,e[t+3]=h*v-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),f=c(n/2),d=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u+f*d*v;break;case"YZX":this._x=f*h*u+l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u-f*d*v;break;case"XZY":this._x=f*h*u-l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new F,mh=new Tn,yt=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],_=r[0],m=r[3],p=r[6],S=r[1],M=r[4],x=r[7],A=r[2],C=r[5],R=r[8];return s[0]=a*_+o*S+c*A,s[3]=a*m+o*M+c*C,s[6]=a*p+o*x+c*R,s[1]=l*_+h*S+u*A,s[4]=l*m+h*M+u*C,s[7]=l*p+h*x+u*R,s[2]=f*_+d*S+v*A,s[5]=f*m+d*M+v*C,s[8]=f*p+d*x+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,v=t*u+n*f+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(r*l-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=f*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new yt;function Dc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=Wr("canvas");return i.style.display="block",i}var gh={};function Xr(i){i in gh||(gh[i]=!0,console.warn(i))}function Iu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var vh=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Wt&&(r.r=yi(r.r),r.g=yi(r.g),r.b=yi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Wt&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?Es:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var Nt=qf();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Wr("canvas")),Ar.width=e.width,Ar.height=e.height;let r=Ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=yi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zf=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Fl(r[a].image)):s.push(Fl(r[a]))}else s=Fl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,Ol=new F,xn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wi,r=Wi,s=ei,a=$i,o=Zn,c=Vn,l=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ss(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=bc;xn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],v=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(d+1)/2,A=(p+1)/2,C=(h+f)/4,R=(u+_)/4,P=(v+m)/4;return M>x&&M>A?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=C/n,s=R/n):x>A?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=C/r,s=P/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=R/s,r=P/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(u-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new xn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ls=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(s,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),ya.subVectors(this.max,gs),Lr.subVectors(e.a,gs),Rr.subVectors(e.b,gs),Ir.subVectors(e.c,gs),Oi.subVectors(Rr,Lr),Bi.subVectors(Ir,Rr),nr.subVectors(Lr,Ir);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-nr.z,nr.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,nr.z,0,-nr.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-nr.y,nr.x,0];return!Bl(t,Lr,Rr,Ir,ya)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,Lr,Rr,Ir,ya))?!1:(Ma.crossVectors(Oi,Bi),t=[Ma.x,Ma.y,Ma.z],Bl(t,Lr,Rr,Ir,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,_a=new ci,Lr=new F,Rr=new F,Ir=new F,Oi=new F,Bi=new F,nr=new F,gs=new F,ya=new F,Ma=new F,ir=new F;function Bl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ir.fromArray(i,s);let o=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),c=e.dot(ir),l=t.dot(ir),h=n.dot(ir);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qf=new ci,vs=new F,zl=new F,wi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(zl)),this.expandByPoint(vs.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new F,kl=new F,Sa=new F,zi=new F,Vl=new F,ba=new F,Gl=new F,Zr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){kl.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(kl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),o=zi.dot(this.direction),c=-zi.dot(Sa),l=zi.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*c-o,f=a*o-c,v=s*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(kl).addScaledVector(Sa,f),d}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),r=gi.dot(gi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,r,s){Vl.subVectors(t,e),ba.subVectors(n,e),Gl.crossVectors(Vl,ba);let a=this.direction.dot(Gl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,e);let c=o*this.direction.dot(ba.crossVectors(zi,ba));if(c<0)return null;let l=o*this.direction.dot(Vl.cross(zi));if(l<0||c+l>a)return null;let h=-o*zi.dot(Gl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class i{constructor(e,t,n,r,s,a,o,c,l,h,u,f,d,v,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,u,f,d,v,_,m)}set(e,t,n,r,s,a,o,c,l,h,u,f,d,v,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+v*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=v+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,v=l*h,_=l*u;t[0]=f+_*o,t[4]=v*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,v=l*h,_=l*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=v*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=_-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+v,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*c,d=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,Jf)}lookAt(e,t,n){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ki.crossVectors(n,Un),ki.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ki.crossVectors(n,Un)),ki.normalize(),wa.crossVectors(Un,ki),r[0]=ki.x,r[4]=wa.x,r[8]=Un.x,r[1]=ki.y,r[5]=wa.y,r[9]=Un.y,r[2]=ki.z,r[6]=wa.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],_=n[6],m=n[10],p=n[14],S=n[3],M=n[7],x=n[11],A=n[15],C=r[0],R=r[4],P=r[8],w=r[12],T=r[1],I=r[5],W=r[9],O=r[13],U=r[2],X=r[6],G=r[10],Q=r[14],V=r[3],ne=r[7],fe=r[11],Le=r[15];return s[0]=a*C+o*T+c*U+l*V,s[4]=a*R+o*I+c*X+l*ne,s[8]=a*P+o*W+c*G+l*fe,s[12]=a*w+o*O+c*Q+l*Le,s[1]=h*C+u*T+f*U+d*V,s[5]=h*R+u*I+f*X+d*ne,s[9]=h*P+u*W+f*G+d*fe,s[13]=h*w+u*O+f*Q+d*Le,s[2]=v*C+_*T+m*U+p*V,s[6]=v*R+_*I+m*X+p*ne,s[10]=v*P+_*W+m*G+p*fe,s[14]=v*w+_*O+m*Q+p*Le,s[3]=S*C+M*T+x*U+A*V,s[7]=S*R+M*I+x*X+A*ne,s[11]=S*P+M*W+x*G+A*fe,s[15]=S*w+M*O+x*Q+A*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],_=e[7],m=e[11],p=e[15];return v*(+s*c*u-r*l*u-s*o*f+n*l*f+r*o*d-n*c*d)+_*(+t*c*d-t*l*f+s*a*f-r*a*d+r*l*h-s*c*h)+m*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*h-n*l*h)+p*(-r*o*h-t*c*u+t*o*f+r*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],_=e[13],m=e[14],p=e[15],S=u*m*l-_*f*l+_*c*d-o*m*d-u*c*p+o*f*p,M=v*f*l-h*m*l-v*c*d+a*m*d+h*c*p-a*f*p,x=h*_*l-v*u*l+v*o*d-a*_*d-h*o*p+a*u*p,A=v*u*c-h*_*c-v*o*f+a*_*f+h*o*m-a*u*m,C=t*S+n*M+r*x+s*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=S*R,e[1]=(_*f*s-u*m*s-_*r*d+n*m*d+u*r*p-n*f*p)*R,e[2]=(o*m*s-_*c*s+_*r*l-n*m*l-o*r*p+n*c*p)*R,e[3]=(u*c*s-o*f*s-u*r*l+n*f*l+o*r*d-n*c*d)*R,e[4]=M*R,e[5]=(h*m*s-v*f*s+v*r*d-t*m*d-h*r*p+t*f*p)*R,e[6]=(v*c*s-a*m*s-v*r*l+t*m*l+a*r*p-t*c*p)*R,e[7]=(a*f*s-h*c*s+h*r*l-t*f*l-a*r*d+t*c*d)*R,e[8]=x*R,e[9]=(v*u*s-h*_*s-v*n*d+t*_*d+h*n*p-t*u*p)*R,e[10]=(a*_*s-v*o*s+v*n*l-t*_*l-a*n*p+t*o*p)*R,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*d-t*o*d)*R,e[12]=A*R,e[13]=(h*_*r-v*u*r+v*n*f-t*_*f-h*n*m+t*u*m)*R,e[14]=(v*o*r-a*_*r-v*n*c+t*_*c+a*n*m-t*o*m)*R,e[15]=(a*u*r-h*o*r+h*n*c-t*u*c-a*n*f+t*o*f)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,v=s*u,_=a*h,m=a*u,p=o*u,S=c*l,M=c*h,x=c*u,A=n.x,C=n.y,R=n.z;return r[0]=(1-(_+p))*A,r[1]=(d+x)*A,r[2]=(v-M)*A,r[3]=0,r[4]=(d-x)*C,r[5]=(1-(f+p))*C,r[6]=(m+S)*C,r[7]=0,r[8]=(v+M)*R,r[9]=(m-S)*R,r[10]=(1-(f+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Pr.set(r[0],r[1],r[2]).length(),a=Pr.set(r[4],r[5],r[6]).length(),o=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);let l=1/s,h=1/a,u=1/o;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=jn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),v,_;if(c)v=s/(a-s),_=a*s/(a-s);else if(o===jn)v=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===As)v=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),v,_;if(c)v=1/(a-s),_=a/(a-s);else if(o===jn)v=-2/(a-s),_=-(a+s)/(a-s);else if(o===As)v=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pr=new F,Jn=new Lt,$f=new F(0,0,0),Jf=new F(1,1,1),ki=new F,wa=new F,Un=new F,_h=new Lt,yh=new Tn,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yh.setFromEuler(this),this.setFromQuaternion(yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kf=0,Mh=new F,Dr=new Tn,vi=new Lt,Ta=new F,xs=new F,jf=new F,ed=new Tn,Sh=new F(1,0,0),bh=new F(0,1,0),wh=new F(0,0,1),Th={type:"added"},td={type:"removed"},Ur={type:"childadded",child:null},Hl={type:"childremoved",child:null},_n=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new hn,n=new Tn,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new yt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Sh,e)}rotateY(e){return this.rotateOnAxis(bh,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return Mh.copy(e).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sh,e)}translateY(e){return this.translateOnAxis(bh,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(xs,Ta,this.up):vi.lookAt(Ta,xs,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(vi),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Th),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Th),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};_n.DEFAULT_UP=new F(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new F,xi=new F,Wl=new F,_i=new F,Nr=new F,Fr=new F,Ch=new F,Xl=new F,ql=new F,Zl=new F,Yl=new $t,Ql=new $t,$l=new $t,Hi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kn.subVectors(e,t),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kn.subVectors(r,t),xi.subVectors(n,t),Wl.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(xi),c=Kn.dot(Wl),l=xi.dot(xi),h=xi.dot(Wl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,v=(a*h-o*c)*f;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(o,_i.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Yl.setScalar(0),Ql.setScalar(0),$l.setScalar(0),Yl.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yl,s.x),a.addScaledVector(Ql,s.y),a.addScaledVector($l,s.z),a}static isFrontFacing(e,t,n,r){return Kn.subVectors(n,t),xi.subVectors(e,t),Kn.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Kn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Nr.subVectors(r,n),Fr.subVectors(s,n),Xl.subVectors(e,n);let c=Nr.dot(Xl),l=Fr.dot(Xl);if(c<=0&&l<=0)return t.copy(n);ql.subVectors(e,r);let h=Nr.dot(ql),u=Fr.dot(ql);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Nr,a);Zl.subVectors(e,s);let d=Nr.dot(Zl),v=Fr.dot(Zl);if(v>=0&&d<=v)return t.copy(s);let _=d*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Fr,o);let m=h*v-d*u;if(m<=0&&u-h>=0&&d-v>=0)return Ch.subVectors(s,r),o=(u-h)/(u-h+(d-v)),t.copy(r).addScaledVector(Ch,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(Nr,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=Xf(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Jl(a,s,e+1/3),this.g=Jl(a,s,e),this.b=Jl(a,s,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=kt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Nt.workingToColorSpace(Sn.copy(this),e),Math.round(Ct(Sn.r*255,0,255))*65536+Math.round(Ct(Sn.g*255,0,255))*256+Math.round(Ct(Sn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,r=Sn.g,s=Sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=kt){Nt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,r=Sn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ca);let n=Dl(Vi.h,Ca.h,t),r=Dl(Vi.s,Ca.s,t),s=Dl(Vi.l,Ca.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new je;je.NAMES=Pu;var nd=0,hi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=li,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ti=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new F,Ea=new Me,id=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),r=Ln(r,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hc&&(e.usage=this.usage),e}};var Rs=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Is=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},rd=0,Wn=new Lt,Kl=new _n,Or=new F,Nn=new ci,_s=new ci,vn=new F,Jt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dc(e)?Is:Rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Nn.min,_s.min),Nn.expandByPoint(vn),vn.addVectors(Nn.max,_s.max),Nn.expandByPoint(vn)):(Nn.expandByPoint(_s.min),Nn.expandByPoint(_s.max))}Nn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)vn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(vn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vn.fromBufferAttribute(o,l),c&&(Or.fromBufferAttribute(e,l),vn.add(Or)),r=Math.max(r,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new F,c[P]=new F;let l=new F,h=new F,u=new F,f=new Me,d=new Me,v=new Me,_=new F,m=new F;function p(P,w,T){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,w),v.fromBufferAttribute(s,T),h.sub(l),u.sub(l),d.sub(f),v.sub(f);let I=1/(d.x*v.y-v.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(I),o[P].add(_),o[w].add(_),o[T].add(_),c[P].add(m),c[w].add(m),c[T].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,w=S.length;P<w;++P){let T=S[P],I=T.start,W=T.count;for(let O=I,U=I+W;O<U;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new F,x=new F,A=new F,C=new F;function R(P){A.fromBufferAttribute(r,P),C.copy(A);let w=o[P];M.copy(w),M.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(C,w);let I=x.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,w=S.length;P<w;++P){let T=S[P],I=T.start,W=T.count;for(let O=I,U=I+W;O<U;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new F,s=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,v=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[v++]=l[d++]}return new Ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eh=new Lt,rr=new Zr,Aa=new wi,Ah=new F,La=new F,Ra=new F,Ia=new F,jl=new F,Pa=new F,Lh=new F,Da=new F,$e=class extends _n{constructor(e=new Jt,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Pa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(jl.fromBufferAttribute(u,e),a?Pa.addScaledVector(jl,h):Pa.addScaledVector(jl.sub(t),h))}t.add(Pa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),rr.copy(e.ray).recast(e.near),!(Aa.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Aa,Ah)===null||rr.origin.distanceToSquared(Ah)>(e.far-e.near)**2))&&(Eh.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],p=a[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,A=M;x<A;x+=3){let C=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);r=Ua(this,p,e,n,l,h,u,C,R,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=v,p=_;m<p;m+=3){let S=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);r=Ua(this,a,e,n,l,h,u,S,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],p=a[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,A=M;x<A;x+=3){let C=x,R=x+1,P=x+2;r=Ua(this,p,e,n,l,h,u,C,R,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=v,p=_;m<p;m+=3){let S=m,M=m+1,x=m+2;r=Ua(this,a,e,n,l,h,u,S,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function sd(i,e,t,n,r,s,a,o){let c;if(e.side===dn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Mi,o),c===null)return null;Da.copy(o),Da.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Da);return l<t.near||l>t.far?null:{distance:l,point:Da.clone(),object:i}}function Ua(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,La),i.getVertexPosition(c,Ra),i.getVertexPosition(l,Ia);let h=sd(i,e,t,n,La,Ra,Ia,Lh);if(h){let u=new F;Hi.getBarycoord(Lh,La,Ra,Ia,u),r&&(h.uv=Hi.getInterpolatedAttribute(r,o,c,l,u,new Me)),s&&(h.uv1=Hi.getInterpolatedAttribute(s,o,c,l,u,new Me)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Hi.getNormal(La,Ra,Ia,f.normal),h.face=f,h.barycoord=u}return h}var fn=class i extends Jt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function v(_,m,p,S,M,x,A,C,R,P,w){let T=x/R,I=A/P,W=x/2,O=A/2,U=C/2,X=R+1,G=P+1,Q=0,V=0,ne=new F;for(let fe=0;fe<G;fe++){let Le=fe*I-O;for(let q=0;q<X;q++){let _e=q*T-W;ne[_]=_e*S,ne[m]=Le*M,ne[p]=U,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[p]=C>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(q/R),u.push(1-fe/P),Q+=1}}for(let fe=0;fe<P;fe++)for(let Le=0;Le<R;Le++){let q=f+Le+X*fe,_e=f+Le+X*(fe+1),ze=f+(Le+1)+X*(fe+1),ae=f+(Le+1)+X*fe;c.push(q,_e,ae),c.push(_e,ze,ae),V+=6}o.addGroup(d,V,w),d+=V,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let r in n)e[r]=n[r]}return e}function ad(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Du={clone:_r,merge:wn},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ps=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new F,Rh=new Me,Ih=new Me,bn=class extends Ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Rh,Ih),t.subVectors(Ih,Rh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,zr=1,ja=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(Br,zr,e,t);r.layers=this.layers,this.add(r);let s=new bn(Br,zr,e,t);s.layers=this.layers,this.add(s);let a=new bn(Br,zr,e,t);a.layers=this.layers,this.add(a);let o=new bn(Br,zr,e,t);o.layers=this.layers,this.add(o);let c=new bn(Br,zr,e,t);c.layers=this.layers,this.add(c);let l=new bn(Br,zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ds=class extends xn{constructor(e=[],t=gr,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ds(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new fn(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ai});s.uniforms.tEquirect.value=t;let a=new $e(r,s),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=ei),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Dt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Us=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cr=class extends xn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=In,h=In,u,f){super(null,a,o,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new Lt,Ph=new Lt,Na=[],Dh=new ci,hd=new Lt,ys=new $e,Ms=new wi,Pn=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,hd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Dh.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Ms.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,kr),Ph.multiplyMatrices(n,kr),ys.matrixWorld=Ph,ys.raycast(e,Na);for(let a=0,o=Na.length;a<o;a++){let c=Na[a];c.instanceId=s,c.object=this,t.push(c)}Na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(r*this.count),r,this.count,zo,ii));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ec=new F,ud=new F,fd=new yt,oi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ec.subVectors(n,t).cross(ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fd.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new wi,dd=new Me(.5,.5),Fa=new F,$r=class{constructor(e=new oi,t=new oi,n=new oi,r=new oi,s=new oi,a=new oi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],v=s[8],_=s[9],m=s[10],p=s[11],S=s[12],M=s[13],x=s[14],A=s[15];if(r[0].setComponents(l-a,d-h,p-v,A-S).normalize(),r[1].setComponents(l+a,d+h,p+v,A+S).normalize(),r[2].setComponents(l+o,d+u,p+_,A+M).normalize(),r[3].setComponents(l-o,d-u,p-_,A-M).normalize(),n)r[4].setComponents(c,f,m,x).normalize(),r[5].setComponents(l-c,d-f,p-m,A-x).normalize();else if(r[4].setComponents(l-c,d-f,p-m,A-x).normalize(),t===jn)r[5].setComponents(l+c,d+f,p+m,A+x).normalize();else if(t===As)r[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=dd.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fa.x=r.normal.x>0?e.max.x:e.min.x,Fa.y=r.normal.y>0?e.max.y:e.min.y,Fa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hr=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},to=new F,no=new F,Uh=new Lt,Ss=new Zr,Oa=new wi,tc=new F,Nh=new F,io=class extends _n{constructor(e=new Jt,t=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)to.fromBufferAttribute(t,r-1),no.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=to.distanceTo(no);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=s,e.ray.intersectsSphere(Oa)===!1)return;Uh.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Uh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let _=d,m=v-1;_<m;_+=l){let p=h.getX(_),S=h.getX(_+1),M=Ba(this,e,Ss,c,p,S,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(v-1),m=h.getX(d),p=Ba(this,e,Ss,c,_,m,v-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=d,m=v-1;_<m;_+=l){let p=Ba(this,e,Ss,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ba(this,e,Ss,c,v-1,d,v-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ba(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(to.fromBufferAttribute(o,r),no.fromBufferAttribute(o,s),t.distanceSqToSegment(to,no,tc,Nh)>n)return;tc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(tc);if(!(l<e.near||l>e.far))return{distance:l,point:Nh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fh=new F,Oh=new F,ur=class extends io{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Fh.fromBufferAttribute(t,r),Oh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Fh.distanceTo(Oh);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cn=class extends xn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ns=class extends xn{constructor(e,t,n=Ji,r,s,a,o=In,c=In,l,h=Hr,u=1){if(h!==Hr&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fs=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var nn=class i extends Jt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],v=0,_=[],m=n/2,p=0;S(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function S(){let x=new F,A=new F,C=0,R=(t-e)/n;for(let P=0;P<=s;P++){let w=[],T=P/s,I=T*(t-e)+e;for(let W=0;W<=r;W++){let O=W/r,U=O*c+o,X=Math.sin(U),G=Math.cos(U);A.x=I*X,A.y=-T*n+m,A.z=I*G,u.push(A.x,A.y,A.z),x.set(X,R,G).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-T),w.push(v++)}_.push(w)}for(let P=0;P<r;P++)for(let w=0;w<s;w++){let T=_[w][P],I=_[w+1][P],W=_[w+1][P+1],O=_[w][P+1];(e>0||w!==0)&&(h.push(T,I,O),C+=3),(t>0||w!==s-1)&&(h.push(I,W,O),C+=3)}l.addGroup(p,C,0),p+=C}function M(x){let A=v,C=new Me,R=new F,P=0,w=x===!0?e:t,T=x===!0?1:-1;for(let W=1;W<=r;W++)u.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),v++;let I=v;for(let W=0;W<=r;W++){let U=W/r*c+o,X=Math.cos(U),G=Math.sin(U);R.x=w*G,R.y=m*T,R.z=w*X,u.push(R.x,R.y,R.z),f.push(0,T,0),C.x=X*.5+.5,C.y=G*.5*T+.5,d.push(C.x,C.y),v++}for(let W=0;W<r;W++){let O=A+W,U=I+W;x===!0?h.push(U,U+1,O):h.push(U+1,U,O),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ro=class i extends Jt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),l(n),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new F,x=new F,A=new F;for(let C=0;C<t.length;C+=3)d(t[C+0],M),d(t[C+1],x),d(t[C+2],A),c(M,x,A,S)}function c(S,M,x,A){let C=A+1,R=[];for(let P=0;P<=C;P++){R[P]=[];let w=S.clone().lerp(x,P/C),T=M.clone().lerp(x,P/C),I=C-P;for(let W=0;W<=I;W++)W===0&&P===C?R[P][W]=w:R[P][W]=w.clone().lerp(T,W/I)}for(let P=0;P<C;P++)for(let w=0;w<2*(C-P)-1;w++){let T=Math.floor(w/2);w%2===0?(f(R[P][T+1]),f(R[P+1][T]),f(R[P][T])):(f(R[P][T+1]),f(R[P+1][T+1]),f(R[P+1][T]))}}function l(S){let M=new F;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(S),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){let S=new F;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];let x=m(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;a.push(x,1-A)}v(),u()}function u(){for(let S=0;S<a.length;S+=6){let M=a[S+0],x=a[S+2],A=a[S+4],C=Math.max(M,x,A),R=Math.min(M,x,A);C>.9&&R<.1&&(M<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function d(S,M){let x=S*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function v(){let S=new F,M=new F,x=new F,A=new F,C=new Me,R=new Me,P=new Me;for(let w=0,T=0;w<s.length;w+=9,T+=6){S.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),C.set(a[T+0],a[T+1]),R.set(a[T+2],a[T+3]),P.set(a[T+4],a[T+5]),A.copy(S).add(M).add(x).divideScalar(3);let I=m(A);_(C,T+0,S,I),_(R,T+2,M,I),_(P,T+4,x,I)}}function _(S,M,x,A){A<0&&S.x===1&&(a[M]=S.x-1),x.x===0&&x.z===0&&(a[M]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Me:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],a=[],o=new F,c=new Lt;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new F)}s[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ct(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,v))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ct(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],d*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Jr=class extends Fn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},so=class extends Jr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let f=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var za=new F,nc=new Nc,ic=new Nc,rc=new Nc,ao=class extends Fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(za.subVectors(r[0],r[1]).add(r[0]),l=za);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(za.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),nc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,v,_,m),ic.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,v,_,m),rc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ic.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),rc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(nc.calc(c),ic.calc(c),rc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bh(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function pd(i,e){let t=1-i;return t*t*e}function md(i,e){return 2*(1-i)*i*e}function gd(i,e){return i*i*e}function ws(i,e,t,n){return pd(i,e)+md(i,t)+gd(i,n)}function vd(i,e){let t=1-i;return t*t*t*e}function xd(i,e){let t=1-i;return 3*t*t*i*e}function _d(i,e){return 3*(1-i)*i*i*e}function yd(i,e){return i*i*i*e}function Ts(i,e,t,n,r){return vd(i,e)+xd(i,t)+_d(i,n)+yd(i,r)}var Os=class extends Fn{constructor(e=new Me,t=new Me,n=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Me){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,r.x,s.x,a.x,o.x),Ts(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends Fn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,r.x,s.x,a.x,o.x),Ts(e,r.y,s.y,a.y,o.y),Ts(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bs=class extends Fn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends Fn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends Fn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ws(e,r.x,s.x,a.x),ws(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Fn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ws(e,r.x,s.x,a.x),ws(e,r.y,s.y,a.y),ws(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Bh(o,c.x,l.x,h.x,u.x),Bh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:so,CatmullRomCurve3:ao,CubicBezierCurve:Os,CubicBezierCurve3:oo,EllipseCurve:Jr,LineCurve:Bs,LineCurve3:lo,QuadraticBezierCurve:zs,QuadraticBezierCurve3:co,SplineCurve:ks}),ho=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new uc[r.type]().fromJSON(r))}return this}},On=class extends ho{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bs(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new zs(this.currentPoint.clone(),new Me(e,t),new Me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Os(this.currentPoint.clone(),new Me(e,t),new Me(n,r),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ks(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new Jr(e,t,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rn=class extends On{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new On().fromJSON(r))}return this}};function Md(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Uu(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=Cd(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let d=i[f],v=i[f+1];d<o&&(o=d),v<c&&(c=v),d>h&&(h=d),v>u&&(u=v)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Vs(s,a,t,o,c,l,0),a}function Uu(i,e,t,n,r){let s;if(r===Od(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=zh(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=zh(a/n|0,i[a],i[a+1],s);return s&&Kr(s,s.next)&&(Hs(s),s=s.next),s}function fr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Kr(t,t.next)||jt(t.prev,t,t.next)===0)){if(Hs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Id(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?bd(i,n,r,s):Sd(i)){e.push(c.i,i.i,l.i),Hs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=wd(fr(i),e),Vs(i,e,t,n,r,s,2)):a===2&&Td(i,e,t,n,r,s):Vs(fr(i),e,t,n,r,s,1);break}}}function Sd(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,s,a),u=Math.min(o,c,l),f=Math.max(r,s,a),d=Math.max(o,c,l),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&bs(r,o,s,c,a,l,v.x,v.y)&&jt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function bd(i,e,t,n){let r=i.prev,s=i,a=i.next;if(jt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,f=a.y,d=Math.min(o,c,l),v=Math.min(h,u,f),_=Math.max(o,c,l),m=Math.max(h,u,f),p=fc(d,v,e,t,n),S=fc(_,m,e,t,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=S;){if(M.x>=d&&M.x<=_&&M.y>=v&&M.y<=m&&M!==r&&M!==a&&bs(o,h,c,u,l,f,M.x,M.y)&&jt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=_&&x.y>=v&&x.y<=m&&x!==r&&x!==a&&bs(o,h,c,u,l,f,x.x,x.y)&&jt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=v&&M.y<=m&&M!==r&&M!==a&&bs(o,h,c,u,l,f,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=_&&x.y>=v&&x.y<=m&&x!==r&&x!==a&&bs(o,h,c,u,l,f,x.x,x.y)&&jt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Kr(n,r)&&Fu(n,t,t.next,r)&&Gs(n,r)&&Gs(r,n)&&(e.push(n.i,t.i,r.i),Hs(t),Hs(t.next),t=i=r),t=t.next}while(t!==i);return fr(t)}function Td(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ud(a,o)){let c=Ou(a,o);a=fr(a,a.next),c=fr(c,c.next),Vs(a,e,t,n,r,s,0),Vs(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Cd(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=Uu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Dd(l))}r.sort(Ed);for(let s=0;s<r.length;s++)t=Ad(r[s],t);return t}function Ed(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Ad(i,e){let t=Ld(i,e);if(!t)return e;let n=Ou(t,i);return fr(n,n.next),fr(t,t.next)}function Ld(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(Kr(i,t))return t;do{if(Kr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Nu(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Gs(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Rd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Rd(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function Id(i,e,t,n){let r=i;do r.z===0&&(r.z=fc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Pd(r)}function Pd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function fc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nu(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function bs(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Nu(i,e,t,n,r,s,a,o)}function Ud(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nd(i,e)&&(Gs(i,e)&&Gs(e,i)&&Fd(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||Kr(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Kr(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){let r=Va(jt(i,e,t)),s=Va(jt(i,e,n)),a=Va(jt(t,n,i)),o=Va(jt(t,n,e));return!!(r!==s&&a!==o||r===0&&ka(i,t,e)||s===0&&ka(i,n,e)||a===0&&ka(t,i,n)||o===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Va(i){return i>0?1:i<0?-1:0}function Nd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gs(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function Fd(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ou(i,e){let t=dc(i.i,i.x,i.y),n=dc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function zh(i,e,t,n){let r=dc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Od(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var pc=class{static triangulate(e,t,n=2){return Md(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];kh(e),Vh(n,e);let a=e.length;t.forEach(kh);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Vh(n,t[c]);let o=pc.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function kh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qn=class i extends Jt{constructor(e=new Rn([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Bd,M,x=!1,A,C,R,P;p&&(M=p.getSpacedPoints(h),x=!0,f=!1,A=p.computeFrenetFrames(h,!1),C=new F,R=new F,P=new F),f||(m=0,d=0,v=0,_=0);let w=o.extractPoints(l),T=w.shape,I=w.holes;if(!Xi.isClockWise(T)){T=T.reverse();for(let de=0,le=I.length;de<le;de++){let se=I[de];Xi.isClockWise(se)&&(I[de]=se.reverse())}}function O(de){let se=10000000000000001e-36,re=de[0];for(let Pe=1;Pe<=de.length;Pe++){let ge=Pe%de.length,Ae=de[ge],mt=Ae.x-re.x,dt=Ae.y-re.y,E=mt*mt+dt*dt,b=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(re.x),Math.abs(re.y)),H=se*b*b;if(E<=H){de.splice(ge,1),Pe--;continue}re=Ae}}O(T),I.forEach(O);let U=I.length,X=T;for(let de=0;de<U;de++){let le=I[de];T=T.concat(le)}function G(de,le,se){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(le,se)}let Q=T.length;function V(de,le,se){let re,Pe,ge,Ae=de.x-le.x,mt=de.y-le.y,dt=se.x-de.x,E=se.y-de.y,b=Ae*Ae+mt*mt,H=Ae*E-mt*dt;if(Math.abs(H)>Number.EPSILON){let K=Math.sqrt(b),pe=Math.sqrt(dt*dt+E*E),j=le.x-mt/K,rt=le.y+Ae/K,ve=se.x-E/pe,it=se.y+dt/pe,st=((ve-j)*E-(it-rt)*dt)/(Ae*E-mt*dt);re=j+Ae*st-de.x,Pe=rt+mt*st-de.y;let Ce=re*re+Pe*Pe;if(Ce<=2)return new Me(re,Pe);ge=Math.sqrt(Ce/2)}else{let K=!1;Ae>Number.EPSILON?dt>Number.EPSILON&&(K=!0):Ae<-Number.EPSILON?dt<-Number.EPSILON&&(K=!0):Math.sign(mt)===Math.sign(E)&&(K=!0),K?(re=-mt,Pe=Ae,ge=Math.sqrt(b)):(re=Ae,Pe=mt,ge=Math.sqrt(b/2))}return new Me(re/ge,Pe/ge)}let ne=[];for(let de=0,le=X.length,se=le-1,re=de+1;de<le;de++,se++,re++)se===le&&(se=0),re===le&&(re=0),ne[de]=V(X[de],X[se],X[re]);let fe=[],Le,q=ne.concat();for(let de=0,le=U;de<le;de++){let se=I[de];Le=[];for(let re=0,Pe=se.length,ge=Pe-1,Ae=re+1;re<Pe;re++,ge++,Ae++)ge===Pe&&(ge=0),Ae===Pe&&(Ae=0),Le[re]=V(se[re],se[ge],se[Ae]);fe.push(Le),q=q.concat(Le)}let _e;if(m===0)_e=Xi.triangulateShape(X,I);else{let de=[],le=[];for(let se=0;se<m;se++){let re=se/m,Pe=d*Math.cos(re*Math.PI/2),ge=v*Math.sin(re*Math.PI/2)+_;for(let Ae=0,mt=X.length;Ae<mt;Ae++){let dt=G(X[Ae],ne[Ae],ge);Je(dt.x,dt.y,-Pe),re===0&&de.push(dt)}for(let Ae=0,mt=U;Ae<mt;Ae++){let dt=I[Ae];Le=fe[Ae];let E=[];for(let b=0,H=dt.length;b<H;b++){let K=G(dt[b],Le[b],ge);Je(K.x,K.y,-Pe),re===0&&E.push(K)}re===0&&le.push(E)}}_e=Xi.triangulateShape(de,le)}let ze=_e.length,ae=v+_;for(let de=0;de<Q;de++){let le=f?G(T[de],q[de],ae):T[de];x?(R.copy(A.normals[0]).multiplyScalar(le.x),C.copy(A.binormals[0]).multiplyScalar(le.y),P.copy(M[0]).add(R).add(C),Je(P.x,P.y,P.z)):Je(le.x,le.y,0)}for(let de=1;de<=h;de++)for(let le=0;le<Q;le++){let se=f?G(T[le],q[le],ae):T[le];x?(R.copy(A.normals[de]).multiplyScalar(se.x),C.copy(A.binormals[de]).multiplyScalar(se.y),P.copy(M[de]).add(R).add(C),Je(P.x,P.y,P.z)):Je(se.x,se.y,u/h*de)}for(let de=m-1;de>=0;de--){let le=de/m,se=d*Math.cos(le*Math.PI/2),re=v*Math.sin(le*Math.PI/2)+_;for(let Pe=0,ge=X.length;Pe<ge;Pe++){let Ae=G(X[Pe],ne[Pe],re);Je(Ae.x,Ae.y,u+se)}for(let Pe=0,ge=I.length;Pe<ge;Pe++){let Ae=I[Pe];Le=fe[Pe];for(let mt=0,dt=Ae.length;mt<dt;mt++){let E=G(Ae[mt],Le[mt],re);x?Je(E.x,E.y+M[h-1].y,M[h-1].x+se):Je(E.x,E.y,u+se)}}}Z(),Y();function Z(){let de=r.length/3;if(f){let le=0,se=Q*le;for(let re=0;re<ze;re++){let Pe=_e[re];ke(Pe[2]+se,Pe[1]+se,Pe[0]+se)}le=h+m*2,se=Q*le;for(let re=0;re<ze;re++){let Pe=_e[re];ke(Pe[0]+se,Pe[1]+se,Pe[2]+se)}}else{for(let le=0;le<ze;le++){let se=_e[le];ke(se[2],se[1],se[0])}for(let le=0;le<ze;le++){let se=_e[le];ke(se[0]+Q*h,se[1]+Q*h,se[2]+Q*h)}}n.addGroup(de,r.length/3-de,0)}function Y(){let de=r.length/3,le=0;Ue(X,le),le+=X.length;for(let se=0,re=I.length;se<re;se++){let Pe=I[se];Ue(Pe,le),le+=Pe.length}n.addGroup(de,r.length/3-de,1)}function Ue(de,le){let se=de.length;for(;--se>=0;){let re=se,Pe=se-1;Pe<0&&(Pe=de.length-1);for(let ge=0,Ae=h+m*2;ge<Ae;ge++){let mt=Q*ge,dt=Q*(ge+1),E=le+re+mt,b=le+Pe+mt,H=le+Pe+dt,K=le+re+dt;pt(E,b,H,K)}}}function Je(de,le,se){c.push(de),c.push(le),c.push(se)}function ke(de,le,se){ut(de),ut(le),ut(se);let re=r.length/3,Pe=S.generateTopUV(n,r,re-3,re-2,re-1);D(Pe[0]),D(Pe[1]),D(Pe[2])}function pt(de,le,se,re){ut(de),ut(le),ut(re),ut(le),ut(se),ut(re);let Pe=r.length/3,ge=S.generateSideWallUV(n,r,Pe-6,Pe-3,Pe-2,Pe-1);D(ge[0]),D(ge[1]),D(ge[3]),D(ge[1]),D(ge[2]),D(ge[3])}function ut(de){r.push(c[de*3+0]),r.push(c[de*3+1]),r.push(c[de*3+2])}function D(de){s.push(de.x),s.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zd(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new uc[r.type]().fromJSON(r)),new i(n,e.options)}},Bd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new Me(s,a),new Me(o,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],v=e[r*3+2],_=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-u),new Me(f,1-v),new Me(_,1-p)]:[new Me(o,1-c),new Me(h,1-u),new Me(d,1-v),new Me(m,1-p)]}};function zd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ws=class i extends ro{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bn=class i extends Jt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new F,f=new Me,d=new F,v=new F,_=new F,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(v)}for(let S=0;S<=t;S++){let M=n+S*h*r,x=Math.sin(M),A=Math.cos(M);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*x,u.y=e[C].y,u.z=e[C].x*A,a.push(u.x,u.y,u.z),f.x=S/t,f.y=C/(e.length-1),o.push(f.x,f.y);let R=c[3*C+0]*x,P=c[3*C+1],w=c[3*C+0]*A;l.push(R,P,w)}}for(let S=0;S<t;S++)for(let M=0;M<e.length-1;M++){let x=M+S*e.length,A=x,C=x+e.length,R=x+e.length+1,P=x+1;s.push(A,C,P),s.push(R,P,C)}this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class i extends Jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=e/o,f=t/c,d=[],v=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*f-a;for(let M=0;M<l;M++){let x=M*u-s;v.push(x,-S,0),_.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let M=S+l*p,x=S+l*(p+1),A=S+1+l*(p+1),C=S+1+l*p;d.push(M,x,C),d.push(x,A,C)}this.setIndex(d),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ni=class i extends Jt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,f=new F,d=[],v=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],M=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let C=A/t;u.x=-e*Math.cos(r+C*s)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(r+C*s)*Math.sin(a+M*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let M=h[p][S+1],x=h[p][S],A=h[p+1][S],C=h[p+1][S+1];(p!==0||a>0)&&d.push(M,x,C),(p!==n-1||c<Math.PI)&&d.push(x,A,C)}this.setIndex(d),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class i extends Jt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let v=0;v<=r;v++){let _=v/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(v/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=r;v++){let _=(r+1)*d+v-1,m=(r+1)*(d-1)+v-1,p=(r+1)*(d-1)+v,S=(r+1)*d+v;a.push(_,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var En=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qs=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ei=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Zs=class extends hr{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ga(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:s=e,o=2*t-n;break;case lc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,c=2*n-t;break;case lc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),_=v*v,m=_*v,p=-f*m+2*f*_-f*v,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*v+1,M=(-1-d)*m+(1.5+d)*_+.5*v,x=d*m-d*_;for(let A=0;A!==o;++A)s[A]=p*a[h+A]+S*a[l+A]+M*a[c+A]+x*a[u+A];return s}},po=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},mo=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&kd(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ha,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let _=t[u+v];if(_!==t[f+v]||_!==t[d+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ya;var Zi=class extends kn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Cs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}};go.prototype.ValueTypeName="color";var vo=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}};vo.prototype.ValueTypeName="number";var xo=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Tn.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ys=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends kn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Cs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends kn{constructor(e,t,n,r){super(e,t,n,r)}};_o.prototype.ValueTypeName="vector";var Wa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],v=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bu=new yo,jr=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=new WeakMap,Mo=class extends jr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Wa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Vr.get(a);u===void 0&&(u=[],Vr.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Wr("img");function c(){h(),t&&t(this);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),Wa.remove(`image:${e}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let v=f[d];v.onError&&v.onError(u)}Vr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wa.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var pr=class extends jr{constructor(e){super(e)}load(e,t,n,r){let s=new xn,a=new Mo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Qs=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$s=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new Lt,Gh=new F,Hh=new F,mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mr=class extends Ps{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends mc{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Js=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var So=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fc="\\[\\]\\.:\\/",Vd=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",Gd="[^"+Fc.replace("\\.","")+"]",Hd=/((?:WC+[\/:])*)/.source.replace("WC",Oc),Wd=/(WCOD+)?/.source.replace("WCOD",Gd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),Zd=new RegExp("^"+Hd+Wd+Xd+qd+"$"),Yd=["material","materials","bones","map"],vc=class{constructor(e,t,n){let r=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Yd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=vc;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c2=new Float32Array(1);var Wh=new Lt,Ks=class{constructor(e,t,n=0,r=1/0){this.ray=new Zr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(e,t=!0,n=[]){return xc(e,this,n,t),n.sort(Xh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)xc(e[r],this,n,t);return n.sort(Xh),n}};function Xh(i,e){return i.distance-e.distance}function xc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)xc(s[a],e,t,!0)}}var js=class{constructor(){this.type="ShapePath",this.color=new je,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new On,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,a){return this.currentPath.bezierCurveTo(e,t,n,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let S=[];for(let M=0,x=p.length;M<x;M++){let A=p[M],C=new Rn;C.curves=A.curves,S.push(C)}return S}function n(p,S){let M=S.length,x=!1;for(let A=M-1,C=0;C<M;A=C++){let R=S[A],P=S[C],w=P.x-R.x,T=P.y-R.y;if(Math.abs(T)>Number.EPSILON){if(T<0&&(R=S[C],w=-w,P=S[A],T=-T),p.y<R.y||p.y>P.y)continue;if(p.y===R.y){if(p.x===R.x)return!0}else{let I=T*(p.x-R.x)-w*(p.y-R.y);if(I===0)return!0;if(I<0)continue;x=!x}}else{if(p.y!==R.y)continue;if(P.x<=p.x&&p.x<=R.x||R.x<=p.x&&p.x<=P.x)return!0}}return x}let r=Xi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,c,l=[];if(s.length===1)return o=s[0],c=new Rn,c.curves=o.curves,l.push(c),l;let h=!r(s[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],v=0,_;f[v]=void 0,d[v]=[];for(let p=0,S=s.length;p<S;p++)o=s[p],_=o.getPoints(),a=r(_),a=e?!a:a,a?(!h&&f[v]&&v++,f[v]={s:new Rn,p:_},f[v].s.curves=o.curves,h&&v++,d[v]=[]):d[v].push({h:o,p:_[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,S=0;for(let M=0,x=f.length;M<x;M++)u[M]=[];for(let M=0,x=f.length;M<x;M++){let A=d[M];for(let C=0;C<A.length;C++){let R=A[C],P=!0;for(let w=0;w<f.length;w++)n(R.p,f[w].p)&&(M!==w&&S++,P?(P=!1,u[w].push(R)):p=!0);P&&u[M].push(R)}}S>0&&p===!1&&(d=u)}let m;for(let p=0,S=f.length;p<S;p++){c=f[p].s,l.push(c),m=d[p];for(let M=0,x=m.length;M<x;M++)c.holes.push(m[M].h)}return l}};function Bc(i,e,t,n){let r=Qd(n);switch(t){case Ac:return i*e;case zo:return i*e/r.components*r.byteLength;case ko:return i*e/r.components*r.byteLength;case Rc:return i*e*2/r.components*r.byteLength;case Vo:return i*e*2/r.components*r.byteLength;case Lc:return i*e*3/r.components*r.byteLength;case Zn:return i*e*4/r.components*r.byteLength;case Go:return i*e*4/r.components*r.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Xo:return Math.max(i,8)*Math.max(e,8)/2;case Zo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qd(i){switch(i){case Vn:case wc:return{byteLength:1,components:1};case ts:case Tc:case ns:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case Ji:case Fo:case ii:return{byteLength:4,components:1};case Cc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){let v=u[f],_=u[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,up=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$p=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,F0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,um=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_m=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ym=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Em=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:Kd,alphahash_pars_fragment:jd,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:rp,aomap_pars_fragment:sp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:vp,color_pars_fragment:xp,color_pars_vertex:_p,color_vertex:yp,common:Mp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Lp,envmap_fragment:Rp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Pp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Qp,lights_physical_pars_fragment:$p,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:jp,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:r0,map_pars_fragment:s0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:v0,normal_pars_vertex:x0,normal_vertex:_0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:w0,opaque_fragment:T0,packing:C0,premultiplied_alpha_fragment:E0,project_vertex:A0,dithering_fragment:L0,dithering_pars_fragment:R0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:z0,skinnormal_vertex:k0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:H0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:q0,uv_pars_fragment:Z0,uv_pars_vertex:Y0,uv_vertex:Q0,worldpos_vertex:$0,background_vert:J0,background_frag:K0,backgroundCube_vert:j0,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:rm,distanceRGBA_vert:sm,distanceRGBA_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:dm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:vm,meshnormal_frag:xm,meshphong_vert:_m,meshphong_frag:ym,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Tm,points_frag:Cm,shadow_vert:Em,shadow_frag:Am,sprite_vert:Lm,sprite_frag:Rm},qe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},fi={basic:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new je(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new je(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:wn([qe.points,qe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:wn([qe.common,qe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:wn([qe.sprite,qe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:wn([qe.common,qe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:wn([qe.lights,qe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};fi.physical={uniforms:wn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var xl={r:0,b:0,g:0},yr=new hn,Im=new Lt;function Pm(i,e,t,n,r,s,a){let o=new je(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function v(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function _(M){let x=!1,A=v(M);A===null?p(o,c):A&&A.isColor&&(p(A,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){let A=v(x);A&&(A.isCubeTexture||A.mapping===ea)?(h===void 0&&(h=new $e(new fn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:_r(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),yr.copy(x.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(yr)),h.material.toneMapped=Nt.getTransfer(A.colorSpace)!==Wt,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new $e(new tn(2,2),new en({name:"BackgroundMaterial",uniforms:_r(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(A.colorSpace)!==Wt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(xl,Uc(i)),n.buffers.color.setClear(xl.r,xl.g,xl.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:_,addToRenderList:m,dispose:S}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(T,I,W,O,U){let X=!1,G=u(O,W,I);s!==G&&(s=G,l(s.object)),X=d(T,O,W,U),X&&v(T,O,W,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(T,I,W,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,I,W){let O=W.wireframe===!0,U=n[T.id];U===void 0&&(U={},n[T.id]=U);let X=U[I.id];X===void 0&&(X={},U[I.id]=X);let G=X[O];return G===void 0&&(G=f(c()),X[O]=G),G}function f(T){let I=[],W=[],O=[];for(let U=0;U<t;U++)I[U]=0,W[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:O,object:T,attributes:{},index:null}}function d(T,I,W,O){let U=s.attributes,X=I.attributes,G=0,Q=W.getAttributes();for(let V in Q)if(Q[V].location>=0){let fe=U[V],Le=X[V];if(Le===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Le=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Le=T.instanceColor)),fe===void 0||fe.attribute!==Le||Le&&fe.data!==Le.data)return!0;G++}return s.attributesNum!==G||s.index!==O}function v(T,I,W,O){let U={},X=I.attributes,G=0,Q=W.getAttributes();for(let V in Q)if(Q[V].location>=0){let fe=X[V];fe===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor));let Le={};Le.attribute=fe,fe&&fe.data&&(Le.data=fe.data),U[V]=Le,G++}s.attributes=U,s.attributesNum=G,s.index=O}function _(){let T=s.newAttributes;for(let I=0,W=T.length;I<W;I++)T[I]=0}function m(T){p(T,0)}function p(T,I){let W=s.newAttributes,O=s.enabledAttributes,U=s.attributeDivisors;W[T]=1,O[T]===0&&(i.enableVertexAttribArray(T),O[T]=1),U[T]!==I&&(i.vertexAttribDivisor(T,I),U[T]=I)}function S(){let T=s.newAttributes,I=s.enabledAttributes;for(let W=0,O=I.length;W<O;W++)I[W]!==T[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function M(T,I,W,O,U,X,G){G===!0?i.vertexAttribIPointer(T,I,W,U,X):i.vertexAttribPointer(T,I,W,O,U,X)}function x(T,I,W,O){_();let U=O.attributes,X=W.getAttributes(),G=I.defaultAttributeValues;for(let Q in X){let V=X[Q];if(V.location>=0){let ne=U[Q];if(ne===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),ne!==void 0){let fe=ne.normalized,Le=ne.itemSize,q=e.get(ne);if(q===void 0)continue;let _e=q.buffer,ze=q.type,ae=q.bytesPerElement,Z=ze===i.INT||ze===i.UNSIGNED_INT||ne.gpuType===Fo;if(ne.isInterleavedBufferAttribute){let Y=ne.data,Ue=Y.stride,Je=ne.offset;if(Y.isInstancedInterleavedBuffer){for(let ke=0;ke<V.locationSize;ke++)p(V.location+ke,Y.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ke=0;ke<V.locationSize;ke++)m(V.location+ke);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ke=0;ke<V.locationSize;ke++)M(V.location+ke,Le/V.locationSize,ze,fe,Ue*ae,(Je+Le/V.locationSize*ke)*ae,Z)}else{if(ne.isInstancedBufferAttribute){for(let Y=0;Y<V.locationSize;Y++)p(V.location+Y,ne.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Y=0;Y<V.locationSize;Y++)m(V.location+Y);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Y=0;Y<V.locationSize;Y++)M(V.location+Y,Le/V.locationSize,ze,fe,Le*ae,Le/V.locationSize*Y*ae,Z)}}else if(G!==void 0){let fe=G[Q];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(V.location,fe);break;case 3:i.vertexAttrib3fv(V.location,fe);break;case 4:i.vertexAttrib4fv(V.location,fe);break;default:i.vertexAttrib1fv(V.location,fe)}}}}S()}function A(){P();for(let T in n){let I=n[T];for(let W in I){let O=I[W];for(let U in O)h(O[U].object),delete O[U];delete I[W]}delete n[T]}}function C(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let W in I){let O=I[W];for(let U in O)h(O[U].object),delete O[U];delete I[W]}delete n[T.id]}function R(T){for(let I in n){let W=n[I];if(W[T.id]===void 0)continue;let O=W[T.id];for(let U in O)h(O[U].object),delete O[U];delete W[T.id]}}function P(){w(),a=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Um(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)a(l[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*f[_];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Nm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ii&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:C}}function Fm(i){let e=this,t=null,n=0,r=!1,s=!1,a=new oi,o=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||v===null||v.length===0||s&&!m)s?h(null):l();else{let S=s?0:n,M=S*4,x=p.clippingState||null;c.value=x,x=h(v,f,M,d);for(let A=0;A!==M;++A)x[A]=t[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,v!==!0||m===null){let p=d+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==_;++M,x+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Om(i){let e=new WeakMap;function t(a,o){return o===Do?a.mapping=gr:o===Uo&&(a.mapping=vr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Do||o===Uo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new eo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var os=4,zu=[.125,.215,.35,.446,.526,.582],br=20,zc=new mr,ku=new je,kc=null,Vc=0,Gc=0,Hc=!1,Sr=(1+Math.sqrt(5))/2,as=1/Sr,Vu=[new F(-Sr,as,0),new F(Sr,as,0),new F(-as,0,Sr),new F(as,0,Sr),new F(0,Sr,-as),new F(0,Sr,as),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Bm=new F,cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Bm}=s;kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Vc,Gc),this._renderer.xr.enabled=Hc,e.scissorTest=!1,_l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ns,format:Zn,colorSpace:lr,depthBuffer:!1},r=Gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(s)),this._blurMaterial=km(s,e,t)}return r}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,zc)}_sceneToCubeUV(e,t,n,r,s){let c=new bn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ku),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new ti({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),m=new $e(new fn,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(ku),p=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));let A=this._cubeSize;_l(r,x*A,M>2?A:0,A,A),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===gr||e.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;_l(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,zc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Vu[(r-s-1)%Vu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*br-1),_=s/v,m=isFinite(s)?1+Math.floor(h*_):br;m>br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${br}`);let p=[],S=0;for(let R=0;R<br;++R){let P=R/_,w=Math.exp(-P*P/2);p.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-n;let x=this._sizeLods[r],A=3*x*(r>M-os?r-M+os:0),C=4*(this._cubeSize-x);_l(t,A,C,3*x,2*x),c.setRenderTarget(t),c.render(u,zc)}};function zm(i){let e=[],t=[],n=[],r=i,s=i-os+1+zu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-os?c=zu[a-i+os-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,_=3,m=2,p=1,S=new Float32Array(_*v*d),M=new Float32Array(m*v*d),x=new Float32Array(p*v*d);for(let C=0;C<d;C++){let R=C%3*2/3-1,P=C>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];S.set(w,_*v*C),M.set(f,m*v*C);let T=[C,C,C,C,C,C];x.set(T,p*v*C)}let A=new Jt;A.setAttribute("position",new Ft(S,_)),A.setAttribute("uv",new Ft(M,m)),A.setAttribute("faceIndex",new Ft(x,p)),e.push(A),r>os&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gu(i,e,t){let n=new Xn(i,e,t);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _l(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function km(i,e,t){let n=new Float32Array(br),r=new F(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Hu(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Wu(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function jc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Do||c===Uo,h=c===gr||c===vr;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new cs(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new cs(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Gm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Hm(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,v=u.attributes.position,_=0;if(d!==null){let S=d.array;_=d.version;for(let M=0,x=S.length;M<x;M+=3){let A=S[M+0],C=S[M+1],R=S[M+2];f.push(A,C,C,R,R,A)}}else if(v!==void 0){let S=v.array;_=v.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let A=M+0,C=M+1,R=M+2;f.push(A,C,C,R,R,A)}}else return;let m=new(Dc(f)?Is:Rs)(f,1);m.version=_;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Wm(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function l(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,s,f*a,v),t.update(d,n,v))}function h(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,v);let m=0;for(let p=0;p<v;p++)m+=d[p];t.update(m,n,1)}function u(f,d,v,_){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,v);let p=0;for(let S=0;S<v;S++)p+=d[S]*_[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function qm(i,e,t){let n=new WeakMap,r=new $t;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;d===!0&&(M=1),v===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*A*4*u),R=new Ls(C,x,A,u);R.type=ii,R.needsUpdate=!0;let P=M*4;for(let T=0;T<u;T++){let I=m[T],W=p[T],O=S[T],U=x*A*4*T;for(let X=0;X<I.count;X++){let G=X*P;d===!0&&(r.fromBufferAttribute(I,X),C[U+G+0]=r.x,C[U+G+1]=r.y,C[U+G+2]=r.z,C[U+G+3]=0),v===!0&&(r.fromBufferAttribute(W,X),C[U+G+4]=r.x,C[U+G+5]=r.y,C[U+G+6]=r.z,C[U+G+7]=0),_===!0&&(r.fromBufferAttribute(O,X),C[U+G+8]=r.x,C[U+G+9]=r.y,C[U+G+10]=r.z,C[U+G+11]=O.itemSize===4?r.w:1)}}f={count:u,texture:R,size:new Me(x,A)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let v=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Zm(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var hf=new xn,Xu=new Ns(1,1),uf=new Ls,ff=new Ka,df=new Ds,qu=[],Zu=[],Yu=new Float32Array(16),Qu=new Float32Array(9),$u=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=qu[r];if(s===void 0&&(s=new Float32Array(r),qu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sl(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),mn(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),mn(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),mn(t,n)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function c1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Xu.compareFunction=Ic,s=Xu):s=hf,t.setTexture2D(e||s,r)}function h1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ff,r)}function u1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||df,r)}function f1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||uf,r)}function d1(i){switch(i){case 5126:return Ym;case 35664:return Qm;case 35665:return $m;case 35666:return Jm;case 35674:return Km;case 35675:return jm;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return r1;case 5125:return s1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,e){i.uniform1fv(this.addr,e)}function m1(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function g1(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function v1(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function x1(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _1(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function y1(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M1(i,e){i.uniform1iv(this.addr,e)}function S1(i,e){i.uniform2iv(this.addr,e)}function b1(i,e){i.uniform3iv(this.addr,e)}function w1(i,e){i.uniform4iv(this.addr,e)}function T1(i,e){i.uniform1uiv(this.addr,e)}function C1(i,e){i.uniform2uiv(this.addr,e)}function E1(i,e){i.uniform3uiv(this.addr,e)}function A1(i,e){i.uniform4uiv(this.addr,e)}function L1(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||hf,s[a])}function R1(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ff,s[a])}function I1(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||df,s[a])}function P1(i,e,t){let n=this.cache,r=e.length,s=Sl(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||uf,s[a])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return C1;case 36295:return E1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function U1(i,e,t){let n=i.name,r=n.length;for(Wc.lastIndex=0;;){let s=Wc.exec(n),a=Wc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Ju(t,l===void 0?new Xc(o,i,e):new qc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Zc(o),Ju(t,u)),t=u}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);U1(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N1=37297,F1=0;function O1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ju=new yt;function B1(i){Nt._getMatrix(ju,Nt.workingColorSpace,i);let e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case Es:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+O1(i.getShaderSource(e),o)}else return s}function z1(i,e){let t=B1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k1(i,e){let t;switch(e){case pu:t="Linear";break;case mu:t="Reinhard";break;case gu:t="Cineon";break;case vu:t="ACESFilmic";break;case _u:t="AgX";break;case Po:t="Neutral";break;case xu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yl=new F;function V1(){Nt.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),e=yl.y.toFixed(4),t=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function H1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function oa(i){return i!==""}function tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(X1,Z1)}var q1=new Map;function Z1(i,e){let t=bt[e];if(t===void 0){let n=q1.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yc(t)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(i){return i.replace(Y1,Q1)}function Q1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gr:case vr:e="ENVMAP_TYPE_CUBE";break;case ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vr&&(e="ENVMAP_MODE_REFRACTION"),e}function j1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Io:e="ENVMAP_BLENDING_MULTIPLY";break;case fu:e="ENVMAP_BLENDING_MIX";break;case du:e="ENVMAP_BLENDING_ADD";break}return e}function eg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=$1(t),l=J1(t),h=K1(t),u=j1(t),f=eg(t),d=G1(t),v=H1(s),_=r.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(m=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?bt.tonemapping_pars_fragment:"",t.toneMapping!==Li?k1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,z1("linearToOutputTexel",t.outputColorSpace),V1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=Yc(a),a=tf(a,t),a=nf(a,t),o=Yc(o),o=tf(o,t),o=nf(o,t),a=rf(a),o=rf(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+m+a,x=S+p+o,A=Ku(r,r.VERTEX_SHADER,M),C=Ku(r,r.FRAGMENT_SHADER,x);r.attachShader(_,A),r.attachShader(_,C),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(_)||"",O=r.getShaderInfoLog(A)||"",U=r.getShaderInfoLog(C)||"",X=W.trim(),G=O.trim(),Q=U.trim(),V=!0,ne=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,C);else{let fe=ef(r,A,"vertex"),Le=ef(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+fe+`
`+Le)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||Q==="")&&(ne=!1);ne&&(I.diagnostics={runnable:V,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:Q,prefix:p}})}r.deleteShader(A),r.deleteShader(C),P=new ls(r,_),w=W1(r,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(_,N1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}var ng=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $c(e),t.set(e,n)),n}},$c=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ig(i,e,t,n,r,s,a){let o=new Yr,c=new Qc,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,T,I,W,O){let U=W.fog,X=O.geometry,G=w.isMeshStandardMaterial?W.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),V=Q&&Q.mapping===ea?Q.image.height:null,ne=v[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Le=fe!==void 0?fe.length:0,q=0;X.morphAttributes.position!==void 0&&(q=1),X.morphAttributes.normal!==void 0&&(q=2),X.morphAttributes.color!==void 0&&(q=3);let _e,ze,ae,Z;if(ne){let Ut=fi[ne];_e=Ut.vertexShader,ze=Ut.fragmentShader}else _e=w.vertexShader,ze=w.fragmentShader,c.update(w),ae=c.getVertexShaderID(w),Z=c.getFragmentShaderID(w);let Y=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),Je=O.isInstancedMesh===!0,ke=O.isBatchedMesh===!0,pt=!!w.map,ut=!!w.matcap,D=!!Q,de=!!w.aoMap,le=!!w.lightMap,se=!!w.bumpMap,re=!!w.normalMap,Pe=!!w.displacementMap,ge=!!w.emissiveMap,Ae=!!w.metalnessMap,mt=!!w.roughnessMap,dt=w.anisotropy>0,E=w.clearcoat>0,b=w.dispersion>0,H=w.iridescence>0,K=w.sheen>0,pe=w.transmission>0,j=dt&&!!w.anisotropyMap,rt=E&&!!w.clearcoatMap,ve=E&&!!w.clearcoatNormalMap,it=E&&!!w.clearcoatRoughnessMap,st=H&&!!w.iridescenceMap,Ce=H&&!!w.iridescenceThicknessMap,Ye=K&&!!w.sheenColorMap,ft=K&&!!w.sheenRoughnessMap,at=!!w.specularMap,Xe=!!w.specularColorMap,vt=!!w.specularIntensityMap,z=pe&&!!w.transmissionMap,Ee=pe&&!!w.thicknessMap,Ve=!!w.gradientMap,Ke=!!w.alphaMap,Te=w.alphaTest>0,ce=!!w.alphaHash,tt=!!w.extensions,gt=Li;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Gt={shaderID:ne,shaderType:w.type,shaderName:w.name,vertexShader:_e,fragmentShader:ze,defines:w.defines,customVertexShaderID:ae,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ke,batchingColor:ke&&O._colorsTexture!==null,instancing:Je,instancingColor:Je&&O.instanceColor!==null,instancingMorph:Je&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:lr,alphaToCoverage:!!w.alphaToCoverage,map:pt,matcap:ut,envMap:D,envMapMode:D&&Q.mapping,envMapCubeUVHeight:V,aoMap:de,lightMap:le,bumpMap:se,normalMap:re,displacementMap:f&&Pe,emissiveMap:ge,normalMapObjectSpace:re&&w.normalMapType===Su,normalMapTangentSpace:re&&w.normalMapType===vl,metalnessMap:Ae,roughnessMap:mt,anisotropy:dt,anisotropyMap:j,clearcoat:E,clearcoatMap:rt,clearcoatNormalMap:ve,clearcoatRoughnessMap:it,dispersion:b,iridescence:H,iridescenceMap:st,iridescenceThicknessMap:Ce,sheen:K,sheenColorMap:Ye,sheenRoughnessMap:ft,specularMap:at,specularColorMap:Xe,specularIntensityMap:vt,transmission:pe,transmissionMap:z,thicknessMap:Ee,gradientMap:Ve,opaque:w.transparent===!1&&w.blending===li&&w.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Te,alphaHash:ce,combine:w.combine,mapUv:pt&&_(w.map.channel),aoMapUv:de&&_(w.aoMap.channel),lightMapUv:le&&_(w.lightMap.channel),bumpMapUv:se&&_(w.bumpMap.channel),normalMapUv:re&&_(w.normalMap.channel),displacementMapUv:Pe&&_(w.displacementMap.channel),emissiveMapUv:ge&&_(w.emissiveMap.channel),metalnessMapUv:Ae&&_(w.metalnessMap.channel),roughnessMapUv:mt&&_(w.roughnessMap.channel),anisotropyMapUv:j&&_(w.anisotropyMap.channel),clearcoatMapUv:rt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ve&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ft&&_(w.sheenRoughnessMap.channel),specularMapUv:at&&_(w.specularMap.channel),specularColorMapUv:Xe&&_(w.specularColorMap.channel),specularIntensityMapUv:vt&&_(w.specularIntensityMap.channel),transmissionMapUv:z&&_(w.transmissionMap.channel),thicknessMapUv:Ee&&_(w.thicknessMap.channel),alphaMapUv:Ke&&_(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(re||dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(pt||Ke),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ue,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:pt&&w.map.isVideoTexture===!0&&Nt.getTransfer(w.map.colorSpace)===Wt,decodeVideoTextureEmissive:ge&&w.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(w.emissiveMap.colorSpace)===Wt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===rn,flipSided:w.side===dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:tt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&w.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)T.push(I),T.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(S(T,w),M(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function S(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function M(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let T=v[w.type],I;if(T){let W=fi[T];I=Du.clone(W.uniforms)}else I=w.uniforms;return I}function A(w,T){let I;for(let W=0,O=h.length;W<O;W++){let U=h[W];if(U.cacheKey===T){I=U,++I.usedTimes;break}}return I===void 0&&(I=new tg(i,T,w,s),h.push(I)),I}function C(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function of(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,d,v,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,f,d,v,_,m){let p=a(u,f,d,v,_,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,v,_,m){let p=a(u,f,d,v,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||sg),n.length>1&&n.sort(f||af),r.length>1&&r.sort(f||af)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function ag(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new of,i.set(n,[a])):r>=s.length?(a=new of,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new je};break;case"SpotLight":t={position:new F,direction:new F,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cg=0;function hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ug(i){let e=new og,t=lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let r=new F,s=new Lt,a=new Lt;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,v=0,_=0,m=0,p=0,S=0,M=0,x=0,A=0,C=0,R=0;l.sort(hg);for(let w=0,T=l.length;w<T;w++){let I=l[w],W=I.color,O=I.intensity,U=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*O,u+=W.g*O,f+=W.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],O);R++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=G,d++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(W).multiplyScalar(O),G.distance=U,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let Q=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=X,x++}_++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(W).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[v]=V,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=I.shadow.matrix,M++}n.point[v]=G,v++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==v||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,P.directionalLength=d,P.pointLength=v,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=R,n.version=cg++)}function c(l,h){let u=0,f=0,d=0,v=0,_=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function lf(i){let e=new ug(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function fg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new lf(i),e.set(r,[o])):s>=a.length?(o=new lf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mg(i,e,t){let n=new $r,r=new Me,s=new Me,a=new $t,o=new Ei({depthPacking:xr}),c=new uo,l={},h=t.maxTextureSize,u={[Mi]:dn,[dn]:Mi,[rn]:rn},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:dg,fragmentShader:pg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Jt;v.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let p=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ai),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=p!==ui&&this.type===ui,U=p===ui&&this.type!==ui;for(let X=0,G=C.length;X<G;X++){let Q=C[X],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let ne=V.getFrameExtents();if(r.multiply(ne),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ne.x),r.x=s.x*ne.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ne.y),r.y=s.y*ne.y,V.mapSize.y=s.y)),V.map===null||O===!0||U===!0){let Le=this.type!==ui?{minFilter:In,magFilter:In}:{};V.map!==null&&V.map.dispose(),V.map=new Xn(r.x,r.y,Le),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let fe=V.getViewportCount();for(let Le=0;Le<fe;Le++){let q=V.getViewport(Le);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),W.viewport(a),V.updateMatrices(Q,Le),n=V.getFrustum(),x(R,P,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===ui&&S(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,I)};function S(C,R){let P=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Xn(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,P,d,_,null)}function M(C,R,P,w){let T=null,I=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)T=I;else if(T=P.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let W=T.uuid,O=R.uuid,U=l[W];U===void 0&&(U={},l[W]=U);let X=U[O];X===void 0&&(X=T.clone(),U[O]=X,R.addEventListener("dispose",A)),T=X}if(T.visible=R.visible,T.wireframe=R.wireframe,w===ui?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:u[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let W=i.properties.get(T);W.light=P}return T}function x(C,R,P,w,T){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===ui)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let O=e.update(C),U=C.material;if(Array.isArray(U)){let X=O.groups;for(let G=0,Q=X.length;G<Q;G++){let V=X[G],ne=U[V.materialIndex];if(ne&&ne.visible){let fe=M(C,ne,w,T);C.onBeforeShadow(i,C,R,P,O,fe,V),i.renderBufferDirect(P,null,O,fe,C,V),C.onAfterShadow(i,C,R,P,O,fe,V)}}}else if(U.visible){let X=M(C,U,w,T);C.onBeforeShadow(i,C,R,P,O,X,null),i.renderBufferDirect(P,null,O,X,C,null),C.onAfterShadow(i,C,R,P,O,X,null)}}let W=C.children;for(let O=0,U=W.length;O<U;O++)x(W[O],R,P,w,T)}function A(C){C.target.removeEventListener("dispose",A);for(let P in l){let w=l[P],T=C.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var gg={[wo]:To,[Co]:Lo,[Eo]:Ro,[or]:Ao,[To]:wo,[Lo]:Co,[Ro]:Eo,[Ao]:or};function vg(i,e){function t(){let z=!1,Ee=new $t,Ve=null,Ke=new $t(0,0,0,0);return{setMask:function(Te){Ve!==Te&&!z&&(i.colorMask(Te,Te,Te,Te),Ve=Te)},setLocked:function(Te){z=Te},setClear:function(Te,ce,tt,gt,Gt){Gt===!0&&(Te*=gt,ce*=gt,tt*=gt),Ee.set(Te,ce,tt,gt),Ke.equals(Ee)===!1&&(i.clearColor(Te,ce,tt,gt),Ke.copy(Ee))},reset:function(){z=!1,Ve=null,Ke.set(-1,0,0,0)}}}function n(){let z=!1,Ee=!1,Ve=null,Ke=null,Te=null;return{setReversed:function(ce){if(Ee!==ce){let tt=e.get("EXT_clip_control");ce?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),Ee=ce;let gt=Te;Te=null,this.setClear(gt)}},getReversed:function(){return Ee},setTest:function(ce){ce?Y(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(ce){Ve!==ce&&!z&&(i.depthMask(ce),Ve=ce)},setFunc:function(ce){if(Ee&&(ce=gg[ce]),Ke!==ce){switch(ce){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ke=ce}},setLocked:function(ce){z=ce},setClear:function(ce){Te!==ce&&(Ee&&(ce=1-ce),i.clearDepth(ce),Te=ce)},reset:function(){z=!1,Ve=null,Ke=null,Te=null,Ee=!1}}}function r(){let z=!1,Ee=null,Ve=null,Ke=null,Te=null,ce=null,tt=null,gt=null,Gt=null;return{setTest:function(Ut){z||(Ut?Y(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Ut){Ee!==Ut&&!z&&(i.stencilMask(Ut),Ee=Ut)},setFunc:function(Ut,g,J){(Ve!==Ut||Ke!==g||Te!==J)&&(i.stencilFunc(Ut,g,J),Ve=Ut,Ke=g,Te=J)},setOp:function(Ut,g,J){(ce!==Ut||tt!==g||gt!==J)&&(i.stencilOp(Ut,g,J),ce=Ut,tt=g,gt=J)},setLocked:function(Ut){z=Ut},setClear:function(Ut){Gt!==Ut&&(i.clearStencil(Ut),Gt=Ut)},reset:function(){z=!1,Ee=null,Ve=null,Ke=null,Te=null,ce=null,tt=null,gt=null,Gt=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],v=null,_=!1,m=null,p=null,S=null,M=null,x=null,A=null,C=null,R=new je(0,0,0),P=0,w=!1,T=null,I=null,W=null,O=null,U=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=Q>=2);let ne=null,fe={},Le=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),_e=new $t().fromArray(Le),ze=new $t().fromArray(q);function ae(z,Ee,Ve,Ke){let Te=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<Ve;tt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,Ke,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Ee+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return ce}let Z={};Z[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(or),se(!1),re(_c),Y(i.CULL_FACE),de(Ai);function Y(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ue(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Je(z,Ee){return u[z]!==Ee?(i.bindFramebuffer(z,Ee),u[z]=Ee,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function ke(z,Ee){let Ve=d,Ke=!1;if(z){Ve=f.get(Ee),Ve===void 0&&(Ve=[],f.set(Ee,Ve));let Te=z.textures;if(Ve.length!==Te.length||Ve[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,tt=Te.length;ce<tt;ce++)Ve[ce]=i.COLOR_ATTACHMENT0+ce;Ve.length=Te.length,Ke=!0}}else Ve[0]!==i.BACK&&(Ve[0]=i.BACK,Ke=!0);Ke&&i.drawBuffers(Ve)}function pt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let ut={[qi]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};ut[Jh]=i.MIN,ut[Kh]=i.MAX;let D={[jh]:i.ZERO,[eu]:i.ONE,[tu]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[au]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function de(z,Ee,Ve,Ke,Te,ce,tt,gt,Gt,Ut){if(z===Ai){_===!0&&(Ue(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),z!==Yh){if(z!==m||Ut!==w){if((p!==qi||x!==qi)&&(i.blendEquation(i.FUNC_ADD),p=qi,x=qi),Ut)switch(z){case li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,M=null,A=null,C=null,R.set(0,0,0),P=0,m=z,w=Ut}return}Te=Te||Ee,ce=ce||Ve,tt=tt||Ke,(Ee!==p||Te!==x)&&(i.blendEquationSeparate(ut[Ee],ut[Te]),p=Ee,x=Te),(Ve!==S||Ke!==M||ce!==A||tt!==C)&&(i.blendFuncSeparate(D[Ve],D[Ke],D[ce],D[tt]),S=Ve,M=Ke,A=ce,C=tt),(gt.equals(R)===!1||Gt!==P)&&(i.blendColor(gt.r,gt.g,gt.b,Gt),R.copy(gt),P=Gt),m=z,w=!1}function le(z,Ee){z.side===rn?Ue(i.CULL_FACE):Y(i.CULL_FACE);let Ve=z.side===dn;Ee&&(Ve=!Ve),se(Ve),z.blending===li&&z.transparent===!1?de(Ai):de(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Ke=z.stencilWrite;o.setTest(Ke),Ke&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ge(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function re(z){z!==qh?(Y(i.CULL_FACE),z!==I&&(z===_c?i.cullFace(i.BACK):z===Zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),I=z}function Pe(z){z!==W&&(G&&i.lineWidth(z),W=z)}function ge(z,Ee,Ve){z?(Y(i.POLYGON_OFFSET_FILL),(O!==Ee||U!==Ve)&&(i.polygonOffset(Ee,Ve),O=Ee,U=Ve)):Ue(i.POLYGON_OFFSET_FILL)}function Ae(z){z?Y(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function mt(z){z===void 0&&(z=i.TEXTURE0+X-1),ne!==z&&(i.activeTexture(z),ne=z)}function dt(z,Ee,Ve){Ve===void 0&&(ne===null?Ve=i.TEXTURE0+X-1:Ve=ne);let Ke=fe[Ve];Ke===void 0&&(Ke={type:void 0,texture:void 0},fe[Ve]=Ke),(Ke.type!==z||Ke.texture!==Ee)&&(ne!==Ve&&(i.activeTexture(Ve),ne=Ve),i.bindTexture(z,Ee||Z[z]),Ke.type=z,Ke.texture=Ee)}function E(){let z=fe[ne];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ye(z){_e.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),_e.copy(z))}function ft(z){ze.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ze.copy(z))}function at(z,Ee){let Ve=l.get(Ee);Ve===void 0&&(Ve=new WeakMap,l.set(Ee,Ve));let Ke=Ve.get(z);Ke===void 0&&(Ke=i.getUniformBlockIndex(Ee,z.name),Ve.set(z,Ke))}function Xe(z,Ee){let Ke=l.get(Ee).get(z);c.get(Ee)!==Ke&&(i.uniformBlockBinding(Ee,Ke,z.__bindingPointIndex),c.set(Ee,Ke))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,fe={},u={},f=new WeakMap,d=[],v=null,_=!1,m=null,p=null,S=null,M=null,x=null,A=null,C=null,R=new je(0,0,0),P=0,w=!1,T=null,I=null,W=null,O=null,U=null,_e.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Y,disable:Ue,bindFramebuffer:Je,drawBuffers:ke,useProgram:pt,setBlending:de,setMaterial:le,setFlipSided:se,setCullFace:re,setLineWidth:Pe,setPolygonOffset:ge,setScissorTest:Ae,activeTexture:mt,bindTexture:dt,unbindTexture:E,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:st,texImage3D:Ce,updateUBOMapping:at,uniformBlockBinding:Xe,texStorage2D:ve,texStorage3D:it,texSubImage2D:K,texSubImage3D:pe,compressedTexSubImage2D:j,compressedTexSubImage3D:rt,scissor:Ye,viewport:ft,reset:vt}}function xg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,b){return d?new OffscreenCanvas(E,b):Wr("canvas")}function _(E,b,H){let K=1,pe=dt(E);if((pe.width>H||pe.height>H)&&(K=H/Math.max(pe.width,pe.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(K*pe.width),rt=Math.floor(K*pe.height);u===void 0&&(u=v(j,rt));let ve=b?v(j,rt):u;return ve.width=j,ve.height=rt,ve.getContext("2d").drawImage(E,0,0,j,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+j+"x"+rt+")."),ve}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,H,K,pe=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=b;if(b===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),b===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let rt=pe?Es:Nt.getTransfer(K);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=rt===Wt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(E,b){let H;return E?b===null||b===Ji||b===is?H=i.DEPTH24_STENCIL8:b===ii?H=i.DEPTH32F_STENCIL8:b===ts&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===is?H=i.DEPTH_COMPONENT24:b===ii?H=i.DEPTH_COMPONENT32F:b===ts&&(H=i.DEPTH_COMPONENT16),H}function A(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==In&&E.minFilter!==ei?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function C(E){let b=E.target;b.removeEventListener("dispose",C),P(b),b.isVideoTexture&&h.delete(b)}function R(E){let b=E.target;b.removeEventListener("dispose",R),T(b)}function P(E){let b=n.get(E);if(b.__webglInit===void 0)return;let H=E.source,K=f.get(H);if(K){let pe=K[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&w(E),Object.keys(K).length===0&&f.delete(H)}n.remove(E)}function w(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let H=E.source,K=f.get(H);delete K[b.__cacheKey],a.memory.textures--}function T(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let pe=0;pe<b.__webglFramebuffer[K].length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[K][pe]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=E.textures;for(let K=0,pe=H.length;K<pe;K++){let j=n.get(H[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[K])}n.remove(E)}let I=0;function W(){I=0}function O(){let E=I;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function U(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function X(E,b){let H=n.get(E);if(E.isVideoTexture&&Ae(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,E,b);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function G(E,b){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Z(H,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Q(E,b){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Z(H,E,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function V(E,b){let H=n.get(E);if(E.version>0&&H.__version!==E.version){Y(H,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let ne={[Si]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},fe={[In]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Le={[bu]:i.NEVER,[Lu]:i.ALWAYS,[wu]:i.LESS,[Ic]:i.LEQUAL,[Tu]:i.EQUAL,[Au]:i.GEQUAL,[Cu]:i.GREATER,[Eu]:i.NOTEQUAL};function q(E,b){if(b.type===ii&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ei||b.magFilter===No||b.magFilter===ta||b.magFilter===$i||b.minFilter===ei||b.minFilter===No||b.minFilter===ta||b.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ne[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ne[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ne[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,fe[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,fe[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In||b.minFilter!==ta&&b.minFilter!==$i||b.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _e(E,b){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",C));let K=b.source,pe=f.get(K);pe===void 0&&(pe={},f.set(K,pe));let j=U(b);if(j!==E.__cacheKey){pe[j]===void 0&&(pe[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),pe[j].usedTimes++;let rt=pe[E.__cacheKey];rt!==void 0&&(pe[E.__cacheKey].usedTimes--,rt.usedTimes===0&&w(b)),E.__cacheKey=j,E.__webglTexture=pe[j].texture}return H}function ze(E,b,H){return Math.floor(Math.floor(E/H)/b)}function ae(E,b,H,K){let j=E.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,K,b.data);else{j.sort((Ce,Ye)=>Ce.start-Ye.start);let rt=0;for(let Ce=1;Ce<j.length;Ce++){let Ye=j[rt],ft=j[Ce],at=Ye.start+Ye.count,Xe=ze(ft.start,b.width,4),vt=ze(Ye.start,b.width,4);ft.start<=at+1&&Xe===vt&&ze(ft.start+ft.count-1,b.width,4)===Xe?Ye.count=Math.max(Ye.count,ft.start+ft.count-Ye.start):(++rt,j[rt]=ft)}j.length=rt+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),it=i.getParameter(i.UNPACK_SKIP_PIXELS),st=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ce=0,Ye=j.length;Ce<Ye;Ce++){let ft=j[Ce],at=Math.floor(ft.start/4),Xe=Math.ceil(ft.count/4),vt=at%b.width,z=Math.floor(at/b.width),Ee=Xe,Ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,vt,z,Ee,Ve,H,K,b.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Z(E,b,H){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let pe=_e(E,b),j=b.source;t.bindTexture(K,E.__webglTexture,i.TEXTURE0+H);let rt=n.get(j);if(j.version!==rt.__version||pe===!0){t.activeTexture(i.TEXTURE0+H);let ve=Nt.getPrimaries(Nt.workingColorSpace),it=b.colorSpace===Ri?null:Nt.getPrimaries(b.colorSpace),st=b.colorSpace===Ri||ve===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ce=_(b.image,!1,r.maxTextureSize);Ce=mt(b,Ce);let Ye=s.convert(b.format,b.colorSpace),ft=s.convert(b.type),at=M(b.internalFormat,Ye,ft,b.colorSpace,b.isVideoTexture);q(K,b);let Xe,vt=b.mipmaps,z=b.isVideoTexture!==!0,Ee=rt.__version===void 0||pe===!0,Ve=j.dataReady,Ke=A(b,Ce);if(b.isDepthTexture)at=x(b.format===rs,b.type),Ee&&(z?t.texStorage2D(i.TEXTURE_2D,1,at,Ce.width,Ce.height):t.texImage2D(i.TEXTURE_2D,0,at,Ce.width,Ce.height,0,Ye,ft,null));else if(b.isDataTexture)if(vt.length>0){z&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ke,at,vt[0].width,vt[0].height);for(let Te=0,ce=vt.length;Te<ce;Te++)Xe=vt[Te],z?Ve&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Xe.width,Xe.height,Ye,ft,Xe.data):t.texImage2D(i.TEXTURE_2D,Te,at,Xe.width,Xe.height,0,Ye,ft,Xe.data);b.generateMipmaps=!1}else z?(Ee&&t.texStorage2D(i.TEXTURE_2D,Ke,at,Ce.width,Ce.height),Ve&&ae(b,Ce,Ye,ft)):t.texImage2D(i.TEXTURE_2D,0,at,Ce.width,Ce.height,0,Ye,ft,Ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,at,vt[0].width,vt[0].height,Ce.depth);for(let Te=0,ce=vt.length;Te<ce;Te++)if(Xe=vt[Te],b.format!==Zn)if(Ye!==null)if(z){if(Ve)if(b.layerUpdates.size>0){let tt=Bc(Xe.width,Xe.height,b.format,b.type);for(let gt of b.layerUpdates){let Gt=Xe.data.subarray(gt*tt/Xe.data.BYTES_PER_ELEMENT,(gt+1)*tt/Xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,gt,Xe.width,Xe.height,1,Ye,Gt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,Xe.width,Xe.height,Ce.depth,Ye,Xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,at,Xe.width,Xe.height,Ce.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,Xe.width,Xe.height,Ce.depth,Ye,ft,Xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,at,Xe.width,Xe.height,Ce.depth,0,Ye,ft,Xe.data)}else{z&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ke,at,vt[0].width,vt[0].height);for(let Te=0,ce=vt.length;Te<ce;Te++)Xe=vt[Te],b.format!==Zn?Ye!==null?z?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,Xe.width,Xe.height,Ye,Xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,at,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ve&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Xe.width,Xe.height,Ye,ft,Xe.data):t.texImage2D(i.TEXTURE_2D,Te,at,Xe.width,Xe.height,0,Ye,ft,Xe.data)}else if(b.isDataArrayTexture)if(z){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,at,Ce.width,Ce.height,Ce.depth),Ve)if(b.layerUpdates.size>0){let Te=Bc(Ce.width,Ce.height,b.format,b.type);for(let ce of b.layerUpdates){let tt=Ce.data.subarray(ce*Te/Ce.data.BYTES_PER_ELEMENT,(ce+1)*Te/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,Ce.width,Ce.height,1,Ye,ft,tt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ye,ft,Ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,at,Ce.width,Ce.height,Ce.depth,0,Ye,ft,Ce.data);else if(b.isData3DTexture)z?(Ee&&t.texStorage3D(i.TEXTURE_3D,Ke,at,Ce.width,Ce.height,Ce.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ye,ft,Ce.data)):t.texImage3D(i.TEXTURE_3D,0,at,Ce.width,Ce.height,Ce.depth,0,Ye,ft,Ce.data);else if(b.isFramebufferTexture){if(Ee)if(z)t.texStorage2D(i.TEXTURE_2D,Ke,at,Ce.width,Ce.height);else{let Te=Ce.width,ce=Ce.height;for(let tt=0;tt<Ke;tt++)t.texImage2D(i.TEXTURE_2D,tt,at,Te,ce,0,Ye,ft,null),Te>>=1,ce>>=1}}else if(vt.length>0){if(z&&Ee){let Te=dt(vt[0]);t.texStorage2D(i.TEXTURE_2D,Ke,at,Te.width,Te.height)}for(let Te=0,ce=vt.length;Te<ce;Te++)Xe=vt[Te],z?Ve&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Ye,ft,Xe):t.texImage2D(i.TEXTURE_2D,Te,at,Ye,ft,Xe);b.generateMipmaps=!1}else if(z){if(Ee){let Te=dt(Ce);t.texStorage2D(i.TEXTURE_2D,Ke,at,Te.width,Te.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ye,ft,Ce)}else t.texImage2D(i.TEXTURE_2D,0,at,Ye,ft,Ce);m(b)&&p(K),rt.__version=j.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Y(E,b,H){if(b.image.length!==6)return;let K=_e(E,b),pe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let j=n.get(pe);if(pe.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let rt=Nt.getPrimaries(Nt.workingColorSpace),ve=b.colorSpace===Ri?null:Nt.getPrimaries(b.colorSpace),it=b.colorSpace===Ri||rt===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let st=b.isCompressedTexture||b.image[0].isCompressedTexture,Ce=b.image[0]&&b.image[0].isDataTexture,Ye=[];for(let ce=0;ce<6;ce++)!st&&!Ce?Ye[ce]=_(b.image[ce],!0,r.maxCubemapSize):Ye[ce]=Ce?b.image[ce].image:b.image[ce],Ye[ce]=mt(b,Ye[ce]);let ft=Ye[0],at=s.convert(b.format,b.colorSpace),Xe=s.convert(b.type),vt=M(b.internalFormat,at,Xe,b.colorSpace),z=b.isVideoTexture!==!0,Ee=j.__version===void 0||K===!0,Ve=pe.dataReady,Ke=A(b,ft);q(i.TEXTURE_CUBE_MAP,b);let Te;if(st){z&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,vt,ft.width,ft.height);for(let ce=0;ce<6;ce++){Te=Ye[ce].mipmaps;for(let tt=0;tt<Te.length;tt++){let gt=Te[tt];b.format!==Zn?at!==null?z?Ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt,0,0,gt.width,gt.height,at,gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt,vt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt,0,0,gt.width,gt.height,at,Xe,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt,vt,gt.width,gt.height,0,at,Xe,gt.data)}}}else{if(Te=b.mipmaps,z&&Ee){Te.length>0&&Ke++;let ce=dt(Ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,vt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Ce){z?Ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ye[ce].width,Ye[ce].height,at,Xe,Ye[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,vt,Ye[ce].width,Ye[ce].height,0,at,Xe,Ye[ce].data);for(let tt=0;tt<Te.length;tt++){let Gt=Te[tt].image[ce].image;z?Ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt+1,0,0,Gt.width,Gt.height,at,Xe,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt+1,vt,Gt.width,Gt.height,0,at,Xe,Gt.data)}}else{z?Ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,at,Xe,Ye[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,vt,at,Xe,Ye[ce]);for(let tt=0;tt<Te.length;tt++){let gt=Te[tt];z?Ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt+1,0,0,at,Xe,gt.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,tt+1,vt,at,Xe,gt.image[ce])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=pe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ue(E,b,H,K,pe,j){let rt=s.convert(H.format,H.colorSpace),ve=s.convert(H.type),it=M(H.internalFormat,rt,ve,H.colorSpace),st=n.get(b),Ce=n.get(H);if(Ce.__renderTarget=b,!st.__hasExternalTextures){let Ye=Math.max(1,b.width>>j),ft=Math.max(1,b.height>>j);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,j,it,Ye,ft,b.depth,0,rt,ve,null):t.texImage2D(pe,j,it,Ye,ft,0,rt,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,pe,Ce.__webglTexture,0,Pe(b)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,pe,Ce.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(E,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let K=b.depthTexture,pe=K&&K.isDepthTexture?K.type:null,j=x(b.stencilBuffer,pe),rt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=Pe(b);ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,j,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,E)}else{let K=b.textures;for(let pe=0;pe<K.length;pe++){let j=K[pe],rt=s.convert(j.format,j.colorSpace),ve=s.convert(j.type),it=M(j.internalFormat,rt,ve,j.colorSpace),st=Pe(b);H&&ge(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,it,b.width,b.height):ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let pe=K.__webglTexture,j=Pe(b);if(b.depthTexture.format===Hr)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(b.depthTexture.format===rs)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function pt(E){let b=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",pe)};K.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=K}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=E.texture.mipmaps;K&&K.length>0?ke(b.__webglFramebuffer[0],E):ke(b.__webglFramebuffer,E)}else if(H){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),Je(b.__webglDepthbuffer[K],E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,j)}}else{let K=E.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Je(b.__webglDepthbuffer,E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,b,H){let K=n.get(E);b!==void 0&&Ue(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&pt(E)}function D(E){let b=E.texture,H=n.get(E),K=n.get(b);E.addEventListener("dispose",R);let pe=E.textures,j=E.isWebGLCubeRenderTarget===!0,rt=pe.length>1;if(rt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ve]=[];for(let it=0;it<b.mipmaps.length;it++)H.__webglFramebuffer[ve][it]=i.createFramebuffer()}else H.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)H.__webglFramebuffer[ve]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(rt)for(let ve=0,it=pe.length;ve<it;ve++){let st=n.get(pe[ve]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ve=0;ve<pe.length;ve++){let it=pe[ve];H.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ve]);let st=s.convert(it.format,it.colorSpace),Ce=s.convert(it.type),Ye=M(it.internalFormat,st,Ce,it.colorSpace,E.isXRRenderTarget===!0),ft=Pe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,H.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),q(i.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Ue(H.__webglFramebuffer[ve][it],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it);else Ue(H.__webglFramebuffer[ve],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let ve=0,it=pe.length;ve<it;ve++){let st=pe[ve],Ce=n.get(st),Ye=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ye=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ye,Ce.__webglTexture),q(Ye,st),Ue(H.__webglFramebuffer,E,st,i.COLOR_ATTACHMENT0+ve,Ye,0),m(st)&&p(Ye)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ve=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,K.__webglTexture),q(ve,b),b.mipmaps&&b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Ue(H.__webglFramebuffer[it],E,b,i.COLOR_ATTACHMENT0,ve,it);else Ue(H.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,ve,0);m(b)&&p(ve),t.unbindTexture()}E.depthBuffer&&pt(E)}function de(E){let b=E.textures;for(let H=0,K=b.length;H<K;H++){let pe=b[H];if(m(pe)){let j=S(E),rt=n.get(pe).__webglTexture;t.bindTexture(j,rt),p(j),t.unbindTexture()}}}let le=[],se=[];function re(E){if(E.samples>0){if(ge(E)===!1){let b=E.textures,H=E.width,K=E.height,pe=i.COLOR_BUFFER_BIT,j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(E),ve=b.length>1;if(ve)for(let st=0;st<b.length;st++)t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let it=E.texture.mipmaps;it&&it.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let st=0;st<b.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[st]);let Ce=n.get(b[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,pe,i.NEAREST),c===!0&&(le.length=0,se.length=0,le.push(i.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.resolveDepthBuffer===!1&&(le.push(j),se.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let st=0;st<b.length;st++){t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,rt.__webglColorRenderbuffer[st]);let Ce=n.get(b[st]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pe(E){return Math.min(r.maxSamples,E.samples)}function ge(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function mt(E,b){let H=E.colorSpace,K=E.format,pe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==lr&&H!==Ri&&(Nt.getTransfer(H)===Wt?(K!==Zn||pe!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function dt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=W,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=ut,this.setupRenderTarget=D,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=ge}function _g(i,e){function t(n,r=Ri){let s,a=Nt.getTransfer(r);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Lc)return i.RGB;if(n===Zn)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===na||n===ia||n===ra||n===sa)if(a===Wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Wo||n===Xo||n===qo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Yo||n===Qo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zo||n===Yo)return a===Wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qo)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Jo||n===Ko||n===jo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$o)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===fl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hl)return a===Wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===dl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:yg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends bi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,v=null,_=typeof XRWebGLBinding<"u",m=new Jc,p={},S=t.getContextAttributes(),M=null,x=null,A=[],C=[],R=new Me,P=null,w=new bn;w.viewport=new $t;let T=new bn;T.viewport=new $t;let I=[w,T],W=new So,O=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Y=A[Z];return Y===void 0&&(Y=new Qr,A[Z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Z){let Y=A[Z];return Y===void 0&&(Y=new Qr,A[Z]=Y),Y.getGripSpace()},this.getHand=function(Z){let Y=A[Z];return Y===void 0&&(Y=new Qr,A[Z]=Y),Y.getHandSpace()};function X(Z){let Y=C.indexOf(Z.inputSource);if(Y===-1)return;let Ue=A[Y];Ue!==void 0&&(Ue.update(Z.inputSource,Z.frame,l||a),Ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<A.length;Z++){let Y=C[Z];Y!==null&&(C[Z]=null,A[Z].disconnect(Y))}O=null,U=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(M),d=null,f=null,u=null,r=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Je=null,ke=null;S.depth&&(ke=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=S.stencil?rs:Hr,Je=S.stencil?is:Ji);let pt={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(pt),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Xn(f.textureWidth,f.textureHeight,{format:Zn,type:Vn,depthTexture:new Ns(f.textureWidth,f.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ue={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Z){for(let Y=0;Y<Z.removed.length;Y++){let Ue=Z.removed[Y],Je=C.indexOf(Ue);Je>=0&&(C[Je]=null,A[Je].disconnect(Ue))}for(let Y=0;Y<Z.added.length;Y++){let Ue=Z.added[Y],Je=C.indexOf(Ue);if(Je===-1){for(let pt=0;pt<A.length;pt++)if(pt>=C.length){C.push(Ue),Je=pt;break}else if(C[pt]===null){C[pt]=Ue,Je=pt;break}if(Je===-1)break}let ke=A[Je];ke&&ke.connect(Ue)}}let V=new F,ne=new F;function fe(Z,Y,Ue){V.setFromMatrixPosition(Y.matrixWorld),ne.setFromMatrixPosition(Ue.matrixWorld);let Je=V.distanceTo(ne),ke=Y.projectionMatrix.elements,pt=Ue.projectionMatrix.elements,ut=ke[14]/(ke[10]-1),D=ke[14]/(ke[10]+1),de=(ke[9]+1)/ke[5],le=(ke[9]-1)/ke[5],se=(ke[8]-1)/ke[0],re=(pt[8]+1)/pt[0],Pe=ut*se,ge=ut*re,Ae=Je/(-se+re),mt=Ae*-se;if(Y.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(mt),Z.translateZ(Ae),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ke[10]===-1)Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let dt=ut+Ae,E=D+Ae,b=Pe-mt,H=ge+(Je-mt),K=de*D/E*dt,pe=le*D/E*dt;Z.projectionMatrix.makePerspective(b,H,K,pe,dt,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Le(Z,Y){Y===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Y.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Y=Z.near,Ue=Z.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),W.near=T.near=w.near=Y,W.far=T.far=w.far=Ue,(O!==W.near||U!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),O=W.near,U=W.far),W.layers.mask=Z.layers.mask|6,w.layers.mask=W.layers.mask&3,T.layers.mask=W.layers.mask&5;let Je=Z.parent,ke=W.cameras;Le(W,Je);for(let pt=0;pt<ke.length;pt++)Le(ke[pt],Je);ke.length===2?fe(W,w,T):W.projectionMatrix.copy(w.projectionMatrix),q(Z,W,Je)};function q(Z,Y,Ue){Ue===null?Z.matrix.copy(Y.matrixWorld):(Z.matrix.copy(Ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Y.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(Z){return p[Z]};let _e=null;function ze(Z,Y){if(h=Y.getViewerPose(l||a),v=Y,h!==null){let Ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Je=!1;Ue.length!==W.cameras.length&&(W.cameras.length=0,Je=!0);for(let D=0;D<Ue.length;D++){let de=Ue[D],le=null;if(d!==null)le=d.getViewport(de);else{let re=u.getViewSubImage(f,de);le=re.viewport,D===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let se=I[D];se===void 0&&(se=new bn,se.layers.enable(D),se.viewport=new $t,I[D]=se),se.matrix.fromArray(de.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(de.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(le.x,le.y,le.width,le.height),D===0&&(W.matrix.copy(se.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Je===!0&&W.cameras.push(se)}let ke=r.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let D=u.getDepthInformation(Ue[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(ke&&ke.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Ue.length;D++){let de=Ue[D].camera;if(de){let le=p[de];le||(le=new Fs,p[de]=le);let se=u.getCameraImage(de);le.sourceTexture=se}}}}for(let Ue=0;Ue<A.length;Ue++){let Je=C[Ue],ke=A[Ue];Je!==null&&ke!==void 0&&ke.update(Je,Y,l||a)}_e&&_e(Z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),v=null}let ae=new cf;ae.setAnimationLoop(ze),this.setAnimationLoop=function(Z){_e=Z},this.dispose=function(){}}},Mr=new hn,Sg=new Lt;function bg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,Mr.copy(x),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),m.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(Mr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function wg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let x=M.program;n.uniformBlockBinding(S,x)}function l(S,M){let x=r[S.id];x===void 0&&(v(S),x=h(S),r[S.id]=x,S.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(S,A);let C=e.render.frame;s[S.id]!==C&&(f(S),s[S.id]=C)}function h(S){let M=u();S.__bindingPointIndex=M;let x=i.createBuffer(),A=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=r[S.id],x=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,R=x.length;C<R;C++){let P=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,T=P.length;w<T;w++){let I=P[w];if(d(I,C,w,A)===!0){let W=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],U=0;for(let X=0;X<O.length;X++){let G=O[X],Q=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,W+U,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,U),U+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,x,A){let C=S.value,R=M+"_"+x;if(A[R]===void 0)return typeof C=="number"||typeof C=="boolean"?A[R]=C:A[R]=C.clone(),!0;{let P=A[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return A[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function v(S){let M=S.uniforms,x=0,A=16;for(let R=0,P=M.length;R<P;R++){let w=Array.isArray(M[R])?M[R]:[M[R]];for(let T=0,I=w.length;T<I;T++){let W=w[T],O=Array.isArray(W.value)?W.value:[W.value];for(let U=0,X=O.length;U<X;U++){let G=O[U],Q=_(G),V=x%A,ne=V%Q.boundary,fe=V+ne;x+=ne,fe!==0&&A-fe<Q.storage&&(x+=A-fe),W.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=Q.storage}}}let C=x%A;return C>0&&(x+=A-C),S.__size=x,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Ml=class{constructor(e={}){let{canvas:t=Ru(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=kt;let C=0,R=0,P=null,w=-1,T=null,I=new $t,W=new $t,O=null,U=new je(0),X=0,G=t.width,Q=t.height,V=1,ne=null,fe=null,Le=new $t(0,0,G,Q),q=new $t(0,0,G,Q),_e=!1,ze=new $r,ae=!1,Z=!1,Y=new Lt,Ue=new F,Je=new $t,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function ut(){return P===null?V:1}let D=n;function de(y,L){return t.getContext(y,L)}try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),D===null){let L="webgl2";if(D=de(L,y),D===null)throw de(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let le,se,re,Pe,ge,Ae,mt,dt,E,b,H,K,pe,j,rt,ve,it,st,Ce,Ye,ft,at,Xe,vt;function z(){le=new Gm(D),le.init(),at=new _g(D,le),se=new Nm(D,le,e,at),re=new vg(D,le),se.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),Pe=new Xm(D),ge=new rg,Ae=new xg(D,le,re,ge,se,at,Pe),mt=new Om(x),dt=new Vm(x),E=new Jd(D),Xe=new Dm(D,E),b=new Hm(D,E,Pe,Xe),H=new Zm(D,b,E,Pe),Ce=new qm(D,se,Ae),ve=new Fm(ge),K=new ig(x,mt,dt,le,se,Xe,ve),pe=new bg(x,ge),j=new ag,rt=new fg(le),st=new Pm(x,mt,dt,re,H,d,c),it=new mg(x,H,se),vt=new wg(D,Pe,se,re),Ye=new Um(D,le,Pe),ft=new Wm(D,le,Pe),Pe.programs=K.programs,x.capabilities=se,x.extensions=le,x.properties=ge,x.renderLists=j,x.shadowMap=it,x.state=re,x.info=Pe}z();let Ee=new Kc(x,D);this.xr=Ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=le.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=le.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(G,Q,!1))},this.getSize=function(y){return y.set(G,Q)},this.setSize=function(y,L,B=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=y,Q=L,t.width=Math.floor(y*V),t.height=Math.floor(L*V),B===!0&&(t.style.width=y+"px",t.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(G*V,Q*V).floor()},this.setDrawingBufferSize=function(y,L,B){G=y,Q=L,V=B,t.width=Math.floor(y*B),t.height=Math.floor(L*B),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(Le)},this.setViewport=function(y,L,B,k){y.isVector4?Le.set(y.x,y.y,y.z,y.w):Le.set(y,L,B,k),re.viewport(I.copy(Le).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(q)},this.setScissor=function(y,L,B,k){y.isVector4?q.set(y.x,y.y,y.z,y.w):q.set(y,L,B,k),re.scissor(W.copy(q).multiplyScalar(V).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(y){re.setScissorTest(_e=y)},this.setOpaqueSort=function(y){ne=y},this.setTransparentSort=function(y){fe=y},this.getClearColor=function(y){return y.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,B=!0){let k=0;if(y){let N=!1;if(P!==null){let $=P.texture.format;N=$===Go||$===Vo||$===ko}if(N){let $=P.texture.type,oe=$===Vn||$===Ji||$===ts||$===is||$===Oo||$===Bo,ee=st.getClearColor(),te=st.getClearAlpha(),Ne=ee.r,He=ee.g,Fe=ee.b;oe?(v[0]=Ne,v[1]=He,v[2]=Fe,v[3]=te,D.clearBufferuiv(D.COLOR,0,v)):(_[0]=Ne,_[1]=He,_[2]=Fe,_[3]=te,D.clearBufferiv(D.COLOR,0,_))}else k|=D.COLOR_BUFFER_BIT}L&&(k|=D.DEPTH_BUFFER_BIT),B&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),st.dispose(),j.dispose(),rt.dispose(),ge.dispose(),mt.dispose(),dt.dispose(),H.dispose(),Xe.dispose(),vt.dispose(),K.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",J),Ee.removeEventListener("sessionend",he),Se.stop()};function Ve(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ke(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=Pe.autoReset,L=it.enabled,B=it.autoUpdate,k=it.needsUpdate,N=it.type;z(),Pe.autoReset=y,it.enabled=L,it.autoUpdate=B,it.needsUpdate=k,it.type=N}function Te(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ce(y){let L=y.target;L.removeEventListener("dispose",ce),tt(L)}function tt(y){gt(y),ge.remove(y)}function gt(y){let L=ge.get(y).programs;L!==void 0&&(L.forEach(function(B){K.releaseProgram(B)}),y.isShaderMaterial&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,B,k,N,$){L===null&&(L=ke);let oe=N.isMesh&&N.matrixWorld.determinant()<0,ee=Oe(y,L,B,k,N);re.setMaterial(k,oe);let te=B.index,Ne=1;if(k.wireframe===!0){if(te=b.getWireframeAttribute(B),te===void 0)return;Ne=2}let He=B.drawRange,Fe=B.attributes.position,ot=He.start*Ne,ht=(He.start+He.count)*Ne;$!==null&&(ot=Math.max(ot,$.start*Ne),ht=Math.min(ht,($.start+$.count)*Ne)),te!==null?(ot=Math.max(ot,0),ht=Math.min(ht,te.count)):Fe!=null&&(ot=Math.max(ot,0),ht=Math.min(ht,Fe.count));let _t=ht-ot;if(_t<0||_t===1/0)return;Xe.setup(N,k,ee,B,te);let St,zt=Ye;if(te!==null&&(St=E.get(te),zt=ft,zt.setIndex(St)),N.isMesh)k.wireframe===!0?(re.setLineWidth(k.wireframeLinewidth*ut()),zt.setMode(D.LINES)):zt.setMode(D.TRIANGLES);else if(N.isLine){let lt=k.linewidth;lt===void 0&&(lt=1),re.setLineWidth(lt*ut()),N.isLineSegments?zt.setMode(D.LINES):N.isLineLoop?zt.setMode(D.LINE_LOOP):zt.setMode(D.LINE_STRIP)}else N.isPoints?zt.setMode(D.POINTS):N.isSprite&&zt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))zt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let lt=N._multiDrawStarts,Be=N._multiDrawCounts,et=N._multiDrawCount,nt=te?E.get(te).bytesPerElement:1,Et=ge.get(k).currentProgram.getUniforms();for(let xt=0;xt<et;xt++)Et.setValue(D,"_gl_DrawID",xt),zt.render(lt[xt]/nt,Be[xt])}else if(N.isInstancedMesh)zt.renderInstances(ot,_t,N.count);else if(B.isInstancedBufferGeometry){let lt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Be=Math.min(B.instanceCount,lt);zt.renderInstances(ot,_t,Be)}else zt.render(ot,_t)};function Gt(y,L,B){y.transparent===!0&&y.side===rn&&y.forceSinglePass===!1?(y.side=dn,y.needsUpdate=!0,Qe(y,L,B),y.side=Mi,y.needsUpdate=!0,Qe(y,L,B),y.side=rn):Qe(y,L,B)}this.compile=function(y,L,B=null){B===null&&(B=y),p=rt.get(B),p.init(L),M.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),y!==B&&y.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let k=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let $=N.material;if($)if(Array.isArray($))for(let oe=0;oe<$.length;oe++){let ee=$[oe];Gt(ee,B,N),k.add(ee)}else Gt($,B,N),k.add($)}),p=M.pop(),k},this.compileAsync=function(y,L,B=null){let k=this.compile(y,L,B);return new Promise(N=>{function $(){if(k.forEach(function(oe){ge.get(oe).currentProgram.isReady()&&k.delete(oe)}),k.size===0){N(y);return}setTimeout($,10)}le.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Ut=null;function g(y){Ut&&Ut(y)}function J(){Se.stop()}function he(){Se.start()}let Se=new cf;Se.setAnimationLoop(g),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(y){Ut=y,Ee.setAnimationLoop(y),y===null?Se.stop():Se.start()},Ee.addEventListener("sessionstart",J),Ee.addEventListener("sessionend",he),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(L),L=Ee.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,L,P),p=rt.get(y,M.length),p.init(L),M.push(p),Y.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ze.setFromProjectionMatrix(Y,jn,L.reversedDepth),Z=this.localClippingEnabled,ae=ve.init(this.clippingPlanes,Z),m=j.get(y,S.length),m.init(),S.push(m),Ee.enabled===!0&&Ee.isPresenting===!0){let $=x.xr.getDepthSensingMesh();$!==null&&ye($,L,-1/0,x.sortObjects)}ye(y,L,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,fe),pt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,pt&&st.addToRenderList(m,y),this.info.render.frame++,ae===!0&&ve.beginShadows();let B=p.state.shadowsArray;it.render(B,y,L),ae===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,N=m.transmissive;if(p.setupLights(),L.isArrayCamera){let $=L.cameras;if(N.length>0)for(let oe=0,ee=$.length;oe<ee;oe++){let te=$[oe];be(k,N,y,te)}pt&&st.render(y);for(let oe=0,ee=$.length;oe<ee;oe++){let te=$[oe];ie(m,y,te,te.viewport)}}else N.length>0&&be(k,N,y,L),pt&&st.render(y),ie(m,y,L);P!==null&&R===0&&(Ae.updateMultisampleRenderTarget(P),Ae.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(x,y,L),Xe.resetDefaultState(),w=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],ae===!0&&ve.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ye(y,L,B,k){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)B=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ze.intersectsSprite(y)){k&&Je.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Y);let oe=H.update(y),ee=y.material;ee.visible&&m.push(y,oe,ee,B,Je.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ze.intersectsObject(y))){let oe=H.update(y),ee=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Je.copy(y.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Je.copy(oe.boundingSphere.center)),Je.applyMatrix4(y.matrixWorld).applyMatrix4(Y)),Array.isArray(ee)){let te=oe.groups;for(let Ne=0,He=te.length;Ne<He;Ne++){let Fe=te[Ne],ot=ee[Fe.materialIndex];ot&&ot.visible&&m.push(y,oe,ot,B,Je.z,Fe)}}else ee.visible&&m.push(y,oe,ee,B,Je.z,null)}}let $=y.children;for(let oe=0,ee=$.length;oe<ee;oe++)ye($[oe],L,B,k)}function ie(y,L,B,k){let N=y.opaque,$=y.transmissive,oe=y.transparent;p.setupLightsView(B),ae===!0&&ve.setGlobalState(x.clippingPlanes,B),k&&re.viewport(I.copy(k)),N.length>0&&Ge(N,L,B),$.length>0&&Ge($,L,B),oe.length>0&&Ge(oe,L,B),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function be(y,L,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Xn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?ns:Vn,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let $=p.state.transmissionRenderTarget[k.id],oe=k.viewport||I;$.setSize(oe.z*x.transmissionResolutionScale,oe.w*x.transmissionResolutionScale);let ee=x.getRenderTarget(),te=x.getActiveCubeFace(),Ne=x.getActiveMipmapLevel();x.setRenderTarget($),x.getClearColor(U),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),pt&&st.render(B);let He=x.toneMapping;x.toneMapping=Li;let Fe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),ae===!0&&ve.setGlobalState(x.clippingPlanes,k),Ge(y,B,k),Ae.updateMultisampleRenderTarget($),Ae.updateRenderTargetMipmap($),le.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let ht=0,_t=L.length;ht<_t;ht++){let St=L[ht],zt=St.object,lt=St.geometry,Be=St.material,et=St.group;if(Be.side===rn&&zt.layers.test(k.layers)){let nt=Be.side;Be.side=dn,Be.needsUpdate=!0,ue(zt,B,k,lt,Be,et),Be.side=nt,Be.needsUpdate=!0,ot=!0}}ot===!0&&(Ae.updateMultisampleRenderTarget($),Ae.updateRenderTargetMipmap($))}x.setRenderTarget(ee,te,Ne),x.setClearColor(U,X),Fe!==void 0&&(k.viewport=Fe),x.toneMapping=He}function Ge(y,L,B){let k=L.isScene===!0?L.overrideMaterial:null;for(let N=0,$=y.length;N<$;N++){let oe=y[N],ee=oe.object,te=oe.geometry,Ne=oe.group,He=oe.material;He.allowOverride===!0&&k!==null&&(He=k),ee.layers.test(B.layers)&&ue(ee,L,B,te,He,Ne)}}function ue(y,L,B,k,N,$){y.onBeforeRender(x,L,B,k,N,$),y.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(x,L,B,k,y,$),N.transparent===!0&&N.side===rn&&N.forceSinglePass===!1?(N.side=dn,N.needsUpdate=!0,x.renderBufferDirect(B,L,k,N,y,$),N.side=Mi,N.needsUpdate=!0,x.renderBufferDirect(B,L,k,N,y,$),N.side=rn):x.renderBufferDirect(B,L,k,N,y,$),y.onAfterRender(x,L,B,k,N,$)}function Qe(y,L,B){L.isScene!==!0&&(L=ke);let k=ge.get(y),N=p.state.lights,$=p.state.shadowsArray,oe=N.state.version,ee=K.getParameters(y,N.state,$,L,B),te=K.getProgramCacheKey(ee),Ne=k.programs;k.environment=y.isMeshStandardMaterial?L.environment:null,k.fog=L.fog,k.envMap=(y.isMeshStandardMaterial?dt:mt).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",ce),Ne=new Map,k.programs=Ne);let He=Ne.get(te);if(He!==void 0){if(k.currentProgram===He&&k.lightsStateVersion===oe)return we(y,ee),He}else ee.uniforms=K.getUniforms(y),y.onBeforeCompile(ee,x),He=K.acquireProgram(ee,te),Ne.set(te,He),k.uniforms=ee.uniforms;let Fe=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Fe.clippingPlanes=ve.uniform),we(y,ee),k.needsLights=De(y),k.lightsStateVersion=oe,k.needsLights&&(Fe.ambientLightColor.value=N.state.ambient,Fe.lightProbe.value=N.state.probe,Fe.directionalLights.value=N.state.directional,Fe.directionalLightShadows.value=N.state.directionalShadow,Fe.spotLights.value=N.state.spot,Fe.spotLightShadows.value=N.state.spotShadow,Fe.rectAreaLights.value=N.state.rectArea,Fe.ltc_1.value=N.state.rectAreaLTC1,Fe.ltc_2.value=N.state.rectAreaLTC2,Fe.pointLights.value=N.state.point,Fe.pointLightShadows.value=N.state.pointShadow,Fe.hemisphereLights.value=N.state.hemi,Fe.directionalShadowMap.value=N.state.directionalShadowMap,Fe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Fe.spotShadowMap.value=N.state.spotShadowMap,Fe.spotLightMatrix.value=N.state.spotLightMatrix,Fe.spotLightMap.value=N.state.spotLightMap,Fe.pointShadowMap.value=N.state.pointShadowMap,Fe.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=He,k.uniformsList=null,He}function We(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=ls.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function we(y,L){let B=ge.get(y);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function Oe(y,L,B,k,N){L.isScene!==!0&&(L=ke),Ae.resetTextureUnits();let $=L.fog,oe=k.isMeshStandardMaterial?L.environment:null,ee=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lr,te=(k.isMeshStandardMaterial?dt:mt).get(k.envMap||oe),Ne=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,He=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Fe=!!B.morphAttributes.position,ot=!!B.morphAttributes.normal,ht=!!B.morphAttributes.color,_t=Li;k.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=x.toneMapping);let St=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,zt=St!==void 0?St.length:0,lt=ge.get(k),Be=p.state.lights;if(ae===!0&&(Z===!0||y!==T)){let It=y===T&&k.id===w;ve.setState(k,y,It)}let et=!1;k.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==Be.state.version||lt.outputColorSpace!==ee||N.isBatchedMesh&&lt.batching===!1||!N.isBatchedMesh&&lt.batching===!0||N.isBatchedMesh&&lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&lt.instancing===!1||!N.isInstancedMesh&&lt.instancing===!0||N.isSkinnedMesh&&lt.skinning===!1||!N.isSkinnedMesh&&lt.skinning===!0||N.isInstancedMesh&&lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&lt.instancingMorph===!1&&N.morphTexture!==null||lt.envMap!==te||k.fog===!0&&lt.fog!==$||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==ve.numPlanes||lt.numIntersection!==ve.numIntersection)||lt.vertexAlphas!==Ne||lt.vertexTangents!==He||lt.morphTargets!==Fe||lt.morphNormals!==ot||lt.morphColors!==ht||lt.toneMapping!==_t||lt.morphTargetsCount!==zt)&&(et=!0):(et=!0,lt.__version=k.version);let nt=lt.currentProgram;et===!0&&(nt=Qe(k,L,N));let Et=!1,xt=!1,Mt=!1,Tt=nt.getUniforms(),Ht=lt.uniforms;if(re.useProgram(nt.program)&&(Et=!0,xt=!0,Mt=!0),k.id!==w&&(w=k.id,xt=!0),Et||T!==y){re.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Tt.setValue(D,"projectionMatrix",y.projectionMatrix),Tt.setValue(D,"viewMatrix",y.matrixWorldInverse);let Pt=Tt.map.cameraPosition;Pt!==void 0&&Pt.setValue(D,Ue.setFromMatrixPosition(y.matrixWorld)),se.logarithmicDepthBuffer&&Tt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Tt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),T!==y&&(T=y,xt=!0,Mt=!0)}if(N.isSkinnedMesh){Tt.setOptional(D,N,"bindMatrix"),Tt.setOptional(D,N,"bindMatrixInverse");let It=N.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),Tt.setValue(D,"boneTexture",It.boneTexture,Ae))}N.isBatchedMesh&&(Tt.setOptional(D,N,"batchingTexture"),Tt.setValue(D,"batchingTexture",N._matricesTexture,Ae),Tt.setOptional(D,N,"batchingIdTexture"),Tt.setValue(D,"batchingIdTexture",N._indirectTexture,Ae),Tt.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&Tt.setValue(D,"batchingColorTexture",N._colorsTexture,Ae));let Zt=B.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&Ce.update(N,B,nt),(xt||lt.receiveShadow!==N.receiveShadow)&&(lt.receiveShadow=N.receiveShadow,Tt.setValue(D,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ht.envMap.value=te,Ht.flipEnvMap.value=te.isCubeTexture&&te.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&L.environment!==null&&(Ht.envMapIntensity.value=L.environmentIntensity),xt&&(Tt.setValue(D,"toneMappingExposure",x.toneMappingExposure),lt.needsLights&&Re(Ht,Mt),$&&k.fog===!0&&pe.refreshFogUniforms(Ht,$),pe.refreshMaterialUniforms(Ht,k,V,Q,p.state.transmissionRenderTarget[y.id]),ls.upload(D,We(lt),Ht,Ae)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ls.upload(D,We(lt),Ht,Ae),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Tt.setValue(D,"center",N.center),Tt.setValue(D,"modelViewMatrix",N.modelViewMatrix),Tt.setValue(D,"normalMatrix",N.normalMatrix),Tt.setValue(D,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let It=k.uniformsGroups;for(let Pt=0,Rt=It.length;Pt<Rt;Pt++){let an=It[Pt];vt.update(an,nt),vt.bind(an,nt)}}return nt}function Re(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function De(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,L,B){let k=ge.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ge.get(y.texture).__webglTexture=L,ge.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:B,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let B=ge.get(y);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0};let Ie=D.createFramebuffer();this.setRenderTarget=function(y,L=0,B=0){P=y,C=L,R=B;let k=!0,N=null,$=!1,oe=!1;if(y){let te=ge.get(y);if(te.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(D.FRAMEBUFFER,null),k=!1;else if(te.__webglFramebuffer===void 0)Ae.setupRenderTarget(y);else if(te.__hasExternalTextures)Ae.rebindTextures(y,ge.get(y.texture).__webglTexture,ge.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Fe=y.depthTexture;if(te.__boundDepthTexture!==Fe){if(Fe!==null&&ge.has(Fe)&&(y.width!==Fe.image.width||y.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(y)}}let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(oe=!0);let He=ge.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(He[L])?N=He[L][B]:N=He[L],$=!0):y.samples>0&&Ae.useMultisampledRTT(y)===!1?N=ge.get(y).__webglMultisampledFramebuffer:Array.isArray(He)?N=He[B]:N=He,I.copy(y.viewport),W.copy(y.scissor),O=y.scissorTest}else I.copy(Le).multiplyScalar(V).floor(),W.copy(q).multiplyScalar(V).floor(),O=_e;if(B!==0&&(N=Ie),re.bindFramebuffer(D.FRAMEBUFFER,N)&&k&&re.drawBuffers(y,N),re.viewport(I),re.scissor(W),re.setScissorTest(O),$){let te=ge.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,te.__webglTexture,B)}else if(oe){let te=L;for(let Ne=0;Ne<y.textures.length;Ne++){let He=ge.get(y.textures[Ne]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ne,He.__webglTexture,B,te)}}else if(y!==null&&B!==0){let te=ge.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,te.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(y,L,B,k,N,$,oe,ee=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&oe!==void 0&&(te=te[oe]),te){re.bindFramebuffer(D.FRAMEBUFFER,te);try{let Ne=y.textures[ee],He=Ne.format,Fe=Ne.type;if(!se.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-k&&B>=0&&B<=y.height-N&&(y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ee),D.readPixels(L,B,k,N,at.convert(He),at.convert(Fe),$))}finally{let Ne=P!==null?ge.get(P).__webglFramebuffer:null;re.bindFramebuffer(D.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,L,B,k,N,$,oe,ee=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&oe!==void 0&&(te=te[oe]),te)if(L>=0&&L<=y.width-k&&B>=0&&B<=y.height-N){re.bindFramebuffer(D.FRAMEBUFFER,te);let Ne=y.textures[ee],He=Ne.format,Fe=Ne.type;if(!se.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,$.byteLength,D.STREAM_READ),y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ee),D.readPixels(L,B,k,N,at.convert(He),at.convert(Fe),0);let ht=P!==null?ge.get(P).__webglFramebuffer:null;re.bindFramebuffer(D.FRAMEBUFFER,ht);let _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Iu(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,$),D.deleteBuffer(ot),D.deleteSync(_t),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,B=0){let k=Math.pow(2,-B),N=Math.floor(y.image.width*k),$=Math.floor(y.image.height*k),oe=L!==null?L.x:0,ee=L!==null?L.y:0;Ae.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,B,0,0,oe,ee,N,$),re.unbindTexture()};let xe=D.createFramebuffer(),me=D.createFramebuffer();this.copyTextureToTexture=function(y,L,B=null,k=null,N=0,$=null){$===null&&(N!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=N,N=0):$=0);let oe,ee,te,Ne,He,Fe,ot,ht,_t,St=y.isCompressedTexture?y.mipmaps[$]:y.image;if(B!==null)oe=B.max.x-B.min.x,ee=B.max.y-B.min.y,te=B.isBox3?B.max.z-B.min.z:1,Ne=B.min.x,He=B.min.y,Fe=B.isBox3?B.min.z:0;else{let Zt=Math.pow(2,-N);oe=Math.floor(St.width*Zt),ee=Math.floor(St.height*Zt),y.isDataArrayTexture?te=St.depth:y.isData3DTexture?te=Math.floor(St.depth*Zt):te=1,Ne=0,He=0,Fe=0}k!==null?(ot=k.x,ht=k.y,_t=k.z):(ot=0,ht=0,_t=0);let zt=at.convert(L.format),lt=at.convert(L.type),Be;L.isData3DTexture?(Ae.setTexture3D(L,0),Be=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ae.setTexture2DArray(L,0),Be=D.TEXTURE_2D_ARRAY):(Ae.setTexture2D(L,0),Be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let et=D.getParameter(D.UNPACK_ROW_LENGTH),nt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Et=D.getParameter(D.UNPACK_SKIP_PIXELS),xt=D.getParameter(D.UNPACK_SKIP_ROWS),Mt=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fe);let Tt=y.isDataArrayTexture||y.isData3DTexture,Ht=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let Zt=ge.get(y),It=ge.get(L),Pt=ge.get(Zt.__renderTarget),Rt=ge.get(It.__renderTarget);re.bindFramebuffer(D.READ_FRAMEBUFFER,Pt.__webglFramebuffer),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let an=0;an<te;an++)Tt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(y).__webglTexture,N,Fe+an),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(L).__webglTexture,$,_t+an)),D.blitFramebuffer(Ne,He,oe,ee,ot,ht,oe,ee,D.DEPTH_BUFFER_BIT,D.NEAREST);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||ge.has(y)){let Zt=ge.get(y),It=ge.get(L);re.bindFramebuffer(D.READ_FRAMEBUFFER,xe),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,me);for(let Pt=0;Pt<te;Pt++)Tt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,N,Fe+Pt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,N),Ht?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,$,_t+Pt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,$),N!==0?D.blitFramebuffer(Ne,He,oe,ee,ot,ht,oe,ee,D.COLOR_BUFFER_BIT,D.NEAREST):Ht?D.copyTexSubImage3D(Be,$,ot,ht,_t+Pt,Ne,He,oe,ee):D.copyTexSubImage2D(Be,$,ot,ht,Ne,He,oe,ee);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ht?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Be,$,ot,ht,_t,oe,ee,te,zt,lt,St.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Be,$,ot,ht,_t,oe,ee,te,zt,St.data):D.texSubImage3D(Be,$,ot,ht,_t,oe,ee,te,zt,lt,St):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,$,ot,ht,oe,ee,zt,lt,St.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,$,ot,ht,St.width,St.height,zt,St.data):D.texSubImage2D(D.TEXTURE_2D,$,ot,ht,oe,ee,zt,lt,St);D.pixelStorei(D.UNPACK_ROW_LENGTH,et),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Et),D.pixelStorei(D.UNPACK_SKIP_ROWS,xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mt),$===0&&L.generateMipmaps&&D.generateMipmap(Be),re.unbindTexture()},this.initRenderTarget=function(y){ge.get(y).__webglFramebuffer===void 0&&Ae.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ae.setTextureCube(y,0):y.isData3DTexture?Ae.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ae.setTexture2DArray(y,0):Ae.setTexture2D(y,0),re.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,re.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Gn=Uint8Array,us=Uint16Array,Tg=Int32Array,pf=new Gn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mf=new Gn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Cg=new Gn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),gf=function(i,e){for(var t=new us(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Tg(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},vf=gf(pf,2),xf=vf.b,Eg=vf.r;xf[28]=258,Eg[258]=28;var _f=gf(mf,0),Ag=_f.b,t5=_f.r,nh=new us(32768);for(Bt=0;Bt<32768;++Bt)Ii=(Bt&43690)>>1|(Bt&21845)<<1,Ii=(Ii&52428)>>2|(Ii&13107)<<2,Ii=(Ii&61680)>>4|(Ii&3855)<<4,nh[Bt]=((Ii&65280)>>8|(Ii&255)<<8)>>1;var Ii,Bt,la=(function(i,e,t){for(var n=i.length,r=0,s=new us(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new us(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new us(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],h=e-i[r],u=a[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[nh[u]>>c]=l}else for(o=new us(n),r=0;r<n;++r)i[r]&&(o[r]=nh[a[i[r]-1]++]>>15-i[r]);return o}),ca=new Gn(288);for(Bt=0;Bt<144;++Bt)ca[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)ca[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)ca[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)ca[Bt]=8;var Bt,yf=new Gn(32);for(Bt=0;Bt<32;++Bt)yf[Bt]=5;var Bt;var Lg=la(ca,9,1);var Rg=la(yf,5,1),eh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ri=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},th=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Ig=function(i){return(i+7)/8|0},Pg=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Gn(i.subarray(e,t))};var Dg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],si=function(i,e,t){var n=new Error(e||Dg[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,si),!t)throw n;return n},Ug=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,v=e.d,_=e.m,m=e.n;if(!r||h&&!d)return o?new Gn(0):t.subarray(0,e.b||0);o&&(t=new Gn(r*3));var p=function(pt){var ut=t.length;if(pt>ut){var D=new Gn(Math.max(ut*2,pt));D.set(t),t=D}};do{if(!d){h=ri(i,u,1);var S=ri(i,u+1,3);if(u+=3,S)if(S==1)d=Lg,v=Rg,_=9,m=5;else if(S==2){var C=ri(i,u,31)+257,R=ri(i,u+10,15)+4,P=C+ri(i,u+5,31)+1;u+=14;for(var w=new Gn(P),T=new Gn(19),I=0;I<R;++I)T[Cg[I]]=ri(i,u+I*3,7);u+=R*3;for(var W=eh(T),O=(1<<W)-1,U=la(T,W,1),I=0;I<P;){var X=U[ri(i,u,O)];u+=X&15;var M=X>>4;if(M<16)w[I++]=M;else{var G=0,Q=0;for(M==16?(Q=3+ri(i,u,3),u+=2,G=w[I-1]):M==17?(Q=3+ri(i,u,7),u+=3):M==18&&(Q=11+ri(i,u,127),u+=7);Q--;)w[I++]=G}}var V=w.subarray(0,C),ne=w.subarray(C);_=eh(V),m=eh(ne),d=la(V,_,1),v=la(ne,m,1)}else si(1);else{var M=Ig(u)+4,x=i[M-4]|i[M-3]<<8,A=M+x;if(A>r){c&&si(0);break}l&&p(f+x),t.set(i.subarray(M,Math.min(A,M+t.length-f)),f),e.b=f+=x,e.p=u=A*8,e.f=h;continue}if(u>a){c&&si(0);break}}l&&p(f+131072);for(var fe=(1<<_)-1,Le=(1<<m)-1,q=u;;q=u){var G=d[th(i,u)&fe],_e=G>>4;if(u+=G&15,u>a){c&&si(0);break}if(G||si(2),_e<256)t[f++]=_e;else if(_e==256){q=u,d=null;break}else{var ze=_e-254;if(_e>264){var I=_e-257,ae=pf[I];ze=ri(i,u,(1<<ae)-1)+xf[I],u+=ae}var Z=v[th(i,u)&Le],Y=Z>>4;Z||si(3),u+=Z&15;var ne=Ag[Y];if(Y>3){var ae=mf[Y];ne+=th(i,u)&(1<<ae)-1,u+=ae}if(u>a){c&&si(0);break}l&&p(f+131072);var Ue=f+ze;if(f<ne){var Je=s-ne,ke=Math.min(ne,Ue);for(Je+f<0&&si(3);f<ke;++f)t[f]=n[Je+f]}for(;f<Ue;++f)t[f]=t[f-ne]}}e.l=d,e.p=q,e.b=f,e.f=h,d&&(h=1,e.m=_,e.d=v,e.n=m)}while(!h&&(l||f<t.length));return f!=t.length&&o?Pg(t,0,f):t.subarray(0,f)};var Ng=new Gn(0);var Fg=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&si(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Og=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Mf(i,e){var t=Fg(i),n=i.length-t-8,r=Og(i);return(n<0||r>n*1032)&&si(6,"invalid gzip data"),Ug(i.subarray(t,-8),{i:2},e&&e.out||new Gn(r),e&&e.dictionary)}var Bg=typeof TextDecoder<"u"&&new TextDecoder,zg=0;try{Bg.decode(Ng,{stream:!0}),zg=1}catch{}function Sf(i){let e=Mf(new Uint8Array(i)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),r=4+t,s={};for(let a in n.p){s[a]={};for(let o in n.p[a]){let[c,l,h]=n.p[a][o],u=new Jt,f=r+c,d=new Float32Array(l*3),v=new Int8Array(l*4),_=new Uint8Array(l*4),m=new Uint16Array(h),p=h/3;for(let M=0;M<3;M++){let x=0;for(let A=0;A<l;A++){let C=e[f+A]|e[f+l+A]<<8;x+=C>>>1^-(C&1),d[A*3+M]=x*n.s}f+=2*l}for(let M=0;M<4;M++){let x=0;for(let A=0;A<l;A++)x=x+e[f+A]<<24>>24,M<3?v[A*4+M]=x:_[A*4]=x*2;f+=l}let S=-1;for(let M=0;M<h;M++){let x=M%3,A=(M-x)/3,C=e[f+x*2*p+A]|e[f+(x*2+1)*p+A]<<8,R=S+1-C;m[M]=R,R>S&&(S=R)}u.setAttribute("position",new Ft(d,3)),u.setAttribute("normal",new Ft(v,4,!0)),u.setAttribute("ao",new Ft(_,4,!0)),u.setIndex(new Ft(m,1)),u.computeBoundingSphere(),s[a][o]=u}}return s}var kg={aoK:{value:1}},Vg={value:0},Gg={value:1},bf="float bw=smoothstep(1.95,2.65,position.y)*uFlex;float bc=cos(bw),bs=-sin(bw);",wf="vec2 bq=transformed.xy-vec2(-.55,2.12);transformed.xy=vec2(-.55,2.12)+vec2(bq.x*bc-bq.y*bs,bq.x*bs+bq.y*bc);";function Hg(i){let e=new Ei({depthPacking:xr});return e.onBeforeCompile=t=>{t.uniforms.uFlex=i,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uFlex;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+bf+wf)},e}function un(i,e={}){let t=new zn(i);return t.userData.hot={value:0},t.onBeforeCompile=n=>{n.uniforms.aoK=e.aoK||kg.aoK,n.uniforms.hot=t.userData.hot,n.uniforms.uFlex=e.flex||Vg,n.uniforms.uMir=e.mir||Gg,e.decal&&(n.uniforms.decal={value:e.decal}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ao;uniform float uFlex;varying float vAo;varying vec3 vOp;varying vec3 vOn;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+bf+"objectNormal.xy=vec2(objectNormal.x*bc-objectNormal.y*bs,objectNormal.x*bs+objectNormal.y*bc);").replace("#include <begin_vertex>",`#include <begin_vertex>
`+wf+"vAo=ao.x;vOp=position;vOn=normal;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float aoK;uniform float hot;uniform float uMir;varying float vAo;varying vec3 vOp;varying vec3 vOn;`+(e.decal?"uniform sampler2D decal;":"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(e.decal?`vec2 duv;${e.decalUv};vec4 dc=texture2D(decal,duv);float dm=smoothstep(.45,.7,abs(normalize(vOn).z))*step(0.,duv.x)*step(duv.x,1.)*step(0.,duv.y)*step(duv.y,1.);diffuseColor.rgb=mix(diffuseColor.rgb,dc.rgb,dc.a*dm);`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(e.groove?`float gd=${e.groove};float gw=fwidth(gd)+.0035;float gv=1.-smoothstep(.009,.009+gw*1.5,abs(gd));vec3 gn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));vec3 gg=dFdx(gd)*cross(dFdy(-vViewPosition),normal)+dFdy(gd)*cross(normal,dFdx(-vViewPosition));float ge=smoothstep(.034,.012,abs(gd))*sign(gd);normal=normalize(normal-normalize(gg+1e-6)*ge*.45);`:"float gv=0.;")).replace("#include <clearcoat_normal_fragment_begin>","vec3 clearcoatNormal=normal;").replace("#include <opaque_fragment>",`float aoF=mix(1.,vAo,aoK);aoF=aoF*aoF*.35+aoF*.65;aoF*=1.-.86*gv;outgoingLight*=aoF;outgoingLight+=hot*vec3(1.,.16,.12)*(.35+.65*pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),1.5));
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"sr"+(e.decal?"d"+e.decalUv:"")+(e.groove||""),t}function Wg(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,512),r.translate(256,256),r.fillStyle=e,r.font="italic 900 46px Archivo,Arial,sans-serif",r.textAlign="center",r.textBaseline="middle";let s=[...i],a=196,o=s.reduce((u,f)=>u+r.measureText(f).width+3,0),c=0,l=Math.PI*2/(2*Math.PI*a)*(2*Math.PI*a/o);s.forEach(u=>{let f=r.measureText(u).width+3;c+=f/2*l,r.save(),r.rotate(c),r.translate(0,-a),r.fillText(u,0,0),r.restore(),c+=f/2*l});let h=new Cn(n);return h.colorSpace=kt,h.anisotropy=8,h}function Xg(i=1){let e=(S,M)=>new Me(S,M),t=[];t.push(e(.215,-.085),e(.215+.012,-.098)),t.push(e(.3,-.113),e(.335,-.112));let a=i?12:7;for(let S=0;S<=a;S++){let M=-Math.PI/2+Math.PI*S/a;t.push(e(.335+.065*Math.pow(Math.max(Math.cos(M),0),.78),.112*Math.sin(M)))}t.push(e(.3,.113),e(.215+.012,.098),e(.215,.085));let o=new Bn(t,i?44:22);o.rotateX(Math.PI/2);let c=o.attributes.position,l=o.attributes.uv;for(let S=0;S<c.count;S++)l.setXY(S,(c.getZ(S)>0?c.getX(S):-c.getX(S))/.8+.5,c.getY(S)/.8+.5);let h=new Rn;h.absarc(0,0,.222,0,Math.PI*2);let u=5;for(let S=0;S<u;S++){let M=S/u*Math.PI*2,x=new On,A=M+.17,C=M+Math.PI*2/u-.17;x.absarc(0,0,.185,A,C,!1),x.absarc(0,0,.128,C-.1,A+.1,!0),x.closePath(),h.holes.push(x)}let f=new On;f.absarc(0,0,.085,0,Math.PI*2,!0),h.holes.push(f);let d=new qn(h,{depth:.13,bevelEnabled:!0,bevelSize:.008,bevelThickness:.012,bevelSegments:i?2:1,curveSegments:i?14:6});d.translate(0,0,-.065);let v=[[.038,-.03],[.038,.03],[.052,.033],[.055,.024],[.09,.024],[.094,.033],[.11,.031],[.11,-.031],[.094,-.033],[.09,-.024],[.055,-.024],[.052,-.033],[.038,-.03]].map(S=>e(...S)),_=new Bn(v,i?26:12);_.rotateX(Math.PI/2);let m=new Bn([e(0,-.26),e(.036,-.26),e(.036,.235),e(.085,.235),e(.088,.245),e(.08,.272),e(.048,.276),e(.044,.262),e(.04,.25),e(0,.25)],i?18:8);m.rotateX(Math.PI/2);let p=new Bn([e(0,-.262),e(.04,-.262),e(.045,-.276),e(.08,-.272),e(.088,-.245),e(.085,-.235),e(0,-.235)].reverse(),i?18:8);p.rotateX(Math.PI/2);for(let S of[m,p,_,d,o])S.computeVertexNormals&&S!==o&&S.computeVertexNormals();return{tire:o,hub:d,bear:_,ax:m,nut:p}}var ha=(i,e)=>{let t=i.attributes.position.count,n=new Uint8Array(t*4),r=i.attributes.position;for(let s=0;s<t;s++)n[s*4]=255*Math.min(1,Math.max(0,e?e(r.getX(s),r.getY(s),r.getZ(s)):1));return i.setAttribute("ao",new Ft(n,4,!0)),i};function sh(i,e){let t=document.createElement("canvas");t.width=1024,t.height=740;let n=t.getContext("2d");n.scale(1024/1296,1024/1296),n.fillStyle=e,n.fill(new Path2D(i),"evenodd");let r=new Cn(t);return r.colorSpace=kt,r.anisotropy=8,r}var qg=[-1.245,-.415,.415,1.245],ih={},rh=null;function ah(i,e,t={}){let n=t.lod||"hi";if(!ih[n]){let p=ih[n]=Xg(n==="hi"?1:0);ha(p.hub,(S,M,x)=>(.45+.55*Math.min(1,Math.abs(x)/.07))*(Math.hypot(S,M)>.2?.75:1)),ha(p.bear),ha(p.ax),ha(p.nut),ha(p.tire,(S,M,x)=>.55+.45*Math.min(1,(Math.hypot(S,M)-.2)/.08))}let r=ih[n],s={value:0},a={value:t.left?-1:1},o=new Dt,c={},l=t.aoK||{value:1},h={shell:un({color:e.shell,roughness:.34,clearcoat:.9,clearcoatRoughness:.12,envMapIntensity:1},{aoK:l,flex:s,mir:a,groove:"min(abs(vOp.y-(1.36+.20*smoothstep(.5,-1.3,vOp.x)+.10*smoothstep(.7,1.5,vOp.x))),vOp.y>1.40?abs(vOp.x-(1.12-.35*(vOp.y-1.2))):9.)",decal:t.decal,decalUv:t.decal?"duv=vec2(((vOn.z>0.?vOp.x:-vOp.x)-(vOn.z>0.?-1.22:.50))/.72,(vOp.y-1.46)/.52)":""}),cuff:un({color:e.cuff,roughness:.36,clearcoat:.85,clearcoatRoughness:.14},{aoK:l,flex:s,mir:a,groove:"max(abs(vOp.y-(3.10+.12*(vOp.x+.5))),(vOp.x+.52)*2.)",decal:t.decal2,decalUv:t.decal2?"duv=vec2((vOn.z*uMir>0.?vOp.x+1.06:-vOp.x-.20)/.86,(vOp.y-2.33)/.62)":""}),liner:un({color:e.liner,roughness:.92,sheen:.6,sheenRoughness:.6,sheenColor:new je("#777")},{aoK:l,flex:s,mir:a}),tongue:un({color:e.tongue,roughness:.85,sheen:.8,sheenRoughness:.5,sheenColor:new je(e.tongue).lerp(new je("#fff"),.35)},{aoK:l,flex:s,mir:a}),frame:un({color:e.frame,roughness:.33,metalness:.8,clearcoat:.35},{aoK:l,flex:s,mir:a}),strap:un({color:e.strap,roughness:.6},{aoK:l,flex:s,mir:a}),buckle:un({color:e.buckle,roughness:.3,clearcoat:.6},{aoK:l,flex:s,mir:a}),laces:un({color:e.laces,roughness:.85},{aoK:l,flex:s,mir:a}),guard:un({color:e.guard,roughness:.55},{aoK:l,flex:s,mir:a})},u=Hg(s);t.left&&(o.scale.z=-1);for(let p in h){let S=new $e(i[p][n],h[p]);S.customDepthMaterial=u,S.name=p,S.castShadow=t.shadow!==!1,S.receiveShadow=t.shadow!==!1&&n==="hi",c[p]=S,o.add(S)}let f=un({color:"#fff",map:t.plain?null:(rh=rh||{})[e.wheel]||(rh[e.wheel]=Wg(" SOBRE RUEDAS \u2726 80 MM \u2726",e.wheelInk||"#7a3b00",e.wheel)),roughness:.32,clearcoat:.5,clearcoatRoughness:.3,emissive:e.wheel,emissiveIntensity:.1},{aoK:{value:1}});t.plain&&f.color.set(e.wheel);let d=un({color:e.hub,roughness:.35,clearcoat:.5},{aoK:{value:1}}),v=un({color:"#d9dce0",metalness:1,roughness:.2},{aoK:{value:1}}),_=v,m=un({color:"#c9ccd1",metalness:1,roughness:.25},{aoK:{value:1}});return h.tire=f,h.hub=d,h.bear=v,h.ax=m,c.wheels=qg.map(p=>{let S=new Dt;S.position.set(p,.4,0),t.left&&(S.scale.z=-1);let M=new Dt;S.add(M);let x=new $e(r.tire,f),A=new $e(r.hub,d),C=new $e(r.bear,v),R=new $e(r.bear,v);C.position.z=.055,R.position.z=-.055,M.add(x,A,C,R);let P=new $e(r.ax,m),w=new $e(r.nut,m);S.add(P,w);for(let T of[x,A])T.castShadow=t.shadow!==!1;return x.receiveShadow=A.receiveShadow=t.shadow!==!1&&n==="hi",o.add(S),{g:S,spin:M,t:x,h:A,b1:C,b2:R,a:P,n:w}}),{root:o,P:c,M:h,aoK:l,flex:s,left:!!t.left,spin(p){for(let S of c.wheels)S.spin.rotation.z=p}}}function Tf(i,e){let t=new Dt,n={value:1},r=un({color:e,roughness:.3,clearcoat:1,clearcoatRoughness:.1},{aoK:n}),s=un({color:"#1b1b1e",roughness:.8},{aoK:n}),a=new $e(i.helmet.hi,r),o=new $e(i.hstrap.hi,s);return a.castShadow=o.castShadow=!0,t.add(a,o),t.userData={M:[r,s]},t}function Cf(i,e="#ffffff",t="#6b4a3a",n="#ffd2a0"){let r=new Ti,s=new $e(new ni(20,24,16),new en({side:dn,uniforms:{a:{value:new je(e).multiplyScalar(.75)},b:{value:new je(t).multiplyScalar(.5)}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b;void main(){float h=normalize(p).y;gl_FragColor=vec4(mix(b,a,smoothstep(-.25,.55,h)),1.);}"}));r.add(s);let a=(l,h,u,f,d,v,_)=>{let m=new $e(new tn(v,_),new ti({color:new je(l).multiplyScalar(h),side:rn}));m.position.set(u,f,d),m.lookAt(0,0,0),r.add(m)};a("#ffffff",5,-4,9,5,7,4),a("#ffffff",3.2,9,4,5,2,8),a(n,3.5,-10,2,-3,3,9),a("#ffffff",2.2,0,3,-11,12,2),a("#15151a",1,0,-2,10,14,3);let o=new cs(i),c=o.fromScene(r,.03).texture;return o.dispose(),c}var wt=(i,e=0,t=1)=>i<e?e:i>t?t:i,Ze=(i,e,t)=>i+(e-i)*t,ct=(i,e,t)=>{let n=wt((t-i)/(e-i));return n*n*(3-2*n)};function Yn(i,e){let t=i.length/2;if(e<=i[0])return i[1];if(e>=i[2*t-2])return i[2*t-1];let n=0;for(;e>i[2*n+2];)n++;let r=f=>i[2*f],s=f=>i[2*f+1],a=f=>(s(f+1)-s(f))/(r(f+1)-r(f)),o=f=>{if(f===0||f===t-1)return 0;let d=a(f-1),v=a(f);if(d*v<=0)return 0;let _=r(f)-r(f-1),m=r(f+1)-r(f),p=2*m+_,S=m+2*_;return(p+S)/(p/d+S/v)},c=r(n+1)-r(n),l=(e-r(n))/c,h=l*l,u=h*l;return(2*u-3*h+1)*s(n)+(u-2*h+l)*c*o(n)+(-2*u+3*h)*s(n+1)+(u-h)*c*o(n+1)}var Ki=(i,e)=>{if(e=e-Math.floor(e),!i.c){let t=i.length,n=[],r=i[t-2]-0===1?t-2:t;for(let a=0;a<r;a+=2)n.push([i[a],i[a+1]]);let s=[];for(let a of[-1,0,1])for(let o of n)s.push(o[0]+a,o[1]);i.c=s}return Yn(i.c,e)},oh=[0,.36,.14,.36,.3,.52,.48,1.12,.6,1.72,.66,1.92,.76,1.62,.88,.72],Zg=[0,.85,.28,.45,.55,-.35,.66,-.95,.76,-1.6,.87,-.45,.95,.6],Yg=[0,0,.64,0,.71,.42,.8,.7,.9,.38,.97,.06],Qg=[0,.05,.06,0,.6,0,.68,-.2,.77,-.46,.88,-.16,.95,.1],$g=[0,.07,.2,.03,.42,-.18,.58,-.36,.66,-.44,.78,-.2,.92,.02],Jg=[0,.14,.14,.3,.38,.26,.58,0,.66,-.08,.78,.04,.92,.1];function Pi(i,e,t,n,r=1){i=i+(e>0?0:.5),i-=Math.floor(i);let s=.004,a=h=>(Ki(oh,h+s)-Ki(oh,h-s))/(2*s*n),o=h=>-Math.atan2(a(h)*e,t),c=i<.655?o(i):Ze(o(.65),o(0),ct(.67,.95,i)),l=Math.max(0,Ki(Yg,i));return{x:Ze(.35*e,Ki(Zg,i),r),z:e*Ze(.78,Ki(oh,i),r),h:l*r,yaw:c*1.15*r,pitch:Ki(Qg,i)*r,roll:e*Ki($g,i)*r,flex:Ze(.12,Ki(Jg,i),r),g:i<.655||r<.1?1:0,u:i}}var ua=(i,e,t)=>{let n={};for(let r in i)n[r]=typeof i[r]=="number"?Ze(i[r],e[r]??0,t):i[r];return n},fa=(i,e,t=0,n=0)=>{let r=Math.cos(e),s=Math.sin(e);return{...i,x:i.x*r+i.z*s+t,z:-i.x*s+i.z*r+n,yaw:i.yaw+e}},fs=[];for(let i of[-1.245,-.415,.415,1.245])for(let e=0;e<10;e++){let t=e/10*Math.PI*2;for(let n of[-.06,.06])fs.push(i+.4*Math.cos(t),.4+.4*Math.sin(t),n)}for(let i of[[1.55,1.28,.15],[1.5,1.15,.22],[.85,1.2,.53],[.85,1.45,.5],[.3,1.5,.48],[-1.38,1.5,.2],[-1.2,1.9,.35],[-.55,2.15,.58],[-1.25,3.45,.3],[-.55,3.35,.57],[.15,3.22,.46],[.4,3.85,.24],[-1.1,3.7,.2],[-.3,3.02,.66],[1.2,.35,.25],[-1.2,.35,.25]])fs.push(i[0],i[1],i[2],i[0],i[1],-i[2]);var Ef=new Lt,Af=new hn;function lh(i){Af.set(i.roll,i.yaw,i.pitch,"YXZ"),Ef.makeRotationFromEuler(Af);let e=Ef.elements,t=1e9;for(let n=0;n<fs.length;n+=3){let r=e[1]*fs[n]+e[5]*fs[n+1]+e[9]*fs[n+2];r<t&&(t=r)}return t}function bl(i,e,t=0){let n=t+e.h-lh(e);return i.root.position.set(e.x,n,e.z),i.root.rotation.set(e.roll,e.yaw,e.pitch,"YXZ"),i.flex.value=e.flex,i.spin(-(e.d??e.x)/.4),n}function ch(i,e,t){let s=new Float32Array(601);for(let a=0;a<600;a++)s[a+1]=s[a]+i*ct(e,t,(a+.5)*.02)*.02;return a=>{if(a<=0)return 0;let o=a/.02,c=Math.floor(o);return c>=600?s[600]+i*(a-600*.02):Ze(s[c],s[c+1],o-c)}}var hh={tex:{value:null}};function wl(i){let e=new En({color:i.color,roughness:i.rough??.78,metalness:0,envMapIntensity:i.env??.5,transparent:!!i.alpha,opacity:i.alpha||1}),t={value:0};return e.userData.off=t,e.onBeforeCompile=n=>{n.uniforms.tW=hh.tex,n.uniforms.uOff=t,n.uniforms.cA={value:new je(i.ca||"#fff")},n.uniforms.cB={value:new je(i.cb||"#fff")},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vG;uniform sampler2D tW;uniform float uOff;uniform vec3 cA,cB;float li(float d,float w){float f=fwidth(d);return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=vec2(vG.x+uOff,vG.y);vec3 w1=texture2D(tW,p*${(i.k||.062).toFixed(4)}).rgb,w2=texture2D(tW,p.yx*${((i.k||.062)*3.7).toFixed(4)}+.37).rgb;
      float al=(w1.r-.5)*${(i.vr??1).toFixed(2)}+(w2.r-.5)*${((i.vr??1)*.7).toFixed(2)};diffuseColor.rgb*=1.+al*1.15;
      float a=0.,b=0.;${i.paint||""}
      float wr=smoothstep(.16,.42,w1.g*.62+w2.g*.38+.02);a*=mix(.15,1.,wr);b*=mix(.15,1.,wr);
      diffuseColor.rgb=mix(diffuseColor.rgb,cA*(1.+al*.5),clamp(a,0.,1.));diffuseColor.rgb=mix(diffuseColor.rgb,cB*(1.+al*.5),clamp(b,0.,1.));
      float hgt=w2.b*.7+w1.b*.3;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(w2.g-.5)*.34-(a+b)*.14,.05,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 dh=vec2(dFdx(hgt),dFdy(hgt))*${(i.bump??.05).toFixed(3)};vec3 R1=cross(sy,normal),R2=cross(normal,sx);float det=dot(sx,R1);vec3 gr=sign(det)*(dh.x*R1+dh.y*R2);float fd=1./(1.+dot(vViewPosition,vViewPosition)*.0016);normal=normalize(abs(det)*normal-gr*fd);}`)},e.customProgramCacheKey=()=>"fl"+(i.paint||"")+(i.k||"")+(i.vr??"")+(i.bump??""),e}function Lf(){let i={h:{value:new je},t:{value:new je},g:{value:new je},d:{value:new F(0,.1,-1)},k:{value:0},sun:{value:0},cl:{value:0}},e=new $e(new ni(300,32,20),new en({side:dn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 h,t,g,d;uniform float k,sun,cl;float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 q=normalize(p);float y=max(q.y,0.);vec3 c=mix(h,t,pow(smoothstep(0.,.75,y),.7));float a=max(dot(q,normalize(d)),0.);float kk=k*smoothstep(-.06,.03,q.y);c=mix(c,g,kk*pow(a,14.));c+=g*kk*.5*pow(a,90.);if(cl>0.){vec2 m=q.xz/(q.y+.16)*vec2(1.1,1.9);float f=vn(m)*.5+vn(m*2.1+7.)*.26+vn(m*4.3+3.)*.15+vn(m*9.1)*.09;float d1=smoothstep(.50,.78,f)*smoothstep(.015,.16,q.y);c=mix(c,mix(h,vec3(1.),.55)+g*.10*a,d1*.8);}c=mix(c,vec3(1.,.97,.88),sun*smoothstep(.9985,.9989,a));c+=(n(gl_FragCoord.xy)-.5)/170.;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}));return e.renderOrder=-100,e.frustumCulled=!1,e.userData.u=i,e}var Kg=`attribute vec3 aO,aV;attribute vec4 aT;uniform float uT,uG,uK,uSt;varying vec2 vU;varying float vA,vS;
void main(){float age=uT-aT.x;float f=age/aT.y;vU=uv*2.-1.;vS=aT.w;if(age<0.||f>1.||aT.y<=0.){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}vA=f;
 float e=(1.-exp(-uK*age))/uK;vec3 c=aO+aV*e+vec3(0.,-.5*uG*age*age,0.);c.y=max(c.y,aO.y*0.-9.);vec4 mv=modelViewMatrix*vec4(c,1.);float s=aT.z;
 if(uSt>0.){vec3 v=aV*exp(-uK*age)+vec3(0.,-uG*age,0.);vec4 b=modelViewMatrix*vec4(c-v*uSt,1.);vec2 d=mv.xy-b.xy;float L=length(d);vec2 q=L>1e-4?d/L:vec2(0.,1.);vec2 r=vec2(q.y,-q.x);mv.xy+=q*position.y*(s+L)*1.+r*position.x*s;}
 else{float g=s*(1.+f*2.4);float a=vS*6.28+f*(vS-.5)*2.;mv.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*g;}
 gl_Position=projectionMatrix*mv;}`;function di(i,e){let t=new Js,n=new tn(1,1);t.index=n.index,t.setAttribute("position",n.attributes.position),t.setAttribute("uv",n.attributes.uv);let r=new Ci(new Float32Array(i*3),3),s=new Ci(new Float32Array(i*3),3),a=new Ci(new Float32Array(i*4),4);for(let u of[r,s,a])u.setUsage(aa);t.setAttribute("aO",r),t.setAttribute("aV",s),t.setAttribute("aT",a),t.instanceCount=i;let o={uT:{value:0},uG:{value:e.g||0},uK:{value:e.k||.01},uSt:{value:e.streak||0},c:{value:new je(e.color)},al:{value:e.alpha??.5}},c=e.type==="puff"?`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){float r=length(vU);float n=ns(vU*2.2+vS*31.)*.6+ns(vU*5.+vS*77.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.75)*pow(1.-vA,1.6)*smoothstep(0.,.06,vA)*al;if(a<.004)discard;gl_FragColor=vec4(c*(.86+.28*n),a);
   #include <colorspace_fragment>
   }`:e.type==="drop"?`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;void main(){float r=length(vU);if(r>1.)discard;float hl=smoothstep(.45,.1,length(vU-vec2(-.3,.35)));float rim=smoothstep(.55,1.,r);gl_FragColor=vec4(mix(c,vec3(1.),hl*.95+rim*.35),al*(1.-smoothstep(.8,1.,vA))*(1.-smoothstep(.9,1.,r)));
   #include <colorspace_fragment>
   }`:`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;void main(){float a=(1.-smoothstep(.2,1.,abs(vU.x)))*(1.-smoothstep(.3,1.,abs(vU.y)))*pow(1.-vA,1.2)*al;gl_FragColor=vec4(mix(c,vec3(1.,.95,.8),(1.-vA)*.6),a);
   #include <colorspace_fragment>
   }`,l=new $e(t,new en({uniforms:o,vertexShader:Kg,fragmentShader:c,transparent:!0,depthWrite:!1,blending:e.add?Qi:li}));l.frustumCulled=!1,l.renderOrder=e.order||5;let h=0;return{m:l,u:o,set t(u){o.uT.value=u},get t(){return o.uT.value},clear(){a.array.fill(0),a.needsUpdate=!0},emit(u,f,d,v,_,m,p,S,M=0){r.setXYZ(h,u,f,d),s.setXYZ(h,v,_,m),a.setXYZW(h,o.uT.value+M,p,S,Math.random()),h=(h+1)%i,r.needsUpdate=s.needsUpdate=a.needsUpdate=!0}}}function Tl(i,e={}){let t=e.n||90,n=new Jt,r=new Float32Array(t*6),s=new Float32Array(t*2),a=new Float32Array(t*2),o=[];for(let d=0;d<t-1;d++)o.push(2*d,2*d+1,2*d+2,2*d+1,2*d+3,2*d+2);for(let d=0;d<t;d++)a[2*d]=-1,a[2*d+1]=1;let c=new Ft(r,3).setUsage(aa),l=new Ft(s,1).setUsage(aa);n.setAttribute("position",c),n.setAttribute("a",l),n.setAttribute("s",new Ft(a,1)),n.setIndex(o);let h=new $e(n,new en({uniforms:{c:{value:new je(i)},k:{value:e.alpha??.9}},transparent:!0,depthWrite:!1,side:rn,blending:e.add?Qi:li,vertexShader:"attribute float a,s;varying float vA,vS;void main(){vA=a;vS=s;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float vA,vS;uniform vec3 c;uniform float k;void main(){float e=${e.soft?"pow(1.-vS*vS,1.5)":"1.-smoothstep(.7,1.,abs(vS))"};gl_FragColor=vec4(c,vA*k*e);
  #include <colorspace_fragment>
  }`}));h.frustumCulled=!1,h.renderOrder=2;let u=[],f=-1;return{m:h,clear(){u.length=0,f=-1},push(d,v,_,m,p,S){u.length&&d-f<.012&&u.length>2?u[0]=[d,v,_,m,p,S]:(u.unshift([d,v,_,m,p,S]),f=d,u.length>t&&(u.length=t))},draw(d,v,_=1){let m=u.length;for(let p=0;p<t;p++){let S=u[Math.min(p,m-1)]||[0,0,0,0,0,0],M=u[Math.min(p+1,m-1)]||S,x=u[Math.max(p-1,0)]||S,A=x[1]-M[1],C=x[2]-M[2],R=Math.hypot(A,C)||1;A/=R,C/=R;let P=S[5]*.5,w=S[1]-v,T=S[3]+.02;r[p*6]=w-C*P,r[p*6+1]=T,r[p*6+2]=S[2]+A*P,r[p*6+3]=w+C*P,r[p*6+4]=T,r[p*6+5]=S[2]-A*P;let I=p<m-1?Math.max(0,1-(d-S[0])/_)*S[4]*Math.min(1,p/2):0;s[2*p]=s[2*p+1]=I*I*(3-2*I)}c.needsUpdate=l.needsUpdate=!0}}}function da(i,e,t,n,r,s={}){let a=new Dt,o=0;for(let c of e){let l=i[c];if(!l){o+=.3;continue}let h=new js;for(let d of l.c)d[0]==="M"?h.moveTo(d[1],d[2]):d[0]==="L"?h.lineTo(d[1],d[2]):d[0]==="Q"?h.quadraticCurveTo(d[1],d[2],d[3],d[4]):d[0]==="C"&&h.bezierCurveTo(d[1],d[2],d[3],d[4],d[5],d[6]);let u=new qn(h.toShapes(),{depth:n/t,bevelEnabled:!0,bevelSize:.006,bevelThickness:.008,bevelSegments:2,curveSegments:7}),f=new $e(u,r);f.position.x=o*t,f.scale.setScalar(t),f.castShadow=f.receiveShadow=!0,a.add(f),o+=l.w*(s.track||.965)}return a.userData.w=o*t,s.center!==!1&&a.children.forEach(c=>c.position.x-=o*t/2),a}function uh(i,e,t,n={}){let r=new Dt,s=new En({color:"#777",roughness:.55,envMapIntensity:.4}),a=new En({color:n.frame||"#f4f3f0",roughness:.5}),o=new $e(new fn(e+.5,t+.5+(n.foot||1),.16),a);o.position.y=-(n.foot||1)/2+0;let c=new $e(new tn(e,t),s);if(c.position.z=.085,o.castShadow=o.receiveShadow=!0,c.receiveShadow=!0,r.add(o,c),n.legs)for(let l of[-e*.36,e*.36]){let h=new $e(new nn(.09,.09,n.legs,8),new En({color:n.leg||"#888",roughness:.5}));h.position.set(l,-t/2-.6-n.legs/2,-.05),h.castShadow=!0,r.add(h)}return r.userData.load=()=>{r.userData.ok||(r.userData.ok=1,new pr().load(i,l=>{l.colorSpace=kt,l.anisotropy=8;let h=l.image.width/l.image.height,u=e/t;h>u?(l.repeat.set(u/h,1),l.offset.x=(1-u/h)/2):(l.repeat.set(1,h/u),l.offset.y=(1-h/u)/2),s.map=l,s.color.set("#fff"),s.needsUpdate=!0,window.SRdirty&&window.SRdirty()}))},r}var pa={xo:"M261.8 134.8L217.7 134.8L215.2 132.1L173.5 84.3L163.5 73.1L162.5 72.5L162.0 72.6L161.2 73.3L148.3 87.2L115.5 123.4L112.9 126.0L105.2 134.8L50.4 134.8L49.2 133.5L49.0 132.5L49.1 131.2L50.1 129.8L57.2 121.7L74.0 104.0L101.6 75.2L104.8 71.8L105.1 70.8L104.9 70.5L104.2 70.4L66.8 70.4L65.8 70.3L64.8 69.8L15.6 19.2L0.8 4.4L0.0 4.0L0.0 1.0L0.8 0.7L1.1 0.0L2.0 -0.1L55.3 0.0L55.7 0.8L70.5 16.0L113.8 61.6L114.5 62.0L115.5 61.5L147.2 27.2L172.7 0.5L173.0 0.0L226.7 0.0L227.6 1.5L227.8 2.2L227.6 3.2L226.7 4.5L202.0 30.1L176.2 57.4L170.5 63.5L170.2 64.0L170.1 64.5L171.0 64.8L210.8 64.8L212.2 65.2L229.5 83.5L252.1 108.2L261.8 118.6L261.8 134.8ZM261.8 49.0L259.0 44.2L258.2 42.2L258.3 40.5L259.2 39.4L260.0 39.1L261.8 39.0L261.8 39.2L261.8 49.0Z",xg:"M108.2 65.0L68.5 65.1L67.3 64.8L55.5 52.4L11.1 6.8L11.0 6.0L11.8 5.6L51.8 5.7L53.4 6.0L95.6 50.2L101.2 56.4L108.5 63.8L108.8 64.5L108.2 65.0ZM161.2 65.0L121.2 65.0L120.8 64.9L120.4 64.5L120.9 63.5L132.2 51.2L141.6 41.5L163.1 18.2L175.0 5.9L176.0 5.6L216.2 5.7L217.2 6.0L217.3 6.5L216.9 7.0L196.2 28.3L181.2 44.2L162.5 64.4L161.2 65.0ZM102.0 129.5L62.0 129.5L60.2 129.7L59.5 129.5L59.3 129.0L59.7 128.2L64.2 123.2L90.1 95.2L111.2 73.0L114.1 70.2L115.0 70.0L150.8 70.1L155.0 69.9L155.8 70.2L156.0 70.8L155.7 71.5L148.2 79.2L130.8 98.5L125.2 104.3L103.5 128.5L102.0 129.5ZM261.8 129.5L221.2 129.7L220.2 129.4L183.7 87.5L169.3 71.5L169.0 70.5L169.8 70.1L176.5 70.0L209.0 70.0L209.7 70.2L259.5 124.2L261.8 126.9L261.8 129.5Z",vo:"M407.8 109.0L381.2 109.1L377.2 108.7L371.9 107.8L368.0 106.7L365.6 105.8L361.5 103.6L357.2 100.5L353.2 96.2L351.2 93.0L350.1 90.8L349.1 88.2L348.1 84.2L347.7 81.0L347.5 76.2L347.7 67.0L348.1 64.0L349.1 60.0L350.2 57.0L351.1 55.0L353.1 51.5L354.2 49.9L357.0 47.0L359.0 45.2L362.0 43.2L366.0 41.2L371.8 39.2L376.5 38.3L381.2 37.8L405.8 37.8L410.5 38.2L414.8 38.9L419.0 40.0L422.0 41.1L426.0 43.0L427.9 44.2L431.5 47.2L433.5 49.5L435.7 52.5L437.7 56.2L438.7 59.2L439.7 63.8L440.1 69.0L440.1 78.5L439.7 83.2L438.7 87.5L437.6 90.5L435.6 94.2L432.6 98.2L429.0 101.6L426.0 103.7L422.1 105.8L416.8 107.6L412.0 108.6L407.8 109.0ZM725.0 109.0L704.2 109.0L700.8 108.7L694.8 107.7L688.8 105.7L685.0 103.6L681.0 100.7L678.2 97.8L676.1 95.0L675.1 93.2L673.1 88.8L672.1 85.0L671.4 77.5L671.4 68.8L672.1 62.5L673.1 59.0L674.0 56.7L676.2 52.5L678.2 49.8L680.5 47.2L683.2 45.0L686.1 43.0L689.8 41.1L692.5 40.1L696.0 39.2L701.0 38.3L704.8 38.1L723.8 38.2L756.5 38.5L763.0 37.8L769.2 37.8L770.5 38.0L771.7 39.2L771.9 40.8L771.7 42.2L770.6 44.2L765.6 51.2L762.7 54.5L760.0 56.8L756.3 58.8L753.8 59.5L752.8 59.6L704.0 59.7L701.2 60.1L699.0 61.1L697.3 62.5L696.2 64.0L694.9 67.2L694.8 70.5L694.9 79.5L695.2 81.0L695.9 82.8L697.3 84.8L699.8 86.5L703.0 87.5L706.2 87.6L742.0 87.6L742.8 87.4L743.3 86.8L743.3 83.5L743.0 83.1L742.2 82.8L706.5 82.9L705.4 82.8L704.5 82.2L704.0 81.7L703.5 80.8L703.4 79.2L704.1 77.5L707.1 72.5L711.0 67.8L713.0 66.2L715.2 64.9L718.0 64.0L719.5 63.8L764.0 63.8L765.0 63.9L765.5 64.2L765.8 65.5L765.8 104.2L765.8 107.8L765.5 108.6L765.0 108.9L764.0 108.9L725.0 109.0ZM861.2 109.0L801.0 109.0L794.2 108.3L790.5 107.6L784.8 105.7L781.0 103.7L778.2 101.7L776.0 99.6L774.2 97.8L772.1 95.0L770.0 91.2L769.1 89.0L768.0 85.2L767.4 78.2L767.4 69.8L767.7 67.0L768.1 64.2L769.1 60.5L770.2 57.2L772.1 53.2L774.2 50.2L776.0 48.1L778.2 46.0L780.8 44.1L784.0 42.2L786.5 41.0L792.2 39.2L794.2 38.9L798.2 38.2L801.5 38.1L855.0 38.2L859.8 37.8L864.5 37.8L865.8 38.1L866.5 38.8L867.0 39.5L867.3 40.5L867.2 41.5L866.7 43.0L863.5 48.0L860.5 52.2L857.8 55.3L856.0 56.7L852.2 58.6L848.0 59.6L799.0 59.6L796.5 60.1L794.6 61.0L793.0 62.2L792.3 63.2L792.5 63.7L793.2 63.8L849.0 63.8L850.2 64.2L850.6 65.2L850.6 81.2L850.4 82.2L849.8 82.7L793.0 82.9L792.2 83.0L791.9 83.8L793.2 85.5L794.8 86.6L797.2 87.5L799.8 88.0L863.8 88.0L864.8 88.1L865.2 88.5L865.4 89.2L865.4 108.0L865.2 108.5L864.5 108.9L861.2 109.0ZM308.8 107.8L302.8 107.9L299.5 107.4L296.8 106.6L294.8 105.7L293.0 104.5L291.0 102.5L284.1 90.2L262.0 49.5L262.0 39.0L280.2 39.0L281.5 39.3L282.5 40.8L291.6 57.0L293.1 60.0L304.1 80.0L304.5 80.4L305.0 80.5L305.7 80.0L316.1 61.0L327.1 41.5L328.5 39.5L329.2 39.1L330.0 39.0L349.8 39.0L351.0 39.3L352.0 40.2L352.3 42.0L351.7 44.0L339.2 65.8L319.6 100.8L317.5 103.4L314.9 105.5L312.5 106.7L308.8 107.8ZM677.0 107.8L656.0 108.0L654.5 107.8L653.2 106.2L648.5 98.6L647.5 97.6L646.8 97.5L604.5 97.6L603.2 98.5L597.5 107.2L596.8 107.8L596.0 107.9L575.5 107.9L574.8 107.7L574.1 107.2L573.5 106.2L573.4 105.5L574.0 103.5L598.1 65.8L612.2 44.3L613.4 43.0L615.8 41.2L617.8 40.2L620.2 39.3L623.5 38.8L628.8 38.8L632.2 39.2L635.0 40.1L637.0 41.0L639.7 43.0L641.7 45.2L644.6 49.5L670.1 91.0L678.4 104.2L678.7 105.0L678.6 106.0L677.8 107.3L677.0 107.8ZM530.2 107.8L468.5 107.9L462.8 106.8L458.8 105.6L454.8 103.7L451.2 101.5L448.0 98.6L446.2 96.5L445.1 94.8L443.1 90.5L442.1 87.2L441.7 85.0L441.1 78.5L441.1 40.8L441.4 39.5L442.5 39.0L452.0 39.0L461.8 39.0L462.2 39.1L462.7 39.5L462.9 40.8L462.9 78.5L463.2 80.0L464.0 82.2L465.0 83.7L466.0 84.7L467.5 85.7L469.2 86.3L472.5 87.0L530.2 87.0L530.8 87.5L531.0 88.5L530.9 106.8L530.7 107.5L530.2 107.8ZM558.5 107.8L557.8 108.0L538.0 108.0L537.2 107.9L536.7 107.2L536.6 61.5L536.6 60.8L536.2 60.2L535.0 60.0L511.2 60.0L506.8 61.1L501.5 63.7L498.5 64.7L496.0 64.7L494.1 63.5L493.6 62.2L493.6 61.0L494.0 59.6L495.1 57.2L499.2 50.2L501.3 47.5L503.5 45.2L506.2 43.0L509.8 41.0L512.8 40.0L517.0 39.1L596.8 39.0L597.8 39.2L598.9 40.0L599.5 41.2L599.5 42.8L598.8 44.5L596.7 48.0L594.6 51.2L591.6 55.2L589.2 57.5L587.4 58.8L585.1 59.8L584.0 60.0L560.8 60.0L559.8 60.1L559.3 60.5L559.1 61.5L559.1 106.5L559.0 107.2L558.5 107.8ZM409.0 87.5L412.0 86.7L413.8 85.7L414.8 84.8L416.7 82.2L417.8 78.8L418.1 72.5L417.9 69.2L417.6 67.5L416.5 64.5L414.8 62.4L413.2 61.2L410.8 60.1L408.0 59.6L379.8 59.6L377.2 60.1L375.0 61.2L373.5 62.3L372.0 63.9L371.0 65.8L370.3 68.5L370.2 78.5L371.2 82.1L372.8 84.3L374.2 85.6L376.8 86.8L379.2 87.5L381.5 87.7L404.5 87.7L409.0 87.5ZM633.0 76.0L633.5 75.5L633.3 75.0L627.5 65.5L626.8 64.4L626.2 64.2L625.8 64.3L625.2 64.8L618.7 75.2L619.0 75.9L619.8 76.1L633.0 76.0ZM272.0 134.8L262.0 134.8L262.0 118.9L273.1 131.0L273.5 132.0L273.3 133.0L272.0 134.8Z",vg:"M759.8 103.5L703.5 103.6L696.5 102.7L693.0 101.7L688.5 99.6L687.0 98.6L684.4 96.5L681.0 92.8L679.0 89.2L677.9 86.5L677.0 82.8L676.4 77.5L676.4 70.0L676.9 65.8L678.1 60.5L680.0 56.2L681.2 54.3L683.1 52.0L685.2 50.0L687.8 48.2L691.5 46.0L694.2 45.0L698.2 44.0L703.5 43.6L710.8 43.6L757.5 43.7L764.0 42.7L764.5 42.8L764.8 43.2L764.7 43.8L759.7 50.5L757.2 52.7L755.0 53.8L752.2 54.2L704.8 54.2L699.5 55.2L695.5 57.1L694.1 58.2L692.1 60.5L691.1 62.2L690.1 65.0L689.6 69.0L689.4 77.0L689.6 79.8L690.1 82.5L691.2 85.5L693.3 88.2L696.2 90.6L698.5 91.7L702.0 92.6L704.2 92.8L747.0 92.8L748.0 92.6L748.4 92.2L748.6 91.2L748.6 79.0L748.5 78.4L748.0 78.0L711.2 77.9L710.5 77.7L710.4 77.0L713.0 73.2L715.0 71.1L716.5 70.0L719.0 68.9L760.0 69.0L760.6 69.5L760.8 70.5L760.8 102.0L760.5 103.0L759.8 103.5ZM859.8 103.5L800.2 103.6L792.0 102.7L788.8 101.7L784.5 99.7L780.2 96.6L777.1 93.0L775.0 89.5L774.0 87.1L773.2 84.2L772.8 81.8L772.6 77.0L772.6 70.8L772.8 67.8L774.0 61.5L775.1 58.8L776.1 56.8L777.1 55.0L779.2 52.2L781.3 50.2L784.0 48.2L787.8 46.2L790.5 45.1L795.2 44.0L801.2 43.6L853.8 43.7L858.8 43.0L859.5 43.1L859.8 43.5L859.7 44.2L856.6 48.8L854.2 51.5L852.8 52.8L851.0 53.8L848.8 54.2L799.2 54.2L795.2 55.1L792.8 56.2L791.2 57.2L789.2 58.9L788.1 60.2L787.1 61.8L786.1 64.2L785.7 68.0L786.0 68.5L786.8 68.8L845.0 68.9L845.6 69.2L845.8 70.0L845.8 76.5L845.6 77.2L845.2 77.6L844.2 77.9L840.2 77.9L786.8 77.9L786.0 78.1L785.7 79.0L786.0 83.2L787.1 86.0L788.1 87.5L789.9 89.5L791.5 90.7L793.2 91.7L796.5 92.7L801.5 93.2L859.8 93.1L860.5 93.7L860.7 94.5L860.7 102.0L860.5 103.0L859.8 103.5ZM408.8 103.5L406.2 103.7L380.8 103.6L373.2 102.8L369.8 101.7L365.2 99.6L362.2 97.7L358.2 93.9L356.1 90.8L355.1 88.8L354.0 86.0L353.2 82.8L352.8 77.5L352.8 69.2L353.2 64.8L355.0 59.0L357.1 55.0L360.2 51.1L364.0 48.1L367.8 46.1L370.9 45.0L374.8 44.0L381.0 43.4L407.0 43.4L413.2 44.0L417.3 45.0L420.2 46.1L422.5 47.1L425.5 49.1L428.5 51.8L430.6 54.5L432.6 58.2L433.8 61.2L434.8 66.0L434.9 81.5L433.8 86.1L432.8 88.8L430.7 92.5L428.5 95.0L425.8 97.6L422.8 99.7L420.8 100.7L418.2 101.7L415.0 102.7L408.8 103.5ZM670.2 103.0L658.2 103.0L657.2 102.8L651.5 93.8L650.5 92.7L649.8 92.5L602.0 92.6L601.2 92.9L600.9 93.2L594.8 102.5L594.2 102.8L581.8 103.1L581.1 102.8L581.0 102.2L607.1 61.2L616.2 47.2L617.2 46.2L619.0 45.1L621.8 44.1L624.0 43.8L629.0 43.8L631.0 44.1L634.0 45.1L635.8 46.2L637.6 48.2L658.7 82.2L661.1 86.5L670.8 101.7L670.9 102.5L670.2 103.0ZM308.0 102.8L301.2 102.7L298.0 101.6L296.2 100.5L295.0 99.2L294.0 97.8L278.2 68.8L276.6 65.5L265.9 46.2L265.4 45.0L265.8 44.3L266.5 44.1L277.5 44.1L278.6 44.5L279.6 46.0L280.1 47.2L282.6 51.5L291.1 67.2L293.6 71.5L295.2 74.8L297.6 78.8L299.2 82.0L302.2 87.2L303.5 89.2L304.2 89.7L305.0 89.8L305.9 89.5L306.6 88.8L312.6 78.2L318.1 68.0L331.2 45.0L332.0 44.4L332.8 44.2L341.2 44.3L344.2 44.0L344.8 44.1L345.2 44.5L345.0 45.5L344.2 46.8L342.7 49.8L325.1 80.5L315.6 97.8L314.5 99.4L313.2 100.6L311.2 101.7L308.0 102.8ZM525.2 102.8L470.0 102.8L464.0 101.8L460.2 100.7L457.8 99.6L453.2 96.7L451.1 94.5L449.0 91.5L448.0 89.3L447.1 86.5L446.4 83.0L446.2 78.5L446.2 45.5L446.6 44.5L447.5 44.0L456.5 44.1L457.2 44.2L457.7 44.8L457.9 45.8L457.9 78.8L459.1 83.8L461.2 87.2L462.8 88.7L466.0 90.7L468.8 91.6L471.0 91.9L525.0 91.9L525.6 92.2L525.9 93.2L525.9 101.8L525.7 102.5L525.2 102.8ZM552.8 102.8L542.8 102.9L542.2 102.8L541.8 102.2L541.8 56.5L541.5 55.2L540.8 55.0L509.8 55.1L505.5 56.2L503.5 57.0L501.8 58.2L501.0 58.2L500.8 57.8L501.0 57.0L504.1 52.2L506.0 50.0L509.0 47.2L511.0 46.0L513.5 45.0L518.0 44.4L584.5 44.5L590.0 44.3L591.5 44.1L592.0 44.1L592.4 44.5L592.3 45.5L588.5 51.0L586.3 53.5L584.2 54.8L582.2 55.1L554.8 55.0L553.9 55.5L553.6 58.8L553.6 101.2L553.4 102.2L552.8 102.8ZM408.6 92.8L413.5 91.6L415.5 90.6L418.2 88.6L419.5 87.2L420.7 85.5L421.6 83.8L422.6 81.0L422.9 78.5L423.1 73.5L423.1 70.2L422.7 66.5L421.7 63.2L420.6 61.2L419.5 59.8L417.8 58.0L415.2 56.2L412.8 55.2L408.2 54.2L380.5 54.2L376.0 55.0L373.5 56.0L370.5 58.1L368.2 60.3L367.0 62.2L366.1 64.5L365.2 68.5L365.0 71.0L365.0 78.5L366.1 83.2L367.1 85.5L368.2 87.3L370.6 89.5L372.5 90.7L374.5 91.7L379.3 92.8L408.6 92.8ZM642.6 81.2L642.9 80.8L642.7 80.0L636.1 69.8L628.6 57.5L627.5 56.4L626.0 56.1L625.2 56.3L624.0 57.5L617.7 67.5L613.1 74.5L609.9 79.8L609.5 80.8L609.8 81.3L610.8 81.5L642.0 81.4L642.6 81.2Z"};var At=.265,e2=1.34;async function Rf(i=1){await Promise.race([Promise.all([document.fonts.load('800 90px "Lata SR"',"CLEAN"),document.fonts.load("500 40px Archivo")]),new Promise(O=>setTimeout(O,2500))]);let e=i?3072:2048,t=e/3072,n=Math.round(2230*t),r=document.createElement("canvas");r.width=e,r.height=n;let s=r.getContext("2d");s.scale(t,t);let a=865;s.fillStyle="#0b0c0b",s.fillRect(0,0,3072,a);let o=s.createLinearGradient(0,a,0,2230);o.addColorStop(0,"#27b51a"),o.addColorStop(.5,"#1fae14"),o.addColorStop(1,"#19a010"),s.fillStyle=o,s.fillRect(0,a,3072,2230-a),s.fillStyle="#0b0c0b",s.fillRect(0,a-3,3072,6);let c=O=>{s.save(),s.translate(O,0);let U=s.createLinearGradient(0,120,0,470);U.addColorStop(0,"#0f7d17"),U.addColorStop(.5,"#1ea51f"),U.addColorStop(1,"#35bf2b"),s.save(),s.translate(-274,185),s.scale(2,2.35),s.fillStyle="#e9eeea",s.fill(new Path2D(pa.xo),"evenodd"),s.fillStyle=U,s.fill(new Path2D(pa.xg),"evenodd"),s.restore();let X=1.6,G=s.createLinearGradient(0,38,0,108);G.addColorStop(0,"#35c12c"),G.addColorStop(1,"#128a1c"),s.save(),s.translate(-563*X,505),s.scale(X,X*1.9),s.translate(0,-30),s.fillStyle="#e9eeea",s.fill(new Path2D(pa.vo),"evenodd"),s.fillStyle=G,s.fill(new Path2D(pa.vg),"evenodd"),s.restore(),s.fillStyle="#0c100c",s.textAlign="center",s.textBaseline="alphabetic",s.font='800 172px "Lata SR",Archivo,Arial',["CLEAN","ENERGY","DRINK"].forEach((Q,V)=>s.fillText(Q,0,1090+V*152)),s.textAlign="left",s.font="500 66px Archivo,Arial",[["+ Powered by Natural Plant",0],["Energy (Ginseng, Guarana &",44],["Yerba Mate)",44],["+ Herbal Energy Formula",0],["+ Allergen-Free",0],["+ Non-GMO Ingredients Used",0]].forEach(([Q,V],ne)=>s.fillText(Q,-405+V,1500+ne*82)),s.font="500 60px Archivo,Arial",s.fillText("Net Contents 8.4 fl oz",-405,2050),s.restore()};c(768),c(2304),s.fillStyle="#0c100c";for(let O of[0,1536,3072])for(let U=0;U<34;U++){let X=-150,G=1420+U*19;for(;X<140;){let Q=12+(U*37+X*X)%31;s.fillRect(O+X,G,Q,7),X+=Q+8}}let l=new Cn(r);l.colorSpace=kt,l.anisotropy=16,l.wrapS=Si;let h=i?1024:512,u=new Float32Array(h*h),f=(O=>()=>(O=Math.imul(O^O>>>15,1|O),O^=O+Math.imul(O^O>>>7,61|O),((O^O>>>14)>>>0)/4294967296))(20),d=(O,U,X,G)=>{let Q=X*.62;for(let V=-Math.ceil(X*G);V<=Math.ceil(X*G);V++)for(let ne=-Math.ceil(Q);ne<=Math.ceil(Q);ne++){let fe=(ne/Q)**2+(V/(X*G))**2;if(fe<1){let Le=((O+ne)%h+h)%h|0,q=U+V|0;if(q>=0&&q<h){let _e=Math.sqrt(1-fe)*X;_e>u[q*h+Le]&&(u[q*h+Le]=_e)}}}},v=h/1024;for(let O=0;O<1500;O++)d(f()*h,f()*h,(1.2+Math.pow(f(),5)*8.5)*v,1+f()*.35);for(let O=0;O<26;O++){let U=f()*h,X=f()*h*.8,G=(5+f()*5)*v;d(U,X,G,1.35);for(let Q=1;Q<14;Q++)f()<.5&&d(U+(f()-.5)*2,X-Q*9*v,(1+f()*1.6)*v,1.3)}let _=document.createElement("canvas");_.width=_.height=h;let m=_.getContext("2d"),p=m.createImageData(h,h),S=p.data;for(let O=0;O<h;O++)for(let U=0;U<h;U++){let X=u[O*h+(U+1)%h]-u[O*h+(U+h-1)%h],G=u[Math.min(h-1,O+1)*h+U]-u[Math.max(0,O-1)*h+U],Q=-X*.5,V=G*.5,ne=Math.hypot(Q,V,1),fe=4*(O*h+U);S[fe]=(Q/ne*.5+.5)*255,S[fe+1]=(V/ne*.5+.5)*255,S[fe+2]=(1/ne*.5+.5)*255,S[fe+3]=255}m.putImageData(p,0,0);let M=new Cn(_);M.wrapS=Si,M.anisotropy=8;let x=new Dt,A=(O,U)=>new Me(O,U),C=new zn({map:l,metalness:.22,roughness:.3,clearcoat:1,clearcoatRoughness:.06,clearcoatNormalMap:M,clearcoatNormalScale:new Me(.9,.9),normalMap:M,normalScale:new Me(.35,.35),envMapIntensity:1.25}),R=[[At*.8,.045],[At*.93,.075],[At*.985,.115],[At,.16],[At,.4],[At,.8],[At,1.1],[At,1.165],[At*.99,1.2],[At*.965,1.232],[At*.93,1.262],[At*.905,1.285]],P=new Bn(R.map(O=>A(...O)),i?96:56);{let O=P.attributes.position,U=P.attributes.uv;for(let X=0;X<O.count;X++)U.setY(X,(O.getY(X)-.045)/1.24)}P.computeVertexNormals();let w=new zn({color:"#d9dde0",metalness:1,roughness:.22,clearcoat:.4,envMapIntensity:1.3}),T=new zn({color:"#c6cace",metalness:1,roughness:.34,envMapIntensity:1.15}),I=(O,U,X=72)=>{let G=new Bn(O.map(V=>A(...V)),i?X:40),Q=new $e(G,U);return x.add(Q),Q};x.add(new $e(P,C)),I([[At*.905,1.284],[At*.9,1.296],[At*.925,1.304],[At*.948,1.316],[At*.952,1.33],[At*.94,1.341],[At*.915,1.343],[At*.893,1.336],[At*.884,1.318],[At*.872,1.285],[At*.852,1.272],[At*.825,1.274],[At*.812,1.288],[At*.8,1.293],[At*.6,1.292],[At*.58,1.288],[At*.2,1.288],[0,1.288]],w),I([[0,.05],[At*.5,.035],[At*.66,.012],[At*.7,0],[At*.745,0],[At*.78,.018],[At*.8,.046]],T),((O,U,X,G)=>{let Q=new Rn;Q.absellipse(0,0,O+X,U+X,0,Math.PI*2);let V=new On;V.absellipse(0,0,O,U,0,Math.PI*2,!0),Q.holes.push(V);let ne=new qn(Q,{depth:.004,bevelEnabled:!0,bevelSize:.0022,bevelThickness:.0022,bevelSegments:2,curveSegments:26});ne.rotateX(-Math.PI/2);let fe=new $e(ne,w);return fe.position.set(0,1.288,G),x.add(fe),fe})(.066,.052,.003,.098);{let O=new Rn,U=.056;O.moveTo(-U*.72,.075),O.bezierCurveTo(-U*.9,.11,U*.9,.11,U*.72,.075),O.bezierCurveTo(U*.95,.03,U,-.03,U*.98,-.075),O.bezierCurveTo(U*.9,-.135,-U*.9,-.135,-U*.98,-.075),O.bezierCurveTo(-U,-.03,-U*.95,.03,-U*.72,.075);let X=new On;X.absellipse(0,-.072,.034,.034,0,Math.PI*2,!0),O.holes.push(X);let G=new On;G.absellipse(0,0,.026,.015,0,Math.PI*2,!0),O.holes.push(G);let Q=new qn(O,{depth:.007,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:18});Q.rotateX(-Math.PI/2),Q.rotateY(Math.PI);let V=new $e(Q,w);V.position.set(0,1.297,0),V.rotation.x=.05,x.add(V);let ne=new $e(new nn(.014,.017,.012,20),w);ne.position.set(0,1.308,-0),x.add(ne)}if(x.traverse(O=>{O.isMesh&&(O.castShadow=!0,O.receiveShadow=!0)}),i){let U=new ni(1,10,8),X=new zn({color:"#ffffff",roughness:.02,metalness:0,transparent:!0,opacity:.34,envMapIntensity:2.6,clearcoat:1,depthWrite:!1}),G=new Pn(U,X,170),Q=new Lt,V=new Tn,ne=new hn;for(let fe=0;fe<170;fe++){let Le=f()*Math.PI*2,q=.17+f()*.98,_e=.0028+Math.pow(f(),3)*.0085;ne.set(0,Le,0),Q.compose(new F(Math.sin(Le)*At,q,Math.cos(Le)*At),V.setFromEuler(ne),new F(_e,_e*(1.1+f()*.5),_e*.55)),G.setMatrixAt(fe,Q)}x.add(G)}return x.children[0].rotation.y=-Math.PI/2,x.userData={body:C,H:e2},x}function If(i){let e=new fn(1,1,1,7,7,7),t=e.attributes.position,n=new F;for(let a=0;a<t.count;a++){n.fromBufferAttribute(t,a);let o=n.clone().clampScalar(-.36,.36),c=n.clone().sub(o);c.lengthSq()>0&&c.normalize().multiplyScalar(.14),n.copy(o).add(c);let l=1+.03*Math.sin(n.x*9+n.y*7)*Math.sin(n.z*8+2);t.setXYZ(a,n.x*l,n.y*l,n.z*l)}e.computeVertexNormals();let r=new zn({color:"#d9eefb",roughness:.09,transparent:!0,envMapIntensity:2.1,clearcoat:1,side:rn,depthWrite:!0});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vI;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vI=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vI;`).replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),1.6);float cl0=smoothstep(.35,.0,length(vI*vec3(1.,1.3,1.)))*.5+.5*smoothstep(.02,.0,abs(sin(vI.x*23.+vI.y*17.)*sin(vI.z*19.+vI.x*11.))-.02);diffuseColor.a=clamp(.30+.62*fr+.18*cl0,0.,.94);outgoingLight+=vec3(.75,.92,1.)*(.05+.16*fr+.07*cl0);
#include <opaque_fragment>`)};let s=new Pn(e,r,i);return s.castShadow=!0,s}var fh=document,Di=i=>new je(i),Cl=i=>{let e=0,t=0;i.forEach(u=>{e+=u.attributes.position.count,t+=u.index.count});let n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e*2),o=new Uint32Array(t),c=0,l=0;i.forEach(u=>{n.set(u.attributes.position.array,c*3),r.set(u.attributes.normal.array,c*3),a.set(u.attributes.uv.array,c*2);let f=Di(u.userData.c||"#fff");for(let d=0;d<u.attributes.position.count;d++)s.set([f.r,f.g,f.b],(c+d)*3);for(let d=0;d<u.index.count;d++)o[l+d]=u.index.array[d]+c;c+=u.attributes.position.count,l+=u.index.count});let h=new Jt;return h.setAttribute("position",new Ft(n,3)),h.setAttribute("normal",new Ft(r,3)),h.setAttribute("color",new Ft(s,3)),h.setAttribute("uv",new Ft(a,2)),h.setIndex(new Ft(o,1)),h},Tr=(i,e)=>(i.userData.c=e,i),Pf=null;function Df(i){let e=fh.createElement("canvas");e.width=512,e.height=160;let t=e.getContext("2d");t.lineCap="round";for(let r=0;r<92;r++){let s=r/91,a=8+s*480,o=74*Math.pow(Math.sin(Math.PI*Math.min(1,s*.86+.12)),.55);for(let c of[-1,1])t.strokeStyle=i?"#fff":["#4a8f34","#377a29","#5ba03c","#2f6b24"][(r*7+(c>0?2:0))%4],t.lineWidth=5.2,t.beginPath(),t.moveTo(a,80),t.quadraticCurveTo(a+o*.28,80+c*o*.45,a+o*.42+r*13%7,80+c*o),t.stroke()}t.strokeStyle=i?"#fff":"#a3b862",t.lineWidth=6,t.beginPath(),t.moveTo(0,80),t.lineTo(500,80),t.stroke();let n=new Cn(e);return n.colorSpace=kt,n.anisotropy=4,n}function Uf(i={}){let e=new nn(.17,.29,7.4,12,8);{let s=e.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a)/7.4+.5,c=1+.3*Math.sin(o*Math.PI);s.setX(a,s.getX(a)*c),s.setZ(a,s.getZ(a)*c)}}e.computeVertexNormals(),e.translate(0,3.7,0),Tr(e,i.trunk||"#cfc8b8");let t=[e];for(let s=0;s<10;s++){let a=new Xs(.235+.045*Math.sin((s+1)/11*Math.PI),.018,5,14);a.rotateX(Math.PI/2),a.translate(0,.5+s*.66,0),t.push(Tr(a,i.ring||i.trunk||"#a59d8c"))}let n=new nn(.1,.2,1.25,10);n.translate(0,7.9,0),t.push(Tr(n,i.shaft||"#86ad42"));let r=[];for(let s=0;s<19;s++){let a=new tn(1,1,9,2),o=a.attributes.position,c=s*2.39996,l=[1.2,.8,.45,.12][s%4],h=3.3+s%3*.35;for(let u=0;u<o.count;u++){let f=o.getX(u)+.5,d=o.getY(u)*2,v=h*f*(1-.16*f),_=l*2.2*f-(2.5-l*.5)*f*f-.42*Math.abs(d)*(1-.3*f);o.setXYZ(u,v*Math.cos(c)-d*.78*Math.sin(c),8.4+_,v*Math.sin(c)+d*.78*Math.cos(c))}a.computeVertexNormals(),r.push(a)}return[Cl(t),Cl(r)]}function El(i,e,t){let n=new Dt;n.visible=!1,i.add(n);let r=new Lt,s=new Tn,a=new hn,o=new F,c=new F,l=(q,_e)=>{let ze=Math.sin(q*127.1+_e*311.7)*43758.5453;return ze-Math.floor(ze)},h=(q,_e)=>(q%_e+_e)%_e,u=[],f=(q,_e,ze,ae)=>{let Z=new $e(new tn(q,_e),wl(ae));return Z.rotation.x=-Math.PI/2,Z.position.y=ze,Z.receiveShadow=!0,n.add(Z),u.push(Z.material),Z};f(760,760,-.09,{color:"#7fa344",vr:1.5,k:.035,rough:.95,env:.3,cb:"#a9803f",paint:"b+=smoothstep(.62,.80,w1.g)*.55;"}),f(760,12.6,-.05,{color:"#b98255",vr:1.6,k:.07,rough:.95,env:.3,cb:"#7fa344",paint:"b+=smoothstep(5.2,6.2,abs(p.y)+(w1.g-.5)*2.2);"}),f(760,8.6,-.005,{color:"#55575e",vr:1.6,k:.1,rough:.84,bump:.11,env:.5,ca:"#f4f1e6",cb:"#ffc31c",paint:"a+=li(abs(p.y)-3.85,.075);float q=fract(p.x/4.8);b+=li(p.y,.085)*step(q,.52);"});let d=q=>new qs(q),v=60,[_,m]=Uf(),p=new Pn(_,d({vertexColors:!0}),v),S=new Pn(m,d({map:Df(),alphaTest:.42,side:rn,emissive:"#35631f",emissiveIntensity:.3}),v);p.frustumCulled=S.frustumCulled=!1,S.instanceMatrix=p.instanceMatrix,p.castShadow=S.castShadow=!0,S.customDepthMaterial=new Ei({depthPacking:xr,map:S.material.map,alphaTest:.42}),n.add(p,S);let M=216,x=[...Array(v)].map((q,_e)=>{let ze=_e%4===3;return{x:_e*3.6+l(_e,1)*3,z:ze?11+l(_e,2)*20:-(9.2+Math.pow(l(_e,2),1.5)*40),s:.85+l(_e,3)*.5,a:l(_e,4)*6.28,far:ze}}),A=Cl([Tr(new nn(.1,.15,8.4,9).translate(0,4.2,0),"#6e5844"),Tr(new fn(.13,.13,2.3).translate(0,7.7,0),"#6e5844"),...[-.95,0,.95].map(q=>Tr(new nn(.05,.07,.22,7).translate(0,7.88,q),"#d7dde0"))]),C=12,R=new Pn(A,d({vertexColors:!0}),C);R.frustumCulled=!1,R.castShadow=!0,n.add(R);let P=new Dt;{let q=[];for(let ze=0;ze<C;ze++)for(let ae of[-.95,0,.95])for(let Z=0;Z<8;Z++){let Y=Z/8,Ue=(Z+1)/8,Je=ke=>7.98-1.1*4*ke*(1-ke)*.5;q.push(new F((ze+Y)*18,Je(Y),ae),new F((ze+Ue)*18,Je(Ue),ae))}let _e=new ur(new Jt().setFromPoints(q),new hr({color:"#2b2622",transparent:!0,opacity:.55}));_e.frustumCulled=!1,P.add(_e),n.add(P)}let w=new Pn(new nn(.06,.08,1.3,6),d({color:"#8a7358"}),72);w.frustumCulled=!1,w.castShadow=!0,n.add(w);let T=(()=>{let q=fh.createElement("canvas");q.width=q.height=128;let _e=q.getContext("2d");_e.lineCap="round";for(let ae=0;ae<46;ae++){let Z=10+ae/46*108,Y=50+ae*37%58;_e.strokeStyle=["#93ba52","#76a23f","#a9c968","#688f36"][ae%4],_e.lineWidth=3.2,_e.beginPath(),_e.moveTo(64+(Z-64)*.45,128),_e.quadraticCurveTo(Z,128-Y*.5,Z+ae*13%17-8,128-Y),_e.stroke()}let ze=new Cn(q);return ze.colorSpace=kt,ze})(),I=Cl([0,1,2].map(q=>Tr(new tn(1.5,1).translate(0,.5,0).rotateY(q*Math.PI/3),"#fff"))),W=420,O=new Pn(I,d({map:T,alphaTest:.4,side:rn,emissive:"#7fa344",emissiveIntensity:.3}),W);O.frustumCulled=!1,n.add(O);let U=[...Array(W)].map((q,_e)=>{let ze=_e%5===0;return{x:l(_e,5)*M,z:(ze?1:-1)*(5.9+Math.pow(l(_e,6),2.2)*(ze?8:26)),s:.32+l(_e,7)*.55,a:l(_e,8)*3}}),X=new Dt;for(let q=0;q<22;q++){let _e=q/22*Math.PI*2,ze=new $e(new ni(1,28,12),new ti({fog:!1}));ze.position.set(Math.cos(_e)*(230+q%3*30),-8,Math.sin(_e)*(230+q%3*30)),ze.scale.set(54+q*37%26,13+q*53%13+q%3*5,46),ze.rotation.y=-_e+Math.PI/2,ze.userData.k=.52+q%3*.14,X.add(ze)}n.add(X);let G=(q,_e)=>{let ze=fh.createElement("canvas");ze.width=1024,ze.height=420;let ae=ze.getContext("2d");ae.fillStyle="#0c4da2",ae.fillRect(0,0,1024,420),ae.strokeStyle="#fff",ae.lineWidth=14,ae.beginPath(),ae.roundRect(22,22,980,376,26),ae.stroke(),ae.fillStyle="#fff",ae.textAlign="center",ae.textBaseline="middle",ae.font='900 150px "Archivo Black X",Arial';let Z=ae.measureText(q).width;ae.font=`900 ${Math.min(150,150*860/Z)}px "Archivo Black X",Arial`,ae.fillText(q,512,175),ae.font="600 64px Archivo,Arial",ae.fillText(_e,512,315);let Y=new Cn(ze);Y.colorSpace=kt,Y.anisotropy=8;let Ue=new Dt,Je=new $e(new tn(6.2,2.54),new En({map:Y,roughness:.4,emissive:"#fff",emissiveMap:Y,emissiveIntensity:.32}));Je.position.set(0,4.2,.07);let ke=new $e(new fn(6.32,2.66,.1),d({color:"#aeb4ba"}));ke.position.set(0,4.2,0),ke.castShadow=!0,Ue.add(Je,ke);for(let pt of[-2.1,2.1]){let ut=new $e(new nn(.085,.085,4.4,10),d({color:"#9aa0a6"}));ut.position.set(pt,2,-.06),ut.castShadow=!0,Ue.add(ut)}return n.add(Ue),Ue},Q=G("LAS TUNAS","salida 6:40 a.m."),V=G("CAMAG\xDCEY","llegada"),ne=[[0,"#ffc98c","#54508c","#ffe3a0",1,"#ffbe84",2.3,[60,9,-34]],[.22,"#ffe3bd","#4f94d4","#fff4cf",.7,"#ffe6c2",2.8,[48,28,-34]],[.5,"#d6ecf8","#2a82cf","#ffffff",.55,"#fffaf0",3.1,[14,62,30]],[.78,"#ffe2b4","#4a86c6","#fff0c4",.7,"#ffe0b0",2.9,[-46,30,26]],[1,"#ffb36a","#6a4a94","#ffe09a",1.1,"#ffa860",2.5,[-70,11,-24]],[1.12,"#ff8a52","#3a2c66","#ffd27a",1.3,"#ff9a5a",2.1,[70,5.5,-3]]].map(q=>({p:q[0],hor:Di(q[1]),top:Di(q[2]),glow:Di(q[3]),gk:q[4],sun:Di(q[5]),ki:q[6],dir:q[7]})),fe={hor:Di("#fff"),top:Di("#fff"),glow:Di("#fff"),sun:Di("#fff"),gk:0,ki:0,dir:[0,0,0]},Le=0;return{g:n,look(q){let _e=0;for(;_e<ne.length-2&&q>ne[_e+1].p;)_e++;let ze=ne[_e],ae=ne[_e+1],Z=ct(ze.p,ae.p,q);for(let Y of["hor","top","glow","sun"])fe[Y].copy(ze[Y]).lerp(ae[Y],Z);return fe.gk=Ze(ze.gk,ae.gk,Z),fe.ki=Ze(ze.ki,ae.ki,Z),fe.dir=ze.dir.map((Y,Ue)=>Ze(Y,ae.dir[Ue],Z)),X.children.forEach(Y=>Y.material.color.set("#4d7a4a").lerp(fe.hor,Y.userData.k)),fe},update(q,_e,ze={}){Le=q,u.forEach(ae=>ae.userData.off.value=Le),x.forEach((ae,Z)=>{let Y=h(ae.x-Le,M)-78,Ue=ae.s;ae.far&&(Ue*=ct(20,36,Y)),a.set(0,ae.a,0),r.compose(o.set(Y,-.08,ae.z),s.setFromEuler(a),c.setScalar(Math.max(Ue,.001))),p.setMatrixAt(Z,r)}),p.instanceMatrix.needsUpdate=!0;for(let ae=0;ae<C;ae++)r.makeTranslation(h(ae*18-Le,216)-78,-.05,-7.6),R.setMatrixAt(ae,r);R.instanceMatrix.needsUpdate=!0,P.position.set(-h(Le,18)-78,0,-7.6);for(let ae=0;ae<72;ae++)r.makeTranslation(h(ae*3-Le,216)-78,.5,-8.6),w.setMatrixAt(ae,r);if(w.instanceMatrix.needsUpdate=!0,U.forEach((ae,Z)=>{a.set(0,ae.a,0),r.compose(o.set(h(ae.x-Le,M)-78,-.08,ae.z),s.setFromEuler(a),c.setScalar(ae.s)),O.setMatrixAt(Z,r)}),O.instanceMatrix.needsUpdate=!0,Q.visible=ze.s1!==void 0,Q.visible){let ae=7+ze.s1-Le;Q.position.set(ae,0,-6.4),Q.rotation.y=-.85,Q.visible=ae>-60&&ae<90}if(V.visible=ze.sign!==void 0,V.visible){let ae=ze.sign-Le-(ze.narrow?5:3.6);V.position.set(ae,0,ze.narrow?-8.4:-6.6),V.rotation.y=.22,V.visible=ae<120}}}}El.palm=i=>{let[e,t]=Uf({trunk:i.trunk,ring:i.leaf,shaft:i.leaf}),n=new Dt,r=new $e(e,new En({vertexColors:!0,roughness:.6,envMapIntensity:.5})),s=Pf=Pf||Df(!0),a=new $e(t,new En({color:i.leaf,map:s,alphaTest:.42,side:rn,roughness:.6,envMapIntensity:.5}));return a.customDepthMaterial=new Ei({depthPacking:xr,map:s,alphaTest:.42}),r.castShadow=a.castShadow=!0,n.add(r,a),n};function Nf(i,e){let t=()=>{let l=new Xn(4,4,{samples:e,type:Vn,depthBuffer:!0});return l.texture.colorSpace=kt,l.texture.internalFormat="RGBA8",l.texture.generateMipmaps=!1,l.isXRRenderTarget=!0,l},n=null,r=null,s={tA:{value:null},tB:{value:null},t:{value:0},ty:{value:0},as:{value:1},T:{value:0},c:{value:new Me},ca:{value:new je},cb:{value:new je}},a=new $e(new tn(2,2),new en({uniforms:s,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }else if(ty==3||ty==7){ /* luz: el sol (o el foco) crece, lo ba\xF1a todo y al bajar hay otra escena */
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
    gl_FragColor=vec4(o,1.);}`}));a.frustumCulled=!1;let o=new Ti;o.add(a);let c=new mr(-1,1,1,-1,0,1);return{u:s,get a(){return n},get b(){return r},size(l,h){n||(n=t(),r=t(),s.tA.value=n.texture,s.tB.value=r.texture),(n.width!==l||n.height!==h)&&(n.setSize(l,h),r.setSize(l,h))},compile(){return i.compileAsync(o,c)},draw(){i.setRenderTarget(null),i.render(o,c)}}}var ma={S:{w:.882,c:[["M",.438,-.012],["Q",.351,-.012,.277,-.003],["Q",.203,.006,.1475,.027],["Q",.092,.048,.061,.085],["Q",.03,.122,.03,.179],["Q",.03,.191,.0315,.207],["Q",.033,.223,.037,.233],["L",.278,.233],["Q",.275,.226,.274,.219],["Q",.273,.212,.273,.207],["Q",.273,.182,.2915,.1685],["Q",.31,.155,.3435,.1505],["Q",.377,.146,.421,.146],["Q",.444,.146,.471,.1475],["Q",.498,.149,.5225,.1535],["Q",.547,.158,.5625,.168],["Q",.578,.178,.578,.196],["Q",.578,.213,.555,.2225],["Q",.532,.232,.4935,.2375],["Q",.455,.243,.4075,.2485],["Q",.36,.254,.312,.263],["Q",.269,.271,.229,.2845],["Q",.189,.298,.157,.319],["Q",.125,.34,.1065,.3715],["Q",.088,.403,.088,.448],["Q",.088,.517,.122,.565],["Q",.156,.613,.214,.643],["Q",.272,.673,.3455,.6865],["Q",.419,.7,.498,.7],["Q",.574,.7,.6405,.69],["Q",.707,.68,.757,.659],["Q",.807,.638,.8355,.604],["Q",.864,.57,.864,.521],["Q",.864,.513,.863,.503],["Q",.862,.493,.859,.476],["L",.62,.476],["Q",.621,.481,.621,.4845],["Q",.621,.488,.621,.49],["Q",.621,.516,.5935,.533],["Q",.566,.55,.502,.55],["Q",.45,.55,.4165,.543],["Q",.383,.536,.3665,.525],["Q",.35,.514,.35,.501],["Q",.35,.485,.3685,.476],["Q",.387,.467,.419,.4615],["Q",.451,.456,.4915,.4515],["Q",.532,.447,.575,.441],["Q",.623,.434,.6705,.4225],["Q",.718,.411,.7565,.391],["Q",.795,.371,.818,.3385],["Q",.841,.306,.841,.257],["Q",.841,.185,.8085,.134],["Q",.776,.083,.72,.0505],["Q",.664,.018,.5915,.003],["Q",.519,-.012,.438,-.012],["Z"]]},O:{w:1.008,c:[["M",.476,-.012],["Q",.343,-.012,.2485,.023],["Q",.154,.058,.1035,.124],["Q",.053,.19,.053,.283],["Q",.053,.362,.0785,.4295],["Q",.104,.497,.15,.548],["Q",.195,.598,.2575,.6315],["Q",.32,.665,.3965,.6825],["Q",.473,.7,.561,.7],["Q",.694,.7,.7885,.6645],["Q",.883,.629,.9335,.563],["Q",.984,.497,.984,.403],["Q",.984,.323,.9575,.2545],["Q",.931,.186,.883,.135],["Q",.838,.087,.776,.054],["Q",.714,.021,.638,.0045],["Q",.562,-.012,.476,-.012],["Z"],["M",.486,.159],["Q",.533,.159,.573,.1715],["Q",.613,.184,.6445,.2075],["Q",.676,.231,.696,.263],["Q",.716,.295,.722,.333],["Q",.724,.346,.7255,.355],["Q",.727,.364,.7275,.37],["Q",.728,.376,.7285,.3805],["Q",.729,.385,.729,.389],["Q",.729,.431,.708,.4625],["Q",.687,.494,.647,.5115],["Q",.607,.529,.551,.529],["Q",.504,.529,.464,.5165],["Q",.424,.504,.393,.481],["Q",.362,.458,.342,.4265],["Q",.322,.395,.316,.357],["Q",.314,.344,.3125,.335],["Q",.311,.326,.3105,.3195],["Q",.31,.313,.3095,.309],["Q",.309,.305,.309,.301],["Q",.309,.259,.33,.227],["Q",.351,.195,.3905,.177],["Q",.43,.159,.486,.159],["Z"]]},B:{w:.93,c:[["M",.028,0],["L",.149,.688],["L",.723,.688],["Q",.78,.688,.8245,.6695],["Q",.869,.651,.895,.6175],["Q",.921,.584,.921,.539],["Q",.921,.482,.897,.445],["Q",.873,.408,.8375,.3875],["Q",.802,.367,.765,.359],["L",.764,.355],["Q",.812,.342,.8455,.3115],["Q",.879,.281,.879,.219],["Q",.879,.155,.85,.1055],["Q",.821,.056,.769,.028],["Q",.717,0,.648,0],["Z"],["M",.303,.16],["L",.557,.16],["Q",.576,.16,.5925,.168],["Q",.609,.176,.6195,.1925],["Q",.63,.209,.63,.234],["Q",.63,.253,.6155,.2655],["Q",.601,.278,.578,.278],["L",.324,.278],["Z"],["M",.349,.42],["L",.587,.42],["Q",.601,.42,.6135,.4245],["Q",.626,.429,.637,.438],["Q",.648,.447,.654,.4605],["Q",.66,.474,.66,.492],["Q",.66,.511,.6455,.524],["Q",.631,.537,.608,.537],["L",.37,.537],["Z"]]},R:{w:.943,c:[["M",.028,0],["L",.149,.688],["L",.725,.688],["Q",.799,.688,.8465,.6625],["Q",.894,.637,.9175,.594],["Q",.941,.551,.941,.499],["Q",.941,.443,.923,.394],["Q",.905,.345,.87,.3075],["Q",.835,.27,.783,.248],["L",.872,0],["L",.604,0],["L",.538,.215],["L",.313,.215],["L",.275,0],["Z"],["M",.343,.386],["L",.605,.386],["Q",.625,.386,.643,.3955],["Q",.661,.405,.6725,.4225],["Q",.684,.44,.684,.465],["Q",.684,.491,.6685,.504],["Q",.653,.517,.628,.517],["L",.366,.517],["Z"]]},E:{w:.86,c:[["M",.028,0],["L",.149,.688],["L",.884,.688],["L",.854,.517],["L",.367,.517],["L",.351,.428],["L",.771,.428],["L",.743,.266],["L",.323,.266],["L",.306,.171],["L",.801,.171],["L",.771,0],["Z"]]},U:{w:.989,c:[["M",.466,-.012],["Q",.27,-.012,.1745,.057],["Q",.079,.126,.079,.257],["Q",.079,.277,.081,.297],["Q",.083,.317,.087,.339],["L",.149,.688],["L",.396,.688],["L",.335,.342],["Q",.333,.329,.332,.318],["Q",.331,.307,.331,.296],["Q",.331,.231,.3685,.1955],["Q",.406,.16,.476,.16],["Q",.559,.16,.613,.208],["Q",.667,.256,.682,.342],["L",.743,.688],["L",.99,.688],["L",.925,.323],["Q",.905,.208,.8485,.1335],["Q",.792,.059,.697,.0235],["Q",.602,-.012,.466,-.012],["Z"]]},D:{w:.933,c:[["M",.028,0],["L",.149,.688],["L",.529,.688],["Q",.709,.688,.809,.615],["Q",.909,.542,.909,.407],["Q",.909,.331,.8875,.267],["Q",.866,.203,.827,.154],["Q",.787,.103,.729,.069],["Q",.671,.035,.6,.0175],["Q",.529,0,.448,0],["Z"],["M",.305,.171],["L",.443,.171],["Q",.483,.171,.5175,.183],["Q",.552,.195,.579,.2165],["Q",.606,.238,.6235,.2675],["Q",.641,.297,.647,.333],["Q",.65,.351,.6515,.361],["Q",.653,.371,.6535,.3775],["Q",.654,.384,.654,.389],["Q",.654,.428,.6365,.4565],["Q",.619,.485,.5855,.501],["Q",.552,.517,.504,.517],["L",.366,.517],["Z"]]},A:{w:.954,c:[["M",-.038,0],["L",.415,.688],["L",.687,.688],["L",.899,0],["L",.639,0],["L",.614,.091],["L",.277,.091],["L",.221,0],["Z"],["M",.382,.262],["L",.569,.262],["L",.541,.378],["Q",.539,.386,.5365,.3995],["Q",.534,.413,.5315,.43],["Q",.529,.447,.526,.464],["Q",.523,.481,.521,.495],["L",.514,.495],["Q",.505,.478,.493,.456],["Q",.481,.434,.4695,.413],["Q",.458,.392,.45,.378],["Z"]]},"6":{w:.815,c:[["M",.388,-.012],["Q",.276,-.012,.1995,.0155],["Q",.123,.043,.0845,.1],["Q",.046,.157,.046,.244],["Q",.046,.265,.0485,.2875],["Q",.051,.31,.055,.335],["Q",.078,.466,.132,.546],["Q",.186,.626,.2715,.663],["Q",.357,.7,.473,.7],["Q",.572,.7,.645,.678],["Q",.718,.656,.7585,.6135],["Q",.799,.571,.799,.508],["Q",.799,.498,.798,.4885],["Q",.797,.479,.795,.468],["L",.577,.468],["Q",.578,.473,.5785,.4775],["Q",.579,.482,.579,.486],["Q",.579,.524,.5495,.542],["Q",.52,.56,.472,.56],["Q",.415,.56,.381,.5405],["Q",.347,.521,.3285,.483],["Q",.31,.445,.3,.387],["Q",.332,.407,.369,.4185],["Q",.406,.43,.442,.4345],["Q",.478,.439,.507,.439],["Q",.585,.439,.646,.418],["Q",.707,.397,.7425,.356],["Q",.778,.315,.778,.255],["Q",.778,.191,.7485,.1415],["Q",.719,.092,.6665,.0575],["Q",.614,.023,.543,.0055],["Q",.472,-.012,.388,-.012],["Z"],["M",.391,.129],["Q",.437,.129,.4725,.142],["Q",.508,.155,.527,.181],["Q",.535,.193,.5395,.2075],["Q",.544,.222,.544,.238],["Q",.544,.263,.5295,.2795],["Q",.515,.296,.488,.3045],["Q",.461,.313,.423,.313],["Q",.374,.313,.339,.3],["Q",.304,.287,.286,.259],["Q",.279,.249,.2745,.2335],["Q",.27,.218,.27,.204],["Q",.27,.179,.2845,.1625],["Q",.299,.146,.3265,.1375],["Q",.354,.129,.391,.129],["Z"]]},":":{w:.381,c:[["M",.073,.322],["L",.109,.528],["L",.37,.528],["L",.334,.322],["Z"],["M",.016,0],["L",.052,.206],["L",.313,.206],["L",.277,0],["Z"]]},"4":{w:.819,c:[["M",.398,0],["L",.422,.137],["L",.002,.137],["L",.029,.298],["Q",.079,.345,.135,.4095],["Q",.191,.474,.245,.549],["Q",.299,.624,.34,.7],["L",.58,.7],["Q",.569,.668,.54,.626],["Q",.511,.584,.471,.5375],["Q",.431,.491,.3855,.4455],["Q",.34,.4,.295,.3605],["Q",.25,.321,.211,.292],["L",.449,.292],["L",.474,.43],["Q",.493,.448,.5165,.474],["Q",.54,.5,.563,.529],["Q",.586,.558,.6055,.5855],["Q",.625,.613,.637,.634],["L",.736,.634],["L",.675,.292],["L",.801,.292],["L",.774,.137],["L",.648,.137],["L",.624,0],["Z"]]},"0":{w:.811,c:[["M",.378,-.012],["Q",.255,-.012,.182,.021],["Q",.109,.054,.077,.1125],["Q",.045,.171,.045,.249],["Q",.045,.301,.0545,.3565],["Q",.064,.412,.0845,.4655],["Q",.105,.519,.138,.563],["Q",.162,.595,.193,.6205],["Q",.224,.646,.264,.6635],["Q",.304,.681,.353,.6905],["Q",.402,.7,.462,.7],["Q",.586,.7,.6585,.667],["Q",.731,.634,.763,.575],["Q",.795,.516,.795,.438],["Q",.795,.395,.787,.3465],["Q",.779,.298,.765,.2515],["Q",.751,.205,.731,.168],["Q",.709,.126,.6765,.093],["Q",.644,.06,.601,.0365],["Q",.558,.013,.5025,5e-4],["Q",.447,-.012,.378,-.012],["Z"],["M",.383,.129],["Q",.421,.129,.4485,.141],["Q",.476,.153,.4955,.177],["Q",.515,.201,.5285,.237],["Q",.542,.273,.55,.322],["Q",.555,.351,.558,.3715],["Q",.561,.392,.563,.4065],["Q",.565,.421,.5655,.431],["Q",.566,.441,.566,.45],["Q",.566,.506,.5415,.533],["Q",.517,.56,.459,.56],["Q",.422,.56,.394,.5485],["Q",.366,.537,.346,.5135],["Q",.326,.49,.3125,.454],["Q",.299,.418,.291,.369],["Q",.286,.34,.283,.3195],["Q",.28,.299,.278,.285],["Q",.276,.271,.2755,.2605],["Q",.275,.25,.275,.241],["Q",.275,.185,.3,.157],["Q",.325,.129,.383,.129],["Z"]]},"1":{w:.731,c:[["M",.001,0],["L",.03,.168],["L",.248,.168],["L",.301,.465],["L",.083,.465],["L",.103,.581],["Q",.147,.583,.198,.593],["Q",.249,.603,.3015,.618],["Q",.354,.633,.403,.6515],["Q",.452,.67,.492,.689],["L",.564,.689],["L",.472,.168],["L",.671,.168],["L",.642,0],["Z"]]},"3":{w:.813,c:[["M",.382,-.012],["Q",.259,-.012,.181,.0115],["Q",.103,.035,.0655,.075],["Q",.028,.115,.028,.164],["Q",.028,.17,.0295,.182],["Q",.031,.194,.035,.211],["L",.253,.211],["Q",.25,.198,.2495,.192],["Q",.249,.186,.249,.184],["Q",.249,.159,.2795,.144],["Q",.31,.129,.371,.129],["Q",.426,.129,.461,.1415],["Q",.496,.154,.5135,.1765],["Q",.531,.199,.531,.228],["Q",.531,.247,.52,.2595],["Q",.509,.272,.4905,.2785],["Q",.472,.285,.449,.285],["L",.349,.285],["L",.372,.416],["L",.452,.416],["Q",.472,.416,.4905,.4205],["Q",.509,.425,.5245,.435],["Q",.54,.445,.549,.4595],["Q",.558,.474,.558,.494],["Q",.558,.513,.546,.528],["Q",.534,.543,.5095,.552],["Q",.485,.561,.447,.561],["Q",.417,.561,.3895,.552],["Q",.362,.543,.344,.5285],["Q",.326,.514,.323,.497],["L",.321,.483],["L",.111,.483],["L",.116,.512],["Q",.125,.564,.17,.6065],["Q",.215,.649,.2915,.6745],["Q",.368,.7,.472,.7],["Q",.579,.7,.6505,.6785],["Q",.722,.657,.758,.619],["Q",.794,.581,.794,.531],["Q",.794,.49,.7735,.4555],["Q",.753,.421,.7185,.397],["Q",.684,.373,.64,.361],["L",.64,.357],["Q",.699,.344,.731,.307],["Q",.763,.27,.763,.215],["Q",.763,.154,.723,.1025],["Q",.683,.051,.5985,.0195],["Q",.514,-.012,.382,-.012],["Z"]]},K:{w:.988,c:[["M",.028,0],["L",.149,.688],["L",.396,.688],["L",.343,.389],["L",.723,.688],["L",1.035,.688],["L",.68,.401],["L",.922,0],["L",.639,0],["L",.484,.262],["L",.298,.13],["L",.275,0],["Z"]]},M:{w:1.178,c:[["M",.028,0],["L",.149,.688],["L",.529,.688],["L",.57,.436],["Q",.574,.415,.577,.3875],["Q",.58,.36,.583,.3325],["Q",.586,.305,.587,.285],["L",.594,.285],["Q",.602,.304,.614,.33],["Q",.626,.356,.64,.3845],["Q",.654,.413,.666,.436],["L",.795,.688],["L",1.179,.688],["L",1.058,0],["L",.811,0],["L",.864,.3],["Q",.869,.325,.8745,.355],["Q",.88,.385,.886,.414],["Q",.892,.443,.896,.464],["L",.888,.464],["Q",.877,.441,.862,.4105],["Q",.847,.38,.832,.3505],["Q",.817,.321,.806,.3],["L",.645,0],["L",.426,0],["L",.371,.3],["Q",.362,.348,.3555,.3935],["Q",.349,.439,.347,.464],["L",.339,.464],["Q",.337,.448,.333,.4215],["Q",.329,.395,.324,.3635],["Q",.319,.332,.313,.3],["L",.26,0],["Z"]]},V:{w:.938,c:[["M",.297,0],["L",.083,.688],["L",.35,.688],["L",.425,.399],["Q",.429,.384,.435,.3555],["Q",.441,.327,.4475,.2955],["Q",.454,.264,.459,.238],["L",.466,.238],["Q",.478,.261,.4945,.291],["Q",.511,.321,.5275,.35],["Q",.544,.379,.556,.399],["L",.735,.688],["L",1.005,.688],["L",.549,0],["Z"]]},I:{w:.395,c:[["M",.028,0],["L",.149,.688],["L",.396,.688],["L",.275,0],["Z"]]}};var dh="M238.5 924.2C315.1 903.4 405.6 884.4 496.0 870.0C506.7 868.3 519.5 866.3 524.5 865.5C529.5 864.7 544.5 862.5 558.0 860.6C673.1 844.2 798.8 831.8 962.5 820.5C1027.1 816.1 1146.2 810.2 1176.2 809.9C1185.0 809.8 1189.5 809.4 1190.7 808.5C1192.4 807.3 1192.3 807.1 1189.5 806.4C1184.6 805.1 978.7 805.4 933.5 806.8C876.0 808.5 814.6 811.3 771.5 814.0C763.2 814.6 749.3 815.5 740.5 816.0C725.3 817.0 702.6 818.8 678.5 821.0C672.5 821.6 660.3 822.7 651.5 823.5C601.9 828.1 568.4 831.7 532.0 836.4C495.6 841.2 443.0 850.3 411.0 857.4C407.4 858.2 401.4 859.5 397.5 860.4C352.9 870.2 304.9 885.0 272.5 898.7C249.7 908.4 214.7 926.7 213.6 929.6C213.2 930.7 213.5 931.0 214.8 930.6C215.7 930.3 226.4 927.4 238.5 924.2ZM42.2 909.0C91.0 900.0 90.2 900.1 171.5 886.5C238.5 875.3 265.8 870.7 283.5 867.5C345.5 856.5 432.8 842.4 478.0 836.1C486.0 835.0 495.6 833.6 499.5 833.0C507.6 831.8 527.2 829.3 538.0 828.0C582.5 822.7 600.0 820.8 635.5 817.6C759.0 806.3 914.5 798.1 1075.0 794.3C1110.8 793.4 1110.4 793.4 1043.0 790.9C994.9 789.1 818.8 789.0 767.0 790.8C603.0 796.4 463.3 808.4 339.0 827.4C321.0 830.2 279.8 837.1 270.5 839.0C267.8 839.6 256.3 841.8 245.1 844.0C164.6 859.8 98.8 878.5 36.0 903.2C13.6 912.1 6.9 915.0 9.2 915.0C9.6 915.0 24.4 912.3 42.2 909.0ZM33.8 846.6C47.9 840.9 66.2 833.4 74.5 830.1C86.0 825.5 90.2 823.3 92.3 820.8C95.4 817.2 119.4 768.7 122.4 760.0C123.5 756.7 125.8 753.0 128.0 750.8L131.8 747.0L146.2 747.0C156.2 747.0 161.1 747.4 162.2 748.2C163.8 749.5 190.5 797.0 197.5 811.0C202.8 821.8 206.2 825.0 212.0 825.0C214.6 825.0 218.9 824.4 221.6 823.6C224.3 822.8 233.9 820.7 243.0 819.0C252.1 817.3 262.6 815.3 266.5 814.5C270.4 813.7 277.9 812.3 283.2 811.3C288.6 810.3 293.0 809.2 293.0 808.9C293.0 808.6 281.0 793.8 266.4 776.1C251.8 758.3 240.0 743.7 240.2 743.6C240.4 743.4 243.4 742.7 247.0 742.0C271.0 737.1 287.3 724.7 301.3 700.5C308.4 688.1 316.0 664.7 316.0 655.2C315.9 644.7 307.5 635.4 294.4 631.3C287.1 629.1 244.5 629.1 187.5 631.5C167.7 632.3 147.0 633.0 141.4 633.0C130.8 633.0 110.8 636.1 108.3 638.2C105.1 640.8 90.1 673.4 91.4 674.7C91.7 675.1 105.2 674.8 121.3 674.1C161.0 672.5 206.3 671.1 224.7 670.8C243.6 670.6 245.5 671.4 244.8 679.0C244.2 685.1 239.8 694.1 235.2 698.7C227.6 706.3 222.2 707.2 172.8 708.6C151.8 709.1 147.0 709.0 147.0 708.0C147.0 707.2 148.8 702.9 151.0 698.3C155.4 689.2 159.5 685.4 166.3 684.3C168.3 684.0 170.3 683.3 170.6 682.9C171.2 681.8 173.2 681.7 150.0 683.5C124.5 685.3 100.3 689.2 94.2 692.4C87.8 695.8 88.9 693.8 38.0 794.5C23.5 823.1 10.4 848.9 8.9 851.8C7.3 854.6 6.5 857.0 7.1 857.0C7.6 857.0 19.6 852.3 33.8 846.6ZM389.5 792.6C424.6 790.2 435.2 788.0 450.2 780.3C463.9 773.3 476.1 760.8 483.3 746.5C485.7 741.6 509.9 682.2 520.7 654.5C523.7 646.8 526.4 639.9 526.7 639.2C527.1 638.2 522.0 638.0 500.1 638.2L473.0 638.5L470.1 641.5C468.1 643.6 464.3 651.7 457.7 668.5C444.0 703.0 432.3 731.5 430.1 735.8C424.1 747.4 417.2 749.9 388.0 750.7C367.8 751.3 364.7 750.7 362.8 746.4C360.8 742.1 363.5 734.3 383.5 686.3C394.7 659.4 401.7 641.3 401.2 640.8C399.7 639.3 354.5 641.6 348.3 643.5C341.9 645.4 343.6 642.4 328.0 680.0C298.3 751.6 295.0 761.0 297.0 770.5C299.3 781.6 307.2 789.3 320.2 793.1C327.8 795.4 352.6 795.2 389.5 792.6ZM551.0 781.5C624.5 778.0 643.2 777.0 644.5 776.3C645.9 775.5 669.8 742.6 670.7 740.2C671.1 739.2 669.8 739.0 664.9 739.5C661.4 739.8 644.5 740.5 627.5 741.0C610.5 741.5 587.8 742.3 577.1 742.7C560.6 743.2 557.7 743.1 558.2 741.9C558.5 741.1 559.5 738.1 560.5 735.2C563.5 725.8 559.9 726.3 646.2 723.6C650.7 723.5 654.5 722.8 655.4 722.1C657.5 720.4 677.4 689.1 676.8 688.5C676.6 688.2 664.0 688.5 648.9 689.1C594.5 691.1 579.5 691.6 579.2 691.4C578.4 690.9 584.4 676.3 586.2 674.3C589.0 671.3 589.9 671.2 642.8 669.5C668.3 668.7 689.6 667.8 690.1 667.4C690.6 667.1 695.1 658.8 700.0 648.9L709.0 631.0L699.8 631.0C681.1 631.0 583.2 634.0 572.4 635.0C560.2 636.0 554.8 637.7 547.9 642.7C539.4 648.8 537.8 651.6 525.2 683.0C520.3 695.4 509.2 723.0 500.6 744.3C492.0 765.7 485.0 783.4 485.0 783.7C485.0 784.3 503.8 783.7 551.0 781.5ZM757.5 774.0C822.0 772.2 831.1 771.1 846.5 763.2C865.1 753.7 880.2 730.2 893.5 690.3C902.5 663.3 902.1 652.5 891.8 642.1C879.0 629.1 867.9 627.7 792.1 629.9C749.8 631.2 744.1 631.7 737.5 635.1C727.5 640.2 725.1 644.1 712.7 675.0C696.2 715.9 682.3 750.2 678.0 760.5C675.6 766.0 673.5 771.8 673.2 773.4L672.7 776.3L697.1 775.6C710.5 775.2 737.7 774.5 757.5 774.0ZM1066.0 772.0C1068.4 769.6 1068.4 769.0 1066.5 759.7C1065.7 755.7 1064.1 746.4 1063.0 739.0C1057.1 700.5 1055.7 690.6 1052.4 669.0C1050.5 656.1 1048.5 642.4 1048.0 638.7C1046.3 627.3 1047.9 628.0 1025.7 628.0C1003.7 628.0 997.7 629.1 989.8 634.4C987.0 636.2 974.6 648.7 962.1 662.2C949.7 675.6 930.2 696.5 918.9 708.6C893.8 735.3 863.0 769.2 863.0 770.1C863.0 770.4 873.9 770.7 887.1 770.8C917.9 770.9 918.7 770.6 930.7 758.1L939.0 749.5L970.2 749.2C990.3 749.0 1002.8 749.2 1005.1 749.9C1009.4 751.2 1010.7 753.6 1011.9 762.6C1013.3 772.2 1012.8 772.0 1030.9 772.1C1039.5 772.2 1049.0 772.5 1052.0 773.0C1061.6 774.3 1063.9 774.1 1066.0 772.0ZM1195.0 773.0C1227.8 769.5 1246.2 754.5 1256.9 722.4C1264.1 701.0 1264.1 693.8 1257.1 687.8C1248.7 680.6 1248.7 680.6 1197.8 680.0C1156.9 679.6 1151.9 679.3 1150.4 677.8C1147.3 674.7 1151.4 666.5 1157.6 663.5C1161.8 661.4 1190.8 660.3 1245.1 660.1C1265.3 660.0 1267.9 659.8 1269.2 658.2C1270.8 656.5 1290.1 619.8 1289.7 619.4C1289.3 619.0 1186.3 620.9 1177.0 621.5C1145.0 623.5 1135.7 625.2 1125.3 631.2C1113.3 637.9 1103.4 650.2 1097.2 666.0C1086.9 692.1 1086.4 702.9 1095.3 710.7C1103.3 717.8 1113.4 719.0 1158.3 718.3C1177.7 718.0 1194.8 718.0 1196.2 718.3C1199.9 719.3 1200.4 721.6 1198.0 726.6C1193.9 734.9 1194.6 734.8 1139.1 735.1C1097.1 735.4 1090.5 735.6 1088.9 736.9C1087.4 738.2 1081.5 750.8 1072.3 772.8C1071.7 774.3 1180.2 774.5 1195.0 773.0ZM745.0 734.5C745.0 734.2 748.1 726.7 751.9 717.7C755.7 708.8 761.3 695.0 764.4 687.0C768.1 677.6 771.0 671.7 772.7 670.2L775.3 667.9L804.1 668.2C831.3 668.5 833.0 668.6 835.6 670.6C841.3 674.8 841.2 678.8 834.4 697.0C826.2 718.8 821.2 727.0 813.2 731.8L808.5 734.5L776.8 734.8C759.3 735.0 745.0 734.8 745.0 734.5ZM971.0 716.2C971.0 715.4 999.9 683.7 1001.2 683.2C1001.6 683.0 1002.0 683.7 1002.0 684.7C1002.1 685.7 1002.9 693.0 1003.9 701.0C1005.0 709.0 1005.6 715.8 1005.3 716.2C1004.7 717.2 971.0 717.2 971.0 716.2ZM260.5 618.1C280.5 615.8 295.4 605.1 305.5 585.9C313.2 571.2 315.2 559.4 310.8 555.2C306.0 550.7 304.2 550.5 266.5 550.0L230.5 549.5L230.2 546.8C230.0 544.8 230.8 543.1 233.4 540.3L236.8 536.5L276.2 536.2C297.8 536.1 316.5 535.8 317.8 535.5C319.4 535.1 322.7 531.0 328.5 521.9C333.2 514.8 337.0 508.7 337.0 508.5C337.0 507.6 270.6 508.0 252.5 509.0C233.2 510.1 228.1 511.2 219.2 516.2C206.5 523.3 194.5 540.0 189.6 557.2C187.2 565.4 187.5 567.7 191.3 571.5C196.5 576.7 201.4 577.3 238.3 576.8C267.9 576.5 270.3 576.6 271.4 578.3C272.8 580.5 269.8 586.4 265.7 589.4C262.9 591.4 261.6 591.5 220.9 591.8L179.0 592.2L169.5 605.1C164.3 612.2 160.0 618.2 160.0 618.5C160.0 619.4 252.3 619.0 260.5 618.1ZM409.5 616.6C426.2 611.7 435.1 603.4 444.4 583.8C457.7 555.8 461.4 545.4 461.5 536.5C461.5 526.9 459.6 523.5 452.2 519.8C447.6 517.5 446.9 517.5 412.0 517.2C367.1 516.8 359.4 517.8 346.7 526.3C337.2 532.6 323.7 557.9 313.5 588.7C309.4 600.7 309.4 603.8 313.0 609.7C314.9 612.9 320.9 616.7 326.5 618.1C328.1 618.5 346.1 618.7 366.5 618.6C398.1 618.3 404.4 618.0 409.5 616.6ZM543.9 616.0C563.0 613.1 573.1 604.6 577.6 587.5C580.1 578.4 579.5 573.3 575.6 569.4L572.2 566.0L575.2 564.4C583.8 559.9 591.3 549.5 594.0 538.2C596.4 527.9 593.0 522.3 582.2 519.0C576.3 517.1 572.8 517.0 535.6 517.0C490.9 517.0 488.6 517.3 483.3 523.4C481.7 525.1 476.4 536.0 471.5 547.5C466.6 559.1 458.0 579.3 452.4 592.5C446.8 605.7 442.5 616.9 442.7 617.4C443.5 618.6 534.8 617.4 543.9 616.0ZM607.6 616.1C613.0 613.7 615.6 610.1 618.1 602.0C620.9 592.6 623.3 589.2 628.7 586.8C634.0 584.4 644.5 584.8 648.5 587.4C649.8 588.2 653.3 594.1 656.4 600.7C659.6 607.2 662.8 613.3 663.7 614.2C665.1 615.8 667.4 616.0 685.2 616.0C696.1 616.0 705.0 615.7 705.0 615.2C705.0 614.8 704.1 613.1 703.1 611.4C697.0 601.5 689.0 585.6 689.7 585.0C690.1 584.5 692.8 583.4 695.5 582.5C707.6 578.5 713.6 572.7 720.5 558.4C726.9 545.1 728.3 540.0 727.8 533.0C727.4 527.8 726.9 526.5 724.0 523.5C717.9 517.3 715.8 517.0 668.5 517.0L626.4 517.0L621.1 519.6C615.1 522.6 612.3 526.4 608.5 536.3C607.1 540.1 601.5 553.6 596.1 566.3C587.6 586.5 576.8 612.0 575.3 615.7C574.9 616.6 577.5 617.0 585.2 617.3C590.8 617.4 597.3 617.7 599.5 617.8C601.7 617.9 605.3 617.1 607.6 616.1ZM810.8 614.7C812.0 614.1 816.4 608.5 820.5 602.5L828.1 591.5L791.8 591.0L755.5 590.5L755.7 587.5C755.8 585.9 756.8 583.4 757.8 582.0L759.7 579.5L788.2 579.0C809.7 578.6 817.1 578.2 818.3 577.2C819.8 575.9 831.0 556.9 831.0 555.6C831.0 555.3 817.2 555.0 800.4 555.0L769.8 555.0L770.5 552.2C771.6 547.7 774.0 543.2 775.8 542.4C776.7 541.9 791.0 541.4 807.5 541.3C824.0 541.1 838.5 540.7 839.8 540.5C841.5 540.1 843.3 537.4 847.2 529.2C850.1 523.3 852.6 518.1 852.8 517.7C853.0 517.3 831.9 517.1 805.8 517.2L758.4 517.5L753.5 520.1C746.9 523.5 743.3 528.4 738.1 541.5C735.6 547.6 728.1 565.9 721.3 582.3C714.5 598.6 709.0 612.9 709.0 614.0C709.0 616.0 709.7 616.0 758.8 616.0C796.3 616.0 809.1 615.7 810.8 614.7ZM890.5 614.0C902.0 613.2 934.7 611.1 986.5 608.0C1077.6 602.5 1229.0 601.3 1280.5 605.6C1285.6 606.0 1287.1 605.9 1286.0 605.1C1285.2 604.5 1283.3 604.0 1281.9 604.0C1280.4 604.0 1277.7 603.4 1275.8 602.6C1267.0 598.9 1237.9 593.4 1209.0 590.0C1175.4 586.0 1102.1 586.2 1045.0 590.5C999.2 593.9 950.9 600.0 905.3 608.0C896.1 609.7 884.0 611.7 878.5 612.6C867.6 614.4 862.6 616.7 872.0 615.6C875.0 615.3 883.4 614.6 890.5 614.0ZM845.5 608.9C859.9 606.4 858.4 606.7 903.5 599.7C957.3 591.5 982.9 588.2 1027.6 584.0C1089.3 578.2 1170.9 578.9 1222.9 585.6C1227.0 586.1 1227.3 586.0 1226.0 584.5C1225.3 583.6 1222.9 582.0 1220.8 580.9C1218.6 579.8 1217.0 578.2 1217.0 577.2C1217.0 571.4 1233.8 527.0 1236.0 527.0C1236.4 527.0 1237.4 531.3 1238.2 536.6C1239.1 541.9 1240.3 546.7 1240.8 547.2C1242.5 548.9 1245.0 542.7 1245.8 535.0L1246.5 528.1L1251.9 534.6C1257.1 540.9 1257.4 541.1 1258.3 538.8C1259.7 535.0 1258.4 529.1 1255.1 525.0C1251.0 519.9 1251.1 519.6 1257.2 520.5C1265.5 521.6 1266.3 521.6 1266.7 520.2C1267.6 517.7 1260.8 512.4 1254.8 511.1C1251.6 510.4 1249.0 509.5 1249.0 509.0C1249.0 508.6 1250.7 507.0 1252.8 505.4C1257.1 502.1 1258.1 500.9 1257.3 499.7C1256.2 497.9 1248.8 499.8 1244.8 503.0C1242.6 504.8 1240.8 506.0 1240.7 505.9C1240.5 505.7 1239.7 503.8 1238.7 501.7C1237.0 497.9 1231.9 494.0 1228.8 494.0C1226.3 494.0 1226.5 495.1 1230.2 500.9C1231.9 503.7 1233.0 506.3 1232.6 506.7C1232.3 507.1 1229.7 506.6 1227.0 505.6C1221.2 503.5 1217.7 504.0 1213.5 507.5C1209.8 510.5 1210.7 511.4 1219.9 513.1C1228.3 514.6 1230.1 515.5 1226.4 516.3C1222.7 517.0 1217.2 520.7 1214.9 524.0C1213.3 526.4 1211.2 534.7 1212.8 532.5C1213.2 531.9 1215.5 530.6 1218.0 529.5C1220.5 528.4 1224.9 526.4 1227.8 524.9C1230.6 523.4 1233.0 522.5 1233.0 522.7C1233.0 523.0 1231.5 525.8 1229.6 528.9C1224.7 537.0 1220.9 544.9 1215.0 559.0C1208.8 573.9 1208.6 574.2 1205.1 573.4C1200.3 572.2 1200.2 572.0 1200.8 555.1C1201.5 533.5 1198.7 512.2 1192.4 491.1C1191.0 486.6 1190.0 482.6 1190.3 482.4C1190.5 482.2 1196.7 486.5 1204.1 492.0L1217.5 502.0L1218.1 499.3C1219.8 490.3 1211.9 477.3 1202.6 473.9C1197.0 471.9 1198.3 471.0 1206.9 471.0C1211.2 471.0 1217.5 470.7 1220.8 470.4L1226.9 469.7L1225.5 467.1C1221.0 458.4 1211.2 455.2 1199.0 458.5C1196.0 459.3 1193.1 460.0 1192.7 460.0C1192.3 460.0 1195.3 455.5 1199.5 450.0C1203.6 444.6 1207.0 439.8 1207.0 439.5C1207.0 438.4 1197.8 439.1 1195.1 440.4C1191.6 442.2 1186.4 448.1 1184.2 452.6C1182.2 456.9 1182.0 456.9 1179.1 451.5C1174.9 443.6 1167.9 439.0 1159.8 439.0C1155.7 439.0 1156.3 441.0 1162.8 448.1C1168.7 454.6 1172.0 458.9 1172.0 460.1C1172.0 460.4 1169.4 460.1 1166.2 459.4C1153.9 456.5 1146.0 458.8 1141.4 466.6C1139.9 469.1 1138.9 471.2 1139.1 471.4C1139.3 471.5 1144.0 471.3 1149.4 471.0C1154.9 470.7 1161.2 470.7 1163.4 471.0C1167.2 471.5 1167.4 471.6 1165.3 472.8C1164.1 473.5 1162.5 474.0 1161.7 474.0C1159.4 474.0 1150.4 482.5 1148.6 486.4C1146.9 489.9 1146.4 501.0 1147.8 501.0C1148.3 501.0 1153.1 497.4 1158.5 493.0C1163.9 488.6 1168.6 485.2 1168.8 485.5C1169.0 485.7 1168.5 489.0 1167.6 492.9C1166.7 496.7 1166.0 501.4 1166.0 503.2C1166.0 507.2 1170.7 517.7 1171.9 516.4C1172.4 515.9 1175.1 508.6 1178.1 500.1L1183.5 484.8L1184.8 488.0C1191.3 503.9 1193.0 547.7 1187.7 563.7C1186.0 569.1 1182.8 569.4 1180.1 564.3C1175.8 555.8 1167.7 552.2 1161.3 556.0C1155.2 559.6 1155.0 559.3 1155.0 546.6L1155.0 535.3L1149.8 534.6C1141.4 533.6 1138.5 533.9 1133.8 536.0C1129.6 537.8 1128.9 537.9 1123.6 536.5C1120.5 535.7 1117.0 535.0 1116.0 535.0C1114.4 535.0 1114.0 534.3 1114.0 531.2C1114.0 525.9 1111.7 523.0 1107.5 523.0C1105.6 523.0 1102.6 522.1 1100.8 521.0C1096.5 518.4 1088.6 518.4 1082.9 521.0C1076.0 524.1 1070.7 523.7 1066.2 519.6C1064.2 517.7 1061.4 516.0 1060.0 515.9C1057.5 515.5 1057.5 515.4 1057.2 504.8C1057.0 496.4 1057.3 493.3 1058.5 490.9C1060.6 487.0 1059.8 483.8 1056.5 482.0C1053.6 480.5 997.7 479.9 990.8 481.3C985.4 482.4 984.7 484.4 987.1 492.0C988.7 497.3 988.9 499.7 988.3 506.9C987.5 515.4 987.4 515.5 984.2 516.9C982.4 517.8 981.0 519.1 981.0 520.1C981.0 521.7 983.3 521.8 1010.8 522.2C1032.9 522.4 1041.0 522.8 1042.5 523.8C1046.0 526.1 969.9 524.9 964.0 522.5C957.0 519.8 953.1 519.7 945.1 521.9C935.2 524.6 933.0 526.2 933.0 530.4L933.0 533.7L954.0 533.2C968.2 532.9 975.0 533.1 975.0 533.8C975.0 534.8 947.5 536.0 911.3 536.4C901.8 536.5 893.8 536.9 893.4 537.2C892.5 538.2 891.0 545.2 891.0 549.2C891.0 553.4 888.4 555.6 884.6 554.6C882.6 554.1 882.2 553.2 881.6 546.8C880.9 538.9 879.9 537.0 876.4 537.0C873.6 537.0 872.5 538.9 871.6 545.3C871.2 548.0 870.2 552.0 869.4 554.3C868.6 556.6 867.5 561.6 866.9 565.4C865.7 574.0 865.2 574.6 858.8 575.2C851.3 576.0 850.0 577.9 850.0 588.9C850.0 598.6 849.2 600.0 841.9 603.4C838.9 604.8 831.7 611.0 833.1 611.0C833.3 611.0 838.9 610.1 845.5 608.9ZM356.0 592.3C350.9 589.7 351.4 585.9 359.5 567.0C369.9 542.7 370.0 542.6 397.6 542.5C426.2 542.5 425.6 541.6 414.5 568.0C406.8 586.4 405.9 587.8 399.4 591.0C394.8 593.3 393.3 593.5 377.0 593.8C361.7 594.1 359.1 593.9 356.0 592.3ZM489.0 592.5C489.0 589.8 493.2 580.6 495.3 578.8C497.0 577.2 499.7 577.0 518.9 577.0C534.4 577.0 540.9 577.3 541.8 578.2C544.2 580.6 543.2 585.8 539.6 589.8L536.2 593.5L512.6 593.8C491.4 594.1 489.0 593.9 489.0 592.5ZM904.6 580.5C903.5 577.5 903.9 571.8 905.2 572.2C906.8 572.8 907.4 578.4 906.2 580.6C905.4 582.1 905.2 582.1 904.6 580.5ZM923.6 579.4C922.7 576.0 923.8 570.8 925.3 571.3C927.1 571.9 927.4 579.5 925.7 580.9C924.5 581.8 924.1 581.6 923.6 579.4ZM914.0 575.6C914.0 570.2 915.1 568.3 916.4 571.6C917.5 574.4 917.0 578.7 915.5 580.0C914.2 581.1 914.0 580.5 914.0 575.6ZM1007.3 563.9C1004.2 562.8 1004.1 562.4 1003.4 548.8C1002.7 534.1 1002.7 534.0 1012.9 534.0C1018.6 534.0 1019.0 534.2 1020.5 537.0C1022.5 540.8 1022.7 562.8 1020.8 563.5C1018.0 564.3 1009.2 564.6 1007.3 563.9ZM1032.4 562.8C1032.0 562.2 1031.6 555.9 1031.4 548.8C1031.1 534.0 1030.8 534.3 1041.3 533.3C1046.7 532.8 1048.4 533.1 1052.8 535.2C1057.9 537.7 1058.0 537.8 1055.3 538.3C1047.2 540.1 1042.9 545.8 1042.5 555.6C1042.3 559.0 1041.9 562.3 1041.6 562.9C1040.7 564.4 1033.3 564.3 1032.4 562.8ZM1134.4 562.6C1133.6 560.4 1134.3 556.7 1135.7 556.3C1137.2 555.8 1139.2 559.4 1138.4 561.4C1137.6 563.5 1135.0 564.2 1134.4 562.6ZM637.2 562.2C635.3 561.6 635.8 558.4 638.9 551.6C643.4 541.7 643.9 541.5 666.0 541.5C686.0 541.5 688.0 542.0 688.0 546.4C688.0 550.0 682.7 559.4 680.0 560.6C677.6 561.7 639.9 563.1 637.2 562.2ZM904.0 556.5C904.0 554.0 904.4 553.0 905.2 553.2C905.9 553.5 906.5 554.9 906.5 556.5C906.5 558.1 905.9 559.5 905.2 559.8C904.4 560.0 904.0 559.0 904.0 556.5ZM914.1 558.6C912.5 556.7 913.1 553.5 915.0 553.5C916.7 553.5 917.6 557.8 916.2 559.2C915.7 559.7 914.8 559.5 914.1 558.6ZM923.7 558.3C922.6 557.3 922.9 554.2 924.1 553.4C925.8 552.4 927.3 554.6 926.5 556.9C925.9 559.0 924.9 559.5 923.7 558.3ZM505.6 555.8C502.8 554.2 507.3 543.9 511.8 541.6C514.7 540.1 550.5 540.5 553.1 542.0C556.3 544.0 552.9 552.3 547.9 554.6C545.0 556.0 507.8 557.0 505.6 555.8ZM953.1 551.3C951.9 549.0 952.8 544.8 954.4 545.3C955.8 545.8 956.4 551.0 955.2 552.2C954.5 552.9 953.8 552.5 953.1 551.3ZM962.7 552.3C961.6 551.3 961.9 544.0 963.0 544.0C964.5 544.0 966.0 548.4 965.3 550.9C964.8 553.0 963.9 553.5 962.7 552.3ZM944.0 548.6C944.0 546.7 944.4 544.8 945.0 544.5C946.2 543.8 947.4 548.4 946.6 550.5C945.6 553.2 944.0 552.1 944.0 548.6ZM904.8 542.3C908.2 542.1 913.6 542.1 916.8 542.3C919.9 542.5 917.1 542.6 910.5 542.6C903.9 542.6 901.3 542.5 904.8 542.3ZM994.2 512.8C992.9 511.5 992.7 497.2 993.9 493.0L994.6 490.5L995.8 492.7C997.2 495.2 997.5 512.6 996.2 513.4C995.7 513.7 994.8 513.4 994.2 512.8ZM1002.6 511.4C1001.6 508.8 1001.9 493.0 1003.1 490.9C1005.1 487.1 1006.0 490.3 1006.0 501.6C1006.0 510.7 1005.7 513.0 1004.6 513.0C1003.8 513.0 1002.9 512.3 1002.6 511.4ZM1048.3 511.4C1047.6 509.5 1048.5 493.6 1049.5 492.1C1051.1 489.3 1052.0 492.9 1052.0 502.6C1052.0 511.3 1051.7 513.0 1050.5 513.0C1049.6 513.0 1048.7 512.3 1048.3 511.4ZM1011.5 510.8C1011.2 510.0 1011.1 504.9 1011.2 499.4C1011.5 490.3 1011.7 489.5 1013.5 489.5C1015.4 489.5 1015.5 490.2 1015.5 500.5C1015.5 510.2 1015.3 511.5 1013.7 511.8C1012.8 512.0 1011.8 511.5 1011.5 510.8ZM1021.7 511.3C1021.3 511.0 1021.0 505.8 1021.0 499.8C1021.0 489.9 1021.2 488.9 1022.8 489.2C1024.2 489.5 1024.6 490.8 1024.8 497.5C1025.2 508.9 1024.1 513.8 1021.7 511.3ZM1030.7 511.3C1030.3 511.0 1030.0 505.8 1030.0 499.8C1030.0 489.9 1030.2 489.0 1031.9 489.0C1033.0 489.0 1034.0 489.9 1034.4 491.2C1035.2 494.2 1035.2 508.4 1034.4 510.4C1033.8 512.0 1031.8 512.5 1030.7 511.3ZM1040.0 509.5C1038.9 506.7 1039.2 492.1 1040.4 490.2C1042.3 487.1 1043.0 489.8 1043.0 500.5C1043.0 512.0 1042.0 514.8 1040.0 509.5ZM672.2 493.4C757.6 484.7 838.1 449.6 909.6 390.0C945.0 360.4 965.6 330.9 976.0 295.0C977.0 291.4 978.3 287.0 978.9 285.2C980.5 279.9 979.4 281.5 973.9 292.2C954.8 330.0 925.3 362.3 885.5 389.0C865.4 402.4 866.0 400.7 889.0 377.3C945.3 320.2 975.3 253.8 975.4 186.0C975.4 95.9 923.9 31.1 836.4 11.5C783.7 -0.3 728.7 6.4 619.5 38.0C544.7 59.6 458.7 89.4 419.6 107.2C413.5 109.9 407.1 112.5 405.5 112.9C400.5 114.2 391.6 118.4 392.9 118.8C393.6 119.0 397.1 118.3 400.8 117.1C409.4 114.4 421.6 111.1 441.5 106.0C450.3 103.8 462.3 100.6 468.2 98.9C486.4 93.7 482.4 96.2 461.9 102.9C370.5 132.5 329.6 147.4 282.0 168.5C259.7 178.3 226.5 194.9 213.0 202.9C207.2 206.3 199.9 210.3 196.7 211.7C193.6 213.2 191.0 214.8 191.0 215.3C191.0 215.8 191.6 216.0 192.3 215.7C243.6 193.7 273.5 182.7 331.0 164.7C355.4 157.0 468.3 123.6 478.5 121.0C480.1 120.6 494.8 116.4 511.0 111.7C629.3 77.4 630.6 77.1 656.0 69.3C667.8 65.7 679.5 62.2 682.0 61.5C684.5 60.8 694.6 57.7 704.5 54.6C742.6 42.5 747.9 41.0 759.5 38.0C809.0 25.6 848.9 32.7 877.1 58.8C881.7 63.1 885.0 67.0 885.0 68.1C885.0 70.8 884.8 70.7 873.1 63.1C858.1 53.4 838.6 46.0 827.6 46.0L823.7 46.0L829.6 50.1C858.2 69.9 872.3 101.4 871.9 144.5C871.8 162.1 871.2 166.7 866.5 185.7C849.6 253.9 813.0 312.8 760.3 356.7C726.3 385.0 693.9 402.9 663.9 409.9C633.3 417.0 596.5 415.0 563.3 404.5C552.7 401.2 551.5 399.5 560.1 400.4C583.6 402.6 614.1 402.2 630.8 399.3C635.4 398.5 634.8 397.5 629.5 397.3C616.8 396.7 595.5 388.7 584.8 380.6C577.3 374.9 577.7 374.9 543.7 376.0C494.5 377.6 466.4 380.1 413.5 388.0C351.7 397.2 275.5 415.8 209.0 438.0C158.3 454.9 155.7 456.5 190.6 449.5C286.3 430.4 394.9 419.7 461.6 422.9C497.1 424.6 514.4 427.6 554.5 438.7C604.0 452.4 617.4 454.6 648.2 453.7C699.8 452.2 747.4 436.6 795.2 405.3C800.5 401.8 805.3 399.0 805.8 399.0C806.3 399.0 808.0 397.8 809.7 396.2C811.3 394.7 813.9 392.6 815.5 391.5C817.1 390.4 821.5 386.9 825.4 383.7C832.4 377.9 833.7 376.9 837.5 374.0C843.2 369.9 830.9 381.5 821.0 389.7C814.7 395.0 808.8 400.0 808.0 400.9C805.3 404.0 780.7 421.1 769.7 427.6C715.6 459.8 663.1 472.7 611.0 466.5C595.9 464.7 585.5 462.5 564.5 456.5C534.5 448.0 513.2 443.5 487.5 440.5C456.2 436.7 391.3 439.9 349.2 447.1C339.5 448.8 341.6 450.2 352.8 449.4C358.1 449.1 373.1 449.3 386.0 449.9C436.1 452.4 473.9 459.2 518.4 473.9C554.2 485.6 576.7 490.6 609.0 493.9C623.4 495.3 655.9 495.1 672.2 493.4ZM1028.5 478.7L1051.5 478.8L1051.5 471.1C1051.5 461.4 1050.8 460.6 1041.7 458.5C1023.1 454.2 991.2 458.6 992.8 465.2C993.0 465.9 993.4 468.1 993.6 470.0C993.9 471.9 994.3 475.0 994.6 476.8L995.1 480.1L1000.3 479.3C1003.2 478.8 1015.9 478.6 1028.5 478.7ZM1043.4 473.6C1042.7 470.7 1043.8 466.7 1045.1 467.5C1046.3 468.3 1046.3 474.7 1045.0 475.5C1044.5 475.8 1043.8 475.0 1043.4 473.6ZM999.0 470.5C999.0 468.6 999.4 467.0 1000.0 467.0C1001.2 467.0 1002.4 471.5 1001.5 472.9C1000.2 475.1 999.0 473.9 999.0 470.5ZM1006.0 470.0C1006.0 467.1 1006.4 466.0 1007.2 466.2C1007.9 466.5 1008.5 468.2 1008.5 470.0C1008.5 471.8 1007.9 473.5 1007.2 473.8C1006.4 474.0 1006.0 472.9 1006.0 470.0ZM1036.0 470.1C1036.0 465.3 1037.6 463.9 1039.0 467.5C1039.7 469.3 1039.7 470.8 1039.0 472.1C1037.3 475.2 1036.0 474.3 1036.0 470.1ZM1013.4 471.6C1012.6 469.5 1013.3 465.5 1014.5 465.5C1015.0 465.5 1015.6 467.2 1015.8 469.2C1016.1 473.0 1014.5 474.5 1013.4 471.6ZM1028.5 471.1C1027.9 469.1 1028.8 466.0 1030.0 466.0C1031.1 466.0 1031.7 469.0 1031.2 471.2C1030.6 473.5 1029.3 473.5 1028.5 471.1ZM1021.0 469.1C1021.0 466.6 1022.0 464.0 1023.0 464.0C1024.3 464.0 1024.8 468.8 1023.7 469.9C1022.0 471.6 1021.0 471.2 1021.0 469.1ZM1009.7 455.4C1020.9 453.3 1030.9 453.9 1046.9 457.6C1049.2 458.1 1049.3 458.0 1048.7 453.0C1047.7 444.3 1043.7 437.3 1035.7 429.7L1028.5 422.9L1027.9 415.2C1027.5 410.3 1026.4 405.5 1024.8 402.0L1022.4 396.6L1019.1 402.3C1016.4 407.0 1015.9 408.8 1016.4 411.5C1017.6 417.8 1015.4 422.7 1007.9 430.6C1004.0 434.7 1000.0 439.9 999.0 442.2C996.0 448.7 996.5 458.8 999.6 457.6C1000.4 457.3 1004.9 456.3 1009.7 455.4ZM73.0 442.3C97.1 432.5 126.0 421.9 146.5 415.3C172.1 407.1 179.7 404.9 201.5 398.7C311.3 367.6 416.4 346.8 536.0 332.6C542.9 331.7 552.3 330.6 556.9 330.0C565.7 329.0 569.4 329.7 571.1 333.0C571.5 333.8 574.2 339.4 577.0 345.4C592.8 378.6 626.9 391.3 668.5 379.7C685.4 375.0 705.6 363.9 721.4 350.6C724.7 347.8 729.3 344.2 731.5 342.6C735.7 339.4 737.2 337.8 736.4 337.1C736.2 336.9 735.0 337.6 733.7 338.7C732.5 339.8 726.6 343.8 720.5 347.5C680.6 372.3 644.6 378.3 617.3 364.7C570.9 341.7 563.9 274.7 600.0 200.5C625.4 148.3 676.7 99.7 721.6 85.2C743.5 78.1 766.2 77.0 780.2 82.2C811.0 93.8 827.7 123.4 826.9 165.4C826.5 190.4 818.7 223.3 808.5 243.3C805.8 248.4 805.4 249.9 806.8 248.5C811.2 244.2 823.4 218.7 828.9 202.2C840.5 168.0 841.7 127.5 831.9 103.0C817.7 67.6 785.7 49.7 743.6 54.0C732.3 55.1 717.9 57.7 708.5 60.2C693.4 64.3 678.0 69.2 661.5 75.2C620.7 90.0 612.4 93.2 570.7 109.6C505.3 135.5 466.6 147.8 377.0 171.4C305.3 190.2 227.3 215.4 189.5 232.1C181.8 235.5 171.9 239.8 167.5 241.7C159.7 245.1 155.3 248.0 157.8 248.0C158.4 248.0 160.4 247.4 162.2 246.6C164.0 245.8 168.9 244.4 173.0 243.5C177.1 242.6 186.8 240.3 194.5 238.5C240.7 227.6 289.7 223.0 327.0 225.9C347.8 227.5 362.9 231.7 363.8 236.2C364.5 239.6 342.0 254.1 313.5 268.5C291.5 279.7 278.0 285.7 218.0 311.1C154.4 338.0 133.2 347.3 108.0 359.7C95.1 366.0 82.5 371.8 80.0 372.7C77.5 373.5 75.1 374.6 74.6 375.0C73.3 376.3 79.6 374.5 89.0 371.0C118.8 359.7 180.1 338.8 210.5 329.3C292.0 304.0 350.7 287.8 394.0 278.5C409.9 275.1 414.8 274.1 423.0 272.6C466.7 264.5 479.3 261.7 498.5 255.9C525.6 247.6 549.3 237.1 569.4 224.5C574.1 221.6 578.0 219.4 578.0 219.7C578.0 220.0 576.5 225.1 574.6 230.9C570.8 242.7 568.6 252.6 567.1 264.4C565.7 276.1 566.5 275.7 534.5 283.0C506.5 289.3 485.2 294.1 474.0 296.5C410.2 310.1 351.2 324.7 309.5 337.2C224.6 362.6 133.0 401.7 68.1 440.2C61.8 443.9 56.3 447.0 55.8 447.0C55.4 447.0 55.0 447.5 55.0 448.1C55.0 449.4 56.6 448.9 73.0 442.3ZM862.5 402.4C863.6 401.6 865.6 400.0 866.8 398.9C868.1 397.8 869.4 397.1 869.8 397.4C870.1 397.7 870.1 398.1 869.9 398.3C865.9 401.5 862.1 404.0 861.4 404.0C860.9 404.0 861.4 403.3 862.5 402.4ZM663.6 363.9C684.1 361.1 711.8 347.5 734.9 329.0C775.4 296.5 808.7 242.2 817.5 194.3C819.8 182.2 820.6 157.3 819.1 146.9C813.5 108.0 788.6 85.0 752.0 85.0C735.3 85.0 721.0 89.3 701.5 100.1C640.1 134.4 602.8 184.2 588.6 251.0C579.0 296.3 584.0 324.7 605.5 346.4C620.6 361.7 639.3 367.3 663.6 363.9ZM666.9 345.6C654.7 340.6 644.7 329.4 646.4 322.7C648.0 316.2 666.2 302.1 681.0 295.9C689.1 292.4 693.1 292.9 700.6 298.1C710.3 304.7 712.8 310.6 711.0 322.8C708.8 338.8 708.5 339.3 702.2 342.4C689.8 348.6 676.9 349.7 666.9 345.6ZM636.9 280.4C633.9 276.8 640.4 248.3 648.5 229.8C655.1 214.6 656.3 213.0 660.4 213.0C664.3 213.0 672.2 217.9 675.4 222.3C677.1 224.7 677.5 226.4 677.3 232.4C676.7 252.0 665.2 268.8 645.8 278.6C637.9 282.6 638.6 282.4 636.9 280.4ZM693.0 279.0C682.2 273.9 678.5 267.4 678.6 253.5C678.9 232.3 691.5 207.1 708.3 194.4C729.8 178.1 747.7 178.4 755.1 195.2C761.0 208.6 755.8 233.1 743.2 251.7C737.7 259.8 723.7 272.8 716.1 276.9C707.8 281.3 699.6 282.0 693.0 279.0ZM715.5 272.2C728.1 266.3 742.7 249.1 748.9 233.0C759.0 206.6 752.6 187.6 733.5 187.6C716.6 187.6 694.8 208.2 686.2 232.2C682.3 243.2 681.9 256.9 685.3 264.3C690.5 275.8 701.6 278.7 715.5 272.2ZM700.3 260.0C695.1 256.9 693.5 253.5 693.6 246.0C693.8 231.2 702.1 215.7 714.7 206.5C720.4 202.3 721.8 201.7 727.5 201.2C735.4 200.6 738.3 202.2 741.2 208.8C745.0 217.3 742.2 230.8 734.2 242.4C723.0 258.7 709.6 265.7 700.3 260.0ZM718.6 255.0C728.4 249.4 737.1 236.2 739.3 223.6C740.6 216.1 739.9 213.1 735.9 208.5C731.8 203.8 727.8 203.2 720.9 206.1C701.1 214.3 688.7 248.8 702.8 256.4C707.2 258.8 712.9 258.3 718.6 255.0ZM429.0 248.2C429.0 246.6 430.8 241.7 433.0 237.3C438.3 226.5 439.8 220.7 437.9 218.4C437.2 217.5 431.9 213.4 426.2 209.4C414.4 201.0 414.1 201.4 432.0 200.4C450.1 199.5 449.4 200.0 457.0 182.9C460.5 175.0 463.5 168.3 463.7 168.1C464.4 167.2 465.0 168.9 467.6 179.5C470.9 193.3 471.8 195.7 473.7 196.5C474.6 196.8 482.0 196.5 490.2 195.9C498.4 195.3 505.3 194.9 505.5 195.1C505.7 195.3 499.9 200.0 492.7 205.5C485.5 211.0 479.2 216.2 478.7 217.1C477.8 218.5 480.9 236.3 483.6 245.2C484.6 248.5 481.3 247.1 470.7 240.0C464.1 235.6 459.3 233.0 457.6 233.0C455.7 233.0 450.9 235.9 442.4 242.0C435.5 246.9 429.7 251.0 429.5 251.0C429.2 251.0 429.0 249.7 429.0 248.2ZM692.5 192.3C687.3 189.5 683.1 185.9 680.9 182.4C677.8 177.2 679.4 174.6 695.0 159.0C711.6 142.4 731.0 128.6 735.5 130.4C739.2 131.8 735.7 155.7 730.0 168.6C726.4 176.6 721.4 181.5 709.8 188.4C699.9 194.3 697.3 194.9 692.5 192.3ZM771.6 169.7C769.3 167.4 767.0 159.7 767.0 154.6C767.0 143.2 773.6 123.6 778.5 120.4C790.0 112.9 814.0 131.2 811.2 145.6C810.3 150.7 792.0 166.6 782.5 170.6C777.6 172.6 774.2 172.3 771.6 169.7ZM487.0 93.9C490.0 92.8 493.2 92.1 494.0 92.3C494.8 92.5 493.0 93.4 489.8 94.3C482.2 96.6 480.2 96.3 487.0 93.9ZM889.6 76.6C886.9 73.0 886.5 72.0 887.8 72.0C888.8 72.0 893.4 78.9 892.8 79.5C892.5 79.8 891.1 78.5 889.6 76.6Z";var qt=i=>document.getElementById(i),Cr=document,zf=Cr.documentElement,Al=i=>i*Math.PI/180,Ot=Math.PI,Qn=matchMedia("(prefers-reduced-motion: reduce)").matches,ji=window.SR.videos,tr=ji.length,Hn=[...Cr.querySelectorAll("[data-k]")].map(i=>({el:i,k:i.dataset.k,tx:i.querySelector(".pin,.box"),p:0,sp:0})),Vt={};Hn.forEach(i=>Vt[i.k]=i);var sn=1,on=1,gn=1,An=!1;function ga(){gn=innerHeight;for(let e of Hn)e.top=e.el.getBoundingClientRect().top+scrollY,e.hh=e.el.offsetHeight,e.hold=Math.max(1,e.hh-gn);let i=Vt.videos&&Vt.videos.el.querySelector(".txt");i&&(Vt.videos.tb={l:i.offsetLeft+i.offsetWidth,t:i.offsetTop})}var kf=.17,Vf=.4,Ll=i=>{let e=Vt.videos;return wt((i-e.top-kf*gn)/Math.max(1,e.hold-Vf*gn))*(tr-1)},Gf=i=>{let e=Vt.videos;return e.top+kf*gn+Math.max(1,e.hold-Vf*gn)*wt(i,0,tr-1)/(tr-1)},Ui=-1,Hf=0,Ff=qt("nav"),i2=qt("kmn"),r2=qt("kmb"),Er=-1,Of=-1,Rl=null,s2=qt("hoja"),va={top:9e9,bottom:9e9};Qn||Cr.querySelectorAll(".txt h2,.hero h1,.fin h2").forEach(i=>{let e=i.textContent.split(" ");i.setAttribute("aria-label",i.textContent),i.innerHTML=e.map((t,n)=>`<span class="wd" aria-hidden="true"><i style="--i:${n}">${t}</i></span>`).join(" ")});function er(){let i=scrollY;for(let o of Hn)o.p=wt((i-o.top)/o.hold);let e=Hn[0];for(let o of Hn)i+(o.k==="pagar"?40:gn*.42)>=o.top&&(e=o);let t=e.el.dataset.nav||"l";{let o=Vt.pagar,c=o.tx.getBoundingClientRect();c.top<74&&c.bottom>64?t="s":e.k==="pagar"&&(t=i>o.top+o.hold-gn*.08?"r":"d")}va=s2.getBoundingClientRect(),va.top<50&&va.bottom>50&&(t="w"),Ff.dataset.t!==t&&(Ff.dataset.t=t);let n=Vt.ruta.p,r=Math.round(wt((n-.04)/.9)*130);r!==Of&&(Of=r,i2.textContent=r,r2.style.transform=`scaleX(${r/130})`,qt("kmk").style.left=r/130*100+"%");for(let o of Hn){let c=i+gn*.62>o.top&&i<o.top+o.hh-gn*.25;o.a!==c&&(o.a=c,o.el.classList.toggle("in",c))}let s=Ll(i);Ui>=0&&(Math.abs(s-Ui)<.2||performance.now()-Hf>1700)&&(Ui=-1);let a=Ui>=0?Ui:Math.round(s);if(a!==Er){Er=a;let o=ji[a];qt("vt").textContent=o.titulo,qt("vv").textContent=o.vistas,qt("vc").textContent=`${a+1} de ${tr}`,qt("va").href="https://www.facebook.com/reel/"+encodeURIComponent(o.id),Rl&&Rl(a)}}var ds=(i,e)=>{i=Math.round(wt(i,0,tr-1)),Ui=i,Hf=performance.now(),scrollTo({top:Gf(i),behavior:e||(Qn?"instant":"smooth")})};qt("vprev").onclick=()=>ds(Er-1);qt("vnext").onclick=()=>ds(Er+1);ga();var ph=qt("gl"),ln;if(!window.SR.lite)try{ln=new Ml({canvas:ph,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{}ln?a2().catch(i=>{console.error(i),Bf()}):Bf();function Bf(){zf.classList.add("no3d");let i=new Image;i.className="fbv",i.alt="",Vt.videos.tx.append(i),Rl=e=>{let t=ji[e].foto;i.onerror=()=>{i.onerror=null,i.src="img/"+t+".jpg"},i.src="img/h-"+t+".webp"},Rl(Math.max(0,Er)),addEventListener("scroll",er,{passive:!0}),addEventListener("resize",()=>{ga(),er()}),er(),window.SRtier=()=>{}}async function a2(){let i=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4&&Math.min(innerWidth,innerHeight)<560;ln.toneMapping=Po,ln.toneMappingExposure=1.05,ln.autoClear=!1,ln.setClearColor(0,0),ln.shadowMap.enabled=!0,ln.shadowMap.type=bo,ln.transmissionResolutionScale=.6;let e=new Ti,t=new bn(26,1,.5,700);e.environment=Cf(ln),e.fog=new Us("#fff",20,80);let n=new es("#fff",2.6);n.castShadow=!0;let r=i?1024:2048;n.shadow.mapSize.set(r,r),n.shadow.bias=-6e-4,n.shadow.normalBias=.035,n.shadow.radius=4,e.add(n,n.target);let s=new es("#ffd9b0",1.2),a=new $s("#fff","#888",.5);e.add(s,s.target,a);let o=Math.min(devicePixelRatio||1,i?1.2:1.75);function c(){sn=ph.clientWidth,on=ph.clientHeight,An=sn<700||sn/on<1,ln.setPixelRatio(o),ln.setSize(sn,on,!1),t.aspect=sn/on,ga()}c();let l=innerWidth,h=innerHeight;addEventListener("resize",()=>{(innerWidth!==l||Math.abs(innerHeight-h)>130)&&(l=innerWidth,h=innerHeight,c())}),new ResizeObserver(ga).observe(Cr.body);let u=qt("lb"),f=await(window.SR.bin||fetch("patin.bin"));if(!f.ok)throw new Error("patin.bin "+f.status);let d=f.body.getReader(),v=[],_=0;for(;;){let{done:g,value:J}=await d.read();if(g)break;v.push(J),_+=J.length,u.style.transform=`scaleX(${Math.min(1,_/window.SR.bytes)*.85})`}let m=new Uint8Array(_),p=0;for(let g of v)m.set(g,p),p+=g.length;let S=Sf(m[0]===31?m:Uint8Array.from(atob(new TextDecoder().decode(m)),g=>g.charCodeAt(0)));await Promise.race([Cr.fonts.load('900 40px "Archivo Black X"'),new Promise(g=>setTimeout(g,1500))]),hh.tex.value=await new Promise(g=>new pr().load("img/piso.webp",J=>{J.wrapS=J.wrapT=Si,J.anisotropy=8,g(J)},void 0,()=>{let J=new cr(new Uint8Array([128,128,128,255]),1,1);J.needsUpdate=!0,g(J)})),u.style.transform="scaleX(.95)";let M=sh(dh,"#17171a"),x=sh(dh,"#ffffff"),A={shell:"#f6f5f2",cuff:"#f6f5f2",liner:"#1a1a1d",tongue:"#d7262e",frame:"#70747d",strap:"#1c1c1f",buckle:"#d7262e",laces:"#f4f4f0",guard:"#1d1d20",wheel:"#ffb81c",hub:"#f4f2ee"},C=i?"lo":"hi",R=(g,J)=>[ah(S,g,{...J}),ah(S,g,{...J,left:!0})],P=R(A,{decal2:M,lod:C});P.forEach(g=>e.add(g.root));let[w,T]=P,W=[{shell:"#1d1e22",cuff:"#1d1e22",liner:"#101012",tongue:"#2b2d33",buckle:"#8fd61f",laces:"#8fd61f",guard:"#0e0e10",wheel:"#8fd61f",hub:"#f4f2ee",strap:"#0f0f11",frame:"#9a9ea6",d:x},{shell:"#f4d40e",cuff:"#f4d40e",liner:"#1a1a1d",tongue:"#1a1a1d",buckle:"#1a1a1d",laces:"#1a1a1d",guard:"#1a1a1d",wheel:"#f2f2ee",hub:"#1a1a1d",strap:"#1a1a1d",frame:"#70747d",d:M},{shell:"#d7262e",cuff:"#d7262e",liner:"#1a1a1d",tongue:"#f6f5f2",buckle:"#f6f5f2",laces:"#f6f5f2",guard:"#1a1a1d",wheel:"#f2f2ee",hub:"#1a1a1d",strap:"#1a1a1d",frame:"#70747d",d:x},{shell:"#1f6fd0",cuff:"#f6f5f2",liner:"#1a1a1d",tongue:"#1f6fd0",buckle:"#1a1a1d",laces:"#f6f5f2",guard:"#1a1a1d",wheel:"#ff7a1a",hub:"#f4f2ee",strap:"#1a1a1d",frame:"#70747d",d:M}].map(g=>R(g,{lod:"lo",plain:!0,decal2:g.d}));W.flat().forEach(g=>{g.root.visible=!1,e.add(g.root)});let O=Lf();e.add(O);let U=g=>new je(g),X=new je,G=(g,J={})=>new En({color:g,roughness:.62,envMapIntensity:.55,...J}),Q=(g,J,he=240)=>{let Se=new $e(new tn(he,he),wl(J));return Se.rotation.x=-Ot/2,Se.receiveShadow=!0,g.add(Se),Se},V={},ne=(g,J)=>{let he=new Dt;return he.visible=!1,e.add(he),V[g]={k:g,g:he,t:0,dist:0,fog:[26,95],hor:U("#888"),top:U("#888"),glow:U("#fff"),gk:0,key:2.6,keyC:U("#fff"),rimC:U("#ffd9b0"),rimI:1.2,fillI:.5,env:.9,sh:9,lz:[7,11,8],shake:0,R:null,L:null,...J}},fe=(g,J,he)=>{g.tr=[Tl(J,he),Tl(J,he)],g.tr.forEach(Se=>g.g.add(Se.m))},Le=(g,J)=>{[g.R,g.L].forEach((he,Se)=>{let ye=g.tr[Se];ye.push(g.t,he.x+g.dist,he.z,g.base||0,he.g?1:0,he.w||.17),ye.draw(g.t,g.dist,J)})},q=(g=1,J)=>J===void 0?(Math.random()-.5)*2*g:g+Math.random()*(J-g),_e=o2(G);{let g=ne("hero",{hor:U("#b0161f"),top:U("#7d0d14"),glow:U("#f2453d"),gk:.5,fog:[22,74],key:3,rimC:U("#ffb3a0"),rimI:1.5,fillI:.45,lz:[6,11,7]});Q(g.g,{color:"#b5141d",vr:1.2,ca:"#f3e2dc",paint:"float cr=length(p-vec2(.3,0.));a+=(li(cr-4.7,.13)+li(cr-5.25,.05))*smoothstep(-3.2,-.8,p.x);a+=li(p.y+7.4,.16)*step(-3.,p.x);a+=li(p.x-13.,.14)*step(-7.4,p.y);"});let J=G("#c21620",{roughness:.5}),he=da(ma,"RUEDAS",6.2,1.1,J);he.position.set(-1.5,0,-11.5),g.g.add(he);let Se=new Rn;Se.moveTo(0,0),Se.lineTo(9,0),Se.lineTo(9,4.6),Se.lineTo(8,4.6),Se.quadraticCurveTo(7.4,.4,0,0);let ye=new $e(new qn(Se,{depth:9,bevelEnabled:!1,curveSegments:24}),J);ye.position.set(11.5,0,-12),ye.castShadow=ye.receiveShadow=!0,g.g.add(ye),fe(g,"#fbe9e2",{alpha:.55}),g.dust=di(150,{type:"puff",color:"#ffc9bf",alpha:.5,k:2.4,g:-.5}),g.bits=di(90,{type:"spark",color:"#ffd27a",alpha:1,k:1.2,g:22,streak:.03}),g.g.add(g.dust.m,g.bits.m);let ie=-1.95,be=1.35,Ge=2.3,ue=21,Qe=-.1,We=ue*(Ge-be)/2.4,we=Oe=>Oe<be?-(be-Oe)*ue-We:-We*Math.pow(1-wt((Oe-be)/(Ge-be)),2.4);g.sim=Oe=>{let Re=g.t,De=we(Re),Ie=ct(be-.34,be+.06,Re),xe=ct(be-.1,be+.26,Re)+(Re>be+.26?.07*Math.sin(wt((Re-be-.26)/.5)*Ot*2)*Math.exp(-(Re-be)*3):0),me=ct(Ge+.35,Ge+1.2,Re),y=Math.sin((Re-Ge)*1.5),L=((Re-Ge)%7.5+7.5)%7.5,B=[1,-1].map(N=>{let $=Pi(Re/.82,N,ue,.82),oe=fa({...$,x:$.x+De},ie),ee=-.5*ct(be-.05,be+.2,Re)*(1-ct(Ge-.28,Ge+.12,Re))+(Re>Ge-.1?.1*Math.sin(wt((Re-Ge+.1)/.55)*Ot)*Math.exp(-(Re-Ge)*1.5):0),te=me*y*.26*N,Ne=N>0&&me>.9&&L>5&&L<6.4?Math.abs(Math.sin((L-5)/1.4*Ot*3)):0,He={x:De*Math.cos(ie)+(N>0?.75:-1.05)+te,z:-De*Math.sin(ie)+(N>0?.95:-1.15),h:0,yaw:Ze(ie,Qe+(N>0?-.05:.06),xe),pitch:Ne*.22,roll:ee*(N>0?1:.86),flex:.1+.26*ct(be,be+.2,Re)*(1-ct(Ge-.2,Ge+.25,Re))+.03*me*Math.sin((Re-Ge)*1.5+1),g:1,u:0},Fe=ua(oe,He,Ie);return Fe.g=Re>Ge?0:Ie<.5?$.g:1,Fe.w=Ze(.17,2.1,ct(be-.05,be+.12,Re)*(1-ct(Ge-.1,Ge,Re))),Fe.d=Re<be?De+$.x:-We+te,Fe});g.R=B[0],g.L=B[1],g.shake=.1*ct(be,be+.15,Re)*(1-ct(be+.3,Ge+.1,Re));let k=Re>be-.02?wt((Ge-.06-Re)/(Ge-be)):0;if(!g.still&&k>0&&Oe>.001)for(let N of B)for(let $=0;$<3;$++){let oe=q(1.5),ee=N.x+Math.cos(N.yaw)*oe,te=N.z-Math.sin(N.yaw)*oe,Ne=Math.cos(ie)*ue*k,He=-Math.sin(ie)*ue*k;g.dust.emit(ee,.12,te+.2,Ne*.35+q(1.5),q(.4,2.6)*k,He*.42+q(1.5),q(.7,1.5),q(.5,1.1)),Math.random()<.6&&g.bits.emit(ee,.08,te+.2,Ne*.5+q(2),q(1,6)*k,He*.55+q(2),q(.3,.7),q(.02,.05))}g.dust.t=g.bits.t=Re,Le(g,4.5)},g.keep=0,g.tStill=4.2,g.cam=(Oe,Re)=>{let De=ct(0,Ge,Re);return{az:Ze(33,16,De)+Oe*26,el:Ze(5,8.5,De),tx:Ze(7.5,.1,ct(.2,1.75,Re)),ty:Ze(2.5,1.95,De),tz:Ze(-11,0,ct(.2,1.75,Re)),fw:Ze(7.5,5.2,De),fh:Ze(6.8,5,De),sx:Ze(.1,1,ct(.9,2.4,Re)),ny:-.03,nz:.95}}}{let g=ne("salida",{hor:U("#ffb52b"),top:U("#ff8d1f"),glow:U("#fff0b8"),gk:.8,fog:[24,92],key:3.1,keyC:U("#ffe2b0"),rimC:U("#fff0c0"),rimI:1.6,lz:[-12,6.5,5],fillI:.55});g.f=Q(g.g,{color:"#ffae22",ca:"#fff6e0",cb:"#e2721a",paint:"a+=li(p.y-3.6,.12)+li(p.y+3.6,.12);a+=li(p.x-1.75,.22)*step(abs(p.y),3.6);float sg=fract(p.x/4.2);a+=li(p.y,.07)*step(3.,p.x)*step(sg,.54);b+=step(p.y,-5.2)*step(-5.6,p.y);"});let J=G("#ff9d1c",{roughness:.5}),he=64,Se=[],ye=(De,Ie)=>{g.g.add(De),Se.push([De,Ie])},ie=da(ma,"6:40",6.6,1.2,J);ie.position.z=-9.5,ye(ie,10);let be=El.palm({trunk:"#f58a17",leaf:"#ee7d12"});for(let De=0;De<9;De++){let Ie=be.clone();Ie.position.z=-15-De*7%4*4.4,Ie.scale.setScalar(1.15+De*5%3*.25),Ie.rotation.y=De*1.9,ye(Ie,De*he/9+4)}let Ge=G("#ef7f16"),ue=G("#fff3cf",{emissive:"#ffe7a8",emissiveIntensity:.6});for(let De=0;De<4;De++){let Ie=new Dt,xe=new $e(new nn(.1,.15,8.4,10),Ge);xe.position.y=4.2;let me=new $e(new fn(.16,.16,2.6),Ge);me.position.set(0,8.35,1.1);let y=new $e(new fn(.34,.14,.9),ue);y.position.set(0,8.25,2.2),Ie.add(xe,me,y),xe.castShadow=me.castShadow=!0,Ie.position.z=-5.9,ye(Ie,De*16+1)}fe(g,"#fffaf0",{alpha:.8}),g.dust=di(90,{type:"puff",color:"#fff0cf",alpha:.42,k:2,g:-.4}),g.g.add(g.dust.m);let Qe=15.5,We=.75,we=ch(Qe,We,We+1.9),Oe=0,Re=0;g.enter=()=>{Oe=0,Re=0},g.sim=De=>{let Ie=g.t;g.dist=we(Ie);let xe=Qe*ct(We,We+1.9,Ie),me=Ze(.62,1.02,ct(We,We+3,Ie));Ie>We&&(Re+=De/me);let y=.4+Re,L=ct(We-.02,We+.35,Ie),B=ct(.1,.55,Ie)*(1-ct(We,We+.3,Ie)),k=[1,-1].map($=>{let oe=Pi(y,$,Math.max(xe,9),me),ee=$>0?{x:-.95,z:.95,h:0,yaw:-.92,pitch:0,roll:-.1-.16*B,flex:.12+.22*B,g:0,u:0}:{x:.55,z:-.5,h:0,yaw:0,pitch:0,roll:0,flex:.14+.26*B,g:0,u:0},te=ua(ee,oe,L);return te.g=L>.6?oe.g:0,te.d=g.dist+te.x,te});g.R=k[0],g.L=k[1];let N=Math.floor(y*2);if(N!==Oe&&Ie>We){Oe=N;let $=Math.abs(k[0].z)>Math.abs(k[1].z)?k[0]:k[1];if(!g.still)for(let oe=0;oe<9;oe++)g.dust.emit($.x-.8+q(.5),.1,$.z+q(.3),-xe*.55+q(1.4),q(.3,1.8),Math.sign($.z)*q(.5,3),q(.5,1),q(.35,.8))}g.dust.t=Ie,g.f.material.userData.off.value=g.dist;for(let[$,oe]of Se){let ee=((oe-g.dist)%he+he)%he;$.position.x=ee>he*.62?ee-he:ee}Le(g,1.5)},g.tStill=4.3,g.cam=(De,Ie)=>{let xe=ct(.4,3.2,Ie);return{az:Ze(-26,-10,xe)+De*34,el:Ze(9,6.5,xe),tx:-.1,ty:2.15,tz:0,fw:Ze(5.8,6.4,xe),fh:5.7,sx:-1,ny:.05,nz:1}}}{let g=ne("caida",{hor:U("#3a3e46"),top:U("#1f2227"),glow:U("#8a93a3"),gk:.5,fog:[20,72],key:3.3,keyC:U("#fff0dc"),rimC:U("#9fc0ff"),rimI:1.7,fillI:.4,lz:[8,10,4]});Q(g.g,{color:"#4b4d52",vr:1.5,rough:.86,bump:.1,k:.11,ca:"#e9e5d8",cb:"#ffc021",paint:"vec2 q=vec2(.4*p.x+.9165*p.y,-.9165*p.x+.4*p.y);b+=li(q.y-5.4,.13)+li(q.y-5.95,.13);a+=li(q.y+6.2,.14);"});let J=-1.16,he=5.6,Se=Ie=>fa({...Ie,x:Ie.x-he},J),ye=uh("img/caida.webp",3.9,5.1,{foot:1.1});ye.position.set(-.3,3.75,-10.5),ye.rotation.set(-.05,-.3,0),g.g.add(ye),g.load=()=>ye.userData.load();let ie=new Ws(.34,3);{let Ie=ie.attributes.position;for(let xe=0;xe<Ie.count;xe++){let me=Ie.getX(xe),y=Ie.getY(xe),L=Ie.getZ(xe),B=1+.22*Math.sin(me*11+1)*Math.sin(L*9+y*7);Ie.setXYZ(xe,me*B*1.2,y*B*.8,L*B)}ie.computeVertexNormals()}let be=new $e(ie,G("#b9b2a4",{roughness:.95}));be.castShadow=be.receiveShadow=!0,g.g.add(be);for(let[Ie,xe]of[[-7.4,-9],[-9.6,-13.5]]){let me=_e.clone();me.position.set(Ie,0,xe),g.g.add(me)}fe(g,"#1c1d20",{alpha:.5}),g.dust=di(140,{type:"puff",color:"#b9b6ae",alpha:.42,k:2.2,g:-.3}),g.sp=di(160,{type:"spark",color:"#ffb33a",alpha:1.4,k:.9,g:24,streak:.028,add:!0}),g.g.add(g.dust.m,g.sp.m);let Ge=16,ue=1.34;g.loop=8.2;let Qe={x:[-1,-40.2,0,-24.2,ue-.02,-3.08,ue,-2.76,1.56,-2.2,1.8,.4,2.08,3.2,2.5,5.5,3.05,6.5,4.35,6.5,4.95,6.7,5.6,6.7],h:[ue,0,1.5,.25,1.75,1.35,1.95,.9,2.08,0,2.2,.16,2.3,0],pitch:[ue-.02,0,1.46,-.62,1.66,-1.45,1.92,-.9,2.08,-.18,2.4,0],roll:[1.5,0,1.8,.7,2.08,1.4,2.28,1.46,4.35,1.46,4.66,.85,4.95,0,5.1,-.08,5.3,0],yaw:[1.5,0,2.08,.25,3.05,1.35,4.35,1.35,4.95,.05,5.4,0],flex:[0,.14,ue,.3,1.6,0,2.1,-.05,4.3,0,4.95,.42,5.45,.1],z:[0,.72,ue,.62,2.08,1.35,3.05,1.5,4.35,1.5,4.95,.95,5.6,.85]},We={x:[-1,-39.4,0,-23.4,ue,-2.1,1.62,1.7,1.95,4.2,2.2,5.9,2.9,8,3.3,8.2,3.95,8.2,4.5,7.5,5.6,7.5],h:[ue,0,1.5,.5,1.66,0,1.82,.32,2.02,0,2.12,.2,2.24,0],pitch:[ue,0,1.5,.22,1.66,-.12,1.85,-.42,2.1,0],roll:[1.62,0,1.86,-.55,2.04,-1.38,2.2,-1.46,3.95,-1.46,4.25,-.8,4.5,.06,4.7,0],yaw:[1.6,0,2.04,-.3,2.9,-1,3.95,-1,4.5,-.05,4.8,0],flex:[0,.14,ue,.26,1.66,.46,1.9,.1,3.95,0,4.5,.46,5.3,.12],z:[0,-.72,ue,-.62,1.66,-.5,2.04,-1.1,2.9,-1.6,3.95,-1.6,4.5,-.85,5.6,-.8]},we=ch(17,5.85,7.2),Oe=0;g.enter=()=>{Oe=0};let Re=Math.cos(J),De=-Math.sin(J);g.sim=Ie=>{let xe=g.t;xe<.02&&(g.tr.forEach($=>$.clear()),Oe=0);let me=we(xe),y=ct(5.55,6,xe);xe>5.55&&(Oe+=Ie/.8);let L=ct(.35,.8,xe),B=($,oe)=>{let ee={g:1};for(let Ne in $)ee[Ne]=Yn($[Ne],xe);if(xe<ue){let Ne=Pi((xe-ue)/.95+.05,oe,Ge,.95,1-L);ee.x+=Ne.x*(1-L);for(let He of["z","flex"])ee[He]=Ze(Ne[He],ee[He],L);for(let He of["h","yaw","pitch","roll"])ee[He]=Ne[He]+(He==="pitch"?ee[He]:0);ee.g=Ne.g}let te=ct(3.25,3.4,xe)*(1-ct(3.85,4,xe));if(ee.yaw+=te*.1*Math.sin(xe*21+oe),ee.h+=te*.06*Math.abs(Math.sin(xe*21+oe*2)),xe>5.55){let Ne=Pi(.12+Oe,oe,15,.8),He=Ne.g;Object.assign(ee,ua(ee,{...Ne,x:7.1+me+Ne.x},y)),ee.g=He}return ee.d=xe<ue?ee.x:oe>0?Ze(ee.x,-2.8+(xe-ue)*16*Math.exp(-(xe-ue)*.55),ct(ue,ue+.1,xe)*(1-y)):ee.x,ee.w=xe>2.05&&xe<3.1?.7:.17,Se(ee)};g.R=B(Qe,1),g.L=B(We,-1),g.shake=.16*Math.exp(-Math.abs(xe-2.1)*7)+.07*Math.exp(-Math.abs(xe-ue)*9);let k=Math.max(0,xe-ue),N=Se({x:-.92+5.2*(1-Math.exp(-k*2.4)),z:.62+1.9*(1-Math.exp(-k*2)),yaw:0});if(be.position.set(N.x,.16+Math.abs(Math.sin(Math.min(k*5.5,Ot*3)))*.8*Math.exp(-k*2.4),N.z),be.rotation.z=-9*(1-Math.exp(-k*2.2)),!g.still&&Ie>.001){if(xe>=ue&&xe<ue+.09){let $=Se({x:-.92,z:.62,yaw:0});for(let oe=0;oe<9;oe++)g.sp.emit($.x,.3,$.z,Re*8+q(5),q(1,8),De*8+q(5),q(.25,.6),q(.02,.05))}for(let[$,oe,ee]of[[g.R,2.06,2.95],[g.L,2.02,2.85]])if(xe>oe&&xe<ee){let te=1-(xe-oe)/(ee-oe);for(let Ne=0;Ne<3;Ne++){let He=q(1.2),Fe=$.x+Math.cos($.yaw)*He,ot=$.z-Math.sin($.yaw)*He;g.sp.emit(Fe,.06,ot,-Re*3*te+q(3.5),q(1,7)*te,-De*3*te+q(3.5),q(.2,.55),q(.018,.045)),Ne<2&&g.dust.emit(Fe,.1,ot,Re*4*te+q(1.4),q(.2,1.5),De*4*te+q(1.4),q(.7,1.4),q(.5,1.1))}}}g.dust.t=g.sp.t=xe,Le(g,5)},g.tStill=3.6,g.cam=(Ie,xe)=>{let me=ct(1.1,2.3,xe),y=ct(5.6,7.4,xe);return{az:Ze(6,20,me)+Ie*16,el:Ze(9,17,me)-y*4,tx:Ze(-1.2,-.1,me),ty:Ze(2.5,1.45,me)+y*.6,tz:Ze(-3.4,.2,me),fw:Ze(7.6,8.3,me),fh:Ze(6.8,6.4,me)+y*.6,sx:1,ny:.05,nz:1.02}}}{let g=ne("salto",{hor:U("#f58f57"),top:U("#135f78"),glow:U("#ffd48a"),gk:.8,fog:[40,190],key:3,keyC:U("#ffd9a6"),rimC:U("#ffcf9a"),rimI:2,fillI:.6,lz:[-9,9,6],sh:13}),J=-1.22,he=7.6,Se=-2.7,ye=1.15,ie=ee=>fa({...ee,x:ee.x-he},J),be={value:new $t(0,0,-9,0)},Ge={value:0},ue=new zn({color:"#05566a",roughness:.16,metalness:0,envMapIntensity:.17});ue.onBeforeCompile=ee=>{ee.uniforms.uS=be,ee.uniforms.uW=Ge,ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xz;`),ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vG;uniform vec4 uS;uniform float uW;vec2 wv(vec2 p){vec2 g=vec2(0.);float a=1.,f=.55;for(int i=0;i<6;i++){float th=float(i)*2.4;vec2 d=vec2(cos(th),sin(th));float ph=dot(d,p)*f+uW*(1.1+.35*float(i));g+=d*cos(ph)*a*f;a*=.62;f*=1.75;}return g;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 wg=wv(vG)*.085/(1.+vViewPosition.z*.018);float rr=length(vG-uS.xy),ag=uS.z;float foam=0.;if(ag>0.){float c=3.6*ag+.6;float e=exp(-pow((rr-c)*.55,2.))*exp(-ag*.75);wg+=normalize(vG-uS.xy+1e-4)*cos((rr-c)*3.4)*e*1.1;foam=smoothstep(1.3+ag*1.5,.2,abs(rr-c*.42))*exp(-ag*1.5)*.9+e*.16;}normal=normalize(normal+(viewMatrix*vec4(wg.x,0.,wg.y,0.)).xyz);`).replace("#include <opaque_fragment>",`float fre=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.5);outgoingLight+=fre*vec3(.85,.36,.15)*.8;outgoingLight=mix(outgoingLight,vec3(.86,.97,1.),clamp(foam,0.,1.));
#include <opaque_fragment>`)};let Qe=new $e(new tn(500,500),ue);Qe.rotation.x=-Ot/2,Qe.position.y=Se,Qe.receiveShadow=!0,g.g.add(Qe);let We=new Dt,we=G("#c98d55",{roughness:.8}),Oe=G("#a66f3f",{roughness:.85}),Re=44,De=new Pn(new fn(.92,.22,6.6),we,Re),Ie=new Lt;for(let ee=0;ee<Re;ee++)Ie.makeRotationY((ee*37%7-3)*.004),Ie.setPosition(-.5-ee,-.12-ee*13%5*.012,(ee*29%7-3)*.05),De.setMatrixAt(ee,Ie),De.setColorAt(ee,U("#ffffff").multiplyScalar(.82+ee*31%9*.035));De.castShadow=De.receiveShadow=!0,We.add(De);for(let ee of[-2.7,2.7]){let te=new $e(new fn(44,.34,.3),Oe);te.position.set(-22,-.42,ee),We.add(te);for(let Ne=0;Ne<7;Ne++){let He=new $e(new nn(.24,.24,6,12),Oe);He.position.set(-.9-Ne*6.4,-1.4,ee*1.17),He.castShadow=!0,We.add(He)}}We.rotation.y=J;{let ee=ie({x:ye,z:0,yaw:0});We.position.set(ee.x,0,ee.z)}g.g.add(We);let xe=uh("img/vuelo.webp",6.2,8.6,{foot:1.5});xe.position.set(-8.2,2.2,-15),xe.rotation.set(0,.34,.03),g.g.add(xe),g.load=()=>xe.userData.load(),fe(g,"#fff3e2",{alpha:.6}),g.dr=di(420,{type:"drop",color:"#d8f6f8",alpha:.95,k:.35,g:17,streak:.022}),g.mist=di(60,{type:"puff",color:"#f2feff",alpha:.42,k:1.6,g:2}),g.g.add(g.dr.m,g.mist.m);let me=13.5,y=1.75,L=1.95,B=1.24,k=y+L,N=ee=>{let te=wt(ee/L),Ne=1.1*L;return(te*te*te-2*te*te+te)*Ne+(-2*te*te*te+3*te*te)*B+(te*te*te-te*te)*Ne};g.loop=6.4;let $=0,oe=0;g.enter=()=>{$=0},g.sim=ee=>{let te=g.t;oe+=ee,te<.02&&($=0,g.tr.forEach(Fe=>Fe.clear()));let Ne=[1,-1].map(Fe=>{let ot;if(te<y){let ht=1-ct(.55,1.15,te),_t=Pi(te/.92+.12,Fe,me,.92,ht),St=ct(y-.62,y-.2,te)*(1-ct(y-.14,y,te));ot={..._t,x:_t.x*ht+(te-y)*me,z:Ze(_t.z,.62*Fe,1-ht),flex:Ze(_t.flex,.12,1-ht)+.34*St,pitch:_t.pitch+.16*ct(y-.16,y,te)},ot.d=ot.x}else{let ht=te-y,_t=N(ht)+Math.max(0,ht-L)*1.1,St=wt(ht/L),zt=10.6*_t-10*_t*_t,lt=Ot*2*ct(.02,.8,St),Be=Math.sin(Ot*wt(St*1.15)),et=Fe*.25*Be;ot={x:9.2*_t+Fe*.62*Math.sin(lt)+et*Math.cos(lt),z:Fe*.62*Math.cos(lt)-et*Math.sin(lt),h:Math.max(zt,-9)+(Fe>0?.22:0)*Be,yaw:lt+Fe*.08*Be,pitch:.16*(1-ct(0,.2,St))+.18*Be-.95*ct(.62,1,St),roll:-Fe*.16*Be,flex:.02+.36*Be-.2*ct(.6,.95,St),g:0,d:_t*me,air:1-wt(St*5)+1}}return ie(ot)});g.R=Ne[0],g.L=Ne[1];let He=ie({x:9.2*B+.9,z:0,yaw:0});if(Ge.value=oe,be.value.set(He.x,He.z,te>k-.05?te-k+.06:-9,0),te>k-.06&&!$&&($=1,!g.still)){for(let Fe=0;Fe<400;Fe++){let ot=q(0,Ot*2),ht=q(.3,1.15),_t=q(2,14.5)*(1-ht*.3),St=q(1.2,5.6);g.dr.emit(He.x+Math.cos(ot)*ht,Se,He.z+Math.sin(ot)*ht,Math.cos(ot)*St,_t,Math.sin(ot)*St,q(.7,1.7),q(.035,.1)*(Fe%12===0?1.8:1),q(0,.22))}for(let Fe=0;Fe<46;Fe++){let ot=q(0,Ot*2);g.mist.emit(He.x+Math.cos(ot)*.7,Se+.3,He.z+Math.sin(ot)*.7,Math.cos(ot)*q(1,5),q(2,9),Math.sin(ot)*q(1,5),q(.6,1.3),q(.7,1.6),q(0,.15))}}g.shake=te>k?.12*Math.exp(-(te-k)*5):0,g.dr.t=g.mist.t=te,Le(g,1.6)},g.tStill=2.7,g.cam=(ee,te)=>{let Ne=Yn([0,-9.5,1.1,-3.6,y,-1.2,k,4.6,7,4.6],te),He=Yn([0,2,y-.2,1.9,y+.9,3.9,k,-.9,k+1,-1.3],te),Fe=ie({x:Ne+2.2,z:0,yaw:0});return{az:Ze(18,34,ee),el:Yn([0,7,y,4.5,y+1,3.5,k,11,7,12],te),tx:Fe.x,ty:He,tz:Fe.z,fw:7.6,fh:Yn([0,7,y,6.8,y+1,7.6,k,8,7,8],te),sx:-1,ny:.05,nz:1.04}}}{let g=ne("familia",{hor:U("#e9e9e6"),top:U("#d6d8da"),glow:U("#ffffff"),gk:.8,fog:[34,108],key:2.9,rimI:1,fillI:.75,env:1,lz:[6,12,-8],sh:16,crew:1});g.f=Q(g.g,{color:"#e6e6e2",vr:.55,ca:"#d7262e",cb:"#16161a",paint:"a+=li(p.y-5.2,.14)+li(p.y+5.2,.14);b+=li(p.y,.035);"});let J=13,he=8,Se=[...Array(J)].map(()=>{let Qe=_e.clone();return Qe.scale.setScalar(.82),g.g.add(Qe),Qe});g.tr=[...Array(10)].map((Qe,We)=>{let we=Tl(We<2?"#ffb81c":["#7cc414","#e9c500","#d7262e","#1f6fd0"][(We>>1)-1],{alpha:.8,n:60});return g.g.add(we.m),we});let ye=11.5,ie=1.32,be=Qe=>ie*Math.cos(Ot*Qe/he),Ge=Qe=>-ie*Ot/he*Math.sin(Ot*Qe/he),ue=Qe=>-ie*(Ot/he)**2*Math.cos(Ot*Qe/he);g.sim=Qe=>{g.dist+=ye*Qe;let We=g.t;g.f.material.userData.off.value=g.dist,Se.forEach((we,Oe)=>{let Re=J*he,De=((Oe*he-g.dist)%Re+Re)%Re;De>14&&(De-=Re),we.position.set(De,0,0)}),g.P=[];for(let we=0;we<5;we++)for(let Oe of[1,-1]){let Re=3.4-we*9.4+(Oe>0?2:-2)-Math.pow(1-wt((We-we*.12)/1.6),3)*26,De=Re+g.dist,Ie={x:Re,z:be(De)+(Oe>0?.1:-.1),h:0,yaw:-Math.atan(Ge(De)),pitch:0,roll:wt(ue(De)*1.9,-.42,.42),flex:.16+.1*Math.abs(Math.sin(Ot*De/he)),g:1,d:De};g.P.push(Ie);let xe=g.tr[we*2+(Oe>0?0:1)];xe.push(We,De,Ie.z,0,1,.17),xe.draw(We,g.dist,.75)}g.R=g.P[0],g.L=g.P[1]},g.tStill=3,g.cam=Qe=>({az:Ze(101,122,Qe),el:Ze(8,14,Qe),tx:Ze(-1.2,-4.5,Qe),ty:1.5,tz:0,fw:Ze(7.6,10.5,Qe),fh:Ze(8.2,9.2,Qe),sx:An?0:Ze(.42,.5,Qe),sy:.02,wide:1,ny:.1,nz:1.06,fov:20})}let ze=El(e,ma,da);{let g=ne("ruta",{fog:[34,190],world:1,sh:11,fillI:.4,env:.75,free:0,fix:0});fe(g,"#ffd46a",{alpha:.85});let J=Se=>Se*176,he=0;g.sim=(Se,ye)=>{let ie=ye.sp,be=1-ct(.78,.86,ie);g.free+=17*be*Se;let Ge=g.dist;g.dist=J(ie)+g.free,Math.abs(g.dist-Ge)>30&&g.tr.forEach(We=>We.clear());let ue=Math.abs(g.dist-Ge)/Math.max(Se,.001);he+=Math.min(1,Math.abs(g.dist-Ge)/16.5),ie>.86&&!g.fix&&(g.fix=g.free),ie<.84&&(g.fix=0),g.pp=ie;let Qe=[1,-1].map(We=>{let we=Pi(he,We,16,1.02,be),Oe=ct(.9,.965,ie),Re=Math.sin(Oe*Ot);return we.roll+=-.3*Re,we.yaw+=Oe*-.3,we.flex+=.2*Re,we.x+=Oe*(We>0?.7:-.7),we.d=g.dist+we.x,we.w=Ze(.17,1.4,Re),we.g=we.g&&ue>1.5?1:0,we});g.R=Qe[0],g.L=Qe[1],Le(g,1.25)},g.tStill=1.1,g.apply=()=>ze.update(g.dist,g.pp,{sign:J(1)+(g.fix||g.free),s1:g.s1,narrow:An}),g.enter=()=>{g.s1=g.dist},g.cam=Se=>({az:Yn([0,-74,.28,-58,.55,-8,.8,24,1,27],Se),el:Yn([0,9,.3,5.5,.6,7,1,7.5],Se),tx:.2,ty:2,tz:0,fw:Yn([0,6,.5,6.6,1,6.4],Se),fh:Yn([0,7.4,.5,7,1,7.4],Se),sx:Yn([0,.15,.5,.3,1,.62],Se),sy:-.03,ny:.11,nz:1})}{let g=ne("final",{fog:[34,190],world:1,sh:11,fillI:.4,env:.7});fe(g,"#ffb13a",{alpha:1,add:!0,n:110}),g.sim=(J,he)=>{let ye=he.sp,ie=ye*ye*26;g.dist+=18*J;let be=[1,-1].map(Ge=>{let ue=Pi(g.dist/18.5,Ge,18,1.03);return ue.d=g.dist+ue.x,ue.x+=ie,ue});g.R=be[0],g.L=be[1],be.forEach((Ge,ue)=>{g.tr[ue].push(g.t,Ge.x+g.dist,Ge.z,0,Ge.g,.19),g.tr[ue].draw(g.t,g.dist,2.1)})},g.tStill=1.2,g.apply=()=>ze.update(g.dist,1.12,{}),g.cam=J=>({az:Ze(-62,-86,ct(0,.6,J)),el:Ze(5.2,5.6,J),tx:1+J*9,ty:2.1,tz:0,fw:5.6,fh:6.4,sx:.75,ny:.02,nz:1})}let ae=[],Z=new Dt,Y={f:0,drg:0,hv:-1,open:-1};{let g=ne("videos",{hor:U("#0f0d10"),top:U("#050506"),glow:U("#7a1a1f"),gk:.42,fog:[30,90],key:2.9,rimC:U("#ff8a5a"),rimI:3,fillI:.4,env:.95,lz:[4,12,9],sh:11}),J=13.2,he=new Dt,Se=new Dt;he.scale.y=-1,he.add(Se),g.g.add(Z,he);let ye=Q(g.g,{color:"#040406",vr:.38,k:.045,bump:.012,rough:.8,env:.22,ca:"#b9b2a8",cb:"#ffb81c",alpha:i?1:.58,paint:"a+=li(p.y-2.1,.045)*step(fract(p.x/3.),.5)*.8;"});ye.renderOrder=-1;let ie=Cr.createElement("canvas");ie.width=1024;let be=Math.ceil(tr/4);ie.height=128*be;{let Be=ie.getContext("2d");Be.fillStyle="#fff",Be.font='900 74px "Archivo Black X",Archivo,sans-serif',Be.textBaseline="middle",ji.forEach((et,nt)=>{let Et=nt%4*256,xt=(nt>>2)*128+64;Be.fillText(et.vistas,Et+4,xt+4,248)})}let Ge=new Cn(ie);Ge.colorSpace=kt,Ge.anisotropy=8;let ue=new cr(new Uint8Array([24,24,28,255]),1,1);ue.needsUpdate=!0;let Qe={value:new Me(-9,-8)},We="varying vec2 vU;varying vec4 vC;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vC=gl_Position;}",we=`varying vec2 vU;varying vec4 vC;uniform sampler2D tA,tH,tL;uniform float kh,a,br,hv,sw,px,al,mir;uniform vec2 fd,cell;uniform float cr;uniform vec3 am;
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
     }`,Oe=new tn(J*9/16,J),Re=U("#ffb81c");ji.forEach((Be,et)=>{let nt={tA:{value:ue},tH:{value:ue},tL:{value:Ge},kh:{value:0},a:{value:0},br:{value:.3},hv:{value:0},sw:{value:0},px:{value:0},al:{value:1},mir:{value:0},fd:Qe,cr:{value:1/be},cell:{value:new Me(et%4,be-1-(et>>2))},am:{value:Re}},Et={vertexShader:We,fragmentShader:we,transparent:!0,depthWrite:!1,toneMapped:!1},xt=new $e(Oe,new en({...Et,uniforms:nt})),Mt=new $e(Oe,new en({...Et,uniforms:{...nt,mir:{value:1}}}));xt.userData={i:et,u:nt,r:Mt,a:0,va:0,pw:0,c:U("#3a2a22")},Z.add(xt),Se.add(Mt),ae.push(xt)});let De=(Be,et,nt)=>new $e(new tn(et,nt),new en({uniforms:{c:{value:U("#000")},k:{value:1},fd:Qe},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Qi,vertexShader:We,fragmentShader:"varying vec2 vU;varying vec4 vC;uniform vec3 c;uniform float k;uniform vec2 fd;void main(){vec2 p=(vU-.5)*2.;float g;"+Be+`gl_FragColor=vec4(c*g*k*smoothstep(fd.x-.1,fd.y+.1,vC.x/vC.w),1.);
#include <colorspace_fragment>
}`})),Ie=De("vec2 q=max(abs(p*vec2(9.2,13.))-vec2(3.4,6.2),0.);g=exp(-length(q)*.62)*(1.-smoothstep(.6,1.,max(abs(p.x),abs(p.y))));",18.4,26),xe=De("g=exp(-dot(p*vec2(1.5,1.9),p*vec2(1.5,1.9))*1.6)*(1.-smoothstep(.7,1.,max(abs(p.x),abs(p.y))));",24,15);xe.rotation.x=-Ot/2,xe.renderOrder=1,g.g.add(Ie,xe);let me=i?[]:R(A,{decal2:M,lod:"lo"});me.forEach(Be=>{Be.root.traverse(et=>{et.castShadow=!1}),he.add(Be.root)});let y=Cr.createElement("canvas");y.width=y.height=4;let L=y.getContext("2d",{willReadFrequently:!0}),B=(Be,et)=>{let nt=new Image;nt.src=Be,nt.decode().catch(()=>(nt.src=Be.replace(/img\/[vh]-(.+)\.webp/,"img/$1.jpg"),nt.decode())).then(()=>{let Et=new xn(nt);Et.colorSpace=kt,Et.anisotropy=8,Et.needsUpdate=!0,et(Et,nt),window.SRdirty&&window.SRdirty()}).catch(()=>{})},k=0;g.load=()=>{k||(k=1,ji.forEach((Be,et)=>B("img/v-"+Be.foto+".webp",(nt,Et)=>{let xt=ae[et].userData;xt.u.tA.value=nt,xt.ok=1;try{L.drawImage(Et,0,0,4,4);let Mt=L.getImageData(0,0,4,4).data,Tt=0,Ht=0,Zt=0,It=0;for(let Rt=0;Rt<64;Rt+=4){let an=Math.max(Mt[Rt],Mt[Rt+1],Mt[Rt+2]),Yt=.05+(an-Math.min(Mt[Rt],Mt[Rt+1],Mt[Rt+2]))/255;Tt+=Mt[Rt]*Yt,Ht+=Mt[Rt+1]*Yt,Zt+=Mt[Rt+2]*Yt,It+=Yt}xt.c.setRGB(Tt/It/255,Ht/It/255,Zt/It/255,kt);let Pt={};xt.c.getHSL(Pt),xt.c.setHSL(Pt.h,Math.min(.8,Pt.s*1.7+.1),.36),xt.c.multiplyScalar(wt(.085/(.2126*xt.c.r+.7152*xt.c.g+.0722*xt.c.b+1e-4),.2,2))}catch{}})))};let N=(Be,et)=>{let nt=ae[Be]?.userData;nt&&(et&&!nt.h?(nt.h=1,B("img/h-"+ji[Be].foto+".webp",Et=>{if(nt.h!==1){Et.dispose();return}nt.h=2,nt.u.tH.value=Et,nt.kh=0})):!et&&nt.h===2&&(nt.u.tH.value.dispose(),nt.u.tH.value=ue,nt.u.kh.value=nt.kh=0,nt.h=0))};fe(g,"#ffb81c",{alpha:.8,add:!0}),g.sp=di(120,{type:"spark",color:"#ffb84a",alpha:1.2,k:1.1,g:20,streak:.028,add:!0}),g.g.add(g.sp.m);let $=0,oe=0,ee=0,te=1,Ne=-1,He=0,Fe=0,ot=0,ht=1,_t=0,St=null,zt=-1,lt=Be=>{let et=Math.round(Be),nt=Be-et;return et+Math.sign(nt)*.5*Math.pow(Math.abs(nt)*2,2.6)};g.enter=()=>{$=lt(Ll(Vt.videos.top+Vt.videos.sp*Vt.videos.hold)),oe=ee=0,ae.forEach(Be=>{Be.userData.pw=0}),g.sp.clear()},g.sim=(Be,et)=>{let nt=Ll(Vt.videos.top+et.sp*Vt.videos.hold),Et=Y.drg?nt:lt(nt),xt=$,Mt=Qn||g.still;$=Mt?Et:$+(Et-$)*(1-Math.exp(-Be*10)),Y.f=$,_t=Ui>=0?Ui:Math.round($);let Tt=wt(($-xt)/Math.max(Be,.001)*7,-22,22);Be>.001&&(oe=Ze(oe,Tt,1-Math.exp(-Be*(Math.abs(Tt)>Math.abs(oe)?9:4.5)))),ae.forEach((yn,Dn)=>{let Kt=yn.userData,pi=Dn===_t?1:0;Mt?(Kt.a=pi,Kt.pw=1,Kt.kh=1):(Kt.va+=((pi-Kt.a)*130-Kt.va*17)*Be,Kt.a+=Kt.va*Be,Kt.pw=ct(.05+Math.abs(Dn-$)*.13,.55+Math.abs(Dn-$)*.13,g.t),Kt.kh=wt((Kt.kh||0)+Be*3)),Kt.hv=Ze(Kt.hv||0,Y.hv===Dn?1:0,Mt?1:1-Math.exp(-Be*12)),pi&&Kt.was!==_t&&(Kt.sw=0),Kt.was=_t,Kt.sw=wt((Kt.sw??1)+Be/.9)});let Ht=Math.abs(oe),Zt=Ht>1.6?1:0;Zt&&(Math.sign(oe)!==te&&ee<.5||Math.sign(oe)!==te)&&(te=Math.sign(oe));let It=ee;ee=Ze(ee,Zt,1-Math.exp(-Be*(Zt?9:4))),ot=Ze(ot,It>ee&&ee>.06?1:0,1-Math.exp(-Be*10)),g.dist+=oe*Be,Fe+=Ht*Be,ee>.05&&(He+=Be*Ze(.7,1.35,wt(Ht/18)));let Pt=-Ot/2+.62*te,Rt=te>0?-.06:-Ot+.06;Ne+=(Ze(Pt,Rt,ct(.12,.75,ee))-Ne)*(1-Math.exp(-Be*8));let an=1-ee,Yt=g.t,ai=Math.sin(Yt*1.45)*.24*an,ps=Yt%6.4>4.6&&Yt%6.4<5.7?Math.abs(Math.sin((Yt%6.4-4.6)/1.1*Ot*3))*an:0,[Ni,xa]=g.pos||[6.4,3.4],Fi=yn=>{let Dn=Pi(He,yn,Math.max(Ht,9),.9),Kt={x:ai*yn+(yn>0?.18:-.18),z:yn*.82,h:0,yaw:-yn*.06,pitch:yn>0?ps*.22:0,roll:-.34*ot*(yn>0?1:.8),flex:.12+.22*ot+.03*Math.sin(Yt*1.45+1),g:0,u:0},pi=fa(ua(Kt,{...Dn,x:Dn.x*.8,z:Dn.z*.86},ee),Ne,Ni,xa);return pi.g=ee>.3?Dn.g:0,pi.d=Fe+ai*yn,pi};if(g.R=Fi(1),g.L=Fi(-1),!g.still&&ot>.3&&Ht>1.5)for(let yn of[g.R,g.L])g.sp.emit(yn.x+q(.9),.06,yn.z+q(.3),-oe*.5+q(2),q(1,5),q(3),q(.2,.5),q(.02,.045));g.sp.t=Yt,Le(g,.9)},g.cam=()=>{let Be=An,et=Vt.videos.tb||{l:sn*.4,t:on*.7},nt=sn/on,Et,xt,Mt,Tt;if(Be){ht=1;let It=J*ht+5.9,Pt=70,Rt=Math.max(Pt+120,et.t-8);Et=Math.max(It*on/(Rt-Pt),J*ht*9/16/.68/nt),xt=sn/2,Mt=(Pt+Rt)/2,Tt=It/2-1.1}else{let It=sn-et.l;ht=nt<1.35?1.18:1;let Pt=Math.min(on*.755,It*.64*16/9),Rt=Pt*9/16;Et=J*ht*on/Pt,xt=et.l+Math.max(30,(It-Rt)*(nt<1.35?.3:.36))+Rt/2,Mt=on*.5+20,Tt=J*ht/2+.45}St={vh:Et,cx0:xt,cy0:Mt,n:Be},g.c=[xt/sn,1-Mt/on];let Ht=Et/.4617,Zt=(1-xt/sn)*Et*nt*(Ht-4)/Ht;return g.pos=Be?[0,1.2]:[Math.min(J*ht*9/32+3.7,Zt-2.1),3],{az:0,el:Be?3:4.2,tx:0,ty:Tt,tz:0,fw:.1,fh:Et*(Be?.5:.84),sx:(xt/sn-.5)/.235,ny:Mt/on-.5+.215,sy:(Mt/on-.5-.02)/.6,nz:1}},g.apply=()=>{let Be=An,et=Be?4.75:.45,nt=J*ht*9/16,Et=nt*(Be?.98:1)+.35,xt=nt*.8;Qe.value.set(...Be?[-9,-8]:[Vt.videos.tb.l/sn*2-1+.02,Vt.videos.tb.l/sn*2-1+.2]),ae.forEach((Rt,an)=>{let Yt=Rt.userData,ai=Yt.u,ps=an-$,Ni=Math.abs(ps),xa=Math.sign(ps),Fi=Yt.a,yn=Ni<5.2||an===_t;if(Rt.visible=Yt.r.visible=yn,N(an,Ni<2.6||an===_t||an===Y.open),!yn)return;let Dn=Ze(.8,1,Fi)*ht*(1+.015*Yt.hv),Kt=wt(Ni),pi=xa*(Et*(Kt*(1.6-.6*Kt))+xt*Math.max(0,Ni-1)),Il=Ze(-2.6-Ni*.9,1.4,Fi),Wf=-xa*.52*Kt*(1-Fi);Rt.position.set(pi,et+J*Dn/2+(1-Yt.pw)*-.6,Il),Rt.rotation.y=Wf,Rt.scale.set(Dn,Dn,1),Rt.renderOrder=20+Il,Yt.r.position.copy(Rt.position),Yt.r.rotation.copy(Rt.rotation),Yt.r.scale.copy(Rt.scale),Yt.r.renderOrder=-40+Il,ai.a.value=wt(Fi),ai.br.value=(Yt.ok?1:.5)*Ze(.46-.05*Math.min(Ni,4)+.22*Yt.hv,1.02,wt(Fi))*Yt.pw,ai.hv.value=Yt.hv,ai.sw.value=Yt.sw,ai.px.value=wt(-ps,-2,2)*.018,ai.kh.value=Yt.h===2?Yt.kh:0,ai.al.value=Y.open===an?0:1});let Mt=ae[_t],Tt=Mt.userData.c,Ht=Mt.userData.pw*(Y.open>=0?.3:1)*wt(Mt.userData.a);X.copy(Tt),Ie.position.copy(Mt.position),Ie.position.z-=.5,Ie.scale.setScalar(ht),Ie.renderOrder=Mt.renderOrder-.2;let Zt=Ie.material.uniforms,It=xe.material.uniforms,Pt=g.still?1:.12;Zt.c.value.lerp(Tt,Pt),It.c.value.lerp(Tt,Pt),Zt.k.value=.5*Ht,It.k.value=.26*Ht*(Be?.3:1),xe.position.set(Mt.position.x,.012,4.2),g.glow.lerp(X.multiplyScalar(.4),Pt),g.rimC.copy(Zt.c.value).lerp(U("#ffd9b0"),.45),me.forEach((Rt,an)=>{bl(Rt,an?g.L:g.R)})},Y.rect=Be=>{dt(g,g.cam()),g.apply(),Z.updateMatrixWorld(!0);let et=ae[Be],nt=1e9,Et=-1e9,xt=1e9,Mt=-1e9;for(let Tt of[-1,1])for(let Ht of[-1,1]){let Zt=new F(Tt*J*9/32,Ht*J/2,0).applyMatrix4(et.matrixWorld).project(t),It=(Zt.x*.5+.5)*sn,Pt=(-Zt.y*.5+.5)*on;nt=Math.min(nt,It),Et=Math.max(Et,It),xt=Math.min(xt,Pt),Mt=Math.max(Mt,Pt)}return{x:nt,y:xt,w:Et-nt,h:Mt-xt}},Y.step=()=>(J*ht*9/16+.35)/St.vh*on,g.tStill=1.6}let Ue=Tf(S,"#d7262e"),Je=l2(),ke=window.SR.amt||25;window.SRtier=g=>{ke=g};{let g=ne("donar",{hor:U("#ededeb"),top:U("#dcdedf"),glow:U("#fff"),gk:.9,fog:[30,90],key:2.7,fillI:.7,rimI:1,env:1.05,sh:8,ex:0});Q(g.g,{color:"#e9e9e6",vr:.45,ca:"#c9cacb",paint:"a+=li(p.y+6.,.05);"}),g.g.add(Ue,Je);let J=new ur(new Jt().setFromPoints([[-.55,-2,0],[-.55,8.6,0],...[0,1,2,3].flatMap(ye=>{let ie=-1.245+.83*ye+(ye-1.5)*.26;return[[ie,-1.02,-1.2],[ie,-1.02,1.6]]})].map(ye=>new F(...ye))),new Zs({color:"#9a9ca2",dashSize:.13,gapSize:.1,transparent:!0,opacity:0}));J.computeLineDistances(),J.position.y=2,g.g.add(J);let he={10:0,25:0,40:0,60:0},Se=0;g.sim=ye=>{let ie=Vt.pagar.sp>.02?1-ct(.02,.5,Vt.pagar.sp):Vt.donar.sp>.02||Vt.pagar.sp>0?1:0;g.ex=Ze(g.ex,ie,1-Math.exp(-ye*2.6));let be=ct(.5,.95,g.ex);for(let Ge in he)he[Ge]=Ze(he[Ge],(+Ge===ke?1:0)*be,1-Math.exp(-ye*7));g.R={x:0,z:0,h:0,yaw:0,pitch:0,roll:0,flex:0,d:0,g:0},g.L=null,Se+=ye*(1.2+5*he[40]+3*he[10])},g.apply=ye=>{let ie=g.ex,be=w.P,Ge=An,ue=(De,Ie)=>{let xe=wt((ie-De)/(Ie-De));return xe>=1?1:1-Math.pow(1-xe,3)*Math.cos(xe*2.2)};w.aoK.value=1-.45*ie,be.liner.position.y=2.15*ue(.28,.9),be.tongue.position.set(.75*ue(.3,.95),1.95*ue(.3,.95),0),be.cuff.position.y=.95*ue(.18,.8),be.strap.position.set(1.15*ue(.1,.7),.95*ue(.12,.75),0),be.buckle.position.set(ue(.05,.65),.7*ue(.05,.65),ue(.05,.65)),be.laces.position.set(.35*ue(.08,.6),.55*ue(.08,.6),0),be.frame.position.y=-.62*ue(0,.6),be.wheels.forEach((De,Ie)=>{let xe=.04*Ie,me=ue(.3+xe,.86+xe);De.g.position.set(-1.245+.83*Ie+(Ie-1.5)*.26*ue(.1+xe,.7+xe),.4-1.42*ue(xe,.6+xe),0),De.b1.position.z=.055+(.42+.28*he[10])*me,De.b2.position.z=-.055-.42*me,De.a.position.z=.92*me,De.n.position.z=-.62*me,De.spin.rotation.z=-Se*ie,De.b1.scale.setScalar(1+.5*he[10])}),w.root.position.y+=2*ue(0,.7),J.material.opacity=.75*ct(.6,1,ie);let Qe=Al(ye.az),We=Math.cos(Qe),we=-Math.sin(Qe),Oe=Ge?1.85:2.55,Re=(De,Ie,xe,me,y)=>{let L=ct(.35,1,ie);De.visible=L>.01,De.visible&&(De.position.set(We*Ie,xe,we*Ie),De.scale.setScalar(y*L*(1+.2*me)))};Re(Ue,-Oe*.95,6.9,he[60],Ge?.72:.86),Ue.rotation.y=Qe-.75+he[60]*.5+Math.sin(g.t*.8)*.15,Re(Je,Oe,.95,he[25],Ge?1.1:1.25),Je.rotation.set(0,g.t*.25,-.12),w.M.bear.userData.hot.value=he[10]*1.3,w.M.tire.userData.hot.value=he[40]*.5,Ue.userData.M[0].userData.hot.value=he[60]*.35,g.lab=1},g.undo=()=>{let ye=w.P;w.aoK.value=1;for(let ie of["liner","tongue","cuff","strap","buckle","laces","frame"])ye[ie].position.set(0,0,0);ye.wheels.forEach((ie,be)=>{ie.g.position.set(-1.245+.83*be,.4,0),ie.b1.position.z=.055,ie.b2.position.z=-.055,ie.a.position.z=ie.n.position.z=0,ie.b1.scale.setScalar(1)}),w.M.bear.userData.hot.value=w.M.tire.userData.hot.value=0},g.tStill=3,g.cam=()=>{let ye=ct(0,.9,g.ex);return{az:22+(Vt.donar.sp+Vt.pagar.sp*.8)*16,el:Ze(7,10,ye),tx:0,ty:Ze(1.95,4.15,ye),tz:0,fw:Ze(5.2,An?6.3:7.7,ye),fh:Ze(5.2,8.7,ye),sx:-1,ny:0,nz:1,away:0}}}{let g=ne("equipo",{hor:U("#b0161f"),top:U("#7d0d14"),glow:U("#f2453d"),gk:.5,fog:[24,78],key:3,rimC:U("#ffb3a0"),rimI:1.4,crew:1,sh:12,lz:[6,12,8]});Q(g.g,{color:"#b5141d",vr:1.2,ca:"#f3e2dc",paint:"a+=li(p.y-3.1,.14);a+=li(p.y+9.,.14);"});let J=G("#c21620",{roughness:.5}),he=da(ma,"SOBRE",5.2,1,J);he.position.set(1,0,-17),g.g.add(he);let Se=[[0,0],[3.3,-2.5],[6.6,-5],[.5,-5.6],[3.9,-8.2]];g.sim=()=>{let ye=g.t;g.P=[],Se.forEach(([ie,be],Ge)=>{let ue=wt((ye-Ge*.14)/1.25),Qe=-Math.pow(1-ue,2.2)*24,We=ct(1.6,2.4,ye);for(let we of[1,-1]){let Oe=ye*1.7-Ge*.55,Re=Math.sin(Oe)*.2*we*We,De=((ye*.9-Ge*.16)%4+4)%4,Ie=we>0&&ye>2.4&&De<.5?Math.sin(De/.5*Ot):0;g.P.push({x:ie-we*.85,z:be+Qe+Re,h:0,yaw:-Ot/2-we*.07,pitch:Ie*.24,roll:0,flex:.1+.04*Math.sin(Oe+1)+.24*Math.sin(wt((ye-Ge*.14-.6)/1)*Ot),g:0,d:Qe+Re})}}),g.R=g.P[0],g.L=g.P[1]},g.tStill=3,g.cam=ye=>({az:Ze(20,-4,ye),el:Ze(8,12,ye),tx:Ze(.5,1.5,ye),ty:1.9,tz:-1.5,fw:Ze(7,8.8,ye),fh:Ze(5.8,6.6,ye),sx:1,ny:.02,nz:1})}let pt=null;{let g=ne("marca",{hor:U("#070c05"),top:U("#030403"),glow:U("#3f9a14"),gk:.2,fog:[7,30],key:2.7,keyC:U("#f4ffe9"),rimC:U("#8dff4a"),rimI:3.4,fillI:.12,env:1,lz:[3,5,5],sh:3.2,near:.2,dref:5});Q(g.g,{color:"#040504",rough:1,vr:.6,env:.05,bump:.006,k:.2,alpha:.86},80);let J=new ti({color:"#a6ff1f",toneMapped:!1,fog:!1});for(let[We,we]of[[1.5,2.3],[.2,3.75]]){let Oe=new $e(new tn(We,24),J);Oe.position.set(we,3,-9.5),Oe.rotation.z=-.46,g.g.add(Oe)}g.mir=new Dt,g.mir.scale.y=-1,g.holder=new Dt,g.g.add(g.holder,g.mir);let he=If(13),Se=new Lt,ye=new Tn,ie=new hn;[[-.46,0,.1,.3],[-.36,0,.42,.25],[-.66,0,-.22,.31],[-.52,.27,-.04,.24],[.44,0,.2,.29],[.62,0,-.12,.32],[.4,0,.5,.22],[.56,.27,.06,.25],[.78,0,.26,.22],[-.84,0,.14,.23],[.06,0,.6,.2],[-.2,0,.66,.17],[.26,0,.72,.16]].forEach(([We,we,Oe,Re],De)=>{ie.set(0,De*1.3,0),Se.compose(new F(We,we+Re*.5,Oe),ye.setFromEuler(ie),new F(Re,Re,Re)),he.setMatrixAt(De,Se)}),g.g.add(he),g.dr=di(140,{type:"drop",color:"#bdf5a0",alpha:.9,k:.5,g:9}),g.g.add(g.dr.m);let be=0,Ge=3.4,ue=0,Qe=0;g.enter=()=>{be=0,g.dr.clear()},g.sim=We=>{let we=g.t,Oe=.62;if(Ge=we<Oe?3.4*(1-(we/Oe)**2):we<1.12?.3*Math.sin((we-Oe)/.5*Ot):we<1.36?.07*Math.sin((we-1.12)/.24*Ot):0,ue=(we<1.36?(1-ct(0,1.36,we))*-9.4:0)+Math.sin(Math.max(0,we-1.6)*.6)*.17*ct(1.6,3.2,we),Qe=we>Oe?Math.exp(-(we-Oe)*3.2)*Math.sin((we-Oe)*17)*.16:-.25,we>=Oe&&!be&&(be=1,!g.still))for(let xe=0;xe<120;xe++){let me=q(0,Ot*2),y=q(.6,3);g.dr.emit(Math.cos(me)*.28,.03,Math.sin(me)*.28,Math.cos(me)*y,q(.6,3.6),Math.sin(me)*y,q(.4,.95),q(.008,.034))}g.dr.t=we,g.shake=we>Oe?.02*Math.exp(-(we-Oe)*9):0;let Re=-11*Math.pow(1-wt((we-.5)/1.5),2.2),De=Math.sin(we*1.5)*.1*ct(2.2,3,we),Ie=xe=>({x:Re+(An?-.35:.55)+(xe>0?.6:-.6)+De*xe,z:-5.8+(xe>0?.85:-.95),h:0,yaw:-.22,pitch:0,roll:0,flex:.12+.2*Math.sin(wt((we-1.3)/.9)*Ot),d:Re+De*xe,g:0});g.R=Ie(1),g.L=Ie(-1)},g.apply=()=>{if(pt)for(let We of[pt,g.m2])We.position.set(0,Ge,0),We.rotation.set(0,ue,Qe*.6)},g.tStill=3,g.cam=We=>({az:Ze(-12,14,We),el:Ze(5,9,We),tx:.02,ty:.7,tz:0,fw:Ze(2.1,1.75,We),fh:Ze(1.95,1.72,We),sx:1,ny:0,nz:1.02})}let ut=new F,D=0,de=0,le=0,se=0,re=0,Pe=0,ge=null,Ae=qt("tag"),mt={10:"Rodamientos nuevos",25:"Comida y agua de un viaje",40:"Un juego de ruedas",60:"Casco y protecciones"};function dt(g,J,he=0){let Se=An,ye=J.fov||26,ie=2*Math.tan(Al(ye/2)),be=Se?.94:J.wide?.9:.5,Ge=Se?.5:.84,ue=Math.max(J.fh/(ie*Ge),J.fw/(ie*t.aspect*be))/(Se&&J.nz||1)*(he>0?1-.3*he:1-.42*he),Qe=Se?0:(J.sx||0)*.235,We=(Se?-.215+(J.ny||0):(J.sy||0)*.6+.02)-(J.away||0)*1.05;t.fov=ye,t.near=g.near||.5,t.setViewOffset(sn,on,-Qe*sn,-We*on,sn,on);let we=Al(J.az)+le*.16+(g.k==="hero"?re:0)+he*.42*(g.k==="marca"?.5:1),Oe=Al(J.el)+se*.07+(he<0?-he*.1:-he*.03),Re=Qn?0:g.shake||0;return ut.set(J.tx,J.ty,J.tz),t.position.set(ut.x+ue*Math.sin(we)*Math.cos(Oe),Math.max(.25,ut.y+ue*Math.sin(Oe)),ut.z+ue*Math.cos(we)*Math.cos(Oe)),Re&&(ut.x+=q(Re),ut.y+=q(Re)),t.lookAt(ut),t.updateMatrixWorld(),g.fx=Math.max(0,ue-(g.dref||14)),we}let E=()=>{for(let g in V)V[g].g.visible=!1;ze.g.visible=!1,W.flat().forEach(g=>g.root.visible=!1)};function b(g,J,he=0,Se=null){let ye=g.cam(J.sp,g.t),ie=dt(g,ye,he);if(E(),g.g.visible=!0,g.world){ze.g.visible=!0;let we=ze.look(g.k==="final"?1.12:g.pp||0);g.hor=we.hor,g.top=we.top,g.glow=we.glow,g.gk=we.gk,g.keyC=g.rimC=we.sun,g.key=we.ki,g.lz=we.dir}let be=O.userData.u;be.h.value.copy(g.hor),be.t.value.copy(g.top),be.g.value.copy(g.glow),be.k.value=g.gk,be.sun.value=be.cl.value=g.world?1:0,O.position.copy(t.position),g.world?be.d.value.set(...g.lz):be.d.value.set(Math.sin(ie+Ot),.1,Math.cos(ie+Ot)),e.fog.color.copy(g.hor),e.fog.near=g.fog[0]+g.fx,e.fog.far=g.fog[1]+g.fx,e.environmentIntensity=g.env;let Ge=ye.tx,ue=ye.tz,Qe=Math.hypot(...g.lz),We=n.shadow.camera;if(n.intensity=g.key,n.color.copy(g.keyC),n.target.position.set(Ge,0,ue),n.position.set(Ge+g.lz[0]/Qe*30,Math.max(g.lz[1]/Qe*30,7),ue+g.lz[2]/Qe*30),We.right!==g.sh&&(Object.assign(We,{left:-g.sh,right:g.sh,top:g.sh,bottom:-g.sh,near:4,far:70}),We.updateProjectionMatrix()),s.intensity=g.rimI,s.color.copy(g.rimC),s.target.position.set(Ge,1.5,ue),s.position.set(Ge+9*Math.sin(ie+2.75),5.5,ue+9*Math.cos(ie+2.75)),a.intensity=g.fillI,a.color.copy(g.top).lerp(X.set("#fff"),.5),a.groundColor.copy(g.hor),g.crew?g.P.forEach((we,Oe)=>{let Re=Oe<2?P[Oe]:W[(Oe>>1)-1][Oe&1];Re.root.visible=!0,bl(Re,we)}):[[w,g.R],[T,g.L]].forEach(([we,Oe])=>{we.root.visible=!!Oe,Oe&&(bl(we,Oe,g.base||0),Oe.air&&(we.root.position.y=Oe.h-lh(Oe)*(Oe.air-1)))}),g.apply&&g.apply(ye),ln.setRenderTarget(Se),ln.clear(),ln.render(e,t),ln.setRenderTarget(null),g.lab){g.lab=0;let we=g.ex>.8&&!he&&Vt.pagar.el.getBoundingClientRect().top>gn*(An?.97:.35);if(Ae.classList.toggle("on",we),we){let Oe=w.P.wheels[3];ke===10?Oe.b1.getWorldPosition(ut):ke===40?Oe.t.getWorldPosition(ut):ke===60?Ue.getWorldPosition(ut):ke===25?(Je.getWorldPosition(ut),ut.y+=2.35):ut.set(0,3,0),ut.project(t);let Re=(ut.x*.5+.5)*sn,De=(-ut.y*.5+.5)*on;Ae.style.transform=`translate(${Re.toFixed(1)}px,${De.toFixed(1)}px)`,Ae.classList.toggle("up",ke===25||An&&ke!==60),Ae.classList.toggle("fl",Re>sn*(An?.5:.26));let Ie=mt[ke]?`$${ke} \xB7 ${mt[ke]}`:`$${ke}`;Ae.dataset.t!==Ie&&(Ae.dataset.t=Ie,Ae.lastElementChild.textContent=Ie)}}g.undo&&g.undo()}let H=g=>g==="pagar"?"donar":g,K=Nf(ln,i?0:4),pe={"hero>salida":[1,"#ffd27a","#ffb52b"],"salida>caida":[2,"#ffc77a","#8e8f94"],"caida>salto":[3,"#ffd9a0","#ff9a5a"],"salto>familia":[4,"#0c7c8c","#ffffff"],"familia>ruta":[5,"#ffb81c","#ffffff"],"ruta>videos":[6,"#ffb81c","#d7262e"],"videos>donar":[7,"#ffffff","#fff1d0"],"pagar>equipo":[8,"#b9121c","#b5141d"],"equipo>marca":[9,"#8dff4a","#b4ff1f"],"marca>final":[10,"#b4ff1f","#ffb13a"]},j=scrollY,rt=0,ve=null,it=new Set,st=.2,Ce=.14;function Ye(g){for(let J=0;J<Hn.length;J++){let he=Hn[J],Se=Hn[J+1];if(!Se)return{a:he};let ye=he.top+he.hold;if(H(he.k)===H(Se.k)){if(g<Se.top)return{a:g<ye?he:Se};continue}let ie=Se.top-he.top-he.hh>gn*.4?Se.top-gn*1.02:Math.max(he.top+1,ye-st*gn),be=Se.top+Ce*gn;if(g<ie)return{a:he};if(g<be)return{a:he,b:Se,t:(g-ie)/(be-ie)}}}let ft=(g,J)=>{(!g.tx||An&&g.k==="pagar")&&(J=1),J=Math.round(J*100)/100,g.o!==J&&(g.o=J,g.tx.style.opacity=J,g.tx.style.visibility=J<.01?"hidden":"")};function at(g,J=!0){rt+=g,le=Ze(le,D,1-Math.exp(-g*4)),se=Ze(se,de,1-Math.exp(-g*4));for(let me of Hn)me.sp=wt((j-me.top)/me.hold);let he=Ye(j),Se=he.a,ye=he.b||null,ie=he.t||0,be=ye?pe[Se.k+">"+ye.k]:null,Ge=V[H(Se.k)],ue=ye?V[H(ye.k)]:null,Qe=Se;if(ve){ve.t+=g/.95;let me=ie>.5?ye:Se,y=V[H(me.k)];ve.t>=1||y===ve.s?ve=null:(ye=me,ue=y,Ge=ve.s,Qe=ve.sec,ie=ve.t,be=[1,"#fff3dc","#ffffff"])}for(let me of Hn){let y=1;ve?y=me===ye?wt((ie-.5)/.4):0:ye&&(y=me===Se?1-wt(ie/.26):me===ye?wt((ie-.64)/.28):1),me.k==="donar"&&(y=Math.min(y,1-wt((scrollY-me.top-me.hold)/gn/.1))),ft(me,y)}for(let me of Hn)if(me.top-j<gn*2.6&&j-me.top-me.hh<gn*1.5){let y=V[H(me.k)];y.load&&y.load()}let We=new Set([Ge,ue].filter(Boolean));for(let me of it)We.has(me)||(me.run=!1);it=We;for(let[me,y,L]of[[Ge,Qe,!0],[ue,ye,ie>.2]])if(me)if(!me.run&&me.run!==0&&(me.run=0,me.t=0,(me.tr||[]).forEach(B=>B.clear()),me.enter&&me.enter()),Qn)if(me.done)me.sim(1e-5,y);else{me.done=me.still=1;for(let B=0;B<me.tStill*60;B++)me.t+=1/60,me.sim(1/60,y)}else(L||me.run>0)&&(me.k!=="marca"||pt)?(me.run=1,me.t+=g,me.loop&&me.t>me.loop&&(me.t=1e-4),me.sim(g,y)):me.sim(1e-5,y);if(We.has(V.donar)||Ae.classList.remove("on"),!J)return;if(!ue){b(Ge,Qe);return}let we=ln.domElement.width,Oe=ln.domElement.height,Re=i?.8:1;K.size(Math.round(we*Re),Math.round(Oe*Re));let De=Qn?0:1;ie<.995&&b(Ge,Qe,De*ie*ie,K.a),ie>.005&&b(ue,ye,-De*(1-ie)*(1-ie),K.b),Ae.classList.remove("on");let Ie=K.u;Ie.t.value=wt(ie,1e-4,.9999),Ie.ty.value=Qn?0:be[0],Ie.as.value=sn/on,Ie.T.value=rt%600,Ie.ca.value.set(be[1]),Ie.cb.value.set(be[2]);let xe=be[0];Ie.c.value.set(...xe===3?An?[.5,.8]:[.27,.72]:xe===6||xe===7?V.videos.c||[.6,.5]:[.5,.5]),Ie.ca.value.convertLinearToSRGB(),Ie.cb.value.convertLinearToSRGB(),K.draw()}let Xe=null,vt=()=>Xe=Xe||(async()=>{let g=await Rf(i?0:1),J=V.marca;J.holder.add(g),J.m2=g.clone(),J.mir.add(J.m2),pt=g,J.t=0,J.enter()})();V.marca.load=vt,Qn||addEventListener("pointermove",g=>{g.pointerType==="mouse"&&(D=g.clientX/innerWidth-.5,de=g.clientY/innerHeight-.5)},{passive:!0});let z=qt("grab");z.addEventListener("pointerdown",g=>{ge=g.clientX,Pe=0,z.setPointerCapture(g.pointerId),z.classList.add("on")}),z.addEventListener("pointermove",g=>{if(ge===null)return;let J=-(g.clientX-ge)/Math.min(innerWidth,900)*5;ge=g.clientX,re+=J,Pe=J*60});let Ee=()=>{ge=null,z.classList.remove("on")};z.addEventListener("pointerup",Ee),z.addEventListener("pointercancel",Ee),z.addEventListener("keydown",g=>{(g.key==="ArrowLeft"||g.key==="ArrowRight")&&(Pe=g.key==="ArrowLeft"?4:-4,g.preventDefault())});{let g=Vt.videos.el,J=new Ks,he=V.videos,Se=(L,B)=>{dt(he,he.cam()),Z.updateMatrixWorld(!0),J.setFromCamera(new Me(L/sn*2-1,-(B/on)*2+1),t);let k=J.intersectObjects(ae.filter(N=>N.visible)).sort((N,$)=>$.object.renderOrder-N.object.renderOrder)[0];return k&&(An||L>Vt.videos.tb.l)?k.object.userData.i:-1},ye=L=>L.target.closest("a,button,dialog"),ie=null,be=0;g.addEventListener("pointerdown",L=>{be=0,!(ye(L)||L.button)&&(Ui=-1,ie={x:L.clientX,y:L.clientY,r:Ll(scrollY),id:L.pointerId,on:0,lx:L.clientX,lt:L.timeStamp,v:0})}),g.addEventListener("pointermove",L=>{if(!ie){if(L.pointerType==="mouse"){let N=ye(L)?-1:Se(L.clientX,L.clientY);N!==Y.hv&&(Y.hv=N,g.style.cursor=N>=0?"pointer":"")}return}let B=L.clientX-ie.x;if(!ie.on){if(Math.abs(B)<7||Math.abs(B)<Math.abs(L.clientY-ie.y))return;ie.on=1,Y.drg=1,Y.hv=-1,g.classList.add("drag");try{g.setPointerCapture(ie.id)}catch{}}let k=Math.max(1,L.timeStamp-ie.lt);ie.v=Ze(ie.v,(L.clientX-ie.lx)/k,.5),ie.lx=L.clientX,ie.lt=L.timeStamp,scrollTo({top:Gf(ie.r-B/Y.step()),behavior:"instant"})});let Ge=L=>{if(ie){if(ie.on){be=1,Y.drg=0,g.classList.remove("drag");let B=ie.r-(ie.lx-ie.x)/Y.step(),k=Math.round(B),N=Math.abs(ie.v)>.35&&L.timeStamp-ie.lt<90?Math.round(B-ie.v*260/Y.step()):k;ds(N===Math.round(ie.r)&&Math.abs(ie.v)>.35?N-Math.sign(ie.v):N)}ie=null}};g.addEventListener("pointerup",Ge),g.addEventListener("pointercancel",Ge),g.addEventListener("pointerleave",()=>{Y.hv=-1}),g.addEventListener("click",L=>{if(be||ye(L)){be=0;return}let B=Se(L.clientX,L.clientY);B<0||(B===Er?Ie(B):ds(B))}),addEventListener("keydown",L=>{if((L.key==="ArrowLeft"||L.key==="ArrowRight")&&!qt("vd").open){let B=L.key==="ArrowRight"?1:-1;if(ue.open)me(B);else if(Vt.videos.a&&Math.abs(scrollY-wt(scrollY,Vt.videos.top,Vt.videos.top+Vt.videos.hold))<9)ds(Er+B);else return;L.preventDefault()}});let ue=qt("vw"),Qe=qt("vwf"),We=qt("vwi"),we=0,Oe=null,Re=L=>{we=L;let B=ji[L];We.style.backgroundImage=`url(img/v-${B.foto}.webp)`,We.onerror=()=>{We.onerror=null,We.src=`img/${B.foto}.jpg`},We.src=`img/h-${B.foto}.webp`,We.alt=B.titulo,qt("vwn").textContent=B.vistas,qt("vwt").textContent=B.titulo;let k="https://www.facebook.com/reel/"+encodeURIComponent(B.id);qt("vwa").href=qt("vwp").href=k,qt("vwl").disabled=L===0,qt("vwr").disabled=L===tr-1;let N=ae[L].userData.c;ue.style.setProperty("--c","#"+N.getHexString()),Y.open=L},De=(L,B)=>{let k=Y.rect(L),N=Qe.getBoundingClientRect(),$=[{transform:`translate(${k.x+k.w/2-N.x-N.width/2}px,${k.y+k.h/2-N.y-N.height/2}px) scale(${k.w/N.width},${k.h/N.height})`},{transform:"none"}];return B&&$.reverse(),Qe.animate($,{duration:Qn?1:B?300:520,easing:B?"cubic-bezier(.5,0,.3,1)":"cubic-bezier(.16,1,.25,1)",fill:"both"})},Ie=L=>{ue.open||(Re(L),ue.showModal(),De(L).onfinish=B=>B.target.cancel(),requestAnimationFrame(()=>ue.classList.add("on")))},xe=()=>{Oe||!ue.open||(ue.classList.remove("on"),Oe=De(we,1),Oe.onfinish=()=>{ue.close(),Oe.cancel(),Oe=null,Y.open=-1,window.SRdirty()})},me=L=>{let B=wt(we+L,0,tr-1);B!==we&&(Re(B),ds(B,"instant"),Qe.animate([{transform:`translateX(${L*70}px) scale(.94)`,opacity:.2},{transform:"none",opacity:1}],{duration:Qn?1:380,easing:"cubic-bezier(.16,1,.25,1)"}))};qt("vwl").onclick=()=>me(-1),qt("vwr").onclick=()=>me(1),qt("vwx").onclick=xe,ue.addEventListener("cancel",L=>{L.preventDefault(),xe()}),ue.addEventListener("click",L=>{(L.target===ue||L.target.id==="vwb")&&xe()}),ue.addEventListener("wheel",L=>L.preventDefault(),{passive:!1});let y=null;Qe.addEventListener("pointerdown",L=>{y=L.clientX}),Qe.addEventListener("pointerup",L=>{y!==null&&Math.abs(L.clientX-y)>40&&(me(L.clientX<y?1:-1),Qe.dataset.s=1,setTimeout(()=>delete Qe.dataset.s,60)),y=null}),qt("vwp").addEventListener("click",L=>{Qe.dataset.s&&L.preventDefault()}),Qe.addEventListener("dragstart",L=>L.preventDefault()),window.SRvw=Ie}er(),at(1/60),u.style.transform="scaleX(1)",zf.classList.add("on3d");for(let g in V)V[g].run=!1;let Ve=performance.now(),Ke=0,Te=0,ce=!1,tt=0,gt=-1,Gt=-1;window.SRdirty=()=>{tt=0};let Ut=g=>{if(requestAnimationFrame(Ut),ce)return;let J=g-Ve;if(Ve=g,scrollY!==gt||Y.hv!==Gt)tt=0,gt=scrollY,Gt=Y.hv;else if(Qn&&tt++>20)return;let he=Math.min(.05,Math.max(.001,J/1e3));ge===null&&(re+=Pe*he,Pe*=Math.exp(-he*2.2),Math.abs(Pe)<.6&&(re=Ze(re,Math.round(re/(2*Ot))*2*Ot,1-Math.exp(-he*1.5))));let Se=scrollY-j;if(Qn)j=scrollY;else if(Math.abs(Se)>gn*2.2&&!ve){let ye=Ye(j),ie=(ye.t||0)>.5?ye.b:ye.a;ve={s:V[H(ie.k)],sec:{k:ie.k,sp:ie.sp},t:0},j=scrollY}else j=Math.abs(Se)<.3?scrollY:j+Se*(1-Math.exp(-he*7));if(er(),va.top<=0&&va.bottom>=innerHeight&&!ve){j=scrollY;return}at(he),J<200&&(Ke=Ze(Ke||J,J,.06),++Te>80&&Ke>26&&o>.75&&(o=Math.max(.75,o*.8),o<1.05&&n.shadow.mapSize.x>1024&&(n.shadow.mapSize.set(1024,1024),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),c(),Te=0,Ke=0))};requestAnimationFrame(Ut),window.SRshot=(g,J)=>{ce=!0,scrollTo(0,g),ga(),er();for(let Se in V)V[Se].run=!1;ve=null,j=scrollY,V.donar.ex=0;let he=Math.max(1,Math.round(J*60));for(let Se=0;Se<he;Se++)er(),at(1/60,!1);return er(),at(1e-5,!0),[scrollY,Math.round(ln.info.render.triangles)]},window.SRst=()=>Hn.map(g=>[g.k,g.top,g.hold]),window.SRcan=()=>vt().then(()=>1),window.SRload=()=>{for(let g in V)V[g].load&&V[g].load()},window.SRready=1,(async()=>{try{await K.compile()}catch{}for(let g of["salida","caida","salto","familia","ruta","videos","donar","equipo","marca"]){if(await new Promise(he=>setTimeout(he,350)),ce)return;g==="marca"&&await vt(),E();let J=V[g];J.g.visible=!0,J.world&&(ze.g.visible=!0),J.crew&&W.flat().forEach(he=>he.root.visible=!0);try{await ln.compileAsync(e,t)}catch{}}})()}function o2(i){let e=new Dt,t=i("#ff5a12",{roughness:.45}),n=i("#f7f6f2",{roughness:.4}),r=new $e(new nn(.09,.4,1.5,28),t);r.position.y=.83;let s=new $e(new nn(.195,.268,.34,28),n);s.position.y=.95;let a=new $e(new fn(1.05,.1,1.05),t);a.position.y=.05;for(let o of[r,s,a])o.castShadow=o.receiveShadow=!0,e.add(o);return e}function l2(){let i=(u,f)=>new Me(u,f),e=u=>(u.setAttribute("ao",new Ft(new Uint8Array(u.attributes.position.count*4).fill(255),4,!0)),u),t=new Dt,n=un({color:"#8fd3ff",roughness:.08,clearcoat:1,transparent:!0,opacity:.62,side:rn}),r=un({color:"#3fa9ee",roughness:.15,transparent:!0,opacity:.8}),s=un({color:"#1668c7",roughness:.4}),a=un({color:"#ffffff",roughness:.5}),o=[[0,0],[.3,0],[.345,.04],[.35,.1]];for(let u=0;u<5;u++){let f=.16+u*.11;o.push([.35,f],[.325,f+.045],[.35,f+.09])}o.push([.35,1.15],[.34,1.22],[.26,1.42],[.15,1.56],[.135,1.6],[.135,1.72]),t.add(new $e(e(new Bn(o.map(u=>i(...u)),40)),n));let c=new $e(e(new nn(.3,.3,1.1,32)),r);c.position.y=.6,c.renderOrder=-1;let l=new $e(e(new nn(.165,.165,.17,28)),s);l.position.y=1.76;let h=new $e(e(new nn(.356,.356,.38,40,1,!0)),a);return h.position.y=.92,t.add(c,l,h),t.visible=!1,t}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
