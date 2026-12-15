/* Sobre Ruedas 3D */
(()=>{var Xh=0,xc=1,qh=2;var _c=1,Mo=2,ci=3,Mi=0,un=1,tn=2,Ai=0,ai=1,Yi=2,yc=3,Mc=4,Zh=5,Xi=100,Yh=101,Qh=102,$h=103,Jh=104,Kh=200,jh=201,eu=202,tu=203,Ha=204,Wa=205,nu=206,iu=207,ru=208,su=209,au=210,ou=211,lu=212,cu=213,hu=214,So=0,bo=1,wo=2,sr=3,To=4,Co=5,Eo=6,Ao=7,Lo=0,uu=1,fu=2,Li=0,du=1,pu=2,mu=3,gu=4,vu=5,xu=6,Ro=7;var Sc=300,pr=301,mr=302,Io=303,Po=304,Js=306,Si=1e3,Hi=1001,Xa=1002,Ln=1003,_u=1004;var Ks=1005;var Kn=1006,Do=1007;var Qi=1008;var zn=1009,bc=1010,wc=1011,Kr=1012,Uo=1013,$i=1014,ti=1015,jr=1016,No=1017,Fo=1018,es=1020,Tc=35902,Cc=35899,Ec=1021,Ac=1022,Xn=1023,kr=1026,ts=1027,Oo=1028,Bo=1029,Lc=1030,zo=1031;var ko=1033,js=33776,ea=33777,ta=33778,na=33779,Vo=35840,Go=35841,Ho=35842,Wo=35843,Xo=36196,qo=37492,Zo=37496,Yo=37808,Qo=37809,$o=37810,Jo=37811,Ko=37812,jo=37813,el=37814,tl=37815,nl=37816,il=37817,rl=37818,sl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,dl=36285,pl=36286;var bs=2300,qa=2301,Va=2302,sc=2400,ac=2401,oc=2402;var yu=3200,gr=3201;var ml=0,Mu=1,Ri="",Vt="srgb",ar="srgb-linear",ws="linear",Ht="srgb";var rr=7680;var lc=519,Su=512,bu=513,wu=514,Rc=515,Tu=516,Cu=517,Eu=518,Au=519,cc=35044,ia=35048;var Ic="300 es",Jn=2e3,Ts=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,Za=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Xf(i,e){return(i%e+e)%e}function Pl(i,e,t){return(1-t)*i+t*e}function fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],v=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==v){let g=1-o,p=c*f+l*d+h*v+u*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let A=Math.sqrt(M),C=Math.atan2(A,p*S);g=Math.sin(g*C)/A,o=Math.sin(o*C)/A}let x=o*S;if(c=c*g+f*x,l=l*g+d*x,h=h*g+v*x,u=u*g+_*x,g===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],f=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+h*u+c*d-l*f,e[t+1]=c*v+h*f+l*u-o*d,e[t+2]=l*v+h*d+o*f-c*u,e[t+3]=h*v-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),f=c(n/2),d=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u+f*d*v;break;case"YZX":this._x=f*h*u+l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u-f*d*v;break;case"XZY":this._x=f*h*u-l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new O,ph=new bn,Mt=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],_=r[0],g=r[3],p=r[6],S=r[1],M=r[4],x=r[7],A=r[2],C=r[5],L=r[8];return s[0]=a*_+o*S+c*A,s[3]=a*g+o*M+c*C,s[6]=a*p+o*x+c*L,s[1]=l*_+h*S+u*A,s[4]=l*g+h*M+u*C,s[7]=l*p+h*x+u*L,s[2]=f*_+d*S+v*A,s[5]=f*g+d*M+v*C,s[8]=f*p+d*x+v*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,v=t*u+n*f+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(r*l-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=f*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Mt;function Pc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){let i=Vr("canvas");return i.style.display="block",i}var mh={};function Gr(i){i in mh||(mh[i]=!0,console.warn(i))}function Ru(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var gh=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ht&&(r.r=yi(r.r),r.g=yi(r.g),r.b=yi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(r.r=zr(r.r),r.g=zr(r.g),r.b=zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:ws,toXYZ:gh,fromXYZ:vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:gh,fromXYZ:vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var Ut=qf();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=Vr("canvas")),Tr.width=e.width,Tr.height=e.height;let r=Tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=yi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zf=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Nl(r[a].image)):s.push(Nl(r[a]))}else s=Nl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,Fl=new O,mn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hi,r=Hi,s=Kn,a=Qi,o=Xn,c=zn,l=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ns(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Sc;mn.DEFAULT_ANISOTROPY=1;var qt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],v=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(d+1)/2,A=(p+1)/2,C=(h+f)/4,L=(u+_)/4,D=(v+g)/4;return M>x&&M>A?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=C/n,s=L/n):x>A?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=C/r,s=D/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=L/s,r=D/s),this.set(n,r,s,t),this}let S=Math.sqrt((g-v)*(g-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(u-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new mn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(s,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),xa.subVectors(this.max,ds),Cr.subVectors(e.a,ds),Er.subVectors(e.b,ds),Ar.subVectors(e.c,ds),Fi.subVectors(Er,Cr),Oi.subVectors(Ar,Er),er.subVectors(Cr,Ar);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-er.z,er.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,er.z,0,-er.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-er.y,er.x,0];return!Ol(t,Cr,Er,Ar,xa)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,Cr,Er,Ar,xa))?!1:(_a.crossVectors(Fi,Oi),t=[_a.x,_a.y,_a.z],Ol(t,Cr,Er,Ar,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,va=new oi,Cr=new O,Er=new O,Ar=new O,Fi=new O,Oi=new O,er=new O,ds=new O,xa=new O,_a=new O,tr=new O;function Ol(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){tr.fromArray(i,s);let o=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),c=e.dot(tr),l=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qf=new oi,ps=new O,Bl=new O,wi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(Bl)),this.expandByPoint(ps.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new O,zl=new O,ya=new O,Bi=new O,kl=new O,Ma=new O,Vl=new O,Wr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(zl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Bi.dot(this.direction),c=-Bi.dot(ya),l=Bi.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*c-o,f=a*o-c,v=s*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zl).addScaledVector(ya,f),d}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),r=gi.dot(gi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,r,s){kl.subVectors(t,e),Ma.subVectors(n,e),Vl.crossVectors(kl,Ma);let a=this.direction.dot(Vl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);let c=o*this.direction.dot(Ma.crossVectors(Bi,Ma));if(c<0)return null;let l=o*this.direction.dot(kl.cross(Bi));if(l<0||c+l>a)return null;let h=-o*Bi.dot(Vl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class i{constructor(e,t,n,r,s,a,o,c,l,h,u,f,d,v,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,u,f,d,v,_,g)}set(e,t,n,r,s,a,o,c,l,h,u,f,d,v,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+v*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=v+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,v=l*h,_=l*u;t[0]=f+_*o,t[4]=v*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,v=l*h,_=l*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=c*h,t[4]=v*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=_-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+v,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*c,d=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,Jf)}lookAt(e,t,n){let r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),zi.crossVectors(n,Pn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),zi.crossVectors(n,Pn)),zi.normalize(),Sa.crossVectors(Pn,zi),r[0]=zi.x,r[4]=Sa.x,r[8]=Pn.x,r[1]=zi.y,r[5]=Sa.y,r[9]=Pn.y,r[2]=zi.z,r[6]=Sa.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],_=n[6],g=n[10],p=n[14],S=n[3],M=n[7],x=n[11],A=n[15],C=r[0],L=r[4],D=r[8],y=r[12],T=r[1],R=r[5],G=r[9],N=r[13],k=r[2],H=r[6],X=r[10],B=r[14],Z=r[3],re=r[7],ue=r[11],Ue=r[15];return s[0]=a*C+o*T+c*k+l*Z,s[4]=a*L+o*R+c*H+l*re,s[8]=a*D+o*G+c*X+l*ue,s[12]=a*y+o*N+c*B+l*Ue,s[1]=h*C+u*T+f*k+d*Z,s[5]=h*L+u*R+f*H+d*re,s[9]=h*D+u*G+f*X+d*ue,s[13]=h*y+u*N+f*B+d*Ue,s[2]=v*C+_*T+g*k+p*Z,s[6]=v*L+_*R+g*H+p*re,s[10]=v*D+_*G+g*X+p*ue,s[14]=v*y+_*N+g*B+p*Ue,s[3]=S*C+M*T+x*k+A*Z,s[7]=S*L+M*R+x*H+A*re,s[11]=S*D+M*G+x*X+A*ue,s[15]=S*y+M*N+x*B+A*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],_=e[7],g=e[11],p=e[15];return v*(+s*c*u-r*l*u-s*o*f+n*l*f+r*o*d-n*c*d)+_*(+t*c*d-t*l*f+s*a*f-r*a*d+r*l*h-s*c*h)+g*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*h-n*l*h)+p*(-r*o*h-t*c*u+t*o*f+r*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],_=e[13],g=e[14],p=e[15],S=u*g*l-_*f*l+_*c*d-o*g*d-u*c*p+o*f*p,M=v*f*l-h*g*l-v*c*d+a*g*d+h*c*p-a*f*p,x=h*_*l-v*u*l+v*o*d-a*_*d-h*o*p+a*u*p,A=v*u*c-h*_*c-v*o*f+a*_*f+h*o*g-a*u*g,C=t*S+n*M+r*x+s*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=S*L,e[1]=(_*f*s-u*g*s-_*r*d+n*g*d+u*r*p-n*f*p)*L,e[2]=(o*g*s-_*c*s+_*r*l-n*g*l-o*r*p+n*c*p)*L,e[3]=(u*c*s-o*f*s-u*r*l+n*f*l+o*r*d-n*c*d)*L,e[4]=M*L,e[5]=(h*g*s-v*f*s+v*r*d-t*g*d-h*r*p+t*f*p)*L,e[6]=(v*c*s-a*g*s-v*r*l+t*g*l+a*r*p-t*c*p)*L,e[7]=(a*f*s-h*c*s+h*r*l-t*f*l-a*r*d+t*c*d)*L,e[8]=x*L,e[9]=(v*u*s-h*_*s-v*n*d+t*_*d+h*n*p-t*u*p)*L,e[10]=(a*_*s-v*o*s+v*n*l-t*_*l-a*n*p+t*o*p)*L,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*d-t*o*d)*L,e[12]=A*L,e[13]=(h*_*r-v*u*r+v*n*f-t*_*f-h*n*g+t*u*g)*L,e[14]=(v*o*r-a*_*r-v*n*c+t*_*c+a*n*g-t*o*g)*L,e[15]=(a*u*r-h*o*r+h*n*c-t*u*c-a*n*f+t*o*f)*L,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,v=s*u,_=a*h,g=a*u,p=o*u,S=c*l,M=c*h,x=c*u,A=n.x,C=n.y,L=n.z;return r[0]=(1-(_+p))*A,r[1]=(d+x)*A,r[2]=(v-M)*A,r[3]=0,r[4]=(d-x)*C,r[5]=(1-(f+p))*C,r[6]=(g+S)*C,r[7]=0,r[8]=(v+M)*L,r[9]=(g-S)*L,r[10]=(1-(f+_))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Lr.set(r[0],r[1],r[2]).length(),a=Lr.set(r[4],r[5],r[6]).length(),o=Lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);let l=1/s,h=1/a,u=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Jn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),v,_;if(c)v=s/(a-s),_=a*s/(a-s);else if(o===Jn)v=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Ts)v=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),v,_;if(c)v=1/(a-s),_=a/(a-s);else if(o===Jn)v=-2/(a-s),_=-(a+s)/(a-s);else if(o===Ts)v=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lr=new O,Qn=new Pt,$f=new O(0,0,0),Jf=new O(1,1,1),zi=new O,Sa=new O,Pn=new O,xh=new Pt,_h=new bn,on=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kf=0,yh=new O,Rr=new bn,vi=new Pt,ba=new O,ms=new O,jf=new O,ed=new bn,Mh=new O(1,0,0),Sh=new O(0,1,0),bh=new O(0,0,1),wh={type:"added"},td={type:"removed"},Ir={type:"childadded",child:null},Gl={type:"childremoved",child:null},gn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new on,n=new bn,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Mt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ms,ba,this.up):vi.lookAt(ba,ms,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),Rr.setFromRotationMatrix(vi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wh),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wh),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};gn.DEFAULT_UP=new O(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new O,xi=new O,Hl=new O,_i=new O,Pr=new O,Dr=new O,Th=new O,Wl=new O,Xl=new O,ql=new O,Zl=new qt,Yl=new qt,Ql=new qt,Gi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$n.subVectors(r,t),xi.subVectors(n,t),Hl.subVectors(e,t);let a=$n.dot($n),o=$n.dot(xi),c=$n.dot(Hl),l=xi.dot(xi),h=xi.dot(Hl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,v=(a*h-o*c)*f;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(o,_i.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Zl.setScalar(0),Yl.setScalar(0),Ql.setScalar(0),Zl.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Zl,s.x),a.addScaledVector(Yl,s.y),a.addScaledVector(Ql,s.z),a}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),xi.subVectors(e,t),$n.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Pr.subVectors(r,n),Dr.subVectors(s,n),Wl.subVectors(e,n);let c=Pr.dot(Wl),l=Dr.dot(Wl);if(c<=0&&l<=0)return t.copy(n);Xl.subVectors(e,r);let h=Pr.dot(Xl),u=Dr.dot(Xl);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Pr,a);ql.subVectors(e,s);let d=Pr.dot(ql),v=Dr.dot(ql);if(v>=0&&d<=v)return t.copy(s);let _=d*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Dr,o);let g=h*v-d*u;if(g<=0&&u-h>=0&&d-v>=0)return Th.subVectors(s,r),o=(u-h)/(u-h+(d-v)),t.copy(r).addScaledVector(Th,o);let p=1/(g+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(Pr,a).addScaledVector(Dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},wa={h:0,s:0,l:0};function $l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ut.workingColorSpace){if(e=Xf(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$l(a,s,e+1/3),this.g=$l(a,s,e),this.b=$l(a,s,e-1/3)}return Ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ut.workingToColorSpace(yn.copy(this),e),Math.round(Ct(yn.r*255,0,255))*65536+Math.round(Ct(yn.g*255,0,255))*256+Math.round(Ct(yn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(yn.copy(this),t);let n=yn.r,r=yn.g,s=yn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Vt){Ut.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,r=yn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(wa);let n=Pl(ki.h,wa.h,t),r=Pl(ki.s,wa.s,t),s=Pl(ki.l,wa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new rt;rt.NAMES=Iu;var nd=0,li=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=ai,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Wa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ai&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new O,Ta=new Me,id=0,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),r=En(r,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}};var Es=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rd=0,Gn=new Pt,Jl=new gn,Ur=new O,Dn=new oi,gs=new oi,pn=new O,Zt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pc(e)?As:Es)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Dn.min,gs.min),Dn.expandByPoint(pn),pn.addVectors(Dn.max,gs.max),Dn.expandByPoint(pn)):(Dn.expandByPoint(gs.min),Dn.expandByPoint(gs.max))}Dn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(pn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)pn.fromBufferAttribute(o,l),c&&(Ur.fromBufferAttribute(e,l),pn.add(Ur)),r=Math.max(r,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new O,c[D]=new O;let l=new O,h=new O,u=new O,f=new Me,d=new Me,v=new Me,_=new O,g=new O;function p(D,y,T){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,T),f.fromBufferAttribute(s,D),d.fromBufferAttribute(s,y),v.fromBufferAttribute(s,T),h.sub(l),u.sub(l),d.sub(f),v.sub(f);let R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(R),o[D].add(_),o[y].add(_),o[T].add(_),c[D].add(g),c[y].add(g),c[T].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,y=S.length;D<y;++D){let T=S[D],R=T.start,G=T.count;for(let N=R,k=R+G;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new O,x=new O,A=new O,C=new O;function L(D){A.fromBufferAttribute(r,D),C.copy(A);let y=o[D];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(C,y);let R=x.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,R)}for(let D=0,y=S.length;D<y;++D){let T=S[D],R=T.start,G=T.count;for(let N=R,k=R+G;N<k;N+=3)L(e.getX(N+0)),L(e.getX(N+1)),L(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,v=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[v++]=l[d++]}return new Nt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Pt,nr=new Wr,Ca=new wi,Eh=new O,Ea=new O,Aa=new O,La=new O,Kl=new O,Ra=new O,Ah=new O,Ia=new O,Je=class extends gn{constructor(e=new Zt,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ra.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Kl.fromBufferAttribute(u,e),a?Ra.addScaledVector(Kl,h):Ra.addScaledVector(Kl.sub(t),h))}t.add(Ra)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(Ca.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ca,Eh)===null||nr.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Ch.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let g=f[v],p=a[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=S,A=M;x<A;x+=3){let C=o.getX(x),L=o.getX(x+1),D=o.getX(x+2);r=Pa(this,p,e,n,l,h,u,C,L,D),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=v,p=_;g<p;g+=3){let S=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);r=Pa(this,a,e,n,l,h,u,S,M,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let g=f[v],p=a[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=S,A=M;x<A;x+=3){let C=x,L=x+1,D=x+2;r=Pa(this,p,e,n,l,h,u,C,L,D),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=v,p=_;g<p;g+=3){let S=g,M=g+1,x=g+2;r=Pa(this,a,e,n,l,h,u,S,M,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function sd(i,e,t,n,r,s,a,o){let c;if(e.side===un?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Mi,o),c===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ia);return l<t.near||l>t.far?null:{distance:l,point:Ia.clone(),object:i}}function Pa(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Ea),i.getVertexPosition(c,Aa),i.getVertexPosition(l,La);let h=sd(i,e,t,n,Ea,Aa,La,Ah);if(h){let u=new O;Gi.getBarycoord(Ah,Ea,Aa,La,u),r&&(h.uv=Gi.getInterpolatedAttribute(r,o,c,l,u,new Me)),s&&(h.uv1=Gi.getInterpolatedAttribute(s,o,c,l,u,new Me)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};Gi.getNormal(Ea,Aa,La,f.normal),h.face=f,h.barycoord=u}return h}var hn=class i extends Zt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function v(_,g,p,S,M,x,A,C,L,D,y){let T=x/L,R=A/D,G=x/2,N=A/2,k=C/2,H=L+1,X=D+1,B=0,Z=0,re=new O;for(let ue=0;ue<X;ue++){let Ue=ue*R-N;for(let te=0;te<H;te++){let me=te*T-G;re[_]=me*S,re[g]=Ue*M,re[p]=k,l.push(re.x,re.y,re.z),re[_]=0,re[g]=0,re[p]=C>0?1:-1,h.push(re.x,re.y,re.z),u.push(te/L),u.push(1-ue/D),B+=1}}for(let ue=0;ue<D;ue++)for(let Ue=0;Ue<L;Ue++){let te=f+Ue+H*ue,me=f+Ue+H*(ue+1),Ge=f+(Ue+1)+H*(ue+1),se=f+(Ue+1)+H*ue;c.push(te,me,se),c.push(me,Ge,se),Z+=6}o.addGroup(d,Z,y),d+=Z,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let r in n)e[r]=n[r]}return e}function ad(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Pu={clone:vr,merge:Sn},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ls=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new O,Lh=new Me,Rh=new Me,Mn=class extends Ls{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Rh),t.subVectors(Rh,Lh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Fr=1,Ja=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(Nr,Fr,e,t);r.layers=this.layers,this.add(r);let s=new Mn(Nr,Fr,e,t);s.layers=this.layers,this.add(s);let a=new Mn(Nr,Fr,e,t);a.layers=this.layers,this.add(a);let o=new Mn(Nr,Fr,e,t);o.layers=this.layers,this.add(o);let c=new Mn(Nr,Fr,e,t);c.layers=this.layers,this.add(c);let l=new Mn(Nr,Fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Rs=class extends mn{constructor(e=[],t=pr,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ka=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hn(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ai});s.uniforms.tEquirect.value=t;let a=new Je(r,s),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Kn),new Ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Dt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Is=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var or=class extends mn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Ln,h=Ln,u,f){super(null,a,o,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Nt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Pt,Ih=new Pt,Da=[],Ph=new oi,hd=new Pt,vs=new Je,xs=new wi,Rn=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,hd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Ph.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),xs.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Or),Ih.multiplyMatrices(n,Or),vs.matrixWorld=Ih,vs.raycast(e,Da);for(let a=0,o=Da.length;a<o;a++){let c=Da[a];c.instanceId=s,c.object=this,t.push(c)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(r*this.count),r,this.count,Oo,ti));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jl=new O,ud=new O,fd=new Mt,si=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=jl.subVectors(n,t).cross(ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fd.getNormalMatrix(e),r=this.coplanarPoint(jl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new wi,dd=new Me(.5,.5),Ua=new O,Zr=class{constructor(e=new si,t=new si,n=new si,r=new si,s=new si,a=new si){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],v=s[8],_=s[9],g=s[10],p=s[11],S=s[12],M=s[13],x=s[14],A=s[15];if(r[0].setComponents(l-a,d-h,p-v,A-S).normalize(),r[1].setComponents(l+a,d+h,p+v,A+S).normalize(),r[2].setComponents(l+o,d+u,p+_,A+M).normalize(),r[3].setComponents(l-o,d-u,p-_,A-M).normalize(),n)r[4].setComponents(c,f,g,x).normalize(),r[5].setComponents(l-c,d-f,p-g,A-x).normalize();else if(r[4].setComponents(l-c,d-f,p-g,A-x).normalize(),t===Jn)r[5].setComponents(l+c,d+f,p+g,A+x).normalize();else if(t===Ts)r[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=dd.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ua.x=r.normal.x>0?e.max.x:e.min.x,Ua.y=r.normal.y>0?e.max.y:e.min.y,Ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lr=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ja=new O,eo=new O,Dh=new Pt,_s=new Wr,Na=new wi,ec=new O,Uh=new O,to=class extends gn{constructor(e=new Zt,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ja.fromBufferAttribute(t,r-1),eo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ja.distanceTo(eo);e.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),Na.radius+=s,e.ray.intersectsSphere(Na)===!1)return;Dh.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Dh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let _=d,g=v-1;_<g;_+=l){let p=h.getX(_),S=h.getX(_+1),M=Fa(this,e,_s,c,p,S,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(v-1),g=h.getX(d),p=Fa(this,e,_s,c,_,g,v-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=d,g=v-1;_<g;_+=l){let p=Fa(this,e,_s,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Fa(this,e,_s,c,v-1,d,v-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Fa(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(ja.fromBufferAttribute(o,r),eo.fromBufferAttribute(o,s),t.distanceSqToSegment(ja,eo,ec,Uh)>n)return;ec.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ec);if(!(l<e.near||l>e.far))return{distance:l,point:Uh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Nh=new O,Fh=new O,cr=class extends to{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Nh.fromBufferAttribute(t,r),Fh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Nh.distanceTo(Fh);e.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wn=class extends mn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ps=class extends mn{constructor(e,t,n=$i,r,s,a,o=Ln,c=Ln,l,h=kr,u=1){if(h!==kr&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ds=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var en=class i extends Zt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],v=0,_=[],g=n/2,p=0;S(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function S(){let x=new O,A=new O,C=0,L=(t-e)/n;for(let D=0;D<=s;D++){let y=[],T=D/s,R=T*(t-e)+e;for(let G=0;G<=r;G++){let N=G/r,k=N*c+o,H=Math.sin(k),X=Math.cos(k);A.x=R*H,A.y=-T*n+g,A.z=R*X,u.push(A.x,A.y,A.z),x.set(H,L,X).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-T),y.push(v++)}_.push(y)}for(let D=0;D<r;D++)for(let y=0;y<s;y++){let T=_[y][D],R=_[y+1][D],G=_[y+1][D+1],N=_[y][D+1];(e>0||y!==0)&&(h.push(T,R,N),C+=3),(t>0||y!==s-1)&&(h.push(R,G,N),C+=3)}l.addGroup(p,C,0),p+=C}function M(x){let A=v,C=new Me,L=new O,D=0,y=x===!0?e:t,T=x===!0?1:-1;for(let G=1;G<=r;G++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),v++;let R=v;for(let G=0;G<=r;G++){let k=G/r*c+o,H=Math.cos(k),X=Math.sin(k);L.x=y*X,L.y=g*T,L.z=y*H,u.push(L.x,L.y,L.z),f.push(0,T,0),C.x=H*.5+.5,C.y=X*.5*T+.5,d.push(C.x,C.y),v++}for(let G=0;G<r;G++){let N=A+G,k=R+G;x===!0?h.push(k,k+1,N):h.push(k+1,k,N),D+=3}l.addGroup(p,D,x===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var no=class i extends Zt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),l(n),h(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new O,x=new O,A=new O;for(let C=0;C<t.length;C+=3)d(t[C+0],M),d(t[C+1],x),d(t[C+2],A),c(M,x,A,S)}function c(S,M,x,A){let C=A+1,L=[];for(let D=0;D<=C;D++){L[D]=[];let y=S.clone().lerp(x,D/C),T=M.clone().lerp(x,D/C),R=C-D;for(let G=0;G<=R;G++)G===0&&D===C?L[D][G]=y:L[D][G]=y.clone().lerp(T,G/R)}for(let D=0;D<C;D++)for(let y=0;y<2*(C-D)-1;y++){let T=Math.floor(y/2);y%2===0?(f(L[D][T+1]),f(L[D+1][T]),f(L[D][T])):(f(L[D][T+1]),f(L[D+1][T+1]),f(L[D+1][T]))}}function l(S){let M=new O;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(S),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){let S=new O;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];let x=g(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;a.push(x,1-A)}v(),u()}function u(){for(let S=0;S<a.length;S+=6){let M=a[S+0],x=a[S+2],A=a[S+4],C=Math.max(M,x,A),L=Math.min(M,x,A);C>.9&&L<.1&&(M<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function d(S,M){let x=S*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function v(){let S=new O,M=new O,x=new O,A=new O,C=new Me,L=new Me,D=new Me;for(let y=0,T=0;y<s.length;y+=9,T+=6){S.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),C.set(a[T+0],a[T+1]),L.set(a[T+2],a[T+3]),D.set(a[T+4],a[T+5]),A.copy(S).add(M).add(x).divideScalar(3);let R=g(A);_(C,T+0,S,R),_(L,T+2,M,R),_(D,T+4,x,R)}}function _(S,M,x,A){A<0&&S.x===1&&(a[M]=S.x-1),x.x===0&&x.z===0&&(a[M]=A/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Me:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,r=[],s=[],a=[],o=new O,c=new Pt;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new O)}s[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ct(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,v))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ct(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],d*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Un{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},io=class extends Yr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let f=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Oa=new O,tc=new Uc,nc=new Uc,ic=new Uc,ro=class extends Un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(Oa.subVectors(r[0],r[1]).add(r[0]),l=Oa);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Oa.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),tc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,v,_,g),nc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,v,_,g),ic.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,v,_,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),nc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ic.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(tc.calc(c),nc.calc(c),ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oh(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function pd(i,e){let t=1-i;return t*t*e}function md(i,e){return 2*(1-i)*i*e}function gd(i,e){return i*i*e}function Ms(i,e,t,n){return pd(i,e)+md(i,t)+gd(i,n)}function vd(i,e){let t=1-i;return t*t*t*e}function xd(i,e){let t=1-i;return 3*t*t*i*e}function _d(i,e){return 3*(1-i)*i*i*e}function yd(i,e){return i*i*i*e}function Ss(i,e,t,n,r){return vd(i,e)+xd(i,t)+_d(i,n)+yd(i,r)}var Us=class extends Un{constructor(e=new Me,t=new Me,n=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Me){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ss(e,r.x,s.x,a.x,o.x),Ss(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends Un{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ss(e,r.x,s.x,a.x,o.x),Ss(e,r.y,s.y,a.y,o.y),Ss(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ns=class extends Un{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Un{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends Un{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ms(e,r.x,s.x,a.x),Ms(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Un{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ms(e,r.x,s.x,a.x),Ms(e,r.y,s.y,a.y),Ms(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Oh(o,c.x,l.x,h.x,u.x),Oh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:ro,CubicBezierCurve:Us,CubicBezierCurve3:so,EllipseCurve:Yr,LineCurve:Ns,LineCurve3:ao,QuadraticBezierCurve:Fs,QuadraticBezierCurve3:oo,SplineCurve:Os}),lo=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new hc[r.type]().fromJSON(r))}return this}},Nn=class extends lo{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ns(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Fs(this.currentPoint.clone(),new Me(e,t),new Me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Us(this.currentPoint.clone(),new Me(e,t),new Me(n,r),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Os(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new Yr(e,t,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},An=class extends Nn{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Nn().fromJSON(r))}return this}};function Md(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Du(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=Cd(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let d=i[f],v=i[f+1];d<o&&(o=d),v<c&&(c=v),d>h&&(h=d),v>u&&(u=v)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Bs(s,a,t,o,c,l,0),a}function Du(i,e,t,n,r){let s;if(r===Od(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Bh(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Bh(a/n|0,i[a],i[a+1],s);return s&&Qr(s,s.next)&&(ks(s),s=s.next),s}function hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qr(t,t.next)||$t(t.prev,t,t.next)===0)){if(ks(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Id(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?bd(i,n,r,s):Sd(i)){e.push(c.i,i.i,l.i),ks(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=wd(hr(i),e),Bs(i,e,t,n,r,s,2)):a===2&&Td(i,e,t,n,r,s):Bs(hr(i),e,t,n,r,s,1);break}}}function Sd(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,s,a),u=Math.min(o,c,l),f=Math.max(r,s,a),d=Math.max(o,c,l),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&ys(r,o,s,c,a,l,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function bd(i,e,t,n){let r=i.prev,s=i,a=i.next;if($t(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,f=a.y,d=Math.min(o,c,l),v=Math.min(h,u,f),_=Math.max(o,c,l),g=Math.max(h,u,f),p=uc(d,v,e,t,n),S=uc(_,g,e,t,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=S;){if(M.x>=d&&M.x<=_&&M.y>=v&&M.y<=g&&M!==r&&M!==a&&ys(o,h,c,u,l,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=_&&x.y>=v&&x.y<=g&&x!==r&&x!==a&&ys(o,h,c,u,l,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=v&&M.y<=g&&M!==r&&M!==a&&ys(o,h,c,u,l,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=_&&x.y>=v&&x.y<=g&&x!==r&&x!==a&&ys(o,h,c,u,l,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Qr(n,r)&&Nu(n,t,t.next,r)&&zs(n,r)&&zs(r,n)&&(e.push(n.i,t.i,r.i),ks(t),ks(t.next),t=i=r),t=t.next}while(t!==i);return hr(t)}function Td(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ud(a,o)){let c=Fu(a,o);a=hr(a,a.next),c=hr(c,c.next),Bs(a,e,t,n,r,s,0),Bs(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Cd(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=Du(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Dd(l))}r.sort(Ed);for(let s=0;s<r.length;s++)t=Ad(r[s],t);return t}function Ed(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Ad(i,e){let t=Ld(i,e);if(!t)return e;let n=Fu(t,i);return hr(n,n.next),hr(t,t.next)}function Ld(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(Qr(i,t))return t;do{if(Qr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Uu(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);zs(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Rd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Rd(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Id(i,e,t,n){let r=i;do r.z===0&&(r.z=uc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Pd(r)}function Pd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function uc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uu(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ys(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Uu(i,e,t,n,r,s,a,o)}function Ud(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nd(i,e)&&(zs(i,e)&&zs(e,i)&&Fd(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Qr(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qr(i,e){return i.x===e.x&&i.y===e.y}function Nu(i,e,t,n){let r=za($t(i,e,t)),s=za($t(i,e,n)),a=za($t(t,n,i)),o=za($t(t,n,e));return!!(r!==s&&a!==o||r===0&&Ba(i,t,e)||s===0&&Ba(i,n,e)||a===0&&Ba(t,i,n)||o===0&&Ba(t,e,n))}function Ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Nd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zs(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Fd(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fu(i,e){let t=fc(i.i,i.x,i.y),n=fc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Bh(i,e,t,n){let r=fc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Od(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var dc=class{static triangulate(e,t,n=2){return Md(e,t,n)}},Wi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];zh(e),kh(n,e);let a=e.length;t.forEach(zh);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,kh(n,t[c]);let o=dc.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function zh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wn=class i extends Zt{constructor(e=new An([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Bd,M,x=!1,A,C,L,D;p&&(M=p.getSpacedPoints(h),x=!0,f=!1,A=p.computeFrenetFrames(h,!1),C=new O,L=new O,D=new O),f||(g=0,d=0,v=0,_=0);let y=o.extractPoints(l),T=y.shape,R=y.holes;if(!Wi.isClockWise(T)){T=T.reverse();for(let fe=0,oe=R.length;fe<oe;fe++){let ie=R[fe];Wi.isClockWise(ie)&&(R[fe]=ie.reverse())}}function N(fe){let ie=10000000000000001e-36,ae=fe[0];for(let Oe=1;Oe<=fe.length;Oe++){let Se=Oe%fe.length,Be=fe[Se],pt=Be.x-ae.x,dt=Be.y-ae.y,E=pt*pt+dt*dt,b=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ae.x),Math.abs(ae.y)),q=ie*b*b;if(E<=q){fe.splice(Se,1),Oe--;continue}ae=Be}}N(T),R.forEach(N);let k=R.length,H=T;for(let fe=0;fe<k;fe++){let oe=R[fe];T=T.concat(oe)}function X(fe,oe,ie){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(oe,ie)}let B=T.length;function Z(fe,oe,ie){let ae,Oe,Se,Be=fe.x-oe.x,pt=fe.y-oe.y,dt=ie.x-fe.x,E=ie.y-fe.y,b=Be*Be+pt*pt,q=Be*E-pt*dt;if(Math.abs(q)>Number.EPSILON){let Q=Math.sqrt(b),pe=Math.sqrt(dt*dt+E*E),j=oe.x-pt/Q,lt=oe.y+Be/Q,Ne=ie.x-E/pe,at=ie.y+dt/pe,st=((Ne-j)*E-(at-lt)*dt)/(Be*E-pt*dt);ae=j+Be*st-fe.x,Oe=lt+pt*st-fe.y;let we=ae*ae+Oe*Oe;if(we<=2)return new Me(ae,Oe);Se=Math.sqrt(we/2)}else{let Q=!1;Be>Number.EPSILON?dt>Number.EPSILON&&(Q=!0):Be<-Number.EPSILON?dt<-Number.EPSILON&&(Q=!0):Math.sign(pt)===Math.sign(E)&&(Q=!0),Q?(ae=-pt,Oe=Be,Se=Math.sqrt(b)):(ae=Be,Oe=pt,Se=Math.sqrt(b/2))}return new Me(ae/Se,Oe/Se)}let re=[];for(let fe=0,oe=H.length,ie=oe-1,ae=fe+1;fe<oe;fe++,ie++,ae++)ie===oe&&(ie=0),ae===oe&&(ae=0),re[fe]=Z(H[fe],H[ie],H[ae]);let ue=[],Ue,te=re.concat();for(let fe=0,oe=k;fe<oe;fe++){let ie=R[fe];Ue=[];for(let ae=0,Oe=ie.length,Se=Oe-1,Be=ae+1;ae<Oe;ae++,Se++,Be++)Se===Oe&&(Se=0),Be===Oe&&(Be=0),Ue[ae]=Z(ie[ae],ie[Se],ie[Be]);ue.push(Ue),te=te.concat(Ue)}let me;if(g===0)me=Wi.triangulateShape(H,R);else{let fe=[],oe=[];for(let ie=0;ie<g;ie++){let ae=ie/g,Oe=d*Math.cos(ae*Math.PI/2),Se=v*Math.sin(ae*Math.PI/2)+_;for(let Be=0,pt=H.length;Be<pt;Be++){let dt=X(H[Be],re[Be],Se);tt(dt.x,dt.y,-Oe),ae===0&&fe.push(dt)}for(let Be=0,pt=k;Be<pt;Be++){let dt=R[Be];Ue=ue[Be];let E=[];for(let b=0,q=dt.length;b<q;b++){let Q=X(dt[b],Ue[b],Se);tt(Q.x,Q.y,-Oe),ae===0&&E.push(Q)}ae===0&&oe.push(E)}}me=Wi.triangulateShape(fe,oe)}let Ge=me.length,se=v+_;for(let fe=0;fe<B;fe++){let oe=f?X(T[fe],te[fe],se):T[fe];x?(L.copy(A.normals[0]).multiplyScalar(oe.x),C.copy(A.binormals[0]).multiplyScalar(oe.y),D.copy(M[0]).add(L).add(C),tt(D.x,D.y,D.z)):tt(oe.x,oe.y,0)}for(let fe=1;fe<=h;fe++)for(let oe=0;oe<B;oe++){let ie=f?X(T[oe],te[oe],se):T[oe];x?(L.copy(A.normals[fe]).multiplyScalar(ie.x),C.copy(A.binormals[fe]).multiplyScalar(ie.y),D.copy(M[fe]).add(L).add(C),tt(D.x,D.y,D.z)):tt(ie.x,ie.y,u/h*fe)}for(let fe=g-1;fe>=0;fe--){let oe=fe/g,ie=d*Math.cos(oe*Math.PI/2),ae=v*Math.sin(oe*Math.PI/2)+_;for(let Oe=0,Se=H.length;Oe<Se;Oe++){let Be=X(H[Oe],re[Oe],ae);tt(Be.x,Be.y,u+ie)}for(let Oe=0,Se=R.length;Oe<Se;Oe++){let Be=R[Oe];Ue=ue[Oe];for(let pt=0,dt=Be.length;pt<dt;pt++){let E=X(Be[pt],Ue[pt],ae);x?tt(E.x,E.y+M[h-1].y,M[h-1].x+ie):tt(E.x,E.y,u+ie)}}}Y(),K();function Y(){let fe=r.length/3;if(f){let oe=0,ie=B*oe;for(let ae=0;ae<Ge;ae++){let Oe=me[ae];$e(Oe[2]+ie,Oe[1]+ie,Oe[0]+ie)}oe=h+g*2,ie=B*oe;for(let ae=0;ae<Ge;ae++){let Oe=me[ae];$e(Oe[0]+ie,Oe[1]+ie,Oe[2]+ie)}}else{for(let oe=0;oe<Ge;oe++){let ie=me[oe];$e(ie[2],ie[1],ie[0])}for(let oe=0;oe<Ge;oe++){let ie=me[oe];$e(ie[0]+B*h,ie[1]+B*h,ie[2]+B*h)}}n.addGroup(fe,r.length/3-fe,0)}function K(){let fe=r.length/3,oe=0;ye(H,oe),oe+=H.length;for(let ie=0,ae=R.length;ie<ae;ie++){let Oe=R[ie];ye(Oe,oe),oe+=Oe.length}n.addGroup(fe,r.length/3-fe,1)}function ye(fe,oe){let ie=fe.length;for(;--ie>=0;){let ae=ie,Oe=ie-1;Oe<0&&(Oe=fe.length-1);for(let Se=0,Be=h+g*2;Se<Be;Se++){let pt=B*Se,dt=B*(Se+1),E=oe+ae+pt,b=oe+Oe+pt,q=oe+Oe+dt,Q=oe+ae+dt;xt(E,b,q,Q)}}}function tt(fe,oe,ie){c.push(fe),c.push(oe),c.push(ie)}function $e(fe,oe,ie){Et(fe),Et(oe),Et(ie);let ae=r.length/3,Oe=S.generateTopUV(n,r,ae-3,ae-2,ae-1);I(Oe[0]),I(Oe[1]),I(Oe[2])}function xt(fe,oe,ie,ae){Et(fe),Et(oe),Et(ae),Et(oe),Et(ie),Et(ae);let Oe=r.length/3,Se=S.generateSideWallUV(n,r,Oe-6,Oe-3,Oe-2,Oe-1);I(Se[0]),I(Se[1]),I(Se[3]),I(Se[1]),I(Se[2]),I(Se[3])}function Et(fe){r.push(c[fe*3+0]),r.push(c[fe*3+1]),r.push(c[fe*3+2])}function I(fe){s.push(fe.x),s.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zd(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new hc[r.type]().fromJSON(r)),new i(n,e.options)}},Bd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new Me(s,a),new Me(o,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],v=e[r*3+2],_=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-u),new Me(f,1-v),new Me(_,1-p)]:[new Me(o,1-c),new Me(h,1-u),new Me(d,1-v),new Me(g,1-p)]}};function zd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vs=class i extends no{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fn=class i extends Zt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new O,f=new Me,d=new O,v=new O,_=new O,g=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(v)}for(let S=0;S<=t;S++){let M=n+S*h*r,x=Math.sin(M),A=Math.cos(M);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*x,u.y=e[C].y,u.z=e[C].x*A,a.push(u.x,u.y,u.z),f.x=S/t,f.y=C/(e.length-1),o.push(f.x,f.y);let L=c[3*C+0]*x,D=c[3*C+1],y=c[3*C+0]*A;l.push(L,D,y)}}for(let S=0;S<t;S++)for(let M=0;M<e.length-1;M++){let x=M+S*e.length,A=x,C=x+e.length,L=x+e.length+1,D=x+1;s.push(A,C,D),s.push(L,D,C)}this.setIndex(s),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Kt=class i extends Zt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=e/o,f=t/c,d=[],v=[],_=[],g=[];for(let p=0;p<h;p++){let S=p*f-a;for(let M=0;M<l;M++){let x=M*u-s;v.push(x,-S,0),_.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let M=S+l*p,x=S+l*(p+1),A=S+1+l*(p+1),C=S+1+l*p;d.push(M,x,C),d.push(x,A,C)}this.setIndex(d),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ei=class i extends Zt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,f=new O,d=[],v=[],_=[],g=[];for(let p=0;p<=n;p++){let S=[],M=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let C=A/t;u.x=-e*Math.cos(r+C*s)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(r+C*s)*Math.sin(a+M*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(C+x,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let M=h[p][S+1],x=h[p][S],A=h[p+1][S],C=h[p+1][S+1];(p!==0||a>0)&&d.push(M,x,C),(p!==n-1||c<Math.PI)&&d.push(x,A,C)}this.setIndex(d),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gs=class i extends Zt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let v=0;v<=r;v++){let _=v/r*s,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(v/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=r;v++){let _=(r+1)*d+v-1,g=(r+1)*(d-1)+v-1,p=(r+1)*(d-1)+v,S=(r+1)*d+v;a.push(_,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends Tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Hs=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ei=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Ws=class extends lr{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ka(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ur=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends ur{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:s=e,o=2*t-n;break;case oc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ac:a=e,c=2*n-t;break;case oc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),_=v*v,g=_*v,p=-f*g+2*f*_-f*v,S=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*v+1,M=(-1-d)*g+(1.5+d)*_+.5*v,x=d*g-d*_;for(let A=0;A!==o;++A)s[A]=p*a[h+A]+S*a[l+A]+M*a[c+A]+x*a[u+A];return s}},uo=class extends ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},fo=class extends ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&kd(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Va,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let _=t[u+v];if(_!==t[f+v]||_!==t[d+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=qa;var qi=class extends Bn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=bs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};po.prototype.ValueTypeName="color";var mo=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};mo.prototype.ValueTypeName="number";var go=class extends ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)bn.slerpFlat(s,0,a,l-o,a,l,c);return s}},Xs=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=bs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};vo.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],v=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ou=new xo,$r=class{constructor(e){this.manager=e!==void 0?e:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=new WeakMap,_o=class extends $r{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ga.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Br.get(a);u===void 0&&(u=[],Br.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Vr("img");function c(){h(),t&&t(this);let u=Br.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Br.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),Ga.remove(`image:${e}`);let f=Br.get(this)||[];for(let d=0;d<f.length;d++){let v=f[d];v.onError&&v.onError(u)}Br.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var fr=class extends $r{constructor(e){super(e)}load(e,t,n,r){let s=new mn,a=new _o(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},qs=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zs=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new Pt,Vh=new O,Gh=new O,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var dr=class extends Ls{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends pc{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ys=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yo=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Nc="\\[\\]\\.:\\/",Vd=new RegExp("["+Nc+"]","g"),Fc="[^"+Nc+"]",Gd="[^"+Nc.replace("\\.","")+"]",Hd=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Wd=/(WCOD+)?/.source.replace("WCOD",Gd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Zd=new RegExp("^"+Hd+Wd+Xd+qd+"$"),Yd=["material","materials","bones","map"],gc=class{constructor(e,t,n){let r=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Yd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=gc;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h2=new Float32Array(1);var Hh=new Pt,Qs=class{constructor(e,t,n=0,r=1/0){this.ray=new Wr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(e,t=!0,n=[]){return vc(e,this,n,t),n.sort(Wh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)vc(e[r],this,n,t);return n.sort(Wh),n}};function Wh(i,e){return i.distance-e.distance}function vc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)vc(s[a],e,t,!0)}}var $s=class{constructor(){this.type="ShapePath",this.color=new rt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Nn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,a){return this.currentPath.bezierCurveTo(e,t,n,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let S=[];for(let M=0,x=p.length;M<x;M++){let A=p[M],C=new An;C.curves=A.curves,S.push(C)}return S}function n(p,S){let M=S.length,x=!1;for(let A=M-1,C=0;C<M;A=C++){let L=S[A],D=S[C],y=D.x-L.x,T=D.y-L.y;if(Math.abs(T)>Number.EPSILON){if(T<0&&(L=S[C],y=-y,D=S[A],T=-T),p.y<L.y||p.y>D.y)continue;if(p.y===L.y){if(p.x===L.x)return!0}else{let R=T*(p.x-L.x)-y*(p.y-L.y);if(R===0)return!0;if(R<0)continue;x=!x}}else{if(p.y!==L.y)continue;if(D.x<=p.x&&p.x<=L.x||L.x<=p.x&&p.x<=D.x)return!0}}return x}let r=Wi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,c,l=[];if(s.length===1)return o=s[0],c=new An,c.curves=o.curves,l.push(c),l;let h=!r(s[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],v=0,_;f[v]=void 0,d[v]=[];for(let p=0,S=s.length;p<S;p++)o=s[p],_=o.getPoints(),a=r(_),a=e?!a:a,a?(!h&&f[v]&&v++,f[v]={s:new An,p:_},f[v].s.curves=o.curves,h&&v++,d[v]=[]):d[v].push({h:o,p:_[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,S=0;for(let M=0,x=f.length;M<x;M++)u[M]=[];for(let M=0,x=f.length;M<x;M++){let A=d[M];for(let C=0;C<A.length;C++){let L=A[C],D=!0;for(let y=0;y<f.length;y++)n(L.p,f[y].p)&&(M!==y&&S++,D?(D=!1,u[y].push(L)):p=!0);D&&u[M].push(L)}}S>0&&p===!1&&(d=u)}let g;for(let p=0,S=f.length;p<S;p++){c=f[p].s,l.push(c),g=d[p];for(let M=0,x=g.length;M<x;M++)c.holes.push(g[M].h)}return l}};function Oc(i,e,t,n){let r=Qd(n);switch(t){case Ec:return i*e;case Oo:return i*e/r.components*r.byteLength;case Bo:return i*e/r.components*r.byteLength;case Lc:return i*e*2/r.components*r.byteLength;case zo:return i*e*2/r.components*r.byteLength;case Ac:return i*e*3/r.components*r.byteLength;case Xn:return i*e*4/r.components*r.byteLength;case ko:return i*e*4/r.components*r.byteLength;case js:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Vo:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qd(i){switch(i){case zn:case bc:return{byteLength:1,components:1};case Kr:case wc:case jr:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case $i:case Uo:case ti:return{byteLength:4,components:1};case Tc:case Cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){let v=u[f],_=u[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Kd=`#ifdef USE_ALPHAHASH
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
}`,St={alphahash_fragment:Kd,alphahash_pars_fragment:jd,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:rp,aomap_pars_fragment:sp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:vp,color_pars_fragment:xp,color_pars_vertex:_p,color_vertex:yp,common:Mp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Lp,envmap_fragment:Rp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Pp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Qp,lights_physical_pars_fragment:$p,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:jp,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:r0,map_pars_fragment:s0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:v0,normal_pars_vertex:x0,normal_vertex:_0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:w0,opaque_fragment:T0,packing:C0,premultiplied_alpha_fragment:E0,project_vertex:A0,dithering_fragment:L0,dithering_pars_fragment:R0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:z0,skinnormal_vertex:k0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:H0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:q0,uv_pars_fragment:Z0,uv_pars_vertex:Y0,uv_vertex:Q0,worldpos_vertex:$0,background_vert:J0,background_frag:K0,backgroundCube_vert:j0,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:rm,distanceRGBA_vert:sm,distanceRGBA_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:dm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:vm,meshnormal_frag:xm,meshphong_vert:_m,meshphong_frag:ym,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Tm,points_frag:Cm,shadow_vert:Em,shadow_frag:Am,sprite_vert:Lm,sprite_frag:Rm},Ze={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},hi={basic:{uniforms:Sn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Sn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Sn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Sn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Sn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Sn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Sn([Ze.points,Ze.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Sn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Sn([Ze.common,Ze.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Sn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Sn([Ze.sprite,Ze.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Sn([Ze.common,Ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Sn([Ze.lights,Ze.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};hi.physical={uniforms:Sn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var gl={r:0,b:0,g:0},xr=new on,Im=new Pt;function Pm(i,e,t,n,r,s,a){let o=new rt(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function v(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function _(M){let x=!1,A=v(M);A===null?p(o,c):A&&A.isColor&&(p(A,1),x=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,x){let A=v(x);A&&(A.isCubeTexture||A.mapping===Js)?(h===void 0&&(h=new Je(new hn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:vr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),xr.copy(x.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(xr)),h.material.toneMapped=Ut.getTransfer(A.colorSpace)!==Ht,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Je(new Kt(2,2),new Jt({name:"BackgroundMaterial",uniforms:vr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(A.colorSpace)!==Ht,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(gl,Dc(i)),n.buffers.color.setClear(gl.r,gl.g,gl.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:_,addToRenderList:g,dispose:S}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(T,R,G,N,k){let H=!1,X=u(N,G,R);s!==X&&(s=X,l(s.object)),H=d(T,N,G,k),H&&v(T,N,G,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,x(T,R,G,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,R,G){let N=G.wireframe===!0,k=n[T.id];k===void 0&&(k={},n[T.id]=k);let H=k[R.id];H===void 0&&(H={},k[R.id]=H);let X=H[N];return X===void 0&&(X=f(c()),H[N]=X),X}function f(T){let R=[],G=[],N=[];for(let k=0;k<t;k++)R[k]=0,G[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:N,object:T,attributes:{},index:null}}function d(T,R,G,N){let k=s.attributes,H=R.attributes,X=0,B=G.getAttributes();for(let Z in B)if(B[Z].location>=0){let ue=k[Z],Ue=H[Z];if(Ue===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(Ue=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(Ue=T.instanceColor)),ue===void 0||ue.attribute!==Ue||Ue&&ue.data!==Ue.data)return!0;X++}return s.attributesNum!==X||s.index!==N}function v(T,R,G,N){let k={},H=R.attributes,X=0,B=G.getAttributes();for(let Z in B)if(B[Z].location>=0){let ue=H[Z];ue===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor));let Ue={};Ue.attribute=ue,ue&&ue.data&&(Ue.data=ue.data),k[Z]=Ue,X++}s.attributes=k,s.attributesNum=X,s.index=N}function _(){let T=s.newAttributes;for(let R=0,G=T.length;R<G;R++)T[R]=0}function g(T){p(T,0)}function p(T,R){let G=s.newAttributes,N=s.enabledAttributes,k=s.attributeDivisors;G[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),k[T]!==R&&(i.vertexAttribDivisor(T,R),k[T]=R)}function S(){let T=s.newAttributes,R=s.enabledAttributes;for(let G=0,N=R.length;G<N;G++)R[G]!==T[G]&&(i.disableVertexAttribArray(G),R[G]=0)}function M(T,R,G,N,k,H,X){X===!0?i.vertexAttribIPointer(T,R,G,k,H):i.vertexAttribPointer(T,R,G,N,k,H)}function x(T,R,G,N){_();let k=N.attributes,H=G.getAttributes(),X=R.defaultAttributeValues;for(let B in H){let Z=H[B];if(Z.location>=0){let re=k[B];if(re===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(re=T.instanceColor)),re!==void 0){let ue=re.normalized,Ue=re.itemSize,te=e.get(re);if(te===void 0)continue;let me=te.buffer,Ge=te.type,se=te.bytesPerElement,Y=Ge===i.INT||Ge===i.UNSIGNED_INT||re.gpuType===Uo;if(re.isInterleavedBufferAttribute){let K=re.data,ye=K.stride,tt=re.offset;if(K.isInstancedInterleavedBuffer){for(let $e=0;$e<Z.locationSize;$e++)p(Z.location+$e,K.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let $e=0;$e<Z.locationSize;$e++)g(Z.location+$e);i.bindBuffer(i.ARRAY_BUFFER,me);for(let $e=0;$e<Z.locationSize;$e++)M(Z.location+$e,Ue/Z.locationSize,Ge,ue,ye*se,(tt+Ue/Z.locationSize*$e)*se,Y)}else{if(re.isInstancedBufferAttribute){for(let K=0;K<Z.locationSize;K++)p(Z.location+K,re.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let K=0;K<Z.locationSize;K++)g(Z.location+K);i.bindBuffer(i.ARRAY_BUFFER,me);for(let K=0;K<Z.locationSize;K++)M(Z.location+K,Ue/Z.locationSize,Ge,ue,Ue*se,Ue/Z.locationSize*K*se,Y)}}else if(X!==void 0){let ue=X[B];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Z.location,ue);break;case 3:i.vertexAttrib3fv(Z.location,ue);break;case 4:i.vertexAttrib4fv(Z.location,ue);break;default:i.vertexAttrib1fv(Z.location,ue)}}}}S()}function A(){D();for(let T in n){let R=n[T];for(let G in R){let N=R[G];for(let k in N)h(N[k].object),delete N[k];delete R[G]}delete n[T]}}function C(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let G in R){let N=R[G];for(let k in N)h(N[k].object),delete N[k];delete R[G]}delete n[T.id]}function L(T){for(let R in n){let G=n[R];if(G[T.id]===void 0)continue;let N=G[T.id];for(let k in N)h(N[k].object),delete N[k];delete G[T.id]}}function D(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Um(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)a(l[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*f[_];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Nm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==Xn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let D=L===jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==zn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ti&&!D)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:C}}function Fm(i){let e=this,t=null,n=0,r=!1,s=!1,a=new si,o=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!r||v===null||v.length===0||s&&!g)s?h(null):l();else{let S=s?0:n,M=S*4,x=p.clippingState||null;c.value=x,x=h(v,f,M,d);for(let A=0;A!==M;++A)x[A]=t[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,v!==!0||g===null){let p=d+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=d;M!==_;++M,x+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Om(i){let e=new WeakMap;function t(a,o){return o===Io?a.mapping=pr:o===Po&&(a.mapping=mr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Io||o===Po)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ka(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var rs=4,Bu=[.125,.215,.35,.446,.526,.582],Mr=20,Bc=new dr,zu=new rt,zc=null,kc=0,Vc=0,Gc=!1,yr=(1+Math.sqrt(5))/2,is=1/yr,ku=[new O(-yr,is,0),new O(yr,is,0),new O(-is,0,yr),new O(is,0,yr),new O(0,yr,-is),new O(0,yr,is),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Bm=new O,as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Bm}=s;zc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zc,kc,Vc),this._renderer.xr.enabled=Gc,e.scissorTest=!1,vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:jr,format:Xn,colorSpace:ar,depthBuffer:!1},r=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(s)),this._blurMaterial=km(s,e,t)}return r}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Bc)}_sceneToCubeUV(e,t,n,r,s){let c=new Mn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(zu),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new jn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Je(new hn,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(zu),p=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));let A=this._cubeSize;vl(r,x*A,M>2?A:0,A,A),u.setRenderTarget(r),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===pr||e.mapping===mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;vl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Bc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ku[(r-s-1)%ku.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Mr-1),_=s/v,g=isFinite(s)?1+Math.floor(h*_):Mr;g>Mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Mr}`);let p=[],S=0;for(let L=0;L<Mr;++L){let D=L/_,y=Math.exp(-D*D/2);p.push(y),L===0?S+=y:L<g&&(S+=2*y)}for(let L=0;L<p.length;L++)p[L]=p[L]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-n;let x=this._sizeLods[r],A=3*x*(r>M-rs?r-M+rs:0),C=4*(this._cubeSize-x);vl(t,A,C,3*x,2*x),c.setRenderTarget(t),c.render(u,Bc)}};function zm(i){let e=[],t=[],n=[],r=i,s=i-rs+1+Bu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-rs?c=Bu[a-i+rs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,_=3,g=2,p=1,S=new Float32Array(_*v*d),M=new Float32Array(g*v*d),x=new Float32Array(p*v*d);for(let C=0;C<d;C++){let L=C%3*2/3-1,D=C>2?0:-1,y=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];S.set(y,_*v*C),M.set(f,g*v*C);let T=[C,C,C,C,C,C];x.set(T,p*v*C)}let A=new Zt;A.setAttribute("position",new Nt(S,_)),A.setAttribute("uv",new Nt(M,g)),A.setAttribute("faceIndex",new Nt(x,p)),e.push(A),r>rs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vu(i,e,t){let n=new Hn(i,e,t);return n.texture.mapping=Js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function km(i,e,t){let n=new Float32Array(Mr),r=new O(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Gu(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Hu(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function Vm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Io||c===Po,h=c===pr||c===mr;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new as(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new as(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Gm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Hm(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,v=u.attributes.position,_=0;if(d!==null){let S=d.array;_=d.version;for(let M=0,x=S.length;M<x;M+=3){let A=S[M+0],C=S[M+1],L=S[M+2];f.push(A,C,C,L,L,A)}}else if(v!==void 0){let S=v.array;_=v.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let A=M+0,C=M+1,L=M+2;f.push(A,C,C,L,L,A)}}else return;let g=new(Pc(f)?As:Es)(f,1);g.version=_;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Wm(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function l(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,s,f*a,v),t.update(d,n,v))}function h(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,v);let g=0;for(let p=0;p<v;p++)g+=d[p];t.update(g,n,1)}function u(f,d,v,_){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,v);let p=0;for(let S=0;S<v;S++)p+=d[S]*_[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function qm(i,e,t){let n=new WeakMap,r=new qt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;d===!0&&(M=1),v===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*A*4*u),L=new Cs(C,x,A,u);L.type=ti,L.needsUpdate=!0;let D=M*4;for(let T=0;T<u;T++){let R=g[T],G=p[T],N=S[T],k=x*A*4*T;for(let H=0;H<R.count;H++){let X=H*D;d===!0&&(r.fromBufferAttribute(R,H),C[k+X+0]=r.x,C[k+X+1]=r.y,C[k+X+2]=r.z,C[k+X+3]=0),v===!0&&(r.fromBufferAttribute(G,H),C[k+X+4]=r.x,C[k+X+5]=r.y,C[k+X+6]=r.z,C[k+X+7]=0),_===!0&&(r.fromBufferAttribute(N,H),C[k+X+8]=r.x,C[k+X+9]=r.y,C[k+X+10]=r.z,C[k+X+11]=N.itemSize===4?r.w:1)}}f={count:u,texture:L,size:new Me(x,A)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let v=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Zm(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var cf=new mn,Wu=new Ps(1,1),hf=new Cs,uf=new $a,ff=new Rs,Xu=[],qu=[],Zu=new Float32Array(16),Yu=new Float32Array(9),Qu=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Xu[r];if(s===void 0&&(s=new Float32Array(r),Xu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Qu.set(n),i.uniformMatrix2fv(this.addr,!1,Qu),dn(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),dn(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),dn(t,n)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function c1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=Rc,s=Wu):s=cf,t.setTexture2D(e||s,r)}function h1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||uf,r)}function u1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ff,r)}function f1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||hf,r)}function d1(i){switch(i){case 5126:return Ym;case 35664:return Qm;case 35665:return $m;case 35666:return Jm;case 35674:return Km;case 35675:return jm;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return r1;case 5125:return s1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,e){i.uniform1fv(this.addr,e)}function m1(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function g1(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function v1(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function x1(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _1(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function y1(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M1(i,e){i.uniform1iv(this.addr,e)}function S1(i,e){i.uniform2iv(this.addr,e)}function b1(i,e){i.uniform3iv(this.addr,e)}function w1(i,e){i.uniform4iv(this.addr,e)}function T1(i,e){i.uniform1uiv(this.addr,e)}function C1(i,e){i.uniform2uiv(this.addr,e)}function E1(i,e){i.uniform3uiv(this.addr,e)}function A1(i,e){i.uniform4uiv(this.addr,e)}function L1(i,e,t){let n=this.cache,r=e.length,s=yl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||cf,s[a])}function R1(i,e,t){let n=this.cache,r=e.length,s=yl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||uf,s[a])}function I1(i,e,t){let n=this.cache,r=e.length,s=yl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ff,s[a])}function P1(i,e,t){let n=this.cache,r=e.length,s=yl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||hf,s[a])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return C1;case 36295:return E1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function U1(i,e,t){let n=i.name,r=n.length;for(Hc.lastIndex=0;;){let s=Hc.exec(n),a=Hc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){$u(t,l===void 0?new Wc(o,i,e):new Xc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new qc(o),$u(t,u)),t=u}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);U1(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N1=37297,F1=0;function O1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ku=new Mt;function B1(i){Ut._getMatrix(Ku,Ut.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case ws:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+O1(i.getShaderSource(e),o)}else return s}function z1(i,e){let t=B1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k1(i,e){let t;switch(e){case du:t="Linear";break;case pu:t="Reinhard";break;case mu:t="Cineon";break;case gu:t="ACESFilmic";break;case xu:t="AgX";break;case Ro:t="Neutral";break;case vu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new O;function V1(){Ut.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function H1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ra(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(X1,Z1)}var q1=new Map;function Z1(i,e){let t=St[e];if(t===void 0){let n=q1.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zc(t)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(Y1,Q1)}function Q1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case Js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===mr&&(e="ENVMAP_MODE_REFRACTION"),e}function j1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:e="ENVMAP_BLENDING_MULTIPLY";break;case uu:e="ENVMAP_BLENDING_MIX";break;case fu:e="ENVMAP_BLENDING_ADD";break}return e}function eg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=$1(t),l=J1(t),h=K1(t),u=j1(t),f=eg(t),d=G1(t),v=H1(s),_=r.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ra).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(g=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?St.tonemapping_pars_fragment:"",t.toneMapping!==Li?k1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,z1("linearToOutputTexel",t.outputColorSpace),V1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=Zc(a),a=ef(a,t),a=tf(a,t),o=Zc(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+g+a,x=S+p+o,A=Ju(r,r.VERTEX_SHADER,M),C=Ju(r,r.FRAGMENT_SHADER,x);r.attachShader(_,A),r.attachShader(_,C),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function L(R){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(A)||"",k=r.getShaderInfoLog(C)||"",H=G.trim(),X=N.trim(),B=k.trim(),Z=!0,re=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,C);else{let ue=ju(r,A,"vertex"),Ue=ju(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ue+`
`+Ue)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||B==="")&&(re=!1);re&&(R.diagnostics={runnable:Z,programLog:H,vertexShader:{log:X,prefix:g},fragmentShader:{log:B,prefix:p}})}r.deleteShader(A),r.deleteShader(C),D=new ss(r,_),y=W1(r,_)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(_,N1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}var ng=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}},Qc=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ig(i,e,t,n,r,s,a){let o=new Xr,c=new Yc,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,T,R,G,N){let k=G.fog,H=N.geometry,X=y.isMeshStandardMaterial?G.environment:null,B=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),Z=B&&B.mapping===Js?B.image.height:null,re=v[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ue=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ue=ue!==void 0?ue.length:0,te=0;H.morphAttributes.position!==void 0&&(te=1),H.morphAttributes.normal!==void 0&&(te=2),H.morphAttributes.color!==void 0&&(te=3);let me,Ge,se,Y;if(re){let ee=hi[re];me=ee.vertexShader,Ge=ee.fragmentShader}else me=y.vertexShader,Ge=y.fragmentShader,c.update(y),se=c.getVertexShaderID(y),Y=c.getFragmentShaderID(y);let K=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),tt=N.isInstancedMesh===!0,$e=N.isBatchedMesh===!0,xt=!!y.map,Et=!!y.matcap,I=!!B,fe=!!y.aoMap,oe=!!y.lightMap,ie=!!y.bumpMap,ae=!!y.normalMap,Oe=!!y.displacementMap,Se=!!y.emissiveMap,Be=!!y.metalnessMap,pt=!!y.roughnessMap,dt=y.anisotropy>0,E=y.clearcoat>0,b=y.dispersion>0,q=y.iridescence>0,Q=y.sheen>0,pe=y.transmission>0,j=dt&&!!y.anisotropyMap,lt=E&&!!y.clearcoatMap,Ne=E&&!!y.clearcoatNormalMap,at=E&&!!y.clearcoatRoughnessMap,st=q&&!!y.iridescenceMap,we=q&&!!y.iridescenceThicknessMap,Xe=Q&&!!y.sheenColorMap,ut=Q&&!!y.sheenRoughnessMap,ct=!!y.specularMap,We=!!y.specularColorMap,vt=!!y.specularIntensityMap,z=pe&&!!y.transmissionMap,Ee=pe&&!!y.thicknessMap,ze=!!y.gradientMap,it=!!y.alphaMap,Te=y.alphaTest>0,le=!!y.alphaHash,m=!!y.extensions,W=Li;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(W=i.toneMapping);let $={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:me,fragmentShader:Ge,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:$e,batchingColor:$e&&N._colorsTexture!==null,instancing:tt,instancingColor:tt&&N.instanceColor!==null,instancingMorph:tt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ar,alphaToCoverage:!!y.alphaToCoverage,map:xt,matcap:Et,envMap:I,envMapMode:I&&B.mapping,envMapCubeUVHeight:Z,aoMap:fe,lightMap:oe,bumpMap:ie,normalMap:ae,displacementMap:f&&Oe,emissiveMap:Se,normalMapObjectSpace:ae&&y.normalMapType===Mu,normalMapTangentSpace:ae&&y.normalMapType===ml,metalnessMap:Be,roughnessMap:pt,anisotropy:dt,anisotropyMap:j,clearcoat:E,clearcoatMap:lt,clearcoatNormalMap:Ne,clearcoatRoughnessMap:at,dispersion:b,iridescence:q,iridescenceMap:st,iridescenceThicknessMap:we,sheen:Q,sheenColorMap:Xe,sheenRoughnessMap:ut,specularMap:ct,specularColorMap:We,specularIntensityMap:vt,transmission:pe,transmissionMap:z,thicknessMap:Ee,gradientMap:ze,opaque:y.transparent===!1&&y.blending===ai&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:Te,alphaHash:le,combine:y.combine,mapUv:xt&&_(y.map.channel),aoMapUv:fe&&_(y.aoMap.channel),lightMapUv:oe&&_(y.lightMap.channel),bumpMapUv:ie&&_(y.bumpMap.channel),normalMapUv:ae&&_(y.normalMap.channel),displacementMapUv:Oe&&_(y.displacementMap.channel),emissiveMapUv:Se&&_(y.emissiveMap.channel),metalnessMapUv:Be&&_(y.metalnessMap.channel),roughnessMapUv:pt&&_(y.roughnessMap.channel),anisotropyMapUv:j&&_(y.anisotropyMap.channel),clearcoatMapUv:lt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:we&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:ut&&_(y.sheenRoughnessMap.channel),specularMapUv:ct&&_(y.specularMap.channel),specularColorMapUv:We&&_(y.specularColorMap.channel),specularIntensityMapUv:vt&&_(y.specularIntensityMap.channel),transmissionMapUv:z&&_(y.transmissionMap.channel),thicknessMapUv:Ee&&_(y.thicknessMap.channel),alphaMapUv:it&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ae||dt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(xt||it),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&Ut.getTransfer(y.map.colorSpace)===Ht,decodeVideoTextureEmissive:Se&&y.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(y.emissiveMap.colorSpace)===Ht,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===tn,flipSided:y.side===un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:m&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(m&&y.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function p(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)T.push(R),T.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(S(T,y),M(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function S(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function M(y,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let T=v[y.type],R;if(T){let G=hi[T];R=Pu.clone(G.uniforms)}else R=y.uniforms;return R}function A(y,T){let R;for(let G=0,N=h.length;G<N;G++){let k=h[G];if(k.cacheKey===T){R=k,++R.usedTimes;break}}return R===void 0&&(R=new tg(i,T,y,s),h.push(R)),R}function C(y){if(--y.usedTimes===0){let T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),y.destroy()}}function L(y){c.remove(y)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:D}}function rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,d,v,_,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:_,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function o(u,f,d,v,_,g){let p=a(u,f,d,v,_,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,v,_,g){let p=a(u,f,d,v,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||sg),n.length>1&&n.sort(f||sf),r.length>1&&r.sort(f||sf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function ag(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new af,i.set(n,[a])):r>=s.length?(a=new af,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new rt};break;case"SpotLight":t={position:new O,direction:new O,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cg=0;function hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ug(i){let e=new og,t=lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let r=new O,s=new Pt,a=new Pt;function o(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,v=0,_=0,g=0,p=0,S=0,M=0,x=0,A=0,C=0,L=0;l.sort(hg);for(let y=0,T=l.length;y<T;y++){let R=l[y],G=R.color,N=R.intensity,k=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*N,u+=G.g*N,f+=G.b*N;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],N);L++}else if(R.isDirectionalLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,Z=t.get(R);Z.shadowIntensity=B.intensity,Z.shadowBias=B.bias,Z.shadowNormalBias=B.normalBias,Z.shadowRadius=B.radius,Z.shadowMapSize=B.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,S++}n.directional[d]=X,d++}else if(R.isSpotLight){let X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(G).multiplyScalar(N),X.distance=k,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[_]=X;let B=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,B.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[_]=B.matrix,R.castShadow){let Z=t.get(R);Z.shadowIntensity=B.intensity,Z.shadowBias=B.bias,Z.shadowNormalBias=B.normalBias,Z.shadowRadius=B.radius,Z.shadowMapSize=B.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=H,x++}_++}else if(R.isRectAreaLight){let X=e.get(R);X.color.copy(G).multiplyScalar(N),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=X,g++}else if(R.isPointLight){let X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let B=R.shadow,Z=t.get(R);Z.shadowIntensity=B.intensity,Z.shadowBias=B.bias,Z.shadowNormalBias=B.normalBias,Z.shadowRadius=B.radius,Z.shadowMapSize=B.mapSize,Z.shadowCameraNear=B.camera.near,Z.shadowCameraFar=B.camera.far,n.pointShadow[v]=Z,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=R.shadow.matrix,M++}n.point[v]=X,v++}else if(R.isHemisphereLight){let X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(N),X.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==v||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==A||D.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,D.directionalLength=d,D.pointLength=v,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=A,D.numLightProbes=L,n.version=cg++)}function c(l,h){let u=0,f=0,d=0,v=0,_=0,g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function of(i){let e=new ug(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function fg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new of(i),e.set(r,[o])):s>=a.length?(o=new of(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dg=`void main() {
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
}`;function mg(i,e,t){let n=new Zr,r=new Me,s=new Me,a=new qt,o=new Ei({depthPacking:gr}),c=new co,l={},h=t.maxTextureSize,u={[Mi]:un,[un]:Mi,[tn]:tn},f=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:dg,fragmentShader:pg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Zt;v.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(C,L,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ai),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let N=p!==ci&&this.type===ci,k=p===ci&&this.type!==ci;for(let H=0,X=C.length;H<X;H++){let B=C[H],Z=B.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let re=Z.getFrameExtents();if(r.multiply(re),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,Z.mapSize.y=s.y)),Z.map===null||N===!0||k===!0){let Ue=this.type!==ci?{minFilter:Ln,magFilter:Ln}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Hn(r.x,r.y,Ue),Z.map.texture.name=B.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let ue=Z.getViewportCount();for(let Ue=0;Ue<ue;Ue++){let te=Z.getViewport(Ue);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),G.viewport(a),Z.updateMatrices(B,Ue),n=Z.getFrustum(),x(L,D,Z.camera,B,this.type)}Z.isPointLightShadow!==!0&&this.type===ci&&S(Z,D),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,T,R)};function S(C,L){let D=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Hn(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,D,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,D,d,_,null)}function M(C,L,D,y){let T=null,R=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)T=R;else if(T=D.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let G=T.uuid,N=L.uuid,k=l[G];k===void 0&&(k={},l[G]=k);let H=k[N];H===void 0&&(H=T.clone(),k[N]=H,L.addEventListener("dispose",A)),T=H}if(T.visible=L.visible,T.wireframe=L.wireframe,y===ci?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:u[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let G=i.properties.get(T);G.light=D}return T}function x(C,L,D,y,T){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===ci)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let N=e.update(C),k=C.material;if(Array.isArray(k)){let H=N.groups;for(let X=0,B=H.length;X<B;X++){let Z=H[X],re=k[Z.materialIndex];if(re&&re.visible){let ue=M(C,re,y,T);C.onBeforeShadow(i,C,L,D,N,ue,Z),i.renderBufferDirect(D,null,N,ue,C,Z),C.onAfterShadow(i,C,L,D,N,ue,Z)}}}else if(k.visible){let H=M(C,k,y,T);C.onBeforeShadow(i,C,L,D,N,H,null),i.renderBufferDirect(D,null,N,H,C,null),C.onAfterShadow(i,C,L,D,N,H,null)}}let G=C.children;for(let N=0,k=G.length;N<k;N++)x(G[N],L,D,y,T)}function A(C){C.target.removeEventListener("dispose",A);for(let D in l){let y=l[D],T=C.target.uuid;T in y&&(y[T].dispose(),delete y[T])}}}var gg={[So]:bo,[wo]:Eo,[To]:Ao,[sr]:Co,[bo]:So,[Eo]:wo,[Ao]:To,[Co]:sr};function vg(i,e){function t(){let z=!1,Ee=new qt,ze=null,it=new qt(0,0,0,0);return{setMask:function(Te){ze!==Te&&!z&&(i.colorMask(Te,Te,Te,Te),ze=Te)},setLocked:function(Te){z=Te},setClear:function(Te,le,m,W,$){$===!0&&(Te*=W,le*=W,m*=W),Ee.set(Te,le,m,W),it.equals(Ee)===!1&&(i.clearColor(Te,le,m,W),it.copy(Ee))},reset:function(){z=!1,ze=null,it.set(-1,0,0,0)}}}function n(){let z=!1,Ee=!1,ze=null,it=null,Te=null;return{setReversed:function(le){if(Ee!==le){let m=e.get("EXT_clip_control");le?m.clipControlEXT(m.LOWER_LEFT_EXT,m.ZERO_TO_ONE_EXT):m.clipControlEXT(m.LOWER_LEFT_EXT,m.NEGATIVE_ONE_TO_ONE_EXT),Ee=le;let W=Te;Te=null,this.setClear(W)}},getReversed:function(){return Ee},setTest:function(le){le?K(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(le){ze!==le&&!z&&(i.depthMask(le),ze=le)},setFunc:function(le){if(Ee&&(le=gg[le]),it!==le){switch(le){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=le}},setLocked:function(le){z=le},setClear:function(le){Te!==le&&(Ee&&(le=1-le),i.clearDepth(le),Te=le)},reset:function(){z=!1,ze=null,it=null,Te=null,Ee=!1}}}function r(){let z=!1,Ee=null,ze=null,it=null,Te=null,le=null,m=null,W=null,$=null;return{setTest:function(ee){z||(ee?K(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(ee){Ee!==ee&&!z&&(i.stencilMask(ee),Ee=ee)},setFunc:function(ee,ce,J){(ze!==ee||it!==ce||Te!==J)&&(i.stencilFunc(ee,ce,J),ze=ee,it=ce,Te=J)},setOp:function(ee,ce,J){(le!==ee||m!==ce||W!==J)&&(i.stencilOp(ee,ce,J),le=ee,m=ce,W=J)},setLocked:function(ee){z=ee},setClear:function(ee){$!==ee&&(i.clearStencil(ee),$=ee)},reset:function(){z=!1,Ee=null,ze=null,it=null,Te=null,le=null,m=null,W=null,$=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],v=null,_=!1,g=null,p=null,S=null,M=null,x=null,A=null,C=null,L=new rt(0,0,0),D=0,y=!1,T=null,R=null,G=null,N=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,B=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=B>=1):Z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=B>=2);let re=null,ue={},Ue=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),me=new qt().fromArray(Ue),Ge=new qt().fromArray(te);function se(z,Ee,ze,it){let Te=new Uint8Array(4),le=i.createTexture();i.bindTexture(z,le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let m=0;m<ze;m++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Ee+m,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return le}let Y={};Y[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(sr),ie(!1),ae(xc),K(i.CULL_FACE),fe(Ai);function K(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ye(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function tt(z,Ee){return u[z]!==Ee?(i.bindFramebuffer(z,Ee),u[z]=Ee,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function $e(z,Ee){let ze=d,it=!1;if(z){ze=f.get(Ee),ze===void 0&&(ze=[],f.set(Ee,ze));let Te=z.textures;if(ze.length!==Te.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let le=0,m=Te.length;le<m;le++)ze[le]=i.COLOR_ATTACHMENT0+le;ze.length=Te.length,it=!0}}else ze[0]!==i.BACK&&(ze[0]=i.BACK,it=!0);it&&i.drawBuffers(ze)}function xt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let Et={[Xi]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};Et[$h]=i.MIN,Et[Jh]=i.MAX;let I={[Kh]:i.ZERO,[jh]:i.ONE,[eu]:i.SRC_COLOR,[Ha]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(z,Ee,ze,it,Te,le,m,W,$,ee){if(z===Ai){_===!0&&(ye(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),z!==Zh){if(z!==g||ee!==y){if((p!==Xi||x!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,x=Xi),ee)switch(z){case ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,M=null,A=null,C=null,L.set(0,0,0),D=0,g=z,y=ee}return}Te=Te||Ee,le=le||ze,m=m||it,(Ee!==p||Te!==x)&&(i.blendEquationSeparate(Et[Ee],Et[Te]),p=Ee,x=Te),(ze!==S||it!==M||le!==A||m!==C)&&(i.blendFuncSeparate(I[ze],I[it],I[le],I[m]),S=ze,M=it,A=le,C=m),(W.equals(L)===!1||$!==D)&&(i.blendColor(W.r,W.g,W.b,$),L.copy(W),D=$),g=z,y=!1}function oe(z,Ee){z.side===tn?ye(i.CULL_FACE):K(i.CULL_FACE);let ze=z.side===un;Ee&&(ze=!ze),ie(ze),z.blending===ai&&z.transparent===!1?fe(Ai):fe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let it=z.stencilWrite;o.setTest(it),it&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Se(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function ae(z){z!==Xh?(K(i.CULL_FACE),z!==R&&(z===xc?i.cullFace(i.BACK):z===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),R=z}function Oe(z){z!==G&&(X&&i.lineWidth(z),G=z)}function Se(z,Ee,ze){z?(K(i.POLYGON_OFFSET_FILL),(N!==Ee||k!==ze)&&(i.polygonOffset(Ee,ze),N=Ee,k=ze)):ye(i.POLYGON_OFFSET_FILL)}function Be(z){z?K(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function pt(z){z===void 0&&(z=i.TEXTURE0+H-1),re!==z&&(i.activeTexture(z),re=z)}function dt(z,Ee,ze){ze===void 0&&(re===null?ze=i.TEXTURE0+H-1:ze=re);let it=ue[ze];it===void 0&&(it={type:void 0,texture:void 0},ue[ze]=it),(it.type!==z||it.texture!==Ee)&&(re!==ze&&(i.activeTexture(ze),re=ze),i.bindTexture(z,Ee||Y[z]),it.type=z,it.texture=Ee)}function E(){let z=ue[re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(z){me.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),me.copy(z))}function ut(z){Ge.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ge.copy(z))}function ct(z,Ee){let ze=l.get(Ee);ze===void 0&&(ze=new WeakMap,l.set(Ee,ze));let it=ze.get(z);it===void 0&&(it=i.getUniformBlockIndex(Ee,z.name),ze.set(z,it))}function We(z,Ee){let it=l.get(Ee).get(z);c.get(Ee)!==it&&(i.uniformBlockBinding(Ee,it,z.__bindingPointIndex),c.set(Ee,it))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,ue={},u={},f=new WeakMap,d=[],v=null,_=!1,g=null,p=null,S=null,M=null,x=null,A=null,C=null,L=new rt(0,0,0),D=0,y=!1,T=null,R=null,G=null,N=null,k=null,me.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:ye,bindFramebuffer:tt,drawBuffers:$e,useProgram:xt,setBlending:fe,setMaterial:oe,setFlipSided:ie,setCullFace:ae,setLineWidth:Oe,setPolygonOffset:Se,setScissorTest:Be,activeTexture:pt,bindTexture:dt,unbindTexture:E,compressedTexImage2D:b,compressedTexImage3D:q,texImage2D:st,texImage3D:we,updateUBOMapping:ct,uniformBlockBinding:We,texStorage2D:Ne,texStorage3D:at,texSubImage2D:Q,texSubImage3D:pe,compressedTexSubImage2D:j,compressedTexSubImage3D:lt,scissor:Xe,viewport:ut,reset:vt}}function xg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,b){return d?new OffscreenCanvas(E,b):Vr("canvas")}function _(E,b,q){let Q=1,pe=dt(E);if((pe.width>q||pe.height>q)&&(Q=q/Math.max(pe.width,pe.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(Q*pe.width),lt=Math.floor(Q*pe.height);u===void 0&&(u=v(j,lt));let Ne=b?v(j,lt):u;return Ne.width=j,Ne.height=lt,Ne.getContext("2d").drawImage(E,0,0,j,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+j+"x"+lt+")."),Ne}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,q,Q,pe=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=b;if(b===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),b===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let lt=pe?ws:Ut.getTransfer(Q);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=lt===Ht?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(E,b){let q;return E?b===null||b===$i||b===es?q=i.DEPTH24_STENCIL8:b===ti?q=i.DEPTH32F_STENCIL8:b===Kr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===es?q=i.DEPTH_COMPONENT24:b===ti?q=i.DEPTH_COMPONENT32F:b===Kr&&(q=i.DEPTH_COMPONENT16),q}function A(E,b){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ln&&E.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function C(E){let b=E.target;b.removeEventListener("dispose",C),D(b),b.isVideoTexture&&h.delete(b)}function L(E){let b=E.target;b.removeEventListener("dispose",L),T(b)}function D(E){let b=n.get(E);if(b.__webglInit===void 0)return;let q=E.source,Q=f.get(q);if(Q){let pe=Q[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&y(E),Object.keys(Q).length===0&&f.delete(q)}n.remove(E)}function y(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let q=E.source,Q=f.get(q);delete Q[b.__cacheKey],a.memory.textures--}function T(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let pe=0;pe<b.__webglFramebuffer[Q].length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[Q][pe]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let q=E.textures;for(let Q=0,pe=q.length;Q<pe;Q++){let j=n.get(q[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(q[Q])}n.remove(E)}let R=0;function G(){R=0}function N(){let E=R;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),R+=1,E}function k(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function H(E,b){let q=n.get(E);if(E.isVideoTexture&&Be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&q.__version!==E.version){let Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,E,b);return}}else E.isExternalTexture&&(q.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function X(E,b){let q=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){Y(q,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function B(E,b){let q=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){Y(q,E,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function Z(E,b){let q=n.get(E);if(E.version>0&&q.__version!==E.version){K(q,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let re={[Si]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},ue={[Ln]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Ue={[Su]:i.NEVER,[Au]:i.ALWAYS,[bu]:i.LESS,[Rc]:i.LEQUAL,[wu]:i.EQUAL,[Eu]:i.GEQUAL,[Tu]:i.GREATER,[Cu]:i.NOTEQUAL};function te(E,b){if(b.type===ti&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===Do||b.magFilter===Ks||b.magFilter===Qi||b.minFilter===Kn||b.minFilter===Do||b.minFilter===Ks||b.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,re[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,re[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,re[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ue[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ln||b.minFilter!==Ks&&b.minFilter!==Qi||b.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function me(E,b){let q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",C));let Q=b.source,pe=f.get(Q);pe===void 0&&(pe={},f.set(Q,pe));let j=k(b);if(j!==E.__cacheKey){pe[j]===void 0&&(pe[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),pe[j].usedTimes++;let lt=pe[E.__cacheKey];lt!==void 0&&(pe[E.__cacheKey].usedTimes--,lt.usedTimes===0&&y(b)),E.__cacheKey=j,E.__webglTexture=pe[j].texture}return q}function Ge(E,b,q){return Math.floor(Math.floor(E/q)/b)}function se(E,b,q,Q){let j=E.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,Q,b.data);else{j.sort((we,Xe)=>we.start-Xe.start);let lt=0;for(let we=1;we<j.length;we++){let Xe=j[lt],ut=j[we],ct=Xe.start+Xe.count,We=Ge(ut.start,b.width,4),vt=Ge(Xe.start,b.width,4);ut.start<=ct+1&&We===vt&&Ge(ut.start+ut.count-1,b.width,4)===We?Xe.count=Math.max(Xe.count,ut.start+ut.count-Xe.start):(++lt,j[lt]=ut)}j.length=lt+1;let Ne=i.getParameter(i.UNPACK_ROW_LENGTH),at=i.getParameter(i.UNPACK_SKIP_PIXELS),st=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let we=0,Xe=j.length;we<Xe;we++){let ut=j[we],ct=Math.floor(ut.start/4),We=Math.ceil(ut.count/4),vt=ct%b.width,z=Math.floor(ct/b.width),Ee=We,ze=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,vt,z,Ee,ze,q,Q,b.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Y(E,b,q){let Q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=i.TEXTURE_3D);let pe=me(E,b),j=b.source;t.bindTexture(Q,E.__webglTexture,i.TEXTURE0+q);let lt=n.get(j);if(j.version!==lt.__version||pe===!0){t.activeTexture(i.TEXTURE0+q);let Ne=Ut.getPrimaries(Ut.workingColorSpace),at=b.colorSpace===Ri?null:Ut.getPrimaries(b.colorSpace),st=b.colorSpace===Ri||Ne===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let we=_(b.image,!1,r.maxTextureSize);we=pt(b,we);let Xe=s.convert(b.format,b.colorSpace),ut=s.convert(b.type),ct=M(b.internalFormat,Xe,ut,b.colorSpace,b.isVideoTexture);te(Q,b);let We,vt=b.mipmaps,z=b.isVideoTexture!==!0,Ee=lt.__version===void 0||pe===!0,ze=j.dataReady,it=A(b,we);if(b.isDepthTexture)ct=x(b.format===ts,b.type),Ee&&(z?t.texStorage2D(i.TEXTURE_2D,1,ct,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,ct,we.width,we.height,0,Xe,ut,null));else if(b.isDataTexture)if(vt.length>0){z&&Ee&&t.texStorage2D(i.TEXTURE_2D,it,ct,vt[0].width,vt[0].height);for(let Te=0,le=vt.length;Te<le;Te++)We=vt[Te],z?ze&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,We.width,We.height,Xe,ut,We.data):t.texImage2D(i.TEXTURE_2D,Te,ct,We.width,We.height,0,Xe,ut,We.data);b.generateMipmaps=!1}else z?(Ee&&t.texStorage2D(i.TEXTURE_2D,it,ct,we.width,we.height),ze&&se(b,we,Xe,ut)):t.texImage2D(i.TEXTURE_2D,0,ct,we.width,we.height,0,Xe,ut,we.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ct,vt[0].width,vt[0].height,we.depth);for(let Te=0,le=vt.length;Te<le;Te++)if(We=vt[Te],b.format!==Xn)if(Xe!==null)if(z){if(ze)if(b.layerUpdates.size>0){let m=Oc(We.width,We.height,b.format,b.type);for(let W of b.layerUpdates){let $=We.data.subarray(W*m/We.data.BYTES_PER_ELEMENT,(W+1)*m/We.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,W,We.width,We.height,1,Xe,$)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,We.width,We.height,we.depth,Xe,We.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,ct,We.width,We.height,we.depth,0,We.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,We.width,We.height,we.depth,Xe,ut,We.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,ct,We.width,We.height,we.depth,0,Xe,ut,We.data)}else{z&&Ee&&t.texStorage2D(i.TEXTURE_2D,it,ct,vt[0].width,vt[0].height);for(let Te=0,le=vt.length;Te<le;Te++)We=vt[Te],b.format!==Xn?Xe!==null?z?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,We.width,We.height,Xe,We.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,ct,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ze&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,We.width,We.height,Xe,ut,We.data):t.texImage2D(i.TEXTURE_2D,Te,ct,We.width,We.height,0,Xe,ut,We.data)}else if(b.isDataArrayTexture)if(z){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ct,we.width,we.height,we.depth),ze)if(b.layerUpdates.size>0){let Te=Oc(we.width,we.height,b.format,b.type);for(let le of b.layerUpdates){let m=we.data.subarray(le*Te/we.data.BYTES_PER_ELEMENT,(le+1)*Te/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,we.width,we.height,1,Xe,ut,m)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Xe,ut,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,we.width,we.height,we.depth,0,Xe,ut,we.data);else if(b.isData3DTexture)z?(Ee&&t.texStorage3D(i.TEXTURE_3D,it,ct,we.width,we.height,we.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Xe,ut,we.data)):t.texImage3D(i.TEXTURE_3D,0,ct,we.width,we.height,we.depth,0,Xe,ut,we.data);else if(b.isFramebufferTexture){if(Ee)if(z)t.texStorage2D(i.TEXTURE_2D,it,ct,we.width,we.height);else{let Te=we.width,le=we.height;for(let m=0;m<it;m++)t.texImage2D(i.TEXTURE_2D,m,ct,Te,le,0,Xe,ut,null),Te>>=1,le>>=1}}else if(vt.length>0){if(z&&Ee){let Te=dt(vt[0]);t.texStorage2D(i.TEXTURE_2D,it,ct,Te.width,Te.height)}for(let Te=0,le=vt.length;Te<le;Te++)We=vt[Te],z?ze&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Xe,ut,We):t.texImage2D(i.TEXTURE_2D,Te,ct,Xe,ut,We);b.generateMipmaps=!1}else if(z){if(Ee){let Te=dt(we);t.texStorage2D(i.TEXTURE_2D,it,ct,Te.width,Te.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,ut,we)}else t.texImage2D(i.TEXTURE_2D,0,ct,Xe,ut,we);g(b)&&p(Q),lt.__version=j.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function K(E,b,q){if(b.image.length!==6)return;let Q=me(E,b),pe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+q);let j=n.get(pe);if(pe.version!==j.__version||Q===!0){t.activeTexture(i.TEXTURE0+q);let lt=Ut.getPrimaries(Ut.workingColorSpace),Ne=b.colorSpace===Ri?null:Ut.getPrimaries(b.colorSpace),at=b.colorSpace===Ri||lt===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let st=b.isCompressedTexture||b.image[0].isCompressedTexture,we=b.image[0]&&b.image[0].isDataTexture,Xe=[];for(let le=0;le<6;le++)!st&&!we?Xe[le]=_(b.image[le],!0,r.maxCubemapSize):Xe[le]=we?b.image[le].image:b.image[le],Xe[le]=pt(b,Xe[le]);let ut=Xe[0],ct=s.convert(b.format,b.colorSpace),We=s.convert(b.type),vt=M(b.internalFormat,ct,We,b.colorSpace),z=b.isVideoTexture!==!0,Ee=j.__version===void 0||Q===!0,ze=pe.dataReady,it=A(b,ut);te(i.TEXTURE_CUBE_MAP,b);let Te;if(st){z&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,vt,ut.width,ut.height);for(let le=0;le<6;le++){Te=Xe[le].mipmaps;for(let m=0;m<Te.length;m++){let W=Te[m];b.format!==Xn?ct!==null?z?ze&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m,0,0,W.width,W.height,ct,W.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m,vt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m,0,0,W.width,W.height,ct,We,W.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m,vt,W.width,W.height,0,ct,We,W.data)}}}else{if(Te=b.mipmaps,z&&Ee){Te.length>0&&it++;let le=dt(Xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,vt,le.width,le.height)}for(let le=0;le<6;le++)if(we){z?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Xe[le].width,Xe[le].height,ct,We,Xe[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,vt,Xe[le].width,Xe[le].height,0,ct,We,Xe[le].data);for(let m=0;m<Te.length;m++){let $=Te[m].image[le].image;z?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m+1,0,0,$.width,$.height,ct,We,$.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m+1,vt,$.width,$.height,0,ct,We,$.data)}}else{z?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ct,We,Xe[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,vt,ct,We,Xe[le]);for(let m=0;m<Te.length;m++){let W=Te[m];z?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m+1,0,0,ct,We,W.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,m+1,vt,ct,We,W.image[le])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=pe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ye(E,b,q,Q,pe,j){let lt=s.convert(q.format,q.colorSpace),Ne=s.convert(q.type),at=M(q.internalFormat,lt,Ne,q.colorSpace),st=n.get(b),we=n.get(q);if(we.__renderTarget=b,!st.__hasExternalTextures){let Xe=Math.max(1,b.width>>j),ut=Math.max(1,b.height>>j);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,j,at,Xe,ut,b.depth,0,lt,Ne,null):t.texImage2D(pe,j,at,Xe,ut,0,lt,Ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Se(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,pe,we.__webglTexture,0,Oe(b)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,pe,we.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(E,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let Q=b.depthTexture,pe=Q&&Q.isDepthTexture?Q.type:null,j=x(b.stencilBuffer,pe),lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=Oe(b);Se(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,j,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,E)}else{let Q=b.textures;for(let pe=0;pe<Q.length;pe++){let j=Q[pe],lt=s.convert(j.format,j.colorSpace),Ne=s.convert(j.type),at=M(j.internalFormat,lt,Ne,j.colorSpace),st=Oe(b);q&&Se(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,at,b.width,b.height):Se(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);let pe=Q.__webglTexture,j=Oe(b);if(b.depthTexture.format===kr)Se(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(b.depthTexture.format===ts)Se(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function xt(E){let b=n.get(E),q=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){let pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",pe)};Q.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=Q}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=E.texture.mipmaps;Q&&Q.length>0?$e(b.__webglFramebuffer[0],E):$e(b.__webglFramebuffer,E)}else if(q){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=i.createRenderbuffer(),tt(b.__webglDepthbuffer[Q],E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,j)}}else{let Q=E.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),tt(b.__webglDepthbuffer,E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(E,b,q){let Q=n.get(E);b!==void 0&&ye(Q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&xt(E)}function I(E){let b=E.texture,q=n.get(E),Q=n.get(b);E.addEventListener("dispose",L);let pe=E.textures,j=E.isWebGLCubeRenderTarget===!0,lt=pe.length>1;if(lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=b.version,a.memory.textures++),j){q.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer[Ne]=[];for(let at=0;at<b.mipmaps.length;at++)q.__webglFramebuffer[Ne][at]=i.createFramebuffer()}else q.__webglFramebuffer[Ne]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ne=0;Ne<b.mipmaps.length;Ne++)q.__webglFramebuffer[Ne]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(lt)for(let Ne=0,at=pe.length;Ne<at;Ne++){let st=n.get(pe[Ne]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Se(E)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ne=0;Ne<pe.length;Ne++){let at=pe[Ne];q.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Ne]);let st=s.convert(at.format,at.colorSpace),we=s.convert(at.type),Xe=M(at.internalFormat,st,we,at.colorSpace,E.isXRRenderTarget===!0),ut=Oe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Xe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,q.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(q.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),te(i.TEXTURE_CUBE_MAP,b);for(let Ne=0;Ne<6;Ne++)if(b.mipmaps&&b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)ye(q.__webglFramebuffer[Ne][at],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at);else ye(q.__webglFramebuffer[Ne],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(lt){for(let Ne=0,at=pe.length;Ne<at;Ne++){let st=pe[Ne],we=n.get(st),Xe=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Xe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Xe,we.__webglTexture),te(Xe,st),ye(q.__webglFramebuffer,E,st,i.COLOR_ATTACHMENT0+Ne,Xe,0),g(st)&&p(Xe)}t.unbindTexture()}else{let Ne=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ne=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,Q.__webglTexture),te(Ne,b),b.mipmaps&&b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)ye(q.__webglFramebuffer[at],E,b,i.COLOR_ATTACHMENT0,Ne,at);else ye(q.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,Ne,0);g(b)&&p(Ne),t.unbindTexture()}E.depthBuffer&&xt(E)}function fe(E){let b=E.textures;for(let q=0,Q=b.length;q<Q;q++){let pe=b[q];if(g(pe)){let j=S(E),lt=n.get(pe).__webglTexture;t.bindTexture(j,lt),p(j),t.unbindTexture()}}}let oe=[],ie=[];function ae(E){if(E.samples>0){if(Se(E)===!1){let b=E.textures,q=E.width,Q=E.height,pe=i.COLOR_BUFFER_BIT,j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(E),Ne=b.length>1;if(Ne)for(let st=0;st<b.length;st++)t.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let at=E.texture.mipmaps;at&&at.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let st=0;st<b.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[st]);let we=n.get(b[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,q,Q,0,0,q,Q,pe,i.NEAREST),c===!0&&(oe.length=0,ie.length=0,oe.push(i.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.resolveDepthBuffer===!1&&(oe.push(j),ie.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let st=0;st<b.length;st++){t.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,lt.__webglColorRenderbuffer[st]);let we=n.get(b[st]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Oe(E){return Math.min(r.maxSamples,E.samples)}function Se(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Be(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function pt(E,b){let q=E.colorSpace,Q=E.format,pe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||q!==ar&&q!==Ri&&(Ut.getTransfer(q)===Ht?(Q!==Xn||pe!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),b}function dt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=G,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=B,this.setTextureCube=Z,this.rebindTextures=Et,this.setupRenderTarget=I,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Se}function _g(i,e){function t(n,r=Ri){let s,a=Ut.getTransfer(r);if(n===zn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===wc)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===jr)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Ac)return i.RGB;if(n===Xn)return i.RGBA;if(n===kr)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Lc)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===js||n===ea||n===ta||n===na)if(a===Ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Go||n===Ho||n===Wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Zo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xo||n===qo)return a===Ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Qo||n===$o||n===Jo||n===Ko||n===jo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yo)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ll)return a===Ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yg=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ds(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:yg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends bi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,v=null,_=typeof XRWebGLBinding<"u",g=new $c,p={},S=t.getContextAttributes(),M=null,x=null,A=[],C=[],L=new Me,D=null,y=new Mn;y.viewport=new qt;let T=new Mn;T.viewport=new qt;let R=[y,T],G=new yo,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=A[Y];return K===void 0&&(K=new qr,A[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=A[Y];return K===void 0&&(K=new qr,A[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=A[Y];return K===void 0&&(K=new qr,A[Y]=K),K.getHandSpace()};function H(Y){let K=C.indexOf(Y.inputSource);if(K===-1)return;let ye=A[K];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,l||a),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",B);for(let Y=0;Y<A.length;Y++){let K=C[Y];K!==null&&(C[Y]=null,A[Y].disconnect(K))}N=null,k=null,g.reset();for(let Y in p)delete p[Y];e.setRenderTarget(M),d=null,f=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",X),r.addEventListener("inputsourceschange",B),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,tt=null,$e=null;S.depth&&($e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=S.stencil?ts:kr,tt=S.stencil?es:$i);let xt={colorFormat:t.RGBA8,depthFormat:$e,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(xt),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Hn(f.textureWidth,f.textureHeight,{format:Xn,type:zn,depthTexture:new Ps(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Hn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Y){for(let K=0;K<Y.removed.length;K++){let ye=Y.removed[K],tt=C.indexOf(ye);tt>=0&&(C[tt]=null,A[tt].disconnect(ye))}for(let K=0;K<Y.added.length;K++){let ye=Y.added[K],tt=C.indexOf(ye);if(tt===-1){for(let xt=0;xt<A.length;xt++)if(xt>=C.length){C.push(ye),tt=xt;break}else if(C[xt]===null){C[xt]=ye,tt=xt;break}if(tt===-1)break}let $e=A[tt];$e&&$e.connect(ye)}}let Z=new O,re=new O;function ue(Y,K,ye){Z.setFromMatrixPosition(K.matrixWorld),re.setFromMatrixPosition(ye.matrixWorld);let tt=Z.distanceTo(re),$e=K.projectionMatrix.elements,xt=ye.projectionMatrix.elements,Et=$e[14]/($e[10]-1),I=$e[14]/($e[10]+1),fe=($e[9]+1)/$e[5],oe=($e[9]-1)/$e[5],ie=($e[8]-1)/$e[0],ae=(xt[8]+1)/xt[0],Oe=Et*ie,Se=Et*ae,Be=tt/(-ie+ae),pt=Be*-ie;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(pt),Y.translateZ(Be),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),$e[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let dt=Et+Be,E=I+Be,b=Oe-pt,q=Se+(tt-pt),Q=fe*I/E*dt,pe=oe*I/E*dt;Y.projectionMatrix.makePerspective(b,q,Q,pe,dt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ue(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let K=Y.near,ye=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),G.near=T.near=y.near=K,G.far=T.far=y.far=ye,(N!==G.near||k!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),N=G.near,k=G.far),G.layers.mask=Y.layers.mask|6,y.layers.mask=G.layers.mask&3,T.layers.mask=G.layers.mask&5;let tt=Y.parent,$e=G.cameras;Ue(G,tt);for(let xt=0;xt<$e.length;xt++)Ue($e[xt],tt);$e.length===2?ue(G,y,T):G.projectionMatrix.copy(y.projectionMatrix),te(Y,G,tt)};function te(Y,K,ye){ye===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Za*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(Y){return p[Y]};let me=null;function Ge(Y,K){if(h=K.getViewerPose(l||a),v=K,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let tt=!1;ye.length!==G.cameras.length&&(G.cameras.length=0,tt=!0);for(let I=0;I<ye.length;I++){let fe=ye[I],oe=null;if(d!==null)oe=d.getViewport(fe);else{let ae=u.getViewSubImage(f,fe);oe=ae.viewport,I===0&&(e.setRenderTargetTextures(x,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(x))}let ie=R[I];ie===void 0&&(ie=new Mn,ie.layers.enable(I),ie.viewport=new qt,R[I]=ie),ie.matrix.fromArray(fe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(fe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(oe.x,oe.y,oe.width,oe.height),I===0&&(G.matrix.copy(ie.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),tt===!0&&G.cameras.push(ie)}let $e=r.enabledFeatures;if($e&&$e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let I=u.getDepthInformation(ye[0]);I&&I.isValid&&I.texture&&g.init(I,r.renderState)}if($e&&$e.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ye.length;I++){let fe=ye[I].camera;if(fe){let oe=p[fe];oe||(oe=new Ds,p[fe]=oe);let ie=u.getCameraImage(fe);oe.sourceTexture=ie}}}}for(let ye=0;ye<A.length;ye++){let tt=C[ye],$e=A[ye];tt!==null&&$e!==void 0&&$e.update(tt,K,l||a)}me&&me(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let se=new lf;se.setAnimationLoop(Ge),this.setAnimationLoop=function(Y){me=Y},this.dispose=function(){}}},_r=new on,Sg=new Pt;function bg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,S,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),v(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),M=S.envMap,x=S.envMapRotation;M&&(g.envMap.value=M,_r.copy(x),_r.x*=-1,_r.y*=-1,_r.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),g.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(_r)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function wg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let x=M.program;n.uniformBlockBinding(S,x)}function l(S,M){let x=r[S.id];x===void 0&&(v(S),x=h(S),r[S.id]=x,S.addEventListener("dispose",g));let A=M.program;n.updateUBOMapping(S,A);let C=e.render.frame;s[S.id]!==C&&(f(S),s[S.id]=C)}function h(S){let M=u();S.__bindingPointIndex=M;let x=i.createBuffer(),A=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=r[S.id],x=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,L=x.length;C<L;C++){let D=Array.isArray(x[C])?x[C]:[x[C]];for(let y=0,T=D.length;y<T;y++){let R=D[y];if(d(R,C,y,A)===!0){let G=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],k=0;for(let H=0;H<N.length;H++){let X=N[H],B=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,G+k,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,x,A){let C=S.value,L=M+"_"+x;if(A[L]===void 0)return typeof C=="number"||typeof C=="boolean"?A[L]=C:A[L]=C.clone(),!0;{let D=A[L];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return A[L]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function v(S){let M=S.uniforms,x=0,A=16;for(let L=0,D=M.length;L<D;L++){let y=Array.isArray(M[L])?M[L]:[M[L]];for(let T=0,R=y.length;T<R;T++){let G=y[T],N=Array.isArray(G.value)?G.value:[G.value];for(let k=0,H=N.length;k<H;k++){let X=N[k],B=_(X),Z=x%A,re=Z%B.boundary,ue=Z+re;x+=re,ue!==0&&A-ue<B.storage&&(x+=A-ue),G.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=B.storage}}}let C=x%A;return C>0&&(x+=A-C),S.__size=x,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var _l=class{constructor(e={}){let{canvas:t=Lu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=Vt;let C=0,L=0,D=null,y=-1,T=null,R=new qt,G=new qt,N=null,k=new rt(0),H=0,X=t.width,B=t.height,Z=1,re=null,ue=null,Ue=new qt(0,0,X,B),te=new qt(0,0,X,B),me=!1,Ge=new Zr,se=!1,Y=!1,K=new Pt,ye=new O,tt=new qt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Et(){return D===null?Z:1}let I=n;function fe(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Te,!1),I===null){let U="webgl2";if(I=fe(U,w),I===null)throw fe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let oe,ie,ae,Oe,Se,Be,pt,dt,E,b,q,Q,pe,j,lt,Ne,at,st,we,Xe,ut,ct,We,vt;function z(){oe=new Gm(I),oe.init(),ct=new _g(I,oe),ie=new Nm(I,oe,e,ct),ae=new vg(I,oe),ie.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Oe=new Xm(I),Se=new rg,Be=new xg(I,oe,ae,Se,ie,ct,Oe),pt=new Om(x),dt=new Vm(x),E=new Jd(I),We=new Dm(I,E),b=new Hm(I,E,Oe,We),q=new Zm(I,b,E,Oe),we=new qm(I,ie,Be),Ne=new Fm(Se),Q=new ig(x,pt,dt,oe,ie,We,Ne),pe=new bg(x,Se),j=new ag,lt=new fg(oe),st=new Pm(x,pt,dt,ae,q,d,c),at=new mg(x,q,ie),vt=new wg(I,Oe,ie,ae),Xe=new Um(I,oe,Oe),ut=new Wm(I,oe,Oe),Oe.programs=Q.programs,x.capabilities=ie,x.extensions=oe,x.properties=Se,x.renderLists=j,x.shadowMap=at,x.state=ae,x.info=Oe}z();let Ee=new Jc(x,I);this.xr=Ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(X,B,!1))},this.getSize=function(w){return w.set(X,B)},this.setSize=function(w,U,V=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,B=U,t.width=Math.floor(w*Z),t.height=Math.floor(U*Z),V===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(X*Z,B*Z).floor()},this.setDrawingBufferSize=function(w,U,V){X=w,B=U,Z=V,t.width=Math.floor(w*V),t.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,U,V,F){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,U,V,F),ae.viewport(R.copy(Ue).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,U,V,F){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,U,V,F),ae.scissor(G.copy(te).multiplyScalar(Z).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(w){ae.setScissorTest(me=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){ue=w},this.getClearColor=function(w){return w.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,V=!0){let F=0;if(w){let P=!1;if(D!==null){let ne=D.texture.format;P=ne===ko||ne===zo||ne===Bo}if(P){let ne=D.texture.type,de=ne===zn||ne===$i||ne===Kr||ne===es||ne===No||ne===Fo,Ce=st.getClearColor(),Le=st.getClearAlpha(),Qe=Ce.r,Ke=Ce.g,et=Ce.b;de?(v[0]=Qe,v[1]=Ke,v[2]=et,v[3]=Le,I.clearBufferuiv(I.COLOR,0,v)):(_[0]=Qe,_[1]=Ke,_[2]=et,_[3]=Le,I.clearBufferiv(I.COLOR,0,_))}else F|=I.COLOR_BUFFER_BIT}U&&(F|=I.DEPTH_BUFFER_BIT),V&&(F|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),st.dispose(),j.dispose(),lt.dispose(),Se.dispose(),pt.dispose(),dt.dispose(),q.dispose(),We.dispose(),vt.dispose(),Q.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",J),Ee.removeEventListener("sessionend",xe),Re.stop()};function ze(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=Oe.autoReset,U=at.enabled,V=at.autoUpdate,F=at.needsUpdate,P=at.type;z(),Oe.autoReset=w,at.enabled=U,at.autoUpdate=V,at.needsUpdate=F,at.type=P}function Te(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){let U=w.target;U.removeEventListener("dispose",le),m(U)}function m(w){W(w),Se.remove(w)}function W(w){let U=Se.get(w).programs;U!==void 0&&(U.forEach(function(V){Q.releaseProgram(V)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,F,P,ne){U===null&&(U=$e);let de=P.isMesh&&P.matrixWorld.determinant()<0,Ce=_e(w,U,V,F,P);ae.setMaterial(F,de);let Le=V.index,Qe=1;if(F.wireframe===!0){if(Le=b.getWireframeAttribute(V),Le===void 0)return;Qe=2}let Ke=V.drawRange,et=V.attributes.position,wt=Ke.start*Qe,At=(Ke.start+Ke.count)*Qe;ne!==null&&(wt=Math.max(wt,ne.start*Qe),At=Math.min(At,(ne.start+ne.count)*Qe)),Le!==null?(wt=Math.max(wt,0),At=Math.min(At,Le.count)):et!=null&&(wt=Math.max(wt,0),At=Math.min(At,et.count));let De=At-wt;if(De<0||De===1/0)return;We.setup(P,F,Ce,V,Le);let ht,He=Xe;if(Le!==null&&(ht=E.get(Le),He=ut,He.setIndex(ht)),P.isMesh)F.wireframe===!0?(ae.setLineWidth(F.wireframeLinewidth*Et()),He.setMode(I.LINES)):He.setMode(I.TRIANGLES);else if(P.isLine){let Ve=F.linewidth;Ve===void 0&&(Ve=1),ae.setLineWidth(Ve*Et()),P.isLineSegments?He.setMode(I.LINES):P.isLineLoop?He.setMode(I.LINE_LOOP):He.setMode(I.LINE_STRIP)}else P.isPoints?He.setMode(I.POINTS):P.isSprite&&He.setMode(I.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))He.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Ve=P._multiDrawStarts,gt=P._multiDrawCounts,nt=P._multiDrawCount,Lt=Le?E.get(Le).bytesPerElement:1,Qt=Se.get(F).currentProgram.getUniforms();for(let Gt=0;Gt<nt;Gt++)Qt.setValue(I,"_gl_DrawID",Gt),He.render(Ve[Gt]/Lt,gt[Gt])}else if(P.isInstancedMesh)He.renderInstances(wt,De,P.count);else if(V.isInstancedBufferGeometry){let Ve=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,gt=Math.min(V.instanceCount,Ve);He.renderInstances(wt,De,gt)}else He.render(wt,De)};function $(w,U,V){w.transparent===!0&&w.side===tn&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,Ae(w,U,V),w.side=Mi,w.needsUpdate=!0,Ae(w,U,V),w.side=tn):Ae(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),p=lt.get(V),p.init(U),M.push(p),V.traverseVisible(function(P){P.isLight&&P.layers.test(U.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),w!==V&&w.traverseVisible(function(P){P.isLight&&P.layers.test(U.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),p.setupLights();let F=new Set;return w.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let ne=P.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){let Ce=ne[de];$(Ce,V,P),F.add(Ce)}else $(ne,V,P),F.add(ne)}),p=M.pop(),F},this.compileAsync=function(w,U,V=null){let F=this.compile(w,U,V);return new Promise(P=>{function ne(){if(F.forEach(function(de){Se.get(de).currentProgram.isReady()&&F.delete(de)}),F.size===0){P(w);return}setTimeout(ne,10)}oe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let ee=null;function ce(w){ee&&ee(w)}function J(){Re.stop()}function xe(){Re.start()}let Re=new lf;Re.setAnimationLoop(ce),typeof self<"u"&&Re.setContext(self),this.setAnimationLoop=function(w){ee=w,Ee.setAnimationLoop(w),w===null?Re.stop():Re.start()},Ee.addEventListener("sessionstart",J),Ee.addEventListener("sessionend",xe),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(U),U=Ee.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,U,D),p=lt.get(w,M.length),p.init(U),M.push(p),K.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ge.setFromProjectionMatrix(K,Jn,U.reversedDepth),Y=this.localClippingEnabled,se=Ne.init(this.clippingPlanes,Y),g=j.get(w,S.length),g.init(),S.push(g),Ee.enabled===!0&&Ee.isPresenting===!0){let ne=x.xr.getDepthSensingMesh();ne!==null&&he(ne,U,-1/0,x.sortObjects)}he(w,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(re,ue),xt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,xt&&st.addToRenderList(g,w),this.info.render.frame++,se===!0&&Ne.beginShadows();let V=p.state.shadowsArray;at.render(V,w,U),se===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=g.opaque,P=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ne=U.cameras;if(P.length>0)for(let de=0,Ce=ne.length;de<Ce;de++){let Le=ne[de];ke(F,P,w,Le)}xt&&st.render(w);for(let de=0,Ce=ne.length;de<Ce;de++){let Le=ne[de];qe(g,w,Le,Le.viewport)}}else P.length>0&&ke(F,P,w,U),xt&&st.render(w),qe(g,w,U);D!==null&&L===0&&(Be.updateMultisampleRenderTarget(D),Be.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(x,w,U),We.resetDefaultState(),y=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&Ne.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function he(w,U,V,F){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ge.intersectsSprite(w)){F&&tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);let de=q.update(w),Ce=w.material;Ce.visible&&g.push(w,de,Ce,V,tt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ge.intersectsObject(w))){let de=q.update(w),Ce=w.material;if(F&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),tt.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),tt.copy(de.boundingSphere.center)),tt.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(Ce)){let Le=de.groups;for(let Qe=0,Ke=Le.length;Qe<Ke;Qe++){let et=Le[Qe],wt=Ce[et.materialIndex];wt&&wt.visible&&g.push(w,de,wt,V,tt.z,et)}}else Ce.visible&&g.push(w,de,Ce,V,tt.z,null)}}let ne=w.children;for(let de=0,Ce=ne.length;de<Ce;de++)he(ne[de],U,V,F)}function qe(w,U,V,F){let P=w.opaque,ne=w.transmissive,de=w.transparent;p.setupLightsView(V),se===!0&&Ne.setGlobalState(x.clippingPlanes,V),F&&ae.viewport(R.copy(F)),P.length>0&&ve(P,U,V),ne.length>0&&ve(ne,U,V),de.length>0&&ve(de,U,V),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ke(w,U,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[F.id]===void 0&&(p.state.transmissionRenderTarget[F.id]=new Hn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?jr:zn,minFilter:Qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let ne=p.state.transmissionRenderTarget[F.id],de=F.viewport||R;ne.setSize(de.z*x.transmissionResolutionScale,de.w*x.transmissionResolutionScale);let Ce=x.getRenderTarget(),Le=x.getActiveCubeFace(),Qe=x.getActiveMipmapLevel();x.setRenderTarget(ne),x.getClearColor(k),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),xt&&st.render(V);let Ke=x.toneMapping;x.toneMapping=Li;let et=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),p.setupLightsView(F),se===!0&&Ne.setGlobalState(x.clippingPlanes,F),ve(w,V,F),Be.updateMultisampleRenderTarget(ne),Be.updateRenderTargetMipmap(ne),oe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let At=0,De=U.length;At<De;At++){let ht=U[At],He=ht.object,Ve=ht.geometry,gt=ht.material,nt=ht.group;if(gt.side===tn&&He.layers.test(F.layers)){let Lt=gt.side;gt.side=un,gt.needsUpdate=!0,Fe(He,V,F,Ve,gt,nt),gt.side=Lt,gt.needsUpdate=!0,wt=!0}}wt===!0&&(Be.updateMultisampleRenderTarget(ne),Be.updateRenderTargetMipmap(ne))}x.setRenderTarget(Ce,Le,Qe),x.setClearColor(k,H),et!==void 0&&(F.viewport=et),x.toneMapping=Ke}function ve(w,U,V){let F=U.isScene===!0?U.overrideMaterial:null;for(let P=0,ne=w.length;P<ne;P++){let de=w[P],Ce=de.object,Le=de.geometry,Qe=de.group,Ke=de.material;Ke.allowOverride===!0&&F!==null&&(Ke=F),Ce.layers.test(V.layers)&&Fe(Ce,U,V,Le,Ke,Qe)}}function Fe(w,U,V,F,P,ne){w.onBeforeRender(x,U,V,F,P,ne),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),P.onBeforeRender(x,U,V,F,w,ne),P.transparent===!0&&P.side===tn&&P.forceSinglePass===!1?(P.side=un,P.needsUpdate=!0,x.renderBufferDirect(V,U,F,P,w,ne),P.side=Mi,P.needsUpdate=!0,x.renderBufferDirect(V,U,F,P,w,ne),P.side=tn):x.renderBufferDirect(V,U,F,P,w,ne),w.onAfterRender(x,U,V,F,P,ne)}function Ae(w,U,V){U.isScene!==!0&&(U=$e);let F=Se.get(w),P=p.state.lights,ne=p.state.shadowsArray,de=P.state.version,Ce=Q.getParameters(w,P.state,ne,U,V),Le=Q.getProgramCacheKey(Ce),Qe=F.programs;F.environment=w.isMeshStandardMaterial?U.environment:null,F.fog=U.fog,F.envMap=(w.isMeshStandardMaterial?dt:pt).get(w.envMap||F.environment),F.envMapRotation=F.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Qe===void 0&&(w.addEventListener("dispose",le),Qe=new Map,F.programs=Qe);let Ke=Qe.get(Le);if(Ke!==void 0){if(F.currentProgram===Ke&&F.lightsStateVersion===de)return Ie(w,Ce),Ke}else Ce.uniforms=Q.getUniforms(w),w.onBeforeCompile(Ce,x),Ke=Q.acquireProgram(Ce,Le),Qe.set(Le,Ke),F.uniforms=Ce.uniforms;let et=F.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(et.clippingPlanes=Ne.uniform),Ie(w,Ce),F.needsLights=je(w),F.lightsStateVersion=de,F.needsLights&&(et.ambientLightColor.value=P.state.ambient,et.lightProbe.value=P.state.probe,et.directionalLights.value=P.state.directional,et.directionalLightShadows.value=P.state.directionalShadow,et.spotLights.value=P.state.spot,et.spotLightShadows.value=P.state.spotShadow,et.rectAreaLights.value=P.state.rectArea,et.ltc_1.value=P.state.rectAreaLTC1,et.ltc_2.value=P.state.rectAreaLTC2,et.pointLights.value=P.state.point,et.pointLightShadows.value=P.state.pointShadow,et.hemisphereLights.value=P.state.hemi,et.directionalShadowMap.value=P.state.directionalShadowMap,et.directionalShadowMatrix.value=P.state.directionalShadowMatrix,et.spotShadowMap.value=P.state.spotShadowMap,et.spotLightMatrix.value=P.state.spotLightMatrix,et.spotLightMap.value=P.state.spotLightMap,et.pointShadowMap.value=P.state.pointShadowMap,et.pointShadowMatrix.value=P.state.pointShadowMatrix),F.currentProgram=Ke,F.uniformsList=null,Ke}function Pe(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=ss.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Ie(w,U){let V=Se.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function _e(w,U,V,F,P){U.isScene!==!0&&(U=$e),Be.resetTextureUnits();let ne=U.fog,de=F.isMeshStandardMaterial?U.environment:null,Ce=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ar,Le=(F.isMeshStandardMaterial?dt:pt).get(F.envMap||de),Qe=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ke=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),et=!!V.morphAttributes.position,wt=!!V.morphAttributes.normal,At=!!V.morphAttributes.color,De=Li;F.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(De=x.toneMapping);let ht=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,He=ht!==void 0?ht.length:0,Ve=Se.get(F),gt=p.state.lights;if(se===!0&&(Y===!0||w!==T)){let yt=w===T&&F.id===y;Ne.setState(F,w,yt)}let nt=!1;F.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==gt.state.version||Ve.outputColorSpace!==Ce||P.isBatchedMesh&&Ve.batching===!1||!P.isBatchedMesh&&Ve.batching===!0||P.isBatchedMesh&&Ve.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Ve.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Ve.instancing===!1||!P.isInstancedMesh&&Ve.instancing===!0||P.isSkinnedMesh&&Ve.skinning===!1||!P.isSkinnedMesh&&Ve.skinning===!0||P.isInstancedMesh&&Ve.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Ve.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Ve.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Ve.instancingMorph===!1&&P.morphTexture!==null||Ve.envMap!==Le||F.fog===!0&&Ve.fog!==ne||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ne.numPlanes||Ve.numIntersection!==Ne.numIntersection)||Ve.vertexAlphas!==Qe||Ve.vertexTangents!==Ke||Ve.morphTargets!==et||Ve.morphNormals!==wt||Ve.morphColors!==At||Ve.toneMapping!==De||Ve.morphTargetsCount!==He)&&(nt=!0):(nt=!0,Ve.__version=F.version);let Lt=Ve.currentProgram;nt===!0&&(Lt=Ae(F,U,P));let Qt=!1,Gt=!1,jt=!1,_t=Lt.getUniforms(),It=Ve.uniforms;if(ae.useProgram(Lt.program)&&(Qt=!0,Gt=!0,jt=!0),F.id!==y&&(y=F.id,Gt=!0),Qt||T!==w){ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(I,"projectionMatrix",w.projectionMatrix),_t.setValue(I,"viewMatrix",w.matrixWorldInverse);let kt=_t.map.cameraPosition;kt!==void 0&&kt.setValue(I,ye.setFromMatrixPosition(w.matrixWorld)),ie.logarithmicDepthBuffer&&_t.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&_t.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,Gt=!0,jt=!0)}if(P.isSkinnedMesh){_t.setOptional(I,P,"bindMatrix"),_t.setOptional(I,P,"bindMatrixInverse");let yt=P.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),_t.setValue(I,"boneTexture",yt.boneTexture,Be))}P.isBatchedMesh&&(_t.setOptional(I,P,"batchingTexture"),_t.setValue(I,"batchingTexture",P._matricesTexture,Be),_t.setOptional(I,P,"batchingIdTexture"),_t.setValue(I,"batchingIdTexture",P._indirectTexture,Be),_t.setOptional(I,P,"batchingColorTexture"),P._colorsTexture!==null&&_t.setValue(I,"batchingColorTexture",P._colorsTexture,Be));let Tt=V.morphAttributes;if((Tt.position!==void 0||Tt.normal!==void 0||Tt.color!==void 0)&&we.update(P,V,Lt),(Gt||Ve.receiveShadow!==P.receiveShadow)&&(Ve.receiveShadow=P.receiveShadow,_t.setValue(I,"receiveShadow",P.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(It.envMap.value=Le,It.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&U.environment!==null&&(It.envMapIntensity.value=U.environmentIntensity),Gt&&(_t.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&ge(It,jt),ne&&F.fog===!0&&pe.refreshFogUniforms(It,ne),pe.refreshMaterialUniforms(It,F,Z,B,p.state.transmissionRenderTarget[w.id]),ss.upload(I,Pe(Ve),It,Be)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ss.upload(I,Pe(Ve),It,Be),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&_t.setValue(I,"center",P.center),_t.setValue(I,"modelViewMatrix",P.modelViewMatrix),_t.setValue(I,"normalMatrix",P.normalMatrix),_t.setValue(I,"modelMatrix",P.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let yt=F.uniformsGroups;for(let kt=0,di=yt.length;kt<di;kt++){let vn=yt[kt];vt.update(vn,Lt),vt.bind(vn,Lt)}}return Lt}function ge(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function je(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,U,V){let F=Se.get(w);F.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Se.get(w.texture).__webglTexture=U,Se.get(w.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let V=Se.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let be=I.createFramebuffer();this.setRenderTarget=function(w,U=0,V=0){D=w,C=U,L=V;let F=!0,P=null,ne=!1,de=!1;if(w){let Le=Se.get(w);if(Le.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(I.FRAMEBUFFER,null),F=!1;else if(Le.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(Le.__hasExternalTextures)Be.rebindTextures(w,Se.get(w.texture).__webglTexture,Se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(Le.__boundDepthTexture!==et){if(et!==null&&Se.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}let Qe=w.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(de=!0);let Ke=Se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[U])?P=Ke[U][V]:P=Ke[U],ne=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?P=Se.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?P=Ke[V]:P=Ke,R.copy(w.viewport),G.copy(w.scissor),N=w.scissorTest}else R.copy(Ue).multiplyScalar(Z).floor(),G.copy(te).multiplyScalar(Z).floor(),N=me;if(V!==0&&(P=be),ae.bindFramebuffer(I.FRAMEBUFFER,P)&&F&&ae.drawBuffers(w,P),ae.viewport(R),ae.scissor(G),ae.setScissorTest(N),ne){let Le=Se.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Le.__webglTexture,V)}else if(de){let Le=U;for(let Qe=0;Qe<w.textures.length;Qe++){let Ke=Se.get(w.textures[Qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Qe,Ke.__webglTexture,V,Le)}}else if(w!==null&&V!==0){let Le=Se.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(w,U,V,F,P,ne,de,Ce=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(Le=Le[de]),Le){ae.bindFramebuffer(I.FRAMEBUFFER,Le);try{let Qe=w.textures[Ce],Ke=Qe.format,et=Qe.type;if(!ie.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-F&&V>=0&&V<=w.height-P&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce),I.readPixels(U,V,F,P,ct.convert(Ke),ct.convert(et),ne))}finally{let Qe=D!==null?Se.get(D).__webglFramebuffer:null;ae.bindFramebuffer(I.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,F,P,ne,de,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(Le=Le[de]),Le)if(U>=0&&U<=w.width-F&&V>=0&&V<=w.height-P){ae.bindFramebuffer(I.FRAMEBUFFER,Le);let Qe=w.textures[Ce],Ke=Qe.format,et=Qe.type;if(!ie.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce),I.readPixels(U,V,F,P,ct.convert(Ke),ct.convert(et),0);let At=D!==null?Se.get(D).__webglFramebuffer:null;ae.bindFramebuffer(I.FRAMEBUFFER,At);let De=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ru(I,De,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(wt),I.deleteSync(De),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,V=0){let F=Math.pow(2,-V),P=Math.floor(w.image.width*F),ne=Math.floor(w.image.height*F),de=U!==null?U.x:0,Ce=U!==null?U.y:0;Be.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,de,Ce,P,ne),ae.unbindTexture()};let ot=I.createFramebuffer(),mt=I.createFramebuffer();this.copyTextureToTexture=function(w,U,V=null,F=null,P=0,ne=null){ne===null&&(P!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=P,P=0):ne=0);let de,Ce,Le,Qe,Ke,et,wt,At,De,ht=w.isCompressedTexture?w.mipmaps[ne]:w.image;if(V!==null)de=V.max.x-V.min.x,Ce=V.max.y-V.min.y,Le=V.isBox3?V.max.z-V.min.z:1,Qe=V.min.x,Ke=V.min.y,et=V.isBox3?V.min.z:0;else{let Tt=Math.pow(2,-P);de=Math.floor(ht.width*Tt),Ce=Math.floor(ht.height*Tt),w.isDataArrayTexture?Le=ht.depth:w.isData3DTexture?Le=Math.floor(ht.depth*Tt):Le=1,Qe=0,Ke=0,et=0}F!==null?(wt=F.x,At=F.y,De=F.z):(wt=0,At=0,De=0);let He=ct.convert(U.format),Ve=ct.convert(U.type),gt;U.isData3DTexture?(Be.setTexture3D(U,0),gt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),gt=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let nt=I.getParameter(I.UNPACK_ROW_LENGTH),Lt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qt=I.getParameter(I.UNPACK_SKIP_PIXELS),Gt=I.getParameter(I.UNPACK_SKIP_ROWS),jt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,et);let _t=w.isDataArrayTexture||w.isData3DTexture,It=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Tt=Se.get(w),yt=Se.get(U),kt=Se.get(Tt.__renderTarget),di=Se.get(yt.__renderTarget);ae.bindFramebuffer(I.READ_FRAMEBUFFER,kt.__webglFramebuffer),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let vn=0;vn<Le;vn++)_t&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(w).__webglTexture,P,et+vn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(U).__webglTexture,ne,De+vn)),I.blitFramebuffer(Qe,Ke,de,Ce,wt,At,de,Ce,I.DEPTH_BUFFER_BIT,I.NEAREST);ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(P!==0||w.isRenderTargetTexture||Se.has(w)){let Tt=Se.get(w),yt=Se.get(U);ae.bindFramebuffer(I.READ_FRAMEBUFFER,ot),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,mt);for(let kt=0;kt<Le;kt++)_t?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.__webglTexture,P,et+kt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tt.__webglTexture,P),It?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.__webglTexture,ne,De+kt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,yt.__webglTexture,ne),P!==0?I.blitFramebuffer(Qe,Ke,de,Ce,wt,At,de,Ce,I.COLOR_BUFFER_BIT,I.NEAREST):It?I.copyTexSubImage3D(gt,ne,wt,At,De+kt,Qe,Ke,de,Ce):I.copyTexSubImage2D(gt,ne,wt,At,Qe,Ke,de,Ce);ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else It?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(gt,ne,wt,At,De,de,Ce,Le,He,Ve,ht.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(gt,ne,wt,At,De,de,Ce,Le,He,ht.data):I.texSubImage3D(gt,ne,wt,At,De,de,Ce,Le,He,Ve,ht):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,wt,At,de,Ce,He,Ve,ht.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,wt,At,ht.width,ht.height,He,ht.data):I.texSubImage2D(I.TEXTURE_2D,ne,wt,At,de,Ce,He,Ve,ht);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Lt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,jt),ne===0&&U.generateMipmaps&&I.generateMipmap(gt),ae.unbindTexture()},this.initRenderTarget=function(w){Se.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){C=0,L=0,D=null,ae.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var kn=Uint8Array,ls=Uint16Array,Tg=Int32Array,df=new kn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pf=new kn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Cg=new kn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mf=function(i,e){for(var t=new ls(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Tg(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},gf=mf(df,2),vf=gf.b,Eg=gf.r;vf[28]=258,Eg[258]=28;var xf=mf(pf,0),Ag=xf.b,n5=xf.r,th=new ls(32768);for(Ot=0;Ot<32768;++Ot)Ii=(Ot&43690)>>1|(Ot&21845)<<1,Ii=(Ii&52428)>>2|(Ii&13107)<<2,Ii=(Ii&61680)>>4|(Ii&3855)<<4,th[Ot]=((Ii&65280)>>8|(Ii&255)<<8)>>1;var Ii,Ot,sa=(function(i,e,t){for(var n=i.length,r=0,s=new ls(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new ls(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ls(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],h=e-i[r],u=a[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[th[u]>>c]=l}else for(o=new ls(n),r=0;r<n;++r)i[r]&&(o[r]=th[a[i[r]-1]++]>>15-i[r]);return o}),aa=new kn(288);for(Ot=0;Ot<144;++Ot)aa[Ot]=8;var Ot;for(Ot=144;Ot<256;++Ot)aa[Ot]=9;var Ot;for(Ot=256;Ot<280;++Ot)aa[Ot]=7;var Ot;for(Ot=280;Ot<288;++Ot)aa[Ot]=8;var Ot,_f=new kn(32);for(Ot=0;Ot<32;++Ot)_f[Ot]=5;var Ot;var Lg=sa(aa,9,1);var Rg=sa(_f,5,1),jc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ni=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},eh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Ig=function(i){return(i+7)/8|0},Pg=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new kn(i.subarray(e,t))};var Dg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ii=function(i,e,t){var n=new Error(e||Dg[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ii),!t)throw n;return n},Ug=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,v=e.d,_=e.m,g=e.n;if(!r||h&&!d)return o?new kn(0):t.subarray(0,e.b||0);o&&(t=new kn(r*3));var p=function(xt){var Et=t.length;if(xt>Et){var I=new kn(Math.max(Et*2,xt));I.set(t),t=I}};do{if(!d){h=ni(i,u,1);var S=ni(i,u+1,3);if(u+=3,S)if(S==1)d=Lg,v=Rg,_=9,g=5;else if(S==2){var C=ni(i,u,31)+257,L=ni(i,u+10,15)+4,D=C+ni(i,u+5,31)+1;u+=14;for(var y=new kn(D),T=new kn(19),R=0;R<L;++R)T[Cg[R]]=ni(i,u+R*3,7);u+=L*3;for(var G=jc(T),N=(1<<G)-1,k=sa(T,G,1),R=0;R<D;){var H=k[ni(i,u,N)];u+=H&15;var M=H>>4;if(M<16)y[R++]=M;else{var X=0,B=0;for(M==16?(B=3+ni(i,u,3),u+=2,X=y[R-1]):M==17?(B=3+ni(i,u,7),u+=3):M==18&&(B=11+ni(i,u,127),u+=7);B--;)y[R++]=X}}var Z=y.subarray(0,C),re=y.subarray(C);_=jc(Z),g=jc(re),d=sa(Z,_,1),v=sa(re,g,1)}else ii(1);else{var M=Ig(u)+4,x=i[M-4]|i[M-3]<<8,A=M+x;if(A>r){c&&ii(0);break}l&&p(f+x),t.set(i.subarray(M,Math.min(A,M+t.length-f)),f),e.b=f+=x,e.p=u=A*8,e.f=h;continue}if(u>a){c&&ii(0);break}}l&&p(f+131072);for(var ue=(1<<_)-1,Ue=(1<<g)-1,te=u;;te=u){var X=d[eh(i,u)&ue],me=X>>4;if(u+=X&15,u>a){c&&ii(0);break}if(X||ii(2),me<256)t[f++]=me;else if(me==256){te=u,d=null;break}else{var Ge=me-254;if(me>264){var R=me-257,se=df[R];Ge=ni(i,u,(1<<se)-1)+vf[R],u+=se}var Y=v[eh(i,u)&Ue],K=Y>>4;Y||ii(3),u+=Y&15;var re=Ag[K];if(K>3){var se=pf[K];re+=eh(i,u)&(1<<se)-1,u+=se}if(u>a){c&&ii(0);break}l&&p(f+131072);var ye=f+Ge;if(f<re){var tt=s-re,$e=Math.min(re,ye);for(tt+f<0&&ii(3);f<$e;++f)t[f]=n[tt+f]}for(;f<ye;++f)t[f]=t[f-re]}}e.l=d,e.p=te,e.b=f,e.f=h,d&&(h=1,e.m=_,e.d=v,e.n=g)}while(!h&&(l||f<t.length));return f!=t.length&&o?Pg(t,0,f):t.subarray(0,f)};var Ng=new kn(0);var Fg=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ii(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Og=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function yf(i,e){var t=Fg(i),n=i.length-t-8,r=Og(i);return(n<0||r>n*1032)&&ii(6,"invalid gzip data"),Ug(i.subarray(t,-8),{i:2},e&&e.out||new kn(r),e&&e.dictionary)}var Bg=typeof TextDecoder<"u"&&new TextDecoder,zg=0;try{Bg.decode(Ng,{stream:!0}),zg=1}catch{}function Mf(i){let e=yf(new Uint8Array(i)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),r=4+t,s={};for(let a in n.p){s[a]={};for(let o in n.p[a]){let[c,l,h]=n.p[a][o],u=new Zt,f=r+c,d=new Float32Array(l*3),v=new Int8Array(l*4),_=new Uint8Array(l*4),g=new Uint16Array(h),p=h/3;for(let M=0;M<3;M++){let x=0;for(let A=0;A<l;A++){let C=e[f+A]|e[f+l+A]<<8;x+=C>>>1^-(C&1),d[A*3+M]=x*n.s}f+=2*l}for(let M=0;M<4;M++){let x=0;for(let A=0;A<l;A++)x=x+e[f+A]<<24>>24,M<3?v[A*4+M]=x:_[A*4]=x*2;f+=l}let S=-1;for(let M=0;M<h;M++){let x=M%3,A=(M-x)/3,C=e[f+x*2*p+A]|e[f+(x*2+1)*p+A]<<8,L=S+1-C;g[M]=L,L>S&&(S=L)}u.setAttribute("position",new Nt(d,3)),u.setAttribute("normal",new Nt(v,4,!0)),u.setAttribute("ao",new Nt(_,4,!0)),u.setIndex(new Nt(g,1)),u.computeBoundingSphere(),s[a][o]=u}}return s}var kg={aoK:{value:1}},Vg={value:0},Gg={value:1},Sf="float bw=smoothstep(1.95,2.65,position.y)*uFlex;float bc=cos(bw),bs=-sin(bw);",bf="vec2 bq=transformed.xy-vec2(-.55,2.12);transformed.xy=vec2(-.55,2.12)+vec2(bq.x*bc-bq.y*bs,bq.x*bs+bq.y*bc);";function Hg(i){let e=new Ei({depthPacking:gr});return e.onBeforeCompile=t=>{t.uniforms.uFlex=i,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uFlex;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Sf+bf)},e}function ln(i,e={}){let t=new On(i);return t.userData.hot={value:0},t.onBeforeCompile=n=>{n.uniforms.aoK=e.aoK||kg.aoK,n.uniforms.hot=t.userData.hot,n.uniforms.uFlex=e.flex||Vg,n.uniforms.uMir=e.mir||Gg,e.decal&&(n.uniforms.decal={value:e.decal}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ao;uniform float uFlex;varying float vAo;varying vec3 vOp;varying vec3 vOn;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Sf+"objectNormal.xy=vec2(objectNormal.x*bc-objectNormal.y*bs,objectNormal.x*bs+objectNormal.y*bc);").replace("#include <begin_vertex>",`#include <begin_vertex>
`+bf+"vAo=ao.x;vOp=position;vOn=normal;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float aoK;uniform float hot;uniform float uMir;varying float vAo;varying vec3 vOp;varying vec3 vOn;`+(e.decal?"uniform sampler2D decal;":"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(e.decal?`vec2 duv;${e.decalUv};vec4 dc=texture2D(decal,duv);float dm=smoothstep(.45,.7,abs(normalize(vOn).z))*step(0.,duv.x)*step(duv.x,1.)*step(0.,duv.y)*step(duv.y,1.);diffuseColor.rgb=mix(diffuseColor.rgb,dc.rgb,dc.a*dm);`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(e.groove?`float gd=${e.groove};float gw=fwidth(gd)+.0035;float gv=1.-smoothstep(.009,.009+gw*1.5,abs(gd));vec3 gn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));vec3 gg=dFdx(gd)*cross(dFdy(-vViewPosition),normal)+dFdy(gd)*cross(normal,dFdx(-vViewPosition));float ge=smoothstep(.034,.012,abs(gd))*sign(gd);normal=normalize(normal-normalize(gg+1e-6)*ge*.45);`:"float gv=0.;")).replace("#include <clearcoat_normal_fragment_begin>","vec3 clearcoatNormal=normal;").replace("#include <opaque_fragment>",`float aoF=mix(1.,vAo,aoK);aoF=aoF*aoF*.35+aoF*.65;aoF*=1.-.86*gv;outgoingLight*=aoF;outgoingLight+=hot*vec3(1.,.16,.12)*(.35+.65*pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),1.5));
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"sr"+(e.decal?"d"+e.decalUv:"")+(e.groove||""),t}function Wg(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,512),r.translate(256,256),r.fillStyle=e,r.font="italic 900 46px Archivo,Arial,sans-serif",r.textAlign="center",r.textBaseline="middle";let s=[...i],a=196,o=s.reduce((u,f)=>u+r.measureText(f).width+3,0),c=0,l=Math.PI*2/(2*Math.PI*a)*(2*Math.PI*a/o);s.forEach(u=>{let f=r.measureText(u).width+3;c+=f/2*l,r.save(),r.rotate(c),r.translate(0,-a),r.fillText(u,0,0),r.restore(),c+=f/2*l});let h=new wn(n);return h.colorSpace=Vt,h.anisotropy=8,h}function Xg(i=1){let e=(S,M)=>new Me(S,M),t=[];t.push(e(.215,-.085),e(.215+.012,-.098)),t.push(e(.3,-.113),e(.335,-.112));let a=i?12:7;for(let S=0;S<=a;S++){let M=-Math.PI/2+Math.PI*S/a;t.push(e(.335+.065*Math.pow(Math.max(Math.cos(M),0),.78),.112*Math.sin(M)))}t.push(e(.3,.113),e(.215+.012,.098),e(.215,.085));let o=new Fn(t,i?44:22);o.rotateX(Math.PI/2);let c=o.attributes.position,l=o.attributes.uv;for(let S=0;S<c.count;S++)l.setXY(S,(c.getZ(S)>0?c.getX(S):-c.getX(S))/.8+.5,c.getY(S)/.8+.5);let h=new An;h.absarc(0,0,.222,0,Math.PI*2);let u=5;for(let S=0;S<u;S++){let M=S/u*Math.PI*2,x=new Nn,A=M+.17,C=M+Math.PI*2/u-.17;x.absarc(0,0,.185,A,C,!1),x.absarc(0,0,.128,C-.1,A+.1,!0),x.closePath(),h.holes.push(x)}let f=new Nn;f.absarc(0,0,.085,0,Math.PI*2,!0),h.holes.push(f);let d=new Wn(h,{depth:.13,bevelEnabled:!0,bevelSize:.008,bevelThickness:.012,bevelSegments:i?2:1,curveSegments:i?14:6});d.translate(0,0,-.065);let v=[[.038,-.03],[.038,.03],[.052,.033],[.055,.024],[.09,.024],[.094,.033],[.11,.031],[.11,-.031],[.094,-.033],[.09,-.024],[.055,-.024],[.052,-.033],[.038,-.03]].map(S=>e(...S)),_=new Fn(v,i?26:12);_.rotateX(Math.PI/2);let g=new Fn([e(0,-.26),e(.036,-.26),e(.036,.235),e(.085,.235),e(.088,.245),e(.08,.272),e(.048,.276),e(.044,.262),e(.04,.25),e(0,.25)],i?18:8);g.rotateX(Math.PI/2);let p=new Fn([e(0,-.262),e(.04,-.262),e(.045,-.276),e(.08,-.272),e(.088,-.245),e(.085,-.235),e(0,-.235)].reverse(),i?18:8);p.rotateX(Math.PI/2);for(let S of[g,p,_,d,o])S.computeVertexNormals&&S!==o&&S.computeVertexNormals();return{tire:o,hub:d,bear:_,ax:g,nut:p}}var oa=(i,e)=>{let t=i.attributes.position.count,n=new Uint8Array(t*4),r=i.attributes.position;for(let s=0;s<t;s++)n[s*4]=255*Math.min(1,Math.max(0,e?e(r.getX(s),r.getY(s),r.getZ(s)):1));return i.setAttribute("ao",new Nt(n,4,!0)),i};function rh(i,e){let t=document.createElement("canvas");t.width=1024,t.height=740;let n=t.getContext("2d");n.scale(1024/1296,1024/1296),n.fillStyle=e,n.fill(new Path2D(i),"evenodd");let r=new wn(t);return r.colorSpace=Vt,r.anisotropy=8,r}var qg=[-1.245,-.415,.415,1.245],nh={},ih=null;function sh(i,e,t={}){let n=t.lod||"hi";if(!nh[n]){let p=nh[n]=Xg(n==="hi"?1:0);oa(p.hub,(S,M,x)=>(.45+.55*Math.min(1,Math.abs(x)/.07))*(Math.hypot(S,M)>.2?.75:1)),oa(p.bear),oa(p.ax),oa(p.nut),oa(p.tire,(S,M,x)=>.55+.45*Math.min(1,(Math.hypot(S,M)-.2)/.08))}let r=nh[n],s={value:0},a={value:t.left?-1:1},o=new Dt,c={},l=t.aoK||{value:1},h={shell:ln({color:e.shell,roughness:.34,clearcoat:.9,clearcoatRoughness:.12,envMapIntensity:1},{aoK:l,flex:s,mir:a,groove:"min(abs(vOp.y-(1.36+.20*smoothstep(.5,-1.3,vOp.x)+.10*smoothstep(.7,1.5,vOp.x))),vOp.y>1.40?abs(vOp.x-(1.12-.35*(vOp.y-1.2))):9.)",decal:t.decal,decalUv:t.decal?"duv=vec2(((vOn.z>0.?vOp.x:-vOp.x)-(vOn.z>0.?-1.22:.50))/.72,(vOp.y-1.46)/.52)":""}),cuff:ln({color:e.cuff,roughness:.36,clearcoat:.85,clearcoatRoughness:.14},{aoK:l,flex:s,mir:a,groove:"max(abs(vOp.y-(3.10+.12*(vOp.x+.5))),(vOp.x+.52)*2.)",decal:t.decal2,decalUv:t.decal2?"duv=vec2((vOn.z*uMir>0.?vOp.x+1.06:-vOp.x-.20)/.86,(vOp.y-2.33)/.62)":""}),liner:ln({color:e.liner,roughness:.92,sheen:.6,sheenRoughness:.6,sheenColor:new rt("#777")},{aoK:l,flex:s,mir:a}),tongue:ln({color:e.tongue,roughness:.85,sheen:.8,sheenRoughness:.5,sheenColor:new rt(e.tongue).lerp(new rt("#fff"),.35)},{aoK:l,flex:s,mir:a}),frame:ln({color:e.frame,roughness:.33,metalness:.8,clearcoat:.35},{aoK:l,flex:s,mir:a}),strap:ln({color:e.strap,roughness:.6},{aoK:l,flex:s,mir:a}),buckle:ln({color:e.buckle,roughness:.3,clearcoat:.6},{aoK:l,flex:s,mir:a}),laces:ln({color:e.laces,roughness:.85},{aoK:l,flex:s,mir:a}),guard:ln({color:e.guard,roughness:.55},{aoK:l,flex:s,mir:a})},u=Hg(s);t.left&&(o.scale.z=-1);for(let p in h){let S=new Je(i[p][n]||i[p].lo,h[p]);S.customDepthMaterial=u,S.name=p,S.castShadow=t.shadow!==!1,S.receiveShadow=t.shadow!==!1&&n==="hi",c[p]=S,o.add(S)}let f=ln({color:"#fff",map:t.plain?null:(ih=ih||{})[e.wheel]||(ih[e.wheel]=Wg(" SOBRE RUEDAS \u2726 80 MM \u2726",e.wheelInk||"#7a3b00",e.wheel)),roughness:.32,clearcoat:.5,clearcoatRoughness:.3,emissive:e.wheel,emissiveIntensity:.1},{aoK:{value:1}});t.plain&&f.color.set(e.wheel);let d=ln({color:e.hub,roughness:.35,clearcoat:.5},{aoK:{value:1}}),v=ln({color:"#d9dce0",metalness:1,roughness:.2},{aoK:{value:1}}),_=v,g=ln({color:"#c9ccd1",metalness:1,roughness:.25},{aoK:{value:1}});return h.tire=f,h.hub=d,h.bear=v,h.ax=g,c.wheels=qg.map(p=>{let S=new Dt;S.position.set(p,.4,0),t.left&&(S.scale.z=-1);let M=new Dt;S.add(M);let x=new Je(r.tire,f),A=new Je(r.hub,d),C=new Je(r.bear,v),L=new Je(r.bear,v);C.position.z=.055,L.position.z=-.055,M.add(x,A,C,L);let D=new Je(r.ax,g),y=new Je(r.nut,g);S.add(D,y);for(let T of[x,A])T.castShadow=t.shadow!==!1;return x.receiveShadow=A.receiveShadow=t.shadow!==!1&&n==="hi",o.add(S),{g:S,spin:M,t:x,h:A,b1:C,b2:L,a:D,n:y}}),{root:o,P:c,M:h,aoK:l,flex:s,left:!!t.left,spin(p){for(let S of c.wheels)S.spin.rotation.z=p}}}function wf(i){let e=new Dt,t={value:1},n=ln({color:i,roughness:.3,clearcoat:1,clearcoatRoughness:.1},{aoK:t}),r=ln({color:"#1b1b1e",roughness:.8},{aoK:t}),s=new Je(void 0,n),a=new Je(void 0,r);return s.castShadow=a.castShadow=!0,e.add(s,a),s.visible=a.visible=!1,e.userData={M:[n,r],set(o){s.geometry=o.helmet.hi,a.geometry=o.hstrap.hi,s.visible=a.visible=!0}},e}function Tf(i,e="#ffffff",t="#6b4a3a",n="#ffd2a0"){let r=new Ti,s=new Je(new ei(20,24,16),new Jt({side:un,uniforms:{a:{value:new rt(e).multiplyScalar(.75)},b:{value:new rt(t).multiplyScalar(.5)}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b;void main(){float h=normalize(p).y;gl_FragColor=vec4(mix(b,a,smoothstep(-.25,.55,h)),1.);}"}));r.add(s);let a=(l,h,u,f,d,v,_)=>{let g=new Je(new Kt(v,_),new jn({color:new rt(l).multiplyScalar(h),side:tn}));g.position.set(u,f,d),g.lookAt(0,0,0),r.add(g)};a("#ffffff",5,-4,9,5,7,4),a("#ffffff",3.2,9,4,5,2,8),a(n,3.5,-10,2,-3,3,9),a("#ffffff",2.2,0,3,-11,12,2),a("#15151a",1,0,-2,10,14,3);let o=new as(i),c=o.fromScene(r,.03).texture;return o.dispose(),c}var bt=(i,e=0,t=1)=>i<e?e:i>t?t:i,Ye=(i,e,t)=>i+(e-i)*t,ft=(i,e,t)=>{let n=bt((t-i)/(e-i));return n*n*(3-2*n)};function qn(i,e){let t=i.length/2;if(e<=i[0])return i[1];if(e>=i[2*t-2])return i[2*t-1];let n=0;for(;e>i[2*n+2];)n++;let r=f=>i[2*f],s=f=>i[2*f+1],a=f=>(s(f+1)-s(f))/(r(f+1)-r(f)),o=f=>{if(f===0||f===t-1)return 0;let d=a(f-1),v=a(f);if(d*v<=0)return 0;let _=r(f)-r(f-1),g=r(f+1)-r(f),p=2*g+_,S=g+2*_;return(p+S)/(p/d+S/v)},c=r(n+1)-r(n),l=(e-r(n))/c,h=l*l,u=h*l;return(2*u-3*h+1)*s(n)+(u-2*h+l)*c*o(n)+(-2*u+3*h)*s(n+1)+(u-h)*c*o(n+1)}var Ji=(i,e)=>{if(e=e-Math.floor(e),!i.c){let t=i.length,n=[],r=i[t-2]-0===1?t-2:t;for(let a=0;a<r;a+=2)n.push([i[a],i[a+1]]);let s=[];for(let a of[-1,0,1])for(let o of n)s.push(o[0]+a,o[1]);i.c=s}return qn(i.c,e)},ah=[0,.36,.14,.36,.3,.52,.48,1.12,.6,1.72,.66,1.92,.76,1.62,.88,.72],Zg=[0,.85,.28,.45,.55,-.35,.66,-.95,.76,-1.6,.87,-.45,.95,.6],Yg=[0,0,.64,0,.71,.42,.8,.7,.9,.38,.97,.06],Qg=[0,.05,.06,0,.6,0,.68,-.2,.77,-.46,.88,-.16,.95,.1],$g=[0,.07,.2,.03,.42,-.18,.58,-.36,.66,-.44,.78,-.2,.92,.02],Jg=[0,.14,.14,.3,.38,.26,.58,0,.66,-.08,.78,.04,.92,.1];function Pi(i,e,t,n,r=1){i=i+(e>0?0:.5),i-=Math.floor(i);let s=.004,a=h=>(Ji(ah,h+s)-Ji(ah,h-s))/(2*s*n),o=h=>-Math.atan2(a(h)*e,t),c=i<.655?o(i):Ye(o(.65),o(0),ft(.67,.95,i)),l=Math.max(0,Ji(Yg,i));return{x:Ye(.35*e,Ji(Zg,i),r),z:e*Ye(.78,Ji(ah,i),r),h:l*r,yaw:c*1.15*r,pitch:Ji(Qg,i)*r,roll:e*Ji($g,i)*r,flex:Ye(.12,Ji(Jg,i),r),g:i<.655||r<.1?1:0,u:i}}var la=(i,e,t)=>{let n={};for(let r in i)n[r]=typeof i[r]=="number"?Ye(i[r],e[r]??0,t):i[r];return n},ca=(i,e,t=0,n=0)=>{let r=Math.cos(e),s=Math.sin(e);return{...i,x:i.x*r+i.z*s+t,z:-i.x*s+i.z*r+n,yaw:i.yaw+e}},cs=[];for(let i of[-1.245,-.415,.415,1.245])for(let e=0;e<10;e++){let t=e/10*Math.PI*2;for(let n of[-.06,.06])cs.push(i+.4*Math.cos(t),.4+.4*Math.sin(t),n)}for(let i of[[1.55,1.28,.15],[1.5,1.15,.22],[.85,1.2,.53],[.85,1.45,.5],[.3,1.5,.48],[-1.38,1.5,.2],[-1.2,1.9,.35],[-.55,2.15,.58],[-1.25,3.45,.3],[-.55,3.35,.57],[.15,3.22,.46],[.4,3.85,.24],[-1.1,3.7,.2],[-.3,3.02,.66],[1.2,.35,.25],[-1.2,.35,.25]])cs.push(i[0],i[1],i[2],i[0],i[1],-i[2]);var Cf=new Pt,Ef=new on;function oh(i){Ef.set(i.roll,i.yaw,i.pitch,"YXZ"),Cf.makeRotationFromEuler(Ef);let e=Cf.elements,t=1e9;for(let n=0;n<cs.length;n+=3){let r=e[1]*cs[n]+e[5]*cs[n+1]+e[9]*cs[n+2];r<t&&(t=r)}return t}function Ml(i,e,t=0){let n=t+e.h-oh(e);return i.root.position.set(e.x,n,e.z),i.root.rotation.set(e.roll,e.yaw,e.pitch,"YXZ"),i.flex.value=e.flex,i.spin(-(e.d??e.x)/.4),n}function lh(i,e,t){let s=new Float32Array(601);for(let a=0;a<600;a++)s[a+1]=s[a]+i*ft(e,t,(a+.5)*.02)*.02;return a=>{if(a<=0)return 0;let o=a/.02,c=Math.floor(o);return c>=600?s[600]+i*(a-600*.02):Ye(s[c],s[c+1],o-c)}}var Sl={tex:{value:null}};function bl(i){let e=new Tn({color:i.color,roughness:i.rough??.78,metalness:0,envMapIntensity:i.env??.5,transparent:!!i.alpha,opacity:i.alpha||1}),t={value:0};return e.userData.off=t,e.onBeforeCompile=n=>{n.uniforms.tW=Sl.tex,n.uniforms.uOff=t,n.uniforms.cA={value:new rt(i.ca||"#fff")},n.uniforms.cB={value:new rt(i.cb||"#fff")},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 dh=vec2(dFdx(hgt),dFdy(hgt))*${(i.bump??.05).toFixed(3)};vec3 R1=cross(sy,normal),R2=cross(normal,sx);float det=dot(sx,R1);vec3 gr=sign(det)*(dh.x*R1+dh.y*R2);float fd=1./(1.+dot(vViewPosition,vViewPosition)*.0016);normal=normalize(abs(det)*normal-gr*fd);}`)},e.customProgramCacheKey=()=>"fl"+(i.paint||"")+(i.k||"")+(i.vr??"")+(i.bump??""),e}function Af(){let i={h:{value:new rt},t:{value:new rt},g:{value:new rt},d:{value:new O(0,.1,-1)},k:{value:0},sun:{value:0},cl:{value:0}},e=new Je(new ei(300,32,20),new Jt({side:un,depthWrite:!1,depthTest:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 h,t,g,d;uniform float k,sun,cl;float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 q=normalize(p);float y=max(q.y,0.);vec3 c=mix(h,t,pow(smoothstep(0.,.75,y),.7));float a=max(dot(q,normalize(d)),0.);float kk=k*smoothstep(-.06,.03,q.y);c=mix(c,g,kk*pow(a,14.));c+=g*kk*.5*pow(a,90.);if(cl>0.){vec2 m=q.xz/(q.y+.16)*vec2(1.1,1.9);float f=vn(m)*.5+vn(m*2.1+7.)*.26+vn(m*4.3+3.)*.15+vn(m*9.1)*.09;float d1=smoothstep(.50,.78,f)*smoothstep(.015,.16,q.y);c=mix(c,mix(h,vec3(1.),.55)+g*.10*a,d1*.8);}c=mix(c,vec3(1.,.97,.88),sun*smoothstep(.9985,.9989,a));c+=(n(gl_FragCoord.xy)-.5)/170.;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}));return e.renderOrder=-100,e.frustumCulled=!1,e.userData.u=i,e}var Kg=`attribute vec3 aO,aV;attribute vec4 aT;uniform float uT,uG,uK,uSt;varying vec2 vU;varying float vA,vS;
void main(){float age=uT-aT.x;float f=age/aT.y;vU=uv*2.-1.;vS=aT.w;if(age<0.||f>1.||aT.y<=0.){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}vA=f;
 float e=(1.-exp(-uK*age))/uK;vec3 c=aO+aV*e+vec3(0.,-.5*uG*age*age,0.);c.y=max(c.y,aO.y*0.-9.);vec4 mv=modelViewMatrix*vec4(c,1.);float s=aT.z;
 if(uSt>0.){vec3 v=aV*exp(-uK*age)+vec3(0.,-uG*age,0.);vec4 b=modelViewMatrix*vec4(c-v*uSt,1.);vec2 d=mv.xy-b.xy;float L=length(d);vec2 q=L>1e-4?d/L:vec2(0.,1.);vec2 r=vec2(q.y,-q.x);mv.xy+=q*position.y*(s+L)*1.+r*position.x*s;}
 else{float g=s*(1.+f*2.4);float a=vS*6.28+f*(vS-.5)*2.;mv.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*g;}
 gl_Position=projectionMatrix*mv;}`;function ui(i,e){let t=new Ys,n=new Kt(1,1);t.index=n.index,t.setAttribute("position",n.attributes.position),t.setAttribute("uv",n.attributes.uv);let r=new Ci(new Float32Array(i*3),3),s=new Ci(new Float32Array(i*3),3),a=new Ci(new Float32Array(i*4),4);for(let u of[r,s,a])u.setUsage(ia);t.setAttribute("aO",r),t.setAttribute("aV",s),t.setAttribute("aT",a),t.instanceCount=i;let o={uT:{value:0},uG:{value:e.g||0},uK:{value:e.k||.01},uSt:{value:e.streak||0},c:{value:new rt(e.color)},al:{value:e.alpha??.5}},c=e.type==="puff"?`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){float r=length(vU);float n=ns(vU*2.2+vS*31.)*.6+ns(vU*5.+vS*77.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.75)*pow(1.-vA,1.6)*smoothstep(0.,.06,vA)*al;if(a<.004)discard;gl_FragColor=vec4(c*(.86+.28*n),a);
   #include <colorspace_fragment>
   }`:e.type==="drop"?`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;void main(){float r=length(vU);if(r>1.)discard;float hl=smoothstep(.45,.1,length(vU-vec2(-.3,.35)));float rim=smoothstep(.55,1.,r);gl_FragColor=vec4(mix(c,vec3(1.),hl*.95+rim*.35),al*(1.-smoothstep(.8,1.,vA))*(1.-smoothstep(.9,1.,r)));
   #include <colorspace_fragment>
   }`:`varying vec2 vU;varying float vA,vS;uniform vec3 c;uniform float al;void main(){float a=(1.-smoothstep(.2,1.,abs(vU.x)))*(1.-smoothstep(.3,1.,abs(vU.y)))*pow(1.-vA,1.2)*al;gl_FragColor=vec4(mix(c,vec3(1.,.95,.8),(1.-vA)*.6),a);
   #include <colorspace_fragment>
   }`,l=new Je(t,new Jt({uniforms:o,vertexShader:Kg,fragmentShader:c,transparent:!0,depthWrite:!1,blending:e.add?Yi:ai}));l.frustumCulled=!1,l.renderOrder=e.order||5;let h=0;return{m:l,u:o,set t(u){o.uT.value=u},get t(){return o.uT.value},clear(){a.array.fill(0),a.needsUpdate=!0},emit(u,f,d,v,_,g,p,S,M=0){r.setXYZ(h,u,f,d),s.setXYZ(h,v,_,g),a.setXYZW(h,o.uT.value+M,p,S,Math.random()),h=(h+1)%i,r.needsUpdate=s.needsUpdate=a.needsUpdate=!0}}}function wl(i,e={}){let t=e.n||90,n=new Zt,r=new Float32Array(t*6),s=new Float32Array(t*2),a=new Float32Array(t*2),o=[];for(let d=0;d<t-1;d++)o.push(2*d,2*d+1,2*d+2,2*d+1,2*d+3,2*d+2);for(let d=0;d<t;d++)a[2*d]=-1,a[2*d+1]=1;let c=new Nt(r,3).setUsage(ia),l=new Nt(s,1).setUsage(ia);n.setAttribute("position",c),n.setAttribute("a",l),n.setAttribute("s",new Nt(a,1)),n.setIndex(o);let h=new Je(n,new Jt({uniforms:{c:{value:new rt(i)},k:{value:e.alpha??.9}},transparent:!0,depthWrite:!1,side:tn,blending:e.add?Yi:ai,vertexShader:"attribute float a,s;varying float vA,vS;void main(){vA=a;vS=s;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float vA,vS;uniform vec3 c;uniform float k;void main(){float e=${e.soft?"pow(1.-vS*vS,1.5)":"1.-smoothstep(.7,1.,abs(vS))"};gl_FragColor=vec4(c,vA*k*e);
  #include <colorspace_fragment>
  }`}));h.frustumCulled=!1,h.renderOrder=2;let u=[],f=-1;return{m:h,clear(){u.length=0,f=-1},push(d,v,_,g,p,S){u.length&&d-f<.012&&u.length>2?u[0]=[d,v,_,g,p,S]:(u.unshift([d,v,_,g,p,S]),f=d,u.length>t&&(u.length=t))},draw(d,v,_=1){let g=u.length;for(let p=0;p<t;p++){let S=u[Math.min(p,g-1)]||[0,0,0,0,0,0],M=u[Math.min(p+1,g-1)]||S,x=u[Math.max(p-1,0)]||S,A=x[1]-M[1],C=x[2]-M[2],L=Math.hypot(A,C)||1;A/=L,C/=L;let D=S[5]*.5,y=S[1]-v,T=S[3]+.02;r[p*6]=y-C*D,r[p*6+1]=T,r[p*6+2]=S[2]+A*D,r[p*6+3]=y+C*D,r[p*6+4]=T,r[p*6+5]=S[2]-A*D;let R=p<g-1?Math.max(0,1-(d-S[0])/_)*S[4]*Math.min(1,p/2):0;s[2*p]=s[2*p+1]=R*R*(3-2*R)}c.needsUpdate=l.needsUpdate=!0}}}function ha(i,e,t,n,r,s={}){let a=new Dt,o=0;for(let c of e){let l=i[c];if(!l){o+=.3;continue}let h=new $s;for(let d of l.c)d[0]==="M"?h.moveTo(d[1],d[2]):d[0]==="L"?h.lineTo(d[1],d[2]):d[0]==="Q"?h.quadraticCurveTo(d[1],d[2],d[3],d[4]):d[0]==="C"&&h.bezierCurveTo(d[1],d[2],d[3],d[4],d[5],d[6]);let u=new Wn(h.toShapes(),{depth:n/t,bevelEnabled:!0,bevelSize:.006,bevelThickness:.008,bevelSegments:2,curveSegments:7}),f=new Je(u,r);f.position.x=o*t,f.scale.setScalar(t),f.castShadow=f.receiveShadow=!0,a.add(f),o+=l.w*(s.track||.965)}return a.userData.w=o*t,s.center!==!1&&a.children.forEach(c=>c.position.x-=o*t/2),a}function ch(i,e,t,n={}){let r=new Dt,s=new Tn({color:"#777",roughness:.55,envMapIntensity:.4}),a=new Tn({color:n.frame||"#f4f3f0",roughness:.5}),o=new Je(new hn(e+.5,t+.5+(n.foot||1),.16),a);o.position.y=-(n.foot||1)/2+0;let c=new Je(new Kt(e,t),s);if(c.position.z=.085,o.castShadow=o.receiveShadow=!0,c.receiveShadow=!0,r.add(o,c),n.legs)for(let l of[-e*.36,e*.36]){let h=new Je(new en(.09,.09,n.legs,8),new Tn({color:n.leg||"#888",roughness:.5}));h.position.set(l,-t/2-.6-n.legs/2,-.05),h.castShadow=!0,r.add(h)}return r.userData.load=()=>{r.userData.ok||(r.userData.ok=1,new fr().load(i,l=>{l.colorSpace=Vt,l.anisotropy=8;let h=l.image.width/l.image.height,u=e/t;h>u?(l.repeat.set(u/h,1),l.offset.x=(1-u/h)/2):(l.repeat.set(1,h/u),l.offset.y=(1-h/u)/2),s.map=l,s.color.set("#fff"),s.needsUpdate=!0,window.SRdirty&&window.SRdirty()}))},r}var ua={xo:"M261.8 134.8L217.7 134.8L215.2 132.1L173.5 84.3L163.5 73.1L162.5 72.5L162.0 72.6L161.2 73.3L148.3 87.2L115.5 123.4L112.9 126.0L105.2 134.8L50.4 134.8L49.2 133.5L49.0 132.5L49.1 131.2L50.1 129.8L57.2 121.7L74.0 104.0L101.6 75.2L104.8 71.8L105.1 70.8L104.9 70.5L104.2 70.4L66.8 70.4L65.8 70.3L64.8 69.8L15.6 19.2L0.8 4.4L0.0 4.0L0.0 1.0L0.8 0.7L1.1 0.0L2.0 -0.1L55.3 0.0L55.7 0.8L70.5 16.0L113.8 61.6L114.5 62.0L115.5 61.5L147.2 27.2L172.7 0.5L173.0 0.0L226.7 0.0L227.6 1.5L227.8 2.2L227.6 3.2L226.7 4.5L202.0 30.1L176.2 57.4L170.5 63.5L170.2 64.0L170.1 64.5L171.0 64.8L210.8 64.8L212.2 65.2L229.5 83.5L252.1 108.2L261.8 118.6L261.8 134.8ZM261.8 49.0L259.0 44.2L258.2 42.2L258.3 40.5L259.2 39.4L260.0 39.1L261.8 39.0L261.8 39.2L261.8 49.0Z",xg:"M108.2 65.0L68.5 65.1L67.3 64.8L55.5 52.4L11.1 6.8L11.0 6.0L11.8 5.6L51.8 5.7L53.4 6.0L95.6 50.2L101.2 56.4L108.5 63.8L108.8 64.5L108.2 65.0ZM161.2 65.0L121.2 65.0L120.8 64.9L120.4 64.5L120.9 63.5L132.2 51.2L141.6 41.5L163.1 18.2L175.0 5.9L176.0 5.6L216.2 5.7L217.2 6.0L217.3 6.5L216.9 7.0L196.2 28.3L181.2 44.2L162.5 64.4L161.2 65.0ZM102.0 129.5L62.0 129.5L60.2 129.7L59.5 129.5L59.3 129.0L59.7 128.2L64.2 123.2L90.1 95.2L111.2 73.0L114.1 70.2L115.0 70.0L150.8 70.1L155.0 69.9L155.8 70.2L156.0 70.8L155.7 71.5L148.2 79.2L130.8 98.5L125.2 104.3L103.5 128.5L102.0 129.5ZM261.8 129.5L221.2 129.7L220.2 129.4L183.7 87.5L169.3 71.5L169.0 70.5L169.8 70.1L176.5 70.0L209.0 70.0L209.7 70.2L259.5 124.2L261.8 126.9L261.8 129.5Z",vo:"M407.8 109.0L381.2 109.1L377.2 108.7L371.9 107.8L368.0 106.7L365.6 105.8L361.5 103.6L357.2 100.5L353.2 96.2L351.2 93.0L350.1 90.8L349.1 88.2L348.1 84.2L347.7 81.0L347.5 76.2L347.7 67.0L348.1 64.0L349.1 60.0L350.2 57.0L351.1 55.0L353.1 51.5L354.2 49.9L357.0 47.0L359.0 45.2L362.0 43.2L366.0 41.2L371.8 39.2L376.5 38.3L381.2 37.8L405.8 37.8L410.5 38.2L414.8 38.9L419.0 40.0L422.0 41.1L426.0 43.0L427.9 44.2L431.5 47.2L433.5 49.5L435.7 52.5L437.7 56.2L438.7 59.2L439.7 63.8L440.1 69.0L440.1 78.5L439.7 83.2L438.7 87.5L437.6 90.5L435.6 94.2L432.6 98.2L429.0 101.6L426.0 103.7L422.1 105.8L416.8 107.6L412.0 108.6L407.8 109.0ZM725.0 109.0L704.2 109.0L700.8 108.7L694.8 107.7L688.8 105.7L685.0 103.6L681.0 100.7L678.2 97.8L676.1 95.0L675.1 93.2L673.1 88.8L672.1 85.0L671.4 77.5L671.4 68.8L672.1 62.5L673.1 59.0L674.0 56.7L676.2 52.5L678.2 49.8L680.5 47.2L683.2 45.0L686.1 43.0L689.8 41.1L692.5 40.1L696.0 39.2L701.0 38.3L704.8 38.1L723.8 38.2L756.5 38.5L763.0 37.8L769.2 37.8L770.5 38.0L771.7 39.2L771.9 40.8L771.7 42.2L770.6 44.2L765.6 51.2L762.7 54.5L760.0 56.8L756.3 58.8L753.8 59.5L752.8 59.6L704.0 59.7L701.2 60.1L699.0 61.1L697.3 62.5L696.2 64.0L694.9 67.2L694.8 70.5L694.9 79.5L695.2 81.0L695.9 82.8L697.3 84.8L699.8 86.5L703.0 87.5L706.2 87.6L742.0 87.6L742.8 87.4L743.3 86.8L743.3 83.5L743.0 83.1L742.2 82.8L706.5 82.9L705.4 82.8L704.5 82.2L704.0 81.7L703.5 80.8L703.4 79.2L704.1 77.5L707.1 72.5L711.0 67.8L713.0 66.2L715.2 64.9L718.0 64.0L719.5 63.8L764.0 63.8L765.0 63.9L765.5 64.2L765.8 65.5L765.8 104.2L765.8 107.8L765.5 108.6L765.0 108.9L764.0 108.9L725.0 109.0ZM861.2 109.0L801.0 109.0L794.2 108.3L790.5 107.6L784.8 105.7L781.0 103.7L778.2 101.7L776.0 99.6L774.2 97.8L772.1 95.0L770.0 91.2L769.1 89.0L768.0 85.2L767.4 78.2L767.4 69.8L767.7 67.0L768.1 64.2L769.1 60.5L770.2 57.2L772.1 53.2L774.2 50.2L776.0 48.1L778.2 46.0L780.8 44.1L784.0 42.2L786.5 41.0L792.2 39.2L794.2 38.9L798.2 38.2L801.5 38.1L855.0 38.2L859.8 37.8L864.5 37.8L865.8 38.1L866.5 38.8L867.0 39.5L867.3 40.5L867.2 41.5L866.7 43.0L863.5 48.0L860.5 52.2L857.8 55.3L856.0 56.7L852.2 58.6L848.0 59.6L799.0 59.6L796.5 60.1L794.6 61.0L793.0 62.2L792.3 63.2L792.5 63.7L793.2 63.8L849.0 63.8L850.2 64.2L850.6 65.2L850.6 81.2L850.4 82.2L849.8 82.7L793.0 82.9L792.2 83.0L791.9 83.8L793.2 85.5L794.8 86.6L797.2 87.5L799.8 88.0L863.8 88.0L864.8 88.1L865.2 88.5L865.4 89.2L865.4 108.0L865.2 108.5L864.5 108.9L861.2 109.0ZM308.8 107.8L302.8 107.9L299.5 107.4L296.8 106.6L294.8 105.7L293.0 104.5L291.0 102.5L284.1 90.2L262.0 49.5L262.0 39.0L280.2 39.0L281.5 39.3L282.5 40.8L291.6 57.0L293.1 60.0L304.1 80.0L304.5 80.4L305.0 80.5L305.7 80.0L316.1 61.0L327.1 41.5L328.5 39.5L329.2 39.1L330.0 39.0L349.8 39.0L351.0 39.3L352.0 40.2L352.3 42.0L351.7 44.0L339.2 65.8L319.6 100.8L317.5 103.4L314.9 105.5L312.5 106.7L308.8 107.8ZM677.0 107.8L656.0 108.0L654.5 107.8L653.2 106.2L648.5 98.6L647.5 97.6L646.8 97.5L604.5 97.6L603.2 98.5L597.5 107.2L596.8 107.8L596.0 107.9L575.5 107.9L574.8 107.7L574.1 107.2L573.5 106.2L573.4 105.5L574.0 103.5L598.1 65.8L612.2 44.3L613.4 43.0L615.8 41.2L617.8 40.2L620.2 39.3L623.5 38.8L628.8 38.8L632.2 39.2L635.0 40.1L637.0 41.0L639.7 43.0L641.7 45.2L644.6 49.5L670.1 91.0L678.4 104.2L678.7 105.0L678.6 106.0L677.8 107.3L677.0 107.8ZM530.2 107.8L468.5 107.9L462.8 106.8L458.8 105.6L454.8 103.7L451.2 101.5L448.0 98.6L446.2 96.5L445.1 94.8L443.1 90.5L442.1 87.2L441.7 85.0L441.1 78.5L441.1 40.8L441.4 39.5L442.5 39.0L452.0 39.0L461.8 39.0L462.2 39.1L462.7 39.5L462.9 40.8L462.9 78.5L463.2 80.0L464.0 82.2L465.0 83.7L466.0 84.7L467.5 85.7L469.2 86.3L472.5 87.0L530.2 87.0L530.8 87.5L531.0 88.5L530.9 106.8L530.7 107.5L530.2 107.8ZM558.5 107.8L557.8 108.0L538.0 108.0L537.2 107.9L536.7 107.2L536.6 61.5L536.6 60.8L536.2 60.2L535.0 60.0L511.2 60.0L506.8 61.1L501.5 63.7L498.5 64.7L496.0 64.7L494.1 63.5L493.6 62.2L493.6 61.0L494.0 59.6L495.1 57.2L499.2 50.2L501.3 47.5L503.5 45.2L506.2 43.0L509.8 41.0L512.8 40.0L517.0 39.1L596.8 39.0L597.8 39.2L598.9 40.0L599.5 41.2L599.5 42.8L598.8 44.5L596.7 48.0L594.6 51.2L591.6 55.2L589.2 57.5L587.4 58.8L585.1 59.8L584.0 60.0L560.8 60.0L559.8 60.1L559.3 60.5L559.1 61.5L559.1 106.5L559.0 107.2L558.5 107.8ZM409.0 87.5L412.0 86.7L413.8 85.7L414.8 84.8L416.7 82.2L417.8 78.8L418.1 72.5L417.9 69.2L417.6 67.5L416.5 64.5L414.8 62.4L413.2 61.2L410.8 60.1L408.0 59.6L379.8 59.6L377.2 60.1L375.0 61.2L373.5 62.3L372.0 63.9L371.0 65.8L370.3 68.5L370.2 78.5L371.2 82.1L372.8 84.3L374.2 85.6L376.8 86.8L379.2 87.5L381.5 87.7L404.5 87.7L409.0 87.5ZM633.0 76.0L633.5 75.5L633.3 75.0L627.5 65.5L626.8 64.4L626.2 64.2L625.8 64.3L625.2 64.8L618.7 75.2L619.0 75.9L619.8 76.1L633.0 76.0ZM272.0 134.8L262.0 134.8L262.0 118.9L273.1 131.0L273.5 132.0L273.3 133.0L272.0 134.8Z",vg:"M759.8 103.5L703.5 103.6L696.5 102.7L693.0 101.7L688.5 99.6L687.0 98.6L684.4 96.5L681.0 92.8L679.0 89.2L677.9 86.5L677.0 82.8L676.4 77.5L676.4 70.0L676.9 65.8L678.1 60.5L680.0 56.2L681.2 54.3L683.1 52.0L685.2 50.0L687.8 48.2L691.5 46.0L694.2 45.0L698.2 44.0L703.5 43.6L710.8 43.6L757.5 43.7L764.0 42.7L764.5 42.8L764.8 43.2L764.7 43.8L759.7 50.5L757.2 52.7L755.0 53.8L752.2 54.2L704.8 54.2L699.5 55.2L695.5 57.1L694.1 58.2L692.1 60.5L691.1 62.2L690.1 65.0L689.6 69.0L689.4 77.0L689.6 79.8L690.1 82.5L691.2 85.5L693.3 88.2L696.2 90.6L698.5 91.7L702.0 92.6L704.2 92.8L747.0 92.8L748.0 92.6L748.4 92.2L748.6 91.2L748.6 79.0L748.5 78.4L748.0 78.0L711.2 77.9L710.5 77.7L710.4 77.0L713.0 73.2L715.0 71.1L716.5 70.0L719.0 68.9L760.0 69.0L760.6 69.5L760.8 70.5L760.8 102.0L760.5 103.0L759.8 103.5ZM859.8 103.5L800.2 103.6L792.0 102.7L788.8 101.7L784.5 99.7L780.2 96.6L777.1 93.0L775.0 89.5L774.0 87.1L773.2 84.2L772.8 81.8L772.6 77.0L772.6 70.8L772.8 67.8L774.0 61.5L775.1 58.8L776.1 56.8L777.1 55.0L779.2 52.2L781.3 50.2L784.0 48.2L787.8 46.2L790.5 45.1L795.2 44.0L801.2 43.6L853.8 43.7L858.8 43.0L859.5 43.1L859.8 43.5L859.7 44.2L856.6 48.8L854.2 51.5L852.8 52.8L851.0 53.8L848.8 54.2L799.2 54.2L795.2 55.1L792.8 56.2L791.2 57.2L789.2 58.9L788.1 60.2L787.1 61.8L786.1 64.2L785.7 68.0L786.0 68.5L786.8 68.8L845.0 68.9L845.6 69.2L845.8 70.0L845.8 76.5L845.6 77.2L845.2 77.6L844.2 77.9L840.2 77.9L786.8 77.9L786.0 78.1L785.7 79.0L786.0 83.2L787.1 86.0L788.1 87.5L789.9 89.5L791.5 90.7L793.2 91.7L796.5 92.7L801.5 93.2L859.8 93.1L860.5 93.7L860.7 94.5L860.7 102.0L860.5 103.0L859.8 103.5ZM408.8 103.5L406.2 103.7L380.8 103.6L373.2 102.8L369.8 101.7L365.2 99.6L362.2 97.7L358.2 93.9L356.1 90.8L355.1 88.8L354.0 86.0L353.2 82.8L352.8 77.5L352.8 69.2L353.2 64.8L355.0 59.0L357.1 55.0L360.2 51.1L364.0 48.1L367.8 46.1L370.9 45.0L374.8 44.0L381.0 43.4L407.0 43.4L413.2 44.0L417.3 45.0L420.2 46.1L422.5 47.1L425.5 49.1L428.5 51.8L430.6 54.5L432.6 58.2L433.8 61.2L434.8 66.0L434.9 81.5L433.8 86.1L432.8 88.8L430.7 92.5L428.5 95.0L425.8 97.6L422.8 99.7L420.8 100.7L418.2 101.7L415.0 102.7L408.8 103.5ZM670.2 103.0L658.2 103.0L657.2 102.8L651.5 93.8L650.5 92.7L649.8 92.5L602.0 92.6L601.2 92.9L600.9 93.2L594.8 102.5L594.2 102.8L581.8 103.1L581.1 102.8L581.0 102.2L607.1 61.2L616.2 47.2L617.2 46.2L619.0 45.1L621.8 44.1L624.0 43.8L629.0 43.8L631.0 44.1L634.0 45.1L635.8 46.2L637.6 48.2L658.7 82.2L661.1 86.5L670.8 101.7L670.9 102.5L670.2 103.0ZM308.0 102.8L301.2 102.7L298.0 101.6L296.2 100.5L295.0 99.2L294.0 97.8L278.2 68.8L276.6 65.5L265.9 46.2L265.4 45.0L265.8 44.3L266.5 44.1L277.5 44.1L278.6 44.5L279.6 46.0L280.1 47.2L282.6 51.5L291.1 67.2L293.6 71.5L295.2 74.8L297.6 78.8L299.2 82.0L302.2 87.2L303.5 89.2L304.2 89.7L305.0 89.8L305.9 89.5L306.6 88.8L312.6 78.2L318.1 68.0L331.2 45.0L332.0 44.4L332.8 44.2L341.2 44.3L344.2 44.0L344.8 44.1L345.2 44.5L345.0 45.5L344.2 46.8L342.7 49.8L325.1 80.5L315.6 97.8L314.5 99.4L313.2 100.6L311.2 101.7L308.0 102.8ZM525.2 102.8L470.0 102.8L464.0 101.8L460.2 100.7L457.8 99.6L453.2 96.7L451.1 94.5L449.0 91.5L448.0 89.3L447.1 86.5L446.4 83.0L446.2 78.5L446.2 45.5L446.6 44.5L447.5 44.0L456.5 44.1L457.2 44.2L457.7 44.8L457.9 45.8L457.9 78.8L459.1 83.8L461.2 87.2L462.8 88.7L466.0 90.7L468.8 91.6L471.0 91.9L525.0 91.9L525.6 92.2L525.9 93.2L525.9 101.8L525.7 102.5L525.2 102.8ZM552.8 102.8L542.8 102.9L542.2 102.8L541.8 102.2L541.8 56.5L541.5 55.2L540.8 55.0L509.8 55.1L505.5 56.2L503.5 57.0L501.8 58.2L501.0 58.2L500.8 57.8L501.0 57.0L504.1 52.2L506.0 50.0L509.0 47.2L511.0 46.0L513.5 45.0L518.0 44.4L584.5 44.5L590.0 44.3L591.5 44.1L592.0 44.1L592.4 44.5L592.3 45.5L588.5 51.0L586.3 53.5L584.2 54.8L582.2 55.1L554.8 55.0L553.9 55.5L553.6 58.8L553.6 101.2L553.4 102.2L552.8 102.8ZM408.6 92.8L413.5 91.6L415.5 90.6L418.2 88.6L419.5 87.2L420.7 85.5L421.6 83.8L422.6 81.0L422.9 78.5L423.1 73.5L423.1 70.2L422.7 66.5L421.7 63.2L420.6 61.2L419.5 59.8L417.8 58.0L415.2 56.2L412.8 55.2L408.2 54.2L380.5 54.2L376.0 55.0L373.5 56.0L370.5 58.1L368.2 60.3L367.0 62.2L366.1 64.5L365.2 68.5L365.0 71.0L365.0 78.5L366.1 83.2L367.1 85.5L368.2 87.3L370.6 89.5L372.5 90.7L374.5 91.7L379.3 92.8L408.6 92.8ZM642.6 81.2L642.9 80.8L642.7 80.0L636.1 69.8L628.6 57.5L627.5 56.4L626.0 56.1L625.2 56.3L624.0 57.5L617.7 67.5L613.1 74.5L609.9 79.8L609.5 80.8L609.8 81.3L610.8 81.5L642.0 81.4L642.6 81.2Z"};var Rt=.265,e2=1.34;async function Lf(i=1){await Promise.race([Promise.all([document.fonts.load('800 90px "Lata SR"',"CLEAN"),document.fonts.load("500 40px Archivo")]),new Promise(N=>setTimeout(N,2500))]);let e=i?3072:2048,t=e/3072,n=Math.round(2230*t),r=document.createElement("canvas");r.width=e,r.height=n;let s=r.getContext("2d");s.scale(t,t);let a=865;s.fillStyle="#0b0c0b",s.fillRect(0,0,3072,a);let o=s.createLinearGradient(0,a,0,2230);o.addColorStop(0,"#27b51a"),o.addColorStop(.5,"#1fae14"),o.addColorStop(1,"#19a010"),s.fillStyle=o,s.fillRect(0,a,3072,2230-a),s.fillStyle="#0b0c0b",s.fillRect(0,a-3,3072,6);let c=N=>{s.save(),s.translate(N,0);let k=s.createLinearGradient(0,120,0,470);k.addColorStop(0,"#0f7d17"),k.addColorStop(.5,"#1ea51f"),k.addColorStop(1,"#35bf2b"),s.save(),s.translate(-274,185),s.scale(2,2.35),s.fillStyle="#e9eeea",s.fill(new Path2D(ua.xo),"evenodd"),s.fillStyle=k,s.fill(new Path2D(ua.xg),"evenodd"),s.restore();let H=1.6,X=s.createLinearGradient(0,38,0,108);X.addColorStop(0,"#35c12c"),X.addColorStop(1,"#128a1c"),s.save(),s.translate(-563*H,505),s.scale(H,H*1.9),s.translate(0,-30),s.fillStyle="#e9eeea",s.fill(new Path2D(ua.vo),"evenodd"),s.fillStyle=X,s.fill(new Path2D(ua.vg),"evenodd"),s.restore(),s.fillStyle="#0c100c",s.textAlign="center",s.textBaseline="alphabetic",s.font='800 172px "Lata SR",Archivo,Arial',["CLEAN","ENERGY","DRINK"].forEach((B,Z)=>s.fillText(B,0,1090+Z*152)),s.textAlign="left",s.font="500 66px Archivo,Arial",[["+ Powered by Natural Plant",0],["Energy (Ginseng, Guarana &",44],["Yerba Mate)",44],["+ Herbal Energy Formula",0],["+ Allergen-Free",0],["+ Non-GMO Ingredients Used",0]].forEach(([B,Z],re)=>s.fillText(B,-405+Z,1500+re*82)),s.font="500 60px Archivo,Arial",s.fillText("Net Contents 8.4 fl oz",-405,2050),s.restore()};c(768),c(2304),s.fillStyle="#0c100c";for(let N of[0,1536,3072])for(let k=0;k<34;k++){let H=-150,X=1420+k*19;for(;H<140;){let B=12+(k*37+H*H)%31;s.fillRect(N+H,X,B,7),H+=B+8}}let l=new wn(r);l.colorSpace=Vt,l.anisotropy=16,l.wrapS=Si;let h=i?1024:512,u=new Float32Array(h*h),f=(N=>()=>(N=Math.imul(N^N>>>15,1|N),N^=N+Math.imul(N^N>>>7,61|N),((N^N>>>14)>>>0)/4294967296))(20),d=(N,k,H,X)=>{let B=H*.62;for(let Z=-Math.ceil(H*X);Z<=Math.ceil(H*X);Z++)for(let re=-Math.ceil(B);re<=Math.ceil(B);re++){let ue=(re/B)**2+(Z/(H*X))**2;if(ue<1){let Ue=((N+re)%h+h)%h|0,te=k+Z|0;if(te>=0&&te<h){let me=Math.sqrt(1-ue)*H;me>u[te*h+Ue]&&(u[te*h+Ue]=me)}}}},v=h/1024;for(let N=0;N<1500;N++)d(f()*h,f()*h,(1.2+Math.pow(f(),5)*8.5)*v,1+f()*.35);for(let N=0;N<26;N++){let k=f()*h,H=f()*h*.8,X=(5+f()*5)*v;d(k,H,X,1.35);for(let B=1;B<14;B++)f()<.5&&d(k+(f()-.5)*2,H-B*9*v,(1+f()*1.6)*v,1.3)}let _=document.createElement("canvas");_.width=_.height=h;let g=_.getContext("2d"),p=g.createImageData(h,h),S=p.data;for(let N=0;N<h;N++)for(let k=0;k<h;k++){let H=u[N*h+(k+1)%h]-u[N*h+(k+h-1)%h],X=u[Math.min(h-1,N+1)*h+k]-u[Math.max(0,N-1)*h+k],B=-H*.5,Z=X*.5,re=Math.hypot(B,Z,1),ue=4*(N*h+k);S[ue]=(B/re*.5+.5)*255,S[ue+1]=(Z/re*.5+.5)*255,S[ue+2]=(1/re*.5+.5)*255,S[ue+3]=255}g.putImageData(p,0,0);let M=new wn(_);M.wrapS=Si,M.anisotropy=8;let x=new Dt,A=(N,k)=>new Me(N,k),C=new On({map:l,metalness:.22,roughness:.3,clearcoat:1,clearcoatRoughness:.06,clearcoatNormalMap:M,clearcoatNormalScale:new Me(.9,.9),normalMap:M,normalScale:new Me(.35,.35),envMapIntensity:1.25}),L=[[Rt*.8,.045],[Rt*.93,.075],[Rt*.985,.115],[Rt,.16],[Rt,.4],[Rt,.8],[Rt,1.1],[Rt,1.165],[Rt*.99,1.2],[Rt*.965,1.232],[Rt*.93,1.262],[Rt*.905,1.285]],D=new Fn(L.map(N=>A(...N)),i?96:56);{let N=D.attributes.position,k=D.attributes.uv;for(let H=0;H<N.count;H++)k.setY(H,(N.getY(H)-.045)/1.24)}D.computeVertexNormals();let y=new On({color:"#d9dde0",metalness:1,roughness:.22,clearcoat:.4,envMapIntensity:1.3}),T=new On({color:"#c6cace",metalness:1,roughness:.34,envMapIntensity:1.15}),R=(N,k,H=72)=>{let X=new Fn(N.map(Z=>A(...Z)),i?H:40),B=new Je(X,k);return x.add(B),B};x.add(new Je(D,C)),R([[Rt*.905,1.284],[Rt*.9,1.296],[Rt*.925,1.304],[Rt*.948,1.316],[Rt*.952,1.33],[Rt*.94,1.341],[Rt*.915,1.343],[Rt*.893,1.336],[Rt*.884,1.318],[Rt*.872,1.285],[Rt*.852,1.272],[Rt*.825,1.274],[Rt*.812,1.288],[Rt*.8,1.293],[Rt*.6,1.292],[Rt*.58,1.288],[Rt*.2,1.288],[0,1.288]],y),R([[0,.05],[Rt*.5,.035],[Rt*.66,.012],[Rt*.7,0],[Rt*.745,0],[Rt*.78,.018],[Rt*.8,.046]],T),((N,k,H,X)=>{let B=new An;B.absellipse(0,0,N+H,k+H,0,Math.PI*2);let Z=new Nn;Z.absellipse(0,0,N,k,0,Math.PI*2,!0),B.holes.push(Z);let re=new Wn(B,{depth:.004,bevelEnabled:!0,bevelSize:.0022,bevelThickness:.0022,bevelSegments:2,curveSegments:26});re.rotateX(-Math.PI/2);let ue=new Je(re,y);return ue.position.set(0,1.288,X),x.add(ue),ue})(.066,.052,.003,.098);{let N=new An,k=.056;N.moveTo(-k*.72,.075),N.bezierCurveTo(-k*.9,.11,k*.9,.11,k*.72,.075),N.bezierCurveTo(k*.95,.03,k,-.03,k*.98,-.075),N.bezierCurveTo(k*.9,-.135,-k*.9,-.135,-k*.98,-.075),N.bezierCurveTo(-k,-.03,-k*.95,.03,-k*.72,.075);let H=new Nn;H.absellipse(0,-.072,.034,.034,0,Math.PI*2,!0),N.holes.push(H);let X=new Nn;X.absellipse(0,0,.026,.015,0,Math.PI*2,!0),N.holes.push(X);let B=new Wn(N,{depth:.007,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:18});B.rotateX(-Math.PI/2),B.rotateY(Math.PI);let Z=new Je(B,y);Z.position.set(0,1.297,0),Z.rotation.x=.05,x.add(Z);let re=new Je(new en(.014,.017,.012,20),y);re.position.set(0,1.308,-0),x.add(re)}if(x.traverse(N=>{N.isMesh&&(N.castShadow=!0,N.receiveShadow=!0)}),i){let k=new ei(1,10,8),H=new On({color:"#ffffff",roughness:.02,metalness:0,transparent:!0,opacity:.34,envMapIntensity:2.6,clearcoat:1,depthWrite:!1}),X=new Rn(k,H,170),B=new Pt,Z=new bn,re=new on;for(let ue=0;ue<170;ue++){let Ue=f()*Math.PI*2,te=.17+f()*.98,me=.0028+Math.pow(f(),3)*.0085;re.set(0,Ue,0),B.compose(new O(Math.sin(Ue)*Rt,te,Math.cos(Ue)*Rt),Z.setFromEuler(re),new O(me,me*(1.1+f()*.5),me*.55)),X.setMatrixAt(ue,B)}x.add(X)}return x.children[0].rotation.y=-Math.PI/2,x.userData={body:C,H:e2},x}function Rf(i){let e=new hn(1,1,1,7,7,7),t=e.attributes.position,n=new O;for(let a=0;a<t.count;a++){n.fromBufferAttribute(t,a);let o=n.clone().clampScalar(-.36,.36),c=n.clone().sub(o);c.lengthSq()>0&&c.normalize().multiplyScalar(.14),n.copy(o).add(c);let l=1+.03*Math.sin(n.x*9+n.y*7)*Math.sin(n.z*8+2);t.setXYZ(a,n.x*l,n.y*l,n.z*l)}e.computeVertexNormals();let r=new On({color:"#d9eefb",roughness:.09,transparent:!0,envMapIntensity:2.1,clearcoat:1,side:tn,depthWrite:!0});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vI;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vI=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vI;`).replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),1.6);float cl0=smoothstep(.35,.0,length(vI*vec3(1.,1.3,1.)))*.5+.5*smoothstep(.02,.0,abs(sin(vI.x*23.+vI.y*17.)*sin(vI.z*19.+vI.x*11.))-.02);diffuseColor.a=clamp(.30+.62*fr+.18*cl0,0.,.94);outgoingLight+=vec3(.75,.92,1.)*(.05+.16*fr+.07*cl0);
#include <opaque_fragment>`)};let s=new Rn(e,r,i);return s.castShadow=!0,s}var hh=document,Di=i=>new rt(i),Tl=i=>{let e=0,t=0;i.forEach(u=>{e+=u.attributes.position.count,t+=u.index.count});let n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e*2),o=new Uint32Array(t),c=0,l=0;i.forEach(u=>{n.set(u.attributes.position.array,c*3),r.set(u.attributes.normal.array,c*3),a.set(u.attributes.uv.array,c*2);let f=Di(u.userData.c||"#fff");for(let d=0;d<u.attributes.position.count;d++)s.set([f.r,f.g,f.b],(c+d)*3);for(let d=0;d<u.index.count;d++)o[l+d]=u.index.array[d]+c;c+=u.attributes.position.count,l+=u.index.count});let h=new Zt;return h.setAttribute("position",new Nt(n,3)),h.setAttribute("normal",new Nt(r,3)),h.setAttribute("color",new Nt(s,3)),h.setAttribute("uv",new Nt(a,2)),h.setIndex(new Nt(o,1)),h},br=(i,e)=>(i.userData.c=e,i),If=null;function Pf(i){let e=hh.createElement("canvas");e.width=512,e.height=160;let t=e.getContext("2d");t.lineCap="round";for(let r=0;r<92;r++){let s=r/91,a=8+s*480,o=74*Math.pow(Math.sin(Math.PI*Math.min(1,s*.86+.12)),.55);for(let c of[-1,1])t.strokeStyle=i?"#fff":["#4a8f34","#377a29","#5ba03c","#2f6b24"][(r*7+(c>0?2:0))%4],t.lineWidth=5.2,t.beginPath(),t.moveTo(a,80),t.quadraticCurveTo(a+o*.28,80+c*o*.45,a+o*.42+r*13%7,80+c*o),t.stroke()}t.strokeStyle=i?"#fff":"#a3b862",t.lineWidth=6,t.beginPath(),t.moveTo(0,80),t.lineTo(500,80),t.stroke();let n=new wn(e);return n.colorSpace=Vt,n.anisotropy=4,n}function Df(i={}){let e=new en(.17,.29,7.4,12,8);{let s=e.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a)/7.4+.5,c=1+.3*Math.sin(o*Math.PI);s.setX(a,s.getX(a)*c),s.setZ(a,s.getZ(a)*c)}}e.computeVertexNormals(),e.translate(0,3.7,0),br(e,i.trunk||"#cfc8b8");let t=[e];for(let s=0;s<10;s++){let a=new Gs(.235+.045*Math.sin((s+1)/11*Math.PI),.018,5,14);a.rotateX(Math.PI/2),a.translate(0,.5+s*.66,0),t.push(br(a,i.ring||i.trunk||"#a59d8c"))}let n=new en(.1,.2,1.25,10);n.translate(0,7.9,0),t.push(br(n,i.shaft||"#86ad42"));let r=[];for(let s=0;s<19;s++){let a=new Kt(1,1,9,2),o=a.attributes.position,c=s*2.39996,l=[1.2,.8,.45,.12][s%4],h=3.3+s%3*.35;for(let u=0;u<o.count;u++){let f=o.getX(u)+.5,d=o.getY(u)*2,v=h*f*(1-.16*f),_=l*2.2*f-(2.5-l*.5)*f*f-.42*Math.abs(d)*(1-.3*f);o.setXYZ(u,v*Math.cos(c)-d*.78*Math.sin(c),8.4+_,v*Math.sin(c)+d*.78*Math.cos(c))}a.computeVertexNormals(),r.push(a)}return[Tl(t),Tl(r)]}function Cl(i,e,t){let n=new Dt;n.visible=!1,i.add(n);let r=new Pt,s=new bn,a=new on,o=new O,c=new O,l=(te,me)=>{let Ge=Math.sin(te*127.1+me*311.7)*43758.5453;return Ge-Math.floor(Ge)},h=(te,me)=>(te%me+me)%me,u=[],f=(te,me,Ge,se)=>{let Y=new Je(new Kt(te,me),bl(se));return Y.rotation.x=-Math.PI/2,Y.position.y=Ge,Y.receiveShadow=!0,n.add(Y),u.push(Y.material),Y};f(760,760,-.09,{color:"#7fa344",vr:1.5,k:.035,rough:.95,env:.3,cb:"#a9803f",paint:"b+=smoothstep(.62,.80,w1.g)*.55;"}),f(760,12.6,-.05,{color:"#b98255",vr:1.6,k:.07,rough:.95,env:.3,cb:"#7fa344",paint:"b+=smoothstep(5.2,6.2,abs(p.y)+(w1.g-.5)*2.2);"}),f(760,8.6,-.005,{color:"#55575e",vr:1.6,k:.1,rough:.84,bump:.11,env:.5,ca:"#f4f1e6",cb:"#ffc31c",paint:"a+=li(abs(p.y)-3.85,.075);float q=fract(p.x/4.8);b+=li(p.y,.085)*step(q,.52);"});let d=te=>new Hs(te),v=60,[_,g]=Df(),p=new Rn(_,d({vertexColors:!0}),v),S=new Rn(g,d({map:Pf(),alphaTest:.42,side:tn,emissive:"#35631f",emissiveIntensity:.3}),v);p.frustumCulled=S.frustumCulled=!1,S.instanceMatrix=p.instanceMatrix,p.castShadow=S.castShadow=!0,S.customDepthMaterial=new Ei({depthPacking:gr,map:S.material.map,alphaTest:.42}),n.add(p,S);let M=216,x=[...Array(v)].map((te,me)=>{let Ge=me%4===3;return{x:me*3.6+l(me,1)*3,z:Ge?11+l(me,2)*20:-(9.2+Math.pow(l(me,2),1.5)*40),s:.85+l(me,3)*.5,a:l(me,4)*6.28,far:Ge}}),A=Tl([br(new en(.1,.15,8.4,9).translate(0,4.2,0),"#6e5844"),br(new hn(.13,.13,2.3).translate(0,7.7,0),"#6e5844"),...[-.95,0,.95].map(te=>br(new en(.05,.07,.22,7).translate(0,7.88,te),"#d7dde0"))]),C=12,L=new Rn(A,d({vertexColors:!0}),C);L.frustumCulled=!1,L.castShadow=!0,n.add(L);let D=new Dt;{let te=[];for(let Ge=0;Ge<C;Ge++)for(let se of[-.95,0,.95])for(let Y=0;Y<8;Y++){let K=Y/8,ye=(Y+1)/8,tt=$e=>7.98-1.1*4*$e*(1-$e)*.5;te.push(new O((Ge+K)*18,tt(K),se),new O((Ge+ye)*18,tt(ye),se))}let me=new cr(new Zt().setFromPoints(te),new lr({color:"#2b2622",transparent:!0,opacity:.55}));me.frustumCulled=!1,D.add(me),n.add(D)}let y=new Rn(new en(.06,.08,1.3,6),d({color:"#8a7358"}),72);y.frustumCulled=!1,y.castShadow=!0,n.add(y);let T=(()=>{let te=hh.createElement("canvas");te.width=te.height=128;let me=te.getContext("2d");me.lineCap="round";for(let se=0;se<46;se++){let Y=10+se/46*108,K=50+se*37%58;me.strokeStyle=["#93ba52","#76a23f","#a9c968","#688f36"][se%4],me.lineWidth=3.2,me.beginPath(),me.moveTo(64+(Y-64)*.45,128),me.quadraticCurveTo(Y,128-K*.5,Y+se*13%17-8,128-K),me.stroke()}let Ge=new wn(te);return Ge.colorSpace=Vt,Ge})(),R=Tl([0,1,2].map(te=>br(new Kt(1.5,1).translate(0,.5,0).rotateY(te*Math.PI/3),"#fff"))),G=420,N=new Rn(R,d({map:T,alphaTest:.4,side:tn,emissive:"#7fa344",emissiveIntensity:.3}),G);N.frustumCulled=!1,n.add(N);let k=[...Array(G)].map((te,me)=>{let Ge=me%5===0;return{x:l(me,5)*M,z:(Ge?1:-1)*(5.9+Math.pow(l(me,6),2.2)*(Ge?8:26)),s:.32+l(me,7)*.55,a:l(me,8)*3}}),H=new Dt;for(let te=0;te<22;te++){let me=te/22*Math.PI*2,Ge=new Je(new ei(1,28,12),new jn({fog:!1}));Ge.position.set(Math.cos(me)*(230+te%3*30),-8,Math.sin(me)*(230+te%3*30)),Ge.scale.set(54+te*37%26,13+te*53%13+te%3*5,46),Ge.rotation.y=-me+Math.PI/2,Ge.userData.k=.52+te%3*.14,H.add(Ge)}n.add(H);let X=(te,me)=>{let Ge=hh.createElement("canvas");Ge.width=1024,Ge.height=420;let se=Ge.getContext("2d");se.fillStyle="#0c4da2",se.fillRect(0,0,1024,420),se.strokeStyle="#fff",se.lineWidth=14,se.beginPath(),se.roundRect(22,22,980,376,26),se.stroke(),se.fillStyle="#fff",se.textAlign="center",se.textBaseline="middle",se.font='900 150px "Archivo Black X",Arial';let Y=se.measureText(te).width;se.font=`900 ${Math.min(150,150*860/Y)}px "Archivo Black X",Arial`,se.fillText(te,512,175),se.font="600 64px Archivo,Arial",se.fillText(me,512,315);let K=new wn(Ge);K.colorSpace=Vt,K.anisotropy=8;let ye=new Dt,tt=new Je(new Kt(6.2,2.54),new Tn({map:K,roughness:.4,emissive:"#fff",emissiveMap:K,emissiveIntensity:.32}));tt.position.set(0,4.2,.07);let $e=new Je(new hn(6.32,2.66,.1),d({color:"#aeb4ba"}));$e.position.set(0,4.2,0),$e.castShadow=!0,ye.add(tt,$e);for(let xt of[-2.1,2.1]){let Et=new Je(new en(.085,.085,4.4,10),d({color:"#9aa0a6"}));Et.position.set(xt,2,-.06),Et.castShadow=!0,ye.add(Et)}return n.add(ye),ye},B=X("LAS TUNAS","salida 6:40 a.m."),Z=X("CAMAG\xDCEY","llegada"),re=[[0,"#ffc98c","#54508c","#ffe3a0",1,"#ffbe84",2.3,[60,9,-34]],[.22,"#ffe3bd","#4f94d4","#fff4cf",.7,"#ffe6c2",2.8,[48,28,-34]],[.5,"#d6ecf8","#2a82cf","#ffffff",.55,"#fffaf0",3.1,[14,62,30]],[.78,"#ffe2b4","#4a86c6","#fff0c4",.7,"#ffe0b0",2.9,[-46,30,26]],[1,"#ffb36a","#6a4a94","#ffe09a",1.1,"#ffa860",2.5,[-70,11,-24]],[1.12,"#ff8a52","#3a2c66","#ffd27a",1.3,"#ff9a5a",2.1,[70,5.5,-3]]].map(te=>({p:te[0],hor:Di(te[1]),top:Di(te[2]),glow:Di(te[3]),gk:te[4],sun:Di(te[5]),ki:te[6],dir:te[7]})),ue={hor:Di("#fff"),top:Di("#fff"),glow:Di("#fff"),sun:Di("#fff"),gk:0,ki:0,dir:[0,0,0]},Ue=0;return{g:n,look(te){let me=0;for(;me<re.length-2&&te>re[me+1].p;)me++;let Ge=re[me],se=re[me+1],Y=ft(Ge.p,se.p,te);for(let K of["hor","top","glow","sun"])ue[K].copy(Ge[K]).lerp(se[K],Y);return ue.gk=Ye(Ge.gk,se.gk,Y),ue.ki=Ye(Ge.ki,se.ki,Y),ue.dir=Ge.dir.map((K,ye)=>Ye(K,se.dir[ye],Y)),H.children.forEach(K=>K.material.color.set("#4d7a4a").lerp(ue.hor,K.userData.k)),ue},update(te,me,Ge={}){Ue=te,u.forEach(se=>se.userData.off.value=Ue),x.forEach((se,Y)=>{let K=h(se.x-Ue,M)-78,ye=se.s;se.far&&(ye*=ft(20,36,K)),a.set(0,se.a,0),r.compose(o.set(K,-.08,se.z),s.setFromEuler(a),c.setScalar(Math.max(ye,.001))),p.setMatrixAt(Y,r)}),p.instanceMatrix.needsUpdate=!0;for(let se=0;se<C;se++)r.makeTranslation(h(se*18-Ue,216)-78,-.05,-7.6),L.setMatrixAt(se,r);L.instanceMatrix.needsUpdate=!0,D.position.set(-h(Ue,18)-78,0,-7.6);for(let se=0;se<72;se++)r.makeTranslation(h(se*3-Ue,216)-78,.5,-8.6),y.setMatrixAt(se,r);if(y.instanceMatrix.needsUpdate=!0,k.forEach((se,Y)=>{a.set(0,se.a,0),r.compose(o.set(h(se.x-Ue,M)-78,-.08,se.z),s.setFromEuler(a),c.setScalar(se.s)),N.setMatrixAt(Y,r)}),N.instanceMatrix.needsUpdate=!0,B.visible=Ge.s1!==void 0,B.visible){let se=7+Ge.s1-Ue;B.position.set(se,0,-6.4),B.rotation.y=-.85,B.visible=se>-60&&se<90}if(Z.visible=Ge.sign!==void 0,Z.visible){let se=Ge.sign-Ue-(Ge.narrow?5:3.6);Z.position.set(se,0,Ge.narrow?-8.4:-6.6),Z.rotation.y=.22,Z.visible=se<120}}}}Cl.palm=i=>{let[e,t]=Df({trunk:i.trunk,ring:i.leaf,shaft:i.leaf}),n=new Dt,r=new Je(e,new Tn({vertexColors:!0,roughness:.6,envMapIntensity:.5})),s=If=If||Pf(!0),a=new Je(t,new Tn({color:i.leaf,map:s,alphaTest:.42,side:tn,roughness:.6,envMapIntensity:.5}));return a.customDepthMaterial=new Ei({depthPacking:gr,map:s,alphaTest:.42}),r.castShadow=a.castShadow=!0,n.add(r,a),n};function Uf(i,e){let t=()=>{let l=new Hn(4,4,{samples:e,type:zn,depthBuffer:!0});return l.texture.colorSpace=Vt,l.texture.internalFormat="RGBA8",l.texture.generateMipmaps=!1,l.isXRRenderTarget=!0,l},n=null,r=null,s={tA:{value:null},tB:{value:null},t:{value:0},ty:{value:0},as:{value:1},T:{value:0},c:{value:new Me},ca:{value:new rt},cb:{value:new rt}},a=new Je(new Kt(2,2),new Jt({uniforms:s,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    gl_FragColor=vec4(o,1.);}`}));a.frustumCulled=!1;let o=new Ti;o.add(a);let c=new dr(-1,1,1,-1,0,1);return{u:s,get a(){return n},get b(){return r},size(l,h){n||(n=t(),r=t(),s.tA.value=n.texture,s.tB.value=r.texture),(n.width!==l||n.height!==h)&&(n.setSize(l,h),r.setSize(l,h))},compile(){return i.compileAsync(o,c)},draw(){i.setRenderTarget(null),i.render(o,c)}}}var fa={S:{w:.882,c:[["M",.438,-.012],["Q",.351,-.012,.277,-.003],["Q",.203,.006,.1475,.027],["Q",.092,.048,.061,.085],["Q",.03,.122,.03,.179],["Q",.03,.191,.0315,.207],["Q",.033,.223,.037,.233],["L",.278,.233],["Q",.275,.226,.274,.219],["Q",.273,.212,.273,.207],["Q",.273,.182,.2915,.1685],["Q",.31,.155,.3435,.1505],["Q",.377,.146,.421,.146],["Q",.444,.146,.471,.1475],["Q",.498,.149,.5225,.1535],["Q",.547,.158,.5625,.168],["Q",.578,.178,.578,.196],["Q",.578,.213,.555,.2225],["Q",.532,.232,.4935,.2375],["Q",.455,.243,.4075,.2485],["Q",.36,.254,.312,.263],["Q",.269,.271,.229,.2845],["Q",.189,.298,.157,.319],["Q",.125,.34,.1065,.3715],["Q",.088,.403,.088,.448],["Q",.088,.517,.122,.565],["Q",.156,.613,.214,.643],["Q",.272,.673,.3455,.6865],["Q",.419,.7,.498,.7],["Q",.574,.7,.6405,.69],["Q",.707,.68,.757,.659],["Q",.807,.638,.8355,.604],["Q",.864,.57,.864,.521],["Q",.864,.513,.863,.503],["Q",.862,.493,.859,.476],["L",.62,.476],["Q",.621,.481,.621,.4845],["Q",.621,.488,.621,.49],["Q",.621,.516,.5935,.533],["Q",.566,.55,.502,.55],["Q",.45,.55,.4165,.543],["Q",.383,.536,.3665,.525],["Q",.35,.514,.35,.501],["Q",.35,.485,.3685,.476],["Q",.387,.467,.419,.4615],["Q",.451,.456,.4915,.4515],["Q",.532,.447,.575,.441],["Q",.623,.434,.6705,.4225],["Q",.718,.411,.7565,.391],["Q",.795,.371,.818,.3385],["Q",.841,.306,.841,.257],["Q",.841,.185,.8085,.134],["Q",.776,.083,.72,.0505],["Q",.664,.018,.5915,.003],["Q",.519,-.012,.438,-.012],["Z"]]},O:{w:1.008,c:[["M",.476,-.012],["Q",.343,-.012,.2485,.023],["Q",.154,.058,.1035,.124],["Q",.053,.19,.053,.283],["Q",.053,.362,.0785,.4295],["Q",.104,.497,.15,.548],["Q",.195,.598,.2575,.6315],["Q",.32,.665,.3965,.6825],["Q",.473,.7,.561,.7],["Q",.694,.7,.7885,.6645],["Q",.883,.629,.9335,.563],["Q",.984,.497,.984,.403],["Q",.984,.323,.9575,.2545],["Q",.931,.186,.883,.135],["Q",.838,.087,.776,.054],["Q",.714,.021,.638,.0045],["Q",.562,-.012,.476,-.012],["Z"],["M",.486,.159],["Q",.533,.159,.573,.1715],["Q",.613,.184,.6445,.2075],["Q",.676,.231,.696,.263],["Q",.716,.295,.722,.333],["Q",.724,.346,.7255,.355],["Q",.727,.364,.7275,.37],["Q",.728,.376,.7285,.3805],["Q",.729,.385,.729,.389],["Q",.729,.431,.708,.4625],["Q",.687,.494,.647,.5115],["Q",.607,.529,.551,.529],["Q",.504,.529,.464,.5165],["Q",.424,.504,.393,.481],["Q",.362,.458,.342,.4265],["Q",.322,.395,.316,.357],["Q",.314,.344,.3125,.335],["Q",.311,.326,.3105,.3195],["Q",.31,.313,.3095,.309],["Q",.309,.305,.309,.301],["Q",.309,.259,.33,.227],["Q",.351,.195,.3905,.177],["Q",.43,.159,.486,.159],["Z"]]},B:{w:.93,c:[["M",.028,0],["L",.149,.688],["L",.723,.688],["Q",.78,.688,.8245,.6695],["Q",.869,.651,.895,.6175],["Q",.921,.584,.921,.539],["Q",.921,.482,.897,.445],["Q",.873,.408,.8375,.3875],["Q",.802,.367,.765,.359],["L",.764,.355],["Q",.812,.342,.8455,.3115],["Q",.879,.281,.879,.219],["Q",.879,.155,.85,.1055],["Q",.821,.056,.769,.028],["Q",.717,0,.648,0],["Z"],["M",.303,.16],["L",.557,.16],["Q",.576,.16,.5925,.168],["Q",.609,.176,.6195,.1925],["Q",.63,.209,.63,.234],["Q",.63,.253,.6155,.2655],["Q",.601,.278,.578,.278],["L",.324,.278],["Z"],["M",.349,.42],["L",.587,.42],["Q",.601,.42,.6135,.4245],["Q",.626,.429,.637,.438],["Q",.648,.447,.654,.4605],["Q",.66,.474,.66,.492],["Q",.66,.511,.6455,.524],["Q",.631,.537,.608,.537],["L",.37,.537],["Z"]]},R:{w:.943,c:[["M",.028,0],["L",.149,.688],["L",.725,.688],["Q",.799,.688,.8465,.6625],["Q",.894,.637,.9175,.594],["Q",.941,.551,.941,.499],["Q",.941,.443,.923,.394],["Q",.905,.345,.87,.3075],["Q",.835,.27,.783,.248],["L",.872,0],["L",.604,0],["L",.538,.215],["L",.313,.215],["L",.275,0],["Z"],["M",.343,.386],["L",.605,.386],["Q",.625,.386,.643,.3955],["Q",.661,.405,.6725,.4225],["Q",.684,.44,.684,.465],["Q",.684,.491,.6685,.504],["Q",.653,.517,.628,.517],["L",.366,.517],["Z"]]},E:{w:.86,c:[["M",.028,0],["L",.149,.688],["L",.884,.688],["L",.854,.517],["L",.367,.517],["L",.351,.428],["L",.771,.428],["L",.743,.266],["L",.323,.266],["L",.306,.171],["L",.801,.171],["L",.771,0],["Z"]]},U:{w:.989,c:[["M",.466,-.012],["Q",.27,-.012,.1745,.057],["Q",.079,.126,.079,.257],["Q",.079,.277,.081,.297],["Q",.083,.317,.087,.339],["L",.149,.688],["L",.396,.688],["L",.335,.342],["Q",.333,.329,.332,.318],["Q",.331,.307,.331,.296],["Q",.331,.231,.3685,.1955],["Q",.406,.16,.476,.16],["Q",.559,.16,.613,.208],["Q",.667,.256,.682,.342],["L",.743,.688],["L",.99,.688],["L",.925,.323],["Q",.905,.208,.8485,.1335],["Q",.792,.059,.697,.0235],["Q",.602,-.012,.466,-.012],["Z"]]},D:{w:.933,c:[["M",.028,0],["L",.149,.688],["L",.529,.688],["Q",.709,.688,.809,.615],["Q",.909,.542,.909,.407],["Q",.909,.331,.8875,.267],["Q",.866,.203,.827,.154],["Q",.787,.103,.729,.069],["Q",.671,.035,.6,.0175],["Q",.529,0,.448,0],["Z"],["M",.305,.171],["L",.443,.171],["Q",.483,.171,.5175,.183],["Q",.552,.195,.579,.2165],["Q",.606,.238,.6235,.2675],["Q",.641,.297,.647,.333],["Q",.65,.351,.6515,.361],["Q",.653,.371,.6535,.3775],["Q",.654,.384,.654,.389],["Q",.654,.428,.6365,.4565],["Q",.619,.485,.5855,.501],["Q",.552,.517,.504,.517],["L",.366,.517],["Z"]]},A:{w:.954,c:[["M",-.038,0],["L",.415,.688],["L",.687,.688],["L",.899,0],["L",.639,0],["L",.614,.091],["L",.277,.091],["L",.221,0],["Z"],["M",.382,.262],["L",.569,.262],["L",.541,.378],["Q",.539,.386,.5365,.3995],["Q",.534,.413,.5315,.43],["Q",.529,.447,.526,.464],["Q",.523,.481,.521,.495],["L",.514,.495],["Q",.505,.478,.493,.456],["Q",.481,.434,.4695,.413],["Q",.458,.392,.45,.378],["Z"]]},"6":{w:.815,c:[["M",.388,-.012],["Q",.276,-.012,.1995,.0155],["Q",.123,.043,.0845,.1],["Q",.046,.157,.046,.244],["Q",.046,.265,.0485,.2875],["Q",.051,.31,.055,.335],["Q",.078,.466,.132,.546],["Q",.186,.626,.2715,.663],["Q",.357,.7,.473,.7],["Q",.572,.7,.645,.678],["Q",.718,.656,.7585,.6135],["Q",.799,.571,.799,.508],["Q",.799,.498,.798,.4885],["Q",.797,.479,.795,.468],["L",.577,.468],["Q",.578,.473,.5785,.4775],["Q",.579,.482,.579,.486],["Q",.579,.524,.5495,.542],["Q",.52,.56,.472,.56],["Q",.415,.56,.381,.5405],["Q",.347,.521,.3285,.483],["Q",.31,.445,.3,.387],["Q",.332,.407,.369,.4185],["Q",.406,.43,.442,.4345],["Q",.478,.439,.507,.439],["Q",.585,.439,.646,.418],["Q",.707,.397,.7425,.356],["Q",.778,.315,.778,.255],["Q",.778,.191,.7485,.1415],["Q",.719,.092,.6665,.0575],["Q",.614,.023,.543,.0055],["Q",.472,-.012,.388,-.012],["Z"],["M",.391,.129],["Q",.437,.129,.4725,.142],["Q",.508,.155,.527,.181],["Q",.535,.193,.5395,.2075],["Q",.544,.222,.544,.238],["Q",.544,.263,.5295,.2795],["Q",.515,.296,.488,.3045],["Q",.461,.313,.423,.313],["Q",.374,.313,.339,.3],["Q",.304,.287,.286,.259],["Q",.279,.249,.2745,.2335],["Q",.27,.218,.27,.204],["Q",.27,.179,.2845,.1625],["Q",.299,.146,.3265,.1375],["Q",.354,.129,.391,.129],["Z"]]},":":{w:.381,c:[["M",.073,.322],["L",.109,.528],["L",.37,.528],["L",.334,.322],["Z"],["M",.016,0],["L",.052,.206],["L",.313,.206],["L",.277,0],["Z"]]},"4":{w:.819,c:[["M",.398,0],["L",.422,.137],["L",.002,.137],["L",.029,.298],["Q",.079,.345,.135,.4095],["Q",.191,.474,.245,.549],["Q",.299,.624,.34,.7],["L",.58,.7],["Q",.569,.668,.54,.626],["Q",.511,.584,.471,.5375],["Q",.431,.491,.3855,.4455],["Q",.34,.4,.295,.3605],["Q",.25,.321,.211,.292],["L",.449,.292],["L",.474,.43],["Q",.493,.448,.5165,.474],["Q",.54,.5,.563,.529],["Q",.586,.558,.6055,.5855],["Q",.625,.613,.637,.634],["L",.736,.634],["L",.675,.292],["L",.801,.292],["L",.774,.137],["L",.648,.137],["L",.624,0],["Z"]]},"0":{w:.811,c:[["M",.378,-.012],["Q",.255,-.012,.182,.021],["Q",.109,.054,.077,.1125],["Q",.045,.171,.045,.249],["Q",.045,.301,.0545,.3565],["Q",.064,.412,.0845,.4655],["Q",.105,.519,.138,.563],["Q",.162,.595,.193,.6205],["Q",.224,.646,.264,.6635],["Q",.304,.681,.353,.6905],["Q",.402,.7,.462,.7],["Q",.586,.7,.6585,.667],["Q",.731,.634,.763,.575],["Q",.795,.516,.795,.438],["Q",.795,.395,.787,.3465],["Q",.779,.298,.765,.2515],["Q",.751,.205,.731,.168],["Q",.709,.126,.6765,.093],["Q",.644,.06,.601,.0365],["Q",.558,.013,.5025,5e-4],["Q",.447,-.012,.378,-.012],["Z"],["M",.383,.129],["Q",.421,.129,.4485,.141],["Q",.476,.153,.4955,.177],["Q",.515,.201,.5285,.237],["Q",.542,.273,.55,.322],["Q",.555,.351,.558,.3715],["Q",.561,.392,.563,.4065],["Q",.565,.421,.5655,.431],["Q",.566,.441,.566,.45],["Q",.566,.506,.5415,.533],["Q",.517,.56,.459,.56],["Q",.422,.56,.394,.5485],["Q",.366,.537,.346,.5135],["Q",.326,.49,.3125,.454],["Q",.299,.418,.291,.369],["Q",.286,.34,.283,.3195],["Q",.28,.299,.278,.285],["Q",.276,.271,.2755,.2605],["Q",.275,.25,.275,.241],["Q",.275,.185,.3,.157],["Q",.325,.129,.383,.129],["Z"]]},"1":{w:.731,c:[["M",.001,0],["L",.03,.168],["L",.248,.168],["L",.301,.465],["L",.083,.465],["L",.103,.581],["Q",.147,.583,.198,.593],["Q",.249,.603,.3015,.618],["Q",.354,.633,.403,.6515],["Q",.452,.67,.492,.689],["L",.564,.689],["L",.472,.168],["L",.671,.168],["L",.642,0],["Z"]]},"3":{w:.813,c:[["M",.382,-.012],["Q",.259,-.012,.181,.0115],["Q",.103,.035,.0655,.075],["Q",.028,.115,.028,.164],["Q",.028,.17,.0295,.182],["Q",.031,.194,.035,.211],["L",.253,.211],["Q",.25,.198,.2495,.192],["Q",.249,.186,.249,.184],["Q",.249,.159,.2795,.144],["Q",.31,.129,.371,.129],["Q",.426,.129,.461,.1415],["Q",.496,.154,.5135,.1765],["Q",.531,.199,.531,.228],["Q",.531,.247,.52,.2595],["Q",.509,.272,.4905,.2785],["Q",.472,.285,.449,.285],["L",.349,.285],["L",.372,.416],["L",.452,.416],["Q",.472,.416,.4905,.4205],["Q",.509,.425,.5245,.435],["Q",.54,.445,.549,.4595],["Q",.558,.474,.558,.494],["Q",.558,.513,.546,.528],["Q",.534,.543,.5095,.552],["Q",.485,.561,.447,.561],["Q",.417,.561,.3895,.552],["Q",.362,.543,.344,.5285],["Q",.326,.514,.323,.497],["L",.321,.483],["L",.111,.483],["L",.116,.512],["Q",.125,.564,.17,.6065],["Q",.215,.649,.2915,.6745],["Q",.368,.7,.472,.7],["Q",.579,.7,.6505,.6785],["Q",.722,.657,.758,.619],["Q",.794,.581,.794,.531],["Q",.794,.49,.7735,.4555],["Q",.753,.421,.7185,.397],["Q",.684,.373,.64,.361],["L",.64,.357],["Q",.699,.344,.731,.307],["Q",.763,.27,.763,.215],["Q",.763,.154,.723,.1025],["Q",.683,.051,.5985,.0195],["Q",.514,-.012,.382,-.012],["Z"]]},K:{w:.988,c:[["M",.028,0],["L",.149,.688],["L",.396,.688],["L",.343,.389],["L",.723,.688],["L",1.035,.688],["L",.68,.401],["L",.922,0],["L",.639,0],["L",.484,.262],["L",.298,.13],["L",.275,0],["Z"]]},M:{w:1.178,c:[["M",.028,0],["L",.149,.688],["L",.529,.688],["L",.57,.436],["Q",.574,.415,.577,.3875],["Q",.58,.36,.583,.3325],["Q",.586,.305,.587,.285],["L",.594,.285],["Q",.602,.304,.614,.33],["Q",.626,.356,.64,.3845],["Q",.654,.413,.666,.436],["L",.795,.688],["L",1.179,.688],["L",1.058,0],["L",.811,0],["L",.864,.3],["Q",.869,.325,.8745,.355],["Q",.88,.385,.886,.414],["Q",.892,.443,.896,.464],["L",.888,.464],["Q",.877,.441,.862,.4105],["Q",.847,.38,.832,.3505],["Q",.817,.321,.806,.3],["L",.645,0],["L",.426,0],["L",.371,.3],["Q",.362,.348,.3555,.3935],["Q",.349,.439,.347,.464],["L",.339,.464],["Q",.337,.448,.333,.4215],["Q",.329,.395,.324,.3635],["Q",.319,.332,.313,.3],["L",.26,0],["Z"]]},V:{w:.938,c:[["M",.297,0],["L",.083,.688],["L",.35,.688],["L",.425,.399],["Q",.429,.384,.435,.3555],["Q",.441,.327,.4475,.2955],["Q",.454,.264,.459,.238],["L",.466,.238],["Q",.478,.261,.4945,.291],["Q",.511,.321,.5275,.35],["Q",.544,.379,.556,.399],["L",.735,.688],["L",1.005,.688],["L",.549,0],["Z"]]},I:{w:.395,c:[["M",.028,0],["L",.149,.688],["L",.396,.688],["L",.275,0],["Z"]]}};var uh="M238.5 924.2C315.1 903.4 405.6 884.4 496.0 870.0C506.7 868.3 519.5 866.3 524.5 865.5C529.5 864.7 544.5 862.5 558.0 860.6C673.1 844.2 798.8 831.8 962.5 820.5C1027.1 816.1 1146.2 810.2 1176.2 809.9C1185.0 809.8 1189.5 809.4 1190.7 808.5C1192.4 807.3 1192.3 807.1 1189.5 806.4C1184.6 805.1 978.7 805.4 933.5 806.8C876.0 808.5 814.6 811.3 771.5 814.0C763.2 814.6 749.3 815.5 740.5 816.0C725.3 817.0 702.6 818.8 678.5 821.0C672.5 821.6 660.3 822.7 651.5 823.5C601.9 828.1 568.4 831.7 532.0 836.4C495.6 841.2 443.0 850.3 411.0 857.4C407.4 858.2 401.4 859.5 397.5 860.4C352.9 870.2 304.9 885.0 272.5 898.7C249.7 908.4 214.7 926.7 213.6 929.6C213.2 930.7 213.5 931.0 214.8 930.6C215.7 930.3 226.4 927.4 238.5 924.2ZM42.2 909.0C91.0 900.0 90.2 900.1 171.5 886.5C238.5 875.3 265.8 870.7 283.5 867.5C345.5 856.5 432.8 842.4 478.0 836.1C486.0 835.0 495.6 833.6 499.5 833.0C507.6 831.8 527.2 829.3 538.0 828.0C582.5 822.7 600.0 820.8 635.5 817.6C759.0 806.3 914.5 798.1 1075.0 794.3C1110.8 793.4 1110.4 793.4 1043.0 790.9C994.9 789.1 818.8 789.0 767.0 790.8C603.0 796.4 463.3 808.4 339.0 827.4C321.0 830.2 279.8 837.1 270.5 839.0C267.8 839.6 256.3 841.8 245.1 844.0C164.6 859.8 98.8 878.5 36.0 903.2C13.6 912.1 6.9 915.0 9.2 915.0C9.6 915.0 24.4 912.3 42.2 909.0ZM33.8 846.6C47.9 840.9 66.2 833.4 74.5 830.1C86.0 825.5 90.2 823.3 92.3 820.8C95.4 817.2 119.4 768.7 122.4 760.0C123.5 756.7 125.8 753.0 128.0 750.8L131.8 747.0L146.2 747.0C156.2 747.0 161.1 747.4 162.2 748.2C163.8 749.5 190.5 797.0 197.5 811.0C202.8 821.8 206.2 825.0 212.0 825.0C214.6 825.0 218.9 824.4 221.6 823.6C224.3 822.8 233.9 820.7 243.0 819.0C252.1 817.3 262.6 815.3 266.5 814.5C270.4 813.7 277.9 812.3 283.2 811.3C288.6 810.3 293.0 809.2 293.0 808.9C293.0 808.6 281.0 793.8 266.4 776.1C251.8 758.3 240.0 743.7 240.2 743.6C240.4 743.4 243.4 742.7 247.0 742.0C271.0 737.1 287.3 724.7 301.3 700.5C308.4 688.1 316.0 664.7 316.0 655.2C315.9 644.7 307.5 635.4 294.4 631.3C287.1 629.1 244.5 629.1 187.5 631.5C167.7 632.3 147.0 633.0 141.4 633.0C130.8 633.0 110.8 636.1 108.3 638.2C105.1 640.8 90.1 673.4 91.4 674.7C91.7 675.1 105.2 674.8 121.3 674.1C161.0 672.5 206.3 671.1 224.7 670.8C243.6 670.6 245.5 671.4 244.8 679.0C244.2 685.1 239.8 694.1 235.2 698.7C227.6 706.3 222.2 707.2 172.8 708.6C151.8 709.1 147.0 709.0 147.0 708.0C147.0 707.2 148.8 702.9 151.0 698.3C155.4 689.2 159.5 685.4 166.3 684.3C168.3 684.0 170.3 683.3 170.6 682.9C171.2 681.8 173.2 681.7 150.0 683.5C124.5 685.3 100.3 689.2 94.2 692.4C87.8 695.8 88.9 693.8 38.0 794.5C23.5 823.1 10.4 848.9 8.9 851.8C7.3 854.6 6.5 857.0 7.1 857.0C7.6 857.0 19.6 852.3 33.8 846.6ZM389.5 792.6C424.6 790.2 435.2 788.0 450.2 780.3C463.9 773.3 476.1 760.8 483.3 746.5C485.7 741.6 509.9 682.2 520.7 654.5C523.7 646.8 526.4 639.9 526.7 639.2C527.1 638.2 522.0 638.0 500.1 638.2L473.0 638.5L470.1 641.5C468.1 643.6 464.3 651.7 457.7 668.5C444.0 703.0 432.3 731.5 430.1 735.8C424.1 747.4 417.2 749.9 388.0 750.7C367.8 751.3 364.7 750.7 362.8 746.4C360.8 742.1 363.5 734.3 383.5 686.3C394.7 659.4 401.7 641.3 401.2 640.8C399.7 639.3 354.5 641.6 348.3 643.5C341.9 645.4 343.6 642.4 328.0 680.0C298.3 751.6 295.0 761.0 297.0 770.5C299.3 781.6 307.2 789.3 320.2 793.1C327.8 795.4 352.6 795.2 389.5 792.6ZM551.0 781.5C624.5 778.0 643.2 777.0 644.5 776.3C645.9 775.5 669.8 742.6 670.7 740.2C671.1 739.2 669.8 739.0 664.9 739.5C661.4 739.8 644.5 740.5 627.5 741.0C610.5 741.5 587.8 742.3 577.1 742.7C560.6 743.2 557.7 743.1 558.2 741.9C558.5 741.1 559.5 738.1 560.5 735.2C563.5 725.8 559.9 726.3 646.2 723.6C650.7 723.5 654.5 722.8 655.4 722.1C657.5 720.4 677.4 689.1 676.8 688.5C676.6 688.2 664.0 688.5 648.9 689.1C594.5 691.1 579.5 691.6 579.2 691.4C578.4 690.9 584.4 676.3 586.2 674.3C589.0 671.3 589.9 671.2 642.8 669.5C668.3 668.7 689.6 667.8 690.1 667.4C690.6 667.1 695.1 658.8 700.0 648.9L709.0 631.0L699.8 631.0C681.1 631.0 583.2 634.0 572.4 635.0C560.2 636.0 554.8 637.7 547.9 642.7C539.4 648.8 537.8 651.6 525.2 683.0C520.3 695.4 509.2 723.0 500.6 744.3C492.0 765.7 485.0 783.4 485.0 783.7C485.0 784.3 503.8 783.7 551.0 781.5ZM757.5 774.0C822.0 772.2 831.1 771.1 846.5 763.2C865.1 753.7 880.2 730.2 893.5 690.3C902.5 663.3 902.1 652.5 891.8 642.1C879.0 629.1 867.9 627.7 792.1 629.9C749.8 631.2 744.1 631.7 737.5 635.1C727.5 640.2 725.1 644.1 712.7 675.0C696.2 715.9 682.3 750.2 678.0 760.5C675.6 766.0 673.5 771.8 673.2 773.4L672.7 776.3L697.1 775.6C710.5 775.2 737.7 774.5 757.5 774.0ZM1066.0 772.0C1068.4 769.6 1068.4 769.0 1066.5 759.7C1065.7 755.7 1064.1 746.4 1063.0 739.0C1057.1 700.5 1055.7 690.6 1052.4 669.0C1050.5 656.1 1048.5 642.4 1048.0 638.7C1046.3 627.3 1047.9 628.0 1025.7 628.0C1003.7 628.0 997.7 629.1 989.8 634.4C987.0 636.2 974.6 648.7 962.1 662.2C949.7 675.6 930.2 696.5 918.9 708.6C893.8 735.3 863.0 769.2 863.0 770.1C863.0 770.4 873.9 770.7 887.1 770.8C917.9 770.9 918.7 770.6 930.7 758.1L939.0 749.5L970.2 749.2C990.3 749.0 1002.8 749.2 1005.1 749.9C1009.4 751.2 1010.7 753.6 1011.9 762.6C1013.3 772.2 1012.8 772.0 1030.9 772.1C1039.5 772.2 1049.0 772.5 1052.0 773.0C1061.6 774.3 1063.9 774.1 1066.0 772.0ZM1195.0 773.0C1227.8 769.5 1246.2 754.5 1256.9 722.4C1264.1 701.0 1264.1 693.8 1257.1 687.8C1248.7 680.6 1248.7 680.6 1197.8 680.0C1156.9 679.6 1151.9 679.3 1150.4 677.8C1147.3 674.7 1151.4 666.5 1157.6 663.5C1161.8 661.4 1190.8 660.3 1245.1 660.1C1265.3 660.0 1267.9 659.8 1269.2 658.2C1270.8 656.5 1290.1 619.8 1289.7 619.4C1289.3 619.0 1186.3 620.9 1177.0 621.5C1145.0 623.5 1135.7 625.2 1125.3 631.2C1113.3 637.9 1103.4 650.2 1097.2 666.0C1086.9 692.1 1086.4 702.9 1095.3 710.7C1103.3 717.8 1113.4 719.0 1158.3 718.3C1177.7 718.0 1194.8 718.0 1196.2 718.3C1199.9 719.3 1200.4 721.6 1198.0 726.6C1193.9 734.9 1194.6 734.8 1139.1 735.1C1097.1 735.4 1090.5 735.6 1088.9 736.9C1087.4 738.2 1081.5 750.8 1072.3 772.8C1071.7 774.3 1180.2 774.5 1195.0 773.0ZM745.0 734.5C745.0 734.2 748.1 726.7 751.9 717.7C755.7 708.8 761.3 695.0 764.4 687.0C768.1 677.6 771.0 671.7 772.7 670.2L775.3 667.9L804.1 668.2C831.3 668.5 833.0 668.6 835.6 670.6C841.3 674.8 841.2 678.8 834.4 697.0C826.2 718.8 821.2 727.0 813.2 731.8L808.5 734.5L776.8 734.8C759.3 735.0 745.0 734.8 745.0 734.5ZM971.0 716.2C971.0 715.4 999.9 683.7 1001.2 683.2C1001.6 683.0 1002.0 683.7 1002.0 684.7C1002.1 685.7 1002.9 693.0 1003.9 701.0C1005.0 709.0 1005.6 715.8 1005.3 716.2C1004.7 717.2 971.0 717.2 971.0 716.2ZM260.5 618.1C280.5 615.8 295.4 605.1 305.5 585.9C313.2 571.2 315.2 559.4 310.8 555.2C306.0 550.7 304.2 550.5 266.5 550.0L230.5 549.5L230.2 546.8C230.0 544.8 230.8 543.1 233.4 540.3L236.8 536.5L276.2 536.2C297.8 536.1 316.5 535.8 317.8 535.5C319.4 535.1 322.7 531.0 328.5 521.9C333.2 514.8 337.0 508.7 337.0 508.5C337.0 507.6 270.6 508.0 252.5 509.0C233.2 510.1 228.1 511.2 219.2 516.2C206.5 523.3 194.5 540.0 189.6 557.2C187.2 565.4 187.5 567.7 191.3 571.5C196.5 576.7 201.4 577.3 238.3 576.8C267.9 576.5 270.3 576.6 271.4 578.3C272.8 580.5 269.8 586.4 265.7 589.4C262.9 591.4 261.6 591.5 220.9 591.8L179.0 592.2L169.5 605.1C164.3 612.2 160.0 618.2 160.0 618.5C160.0 619.4 252.3 619.0 260.5 618.1ZM409.5 616.6C426.2 611.7 435.1 603.4 444.4 583.8C457.7 555.8 461.4 545.4 461.5 536.5C461.5 526.9 459.6 523.5 452.2 519.8C447.6 517.5 446.9 517.5 412.0 517.2C367.1 516.8 359.4 517.8 346.7 526.3C337.2 532.6 323.7 557.9 313.5 588.7C309.4 600.7 309.4 603.8 313.0 609.7C314.9 612.9 320.9 616.7 326.5 618.1C328.1 618.5 346.1 618.7 366.5 618.6C398.1 618.3 404.4 618.0 409.5 616.6ZM543.9 616.0C563.0 613.1 573.1 604.6 577.6 587.5C580.1 578.4 579.5 573.3 575.6 569.4L572.2 566.0L575.2 564.4C583.8 559.9 591.3 549.5 594.0 538.2C596.4 527.9 593.0 522.3 582.2 519.0C576.3 517.1 572.8 517.0 535.6 517.0C490.9 517.0 488.6 517.3 483.3 523.4C481.7 525.1 476.4 536.0 471.5 547.5C466.6 559.1 458.0 579.3 452.4 592.5C446.8 605.7 442.5 616.9 442.7 617.4C443.5 618.6 534.8 617.4 543.9 616.0ZM607.6 616.1C613.0 613.7 615.6 610.1 618.1 602.0C620.9 592.6 623.3 589.2 628.7 586.8C634.0 584.4 644.5 584.8 648.5 587.4C649.8 588.2 653.3 594.1 656.4 600.7C659.6 607.2 662.8 613.3 663.7 614.2C665.1 615.8 667.4 616.0 685.2 616.0C696.1 616.0 705.0 615.7 705.0 615.2C705.0 614.8 704.1 613.1 703.1 611.4C697.0 601.5 689.0 585.6 689.7 585.0C690.1 584.5 692.8 583.4 695.5 582.5C707.6 578.5 713.6 572.7 720.5 558.4C726.9 545.1 728.3 540.0 727.8 533.0C727.4 527.8 726.9 526.5 724.0 523.5C717.9 517.3 715.8 517.0 668.5 517.0L626.4 517.0L621.1 519.6C615.1 522.6 612.3 526.4 608.5 536.3C607.1 540.1 601.5 553.6 596.1 566.3C587.6 586.5 576.8 612.0 575.3 615.7C574.9 616.6 577.5 617.0 585.2 617.3C590.8 617.4 597.3 617.7 599.5 617.8C601.7 617.9 605.3 617.1 607.6 616.1ZM810.8 614.7C812.0 614.1 816.4 608.5 820.5 602.5L828.1 591.5L791.8 591.0L755.5 590.5L755.7 587.5C755.8 585.9 756.8 583.4 757.8 582.0L759.7 579.5L788.2 579.0C809.7 578.6 817.1 578.2 818.3 577.2C819.8 575.9 831.0 556.9 831.0 555.6C831.0 555.3 817.2 555.0 800.4 555.0L769.8 555.0L770.5 552.2C771.6 547.7 774.0 543.2 775.8 542.4C776.7 541.9 791.0 541.4 807.5 541.3C824.0 541.1 838.5 540.7 839.8 540.5C841.5 540.1 843.3 537.4 847.2 529.2C850.1 523.3 852.6 518.1 852.8 517.7C853.0 517.3 831.9 517.1 805.8 517.2L758.4 517.5L753.5 520.1C746.9 523.5 743.3 528.4 738.1 541.5C735.6 547.6 728.1 565.9 721.3 582.3C714.5 598.6 709.0 612.9 709.0 614.0C709.0 616.0 709.7 616.0 758.8 616.0C796.3 616.0 809.1 615.7 810.8 614.7ZM890.5 614.0C902.0 613.2 934.7 611.1 986.5 608.0C1077.6 602.5 1229.0 601.3 1280.5 605.6C1285.6 606.0 1287.1 605.9 1286.0 605.1C1285.2 604.5 1283.3 604.0 1281.9 604.0C1280.4 604.0 1277.7 603.4 1275.8 602.6C1267.0 598.9 1237.9 593.4 1209.0 590.0C1175.4 586.0 1102.1 586.2 1045.0 590.5C999.2 593.9 950.9 600.0 905.3 608.0C896.1 609.7 884.0 611.7 878.5 612.6C867.6 614.4 862.6 616.7 872.0 615.6C875.0 615.3 883.4 614.6 890.5 614.0ZM845.5 608.9C859.9 606.4 858.4 606.7 903.5 599.7C957.3 591.5 982.9 588.2 1027.6 584.0C1089.3 578.2 1170.9 578.9 1222.9 585.6C1227.0 586.1 1227.3 586.0 1226.0 584.5C1225.3 583.6 1222.9 582.0 1220.8 580.9C1218.6 579.8 1217.0 578.2 1217.0 577.2C1217.0 571.4 1233.8 527.0 1236.0 527.0C1236.4 527.0 1237.4 531.3 1238.2 536.6C1239.1 541.9 1240.3 546.7 1240.8 547.2C1242.5 548.9 1245.0 542.7 1245.8 535.0L1246.5 528.1L1251.9 534.6C1257.1 540.9 1257.4 541.1 1258.3 538.8C1259.7 535.0 1258.4 529.1 1255.1 525.0C1251.0 519.9 1251.1 519.6 1257.2 520.5C1265.5 521.6 1266.3 521.6 1266.7 520.2C1267.6 517.7 1260.8 512.4 1254.8 511.1C1251.6 510.4 1249.0 509.5 1249.0 509.0C1249.0 508.6 1250.7 507.0 1252.8 505.4C1257.1 502.1 1258.1 500.9 1257.3 499.7C1256.2 497.9 1248.8 499.8 1244.8 503.0C1242.6 504.8 1240.8 506.0 1240.7 505.9C1240.5 505.7 1239.7 503.8 1238.7 501.7C1237.0 497.9 1231.9 494.0 1228.8 494.0C1226.3 494.0 1226.5 495.1 1230.2 500.9C1231.9 503.7 1233.0 506.3 1232.6 506.7C1232.3 507.1 1229.7 506.6 1227.0 505.6C1221.2 503.5 1217.7 504.0 1213.5 507.5C1209.8 510.5 1210.7 511.4 1219.9 513.1C1228.3 514.6 1230.1 515.5 1226.4 516.3C1222.7 517.0 1217.2 520.7 1214.9 524.0C1213.3 526.4 1211.2 534.7 1212.8 532.5C1213.2 531.9 1215.5 530.6 1218.0 529.5C1220.5 528.4 1224.9 526.4 1227.8 524.9C1230.6 523.4 1233.0 522.5 1233.0 522.7C1233.0 523.0 1231.5 525.8 1229.6 528.9C1224.7 537.0 1220.9 544.9 1215.0 559.0C1208.8 573.9 1208.6 574.2 1205.1 573.4C1200.3 572.2 1200.2 572.0 1200.8 555.1C1201.5 533.5 1198.7 512.2 1192.4 491.1C1191.0 486.6 1190.0 482.6 1190.3 482.4C1190.5 482.2 1196.7 486.5 1204.1 492.0L1217.5 502.0L1218.1 499.3C1219.8 490.3 1211.9 477.3 1202.6 473.9C1197.0 471.9 1198.3 471.0 1206.9 471.0C1211.2 471.0 1217.5 470.7 1220.8 470.4L1226.9 469.7L1225.5 467.1C1221.0 458.4 1211.2 455.2 1199.0 458.5C1196.0 459.3 1193.1 460.0 1192.7 460.0C1192.3 460.0 1195.3 455.5 1199.5 450.0C1203.6 444.6 1207.0 439.8 1207.0 439.5C1207.0 438.4 1197.8 439.1 1195.1 440.4C1191.6 442.2 1186.4 448.1 1184.2 452.6C1182.2 456.9 1182.0 456.9 1179.1 451.5C1174.9 443.6 1167.9 439.0 1159.8 439.0C1155.7 439.0 1156.3 441.0 1162.8 448.1C1168.7 454.6 1172.0 458.9 1172.0 460.1C1172.0 460.4 1169.4 460.1 1166.2 459.4C1153.9 456.5 1146.0 458.8 1141.4 466.6C1139.9 469.1 1138.9 471.2 1139.1 471.4C1139.3 471.5 1144.0 471.3 1149.4 471.0C1154.9 470.7 1161.2 470.7 1163.4 471.0C1167.2 471.5 1167.4 471.6 1165.3 472.8C1164.1 473.5 1162.5 474.0 1161.7 474.0C1159.4 474.0 1150.4 482.5 1148.6 486.4C1146.9 489.9 1146.4 501.0 1147.8 501.0C1148.3 501.0 1153.1 497.4 1158.5 493.0C1163.9 488.6 1168.6 485.2 1168.8 485.5C1169.0 485.7 1168.5 489.0 1167.6 492.9C1166.7 496.7 1166.0 501.4 1166.0 503.2C1166.0 507.2 1170.7 517.7 1171.9 516.4C1172.4 515.9 1175.1 508.6 1178.1 500.1L1183.5 484.8L1184.8 488.0C1191.3 503.9 1193.0 547.7 1187.7 563.7C1186.0 569.1 1182.8 569.4 1180.1 564.3C1175.8 555.8 1167.7 552.2 1161.3 556.0C1155.2 559.6 1155.0 559.3 1155.0 546.6L1155.0 535.3L1149.8 534.6C1141.4 533.6 1138.5 533.9 1133.8 536.0C1129.6 537.8 1128.9 537.9 1123.6 536.5C1120.5 535.7 1117.0 535.0 1116.0 535.0C1114.4 535.0 1114.0 534.3 1114.0 531.2C1114.0 525.9 1111.7 523.0 1107.5 523.0C1105.6 523.0 1102.6 522.1 1100.8 521.0C1096.5 518.4 1088.6 518.4 1082.9 521.0C1076.0 524.1 1070.7 523.7 1066.2 519.6C1064.2 517.7 1061.4 516.0 1060.0 515.9C1057.5 515.5 1057.5 515.4 1057.2 504.8C1057.0 496.4 1057.3 493.3 1058.5 490.9C1060.6 487.0 1059.8 483.8 1056.5 482.0C1053.6 480.5 997.7 479.9 990.8 481.3C985.4 482.4 984.7 484.4 987.1 492.0C988.7 497.3 988.9 499.7 988.3 506.9C987.5 515.4 987.4 515.5 984.2 516.9C982.4 517.8 981.0 519.1 981.0 520.1C981.0 521.7 983.3 521.8 1010.8 522.2C1032.9 522.4 1041.0 522.8 1042.5 523.8C1046.0 526.1 969.9 524.9 964.0 522.5C957.0 519.8 953.1 519.7 945.1 521.9C935.2 524.6 933.0 526.2 933.0 530.4L933.0 533.7L954.0 533.2C968.2 532.9 975.0 533.1 975.0 533.8C975.0 534.8 947.5 536.0 911.3 536.4C901.8 536.5 893.8 536.9 893.4 537.2C892.5 538.2 891.0 545.2 891.0 549.2C891.0 553.4 888.4 555.6 884.6 554.6C882.6 554.1 882.2 553.2 881.6 546.8C880.9 538.9 879.9 537.0 876.4 537.0C873.6 537.0 872.5 538.9 871.6 545.3C871.2 548.0 870.2 552.0 869.4 554.3C868.6 556.6 867.5 561.6 866.9 565.4C865.7 574.0 865.2 574.6 858.8 575.2C851.3 576.0 850.0 577.9 850.0 588.9C850.0 598.6 849.2 600.0 841.9 603.4C838.9 604.8 831.7 611.0 833.1 611.0C833.3 611.0 838.9 610.1 845.5 608.9ZM356.0 592.3C350.9 589.7 351.4 585.9 359.5 567.0C369.9 542.7 370.0 542.6 397.6 542.5C426.2 542.5 425.6 541.6 414.5 568.0C406.8 586.4 405.9 587.8 399.4 591.0C394.8 593.3 393.3 593.5 377.0 593.8C361.7 594.1 359.1 593.9 356.0 592.3ZM489.0 592.5C489.0 589.8 493.2 580.6 495.3 578.8C497.0 577.2 499.7 577.0 518.9 577.0C534.4 577.0 540.9 577.3 541.8 578.2C544.2 580.6 543.2 585.8 539.6 589.8L536.2 593.5L512.6 593.8C491.4 594.1 489.0 593.9 489.0 592.5ZM904.6 580.5C903.5 577.5 903.9 571.8 905.2 572.2C906.8 572.8 907.4 578.4 906.2 580.6C905.4 582.1 905.2 582.1 904.6 580.5ZM923.6 579.4C922.7 576.0 923.8 570.8 925.3 571.3C927.1 571.9 927.4 579.5 925.7 580.9C924.5 581.8 924.1 581.6 923.6 579.4ZM914.0 575.6C914.0 570.2 915.1 568.3 916.4 571.6C917.5 574.4 917.0 578.7 915.5 580.0C914.2 581.1 914.0 580.5 914.0 575.6ZM1007.3 563.9C1004.2 562.8 1004.1 562.4 1003.4 548.8C1002.7 534.1 1002.7 534.0 1012.9 534.0C1018.6 534.0 1019.0 534.2 1020.5 537.0C1022.5 540.8 1022.7 562.8 1020.8 563.5C1018.0 564.3 1009.2 564.6 1007.3 563.9ZM1032.4 562.8C1032.0 562.2 1031.6 555.9 1031.4 548.8C1031.1 534.0 1030.8 534.3 1041.3 533.3C1046.7 532.8 1048.4 533.1 1052.8 535.2C1057.9 537.7 1058.0 537.8 1055.3 538.3C1047.2 540.1 1042.9 545.8 1042.5 555.6C1042.3 559.0 1041.9 562.3 1041.6 562.9C1040.7 564.4 1033.3 564.3 1032.4 562.8ZM1134.4 562.6C1133.6 560.4 1134.3 556.7 1135.7 556.3C1137.2 555.8 1139.2 559.4 1138.4 561.4C1137.6 563.5 1135.0 564.2 1134.4 562.6ZM637.2 562.2C635.3 561.6 635.8 558.4 638.9 551.6C643.4 541.7 643.9 541.5 666.0 541.5C686.0 541.5 688.0 542.0 688.0 546.4C688.0 550.0 682.7 559.4 680.0 560.6C677.6 561.7 639.9 563.1 637.2 562.2ZM904.0 556.5C904.0 554.0 904.4 553.0 905.2 553.2C905.9 553.5 906.5 554.9 906.5 556.5C906.5 558.1 905.9 559.5 905.2 559.8C904.4 560.0 904.0 559.0 904.0 556.5ZM914.1 558.6C912.5 556.7 913.1 553.5 915.0 553.5C916.7 553.5 917.6 557.8 916.2 559.2C915.7 559.7 914.8 559.5 914.1 558.6ZM923.7 558.3C922.6 557.3 922.9 554.2 924.1 553.4C925.8 552.4 927.3 554.6 926.5 556.9C925.9 559.0 924.9 559.5 923.7 558.3ZM505.6 555.8C502.8 554.2 507.3 543.9 511.8 541.6C514.7 540.1 550.5 540.5 553.1 542.0C556.3 544.0 552.9 552.3 547.9 554.6C545.0 556.0 507.8 557.0 505.6 555.8ZM953.1 551.3C951.9 549.0 952.8 544.8 954.4 545.3C955.8 545.8 956.4 551.0 955.2 552.2C954.5 552.9 953.8 552.5 953.1 551.3ZM962.7 552.3C961.6 551.3 961.9 544.0 963.0 544.0C964.5 544.0 966.0 548.4 965.3 550.9C964.8 553.0 963.9 553.5 962.7 552.3ZM944.0 548.6C944.0 546.7 944.4 544.8 945.0 544.5C946.2 543.8 947.4 548.4 946.6 550.5C945.6 553.2 944.0 552.1 944.0 548.6ZM904.8 542.3C908.2 542.1 913.6 542.1 916.8 542.3C919.9 542.5 917.1 542.6 910.5 542.6C903.9 542.6 901.3 542.5 904.8 542.3ZM994.2 512.8C992.9 511.5 992.7 497.2 993.9 493.0L994.6 490.5L995.8 492.7C997.2 495.2 997.5 512.6 996.2 513.4C995.7 513.7 994.8 513.4 994.2 512.8ZM1002.6 511.4C1001.6 508.8 1001.9 493.0 1003.1 490.9C1005.1 487.1 1006.0 490.3 1006.0 501.6C1006.0 510.7 1005.7 513.0 1004.6 513.0C1003.8 513.0 1002.9 512.3 1002.6 511.4ZM1048.3 511.4C1047.6 509.5 1048.5 493.6 1049.5 492.1C1051.1 489.3 1052.0 492.9 1052.0 502.6C1052.0 511.3 1051.7 513.0 1050.5 513.0C1049.6 513.0 1048.7 512.3 1048.3 511.4ZM1011.5 510.8C1011.2 510.0 1011.1 504.9 1011.2 499.4C1011.5 490.3 1011.7 489.5 1013.5 489.5C1015.4 489.5 1015.5 490.2 1015.5 500.5C1015.5 510.2 1015.3 511.5 1013.7 511.8C1012.8 512.0 1011.8 511.5 1011.5 510.8ZM1021.7 511.3C1021.3 511.0 1021.0 505.8 1021.0 499.8C1021.0 489.9 1021.2 488.9 1022.8 489.2C1024.2 489.5 1024.6 490.8 1024.8 497.5C1025.2 508.9 1024.1 513.8 1021.7 511.3ZM1030.7 511.3C1030.3 511.0 1030.0 505.8 1030.0 499.8C1030.0 489.9 1030.2 489.0 1031.9 489.0C1033.0 489.0 1034.0 489.9 1034.4 491.2C1035.2 494.2 1035.2 508.4 1034.4 510.4C1033.8 512.0 1031.8 512.5 1030.7 511.3ZM1040.0 509.5C1038.9 506.7 1039.2 492.1 1040.4 490.2C1042.3 487.1 1043.0 489.8 1043.0 500.5C1043.0 512.0 1042.0 514.8 1040.0 509.5ZM672.2 493.4C757.6 484.7 838.1 449.6 909.6 390.0C945.0 360.4 965.6 330.9 976.0 295.0C977.0 291.4 978.3 287.0 978.9 285.2C980.5 279.9 979.4 281.5 973.9 292.2C954.8 330.0 925.3 362.3 885.5 389.0C865.4 402.4 866.0 400.7 889.0 377.3C945.3 320.2 975.3 253.8 975.4 186.0C975.4 95.9 923.9 31.1 836.4 11.5C783.7 -0.3 728.7 6.4 619.5 38.0C544.7 59.6 458.7 89.4 419.6 107.2C413.5 109.9 407.1 112.5 405.5 112.9C400.5 114.2 391.6 118.4 392.9 118.8C393.6 119.0 397.1 118.3 400.8 117.1C409.4 114.4 421.6 111.1 441.5 106.0C450.3 103.8 462.3 100.6 468.2 98.9C486.4 93.7 482.4 96.2 461.9 102.9C370.5 132.5 329.6 147.4 282.0 168.5C259.7 178.3 226.5 194.9 213.0 202.9C207.2 206.3 199.9 210.3 196.7 211.7C193.6 213.2 191.0 214.8 191.0 215.3C191.0 215.8 191.6 216.0 192.3 215.7C243.6 193.7 273.5 182.7 331.0 164.7C355.4 157.0 468.3 123.6 478.5 121.0C480.1 120.6 494.8 116.4 511.0 111.7C629.3 77.4 630.6 77.1 656.0 69.3C667.8 65.7 679.5 62.2 682.0 61.5C684.5 60.8 694.6 57.7 704.5 54.6C742.6 42.5 747.9 41.0 759.5 38.0C809.0 25.6 848.9 32.7 877.1 58.8C881.7 63.1 885.0 67.0 885.0 68.1C885.0 70.8 884.8 70.7 873.1 63.1C858.1 53.4 838.6 46.0 827.6 46.0L823.7 46.0L829.6 50.1C858.2 69.9 872.3 101.4 871.9 144.5C871.8 162.1 871.2 166.7 866.5 185.7C849.6 253.9 813.0 312.8 760.3 356.7C726.3 385.0 693.9 402.9 663.9 409.9C633.3 417.0 596.5 415.0 563.3 404.5C552.7 401.2 551.5 399.5 560.1 400.4C583.6 402.6 614.1 402.2 630.8 399.3C635.4 398.5 634.8 397.5 629.5 397.3C616.8 396.7 595.5 388.7 584.8 380.6C577.3 374.9 577.7 374.9 543.7 376.0C494.5 377.6 466.4 380.1 413.5 388.0C351.7 397.2 275.5 415.8 209.0 438.0C158.3 454.9 155.7 456.5 190.6 449.5C286.3 430.4 394.9 419.7 461.6 422.9C497.1 424.6 514.4 427.6 554.5 438.7C604.0 452.4 617.4 454.6 648.2 453.7C699.8 452.2 747.4 436.6 795.2 405.3C800.5 401.8 805.3 399.0 805.8 399.0C806.3 399.0 808.0 397.8 809.7 396.2C811.3 394.7 813.9 392.6 815.5 391.5C817.1 390.4 821.5 386.9 825.4 383.7C832.4 377.9 833.7 376.9 837.5 374.0C843.2 369.9 830.9 381.5 821.0 389.7C814.7 395.0 808.8 400.0 808.0 400.9C805.3 404.0 780.7 421.1 769.7 427.6C715.6 459.8 663.1 472.7 611.0 466.5C595.9 464.7 585.5 462.5 564.5 456.5C534.5 448.0 513.2 443.5 487.5 440.5C456.2 436.7 391.3 439.9 349.2 447.1C339.5 448.8 341.6 450.2 352.8 449.4C358.1 449.1 373.1 449.3 386.0 449.9C436.1 452.4 473.9 459.2 518.4 473.9C554.2 485.6 576.7 490.6 609.0 493.9C623.4 495.3 655.9 495.1 672.2 493.4ZM1028.5 478.7L1051.5 478.8L1051.5 471.1C1051.5 461.4 1050.8 460.6 1041.7 458.5C1023.1 454.2 991.2 458.6 992.8 465.2C993.0 465.9 993.4 468.1 993.6 470.0C993.9 471.9 994.3 475.0 994.6 476.8L995.1 480.1L1000.3 479.3C1003.2 478.8 1015.9 478.6 1028.5 478.7ZM1043.4 473.6C1042.7 470.7 1043.8 466.7 1045.1 467.5C1046.3 468.3 1046.3 474.7 1045.0 475.5C1044.5 475.8 1043.8 475.0 1043.4 473.6ZM999.0 470.5C999.0 468.6 999.4 467.0 1000.0 467.0C1001.2 467.0 1002.4 471.5 1001.5 472.9C1000.2 475.1 999.0 473.9 999.0 470.5ZM1006.0 470.0C1006.0 467.1 1006.4 466.0 1007.2 466.2C1007.9 466.5 1008.5 468.2 1008.5 470.0C1008.5 471.8 1007.9 473.5 1007.2 473.8C1006.4 474.0 1006.0 472.9 1006.0 470.0ZM1036.0 470.1C1036.0 465.3 1037.6 463.9 1039.0 467.5C1039.7 469.3 1039.7 470.8 1039.0 472.1C1037.3 475.2 1036.0 474.3 1036.0 470.1ZM1013.4 471.6C1012.6 469.5 1013.3 465.5 1014.5 465.5C1015.0 465.5 1015.6 467.2 1015.8 469.2C1016.1 473.0 1014.5 474.5 1013.4 471.6ZM1028.5 471.1C1027.9 469.1 1028.8 466.0 1030.0 466.0C1031.1 466.0 1031.7 469.0 1031.2 471.2C1030.6 473.5 1029.3 473.5 1028.5 471.1ZM1021.0 469.1C1021.0 466.6 1022.0 464.0 1023.0 464.0C1024.3 464.0 1024.8 468.8 1023.7 469.9C1022.0 471.6 1021.0 471.2 1021.0 469.1ZM1009.7 455.4C1020.9 453.3 1030.9 453.9 1046.9 457.6C1049.2 458.1 1049.3 458.0 1048.7 453.0C1047.7 444.3 1043.7 437.3 1035.7 429.7L1028.5 422.9L1027.9 415.2C1027.5 410.3 1026.4 405.5 1024.8 402.0L1022.4 396.6L1019.1 402.3C1016.4 407.0 1015.9 408.8 1016.4 411.5C1017.6 417.8 1015.4 422.7 1007.9 430.6C1004.0 434.7 1000.0 439.9 999.0 442.2C996.0 448.7 996.5 458.8 999.6 457.6C1000.4 457.3 1004.9 456.3 1009.7 455.4ZM73.0 442.3C97.1 432.5 126.0 421.9 146.5 415.3C172.1 407.1 179.7 404.9 201.5 398.7C311.3 367.6 416.4 346.8 536.0 332.6C542.9 331.7 552.3 330.6 556.9 330.0C565.7 329.0 569.4 329.7 571.1 333.0C571.5 333.8 574.2 339.4 577.0 345.4C592.8 378.6 626.9 391.3 668.5 379.7C685.4 375.0 705.6 363.9 721.4 350.6C724.7 347.8 729.3 344.2 731.5 342.6C735.7 339.4 737.2 337.8 736.4 337.1C736.2 336.9 735.0 337.6 733.7 338.7C732.5 339.8 726.6 343.8 720.5 347.5C680.6 372.3 644.6 378.3 617.3 364.7C570.9 341.7 563.9 274.7 600.0 200.5C625.4 148.3 676.7 99.7 721.6 85.2C743.5 78.1 766.2 77.0 780.2 82.2C811.0 93.8 827.7 123.4 826.9 165.4C826.5 190.4 818.7 223.3 808.5 243.3C805.8 248.4 805.4 249.9 806.8 248.5C811.2 244.2 823.4 218.7 828.9 202.2C840.5 168.0 841.7 127.5 831.9 103.0C817.7 67.6 785.7 49.7 743.6 54.0C732.3 55.1 717.9 57.7 708.5 60.2C693.4 64.3 678.0 69.2 661.5 75.2C620.7 90.0 612.4 93.2 570.7 109.6C505.3 135.5 466.6 147.8 377.0 171.4C305.3 190.2 227.3 215.4 189.5 232.1C181.8 235.5 171.9 239.8 167.5 241.7C159.7 245.1 155.3 248.0 157.8 248.0C158.4 248.0 160.4 247.4 162.2 246.6C164.0 245.8 168.9 244.4 173.0 243.5C177.1 242.6 186.8 240.3 194.5 238.5C240.7 227.6 289.7 223.0 327.0 225.9C347.8 227.5 362.9 231.7 363.8 236.2C364.5 239.6 342.0 254.1 313.5 268.5C291.5 279.7 278.0 285.7 218.0 311.1C154.4 338.0 133.2 347.3 108.0 359.7C95.1 366.0 82.5 371.8 80.0 372.7C77.5 373.5 75.1 374.6 74.6 375.0C73.3 376.3 79.6 374.5 89.0 371.0C118.8 359.7 180.1 338.8 210.5 329.3C292.0 304.0 350.7 287.8 394.0 278.5C409.9 275.1 414.8 274.1 423.0 272.6C466.7 264.5 479.3 261.7 498.5 255.9C525.6 247.6 549.3 237.1 569.4 224.5C574.1 221.6 578.0 219.4 578.0 219.7C578.0 220.0 576.5 225.1 574.6 230.9C570.8 242.7 568.6 252.6 567.1 264.4C565.7 276.1 566.5 275.7 534.5 283.0C506.5 289.3 485.2 294.1 474.0 296.5C410.2 310.1 351.2 324.7 309.5 337.2C224.6 362.6 133.0 401.7 68.1 440.2C61.8 443.9 56.3 447.0 55.8 447.0C55.4 447.0 55.0 447.5 55.0 448.1C55.0 449.4 56.6 448.9 73.0 442.3ZM862.5 402.4C863.6 401.6 865.6 400.0 866.8 398.9C868.1 397.8 869.4 397.1 869.8 397.4C870.1 397.7 870.1 398.1 869.9 398.3C865.9 401.5 862.1 404.0 861.4 404.0C860.9 404.0 861.4 403.3 862.5 402.4ZM663.6 363.9C684.1 361.1 711.8 347.5 734.9 329.0C775.4 296.5 808.7 242.2 817.5 194.3C819.8 182.2 820.6 157.3 819.1 146.9C813.5 108.0 788.6 85.0 752.0 85.0C735.3 85.0 721.0 89.3 701.5 100.1C640.1 134.4 602.8 184.2 588.6 251.0C579.0 296.3 584.0 324.7 605.5 346.4C620.6 361.7 639.3 367.3 663.6 363.9ZM666.9 345.6C654.7 340.6 644.7 329.4 646.4 322.7C648.0 316.2 666.2 302.1 681.0 295.9C689.1 292.4 693.1 292.9 700.6 298.1C710.3 304.7 712.8 310.6 711.0 322.8C708.8 338.8 708.5 339.3 702.2 342.4C689.8 348.6 676.9 349.7 666.9 345.6ZM636.9 280.4C633.9 276.8 640.4 248.3 648.5 229.8C655.1 214.6 656.3 213.0 660.4 213.0C664.3 213.0 672.2 217.9 675.4 222.3C677.1 224.7 677.5 226.4 677.3 232.4C676.7 252.0 665.2 268.8 645.8 278.6C637.9 282.6 638.6 282.4 636.9 280.4ZM693.0 279.0C682.2 273.9 678.5 267.4 678.6 253.5C678.9 232.3 691.5 207.1 708.3 194.4C729.8 178.1 747.7 178.4 755.1 195.2C761.0 208.6 755.8 233.1 743.2 251.7C737.7 259.8 723.7 272.8 716.1 276.9C707.8 281.3 699.6 282.0 693.0 279.0ZM715.5 272.2C728.1 266.3 742.7 249.1 748.9 233.0C759.0 206.6 752.6 187.6 733.5 187.6C716.6 187.6 694.8 208.2 686.2 232.2C682.3 243.2 681.9 256.9 685.3 264.3C690.5 275.8 701.6 278.7 715.5 272.2ZM700.3 260.0C695.1 256.9 693.5 253.5 693.6 246.0C693.8 231.2 702.1 215.7 714.7 206.5C720.4 202.3 721.8 201.7 727.5 201.2C735.4 200.6 738.3 202.2 741.2 208.8C745.0 217.3 742.2 230.8 734.2 242.4C723.0 258.7 709.6 265.7 700.3 260.0ZM718.6 255.0C728.4 249.4 737.1 236.2 739.3 223.6C740.6 216.1 739.9 213.1 735.9 208.5C731.8 203.8 727.8 203.2 720.9 206.1C701.1 214.3 688.7 248.8 702.8 256.4C707.2 258.8 712.9 258.3 718.6 255.0ZM429.0 248.2C429.0 246.6 430.8 241.7 433.0 237.3C438.3 226.5 439.8 220.7 437.9 218.4C437.2 217.5 431.9 213.4 426.2 209.4C414.4 201.0 414.1 201.4 432.0 200.4C450.1 199.5 449.4 200.0 457.0 182.9C460.5 175.0 463.5 168.3 463.7 168.1C464.4 167.2 465.0 168.9 467.6 179.5C470.9 193.3 471.8 195.7 473.7 196.5C474.6 196.8 482.0 196.5 490.2 195.9C498.4 195.3 505.3 194.9 505.5 195.1C505.7 195.3 499.9 200.0 492.7 205.5C485.5 211.0 479.2 216.2 478.7 217.1C477.8 218.5 480.9 236.3 483.6 245.2C484.6 248.5 481.3 247.1 470.7 240.0C464.1 235.6 459.3 233.0 457.6 233.0C455.7 233.0 450.9 235.9 442.4 242.0C435.5 246.9 429.7 251.0 429.5 251.0C429.2 251.0 429.0 249.7 429.0 248.2ZM692.5 192.3C687.3 189.5 683.1 185.9 680.9 182.4C677.8 177.2 679.4 174.6 695.0 159.0C711.6 142.4 731.0 128.6 735.5 130.4C739.2 131.8 735.7 155.7 730.0 168.6C726.4 176.6 721.4 181.5 709.8 188.4C699.9 194.3 697.3 194.9 692.5 192.3ZM771.6 169.7C769.3 167.4 767.0 159.7 767.0 154.6C767.0 143.2 773.6 123.6 778.5 120.4C790.0 112.9 814.0 131.2 811.2 145.6C810.3 150.7 792.0 166.6 782.5 170.6C777.6 172.6 774.2 172.3 771.6 169.7ZM487.0 93.9C490.0 92.8 493.2 92.1 494.0 92.3C494.8 92.5 493.0 93.4 489.8 94.3C482.2 96.6 480.2 96.3 487.0 93.9ZM889.6 76.6C886.9 73.0 886.5 72.0 887.8 72.0C888.8 72.0 893.4 78.9 892.8 79.5C892.5 79.8 891.1 78.5 889.6 76.6Z";var ri=i=>{let e=window.SR.m[i];return e?i+"?v="+e:i},Al=!!window.SR.slow,zt=i=>document.getElementById(i),wr=document,dh=wr.documentElement,El=i=>i*Math.PI/180,Ft=Math.PI,Zn=matchMedia("(prefers-reduced-motion: reduce)").matches,Ki=window.SR.videos,ji=Ki.length,Vn=[...wr.querySelectorAll("[data-k]")].map(i=>({el:i,k:i.dataset.k,tx:i.querySelector(".pin,.box"),p:0,sp:0})),Bt={};Vn.forEach(i=>Bt[i.k]=i);var nn=1,rn=1,cn=1,Cn=!1;function da(){cn=innerHeight;for(let e of Vn)e.top=e.el.getBoundingClientRect().top+scrollY,e.hh=e.el.offsetHeight,e.hold=Math.max(1,e.hh-cn);let i=Bt.videos&&Bt.videos.el.querySelector(".txt");i&&(Bt.videos.tb={l:i.offsetLeft+i.offsetWidth,t:i.offsetTop})}var Bf=.17,zf=.4,Ll=i=>{let e=Bt.videos;return bt((i-e.top-Bf*cn)/Math.max(1,e.hold-zf*cn))*(ji-1)},kf=i=>{let e=Bt.videos;return e.top+Bf*cn+Math.max(1,e.hold-zf*cn)*bt(i,0,ji-1)/(ji-1)},Ui=-1,Vf=0,Nf=zt("nav"),i2=zt("kmn"),r2=zt("kmb"),us=-1,Ff=-1,ma=null,s2=zt("hoja"),pa={top:9e9,bottom:9e9};Zn||wr.querySelectorAll(".txt h2,.hero h1,.fin h2").forEach(i=>{let e=i.textContent.split(" ");i.setAttribute("aria-label",i.textContent),i.innerHTML=e.map((t,n)=>`<span class="wd" aria-hidden="true"><i style="--i:${n}">${t}</i></span>`).join(" ")});function fi(){let i=scrollY;for(let o of Vn)o.p=bt((i-o.top)/o.hold);let e=Vn[0];for(let o of Vn)i+(o.k==="pagar"?40:cn*.42)>=o.top&&(e=o);let t=e.el.dataset.nav||"l";{let o=Bt.pagar,c=o.tx.getBoundingClientRect();c.top<74&&c.bottom>64?t="s":e.k==="pagar"&&(t=i>o.top+o.hold-cn*.08?"r":"d")}pa=s2.getBoundingClientRect(),pa.top<50&&pa.bottom>50&&(t="w"),Nf.dataset.t!==t&&(Nf.dataset.t=t);let n=Bt.ruta.p,r=Math.round(bt((n-.04)/.9)*130);r!==Ff&&(Ff=r,i2.textContent=r,r2.style.transform=`scaleX(${r/130})`,zt("kmk").style.left=r/130*100+"%");for(let o of Vn){let c=i+cn*.62>o.top&&i<o.top+o.hh-cn*.25;o.a!==c&&(o.a=c,o.el.classList.toggle("in",c))}let s=Ll(i);Ui>=0&&(Math.abs(s-Ui)<.2||performance.now()-Vf>1700)&&(Ui=-1);let a=Ui>=0?Ui:Math.round(s);if(a!==us){us=a;let o=Ki[a];zt("vt").textContent=o.titulo,zt("vv").textContent=o.vistas,zt("vc").textContent=`${a+1} de ${ji}`,zt("va").href="https://www.facebook.com/reel/"+encodeURIComponent(o.id)}ma&&ma(a)}var hs=(i,e)=>{i=Math.round(bt(i,0,ji-1)),Ui=i,Vf=performance.now(),scrollTo({top:kf(i),behavior:e||(Zn?"instant":"smooth")})};zt("vprev").onclick=()=>hs(us-1);zt("vnext").onclick=()=>hs(us+1);da();var fh=zt("gl"),sn;if(!window.SR.lite)try{sn=new _l({canvas:fh,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{}sn?(a2(),o2().catch(i=>{console.error(i),Of()})):Of();function Gf(){if(ma)return;let i=new Image;i.className="fbv",i.alt="",Bt.videos.tx.append(i);let e=-1;ma=t=>{if(t===e||Bt.videos.top-scrollY>cn*1.6)return;e=t;let n=Ki[t].foto;i.onerror=()=>{i.onerror=null,i.src="img/"+n+".jpg"},i.src=ri("img/h-"+n+".webp")}}var Hf=()=>fi();function a2(){Gf(),addEventListener("scroll",Hf,{passive:!0}),setTimeout(()=>{dh.classList.contains("on3d")||(zt("fb").src=ri("img/patin.webp"))},Al?0:1200),fi()}function Of(){dh.classList.add("no3d"),zt("fb").src=ri("img/patin.webp"),Gf(),addEventListener("scroll",fi,{passive:!0}),addEventListener("resize",()=>{da(),fi()}),fi(),window.SRtier=()=>{},window.SR.listo&&window.SR.listo()}async function o2(){let i=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4&&Math.min(innerWidth,innerHeight)<560;sn.toneMapping=Ro,sn.toneMappingExposure=1.05,sn.autoClear=!1,sn.setClearColor(0,0),sn.shadowMap.enabled=!0,sn.shadowMap.type=Mo,sn.transmissionResolutionScale=.6;let e=new Ti,t=new Mn(26,1,.5,700);e.environment=Tf(sn),e.fog=new Is("#fff",20,80);let n=new Jr("#fff",2.6);n.castShadow=!0;let r=i?1024:2048;n.shadow.mapSize.set(r,r),n.shadow.bias=-6e-4,n.shadow.normalBias=.035,n.shadow.radius=4,e.add(n,n.target);let s=new Jr("#ffd9b0",1.2),a=new Zs("#fff","#888",.5);e.add(s,s.target,a);let o=Math.min(devicePixelRatio||1,i?1.2:1.75);function c(){nn=fh.clientWidth,rn=fh.clientHeight,Cn=nn<700||nn/rn<1,sn.setPixelRatio(o),sn.setSize(nn,rn,!1),t.aspect=nn/rn,da()}c();let l=innerWidth,h=innerHeight;addEventListener("resize",()=>{(innerWidth!==l||Math.abs(innerHeight-h)>130)&&(l=innerWidth,h=innerHeight,c())}),new ResizeObserver(da).observe(wr.body);let u=zt("lb"),f=async(m,W,$)=>{for(let ee=0;;ee++)try{let ce=await(!ee&&$||fetch(ri(m)));if(!ce.ok)throw new Error(m+" "+ce.status);let J=ce.body.getReader(),xe=[],Re=0;for(;;){let{done:ke,value:ve}=await J.read();if(ke)break;xe.push(ve),Re+=ve.length,W&&W(Re)}let he=new Uint8Array(Re),qe=0;for(let ke of xe)he.set(ke,qe),qe+=ke.length;return Mf(he)}catch(ce){if(ee>2)throw ce;await new Promise(J=>setTimeout(J,1500*(ee+1)))}},d=await f("patin-base.bin",m=>{u.style.transform=`scaleX(${Math.min(1,m/window.SR.bytes)*.9})`},window.SR.bin);await Promise.race([wr.fonts.load('900 40px "Archivo Black X"'),new Promise(m=>setTimeout(m,1500))]);{let m=new or(new Uint8Array([128,150,128,255]),1,1);m.needsUpdate=!0,Sl.tex.value=m;let W=new Promise($=>new fr().load(ri("img/piso.webp"),ee=>{ee.wrapS=ee.wrapT=Si,ee.anisotropy=8,Sl.tex.value=ee,window.SRdirty&&window.SRdirty(),$()},void 0,$));await Promise.race([W,new Promise($=>setTimeout($,Al?0:500))])}u.style.transform="scaleX(.95)";let v=rh(uh,"#17171a"),_=rh(uh,"#ffffff"),g={shell:"#f6f5f2",cuff:"#f6f5f2",liner:"#1a1a1d",tongue:"#d7262e",frame:"#70747d",strap:"#1c1c1f",buckle:"#d7262e",laces:"#f4f4f0",guard:"#1d1d20",wheel:"#ffb81c",hub:"#f4f2ee"},p=i?"lo":"hi",S=(m,W)=>[sh(d,m,{...W}),sh(d,m,{...W,left:!0})],M=S(g,{decal2:v,lod:p});M.forEach(m=>e.add(m.root));let[x,A]=M,L=[{shell:"#1d1e22",cuff:"#1d1e22",liner:"#101012",tongue:"#2b2d33",buckle:"#8fd61f",laces:"#8fd61f",guard:"#0e0e10",wheel:"#8fd61f",hub:"#f4f2ee",strap:"#0f0f11",frame:"#9a9ea6",d:_},{shell:"#f4d40e",cuff:"#f4d40e",liner:"#1a1a1d",tongue:"#1a1a1d",buckle:"#1a1a1d",laces:"#1a1a1d",guard:"#1a1a1d",wheel:"#f2f2ee",hub:"#1a1a1d",strap:"#1a1a1d",frame:"#70747d",d:v},{shell:"#d7262e",cuff:"#d7262e",liner:"#1a1a1d",tongue:"#f6f5f2",buckle:"#f6f5f2",laces:"#f6f5f2",guard:"#1a1a1d",wheel:"#f2f2ee",hub:"#1a1a1d",strap:"#1a1a1d",frame:"#70747d",d:_},{shell:"#1f6fd0",cuff:"#f6f5f2",liner:"#1a1a1d",tongue:"#1f6fd0",buckle:"#1a1a1d",laces:"#f6f5f2",guard:"#1a1a1d",wheel:"#ff7a1a",hub:"#f4f2ee",strap:"#1a1a1d",frame:"#70747d",d:v}].map(m=>S(m,{lod:"lo",plain:!0,decal2:m.d}));L.flat().forEach(m=>{m.root.visible=!1,e.add(m.root)});let D=Af();e.add(D);let y=m=>new rt(m),T=new rt,R=(m,W={})=>new Tn({color:m,roughness:.62,envMapIntensity:.55,...W}),G=(m,W,$=240)=>{let ee=new Je(new Kt($,$),bl(W));return ee.rotation.x=-Ft/2,ee.receiveShadow=!0,m.add(ee),ee},N={},k=(m,W)=>{let $=new Dt;return $.visible=!1,e.add($),N[m]={k:m,g:$,t:0,dist:0,fog:[26,95],hor:y("#888"),top:y("#888"),glow:y("#fff"),gk:0,key:2.6,keyC:y("#fff"),rimC:y("#ffd9b0"),rimI:1.2,fillI:.5,env:.9,sh:9,lz:[7,11,8],shake:0,R:null,L:null,...W}},H=(m,W,$)=>{m.tr=[wl(W,$),wl(W,$)],m.tr.forEach(ee=>m.g.add(ee.m))},X=(m,W)=>{[m.R,m.L].forEach(($,ee)=>{let ce=m.tr[ee];ce.push(m.t,$.x+m.dist,$.z,m.base||0,$.g?1:0,$.w||.17),ce.draw(m.t,m.dist,W)})},B=(m=1,W)=>W===void 0?(Math.random()-.5)*2*m:m+Math.random()*(W-m),Z=l2(R);{let m=k("hero",{hor:y("#b0161f"),top:y("#7d0d14"),glow:y("#f2453d"),gk:.5,fog:[22,74],key:3,rimC:y("#ffb3a0"),rimI:1.5,fillI:.45,lz:[6,11,7]});G(m.g,{color:"#b5141d",vr:1.2,ca:"#f3e2dc",paint:"float cr=length(p-vec2(.3,0.));a+=(li(cr-4.7,.13)+li(cr-5.25,.05))*smoothstep(-3.2,-.8,p.x);a+=li(p.y+7.4,.16)*step(-3.,p.x);a+=li(p.x-13.,.14)*step(-7.4,p.y);"});let W=R("#c21620",{roughness:.5}),$=ha(fa,"RUEDAS",6.2,1.1,W);$.position.set(-1.5,0,-11.5),m.g.add($);let ee=new An;ee.moveTo(0,0),ee.lineTo(9,0),ee.lineTo(9,4.6),ee.lineTo(8,4.6),ee.quadraticCurveTo(7.4,.4,0,0);let ce=new Je(new Wn(ee,{depth:9,bevelEnabled:!1,curveSegments:24}),W);ce.position.set(11.5,0,-12),ce.castShadow=ce.receiveShadow=!0,m.g.add(ce),H(m,"#fbe9e2",{alpha:.55}),m.dust=ui(150,{type:"puff",color:"#ffc9bf",alpha:.5,k:2.4,g:-.5}),m.bits=ui(90,{type:"spark",color:"#ffd27a",alpha:1,k:1.2,g:22,streak:.03}),m.g.add(m.dust.m,m.bits.m);let J=-1.95,xe=1.35,Re=2.3,he=21,qe=-.1,ke=he*(Re-xe)/2.4,ve=Fe=>Fe<xe?-(xe-Fe)*he-ke:-ke*Math.pow(1-bt((Fe-xe)/(Re-xe)),2.4);m.sim=Fe=>{let Ae=m.t,Pe=ve(Ae),Ie=ft(xe-.34,xe+.06,Ae),_e=ft(xe-.1,xe+.26,Ae)+(Ae>xe+.26?.07*Math.sin(bt((Ae-xe-.26)/.5)*Ft*2)*Math.exp(-(Ae-xe)*3):0),ge=ft(Re+.35,Re+1.2,Ae),je=Math.sin((Ae-Re)*1.5),be=((Ae-Re)%7.5+7.5)%7.5,ot=[1,-1].map(w=>{let U=Pi(Ae/.82,w,he,.82),V=ca({...U,x:U.x+Pe},J),F=-.5*ft(xe-.05,xe+.2,Ae)*(1-ft(Re-.28,Re+.12,Ae))+(Ae>Re-.1?.1*Math.sin(bt((Ae-Re+.1)/.55)*Ft)*Math.exp(-(Ae-Re)*1.5):0),P=ge*je*.26*w,ne=w>0&&ge>.9&&be>5&&be<6.4?Math.abs(Math.sin((be-5)/1.4*Ft*3)):0,de={x:Pe*Math.cos(J)+(w>0?.75:-1.05)+P,z:-Pe*Math.sin(J)+(w>0?.95:-1.15),h:0,yaw:Ye(J,qe+(w>0?-.05:.06),_e),pitch:ne*.22,roll:F*(w>0?1:.86),flex:.1+.26*ft(xe,xe+.2,Ae)*(1-ft(Re-.2,Re+.25,Ae))+.03*ge*Math.sin((Ae-Re)*1.5+1),g:1,u:0},Ce=la(V,de,Ie);return Ce.g=Ae>Re?0:Ie<.5?U.g:1,Ce.w=Ye(.17,2.1,ft(xe-.05,xe+.12,Ae)*(1-ft(Re-.1,Re,Ae))),Ce.d=Ae<xe?Pe+U.x:-ke+P,Ce});m.R=ot[0],m.L=ot[1],m.shake=.1*ft(xe,xe+.15,Ae)*(1-ft(xe+.3,Re+.1,Ae));let mt=Ae>xe-.02?bt((Re-.06-Ae)/(Re-xe)):0;if(!m.still&&mt>0&&Fe>.001)for(let w of ot)for(let U=0;U<3;U++){let V=B(1.5),F=w.x+Math.cos(w.yaw)*V,P=w.z-Math.sin(w.yaw)*V,ne=Math.cos(J)*he*mt,de=-Math.sin(J)*he*mt;m.dust.emit(F,.12,P+.2,ne*.35+B(1.5),B(.4,2.6)*mt,de*.42+B(1.5),B(.7,1.5),B(.5,1.1)),Math.random()<.6&&m.bits.emit(F,.08,P+.2,ne*.5+B(2),B(1,6)*mt,de*.55+B(2),B(.3,.7),B(.02,.05))}m.dust.t=m.bits.t=Ae,X(m,4.5)},m.keep=0,m.tStill=4.2,m.cam=(Fe,Ae)=>{let Pe=ft(0,Re,Ae);return{az:Ye(33,16,Pe)+Fe*26,el:Ye(5,8.5,Pe),tx:Ye(7.5,.1,ft(.2,1.75,Ae)),ty:Ye(2.5,1.95,Pe),tz:Ye(-11,0,ft(.2,1.75,Ae)),fw:Ye(7.5,5.2,Pe),fh:Ye(6.8,5,Pe),sx:Ye(.1,1,ft(.9,2.4,Ae)),ny:-.03,nz:.95}}}{let m=k("salida",{hor:y("#ffb52b"),top:y("#ff8d1f"),glow:y("#fff0b8"),gk:.8,fog:[24,92],key:3.1,keyC:y("#ffe2b0"),rimC:y("#fff0c0"),rimI:1.6,lz:[-12,6.5,5],fillI:.55});m.f=G(m.g,{color:"#ffae22",ca:"#fff6e0",cb:"#e2721a",paint:"a+=li(p.y-3.6,.12)+li(p.y+3.6,.12);a+=li(p.x-1.75,.22)*step(abs(p.y),3.6);float sg=fract(p.x/4.2);a+=li(p.y,.07)*step(3.,p.x)*step(sg,.54);b+=step(p.y,-5.2)*step(-5.6,p.y);"});let W=R("#ff9d1c",{roughness:.5}),$=64,ee=[],ce=(Pe,Ie)=>{m.g.add(Pe),ee.push([Pe,Ie])},J=ha(fa,"6:40",6.6,1.2,W);J.position.z=-9.5,ce(J,10);let xe=Cl.palm({trunk:"#f58a17",leaf:"#ee7d12"});for(let Pe=0;Pe<9;Pe++){let Ie=xe.clone();Ie.position.z=-15-Pe*7%4*4.4,Ie.scale.setScalar(1.15+Pe*5%3*.25),Ie.rotation.y=Pe*1.9,ce(Ie,Pe*$/9+4)}let Re=R("#ef7f16"),he=R("#fff3cf",{emissive:"#ffe7a8",emissiveIntensity:.6});for(let Pe=0;Pe<4;Pe++){let Ie=new Dt,_e=new Je(new en(.1,.15,8.4,10),Re);_e.position.y=4.2;let ge=new Je(new hn(.16,.16,2.6),Re);ge.position.set(0,8.35,1.1);let je=new Je(new hn(.34,.14,.9),he);je.position.set(0,8.25,2.2),Ie.add(_e,ge,je),_e.castShadow=ge.castShadow=!0,Ie.position.z=-5.9,ce(Ie,Pe*16+1)}H(m,"#fffaf0",{alpha:.8}),m.dust=ui(90,{type:"puff",color:"#fff0cf",alpha:.42,k:2,g:-.4}),m.g.add(m.dust.m);let qe=15.5,ke=.75,ve=lh(qe,ke,ke+1.9),Fe=0,Ae=0;m.enter=()=>{Fe=0,Ae=0},m.sim=Pe=>{let Ie=m.t;m.dist=ve(Ie);let _e=qe*ft(ke,ke+1.9,Ie),ge=Ye(.62,1.02,ft(ke,ke+3,Ie));Ie>ke&&(Ae+=Pe/ge);let je=.4+Ae,be=ft(ke-.02,ke+.35,Ie),ot=ft(.1,.55,Ie)*(1-ft(ke,ke+.3,Ie)),mt=[1,-1].map(U=>{let V=Pi(je,U,Math.max(_e,9),ge),F=U>0?{x:-.95,z:.95,h:0,yaw:-.92,pitch:0,roll:-.1-.16*ot,flex:.12+.22*ot,g:0,u:0}:{x:.55,z:-.5,h:0,yaw:0,pitch:0,roll:0,flex:.14+.26*ot,g:0,u:0},P=la(F,V,be);return P.g=be>.6?V.g:0,P.d=m.dist+P.x,P});m.R=mt[0],m.L=mt[1];let w=Math.floor(je*2);if(w!==Fe&&Ie>ke){Fe=w;let U=Math.abs(mt[0].z)>Math.abs(mt[1].z)?mt[0]:mt[1];if(!m.still)for(let V=0;V<9;V++)m.dust.emit(U.x-.8+B(.5),.1,U.z+B(.3),-_e*.55+B(1.4),B(.3,1.8),Math.sign(U.z)*B(.5,3),B(.5,1),B(.35,.8))}m.dust.t=Ie,m.f.material.userData.off.value=m.dist;for(let[U,V]of ee){let F=((V-m.dist)%$+$)%$;U.position.x=F>$*.62?F-$:F}X(m,1.5)},m.tStill=4.3,m.cam=(Pe,Ie)=>{let _e=ft(.4,3.2,Ie);return{az:Ye(-26,-10,_e)+Pe*34,el:Ye(9,6.5,_e),tx:-.1,ty:2.15,tz:0,fw:Ye(5.8,6.4,_e),fh:5.7,sx:-1,ny:.05,nz:1}}}{let m=k("caida",{hor:y("#3a3e46"),top:y("#1f2227"),glow:y("#8a93a3"),gk:.5,fog:[20,72],key:3.3,keyC:y("#fff0dc"),rimC:y("#9fc0ff"),rimI:1.7,fillI:.4,lz:[8,10,4]});G(m.g,{color:"#4b4d52",vr:1.5,rough:.86,bump:.1,k:.11,ca:"#e9e5d8",cb:"#ffc021",paint:"vec2 q=vec2(.4*p.x+.9165*p.y,-.9165*p.x+.4*p.y);b+=li(q.y-5.4,.13)+li(q.y-5.95,.13);a+=li(q.y+6.2,.14);"});let W=-1.16,$=5.6,ee=Ie=>ca({...Ie,x:Ie.x-$},W),ce=ch(ri("img/caida.webp"),3.9,5.1,{foot:1.1});ce.position.set(-.3,3.75,-10.5),ce.rotation.set(-.05,-.3,0),m.g.add(ce),m.load=()=>ce.userData.load();let J=new Vs(.34,3);{let Ie=J.attributes.position;for(let _e=0;_e<Ie.count;_e++){let ge=Ie.getX(_e),je=Ie.getY(_e),be=Ie.getZ(_e),ot=1+.22*Math.sin(ge*11+1)*Math.sin(be*9+je*7);Ie.setXYZ(_e,ge*ot*1.2,je*ot*.8,be*ot)}J.computeVertexNormals()}let xe=new Je(J,R("#b9b2a4",{roughness:.95}));xe.castShadow=xe.receiveShadow=!0,m.g.add(xe);for(let[Ie,_e]of[[-7.4,-9],[-9.6,-13.5]]){let ge=Z.clone();ge.position.set(Ie,0,_e),m.g.add(ge)}H(m,"#1c1d20",{alpha:.5}),m.dust=ui(140,{type:"puff",color:"#b9b6ae",alpha:.42,k:2.2,g:-.3}),m.sp=ui(160,{type:"spark",color:"#ffb33a",alpha:1.4,k:.9,g:24,streak:.028,add:!0}),m.g.add(m.dust.m,m.sp.m);let Re=16,he=1.34;m.loop=8.2;let qe={x:[-1,-40.2,0,-24.2,he-.02,-3.08,he,-2.76,1.56,-2.2,1.8,.4,2.08,3.2,2.5,5.5,3.05,6.5,4.35,6.5,4.95,6.7,5.6,6.7],h:[he,0,1.5,.25,1.75,1.35,1.95,.9,2.08,0,2.2,.16,2.3,0],pitch:[he-.02,0,1.46,-.62,1.66,-1.45,1.92,-.9,2.08,-.18,2.4,0],roll:[1.5,0,1.8,.7,2.08,1.4,2.28,1.46,4.35,1.46,4.66,.85,4.95,0,5.1,-.08,5.3,0],yaw:[1.5,0,2.08,.25,3.05,1.35,4.35,1.35,4.95,.05,5.4,0],flex:[0,.14,he,.3,1.6,0,2.1,-.05,4.3,0,4.95,.42,5.45,.1],z:[0,.72,he,.62,2.08,1.35,3.05,1.5,4.35,1.5,4.95,.95,5.6,.85]},ke={x:[-1,-39.4,0,-23.4,he,-2.1,1.62,1.7,1.95,4.2,2.2,5.9,2.9,8,3.3,8.2,3.95,8.2,4.5,7.5,5.6,7.5],h:[he,0,1.5,.5,1.66,0,1.82,.32,2.02,0,2.12,.2,2.24,0],pitch:[he,0,1.5,.22,1.66,-.12,1.85,-.42,2.1,0],roll:[1.62,0,1.86,-.55,2.04,-1.38,2.2,-1.46,3.95,-1.46,4.25,-.8,4.5,.06,4.7,0],yaw:[1.6,0,2.04,-.3,2.9,-1,3.95,-1,4.5,-.05,4.8,0],flex:[0,.14,he,.26,1.66,.46,1.9,.1,3.95,0,4.5,.46,5.3,.12],z:[0,-.72,he,-.62,1.66,-.5,2.04,-1.1,2.9,-1.6,3.95,-1.6,4.5,-.85,5.6,-.8]},ve=lh(17,5.85,7.2),Fe=0;m.enter=()=>{Fe=0};let Ae=Math.cos(W),Pe=-Math.sin(W);m.sim=Ie=>{let _e=m.t;_e<.02&&(m.tr.forEach(U=>U.clear()),Fe=0);let ge=ve(_e),je=ft(5.55,6,_e);_e>5.55&&(Fe+=Ie/.8);let be=ft(.35,.8,_e),ot=(U,V)=>{let F={g:1};for(let ne in U)F[ne]=qn(U[ne],_e);if(_e<he){let ne=Pi((_e-he)/.95+.05,V,Re,.95,1-be);F.x+=ne.x*(1-be);for(let de of["z","flex"])F[de]=Ye(ne[de],F[de],be);for(let de of["h","yaw","pitch","roll"])F[de]=ne[de]+(de==="pitch"?F[de]:0);F.g=ne.g}let P=ft(3.25,3.4,_e)*(1-ft(3.85,4,_e));if(F.yaw+=P*.1*Math.sin(_e*21+V),F.h+=P*.06*Math.abs(Math.sin(_e*21+V*2)),_e>5.55){let ne=Pi(.12+Fe,V,15,.8),de=ne.g;Object.assign(F,la(F,{...ne,x:7.1+ge+ne.x},je)),F.g=de}return F.d=_e<he?F.x:V>0?Ye(F.x,-2.8+(_e-he)*16*Math.exp(-(_e-he)*.55),ft(he,he+.1,_e)*(1-je)):F.x,F.w=_e>2.05&&_e<3.1?.7:.17,ee(F)};m.R=ot(qe,1),m.L=ot(ke,-1),m.shake=.16*Math.exp(-Math.abs(_e-2.1)*7)+.07*Math.exp(-Math.abs(_e-he)*9);let mt=Math.max(0,_e-he),w=ee({x:-.92+5.2*(1-Math.exp(-mt*2.4)),z:.62+1.9*(1-Math.exp(-mt*2)),yaw:0});if(xe.position.set(w.x,.16+Math.abs(Math.sin(Math.min(mt*5.5,Ft*3)))*.8*Math.exp(-mt*2.4),w.z),xe.rotation.z=-9*(1-Math.exp(-mt*2.2)),!m.still&&Ie>.001){if(_e>=he&&_e<he+.09){let U=ee({x:-.92,z:.62,yaw:0});for(let V=0;V<9;V++)m.sp.emit(U.x,.3,U.z,Ae*8+B(5),B(1,8),Pe*8+B(5),B(.25,.6),B(.02,.05))}for(let[U,V,F]of[[m.R,2.06,2.95],[m.L,2.02,2.85]])if(_e>V&&_e<F){let P=1-(_e-V)/(F-V);for(let ne=0;ne<3;ne++){let de=B(1.2),Ce=U.x+Math.cos(U.yaw)*de,Le=U.z-Math.sin(U.yaw)*de;m.sp.emit(Ce,.06,Le,-Ae*3*P+B(3.5),B(1,7)*P,-Pe*3*P+B(3.5),B(.2,.55),B(.018,.045)),ne<2&&m.dust.emit(Ce,.1,Le,Ae*4*P+B(1.4),B(.2,1.5),Pe*4*P+B(1.4),B(.7,1.4),B(.5,1.1))}}}m.dust.t=m.sp.t=_e,X(m,5)},m.tStill=3.6,m.cam=(Ie,_e)=>{let ge=ft(1.1,2.3,_e),je=ft(5.6,7.4,_e);return{az:Ye(6,20,ge)+Ie*16,el:Ye(9,17,ge)-je*4,tx:Ye(-1.2,-.1,ge),ty:Ye(2.5,1.45,ge)+je*.6,tz:Ye(-3.4,.2,ge),fw:Ye(7.6,8.3,ge),fh:Ye(6.8,6.4,ge)+je*.6,sx:1,ny:.05,nz:1.02}}}{let m=k("salto",{hor:y("#f58f57"),top:y("#135f78"),glow:y("#ffd48a"),gk:.8,fog:[40,190],key:3,keyC:y("#ffd9a6"),rimC:y("#ffcf9a"),rimI:2,fillI:.6,lz:[-9,9,6],sh:13}),W=-1.22,$=7.6,ee=-2.7,ce=1.15,J=F=>ca({...F,x:F.x-$},W),xe={value:new qt(0,0,-9,0)},Re={value:0},he=new On({color:"#05566a",roughness:.16,metalness:0,envMapIntensity:.17});he.onBeforeCompile=F=>{F.uniforms.uS=xe,F.uniforms.uW=Re,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=(modelMatrix*vec4(position,1.)).xz;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vG;uniform vec4 uS;uniform float uW;vec2 wv(vec2 p){vec2 g=vec2(0.);float a=1.,f=.55;for(int i=0;i<6;i++){float th=float(i)*2.4;vec2 d=vec2(cos(th),sin(th));float ph=dot(d,p)*f+uW*(1.1+.35*float(i));g+=d*cos(ph)*a*f;a*=.62;f*=1.75;}return g;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 wg=wv(vG)*.085/(1.+vViewPosition.z*.018);float rr=length(vG-uS.xy),ag=uS.z;float foam=0.;if(ag>0.){float c=3.6*ag+.6;float e=exp(-pow((rr-c)*.55,2.))*exp(-ag*.75);wg+=normalize(vG-uS.xy+1e-4)*cos((rr-c)*3.4)*e*1.1;foam=smoothstep(1.3+ag*1.5,.2,abs(rr-c*.42))*exp(-ag*1.5)*.9+e*.16;}normal=normalize(normal+(viewMatrix*vec4(wg.x,0.,wg.y,0.)).xyz);`).replace("#include <opaque_fragment>",`float fre=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.5);outgoingLight+=fre*vec3(.85,.36,.15)*.8;outgoingLight=mix(outgoingLight,vec3(.86,.97,1.),clamp(foam,0.,1.));
#include <opaque_fragment>`)};let qe=new Je(new Kt(500,500),he);qe.rotation.x=-Ft/2,qe.position.y=ee,qe.receiveShadow=!0,m.g.add(qe);let ke=new Dt,ve=R("#c98d55",{roughness:.8}),Fe=R("#a66f3f",{roughness:.85}),Ae=44,Pe=new Rn(new hn(.92,.22,6.6),ve,Ae),Ie=new Pt;for(let F=0;F<Ae;F++)Ie.makeRotationY((F*37%7-3)*.004),Ie.setPosition(-.5-F,-.12-F*13%5*.012,(F*29%7-3)*.05),Pe.setMatrixAt(F,Ie),Pe.setColorAt(F,y("#ffffff").multiplyScalar(.82+F*31%9*.035));Pe.castShadow=Pe.receiveShadow=!0,ke.add(Pe);for(let F of[-2.7,2.7]){let P=new Je(new hn(44,.34,.3),Fe);P.position.set(-22,-.42,F),ke.add(P);for(let ne=0;ne<7;ne++){let de=new Je(new en(.24,.24,6,12),Fe);de.position.set(-.9-ne*6.4,-1.4,F*1.17),de.castShadow=!0,ke.add(de)}}ke.rotation.y=W;{let F=J({x:ce,z:0,yaw:0});ke.position.set(F.x,0,F.z)}m.g.add(ke);let _e=ch(ri("img/vuelo.webp"),6.2,8.6,{foot:1.5});_e.position.set(-8.2,2.2,-15),_e.rotation.set(0,.34,.03),m.g.add(_e),m.load=()=>_e.userData.load(),H(m,"#fff3e2",{alpha:.6}),m.dr=ui(420,{type:"drop",color:"#d8f6f8",alpha:.95,k:.35,g:17,streak:.022}),m.mist=ui(60,{type:"puff",color:"#f2feff",alpha:.42,k:1.6,g:2}),m.g.add(m.dr.m,m.mist.m);let ge=13.5,je=1.75,be=1.95,ot=1.24,mt=je+be,w=F=>{let P=bt(F/be),ne=1.1*be;return(P*P*P-2*P*P+P)*ne+(-2*P*P*P+3*P*P)*ot+(P*P*P-P*P)*ne};m.loop=6.4;let U=0,V=0;m.enter=()=>{U=0},m.sim=F=>{let P=m.t;V+=F,P<.02&&(U=0,m.tr.forEach(Ce=>Ce.clear()));let ne=[1,-1].map(Ce=>{let Le;if(P<je){let Qe=1-ft(.55,1.15,P),Ke=Pi(P/.92+.12,Ce,ge,.92,Qe),et=ft(je-.62,je-.2,P)*(1-ft(je-.14,je,P));Le={...Ke,x:Ke.x*Qe+(P-je)*ge,z:Ye(Ke.z,.62*Ce,1-Qe),flex:Ye(Ke.flex,.12,1-Qe)+.34*et,pitch:Ke.pitch+.16*ft(je-.16,je,P)},Le.d=Le.x}else{let Qe=P-je,Ke=w(Qe)+Math.max(0,Qe-be)*1.1,et=bt(Qe/be),wt=10.6*Ke-10*Ke*Ke,At=Ft*2*ft(.02,.8,et),De=Math.sin(Ft*bt(et*1.15)),ht=Ce*.25*De;Le={x:9.2*Ke+Ce*.62*Math.sin(At)+ht*Math.cos(At),z:Ce*.62*Math.cos(At)-ht*Math.sin(At),h:Math.max(wt,-9)+(Ce>0?.22:0)*De,yaw:At+Ce*.08*De,pitch:.16*(1-ft(0,.2,et))+.18*De-.95*ft(.62,1,et),roll:-Ce*.16*De,flex:.02+.36*De-.2*ft(.6,.95,et),g:0,d:Ke*ge,air:1-bt(et*5)+1}}return J(Le)});m.R=ne[0],m.L=ne[1];let de=J({x:9.2*ot+.9,z:0,yaw:0});if(Re.value=V,xe.value.set(de.x,de.z,P>mt-.05?P-mt+.06:-9,0),P>mt-.06&&!U&&(U=1,!m.still)){for(let Ce=0;Ce<400;Ce++){let Le=B(0,Ft*2),Qe=B(.3,1.15),Ke=B(2,14.5)*(1-Qe*.3),et=B(1.2,5.6);m.dr.emit(de.x+Math.cos(Le)*Qe,ee,de.z+Math.sin(Le)*Qe,Math.cos(Le)*et,Ke,Math.sin(Le)*et,B(.7,1.7),B(.035,.1)*(Ce%12===0?1.8:1),B(0,.22))}for(let Ce=0;Ce<46;Ce++){let Le=B(0,Ft*2);m.mist.emit(de.x+Math.cos(Le)*.7,ee+.3,de.z+Math.sin(Le)*.7,Math.cos(Le)*B(1,5),B(2,9),Math.sin(Le)*B(1,5),B(.6,1.3),B(.7,1.6),B(0,.15))}}m.shake=P>mt?.12*Math.exp(-(P-mt)*5):0,m.dr.t=m.mist.t=P,X(m,1.6)},m.tStill=2.7,m.cam=(F,P)=>{let ne=qn([0,-9.5,1.1,-3.6,je,-1.2,mt,4.6,7,4.6],P),de=qn([0,2,je-.2,1.9,je+.9,3.9,mt,-.9,mt+1,-1.3],P),Ce=J({x:ne+2.2,z:0,yaw:0});return{az:Ye(18,34,F),el:qn([0,7,je,4.5,je+1,3.5,mt,11,7,12],P),tx:Ce.x,ty:de,tz:Ce.z,fw:7.6,fh:qn([0,7,je,6.8,je+1,7.6,mt,8,7,8],P),sx:-1,ny:.05,nz:1.04}}}{let m=k("familia",{hor:y("#e9e9e6"),top:y("#d6d8da"),glow:y("#ffffff"),gk:.8,fog:[34,108],key:2.9,rimI:1,fillI:.75,env:1,lz:[6,12,-8],sh:16,crew:1});m.f=G(m.g,{color:"#e6e6e2",vr:.55,ca:"#d7262e",cb:"#16161a",paint:"a+=li(p.y-5.2,.14)+li(p.y+5.2,.14);b+=li(p.y,.035);"});let W=13,$=8,ee=[...Array(W)].map(()=>{let qe=Z.clone();return qe.scale.setScalar(.82),m.g.add(qe),qe});m.tr=[...Array(10)].map((qe,ke)=>{let ve=wl(ke<2?"#ffb81c":["#7cc414","#e9c500","#d7262e","#1f6fd0"][(ke>>1)-1],{alpha:.8,n:60});return m.g.add(ve.m),ve});let ce=11.5,J=1.32,xe=qe=>J*Math.cos(Ft*qe/$),Re=qe=>-J*Ft/$*Math.sin(Ft*qe/$),he=qe=>-J*(Ft/$)**2*Math.cos(Ft*qe/$);m.sim=qe=>{m.dist+=ce*qe;let ke=m.t;m.f.material.userData.off.value=m.dist,ee.forEach((ve,Fe)=>{let Ae=W*$,Pe=((Fe*$-m.dist)%Ae+Ae)%Ae;Pe>14&&(Pe-=Ae),ve.position.set(Pe,0,0)}),m.P=[];for(let ve=0;ve<5;ve++)for(let Fe of[1,-1]){let Ae=3.4-ve*9.4+(Fe>0?2:-2)-Math.pow(1-bt((ke-ve*.12)/1.6),3)*26,Pe=Ae+m.dist,Ie={x:Ae,z:xe(Pe)+(Fe>0?.1:-.1),h:0,yaw:-Math.atan(Re(Pe)),pitch:0,roll:bt(he(Pe)*1.9,-.42,.42),flex:.16+.1*Math.abs(Math.sin(Ft*Pe/$)),g:1,d:Pe};m.P.push(Ie);let _e=m.tr[ve*2+(Fe>0?0:1)];_e.push(ke,Pe,Ie.z,0,1,.17),_e.draw(ke,m.dist,.75)}m.R=m.P[0],m.L=m.P[1]},m.tStill=3,m.cam=qe=>({az:Ye(101,122,qe),el:Ye(8,14,qe),tx:Ye(-1.2,-4.5,qe),ty:1.5,tz:0,fw:Ye(7.6,10.5,qe),fh:Ye(8.2,9.2,qe),sx:Cn?0:Ye(.42,.5,qe),sy:.02,wide:1,ny:.1,nz:1.06,fov:20})}let re=Cl(e,fa,ha);{let m=k("ruta",{fog:[34,190],world:1,sh:11,fillI:.4,env:.75,free:0,fix:0});H(m,"#ffd46a",{alpha:.85});let W=ee=>ee*176,$=0;m.sim=(ee,ce)=>{let J=ce.sp,xe=1-ft(.78,.86,J);m.free+=17*xe*ee;let Re=m.dist;m.dist=W(J)+m.free,Math.abs(m.dist-Re)>30&&m.tr.forEach(ke=>ke.clear());let he=Math.abs(m.dist-Re)/Math.max(ee,.001);$+=Math.min(1,Math.abs(m.dist-Re)/16.5),J>.86&&!m.fix&&(m.fix=m.free),J<.84&&(m.fix=0),m.pp=J;let qe=[1,-1].map(ke=>{let ve=Pi($,ke,16,1.02,xe),Fe=ft(.9,.965,J),Ae=Math.sin(Fe*Ft);return ve.roll+=-.3*Ae,ve.yaw+=Fe*-.3,ve.flex+=.2*Ae,ve.x+=Fe*(ke>0?.7:-.7),ve.d=m.dist+ve.x,ve.w=Ye(.17,1.4,Ae),ve.g=ve.g&&he>1.5?1:0,ve});m.R=qe[0],m.L=qe[1],X(m,1.25)},m.tStill=1.1,m.apply=()=>re.update(m.dist,m.pp,{sign:W(1)+(m.fix||m.free),s1:m.s1,narrow:Cn}),m.enter=()=>{m.s1=m.dist},m.cam=ee=>({az:qn([0,-74,.28,-58,.55,-8,.8,24,1,27],ee),el:qn([0,9,.3,5.5,.6,7,1,7.5],ee),tx:.2,ty:2,tz:0,fw:qn([0,6,.5,6.6,1,6.4],ee),fh:qn([0,7.4,.5,7,1,7.4],ee),sx:qn([0,.15,.5,.3,1,.62],ee),sy:-.03,ny:.11,nz:1})}{let m=k("final",{fog:[34,190],world:1,sh:11,fillI:.4,env:.7});H(m,"#ffb13a",{alpha:1,add:!0,n:110}),m.sim=(W,$)=>{let ce=$.sp,J=ce*ce*26;m.dist+=18*W;let xe=[1,-1].map(Re=>{let he=Pi(m.dist/18.5,Re,18,1.03);return he.d=m.dist+he.x,he.x+=J,he});m.R=xe[0],m.L=xe[1],xe.forEach((Re,he)=>{m.tr[he].push(m.t,Re.x+m.dist,Re.z,0,Re.g,.19),m.tr[he].draw(m.t,m.dist,2.1)})},m.tStill=1.2,m.apply=()=>re.update(m.dist,1.12,{}),m.cam=W=>({az:Ye(-62,-86,ft(0,.6,W)),el:Ye(5.2,5.6,W),tx:1+W*9,ty:2.1,tz:0,fw:5.6,fh:6.4,sx:.75,ny:.02,nz:1})}let ue=[],Ue=new Dt,te={f:0,drg:0,hv:-1,open:-1};{let m=k("videos",{hor:y("#0f0d10"),top:y("#050506"),glow:y("#7a1a1f"),gk:.42,fog:[30,90],key:2.9,rimC:y("#ff8a5a"),rimI:3,fillI:.4,env:.95,lz:[4,12,9],sh:11}),W=13.2,$=new Dt,ee=new Dt;$.scale.y=-1,$.add(ee),m.g.add(Ue,$);let ce=G(m.g,{color:"#040406",vr:.38,k:.045,bump:.012,rough:.8,env:.22,ca:"#b9b2a8",cb:"#ffb81c",alpha:i?1:.58,paint:"a+=li(p.y-2.1,.045)*step(fract(p.x/3.),.5)*.8;"});ce.renderOrder=-1;let J=wr.createElement("canvas");J.width=1024;let xe=Math.ceil(ji/4);J.height=128*xe;{let De=J.getContext("2d");De.fillStyle="#fff",De.font='900 74px "Archivo Black X",Archivo,sans-serif',De.textBaseline="middle",Ki.forEach((ht,He)=>{let Ve=He%4*256,gt=(He>>2)*128+64;De.fillText(ht.vistas,Ve+4,gt+4,248)})}let Re=new wn(J);Re.colorSpace=Vt,Re.anisotropy=8;let he=new or(new Uint8Array([24,24,28,255]),1,1);he.needsUpdate=!0;let qe={value:new Me(-9,-8)},ke="varying vec2 vU;varying vec4 vC;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vC=gl_Position;}",ve=`varying vec2 vU;varying vec4 vC;uniform sampler2D tA,tH,tL;uniform float kh,a,br,hv,sw,px,al,mir;uniform vec2 fd,cell;uniform float cr;uniform vec3 am;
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
     }`,Fe=new Kt(W*9/16,W),Ae=y("#ffb81c");Ki.forEach((De,ht)=>{let He={tA:{value:he},tH:{value:he},tL:{value:Re},kh:{value:0},a:{value:0},br:{value:.3},hv:{value:0},sw:{value:0},px:{value:0},al:{value:1},mir:{value:0},fd:qe,cr:{value:1/xe},cell:{value:new Me(ht%4,xe-1-(ht>>2))},am:{value:Ae}},Ve={vertexShader:ke,fragmentShader:ve,transparent:!0,depthWrite:!1,toneMapped:!1},gt=new Je(Fe,new Jt({...Ve,uniforms:He})),nt=new Je(Fe,new Jt({...Ve,uniforms:{...He,mir:{value:1}}}));gt.userData={i:ht,u:He,r:nt,a:0,va:0,pw:0,c:y("#3a2a22")},Ue.add(gt),ee.add(nt),ue.push(gt)});let Pe=(De,ht,He)=>new Je(new Kt(ht,He),new Jt({uniforms:{c:{value:y("#000")},k:{value:1},fd:qe},transparent:!0,depthWrite:!1,toneMapped:!1,blending:Yi,vertexShader:ke,fragmentShader:"varying vec2 vU;varying vec4 vC;uniform vec3 c;uniform float k;uniform vec2 fd;void main(){vec2 p=(vU-.5)*2.;float g;"+De+`gl_FragColor=vec4(c*g*k*smoothstep(fd.x-.1,fd.y+.1,vC.x/vC.w),1.);
#include <colorspace_fragment>
}`})),Ie=Pe("vec2 q=max(abs(p*vec2(9.2,13.))-vec2(3.4,6.2),0.);g=exp(-length(q)*.62)*(1.-smoothstep(.6,1.,max(abs(p.x),abs(p.y))));",18.4,26),_e=Pe("g=exp(-dot(p*vec2(1.5,1.9),p*vec2(1.5,1.9))*1.6)*(1.-smoothstep(.7,1.,max(abs(p.x),abs(p.y))));",24,15);_e.rotation.x=-Ft/2,_e.renderOrder=1,m.g.add(Ie,_e);let ge=i?[]:S(g,{decal2:v,lod:"lo"});ge.forEach(De=>{De.root.traverse(ht=>{ht.castShadow=!1}),$.add(De.root)});let je=wr.createElement("canvas");je.width=je.height=4;let be=je.getContext("2d",{willReadFrequently:!0}),ot=(De,ht)=>{let He=new Image;He.src=De,He.decode().catch(()=>(He.src=De.replace(/img\/[vh]-(.+)\.webp.*/,"img/$1.jpg"),He.decode())).then(()=>{let Ve=new mn(He);Ve.colorSpace=Vt,Ve.anisotropy=8,Ve.needsUpdate=!0,ht(Ve,He),window.SRdirty&&window.SRdirty()}).catch(()=>{})},mt=De=>{let ht=Ki[De],He=ue[De]?.userData;!ht||He.p||(He.p=1,ot(ri("img/v-"+ht.foto+".webp"),(Ve,gt)=>{let nt=ue[De].userData;nt.u.tA.value=Ve,nt.ok=1;try{be.drawImage(gt,0,0,4,4);let Lt=be.getImageData(0,0,4,4).data,Qt=0,Gt=0,jt=0,_t=0;for(let Tt=0;Tt<64;Tt+=4){let yt=Math.max(Lt[Tt],Lt[Tt+1],Lt[Tt+2]),kt=.05+(yt-Math.min(Lt[Tt],Lt[Tt+1],Lt[Tt+2]))/255;Qt+=Lt[Tt]*kt,Gt+=Lt[Tt+1]*kt,jt+=Lt[Tt+2]*kt,_t+=kt}nt.c.setRGB(Qt/_t/255,Gt/_t/255,jt/_t/255,Vt);let It={};nt.c.getHSL(It),nt.c.setHSL(It.h,Math.min(.8,It.s*1.7+.1),.36),nt.c.multiplyScalar(bt(.085/(.2126*nt.c.r+.7152*nt.c.g+.0722*nt.c.b+1e-4),.2,2))}catch{}}))};m.load=()=>{for(let De=-4;De<5;De++)mt(Math.round(te.f)+De)};let w=(De,ht)=>{let He=ue[De]?.userData;He&&(ht&&!He.h?(He.h=1,ot(ri("img/h-"+Ki[De].foto+".webp"),Ve=>{if(He.h!==1){Ve.dispose();return}He.h=2,He.u.tH.value=Ve,He.kh=0})):!ht&&He.h===2&&(He.u.tH.value.dispose(),He.u.tH.value=he,He.u.kh.value=He.kh=0,He.h=0))};H(m,"#ffb81c",{alpha:.8,add:!0}),m.sp=ui(120,{type:"spark",color:"#ffb84a",alpha:1.2,k:1.1,g:20,streak:.028,add:!0}),m.g.add(m.sp.m);let U=0,V=0,F=0,P=1,ne=-1,de=0,Ce=0,Le=0,Qe=1,Ke=0,et=null,wt=-1,At=De=>{let ht=Math.round(De),He=De-ht;return ht+Math.sign(He)*.5*Math.pow(Math.abs(He)*2,2.6)};m.enter=()=>{U=At(Ll(Bt.videos.top+Bt.videos.sp*Bt.videos.hold)),V=F=0,ue.forEach(De=>{De.userData.pw=0}),m.sp.clear()},m.sim=(De,ht)=>{let He=Ll(Bt.videos.top+ht.sp*Bt.videos.hold),Ve=te.drg?He:At(He),gt=U,nt=Zn||m.still;U=nt?Ve:U+(Ve-U)*(1-Math.exp(-De*10)),te.f=U,Ke=Ui>=0?Ui:Math.round(U);let Lt=bt((U-gt)/Math.max(De,.001)*7,-22,22);De>.001&&(V=Ye(V,Lt,1-Math.exp(-De*(Math.abs(Lt)>Math.abs(V)?9:4.5)))),ue.forEach((xn,In)=>{let Yt=xn.userData,pi=In===Ke?1:0;nt?(Yt.a=pi,Yt.pw=1,Yt.kh=1):(Yt.va+=((pi-Yt.a)*130-Yt.va*17)*De,Yt.a+=Yt.va*De,Yt.pw=ft(.05+Math.abs(In-U)*.13,.55+Math.abs(In-U)*.13,m.t),Yt.kh=bt((Yt.kh||0)+De*3)),Yt.hv=Ye(Yt.hv||0,te.hv===In?1:0,nt?1:1-Math.exp(-De*12)),pi&&Yt.was!==Ke&&(Yt.sw=0),Yt.was=Ke,Yt.sw=bt((Yt.sw??1)+De/.9)});let Qt=Math.abs(V),Gt=Qt>1.6?1:0;Gt&&(Math.sign(V)!==P&&F<.5||Math.sign(V)!==P)&&(P=Math.sign(V));let jt=F;F=Ye(F,Gt,1-Math.exp(-De*(Gt?9:4))),Le=Ye(Le,jt>F&&F>.06?1:0,1-Math.exp(-De*10)),m.dist+=V*De,Ce+=Qt*De,F>.05&&(de+=De*Ye(.7,1.35,bt(Qt/18)));let _t=-Ft/2+.62*P,It=P>0?-.06:-Ft+.06;ne+=(Ye(_t,It,ft(.12,.75,F))-ne)*(1-Math.exp(-De*8));let Tt=1-F,yt=m.t,kt=Math.sin(yt*1.45)*.24*Tt,di=yt%6.4>4.6&&yt%6.4<5.7?Math.abs(Math.sin((yt%6.4-4.6)/1.1*Ft*3))*Tt:0,[vn,ga]=m.pos||[6.4,3.4],Ni=xn=>{let In=Pi(de,xn,Math.max(Qt,9),.9),Yt={x:kt*xn+(xn>0?.18:-.18),z:xn*.82,h:0,yaw:-xn*.06,pitch:xn>0?di*.22:0,roll:-.34*Le*(xn>0?1:.8),flex:.12+.22*Le+.03*Math.sin(yt*1.45+1),g:0,u:0},pi=ca(la(Yt,{...In,x:In.x*.8,z:In.z*.86},F),ne,vn,ga);return pi.g=F>.3?In.g:0,pi.d=Ce+kt*xn,pi};if(m.R=Ni(1),m.L=Ni(-1),!m.still&&Le>.3&&Qt>1.5)for(let xn of[m.R,m.L])m.sp.emit(xn.x+B(.9),.06,xn.z+B(.3),-V*.5+B(2),B(1,5),B(3),B(.2,.5),B(.02,.045));m.sp.t=yt,X(m,.9)},m.cam=()=>{let De=Cn,ht=Bt.videos.tb||{l:nn*.4,t:rn*.7},He=nn/rn,Ve,gt,nt,Lt;if(De){Qe=1;let jt=W*Qe+5.9,_t=70,It=Math.max(_t+120,ht.t-8);Ve=Math.max(jt*rn/(It-_t),W*Qe*9/16/.68/He),gt=nn/2,nt=(_t+It)/2,Lt=jt/2-1.1}else{let jt=nn-ht.l;Qe=He<1.35?1.18:1;let _t=Math.min(rn*.755,jt*.64*16/9),It=_t*9/16;Ve=W*Qe*rn/_t,gt=ht.l+Math.max(30,(jt-It)*(He<1.35?.3:.36))+It/2,nt=rn*.5+20,Lt=W*Qe/2+.45}et={vh:Ve,cx0:gt,cy0:nt,n:De},m.c=[gt/nn,1-nt/rn];let Qt=Ve/.4617,Gt=(1-gt/nn)*Ve*He*(Qt-4)/Qt;return m.pos=De?[0,1.2]:[Math.min(W*Qe*9/32+3.7,Gt-2.1),3],{az:0,el:De?3:4.2,tx:0,ty:Lt,tz:0,fw:.1,fh:Ve*(De?.5:.84),sx:(gt/nn-.5)/.235,ny:nt/rn-.5+.215,sy:(nt/rn-.5-.02)/.6,nz:1}},m.apply=()=>{let De=Cn,ht=De?4.75:.45,He=W*Qe*9/16,Ve=He*(De?.98:1)+.35,gt=He*.8;qe.value.set(...De?[-9,-8]:[Bt.videos.tb.l/nn*2-1+.02,Bt.videos.tb.l/nn*2-1+.2]),ue.forEach((It,Tt)=>{let yt=It.userData,kt=yt.u,di=Tt-U,vn=Math.abs(di),ga=Math.sign(di),Ni=yt.a,xn=vn<5.2||Tt===Ke;if(It.visible=yt.r.visible=xn,mt(Tt),w(Tt,Al?Tt===te.open||Tt===Ke&&(Math.abs(V)<.4||!!yt.h):vn<2.6||Tt===Ke||Tt===te.open),!xn)return;let In=Ye(.8,1,Ni)*Qe*(1+.015*yt.hv),Yt=bt(vn),pi=ga*(Ve*(Yt*(1.6-.6*Yt))+gt*Math.max(0,vn-1)),Rl=Ye(-2.6-vn*.9,1.4,Ni),Wf=-ga*.52*Yt*(1-Ni);It.position.set(pi,ht+W*In/2+(1-yt.pw)*-.6,Rl),It.rotation.y=Wf,It.scale.set(In,In,1),It.renderOrder=20+Rl,yt.r.position.copy(It.position),yt.r.rotation.copy(It.rotation),yt.r.scale.copy(It.scale),yt.r.renderOrder=-40+Rl,kt.a.value=bt(Ni),kt.br.value=(yt.ok?1:.5)*Ye(.46-.05*Math.min(vn,4)+.22*yt.hv,1.02,bt(Ni))*yt.pw,kt.hv.value=yt.hv,kt.sw.value=yt.sw,kt.px.value=bt(-di,-2,2)*.018,kt.kh.value=yt.h===2?yt.kh:0,kt.al.value=te.open===Tt?0:1});let nt=ue[Ke],Lt=nt.userData.c,Qt=nt.userData.pw*(te.open>=0?.3:1)*bt(nt.userData.a);T.copy(Lt),Ie.position.copy(nt.position),Ie.position.z-=.5,Ie.scale.setScalar(Qe),Ie.renderOrder=nt.renderOrder-.2;let Gt=Ie.material.uniforms,jt=_e.material.uniforms,_t=m.still?1:.12;Gt.c.value.lerp(Lt,_t),jt.c.value.lerp(Lt,_t),Gt.k.value=.5*Qt,jt.k.value=.26*Qt*(De?.3:1),_e.position.set(nt.position.x,.012,4.2),m.glow.lerp(T.multiplyScalar(.4),_t),m.rimC.copy(Gt.c.value).lerp(y("#ffd9b0"),.45),ge.forEach((It,Tt)=>{Ml(It,Tt?m.L:m.R)})},te.rect=De=>{Oe(m,m.cam()),m.apply(),Ue.updateMatrixWorld(!0);let ht=ue[De],He=1e9,Ve=-1e9,gt=1e9,nt=-1e9;for(let Lt of[-1,1])for(let Qt of[-1,1]){let Gt=new O(Lt*W*9/32,Qt*W/2,0).applyMatrix4(ht.matrixWorld).project(t),jt=(Gt.x*.5+.5)*nn,_t=(-Gt.y*.5+.5)*rn;He=Math.min(He,jt),Ve=Math.max(Ve,jt),gt=Math.min(gt,_t),nt=Math.max(nt,_t)}return{x:He,y:gt,w:Ve-He,h:nt-gt}},te.step=()=>(W*Qe*9/16+.35)/et.vh*rn,m.tStill=1.6}let me=wf("#d7262e"),Ge=c2(),se=window.SR.amt||25;window.SRtier=m=>{se=m};let Y=0;{let m=k("donar",{hor:y("#ededeb"),top:y("#dcdedf"),glow:y("#fff"),gk:.9,fog:[30,90],key:2.7,fillI:.7,rimI:1,env:1.05,sh:8,ex:0});m.load=()=>{Y||(Y=1,f("casco.bin").then(ce=>{me.userData.set(ce),window.SRdirty()}).catch(()=>{Y=0}))},G(m.g,{color:"#e9e9e6",vr:.45,ca:"#c9cacb",paint:"a+=li(p.y+6.,.05);"}),m.g.add(me,Ge);let W=new cr(new Zt().setFromPoints([[-.55,-2,0],[-.55,8.6,0],...[0,1,2,3].flatMap(ce=>{let J=-1.245+.83*ce+(ce-1.5)*.26;return[[J,-1.02,-1.2],[J,-1.02,1.6]]})].map(ce=>new O(...ce))),new Ws({color:"#9a9ca2",dashSize:.13,gapSize:.1,transparent:!0,opacity:0}));W.computeLineDistances(),W.position.y=2,m.g.add(W);let $={10:0,25:0,40:0,60:0},ee=0;m.sim=ce=>{let J=Bt.pagar.sp>.02?1-ft(.02,.5,Bt.pagar.sp):Bt.donar.sp>.02||Bt.pagar.sp>0?1:0;m.ex=Ye(m.ex,J,1-Math.exp(-ce*2.6));let xe=ft(.5,.95,m.ex);for(let Re in $)$[Re]=Ye($[Re],(+Re===se?1:0)*xe,1-Math.exp(-ce*7));m.R={x:0,z:0,h:0,yaw:0,pitch:0,roll:0,flex:0,d:0,g:0},m.L=null,ee+=ce*(1.2+5*$[40]+3*$[10])},m.apply=ce=>{let J=m.ex,xe=x.P,Re=Cn,he=(Pe,Ie)=>{let _e=bt((J-Pe)/(Ie-Pe));return _e>=1?1:1-Math.pow(1-_e,3)*Math.cos(_e*2.2)};x.aoK.value=1-.45*J,xe.liner.position.y=2.15*he(.28,.9),xe.tongue.position.set(.75*he(.3,.95),1.95*he(.3,.95),0),xe.cuff.position.y=.95*he(.18,.8),xe.strap.position.set(1.15*he(.1,.7),.95*he(.12,.75),0),xe.buckle.position.set(he(.05,.65),.7*he(.05,.65),he(.05,.65)),xe.laces.position.set(.35*he(.08,.6),.55*he(.08,.6),0),xe.frame.position.y=-.62*he(0,.6),xe.wheels.forEach((Pe,Ie)=>{let _e=.04*Ie,ge=he(.3+_e,.86+_e);Pe.g.position.set(-1.245+.83*Ie+(Ie-1.5)*.26*he(.1+_e,.7+_e),.4-1.42*he(_e,.6+_e),0),Pe.b1.position.z=.055+(.42+.28*$[10])*ge,Pe.b2.position.z=-.055-.42*ge,Pe.a.position.z=.92*ge,Pe.n.position.z=-.62*ge,Pe.spin.rotation.z=-ee*J,Pe.b1.scale.setScalar(1+.5*$[10])}),x.root.position.y+=2*he(0,.7),W.material.opacity=.75*ft(.6,1,J);let qe=El(ce.az),ke=Math.cos(qe),ve=-Math.sin(qe),Fe=Re?1.85:2.55,Ae=(Pe,Ie,_e,ge,je)=>{let be=ft(.35,1,J);Pe.visible=be>.01,Pe.visible&&(Pe.position.set(ke*Ie,_e,ve*Ie),Pe.scale.setScalar(je*be*(1+.2*ge)))};Ae(me,-Fe*.95,6.9,$[60],Re?.72:.86),me.rotation.y=qe-.75+$[60]*.5+Math.sin(m.t*.8)*.15,Ae(Ge,Fe,.95,$[25],Re?1.1:1.25),Ge.rotation.set(0,m.t*.25,-.12),x.M.bear.userData.hot.value=$[10]*1.3,x.M.tire.userData.hot.value=$[40]*.5,me.userData.M[0].userData.hot.value=$[60]*.35,m.lab=1},m.undo=()=>{let ce=x.P;x.aoK.value=1;for(let J of["liner","tongue","cuff","strap","buckle","laces","frame"])ce[J].position.set(0,0,0);ce.wheels.forEach((J,xe)=>{J.g.position.set(-1.245+.83*xe,.4,0),J.b1.position.z=.055,J.b2.position.z=-.055,J.a.position.z=J.n.position.z=0,J.b1.scale.setScalar(1)}),x.M.bear.userData.hot.value=x.M.tire.userData.hot.value=0},m.tStill=3,m.cam=()=>{let ce=ft(0,.9,m.ex);return{az:22+(Bt.donar.sp+Bt.pagar.sp*.8)*16,el:Ye(7,10,ce),tx:0,ty:Ye(1.95,4.15,ce),tz:0,fw:Ye(5.2,Cn?6.3:7.7,ce),fh:Ye(5.2,8.7,ce),sx:-1,ny:0,nz:1,away:0}}}{let m=k("equipo",{hor:y("#b0161f"),top:y("#7d0d14"),glow:y("#f2453d"),gk:.5,fog:[24,78],key:3,rimC:y("#ffb3a0"),rimI:1.4,crew:1,sh:12,lz:[6,12,8]});G(m.g,{color:"#b5141d",vr:1.2,ca:"#f3e2dc",paint:"a+=li(p.y-3.1,.14);a+=li(p.y+9.,.14);"});let W=R("#c21620",{roughness:.5}),$=ha(fa,"SOBRE",5.2,1,W);$.position.set(1,0,-17),m.g.add($);let ee=[[0,0],[3.3,-2.5],[6.6,-5],[.5,-5.6],[3.9,-8.2]];m.sim=()=>{let ce=m.t;m.P=[],ee.forEach(([J,xe],Re)=>{let he=bt((ce-Re*.14)/1.25),qe=-Math.pow(1-he,2.2)*24,ke=ft(1.6,2.4,ce);for(let ve of[1,-1]){let Fe=ce*1.7-Re*.55,Ae=Math.sin(Fe)*.2*ve*ke,Pe=((ce*.9-Re*.16)%4+4)%4,Ie=ve>0&&ce>2.4&&Pe<.5?Math.sin(Pe/.5*Ft):0;m.P.push({x:J-ve*.85,z:xe+qe+Ae,h:0,yaw:-Ft/2-ve*.07,pitch:Ie*.24,roll:0,flex:.1+.04*Math.sin(Fe+1)+.24*Math.sin(bt((ce-Re*.14-.6)/1)*Ft),g:0,d:qe+Ae})}}),m.R=m.P[0],m.L=m.P[1]},m.tStill=3,m.cam=ce=>({az:Ye(20,-4,ce),el:Ye(8,12,ce),tx:Ye(.5,1.5,ce),ty:1.9,tz:-1.5,fw:Ye(7,8.8,ce),fh:Ye(5.8,6.6,ce),sx:1,ny:.02,nz:1})}let K=null;{let m=k("marca",{hor:y("#070c05"),top:y("#030403"),glow:y("#3f9a14"),gk:.2,fog:[7,30],key:2.7,keyC:y("#f4ffe9"),rimC:y("#8dff4a"),rimI:3.4,fillI:.12,env:1,lz:[3,5,5],sh:3.2,near:.2,dref:5});G(m.g,{color:"#040504",rough:1,vr:.6,env:.05,bump:.006,k:.2,alpha:.86},80);let W=new jn({color:"#a6ff1f",toneMapped:!1,fog:!1});for(let[ke,ve]of[[1.5,2.3],[.2,3.75]]){let Fe=new Je(new Kt(ke,24),W);Fe.position.set(ve,3,-9.5),Fe.rotation.z=-.46,m.g.add(Fe)}m.mir=new Dt,m.mir.scale.y=-1,m.holder=new Dt,m.g.add(m.holder,m.mir);let $=Rf(13),ee=new Pt,ce=new bn,J=new on;[[-.46,0,.1,.3],[-.36,0,.42,.25],[-.66,0,-.22,.31],[-.52,.27,-.04,.24],[.44,0,.2,.29],[.62,0,-.12,.32],[.4,0,.5,.22],[.56,.27,.06,.25],[.78,0,.26,.22],[-.84,0,.14,.23],[.06,0,.6,.2],[-.2,0,.66,.17],[.26,0,.72,.16]].forEach(([ke,ve,Fe,Ae],Pe)=>{J.set(0,Pe*1.3,0),ee.compose(new O(ke,ve+Ae*.5,Fe),ce.setFromEuler(J),new O(Ae,Ae,Ae)),$.setMatrixAt(Pe,ee)}),m.g.add($),m.dr=ui(140,{type:"drop",color:"#bdf5a0",alpha:.9,k:.5,g:9}),m.g.add(m.dr.m);let xe=0,Re=3.4,he=0,qe=0;m.enter=()=>{xe=0,m.dr.clear()},m.sim=ke=>{let ve=m.t,Fe=.62;if(Re=ve<Fe?3.4*(1-(ve/Fe)**2):ve<1.12?.3*Math.sin((ve-Fe)/.5*Ft):ve<1.36?.07*Math.sin((ve-1.12)/.24*Ft):0,he=(ve<1.36?(1-ft(0,1.36,ve))*-9.4:0)+Math.sin(Math.max(0,ve-1.6)*.6)*.17*ft(1.6,3.2,ve),qe=ve>Fe?Math.exp(-(ve-Fe)*3.2)*Math.sin((ve-Fe)*17)*.16:-.25,ve>=Fe&&!xe&&(xe=1,!m.still))for(let _e=0;_e<120;_e++){let ge=B(0,Ft*2),je=B(.6,3);m.dr.emit(Math.cos(ge)*.28,.03,Math.sin(ge)*.28,Math.cos(ge)*je,B(.6,3.6),Math.sin(ge)*je,B(.4,.95),B(.008,.034))}m.dr.t=ve,m.shake=ve>Fe?.02*Math.exp(-(ve-Fe)*9):0;let Ae=-11*Math.pow(1-bt((ve-.5)/1.5),2.2),Pe=Math.sin(ve*1.5)*.1*ft(2.2,3,ve),Ie=_e=>({x:Ae+(Cn?-.35:.55)+(_e>0?.6:-.6)+Pe*_e,z:-5.8+(_e>0?.85:-.95),h:0,yaw:-.22,pitch:0,roll:0,flex:.12+.2*Math.sin(bt((ve-1.3)/.9)*Ft),d:Ae+Pe*_e,g:0});m.R=Ie(1),m.L=Ie(-1)},m.apply=()=>{if(K)for(let ke of[K,m.m2])ke.position.set(0,Re,0),ke.rotation.set(0,he,qe*.6)},m.tStill=3,m.cam=ke=>({az:Ye(-12,14,ke),el:Ye(5,9,ke),tx:.02,ty:.7,tz:0,fw:Ye(2.1,1.75,ke),fh:Ye(1.95,1.72,ke),sx:1,ny:0,nz:1.02})}let ye=new O,tt=0,$e=0,xt=0,Et=0,I=0,fe=0,oe=null,ie=zt("tag"),ae={10:"Rodamientos nuevos",25:"Comida y agua de un viaje",40:"Un juego de ruedas",60:"Casco y protecciones"};function Oe(m,W,$=0){let ee=Cn,ce=W.fov||26,J=2*Math.tan(El(ce/2)),xe=ee?.94:W.wide?.9:.5,Re=ee?.5:.84,he=Math.max(W.fh/(J*Re),W.fw/(J*t.aspect*xe))/(ee&&W.nz||1)*($>0?1-.3*$:1-.42*$),qe=ee?0:(W.sx||0)*.235,ke=(ee?-.215+(W.ny||0):(W.sy||0)*.6+.02)-(W.away||0)*1.05;t.fov=ce,t.near=m.near||.5,t.setViewOffset(nn,rn,-qe*nn,-ke*rn,nn,rn);let ve=El(W.az)+xt*.16+(m.k==="hero"?I:0)+$*.42*(m.k==="marca"?.5:1),Fe=El(W.el)+Et*.07+($<0?-$*.1:-$*.03),Ae=Zn?0:m.shake||0;return ye.set(W.tx,W.ty,W.tz),t.position.set(ye.x+he*Math.sin(ve)*Math.cos(Fe),Math.max(.25,ye.y+he*Math.sin(Fe)),ye.z+he*Math.cos(ve)*Math.cos(Fe)),Ae&&(ye.x+=B(Ae),ye.y+=B(Ae)),t.lookAt(ye),t.updateMatrixWorld(),m.fx=Math.max(0,he-(m.dref||14)),ve}let Se=()=>{for(let m in N)N[m].g.visible=!1;re.g.visible=!1,L.flat().forEach(m=>m.root.visible=!1)};function Be(m,W,$=0,ee=null){let ce=m.cam(W.sp,m.t),J=Oe(m,ce,$);if(Se(),m.g.visible=!0,m.world){re.g.visible=!0;let ve=re.look(m.k==="final"?1.12:m.pp||0);m.hor=ve.hor,m.top=ve.top,m.glow=ve.glow,m.gk=ve.gk,m.keyC=m.rimC=ve.sun,m.key=ve.ki,m.lz=ve.dir}let xe=D.userData.u;xe.h.value.copy(m.hor),xe.t.value.copy(m.top),xe.g.value.copy(m.glow),xe.k.value=m.gk,xe.sun.value=xe.cl.value=m.world?1:0,D.position.copy(t.position),m.world?xe.d.value.set(...m.lz):xe.d.value.set(Math.sin(J+Ft),.1,Math.cos(J+Ft)),e.fog.color.copy(m.hor),e.fog.near=m.fog[0]+m.fx,e.fog.far=m.fog[1]+m.fx,e.environmentIntensity=m.env;let Re=ce.tx,he=ce.tz,qe=Math.hypot(...m.lz),ke=n.shadow.camera;if(n.intensity=m.key,n.color.copy(m.keyC),n.target.position.set(Re,0,he),n.position.set(Re+m.lz[0]/qe*30,Math.max(m.lz[1]/qe*30,7),he+m.lz[2]/qe*30),ke.right!==m.sh&&(Object.assign(ke,{left:-m.sh,right:m.sh,top:m.sh,bottom:-m.sh,near:4,far:70}),ke.updateProjectionMatrix()),s.intensity=m.rimI,s.color.copy(m.rimC),s.target.position.set(Re,1.5,he),s.position.set(Re+9*Math.sin(J+2.75),5.5,he+9*Math.cos(J+2.75)),a.intensity=m.fillI,a.color.copy(m.top).lerp(T.set("#fff"),.5),a.groundColor.copy(m.hor),m.crew?m.P.forEach((ve,Fe)=>{let Ae=Fe<2?M[Fe]:L[(Fe>>1)-1][Fe&1];Ae.root.visible=!0,Ml(Ae,ve)}):[[x,m.R],[A,m.L]].forEach(([ve,Fe])=>{ve.root.visible=!!Fe,Fe&&(Ml(ve,Fe,m.base||0),Fe.air&&(ve.root.position.y=Fe.h-oh(Fe)*(Fe.air-1)))}),m.apply&&m.apply(ce),sn.setRenderTarget(ee),sn.clear(),sn.render(e,t),sn.setRenderTarget(null),m.lab){m.lab=0;let ve=m.ex>.8&&!$&&Bt.pagar.el.getBoundingClientRect().top>cn*(Cn?.97:.35);if(ie.classList.toggle("on",ve),ve){let Fe=x.P.wheels[3];se===10?Fe.b1.getWorldPosition(ye):se===40?Fe.t.getWorldPosition(ye):se===60?me.getWorldPosition(ye):se===25?(Ge.getWorldPosition(ye),ye.y+=2.35):ye.set(0,3,0),ye.project(t);let Ae=(ye.x*.5+.5)*nn,Pe=(-ye.y*.5+.5)*rn;ie.style.transform=`translate(${Ae.toFixed(1)}px,${Pe.toFixed(1)}px)`,ie.classList.toggle("up",se===25||Cn&&se!==60),ie.classList.toggle("fl",Ae>nn*(Cn?.5:.26));let Ie=ae[se]?`$${se} \xB7 ${ae[se]}`:`$${se}`;ie.dataset.t!==Ie&&(ie.dataset.t=Ie,ie.lastElementChild.textContent=Ie)}}m.undo&&m.undo()}let pt=m=>m==="pagar"?"donar":m,dt=Uf(sn,i?0:4),E={"hero>salida":[1,"#ffd27a","#ffb52b"],"salida>caida":[2,"#ffc77a","#8e8f94"],"caida>salto":[3,"#ffd9a0","#ff9a5a"],"salto>familia":[4,"#0c7c8c","#ffffff"],"familia>ruta":[5,"#ffb81c","#ffffff"],"ruta>videos":[6,"#ffb81c","#d7262e"],"videos>donar":[7,"#ffffff","#fff1d0"],"pagar>equipo":[8,"#b9121c","#b5141d"],"equipo>marca":[9,"#8dff4a","#b4ff1f"],"marca>final":[10,"#b4ff1f","#ffb13a"]},b=scrollY,q=0,Q=null,pe=new Set,j=.2,lt=.14;function Ne(m){for(let W=0;W<Vn.length;W++){let $=Vn[W],ee=Vn[W+1];if(!ee)return{a:$};let ce=$.top+$.hold;if(pt($.k)===pt(ee.k)){if(m<ee.top)return{a:m<ce?$:ee};continue}let J=ee.top-$.top-$.hh>cn*.4?ee.top-cn*1.02:Math.max($.top+1,ce-j*cn),xe=ee.top+lt*cn;if(m<J)return{a:$};if(m<xe)return{a:$,b:ee,t:(m-J)/(xe-J)}}}let at=(m,W)=>{(!m.tx||Cn&&m.k==="pagar")&&(W=1),W=Math.round(W*100)/100,m.o!==W&&(m.o=W,m.tx.style.opacity=W,m.tx.style.visibility=W<.01?"hidden":"")};function st(m,W=!0){q+=m,xt=Ye(xt,tt,1-Math.exp(-m*4)),Et=Ye(Et,$e,1-Math.exp(-m*4));for(let ge of Vn)ge.sp=bt((b-ge.top)/ge.hold);let $=Ne(b),ee=$.a,ce=$.b||null,J=$.t||0,xe=ce?E[ee.k+">"+ce.k]:null,Re=N[pt(ee.k)],he=ce?N[pt(ce.k)]:null,qe=ee;if(Q){Q.t+=m/.95;let ge=J>.5?ce:ee,je=N[pt(ge.k)];Q.t>=1||je===Q.s?Q=null:(ce=ge,he=je,Re=Q.s,qe=Q.sec,J=Q.t,xe=[1,"#fff3dc","#ffffff"])}for(let ge of Vn){let je=1;Q?je=ge===ce?bt((J-.5)/.4):0:ce&&(je=ge===ee?1-bt(J/.26):ge===ce?bt((J-.64)/.28):1),ge.k==="donar"&&(je=Math.min(je,1-bt((scrollY-ge.top-ge.hold)/cn/.1))),at(ge,je)}for(let ge of Vn)if(ge.top-b<cn*2.6&&b-ge.top-ge.hh<cn*1.5){let je=N[pt(ge.k)];je.load&&je.load()}let ke=new Set([Re,he].filter(Boolean));for(let ge of pe)ke.has(ge)||(ge.run=!1);pe=ke;for(let[ge,je,be]of[[Re,qe,!0],[he,ce,J>.2]])if(ge)if(!ge.run&&ge.run!==0&&(ge.run=0,ge.t=0,(ge.tr||[]).forEach(ot=>ot.clear()),ge.enter&&ge.enter()),Zn)if(ge.done)ge.sim(1e-5,je);else{ge.done=ge.still=1;for(let ot=0;ot<ge.tStill*60;ot++)ge.t+=1/60,ge.sim(1/60,je)}else(be||ge.run>0)&&(ge.k!=="marca"||K)?(ge.run=1,ge.t+=m,ge.loop&&ge.t>ge.loop&&(ge.t=1e-4),ge.sim(m,je)):ge.sim(1e-5,je);if(ke.has(N.donar)||ie.classList.remove("on"),!W)return;if(!he){Be(Re,qe);return}let ve=sn.domElement.width,Fe=sn.domElement.height,Ae=i?.8:1;dt.size(Math.round(ve*Ae),Math.round(Fe*Ae));let Pe=Zn?0:1;J<.995&&Be(Re,qe,Pe*J*J,dt.a),J>.005&&Be(he,ce,-Pe*(1-J)*(1-J),dt.b),ie.classList.remove("on");let Ie=dt.u;Ie.t.value=bt(J,1e-4,.9999),Ie.ty.value=Zn?0:xe[0],Ie.as.value=nn/rn,Ie.T.value=q%600,Ie.ca.value.set(xe[1]),Ie.cb.value.set(xe[2]);let _e=xe[0];Ie.c.value.set(..._e===3?Cn?[.5,.8]:[.27,.72]:_e===6||_e===7?N.videos.c||[.6,.5]:[.5,.5]),Ie.ca.value.convertLinearToSRGB(),Ie.cb.value.convertLinearToSRGB(),dt.draw()}let we=null,Xe=()=>we=we||(async()=>{let m=await Lf(i?0:1),W=N.marca;W.holder.add(m),W.m2=m.clone(),W.mir.add(W.m2),K=m,W.t=0,W.enter()})();N.marca.load=Xe,Zn||addEventListener("pointermove",m=>{m.pointerType==="mouse"&&(tt=m.clientX/innerWidth-.5,$e=m.clientY/innerHeight-.5)},{passive:!0});let ut=zt("grab");ut.addEventListener("pointerdown",m=>{oe=m.clientX,fe=0,ut.setPointerCapture(m.pointerId),ut.classList.add("on")}),ut.addEventListener("pointermove",m=>{if(oe===null)return;let W=-(m.clientX-oe)/Math.min(innerWidth,900)*5;oe=m.clientX,I+=W,fe=W*60});let ct=()=>{oe=null,ut.classList.remove("on")};ut.addEventListener("pointerup",ct),ut.addEventListener("pointercancel",ct),ut.addEventListener("keydown",m=>{(m.key==="ArrowLeft"||m.key==="ArrowRight")&&(fe=m.key==="ArrowLeft"?4:-4,m.preventDefault())});{let m=Bt.videos.el,W=new Qs,$=N.videos,ee=(be,ot)=>{Oe($,$.cam()),Ue.updateMatrixWorld(!0),W.setFromCamera(new Me(be/nn*2-1,-(ot/rn)*2+1),t);let mt=W.intersectObjects(ue.filter(w=>w.visible)).sort((w,U)=>U.object.renderOrder-w.object.renderOrder)[0];return mt&&(Cn||be>Bt.videos.tb.l)?mt.object.userData.i:-1},ce=be=>be.target.closest("a,button,dialog"),J=null,xe=0;m.addEventListener("pointerdown",be=>{xe=0,!(ce(be)||be.button)&&(Ui=-1,J={x:be.clientX,y:be.clientY,r:Ll(scrollY),id:be.pointerId,on:0,lx:be.clientX,lt:be.timeStamp,v:0})}),m.addEventListener("pointermove",be=>{if(!J){if(be.pointerType==="mouse"){let w=ce(be)?-1:ee(be.clientX,be.clientY);w!==te.hv&&(te.hv=w,m.style.cursor=w>=0?"pointer":"")}return}let ot=be.clientX-J.x;if(!J.on){if(Math.abs(ot)<7||Math.abs(ot)<Math.abs(be.clientY-J.y))return;J.on=1,te.drg=1,te.hv=-1,m.classList.add("drag");try{m.setPointerCapture(J.id)}catch{}}let mt=Math.max(1,be.timeStamp-J.lt);J.v=Ye(J.v,(be.clientX-J.lx)/mt,.5),J.lx=be.clientX,J.lt=be.timeStamp,scrollTo({top:kf(J.r-ot/te.step()),behavior:"instant"})});let Re=be=>{if(J){if(J.on){xe=1,te.drg=0,m.classList.remove("drag");let ot=J.r-(J.lx-J.x)/te.step(),mt=Math.round(ot),w=Math.abs(J.v)>.35&&be.timeStamp-J.lt<90?Math.round(ot-J.v*260/te.step()):mt;hs(w===Math.round(J.r)&&Math.abs(J.v)>.35?w-Math.sign(J.v):w)}J=null}};m.addEventListener("pointerup",Re),m.addEventListener("pointercancel",Re),m.addEventListener("pointerleave",()=>{te.hv=-1}),m.addEventListener("click",be=>{if(xe||ce(be)){xe=0;return}let ot=ee(be.clientX,be.clientY);ot<0||(ot===us?Ie(ot):hs(ot))}),addEventListener("keydown",be=>{if((be.key==="ArrowLeft"||be.key==="ArrowRight")&&!zt("vd").open){let ot=be.key==="ArrowRight"?1:-1;if(he.open)ge(ot);else if(Bt.videos.a&&Math.abs(scrollY-bt(scrollY,Bt.videos.top,Bt.videos.top+Bt.videos.hold))<9)hs(us+ot);else return;be.preventDefault()}});let he=zt("vw"),qe=zt("vwf"),ke=zt("vwi"),ve=0,Fe=null,Ae=be=>{ve=be;let ot=Ki[be];ke.style.backgroundImage=`url(${ri(`img/v-${ot.foto}.webp`)})`,ke.onerror=()=>{ke.onerror=null,ke.src=`img/${ot.foto}.jpg`},ke.src=ri(`img/h-${ot.foto}.webp`),ke.alt=ot.titulo,zt("vwn").textContent=ot.vistas,zt("vwt").textContent=ot.titulo;let mt="https://www.facebook.com/reel/"+encodeURIComponent(ot.id);zt("vwa").href=zt("vwp").href=mt,zt("vwl").disabled=be===0,zt("vwr").disabled=be===ji-1;let w=ue[be].userData.c;he.style.setProperty("--c","#"+w.getHexString()),te.open=be},Pe=(be,ot)=>{let mt=te.rect(be),w=qe.getBoundingClientRect(),U=[{transform:`translate(${mt.x+mt.w/2-w.x-w.width/2}px,${mt.y+mt.h/2-w.y-w.height/2}px) scale(${mt.w/w.width},${mt.h/w.height})`},{transform:"none"}];return ot&&U.reverse(),qe.animate(U,{duration:Zn?1:ot?300:520,easing:ot?"cubic-bezier(.5,0,.3,1)":"cubic-bezier(.16,1,.25,1)",fill:"both"})},Ie=be=>{he.open||(Ae(be),he.showModal(),Pe(be).onfinish=ot=>ot.target.cancel(),requestAnimationFrame(()=>he.classList.add("on")))},_e=()=>{Fe||!he.open||(he.classList.remove("on"),Fe=Pe(ve,1),Fe.onfinish=()=>{he.close(),Fe.cancel(),Fe=null,te.open=-1,window.SRdirty()})},ge=be=>{let ot=bt(ve+be,0,ji-1);ot!==ve&&(Ae(ot),hs(ot,"instant"),qe.animate([{transform:`translateX(${be*70}px) scale(.94)`,opacity:.2},{transform:"none",opacity:1}],{duration:Zn?1:380,easing:"cubic-bezier(.16,1,.25,1)"}))};zt("vwl").onclick=()=>ge(-1),zt("vwr").onclick=()=>ge(1),zt("vwx").onclick=_e,he.addEventListener("cancel",be=>{be.preventDefault(),_e()}),he.addEventListener("click",be=>{(be.target===he||be.target.id==="vwb")&&_e()}),he.addEventListener("wheel",be=>be.preventDefault(),{passive:!1});let je=null;qe.addEventListener("pointerdown",be=>{je=be.clientX}),qe.addEventListener("pointerup",be=>{je!==null&&Math.abs(be.clientX-je)>40&&(ge(be.clientX<je?1:-1),qe.dataset.s=1,setTimeout(()=>delete qe.dataset.s,60)),je=null}),zt("vwp").addEventListener("click",be=>{qe.dataset.s&&be.preventDefault()}),qe.addEventListener("dragstart",be=>be.preventDefault()),window.SRvw=Ie}removeEventListener("scroll",Hf),fi(),st(1/60),u.style.transform="scaleX(1)",dh.classList.add("on3d"),ma=null;for(let m in N)N[m].run=!1;let We=performance.now(),vt=0,z=0,Ee=!1,ze=0,it=-1,Te=-1;window.SRdirty=()=>{ze=0};let le=m=>{if(requestAnimationFrame(le),Ee)return;let W=m-We;if(We=m,scrollY!==it||te.hv!==Te)ze=0,it=scrollY,Te=te.hv;else if(Zn&&ze++>20)return;let $=Math.min(.05,Math.max(.001,W/1e3));oe===null&&(I+=fe*$,fe*=Math.exp(-$*2.2),Math.abs(fe)<.6&&(I=Ye(I,Math.round(I/(2*Ft))*2*Ft,1-Math.exp(-$*1.5))));let ee=scrollY-b;if(Zn)b=scrollY;else if(Math.abs(ee)>cn*2.2&&!Q){let ce=Ne(b),J=(ce.t||0)>.5?ce.b:ce.a;Q={s:N[pt(J.k)],sec:{k:J.k,sp:J.sp},t:0},b=scrollY}else b=Math.abs(ee)<.3?scrollY:b+ee*(1-Math.exp(-$*7));if(fi(),pa.top<=0&&pa.bottom>=innerHeight&&!Q){b=scrollY;return}st($),W<200&&(vt=Ye(vt||W,W,.06),++z>80&&vt>26&&o>.75&&(o=Math.max(.75,o*.8),o<1.05&&n.shadow.mapSize.x>1024&&(n.shadow.mapSize.set(1024,1024),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),c(),z=0,vt=0))};requestAnimationFrame(le),window.SRshot=(m,W)=>{Ee=!0,scrollTo(0,m),da(),fi();for(let ee in N)N[ee].run=!1;Q=null,b=scrollY,N.donar.ex=0;let $=Math.max(1,Math.round(W*60));for(let ee=0;ee<$;ee++)fi(),st(1/60,!1);return fi(),st(1e-5,!0),[scrollY,Math.round(sn.info.render.triangles)]},window.SRst=()=>Vn.map(m=>[m.k,m.top,m.hold]),window.SRcan=()=>Xe().then(()=>1),window.SRload=()=>{for(let m in N)N[m].load&&N[m].load()},window.SRready=1,(async()=>{try{await dt.compile()}catch{}for(let m of["salida","caida","salto","familia","ruta","videos","donar","equipo","marca"]){if(await new Promise($=>setTimeout($,350)),Ee)return;m==="marca"&&await Xe(),Se();let W=N[m];W.g.visible=!0,W.world&&(re.g.visible=!0),W.crew&&L.flat().forEach($=>$.root.visible=!0);try{await sn.compileAsync(e,t)}catch{}}if(!i&&!Al)try{let m=await f("patin-fino.bin");for(let W of M)for(let $ in m)W.P[$].geometry=m[$].hi;window.SRfino=1,window.SRdirty()}catch{}})(),window.SR.listo&&window.SR.listo()}function l2(i){let e=new Dt,t=i("#ff5a12",{roughness:.45}),n=i("#f7f6f2",{roughness:.4}),r=new Je(new en(.09,.4,1.5,28),t);r.position.y=.83;let s=new Je(new en(.195,.268,.34,28),n);s.position.y=.95;let a=new Je(new hn(1.05,.1,1.05),t);a.position.y=.05;for(let o of[r,s,a])o.castShadow=o.receiveShadow=!0,e.add(o);return e}function c2(){let i=(u,f)=>new Me(u,f),e=u=>(u.setAttribute("ao",new Nt(new Uint8Array(u.attributes.position.count*4).fill(255),4,!0)),u),t=new Dt,n=ln({color:"#8fd3ff",roughness:.08,clearcoat:1,transparent:!0,opacity:.62,side:tn}),r=ln({color:"#3fa9ee",roughness:.15,transparent:!0,opacity:.8}),s=ln({color:"#1668c7",roughness:.4}),a=ln({color:"#ffffff",roughness:.5}),o=[[0,0],[.3,0],[.345,.04],[.35,.1]];for(let u=0;u<5;u++){let f=.16+u*.11;o.push([.35,f],[.325,f+.045],[.35,f+.09])}o.push([.35,1.15],[.34,1.22],[.26,1.42],[.15,1.56],[.135,1.6],[.135,1.72]),t.add(new Je(e(new Fn(o.map(u=>i(...u)),40)),n));let c=new Je(e(new en(.3,.3,1.1,32)),r);c.position.y=.6,c.renderOrder=-1;let l=new Je(e(new en(.165,.165,.17,28)),s);l.position.y=1.76;let h=new Je(e(new en(.356,.356,.38,40,1,!0)),a);return h.position.y=.92,t.add(c,l,h),t.visible=!1,t}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
