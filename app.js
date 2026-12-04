(()=>{var Mn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},En={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nh=0,oc=1,ah=2;var bi=1,ih=2,Ca=3,Tn=0,qe=1,rs=2,tn=0,Ra=1,en=2,lc=3,cc=4,rh=5;var Yn=100,oh=101,lh=102,ch=103,ph=104,hh=200,uh=201,dh=202,mh=203,pc=204,hc=205,fh=206,gh=207,xh=208,yh=209,_h=210,vh=211,bh=212,wh=213,Sh=214,Mr=0,Er=1,Tr=2,xa=3,Ar=4,Cr=5,Rr=6,Pr=7,uc=0,Mh=1,Eh=2,ks=0,wi=1,Si=2,Mi=3,$n=4,Ei=5,Ti=6,Ai=7;var dc=300,Jn=301,Pa=302,io=303,ro=304,Ir=1e3,_s=1001,Lr=1002,Be=1003,Th=1004;var Ci=1005;var is=1006,oo=1007;var sn=1008;var os=1009,mc=1010,fc=1011,Ia=1012,lo=1013,Ps=1014,Is=1015,Ye=1016,co=1017,po=1018,Zn=1020,gc=35902,xc=35899,yc=1021,_c=1022,Ls=1023,Ks=1026,nn=1027,vc=1028,ho=1029,An=1030,uo=1031;var mo=1033,Ri=33776,Pi=33777,Ii=33778,Li=33779,fo=35840,go=35841,xo=35842,yo=35843,_o=36196,vo=37492,bo=37496,wo=37488,So=37489,Ni=37490,Mo=37491,Eo=37808,To=37809,Ao=37810,Co=37811,Ro=37812,Po=37813,Io=37814,Lo=37815,No=37816,Do=37817,Uo=37818,Fo=37819,Oo=37820,ko=37821,Bo=36492,zo=36494,Ho=36495,Go=36283,Vo=36284,Di=36285,Wo=36286;var ja=2300,Nr=2301,wr=2302,Ql=2303,tc=2400,ec=2401,sc=2402;var Ah=3200;var Xo=0,Ch=1,Ns="",ke="srgb",Qa="srgb-linear",ti="linear",ee="srgb";var Sr=7680;var Rh=519,Ph=512,Ih=513,Lh=514,bc=515,Nh=516,Dh=517,wc=518,Sc=519,Uh=35044;var Mc="300 es",vs=2e3,ya=2001;function pd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function hd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ei(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fh(){let n=ei("canvas");return n.style.display="block",n}var Tp={},_a=null;function Ec(...n){let t="THREE."+n.shift();_a?_a("log",t,...n):console.log(t,...n)}function Oh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Nt(...n){n=Oh(n);let t="THREE."+n.shift();if(_a)_a("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=Oh(n);let t="THREE."+n.shift();if(_a)_a("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ja(...n){let t=n.join(" ");t in Tp||(Tp[t]=!0,Nt(...n))}function kh(n,t,e){return new Promise(function(s,a){function i(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:s()}}setTimeout(i,e)})}var Bh={[Mr]:Mr,[Tr]:Rr,[Ar]:Ar,[xa]:Cr,[Er]:Er,[Rr]:Tr,[Pr]:Pr,[Cr]:xa},Rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let a=s[t];if(a!==void 0){let i=a.indexOf(e);i!==-1&&a.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let a=s.slice(0);for(let i=0,r=a.length;i<r;i++)a[i].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ap=1234567,Za=Math.PI/180,va=180/Math.PI;function La(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]).toLowerCase()}function Jt(n,t,e){return Math.max(t,Math.min(e,n))}function Tc(n,t){return(n%t+t)%t}function ud(n,t,e,s,a){return s+(n-t)*(a-s)/(e-t)}function dd(n,t,e){return n!==t?(e-n)/(t-n):0}function Ka(n,t,e){return(1-e)*n+e*t}function md(n,t,e,s){return Ka(n,t,1-Math.exp(-e*s))}function fd(n,t=1){return t-Math.abs(Tc(n,t*2)-t)}function gd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function yd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function _d(n,t){return n+Math.random()*(t-n)}function vd(n){return n*(.5-Math.random())}function bd(n){n!==void 0&&(Ap=n);let t=Ap+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wd(n){return n*Za}function Sd(n){return n*va}function Md(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ed(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ac(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Td(n,t,e,s,a){let i=Math.cos,r=Math.sin,o=i(e/2),l=r(e/2),c=i((t+s)/2),p=r((t+s)/2),u=i((t-s)/2),h=r((t-s)/2),m=i((s-t)/2),x=r((s-t)/2);switch(a){case"XYX":n.set(o*p,l*u,l*h,o*c);break;case"YZY":n.set(l*h,o*p,l*u,o*c);break;case"ZXZ":n.set(l*u,l*h,o*p,o*c);break;case"XZX":n.set(o*p,l*x,l*m,o*c);break;case"YXY":n.set(l*m,o*p,l*x,o*c);break;case"ZYZ":n.set(l*x,l*m,o*p,o*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zh(n,t){if(t.constructor===Float32Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Hh(n,t){if(t.constructor===Float32Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ls={DEG2RAD:Za,RAD2DEG:va,generateUUID:La,clamp:Jt,euclideanModulo:Tc,mapLinear:ud,inverseLerp:dd,lerp:Ka,damp:md,pingpong:fd,smoothstep:gd,smootherstep:xd,randInt:yd,randFloat:_d,randFloatSpread:vd,seededRandom:bd,degToRad:wd,radToDeg:Sd,isPowerOfTwo:Md,ceilPowerOfTwo:Ed,floorPowerOfTwo:Ac,setQuaternionFromProperEuler:Td,normalize:Hh,denormalize:zh},Nc=class Nc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,a=t.elements;return this.x=a[0]*e+a[3]*s+a[6],this.y=a[1]*e+a[4]*s+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Jt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Jt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),a=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*s-r*a+t.x,this.y=i*a+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var Tt=Nc,We=class{constructor(t=0,e=0,s=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=a}static slerpFlat(t,e,s,a,i,r,o){let l=s[a+0],c=s[a+1],p=s[a+2],u=s[a+3],h=i[r+0],m=i[r+1],x=i[r+2],v=i[r+3];if(u!==v||l!==h||c!==m||p!==x){let f=l*h+c*m+p*x+u*v;f<0&&(h=-h,m=-m,x=-x,v=-v,f=-f);let d=1-o;if(f<.9995){let b=Math.acos(f),A=Math.sin(b);d=Math.sin(d*b)/A,o=Math.sin(o*b)/A,l=l*d+h*o,c=c*d+m*o,p=p*d+x*o,u=u*d+v*o}else{l=l*d+h*o,c=c*d+m*o,p=p*d+x*o,u=u*d+v*o;let b=1/Math.sqrt(l*l+c*c+p*p+u*u);l*=b,c*=b,p*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,a,i,r){let o=s[a],l=s[a+1],c=s[a+2],p=s[a+3],u=i[r],h=i[r+1],m=i[r+2],x=i[r+3];return t[e]=o*x+p*u+l*m-c*h,t[e+1]=l*x+p*h+c*u-o*m,t[e+2]=c*x+p*m+o*h-l*u,t[e+3]=p*x-o*u-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,a){return this._x=t,this._y=e,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,a=t._y,i=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(s/2),p=o(a/2),u=o(i/2),h=l(s/2),m=l(a/2),x=l(i/2);switch(r){case"XYZ":this._x=h*p*u+c*m*x,this._y=c*m*u-h*p*x,this._z=c*p*x+h*m*u,this._w=c*p*u-h*m*x;break;case"YXZ":this._x=h*p*u+c*m*x,this._y=c*m*u-h*p*x,this._z=c*p*x-h*m*u,this._w=c*p*u+h*m*x;break;case"ZXY":this._x=h*p*u-c*m*x,this._y=c*m*u+h*p*x,this._z=c*p*x+h*m*u,this._w=c*p*u-h*m*x;break;case"ZYX":this._x=h*p*u-c*m*x,this._y=c*m*u+h*p*x,this._z=c*p*x-h*m*u,this._w=c*p*u+h*m*x;break;case"YZX":this._x=h*p*u+c*m*x,this._y=c*m*u+h*p*x,this._z=c*p*x-h*m*u,this._w=c*p*u-h*m*x;break;case"XZY":this._x=h*p*u-c*m*x,this._y=c*m*u-h*p*x,this._z=c*p*x+h*m*u,this._w=c*p*u+h*m*x;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,a=Math.sin(s);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],a=e[4],i=e[8],r=e[1],o=e[5],l=e[9],c=e[2],p=e[6],u=e[10],h=s+o+u;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(p-l)*m,this._y=(i-c)*m,this._z=(r-a)*m}else if(s>o&&s>u){let m=2*Math.sqrt(1+s-o-u);this._w=(p-l)/m,this._x=.25*m,this._y=(a+r)/m,this._z=(i+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-s-u);this._w=(i-c)/m,this._x=(a+r)/m,this._y=.25*m,this._z=(l+p)/m}else{let m=2*Math.sqrt(1+u-s-o);this._w=(r-a)/m,this._x=(i+c)/m,this._y=(l+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let a=Math.min(1,e/s);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,a=t._y,i=t._z,r=t._w,o=e._x,l=e._y,c=e._z,p=e._w;return this._x=s*p+r*o+a*c-i*l,this._y=a*p+r*l+i*o-s*c,this._z=i*p+r*c+s*l-a*o,this._w=r*p-s*o-a*l-i*c,this._onChangeCallback(),this}slerp(t,e){let s=t._x,a=t._y,i=t._z,r=t._w,o=this.dot(t);o<0&&(s=-s,a=-a,i=-i,r=-r,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),p=Math.sin(c);l=Math.sin(l*c)/p,e=Math.sin(e*c)/p,this._x=this._x*l+s*e,this._y=this._y*l+a*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+s*e,this._y=this._y*l+a*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),i=Math.sqrt(s);return this.set(a*Math.sin(t),a*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dc=class Dc{constructor(t=0,e=0,s=0){this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,a=this.z,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6]*a,this.y=i[1]*e+i[4]*s+i[7]*a,this.z=i[2]*e+i[5]*s+i[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,a=this.z,i=t.elements,r=1/(i[3]*e+i[7]*s+i[11]*a+i[15]);return this.x=(i[0]*e+i[4]*s+i[8]*a+i[12])*r,this.y=(i[1]*e+i[5]*s+i[9]*a+i[13])*r,this.z=(i[2]*e+i[6]*s+i[10]*a+i[14])*r,this}applyQuaternion(t){let e=this.x,s=this.y,a=this.z,i=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*s),p=2*(o*e-i*a),u=2*(i*s-r*e);return this.x=e+l*c+r*u-o*p,this.y=s+l*p+o*c-i*u,this.z=a+l*u+i*p-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,a=this.z,i=t.elements;return this.x=i[0]*e+i[4]*s+i[8]*a,this.y=i[1]*e+i[5]*s+i[9]*a,this.z=i[2]*e+i[6]*s+i[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Jt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,a=t.y,i=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-i*o,this.y=i*r-s*l,this.z=s*o-a*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Jt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,a=this.z-t.z;return e*e+s*s+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let a=Math.sin(e)*t;return this.x=a*Math.sin(s),this.y=Math.cos(e)*t,this.z=a*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dc.prototype.isVector3=!0;var P=Dc,Il=new P,Cp=new We,Uc=class Uc{constructor(t,e,s,a,i,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,a,i,r,o,l,c)}set(t,e,s,a,i,r,o,l,c){let p=this.elements;return p[0]=t,p[1]=a,p[2]=o,p[3]=e,p[4]=i,p[5]=l,p[6]=s,p[7]=r,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,a=e.elements,i=this.elements,r=s[0],o=s[3],l=s[6],c=s[1],p=s[4],u=s[7],h=s[2],m=s[5],x=s[8],v=a[0],f=a[3],d=a[6],b=a[1],A=a[4],S=a[7],T=a[2],E=a[5],g=a[8];return i[0]=r*v+o*b+l*T,i[3]=r*f+o*A+l*E,i[6]=r*d+o*S+l*g,i[1]=c*v+p*b+u*T,i[4]=c*f+p*A+u*E,i[7]=c*d+p*S+u*g,i[2]=h*v+m*b+x*T,i[5]=h*f+m*A+x*E,i[8]=h*d+m*S+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],a=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],p=t[8];return e*r*p-e*o*c-s*i*p+s*o*l+a*i*c-a*r*l}invert(){let t=this.elements,e=t[0],s=t[1],a=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],p=t[8],u=p*r-o*c,h=o*l-p*i,m=c*i-r*l,x=e*u+s*h+a*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(a*c-p*s)*v,t[2]=(o*s-a*r)*v,t[3]=h*v,t[4]=(p*e-a*l)*v,t[5]=(a*i-o*e)*v,t[6]=m*v,t[7]=(s*l-c*e)*v,t[8]=(r*e-s*i)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,a,i,r,o){let l=Math.cos(i),c=Math.sin(i);return this.set(s*l,s*c,-s*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return Ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return Ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let a=0;a<9;a++)if(e[a]!==s[a])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uc.prototype.isMatrix3=!0;var zt=Uc,Ll=new zt,Rp=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pp=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let n={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(a,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===ee&&(a.r=Zs(a.r),a.g=Zs(a.g),a.b=Zs(a.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[i].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ee&&(a.r=ga(a.r),a.g=ga(a.g),a.b=ga(a.b))),a},workingToColorSpace:function(a,i){return this.convert(a,this.workingColorSpace,i)},colorSpaceToWorking:function(a,i){return this.convert(a,i,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ns?ti:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,i=this.workingColorSpace){return a.fromArray(this.spaces[i].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,i,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[Qa]:{primaries:t,whitePoint:s,transfer:ti,toXYZ:Rp,fromXYZ:Pp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:s,transfer:ee,toXYZ:Rp,fromXYZ:Pp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}var $t=Ad();function Zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var na,Dr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{na===void 0&&(na=ei("canvas")),na.width=t.width,na.height=t.height;let a=na.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),s=na}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ei("canvas");e.width=t.width,e.height=t.height;let s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let a=s.getImageData(0,0,t.width,t.height),i=a.data;for(let r=0;r<i.length;r++)i[r]=Zs(i[r]/255)*255;return s.putImageData(a,0,0),e}else if(t.data){let e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Zs(e[s]/255)*255):e[s]=Zs(e[s]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,ba=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=La(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let i;if(Array.isArray(a)){i=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?i.push(Nl(a[r].image)):i.push(Nl(a[r]))}else i=Nl(a);s.url=i}return e||(t.images[this.uuid]=s),s}};function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Rd=0,Dl=new P,Xe=class n extends Rs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,s=_s,a=_s,i=is,r=sn,o=Ls,l=os,c=n.DEFAULT_ANISOTROPY,p=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=La(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=i,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let s=t[e];if(s===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}a&&s&&a.isVector2&&s.isVector2||a&&s&&a.isVector3&&s.isVector3||a&&s&&a.isMatrix3&&s.isMatrix3?a.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=dc;Xe.DEFAULT_ANISOTROPY=1;var Fc=class Fc{constructor(t=0,e=0,s=0,a=1){this.x=t,this.y=e,this.z=s,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,a){return this.x=t,this.y=e,this.z=s,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,s=this.y,a=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*a+r[12]*i,this.y=r[1]*e+r[5]*s+r[9]*a+r[13]*i,this.z=r[2]*e+r[6]*s+r[10]*a+r[14]*i,this.w=r[3]*e+r[7]*s+r[11]*a+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,a,i,l=t.elements,c=l[0],p=l[4],u=l[8],h=l[1],m=l[5],x=l[9],v=l[2],f=l[6],d=l[10];if(Math.abs(p-h)<.01&&Math.abs(u-v)<.01&&Math.abs(x-f)<.01){if(Math.abs(p+h)<.1&&Math.abs(u+v)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(m+1)/2,T=(d+1)/2,E=(p+h)/4,g=(u+v)/4,w=(x+f)/4;return A>S&&A>T?A<.01?(s=0,a=.707106781,i=.707106781):(s=Math.sqrt(A),a=E/s,i=g/s):S>T?S<.01?(s=.707106781,a=0,i=.707106781):(a=Math.sqrt(S),s=E/a,i=w/a):T<.01?(s=.707106781,a=.707106781,i=0):(i=Math.sqrt(T),s=g/i,a=w/i),this.set(s,a,i,e),this}let b=Math.sqrt((f-x)*(f-x)+(u-v)*(u-v)+(h-p)*(h-p));return Math.abs(b)<.001&&(b=1),this.x=(f-x)/b,this.y=(u-v)/b,this.z=(h-p)/b,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Jt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fc.prototype.isVector4=!0;var be=Fc,Ur=class extends Rs{constructor(t=1,e=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:is,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=s.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let a=s.count;for(let i=0;i<a;i++)this.textures[i]=new Xe({width:t,height:e,depth:s.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:is,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let a=0,i=this.textures.length;a<i;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=s,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,s=t.textures.length;e<s;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let a=Object.assign({},t.textures[e].image);this.textures[e].source=new ba(a)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends Ur{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}},si=class extends Xe{constructor(t=null,e=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:a},this.magFilter=Be,this.minFilter=Be,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fr=class extends Xe{constructor(t=null,e=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:a},this.magFilter=Be,this.minFilter=Be,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ao=class ao{constructor(t,e,s,a,i,r,o,l,c,p,u,h,m,x,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,a,i,r,o,l,c,p,u,h,m,x,v,f)}set(t,e,s,a,i,r,o,l,c,p,u,h,m,x,v,f){let d=this.elements;return d[0]=t,d[4]=e,d[8]=s,d[12]=a,d[1]=i,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=p,d[10]=u,d[14]=h,d[3]=m,d[7]=x,d[11]=v,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,s=t.elements,a=1/aa.setFromMatrixColumn(t,0).length(),i=1/aa.setFromMatrixColumn(t,1).length(),r=1/aa.setFromMatrixColumn(t,2).length();return e[0]=s[0]*a,e[1]=s[1]*a,e[2]=s[2]*a,e[3]=0,e[4]=s[4]*i,e[5]=s[5]*i,e[6]=s[6]*i,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,a=t.y,i=t.z,r=Math.cos(s),o=Math.sin(s),l=Math.cos(a),c=Math.sin(a),p=Math.cos(i),u=Math.sin(i);if(t.order==="XYZ"){let h=r*p,m=r*u,x=o*p,v=o*u;e[0]=l*p,e[4]=-l*u,e[8]=c,e[1]=m+x*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=x+m*c,e[10]=r*l}else if(t.order==="YXZ"){let h=l*p,m=l*u,x=c*p,v=c*u;e[0]=h+v*o,e[4]=x*o-m,e[8]=r*c,e[1]=r*u,e[5]=r*p,e[9]=-o,e[2]=m*o-x,e[6]=v+h*o,e[10]=r*l}else if(t.order==="ZXY"){let h=l*p,m=l*u,x=c*p,v=c*u;e[0]=h-v*o,e[4]=-r*u,e[8]=x+m*o,e[1]=m+x*o,e[5]=r*p,e[9]=v-h*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let h=r*p,m=r*u,x=o*p,v=o*u;e[0]=l*p,e[4]=x*c-m,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let h=r*l,m=r*c,x=o*l,v=o*c;e[0]=l*p,e[4]=v-h*u,e[8]=x*u+m,e[1]=u,e[5]=r*p,e[9]=-o*p,e[2]=-c*p,e[6]=m*u+x,e[10]=h-v*u}else if(t.order==="XZY"){let h=r*l,m=r*c,x=o*l,v=o*c;e[0]=l*p,e[4]=-u,e[8]=c*p,e[1]=h*u+v,e[5]=r*p,e[9]=m*u-x,e[2]=x*u-m,e[6]=o*p,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Id)}lookAt(t,e,s){let a=this.elements;return hs.subVectors(t,e),hs.lengthSq()===0&&(hs.z=1),hs.normalize(),pn.crossVectors(s,hs),pn.lengthSq()===0&&(Math.abs(s.z)===1?hs.x+=1e-4:hs.z+=1e-4,hs.normalize(),pn.crossVectors(s,hs)),pn.normalize(),Ki.crossVectors(hs,pn),a[0]=pn.x,a[4]=Ki.x,a[8]=hs.x,a[1]=pn.y,a[5]=Ki.y,a[9]=hs.y,a[2]=pn.z,a[6]=Ki.z,a[10]=hs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,a=e.elements,i=this.elements,r=s[0],o=s[4],l=s[8],c=s[12],p=s[1],u=s[5],h=s[9],m=s[13],x=s[2],v=s[6],f=s[10],d=s[14],b=s[3],A=s[7],S=s[11],T=s[15],E=a[0],g=a[4],w=a[8],U=a[12],I=a[1],D=a[5],F=a[9],V=a[13],R=a[2],W=a[6],Y=a[10],H=a[14],et=a[3],X=a[7],j=a[11],tt=a[15];return i[0]=r*E+o*I+l*R+c*et,i[4]=r*g+o*D+l*W+c*X,i[8]=r*w+o*F+l*Y+c*j,i[12]=r*U+o*V+l*H+c*tt,i[1]=p*E+u*I+h*R+m*et,i[5]=p*g+u*D+h*W+m*X,i[9]=p*w+u*F+h*Y+m*j,i[13]=p*U+u*V+h*H+m*tt,i[2]=x*E+v*I+f*R+d*et,i[6]=x*g+v*D+f*W+d*X,i[10]=x*w+v*F+f*Y+d*j,i[14]=x*U+v*V+f*H+d*tt,i[3]=b*E+A*I+S*R+T*et,i[7]=b*g+A*D+S*W+T*X,i[11]=b*w+A*F+S*Y+T*j,i[15]=b*U+A*V+S*H+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],a=t[8],i=t[12],r=t[1],o=t[5],l=t[9],c=t[13],p=t[2],u=t[6],h=t[10],m=t[14],x=t[3],v=t[7],f=t[11],d=t[15],b=l*m-c*h,A=o*m-c*u,S=o*h-l*u,T=r*m-c*p,E=r*h-l*p,g=r*u-o*p;return e*(v*b-f*A+d*S)-s*(x*b-f*T+d*E)+a*(x*A-v*T+d*g)-i*(x*S-v*E+f*g)}determinantAffine(){let t=this.elements,e=t[0],s=t[4],a=t[8],i=t[1],r=t[5],o=t[9],l=t[2],c=t[6],p=t[10];return e*(r*p-o*c)-s*(i*p-o*l)+a*(i*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],a=t[2],i=t[3],r=t[4],o=t[5],l=t[6],c=t[7],p=t[8],u=t[9],h=t[10],m=t[11],x=t[12],v=t[13],f=t[14],d=t[15],b=e*o-s*r,A=e*l-a*r,S=e*c-i*r,T=s*l-a*o,E=s*c-i*o,g=a*c-i*l,w=p*v-u*x,U=p*f-h*x,I=p*d-m*x,D=u*f-h*v,F=u*d-m*v,V=h*d-m*f,R=b*V-A*F+S*D+T*I-E*U+g*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/R;return t[0]=(o*V-l*F+c*D)*W,t[1]=(a*F-s*V-i*D)*W,t[2]=(v*g-f*E+d*T)*W,t[3]=(h*E-u*g-m*T)*W,t[4]=(l*I-r*V-c*U)*W,t[5]=(e*V-a*I+i*U)*W,t[6]=(f*S-x*g-d*A)*W,t[7]=(p*g-h*S+m*A)*W,t[8]=(r*F-o*I+c*w)*W,t[9]=(s*I-e*F-i*w)*W,t[10]=(x*E-v*S+d*b)*W,t[11]=(u*S-p*E-m*b)*W,t[12]=(o*U-r*D-l*w)*W,t[13]=(e*D-s*U+a*w)*W,t[14]=(v*A-x*T-f*b)*W,t[15]=(p*T-u*A+h*b)*W,this}scale(t){let e=this.elements,s=t.x,a=t.y,i=t.z;return e[0]*=s,e[4]*=a,e[8]*=i,e[1]*=s,e[5]*=a,e[9]*=i,e[2]*=s,e[6]*=a,e[10]*=i,e[3]*=s,e[7]*=a,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,a))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),a=Math.sin(e),i=1-s,r=t.x,o=t.y,l=t.z,c=i*r,p=i*o;return this.set(c*r+s,c*o-a*l,c*l+a*o,0,c*o+a*l,p*o+s,p*l-a*r,0,c*l-a*o,p*l+a*r,i*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,a,i,r){return this.set(1,s,i,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,s){let a=this.elements,i=e._x,r=e._y,o=e._z,l=e._w,c=i+i,p=r+r,u=o+o,h=i*c,m=i*p,x=i*u,v=r*p,f=r*u,d=o*u,b=l*c,A=l*p,S=l*u,T=s.x,E=s.y,g=s.z;return a[0]=(1-(v+d))*T,a[1]=(m+S)*T,a[2]=(x-A)*T,a[3]=0,a[4]=(m-S)*E,a[5]=(1-(h+d))*E,a[6]=(f+b)*E,a[7]=0,a[8]=(x+A)*g,a[9]=(f-b)*g,a[10]=(1-(h+v))*g,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,s){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let i=this.determinantAffine();if(i===0)return s.set(1,1,1),e.identity(),this;let r=aa.set(a[0],a[1],a[2]).length(),o=aa.set(a[4],a[5],a[6]).length(),l=aa.set(a[8],a[9],a[10]).length();i<0&&(r=-r),Ts.copy(this);let c=1/r,p=1/o,u=1/l;return Ts.elements[0]*=c,Ts.elements[1]*=c,Ts.elements[2]*=c,Ts.elements[4]*=p,Ts.elements[5]*=p,Ts.elements[6]*=p,Ts.elements[8]*=u,Ts.elements[9]*=u,Ts.elements[10]*=u,e.setFromRotationMatrix(Ts),s.x=r,s.y=o,s.z=l,this}makePerspective(t,e,s,a,i,r,o=vs,l=!1){let c=this.elements,p=2*i/(e-t),u=2*i/(s-a),h=(e+t)/(e-t),m=(s+a)/(s-a),x,v;if(l)x=i/(r-i),v=r*i/(r-i);else if(o===vs)x=-(r+i)/(r-i),v=-2*r*i/(r-i);else if(o===ya)x=-r/(r-i),v=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,s,a,i,r,o=vs,l=!1){let c=this.elements,p=2/(e-t),u=2/(s-a),h=-(e+t)/(e-t),m=-(s+a)/(s-a),x,v;if(l)x=1/(r-i),v=r/(r-i);else if(o===vs)x=-2/(r-i),v=-(r+i)/(r-i);else if(o===ya)x=-1/(r-i),v=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let a=0;a<16;a++)if(e[a]!==s[a])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}};ao.prototype.isMatrix4=!0;var me=ao,aa=new P,Ts=new me,Pd=new P(0,0,0),Id=new P(1,1,1),pn=new P,Ki=new P,hs=new P,Ip=new me,Lp=new We,js=class n{constructor(t=0,e=0,s=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,a=this._order){return this._x=t,this._y=e,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let a=t.elements,i=a[0],r=a[4],o=a[8],l=a[1],c=a[5],p=a[9],u=a[2],h=a[6],m=a[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,i));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,i)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-p,m),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ip,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};js.DEFAULT_ORDER="XYZ";var ni=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ld=0,Np=new P,ia=new We,Xs=new me,ji=new P,Wa=new P,Nd=new P,Dd=new We,Dp=new P(1,0,0),Up=new P(0,1,0),Fp=new P(0,0,1),Op={type:"added"},Ud={type:"removed"},ra={type:"childadded",child:null},Ul={type:"childremoved",child:null},Pe=class n extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=La(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new js,s=new We,a=new P(1,1,1);function i(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(i),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new me},normalMatrix:{value:new zt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.multiply(ia),this}rotateOnWorldAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.premultiply(ia),this}rotateX(t){return this.rotateOnAxis(Dp,t)}rotateY(t){return this.rotateOnAxis(Up,t)}rotateZ(t){return this.rotateOnAxis(Fp,t)}translateOnAxis(t,e){return Np.copy(t).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dp,t)}translateY(t){return this.translateOnAxis(Up,t)}translateZ(t){return this.translateOnAxis(Fp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xs.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?ji.copy(t):ji.set(t,e,s);let a=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xs.lookAt(Wa,ji,this.up):Xs.lookAt(ji,Wa,this.up),this.quaternion.setFromRotationMatrix(Xs),a&&(Xs.extractRotation(a.matrixWorld),ia.setFromRotationMatrix(Xs),this.quaternion.premultiply(ia.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Op),ra.child=t,this.dispatchEvent(ra),ra.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ud),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Op),ra.child=t,this.dispatchEvent(ra),ra.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,a=this.children.length;s<a;s++){let r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let s=0,a=e.length;s<a;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,a=e.length;s<a;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,s=t.y,a=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*s-i[8]*a,i[13]+=s-i[1]*e-i[5]*s-i[9]*a,i[14]+=a-i[2]*e-i[6]*s-i[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,a=e.length;s<a;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e,s=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0,s)}}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function i(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=i(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let u=l[c];i(t.shapes,u)}else i(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(i(t.materials,this.material[l]));a.material=o}else a.material=i(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(i(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),p=r(t.images),u=r(t.shapes),h=r(t.skeletons),m=r(t.animations),x=r(t.nodes);o.length>0&&(s.geometries=o),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),p.length>0&&(s.images=p),u.length>0&&(s.shapes=u),h.length>0&&(s.skeletons=h),m.length>0&&(s.animations=m),x.length>0&&(s.nodes=x)}return s.object=a,s;function r(o){let l=[];for(let c in o){let p=o[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let a=t.children[s];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pe.DEFAULT_UP=new P(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let a=null,i=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,s),d=this._getHandJoint(c,v);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let p=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=p.position.distanceTo(u.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=e.getPose(t.targetRaySpace,s),a===null&&i!==null&&(a=i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let s=new Ve;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function Fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,s,a=$t.workingColorSpace){return this.r=t,this.g=e,this.b=s,$t.colorSpaceToWorking(this,a),this}setHSL(t,e,s,a=$t.workingColorSpace){if(t=Tc(t,1),e=Jt(e,0,1),s=Jt(s,0,1),e===0)this.r=this.g=this.b=s;else{let i=s<=.5?s*(1+e):s+e-s*e,r=2*s-i;this.r=Fl(r,i,t+1/3),this.g=Fl(r,i,t),this.b=Fl(r,i,t-1/3)}return $t.colorSpaceToWorking(this,a),this}setStyle(t,e=ke){function s(i){i!==void 0&&parseFloat(i)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return s(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return s(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return s(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=a[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let s=Gh[t.toLowerCase()];return s!==void 0?this.setHex(s,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return $t.workingToColorSpace(Qe.copy(this),t),Math.round(Jt(Qe.r*255,0,255))*65536+Math.round(Jt(Qe.g*255,0,255))*256+Math.round(Jt(Qe.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Qe.copy(this),e);let s=Qe.r,a=Qe.g,i=Qe.b,r=Math.max(s,a,i),o=Math.min(s,a,i),l,c,p=(o+r)/2;if(o===r)l=0,c=0;else{let u=r-o;switch(c=p<=.5?u/(r+o):u/(2-r-o),r){case s:l=(a-i)/u+(a<i?6:0);break;case a:l=(i-s)/u+2;break;case i:l=(s-a)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=ke){$t.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,s=Qe.g,a=Qe.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(t,e,s){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(Qi);let s=Ka(hn.h,Qi.h,e),a=Ka(hn.s,Qi.s,e),i=Ka(hn.l,Qi.l,e);return this.setHSL(s,a,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,s=this.g,a=this.b,i=t.elements;return this.r=i[0]*e+i[3]*s+i[6]*a,this.g=i[1]*e+i[4]*s+i[7]*a,this.b=i[2]*e+i[5]*s+i[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ft;Ft.NAMES=Gh;var ai=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new js,this.environmentIntensity=1,this.environmentRotation=new js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},As=new P,qs=new P,Ol=new P,Ys=new P,oa=new P,la=new P,kp=new P,kl=new P,Bl=new P,zl=new P,Hl=new be,Gl=new be,Vl=new be,fn=class n{constructor(t=new P,e=new P,s=new P){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,a){a.subVectors(s,e),As.subVectors(t,e),a.cross(As);let i=a.lengthSq();return i>0?a.multiplyScalar(1/Math.sqrt(i)):a.set(0,0,0)}static getBarycoord(t,e,s,a,i){As.subVectors(a,e),qs.subVectors(s,e),Ol.subVectors(t,e);let r=As.dot(As),o=As.dot(qs),l=As.dot(Ol),c=qs.dot(qs),p=qs.dot(Ol),u=r*c-o*o;if(u===0)return i.set(0,0,0),null;let h=1/u,m=(c*l-o*p)*h,x=(r*p-o*l)*h;return i.set(1-m-x,x,m)}static containsPoint(t,e,s,a){return this.getBarycoord(t,e,s,a,Ys)===null?!1:Ys.x>=0&&Ys.y>=0&&Ys.x+Ys.y<=1}static getInterpolation(t,e,s,a,i,r,o,l){return this.getBarycoord(t,e,s,a,Ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(i,Ys.x),l.addScaledVector(r,Ys.y),l.addScaledVector(o,Ys.z),l)}static getInterpolatedAttribute(t,e,s,a,i,r){return Hl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),Hl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,s),Vl.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(Hl,i.x),r.addScaledVector(Gl,i.y),r.addScaledVector(Vl,i.z),r}static isFrontFacing(t,e,s,a){return As.subVectors(s,e),qs.subVectors(t,e),As.cross(qs).dot(a)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,a){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,s,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return As.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),As.cross(qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,a,i){return n.getInterpolation(t,this.a,this.b,this.c,e,s,a,i)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let s=this.a,a=this.b,i=this.c,r,o;oa.subVectors(a,s),la.subVectors(i,s),kl.subVectors(t,s);let l=oa.dot(kl),c=la.dot(kl);if(l<=0&&c<=0)return e.copy(s);Bl.subVectors(t,a);let p=oa.dot(Bl),u=la.dot(Bl);if(p>=0&&u<=p)return e.copy(a);let h=l*u-p*c;if(h<=0&&l>=0&&p<=0&&l-p>0)return r=l/(l-p),e.copy(s).addScaledVector(oa,r);zl.subVectors(t,i);let m=oa.dot(zl),x=la.dot(zl);if(x>=0&&m<=x)return e.copy(i);let v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(s).addScaledVector(la,o);let f=p*x-m*u;if(f<=0&&u-p>=0&&m-x>=0)return kp.subVectors(i,a),o=(u-p)/(u-p+(m-x)),e.copy(a).addScaledVector(kp,o);let d=1/(f+v+h);return r=v*d,o=h*d,e.copy(s).addScaledVector(oa,r).addScaledVector(la,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Cs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Cs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=Cs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let i=s.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=i.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Cs):Cs.fromBufferAttribute(i,r),Cs.applyMatrix4(t.matrixWorld),this.expandByPoint(Cs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),tr.copy(s.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}let a=t.children;for(let i=0,r=a.length;i<r;i++)this.expandByObject(a[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cs),Cs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xa),er.subVectors(this.max,Xa),ca.subVectors(t.a,Xa),pa.subVectors(t.b,Xa),ha.subVectors(t.c,Xa),un.subVectors(pa,ca),dn.subVectors(ha,pa),On.subVectors(ca,ha);let e=[0,-un.z,un.y,0,-dn.z,dn.y,0,-On.z,On.y,un.z,0,-un.x,dn.z,0,-dn.x,On.z,0,-On.x,-un.y,un.x,0,-dn.y,dn.x,0,-On.y,On.x,0];return!Wl(e,ca,pa,ha,er)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,ca,pa,ha,er))?!1:(sr.crossVectors(un,dn),e=[sr.x,sr.y,sr.z],Wl(e,ca,pa,ha,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$s=[new P,new P,new P,new P,new P,new P,new P,new P],Cs=new P,tr=new gn,ca=new P,pa=new P,ha=new P,un=new P,dn=new P,On=new P,Xa=new P,er=new P,sr=new P,kn=new P;function Wl(n,t,e,s,a){for(let i=0,r=n.length-3;i<=r;i+=3){kn.fromArray(n,i);let o=a.x*Math.abs(kn.x)+a.y*Math.abs(kn.y)+a.z*Math.abs(kn.z),l=t.dot(kn),c=e.dot(kn),p=s.dot(kn);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>o)return!1}return!0}var Te=new P,nr=new Tt,Od=0,Ae=class extends Rs{constructor(t,e,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=Uh,this.updateRanges=[],this.gpuType=Is,this.version=0,this._normalizationScale=t!==void 0?Cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let a=0,i=this.itemSize;a<i;a++)this.array[t+a]=e.array[s+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)nr.fromBufferAttribute(this,e),nr.applyMatrix3(t),this.setXY(e,nr.x,nr.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=a,this}setXYZW(t,e,s,a,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),a=this._normalize(a),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=a,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hh(t,this.array)}};var ii=class extends Ae{constructor(t,e,s){super(new Uint16Array(t),e,s)}};var ri=class extends Ae{constructor(t,e,s){super(new Uint32Array(t),e,s)}};var pe=class extends Ae{constructor(t,e,s){super(new Float32Array(t),e,s)}},kd=new gn,qa=new P,Xl=new P,xn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):kd.setFromPoints(t).getCenter(s);let a=0;for(let i=0,r=t.length;i<r;i++)a=Math.max(a,s.distanceToSquared(t[i]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qa.subVectors(t,this.center);let e=qa.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),a=(s-this.radius)*.5;this.center.addScaledVector(qa,a/s),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qa.copy(t.center).add(Xl)),this.expandByPoint(qa.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bd=0,ys=new me,ql=new Pe,ua=new P,us=new gn,Ya=new gn,Oe=new P,Se=class n extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=La(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?ri:ii)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let i=new zt().getNormalMatrix(t);s.applyNormalMatrix(i),s.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ys.makeRotationFromQuaternion(t),this.applyMatrix4(ys),this}rotateX(t){return ys.makeRotationX(t),this.applyMatrix4(ys),this}rotateY(t){return ys.makeRotationY(t),this.applyMatrix4(ys),this}rotateZ(t){return ys.makeRotationZ(t),this.applyMatrix4(ys),this}translate(t,e,s){return ys.makeTranslation(t,e,s),this.applyMatrix4(ys),this}scale(t,e,s){return ys.makeScale(t,e,s),this.applyMatrix4(ys),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let a=0,i=t.length;a<i;a++){let r=t[a];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pe(s,3))}else{let s=Math.min(t.length,e.count);for(let a=0;a<s;a++){let i=t[a];e.setXYZ(a,i.x,i.y,i.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let i=e[s];us.setFromBufferAttribute(i),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,us.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,us.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(us.min),this.boundingBox.expandByPoint(us.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let s=this.boundingSphere.center;if(us.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let o=e[i];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(us.min,Ya.min),us.expandByPoint(Oe),Oe.addVectors(us.max,Ya.max),us.expandByPoint(Oe)):(us.expandByPoint(Ya.min),us.expandByPoint(Ya.max))}us.getCenter(s);let a=0;for(let i=0,r=t.count;i<r;i++)Oe.fromBufferAttribute(t,i),a=Math.max(a,s.distanceToSquared(Oe));if(e)for(let i=0,r=e.length;i<r;i++){let o=e[i],l=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)Oe.fromBufferAttribute(o,c),l&&(ua.fromBufferAttribute(t,c),Oe.add(ua)),a=Math.max(a,s.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,a=e.normal,i=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new Ae(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(s.count);for(let U=0;U<s.count;U++)o[U]=new P,l[U]=new P;let p=new P,u=new P,h=new P,m=new Tt,x=new Tt,v=new Tt,f=new P,d=new P;function b(U,I,D){c[U]=c[I]=c[D]=1,p.fromBufferAttribute(s,U),u.fromBufferAttribute(s,I),h.fromBufferAttribute(s,D),m.fromBufferAttribute(i,U),x.fromBufferAttribute(i,I),v.fromBufferAttribute(i,D),u.sub(p),h.sub(p),x.sub(m),v.sub(m);let F=1/(x.x*v.y-v.x*x.y);isFinite(F)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(h,-x.y).multiplyScalar(F),d.copy(h).multiplyScalar(x.x).addScaledVector(u,-v.x).multiplyScalar(F),o[U].add(f),o[I].add(f),o[D].add(f),l[U].add(d),l[I].add(d),l[D].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,I=A.length;U<I;++U){let D=A[U],F=D.start,V=D.count;for(let R=F,W=F+V;R<W;R+=3)b(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new P,T=new P,E=new P,g=new P;function w(U){E.fromBufferAttribute(a,U),g.copy(E);let I=o[U];S.copy(I),S.sub(E.multiplyScalar(E.dot(I))).normalize(),T.crossVectors(g,I);let F=T.dot(l[U])<0?-1:1;r.setXYZW(U,S.x,S.y,S.z,F)}for(let U=0,I=s.count;U<I;++U)c[U]&&w(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==e.count)s=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let h=0,m=s.count;h<m;h++)s.setXYZ(h,0,0,0);let a=new P,i=new P,r=new P,o=new P,l=new P,c=new P,p=new P,u=new P;if(t)for(let h=0,m=t.count;h<m;h+=3){let x=t.getX(h+0),v=t.getX(h+1),f=t.getX(h+2);a.fromBufferAttribute(e,x),i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,f),p.subVectors(r,i),u.subVectors(a,i),p.cross(u),o.fromBufferAttribute(s,x),l.fromBufferAttribute(s,v),c.fromBufferAttribute(s,f),o.add(p),l.add(p),c.add(p),s.setXYZ(x,o.x,o.y,o.z),s.setXYZ(v,l.x,l.y,l.z),s.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)a.fromBufferAttribute(e,h+0),i.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),p.subVectors(r,i),u.subVectors(a,i),p.cross(u),s.setXYZ(h+0,p.x,p.y,p.z),s.setXYZ(h+1,p.x,p.y,p.z),s.setXYZ(h+2,p.x,p.y,p.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,p=o.itemSize,u=o.normalized,h=new c.constructor(l.length*p),m=0,x=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*p;for(let d=0;d<p;d++)h[x++]=c[m++]}return new Ae(h,p,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,s=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,s);e.setAttribute(o,c)}let i=this.morphAttributes;for(let o in i){let l=[],c=i[o];for(let p=0,u=c.length;p<u;p++){let h=c[p],m=t(h,s);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let l in s){let c=s[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},i=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let u=0,h=c.length;u<h;u++){let m=c[u];p.push(m.toJSON(t.data))}p.length>0&&(a[l]=p,i=!0)}i&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let a=t.attributes;for(let c in a){let p=a[c];this.setAttribute(c,p.clone(e))}let i=t.morphAttributes;for(let c in i){let p=[],u=i[c];for(let h=0,m=u.length;h<m;h++)p.push(u[h].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,p=r.length;c<p;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=new P,zd=new P,Hd=new zt,ts=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,a){return this.normal.set(t,e,s),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){let a=Yl.subVectors(s,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,s=!0){let a=t.delta(Yl),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return s===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(a,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let s=e||Hd.getNormalMatrix(t),a=this.coplanarPoint(Yl).applyMatrix4(t),i=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gd=0,Os=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=La(),this.name="",this.type="Material",this.blending=Ra,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=hc,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let s=t[e];if(s===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector2&&s&&s.isVector2||a&&a.isEuler&&s&&s.isEuler||a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(i){let r=[];for(let o in i){let l=i[o];delete l.metadata,r.push(l)}return r}if(e){let i=a(t.textures),r=a(t.images);i.length>0&&(s.textures=i),r.length>0&&(s.images=r)}return s}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new ts().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Tt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,s=null;if(e!==null){let a=e.length;s=new Array(a);for(let i=0;i!==a;++i)s[i]=e[i].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Js=new P,$l=new P,ar=new P,ir=new P,yn=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Js)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Js.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Js.copy(this.origin).addScaledVector(this.direction,e),Js.distanceToSquared(t))}distanceSqToSegment(t,e,s,a){$l.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),ir.copy(this.origin).sub($l);let i=t.distanceTo(e)*.5,r=-this.direction.dot(ar),o=ir.dot(this.direction),l=-ir.dot(ar),c=ir.lengthSq(),p=Math.abs(1-r*r),u,h,m,x;if(p>0)if(u=r*l-o,h=r*o-l,x=i*p,u>=0)if(h>=-x)if(h<=x){let v=1/p;u*=v,h*=v,m=u*(u+r*h+2*o)+h*(r*u+h+2*l)+c}else h=i,u=Math.max(0,-(r*h+o)),m=-u*u+h*(h+2*l)+c;else h=-i,u=Math.max(0,-(r*h+o)),m=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-r*i+o)),h=u>0?-i:Math.min(Math.max(-i,-l),i),m=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-i,-l),i),m=h*(h+2*l)+c):(u=Math.max(0,-(r*i+o)),h=u>0?i:Math.min(Math.max(-i,-l),i),m=-u*u+h*(h+2*l)+c);else h=r>0?-i:i,u=Math.max(0,-(r*h+o)),m=-u*u+h*(h+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy($l).addScaledVector(ar,h),m}intersectSphere(t,e){if(t.radius<0)return null;Js.subVectors(t.center,this.origin);let s=Js.dot(this.direction),a=Js.dot(Js)-s*s,i=t.radius*t.radius;if(a>i)return null;let r=Math.sqrt(i-a),o=s-r,l=s+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){let s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,a,i,r,o,l,c=1/this.direction.x,p=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(s=(t.min.x-h.x)*c,a=(t.max.x-h.x)*c):(s=(t.max.x-h.x)*c,a=(t.min.x-h.x)*c),p>=0?(i=(t.min.y-h.y)*p,r=(t.max.y-h.y)*p):(i=(t.max.y-h.y)*p,r=(t.min.y-h.y)*p),s>r||i>a||((i>s||isNaN(s))&&(s=i),(r<a||isNaN(a))&&(a=r),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),s>l||o>a)||((o>s||s!==s)&&(s=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(s>=0?s:a,e)}intersectsBox(t){return this.intersectBox(t,Js)!==null}intersectTriangle(t,e,s,a,i){let r=this.origin,o=this.direction,l=o.x,c=o.y,p=o.z,u=t.x-r.x,h=t.y-r.y,m=t.z-r.z,x=e.x-r.x,v=e.y-r.y,f=e.z-r.z,d=s.x-r.x,b=s.y-r.y,A=s.z-r.z,S=Math.abs(l),T=Math.abs(c),E=Math.abs(p),g,w,U,I,D,F,V,R,W,Y,H,et;if(S>=T&&S>=E?(U=l,F=u,W=x,et=d,l>=0?(g=c,w=p,I=h,D=m,V=v,R=f,Y=b,H=A):(g=p,w=c,I=m,D=h,V=f,R=v,Y=A,H=b)):T>=E?(U=c,F=h,W=v,et=b,c>=0?(g=p,w=l,I=m,D=u,V=f,R=x,Y=A,H=d):(g=l,w=p,I=u,D=m,V=x,R=f,Y=d,H=A)):(U=p,F=m,W=f,et=A,p>=0?(g=l,w=c,I=u,D=h,V=x,R=v,Y=d,H=b):(g=c,w=l,I=h,D=u,V=v,R=x,Y=b,H=d)),U===0)return null;let X=g/U,j=w/U,tt=1/U,vt=I-X*F,Lt=D-j*F,B=V-X*W,at=R-j*W,ht=Y-X*et,St=H-j*et,ft=ht*at-St*B,kt=vt*St-Lt*ht,ie=B*Lt-at*vt;if(a){if(ft<0||kt<0||ie<0)return null}else if((ft<0||kt<0||ie<0)&&(ft>0||kt>0||ie>0))return null;let It=ft+kt+ie;if(It===0)return null;let Qt=tt*(ft*F+kt*W+ie*et);return(It>0?Qt<0:Qt>0)?null:this.at(Qt/It,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new js,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bp=new me,Bn=new yn,rr=new xn,zp=new P,or=new P,lr=new P,cr=new P,Jl=new P,pr=new P,Hp=new P,hr=new P,Me=class extends Pe{constructor(t=new Se,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let a=e[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let o=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(t,e){let s=this.geometry,a=s.attributes.position,i=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(i&&o){pr.set(0,0,0);for(let l=0,c=i.length;l<c;l++){let p=o[l],u=i[l];p!==0&&(Jl.fromBufferAttribute(u,t),r?pr.addScaledVector(Jl,p):pr.addScaledVector(Jl.sub(e),p))}e.add(pr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,a=this.material,i=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rr.copy(s.boundingSphere),rr.applyMatrix4(i),Bn.copy(t.ray).recast(t.near),!(rr.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(rr,zp)===null||Bn.origin.distanceToSquared(zp)>(t.far-t.near)**2))&&(Bp.copy(i).invert(),Bn.copy(t.ray).applyMatrix4(Bp),!(s.boundingBox!==null&&Bn.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,Bn)))}_computeIntersections(t,e,s){let a,i=this.geometry,r=this.material,o=i.index,l=i.attributes.position,c=i.attributes.uv,p=i.attributes.uv1,u=i.attributes.normal,h=i.groups,m=i.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,v=h.length;x<v;x++){let f=h[x],d=r[f.materialIndex],b=Math.max(f.start,m.start),A=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let S=b,T=A;S<T;S+=3){let E=o.getX(S),g=o.getX(S+1),w=o.getX(S+2);a=ur(this,d,t,s,c,p,u,E,g,w),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=f.materialIndex,e.push(a))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=x,d=v;f<d;f+=3){let b=o.getX(f),A=o.getX(f+1),S=o.getX(f+2);a=ur(this,r,t,s,c,p,u,b,A,S),a&&(a.faceIndex=Math.floor(f/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,v=h.length;x<v;x++){let f=h[x],d=r[f.materialIndex],b=Math.max(f.start,m.start),A=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let S=b,T=A;S<T;S+=3){let E=S,g=S+1,w=S+2;a=ur(this,d,t,s,c,p,u,E,g,w),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=f.materialIndex,e.push(a))}}else{let x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=x,d=v;f<d;f+=3){let b=f,A=f+1,S=f+2;a=ur(this,r,t,s,c,p,u,b,A,S),a&&(a.faceIndex=Math.floor(f/3),e.push(a))}}}};function Vd(n,t,e,s,a,i,r,o){let l;if(t.side===qe?l=s.intersectTriangle(r,i,a,!0,o):l=s.intersectTriangle(a,i,r,t.side===Tn,o),l===null)return null;hr.copy(o),hr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:n}}function ur(n,t,e,s,a,i,r,o,l,c){n.getVertexPosition(o,or),n.getVertexPosition(l,lr),n.getVertexPosition(c,cr);let p=Vd(n,t,e,s,or,lr,cr,Hp);if(p){let u=new P;fn.getBarycoord(Hp,or,lr,cr,u),a&&(p.uv=fn.getInterpolatedAttribute(a,o,l,c,u,new Tt)),i&&(p.uv1=fn.getInterpolatedAttribute(i,o,l,c,u,new Tt)),r&&(p.normal=fn.getInterpolatedAttribute(r,o,l,c,u,new P),p.normal.dot(s.direction)>0&&p.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new P,materialIndex:0};fn.getNormal(or,lr,cr,h.normal),p.face=h,p.barycoord=u}return p}var Or=class extends Xe{constructor(t=null,e=1,s=1,a,i,r,o,l,c=Be,p=Be,u,h){super(null,r,o,l,c,p,a,i,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=new xn,Wd=new Tt(.5,.5),dr=new P,_n=class{constructor(t=new ts,e=new ts,s=new ts,a=new ts,i=new ts,r=new ts){this.planes=[t,e,s,a,i,r]}set(t,e,s,a,i,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(s),o[3].copy(a),o[4].copy(i),o[5].copy(r),this}copy(t){let e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=vs,s=!1){let a=this.planes,i=t.elements,r=i[0],o=i[1],l=i[2],c=i[3],p=i[4],u=i[5],h=i[6],m=i[7],x=i[8],v=i[9],f=i[10],d=i[11],b=i[12],A=i[13],S=i[14],T=i[15];if(a[0].setComponents(c-r,m-p,d-x,T-b).normalize(),a[1].setComponents(c+r,m+p,d+x,T+b).normalize(),a[2].setComponents(c+o,m+u,d+v,T+A).normalize(),a[3].setComponents(c-o,m-u,d-v,T-A).normalize(),s)a[4].setComponents(l,h,f,S).normalize(),a[5].setComponents(c-l,m-h,d-f,T-S).normalize();else if(a[4].setComponents(c-l,m-h,d-f,T-S).normalize(),e===vs)a[5].setComponents(c+l,m+h,d+f,T+S).normalize();else if(e===ya)a[5].setComponents(l,h,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){zn.center.set(0,0,0);let e=Wd.distanceTo(t.center);return zn.radius=.7071067811865476+e,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){let e=this.planes,s=t.center,a=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(s)<a)return!1;return!0}intersectsBox(t){let e=this.planes;for(let s=0;s<6;s++){let a=e[s];if(dr.x=a.normal.x>0?t.max.x:t.min.x,dr.y=a.normal.y>0?t.max.y:t.min.y,dr.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gp=new me,kr=class n{constructor(){this.coordinateSystem=vs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,s=this._frustums;for(let a=0;a<e.length;a++){let i=e[a];Gp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),s[a]===void 0&&(s[a]=new _n),s[a].setFromProjectionMatrix(Gp,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,s=t._frustums;for(let a=0;a<t._count;a++)e[a]===void 0&&(e[a]=new _n),e[a].copy(s[a]);return this._count=t._count,this}clone(){return new n().copy(this)}};var vn=class extends Os{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Br=new P,zr=new P,Vp=new me,$a=new yn,mr=new xn,Zl=new P,Wp=new P,Gn=class extends Pe{constructor(t=new Se,e=new vn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[0];for(let a=1,i=e.count;a<i;a++)Br.fromBufferAttribute(e,a-1),zr.fromBufferAttribute(e,a),s[a]=s[a-1],s[a]+=Br.distanceTo(zr);t.setAttribute("lineDistance",new pe(s,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,a=this.matrixWorld,i=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),mr.copy(s.boundingSphere),mr.applyMatrix4(a),mr.radius+=i,t.ray.intersectsSphere(mr)===!1)return;Vp.copy(a).invert(),$a.copy(t.ray).applyMatrix4(Vp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,p=s.index,h=s.attributes.position;if(p!==null){let m=Math.max(0,r.start),x=Math.min(p.count,r.start+r.count);for(let v=m,f=x-1;v<f;v+=c){let d=p.getX(v),b=p.getX(v+1),A=fr(this,t,$a,l,d,b,v);A&&e.push(A)}if(this.isLineLoop){let v=p.getX(x-1),f=p.getX(m),d=fr(this,t,$a,l,v,f,x-1);d&&e.push(d)}}else{let m=Math.max(0,r.start),x=Math.min(h.count,r.start+r.count);for(let v=m,f=x-1;v<f;v+=c){let d=fr(this,t,$a,l,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){let v=fr(this,t,$a,l,x-1,m,x-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let a=e[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let o=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function fr(n,t,e,s,a,i,r){let o=n.geometry.attributes.position;if(Br.fromBufferAttribute(o,a),zr.fromBufferAttribute(o,i),e.distanceSqToSegment(Br,zr,Zl,Wp)>s)return;Zl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Zl);if(!(c<t.near||c>t.far))return{distance:c,point:Wp.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Xp=new P,qp=new P,oi=class extends Gn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[];for(let a=0,i=e.count;a<i;a+=2)Xp.fromBufferAttribute(e,a),qp.fromBufferAttribute(e,a+1),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Xp.distanceTo(qp);t.setAttribute("lineDistance",new pe(s,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hr=class extends Os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yp=new me,nc=new yn,gr=new xn,xr=new P,Vn=class extends Pe{constructor(t=new Se,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,a=this.matrixWorld,i=t.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),gr.copy(s.boundingSphere),gr.applyMatrix4(a),gr.radius+=i,t.ray.intersectsSphere(gr)===!1)return;Yp.copy(a).invert(),nc.copy(t.ray).applyMatrix4(Yp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=s.index,u=s.attributes.position;if(c!==null){let h=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let x=h,v=m;x<v;x++){let f=c.getX(x);xr.fromBufferAttribute(u,f),$p(xr,f,l,a,t,e,this)}}else{let h=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=h,v=m;x<v;x++)xr.fromBufferAttribute(u,x),$p(xr,x,l,a,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let a=e[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let o=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function $p(n,t,e,s,a,i,r){let o=nc.distanceSqToPoint(n);if(o<e){let l=new P;nc.closestPointToPoint(n,l),l.applyMatrix4(s);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;i.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var li=class extends Xe{constructor(t=[],e=Jn,s,a,i,r,o,l,c,p){super(t,e,s,a,i,r,o,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ci=class extends Xe{constructor(t,e,s,a,i,r,o,l,c){super(t,e,s,a,i,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qs=class extends Xe{constructor(t,e,s=Ps,a,i,r,o=Be,l=Be,c,p=Ks,u=1){if(p!==Ks&&p!==nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,a,i,r,o,l,p,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ba(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pi=class extends Qs{constructor(t,e=Ps,s=Jn,a,i,r=Be,o=Be,l,c=Ks){let p={width:t,height:t,depth:1},u=[p,p,p,p,p,p];super(t,t,e,s,a,i,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hi=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sa=class n extends Se{constructor(t=1,e=1,s=1,a=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:a,heightSegments:i,depthSegments:r};let o=this;a=Math.floor(a),i=Math.floor(i),r=Math.floor(r);let l=[],c=[],p=[],u=[],h=0,m=0;x("z","y","x",-1,-1,s,e,t,r,i,0),x("z","y","x",1,-1,s,e,-t,r,i,1),x("x","z","y",1,1,t,s,e,a,r,2),x("x","z","y",1,-1,t,s,-e,a,r,3),x("x","y","z",1,-1,t,e,s,a,i,4),x("x","y","z",-1,-1,t,e,-s,a,i,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(u,2));function x(v,f,d,b,A,S,T,E,g,w,U){let I=S/g,D=T/w,F=S/2,V=T/2,R=E/2,W=g+1,Y=w+1,H=0,et=0,X=new P;for(let j=0;j<Y;j++){let tt=j*D-V;for(let vt=0;vt<W;vt++){let Lt=vt*I-F;X[v]=Lt*b,X[f]=tt*A,X[d]=R,c.push(X.x,X.y,X.z),X[v]=0,X[f]=0,X[d]=E>0?1:-1,p.push(X.x,X.y,X.z),u.push(vt/g),u.push(1-j/w),H+=1}}for(let j=0;j<w;j++)for(let tt=0;tt<g;tt++){let vt=h+tt+W*j,Lt=h+tt+W*(j+1),B=h+(tt+1)+W*(j+1),at=h+(tt+1)+W*j;l.push(vt,Lt,at),l.push(Lt,B,at),et+=6}o.addGroup(m,et,U),m+=et,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gr=class n extends Se{constructor(t=1,e=1,s=1,a=32,i=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:a,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),i=Math.floor(i);let p=[],u=[],h=[],m=[],x=0,v=[],f=s/2,d=0;b(),r===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(p),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(m,2));function b(){let S=new P,T=new P,E=0,g=(e-t)/s;for(let w=0;w<=i;w++){let U=[],I=w/i,D=I*(e-t)+t;for(let F=0;F<=a;F++){let V=F/a,R=V*l+o,W=Math.sin(R),Y=Math.cos(R);T.x=D*W,T.y=-I*s+f,T.z=D*Y,u.push(T.x,T.y,T.z),S.set(W,g,Y).normalize(),h.push(S.x,S.y,S.z),m.push(V,1-I),U.push(x++)}v.push(U)}for(let w=0;w<a;w++)for(let U=0;U<i;U++){let I=v[U][w],D=v[U+1][w],F=v[U+1][w+1],V=v[U][w+1];(t>0||U!==0)&&(p.push(I,D,V),E+=3),(e>0||U!==i-1)&&(p.push(D,F,V),E+=3)}c.addGroup(d,E,0),d+=E}function A(S){let T=x,E=new Tt,g=new P,w=0,U=S===!0?t:e,I=S===!0?1:-1;for(let F=1;F<=a;F++)u.push(0,f*I,0),h.push(0,I,0),m.push(.5,.5),x++;let D=x;for(let F=0;F<=a;F++){let R=F/a*l+o,W=Math.cos(R),Y=Math.sin(R);g.x=U*Y,g.y=f*I,g.z=U*W,u.push(g.x,g.y,g.z),h.push(0,I,0),E.x=W*.5+.5,E.y=Y*.5*I+.5,m.push(E.x,E.y),x++}for(let F=0;F<a;F++){let V=T+F,R=D+F;S===!0?p.push(R,R+1,V):p.push(R+1,R,V),w+=3}c.addGroup(d,w,S===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vr=class n extends Gr{constructor(t=1,e=1,s=32,a=1,i=!1,r=0,o=Math.PI*2){super(0,t,e,s,a,i,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:a,openEnded:i,thetaStart:r,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ui=class n extends Se{constructor(t=1,e=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:a};let i=t/2,r=e/2,o=Math.floor(s),l=Math.floor(a),c=o+1,p=l+1,u=t/o,h=e/l,m=[],x=[],v=[],f=[];for(let d=0;d<p;d++){let b=d*h-r;for(let A=0;A<c;A++){let S=A*u-i;x.push(S,-b,0),v.push(0,0,1),f.push(A/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let A=b+c*d,S=b+c*(d+1),T=b+1+c*(d+1),E=b+1+c*d;m.push(A,S,E),m.push(S,T,E)}this.setIndex(m),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wn=class n extends Se{constructor(t=.5,e=1,s=32,a=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:a,thetaStart:i,thetaLength:r},s=Math.max(3,s),a=Math.max(1,a);let o=[],l=[],c=[],p=[],u=t,h=(e-t)/a,m=new P,x=new Tt;for(let v=0;v<=a;v++){for(let f=0;f<=s;f++){let d=i+f/s*r;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,p.push(x.x,x.y)}u+=h}for(let v=0;v<a;v++){let f=v*(s+1);for(let d=0;d<s;d++){let b=d+f,A=b,S=b+s+1,T=b+s+2,E=b+1;o.push(A,S,E),o.push(S,T,E)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ma=class n extends Se{constructor(t=1,e=32,s=16,a=0,i=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:a,phiLength:i,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));let l=Math.min(r+o,Math.PI),c=0,p=[],u=new P,h=new P,m=[],x=[],v=[],f=[];for(let d=0;d<=s;d++){let b=[],A=d/s,S=r+A*o,T=t*Math.cos(S),E=Math.sqrt(t*t-T*T),g=0;d===0&&r===0?g=.5/e:d===s&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let U=w/e,I=a+U*i;u.x=-E*Math.cos(I),u.y=T,u.z=E*Math.sin(I),x.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),f.push(U+g,1-A),b.push(c++)}p.push(b)}for(let d=0;d<s;d++)for(let b=0;b<e;b++){let A=p[d][b+1],S=p[d][b],T=p[d+1][b],E=p[d+1][b+1];(d!==0||r>0)&&m.push(A,S,E),(d!==s-1||l<Math.PI)&&m.push(S,T,E)}this.setIndex(m),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Kn(n){let t={};for(let e in n){t[e]={};for(let s in n[e]){let a=n[e][s];if(Jp(a))a.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=a.clone();else if(Array.isArray(a))if(Jp(a[0])){let i=[];for(let r=0,o=a.length;r<o;r++)i[r]=a[r].clone();t[e][s]=i}else t[e][s]=a.slice();else t[e][s]=a}}return t}function es(n){let t={};for(let e=0;e<n.length;e++){let s=Kn(n[e]);for(let a in s)t[a]=s[a]}return t}function Jp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var an={clone:Kn,merge:es},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends Os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let s={};for(let a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let s in t.uniforms){let a=t.uniforms[s];switch(this.uniforms[s]={},a.type){case"t":this.uniforms[s].value=e[a.value]||null;break;case"c":this.uniforms[s].value=new Ft().setHex(a.value);break;case"v2":this.uniforms[s].value=new Tt().fromArray(a.value);break;case"v3":this.uniforms[s].value=new P().fromArray(a.value);break;case"v4":this.uniforms[s].value=new be().fromArray(a.value);break;case"m3":this.uniforms[s].value=new zt().fromArray(a.value);break;case"m4":this.uniforms[s].value=new me().fromArray(a.value);break;default:this.uniforms[s].value=a.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ds=class extends Os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new js,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wr=class extends Os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xr=class extends Os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var di=class extends vn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function da(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bn=class{constructor(t,e,s,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new e.constructor(s),this.sampleValues=e,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,s=this._cachedIndex,a=e[s],i=e[s-1];s:{t:{let r;e:{n:if(!(t<a)){for(let o=s+2;;){if(a===void 0){if(t<i)break n;return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===o)break;if(i=a,a=e[++s],t<a)break t}r=e.length;break e}if(!(t>=i)){let o=e[1];t<o&&(s=2,i=o);for(let l=s-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(a=i,i=e[--s-1],t>=i)break t}r=s,s=0;break e}break s}for(;s<r;){let o=s+r>>>1;t<e[o]?r=o:s=o+1}if(a=e[s],i=e[s-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,i,a)}return this.interpolate_(s,i,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,s=this.sampleValues,a=this.valueSize,i=t*a;for(let r=0;r!==a;++r)e[r]=s[i+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qr=class extends bn{constructor(t,e,s,a){super(t,e,s,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(t,e,s){let a=this.parameterPositions,i=t-2,r=t+1,o=a[i],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case ec:i=t,o=2*e-s;break;case sc:i=a.length-2,o=e+a[i]-a[i+1];break;default:i=t,o=s}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:r=t,l=2*s-e;break;case sc:r=1,l=s+a[1]-a[0];break;default:r=t-1,l=e}let c=(s-e)*.5,p=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-s),this._offsetPrev=i*p,this._offsetNext=r*p}interpolate_(t,e,s,a){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(s-e)/(a-e),v=x*x,f=v*x,d=-h*f+2*h*v-h*x,b=(1+h)*f+(-1.5-2*h)*v+(-.5+h)*x+1,A=(-1-m)*f+(1.5+m)*v+.5*x,S=m*f-m*v;for(let T=0;T!==o;++T)i[T]=d*r[p+T]+b*r[c+T]+A*r[l+T]+S*r[u+T];return i}},Yr=class extends bn{constructor(t,e,s,a){super(t,e,s,a)}interpolate_(t,e,s,a){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=(s-e)/(a-e),u=1-p;for(let h=0;h!==o;++h)i[h]=r[c+h]*u+r[l+h]*p;return i}},$r=class extends bn{constructor(t,e,s,a){super(t,e,s,a)}interpolate_(t){return this.copySampleValue_(t-1)}},Jr=class extends bn{interpolate_(t,e,s,a){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=this.inTangents,u=this.outTangents;if(!p||!u){let x=(s-e)/(a-e),v=1-x;for(let f=0;f!==o;++f)i[f]=r[c+f]*v+r[l+f]*x;return i}let h=o*2,m=t-1;for(let x=0;x!==o;++x){let v=r[c+x],f=r[l+x],d=m*h+x*2,b=u[d],A=u[d+1],S=t*h+x*2,T=p[S],E=p[S+1],g=Jd(s,e,b,T,a);i[x]=Vh(g,v,A,E,f)}return i}};function Vh(n,t,e,s,a){let i=1-n;return i*i*i*t+3*i*i*n*e+3*i*n*n*s+n*n*n*a}function $d(n,t,e,s,a){let i=1-n;return 3*i*i*(e-t)+6*i*n*(s-e)+3*n*n*(a-s)}function Jd(n,t,e,s,a){let i=(n-t)/(a-t);for(let r=0;r<8;r++){let o=Vh(i,t,e,s,a)-n;if(Math.abs(o)<1e-10)break;let l=$d(i,t,e,s,a);if(Math.abs(l)<1e-10)break;i=Math.max(0,Math.min(1,i-o/l))}return i}var ms=class{constructor(t,e,s,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(s,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,s;if(e.toJSON!==this.toJSON)s=e.toJSON(t);else{s={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(s.interpolation=a),yr(t.settings)&&(s.settings={inTangents:da(t.settings.inTangents,Array),outTangents:da(t.settings.outTangents,Array)})}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new $r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case Nr:e=this.InterpolantFactoryMethodLinear;break;case wr:e=this.InterpolantFactoryMethodSmooth;break;case Ql:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return Nt("KeyframeTrack:",s),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return wr;case this.InterpolantFactoryMethodBezier:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let s=0,a=e.length;s!==a;++s)e[s]+=t;yr(this.settings)&&(Zp(this.settings.inTangents,t),Zp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let s=0,a=e.length;s!==a;++s)e[s]*=t;yr(this.settings)&&(Kp(this.settings.inTangents,t),Kp(this.settings.outTangents,t))}return this}trim(t,e){let s=this.times,a=s.length,i=0,r=a-1;for(;i!==a&&s[i]<t;)++i;for(;r!==-1&&s[r]>e;)--r;if(++r,i!==0||r!==a){i>=r&&(r=Math.max(r,1),i=r-1);let o=this.getValueSize();this.times=s.slice(i,r),this.values=this.values.slice(i*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,a=this.values,i=s.length;i===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==i;o++){let l=s[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(a!==void 0&&hd(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),s=this.getValueSize(),a=this.getInterpolation()===wr,i=t.length-1,r=1;for(let o=1;o<i;++o){let l=!1,c=t[o],p=t[o+1];if(c!==p&&(o!==1||c!==t[0]))if(a)l=!0;else{let u=o*s,h=u-s,m=u+s;for(let x=0;x!==s;++x){let v=e[u+x];if(v!==e[h+x]||v!==e[m+x]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let u=o*s,h=r*s;for(let m=0;m!==s;++m)e[h+m]=e[u+m]}++r}}if(i>0){t[r]=t[i];for(let o=i*s,l=r*s,c=0;c!==s;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*s)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),s=this.constructor,a=new s(this.name,t,e);return a.createInterpolant=this.createInterpolant,yr(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Zp(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]+=t}function Kp(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]*=t}ms.prototype.ValueTypeName="";ms.prototype.TimeBufferType=Float32Array;ms.prototype.ValueBufferType=Float32Array;ms.prototype.DefaultInterpolation=Nr;var wn=class extends ms{constructor(t,e,s){super(t,e,s)}};wn.prototype.ValueTypeName="bool";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=ja;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends ms{constructor(t,e,s,a){super(t,e,s,a)}};Zr.prototype.ValueTypeName="color";var Kr=class extends ms{constructor(t,e,s,a){super(t,e,s,a)}};Kr.prototype.ValueTypeName="number";var jr=class extends bn{constructor(t,e,s,a){super(t,e,s,a)}interpolate_(t,e,s,a){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(s-e)/(a-e),c=t*o;for(let p=c+o;c!==p;c+=4)We.slerpFlat(i,0,r,c-o,r,c,l);return i}},mi=class extends ms{constructor(t,e,s,a){super(t,e,s,a)}InterpolantFactoryMethodLinear(t){return new jr(this.times,this.values,this.getValueSize(),t)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sn=class extends ms{constructor(t,e,s){super(t,e,s)}};Sn.prototype.ValueTypeName="string";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=ja;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends ms{constructor(t,e,s,a){super(t,e,s,a)}};Qr.prototype.ValueTypeName="vector";var to=class{constructor(t,e,s){let a=this,i=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this._abortController=null,this.itemStart=function(p){o++,i===!1&&a.onStart!==void 0&&a.onStart(p,r,o),i=!0},this.itemEnd=function(p){r++,a.onProgress!==void 0&&a.onProgress(p,r,o),r===o&&(i=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(p){a.onError!==void 0&&a.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,u){return c.push(p,u),this},this.removeHandler=function(p){let u=c.indexOf(p);return u!==-1&&c.splice(u,2),this},this.getHandler=function(p){for(let u=0,h=c.length;u<h;u+=2){let m=c[u],x=c[u+1];if(m.global&&(m.lastIndex=0),m.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wh=new to,eo=class{constructor(t){this.manager=t!==void 0?t:Wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let s=this;return new Promise(function(a,i){s.load(t,a,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gi=class extends fi{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kl=new me,jp=new P,Qp=new P,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=os,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _n,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(jp),Qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,s,a){Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Kl,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,r=a?a.z/i.x:1,o=a?a.w/i.y:1,l=a?a.x/i.x:0,c=a?a.y/i.y:0;t.coordinateSystem===ya||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_r=new P,vr=new We,Fs=new P,xi=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=vs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_r,vr,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,vr,Fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,s=!1){super.updateWorldMatrix(t,e,s),this.matrixWorld.decompose(_r,vr,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,vr,Fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mn=new P,th=new Tt,eh=new Tt,as=class extends xi{constructor(t=50,e=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mn.x,mn.y).multiplyScalar(-t/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(mn.x,mn.y).multiplyScalar(-t/mn.z)}getViewSize(t,e){return this.getViewBounds(t,th,eh),e.subVectors(eh,th)}setViewOffset(t,e,s,a,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=a,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Za*.5*this.fov)/this.zoom,s=2*e,a=this.aspect*s,i=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;i+=r.offsetX*a/l,e-=r.offsetY*s/c,a*=r.width/l,s*=r.height/c}let o=this.filmOffset;o!==0&&(i+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+a,e,e-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xn=class extends xi{constructor(t=-1,e=1,s=1,a=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=a,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,a,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=a,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2,i=s-t,r=s+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,r=i+c*this.view.width,o-=p*this.view.offsetY,l=o-p*this.view.height}this.projectionMatrix.makeOrthographic(i,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ac=class extends so{constructor(){super(new Xn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yi=class extends fi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ma=-90,fa=1,Ta=class extends Pe{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new as(ma,fa,t,e);a.layers=this.layers,this.add(a);let i=new as(ma,fa,t,e);i.layers=this.layers,this.add(i);let r=new as(ma,fa,t,e);r.layers=this.layers,this.add(r);let o=new as(ma,fa,t,e);o.layers=this.layers,this.add(o);let l=new as(ma,fa,t,e);l.layers=this.layers,this.add(l);let c=new as(ma,fa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[s,a,i,r,o,l]=e;for(let c of e)this.remove(c);if(t===vs)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,r,o,l,c,p]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(s,0,a),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(s,1,a),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(s,2,a),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(s,3,a),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(s,4,a),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),s.texture.mipmapsAutoUpdate=v,t.setRenderTarget(s,5,a),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(u,h,m),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}},no=class extends as{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},qn=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Zd.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Zd(){this._document.hidden===!1&&this.reset()}var Pc="\\[\\]\\.:\\/",Kd=new RegExp("["+Pc+"]","g"),Ic="[^"+Pc+"]",jd="[^"+Pc.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Ic),tm=/(WCOD+)?/.source.replace("WCOD",jd),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),nm=new RegExp("^"+Qd+tm+em+sm+"$"),am=["material","materials","bones","map"],ic=class{constructor(t,e,s){let a=s||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,a)}getValue(t,e){this.bind();let s=this._targetGroup.nCachedObjects_,a=this._bindings[s];a!==void 0&&a.getValue(t,e)}setValue(t,e){let s=this._bindings;for(let a=this._targetGroup.nCachedObjects_,i=s.length;a!==i;++a)s[a].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].unbind()}},ge=class n{constructor(t,e,s){this.path=e,this.parsedPath=s||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,s){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,s):new n(t,e,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(t){let e=nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},a=s.nodeName&&s.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let i=s.nodeName.substring(a+1);am.indexOf(i)!==-1&&(s.nodeName=s.nodeName.substring(0,a),s.objectName=i)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(e);if(s!==void 0)return s}if(t.children){let s=function(i){for(let r=0;r<i.length;r++){let o=i[r];if(o.name===e||o.uuid===e)return o;let l=s(o.children);if(l)return l}return null},a=s(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let s=this.resolvedProperty;for(let a=0,i=s.length;a!==i;++a)t[e++]=s[a]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let s=this.resolvedProperty;for(let a=0,i=s.length;a!==i;++a)s[a]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let s=this.resolvedProperty;for(let a=0,i=s.length;a!==i;++a)s[a]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let s=this.resolvedProperty;for(let a=0,i=s.length;a!==i;++a)s[a]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,s=e.objectName,a=e.propertyName,i=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=e.objectIndex;switch(s){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[a];if(r===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(i!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=ic;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var Aa=class{constructor(t=1,e=0,s=0){this.radius=t,this.phi=e,this.theta=s}set(t,e,s){return this.radius=t,this.phi=e,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,s){return this.radius=Math.sqrt(t*t+e*e+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Oc=class Oc{constructor(t,e,s,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,s,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let s=0;s<4;s++)this.elements[s]=t[s+e];return this}set(t,e,s,a){let i=this.elements;return i[0]=t,i[2]=e,i[1]=s,i[3]=a,this}};Oc.prototype.isMatrix2=!0;var rc=Oc;var sh=new P,br,jl,_i=class extends Pe{constructor(t=new P(0,0,1),e=new P(0,0,0),s=1,a=16776960,i=s*.2,r=i*.2){super(),this.type="ArrowHelper",br===void 0&&(br=new Se,br.setAttribute("position",new pe([0,0,0,0,1,0],3)),jl=new Vr(.5,1,5,1),jl.translate(0,-.5,0)),this.position.copy(e),this.line=new Gn(br,new vn({color:a,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Me(jl,new Hn({color:a,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(s,i,r)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{sh.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(sh,e)}}setLength(t,e=t*.2,s=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(s,e,s),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var vi=class extends Rs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Lc(n,t,e,s){let a=im(s);switch(e){case yc:return n*t;case vc:return n*t/a.components*a.byteLength;case ho:return n*t/a.components*a.byteLength;case An:return n*t*2/a.components*a.byteLength;case uo:return n*t*2/a.components*a.byteLength;case _c:return n*t*3/a.components*a.byteLength;case Ls:return n*t*4/a.components*a.byteLength;case mo:return n*t*4/a.components*a.byteLength;case Ri:case Pi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ii:case Li:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case go:case yo:return Math.max(n,16)*Math.max(t,8)/4;case fo:case xo:return Math.max(n,8)*Math.max(t,8)/2;case _o:case vo:case wo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:case Ni:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bo:case zo:case Ho:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Go:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Di:case Wo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(n){switch(n){case os:case mc:return{byteLength:1,components:1};case Ia:case fc:case Ye:return{byteLength:2,components:1};case co:case po:return{byteLength:2,components:4};case Ps:case lo:case Is:return{byteLength:4,components:1};case gc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uu(){let n=null,t=!1,e=null,s=null;function a(i,r){s=n.requestAnimationFrame(a),e(i,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(s=n.requestAnimationFrame(a),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){n=i}}}function om(n){let t=new WeakMap;function e(o,l){let c=o.array,p=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,p),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function s(o,l,c){let p=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,p);else{u.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<u.length;m++){let x=u[h],v=u[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++h,u[h]=v)}u.length=h+1;for(let m=0,x=u.length;m<x;m++){let v=u[m];n.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function i(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,o,l),c.version=o.version}}return{get:a,remove:i,update:r}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,rf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,of=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,_f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Yf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Rg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pg=`#define PHONG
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
}`,Ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Lg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Dg=`#define TOON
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
}`,Ug=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Fg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Bg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,zg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:pm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:dm,aomap_fragment:mm,aomap_pars_fragment:fm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:ym,beginnormal_vertex:_m,bsdfs:vm,iridescence_fragment:bm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Cm,color_pars_vertex:Rm,color_vertex:Pm,common:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Dm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:km,envmap_fragment:Bm,envmap_common_pars_fragment:zm,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Jm,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:sf,lights_phong_pars_fragment:nf,lights_physical_fragment:af,lights_physical_pars_fragment:rf,lights_fragment_begin:of,lights_fragment_maps:lf,lights_fragment_end:cf,lightprobes_pars_fragment:pf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:mf,map_fragment:ff,map_pars_fragment:gf,map_particle_fragment:xf,map_particle_pars_fragment:yf,metalnessmap_fragment:_f,metalnessmap_pars_fragment:vf,morphinstance_vertex:bf,morphcolor_vertex:wf,morphnormal_vertex:Sf,morphtarget_pars_vertex:Mf,morphtarget_vertex:Ef,normal_fragment_begin:Tf,normal_fragment_maps:Af,normal_pars_fragment:Cf,normal_pars_vertex:Rf,normal_vertex:Pf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Df,iridescence_pars_fragment:Uf,opaque_fragment:Ff,packing:Of,premultiplied_alpha_fragment:kf,project_vertex:Bf,dithering_fragment:zf,dithering_pars_fragment:Hf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:qf,shadowmask_pars_fragment:Yf,skinbase_vertex:$f,skinning_pars_vertex:Jf,skinning_vertex:Zf,skinnormal_vertex:Kf,specularmap_fragment:jf,specularmap_pars_fragment:Qf,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:sg,transmission_pars_fragment:ng,uv_pars_fragment:ag,uv_pars_vertex:ig,uv_vertex:rg,worldpos_vertex:og,background_vert:lg,background_frag:cg,backgroundCube_vert:pg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:dg,depth_vert:mg,depth_frag:fg,distance_vert:gg,distance_frag:xg,equirect_vert:yg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Sg,meshlambert_vert:Mg,meshlambert_frag:Eg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Cg,meshnormal_frag:Rg,meshphong_vert:Pg,meshphong_frag:Ig,meshphysical_vert:Lg,meshphysical_frag:Ng,meshtoon_vert:Dg,meshtoon_frag:Ug,points_vert:Fg,points_frag:Og,shadow_vert:kg,shadow_frag:Bg,sprite_vert:zg,sprite_frag:Hg},yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},zs={basic:{uniforms:es([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:es([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:es([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:es([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:es([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:es([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:es([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:es([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:es([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:es([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:es([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:es([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:es([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};zs.physical={uniforms:es([zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var qo={r:0,b:0,g:0},Gg=new me,du=new zt;du.set(-1,0,0,0,1,0,0,0,1);function Vg(n,t,e,s,a,i){let r=new Ft(0),o=a===!0?0:1,l,c,p=null,u=0,h=null;function m(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let S=b.backgroundBlurriness>0;A=t.get(A,S)}return A}function x(b){let A=!1,S=m(b);S===null?f(r,o):S&&S.isColor&&(f(S,1),A=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,i):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,A){let S=m(A);S&&S.isCubeTexture?(c===void 0&&(c=new Me(new Sa(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Kn(zs.backgroundCube.uniforms),vertexShader:zs.backgroundCube.vertexShader,fragmentShader:zs.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(du),c.material.toneMapped=$t.getTransfer(S.colorSpace)!==ee,(p!==S||u!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,p=S,u=S.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Me(new ui(2,2),new xe({name:"BackgroundMaterial",uniforms:Kn(zs.background.uniforms),vertexShader:zs.background.vertexShader,fragmentShader:zs.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=$t.getTransfer(S.colorSpace)!==ee,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||u!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,p=S,u=S.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,A){b.getRGB(qo,Rc(n)),e.buffers.color.setClear(qo.r,qo.g,qo.b,A,i)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,A=1){r.set(b),o=A,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(r,o)},render:x,addToRenderList:v,dispose:d}}function Wg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},a=h(null),i=a,r=!1;function o(D,F,V,R,W){let Y=!1,H=u(D,R,V,F);i!==H&&(i=H,c(i.object)),Y=m(D,R,V,W),Y&&x(D,R,V,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,S(D,F,V,R),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function p(D){return n.deleteVertexArray(D)}function u(D,F,V,R){let W=R.wireframe===!0,Y=s[F.id];Y===void 0&&(Y={},s[F.id]=Y);let H=D.isInstancedMesh===!0?D.id:0,et=Y[H];et===void 0&&(et={},Y[H]=et);let X=et[V.id];X===void 0&&(X={},et[V.id]=X);let j=X[W];return j===void 0&&(j=h(l()),X[W]=j),j}function h(D){let F=[],V=[],R=[];for(let W=0;W<e;W++)F[W]=0,V[W]=0,R[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:R,object:D,attributes:{},index:null}}function m(D,F,V,R){let W=i.attributes,Y=F.attributes,H=0,et=V.getAttributes();for(let X in et)if(et[X].location>=0){let tt=W[X],vt=Y[X];if(vt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor)),tt===void 0||tt.attribute!==vt||vt&&tt.data!==vt.data)return!0;H++}return i.attributesNum!==H||i.index!==R}function x(D,F,V,R){let W={},Y=F.attributes,H=0,et=V.getAttributes();for(let X in et)if(et[X].location>=0){let tt=Y[X];tt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let vt={};vt.attribute=tt,tt&&tt.data&&(vt.data=tt.data),W[X]=vt,H++}i.attributes=W,i.attributesNum=H,i.index=R}function v(){let D=i.newAttributes;for(let F=0,V=D.length;F<V;F++)D[F]=0}function f(D){d(D,0)}function d(D,F){let V=i.newAttributes,R=i.enabledAttributes,W=i.attributeDivisors;V[D]=1,R[D]===0&&(n.enableVertexAttribArray(D),R[D]=1),W[D]!==F&&(n.vertexAttribDivisor(D,F),W[D]=F)}function b(){let D=i.newAttributes,F=i.enabledAttributes;for(let V=0,R=F.length;V<R;V++)F[V]!==D[V]&&(n.disableVertexAttribArray(V),F[V]=0)}function A(D,F,V,R,W,Y,H){H===!0?n.vertexAttribIPointer(D,F,V,W,Y):n.vertexAttribPointer(D,F,V,R,W,Y)}function S(D,F,V,R){v();let W=R.attributes,Y=V.getAttributes(),H=F.defaultAttributeValues;for(let et in Y){let X=Y[et];if(X.location>=0){let j=W[et];if(j===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let tt=j.normalized,vt=j.itemSize,Lt=t.get(j);if(Lt===void 0)continue;let B=Lt.buffer,at=Lt.type,ht=Lt.bytesPerElement,St=at===n.INT||at===n.UNSIGNED_INT||j.gpuType===lo;if(j.isInterleavedBufferAttribute){let ft=j.data,kt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,ie=j.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let It=0;It<X.locationSize;It++)d(X.location+It,ft.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let It=0;It<X.locationSize;It++)f(X.location+It);n.bindBuffer(n.ARRAY_BUFFER,B);for(let It=0;It<X.locationSize;It++)A(X.location+It,vt/X.locationSize,at,tt,kt*ht,(ie+vt/X.locationSize*It)*ht,St)}else{if(j.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)d(X.location+ft,j.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ft=0;ft<X.locationSize;ft++)f(X.location+ft);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ft=0;ft<X.locationSize;ft++)A(X.location+ft,vt/X.locationSize,at,tt,vt*ht,vt/X.locationSize*ft*ht,St)}}else if(H!==void 0){let tt=H[et];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(X.location,tt);break;case 3:n.vertexAttrib3fv(X.location,tt);break;case 4:n.vertexAttrib4fv(X.location,tt);break;default:n.vertexAttrib1fv(X.location,tt)}}}}b()}function T(){U();for(let D in s){let F=s[D];for(let V in F){let R=F[V];for(let W in R){let Y=R[W];for(let H in Y)p(Y[H].object),delete Y[H];delete R[W]}}delete s[D]}}function E(D){if(s[D.id]===void 0)return;let F=s[D.id];for(let V in F){let R=F[V];for(let W in R){let Y=R[W];for(let H in Y)p(Y[H].object),delete Y[H];delete R[W]}}delete s[D.id]}function g(D){for(let F in s){let V=s[F];for(let R in V){let W=V[R];if(W[D.id]===void 0)continue;let Y=W[D.id];for(let H in Y)p(Y[H].object),delete Y[H];delete W[D.id]}}}function w(D){for(let F in s){let V=s[F],R=D.isInstancedMesh===!0?D.id:0,W=V[R];if(W!==void 0){for(let Y in W){let H=W[Y];for(let et in H)p(H[et].object),delete H[et];delete W[Y]}delete V[R],Object.keys(V).length===0&&delete s[F]}}}function U(){I(),r=!0,i!==a&&(i=a,c(i.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:f,disableUnusedAttributes:b}}function Xg(n,t,e){let s;function a(l){s=l}function i(l,c){n.drawArrays(s,l,c),e.update(c,s,1)}function r(l,c,p){p!==0&&(n.drawArraysInstanced(s,l,c,p),e.update(c,s,p))}function o(l,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,p);let h=0;for(let m=0;m<p;m++)h+=c[m];e.update(h,s,1)}this.setMode=a,this.render=i,this.renderInstances=r,this.renderMultiDraw=o}function qg(n,t,e,s){let a;function i(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");a=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(g){return!(g!==Ls&&s.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==os&&g!==Is&&!w&&s.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(Nt("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:T,samples:E}}function Yg(n){let t=this,e=null,s=0,a=!1,i=!1,r=new ts,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||s!==0||a;return a=h,s=u.length,m},this.beginShadows=function(){i=!0,p(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,h){e=p(u,h,0)},this.setState=function(u,h,m){let x=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,d=n.get(u);if(!a||x===null||x.length===0||i&&!f)i?p(null):c();else{let b=i?0:s,A=b*4,S=d.clippingState||null;l.value=S,S=p(x,h,A,m);for(let T=0;T!==A;++T)S[T]=e[T];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function p(u,h,m,x){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,x!==!0||f===null){let d=m+v*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<d)&&(f=new Float32Array(d));for(let A=0,S=m;A!==v;++A,S+=4)r.copy(u[A]).applyMatrix4(b,o),r.normal.toArray(f,S),f[S+3]=r.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var Oi=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},a=[s,s,s,s,s,s];this.texture=new li(a),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Sa(5,5,5),i=new xe({name:"CubemapFromEquirect",uniforms:Kn(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:qe,blending:tn});i.uniforms.tEquirect.value=e;let r=new Me(a,i),o=e.minFilter;return e.minFilter===sn&&(e.minFilter=is),new Ta(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,s=!0,a=!0){let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,a);t.setRenderTarget(i)}},Xh=256,$g=3,Jg=20,mu=256,fu=16,Zg=3,Kg=new P,jg=new Ft,$o=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new Me(new Sa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,s=.1,a=100,i={}){let{size:r=256,position:o=Kg}=i,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(jg));let f=new Ta(s,a,p);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=x,t.background=v,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xh,Ac(t))}_fromTexture(t,e){t.mapping===Jn||t.mapping===Pa?this._setSize(t.image.length===0?Xh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let s=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){let t=this._cubeSize,e=qh(t,!1,!1),s=Math.log2(t)-$g;for(let a=0;a<=s;a++)e.texture.mipmaps.push({width:t>>a,height:t>>a});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==e||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=qh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,s){let a=this._boxMesh,i=this._cubeCamera;a.material=s,i.renderTarget=t,i.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),i.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Jn||t.mapping===Pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qg(),this._integrationMaterial=t0());let e=this._cubeSize,s=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/fu);for(let r=0;r<=s;r++){let o=n.lodToRoughness(r,s);if(r>s-Zg)i.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mu*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e0());let s=this._blurMaterial,a=s.uniforms,i=this._sourceTarget;a.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,a.envMap.value=i.texture,this._renderCube(t,0,s),a.envMap.value=t.texture,this._renderCube(i,0,s)}};function qh(n,t,e){return new Oi(n,{minFilter:sn,generateMipmaps:t,type:Ye,colorSpace:Qa,depthBuffer:e})}function ki(n,t,e){return new xe({name:n,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:qe,blending:tn,depthTest:!1,depthWrite:!1})}function Qg(){return ki("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t0(){return ki("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e0(){return ki("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Yh(){return ki("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $h(){return ki("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s0(n){let t=new WeakMap,e=new WeakMap,s=null;function a(h,m=!1){return h==null?null:m?r(h):i(h)}function i(h){if(h&&h.isTexture){let m=h.mapping;if(m===io||m===ro)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let v=new Oi(x.height);return v.fromEquirectangularTexture(n,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===io||m===ro,v=m===Jn||m===Pa;if(x||v){let f=e.get(h),d=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return s===null&&(s=new $o(n)),f=x?s.fromEquirectangular(h,f):s.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let b=h.image;return x&&b&&b.height>0||v&&b&&l(b)?(s===null&&(s=new $o(n)),f=x?s.fromEquirectangular(h):s.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",p),f.texture):null}}}return h}function o(h,m){return m===io?h.mapping=Jn:m===ro&&(h.mapping=Pa),h}function l(h){let m=0,x=6;for(let v=0;v<x;v++)h[v]!==void 0&&m++;return m===x}function c(h){let m=h.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(h){let m=h.target;m.removeEventListener("dispose",p);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:a,dispose:u}}function n0(n){let t={};function e(s){if(t[s]!==void 0)return t[s];let a=n.getExtension(s);return t[s]=a,a}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){let a=e(s);return a===null&&Ja("WebGLRenderer: "+s+" extension not supported."),a}}}function a0(n,t,e,s){let a={},i=new WeakMap,r=new FinalizationRegistry(x=>delete a[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete a[x.id],r.unregister(x);let v=i.get(x);v&&(t.remove(v),i.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return a[v.id]!==void 0||(v.addEventListener("dispose",o),a[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function p(x){let v=x.attributes;for(let f in v)t.update(v[f],n.ARRAY_BUFFER)}function u(x){let v=x.index,f=x.attributes.position,d=0;if(f===void 0)return;let b=v!==null?v.array.length:f.array.length/3-1,A=f.count>=65535?ri:ii,S=new A(Math.ceil(b/3)*6,1),T=S.array;if(v!==null){let g=v.array;d=v.version;for(let w=0,U=0;w<b;w+=3){let I=g[w+0],D=g[w+1],F=g[w+2];T[U++]=I,T[U++]=D,T[U++]=D,T[U++]=F,T[U++]=F,T[U++]=I}}else{d=f.version;for(let g=0,w=0;g<b;g+=3){let U=g+0,I=g+1,D=g+2;T[w++]=U,T[w++]=I,T[w++]=I,T[w++]=D,T[w++]=D,T[w++]=U}}S.version=d;let E=i.get(x);E&&t.remove(E),i.set(x,S)}function h(x){let v=i.get(x);if(v){let f=x.index;f!==null&&v.version<f.version&&u(x)}else u(x);return i.get(x)}function m(){for(let x in a){let v=a[x].deref();v!==void 0&&l(v)}}return{get:c,update:p,getWireframeAttribute:h,dispose:m}}function i0(n,t,e){let s;function a(u){s=u}let i,r;function o(u){i=u.type,r=u.bytesPerElement}function l(u,h){n.drawElements(s,h,i,u*r),e.update(h,s,1)}function c(u,h,m){m!==0&&(n.drawElementsInstanced(s,h,i,u*r,m),e.update(h,s,m))}function p(u,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,h,0,i,u,0,m);let v=0;for(let f=0;f<m;f++)v+=h[f];e.update(v,s,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function r0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(i,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(i/3);break;case n.LINES:e.lines+=o*(i/2);break;case n.LINE_STRIP:e.lines+=o*(i-1);break;case n.LINE_LOOP:e.lines+=o*i;break;case n.POINTS:e.points+=o*i;break;default:Bt("WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:s}}function o0(n,t,e){let s=new WeakMap,a=new be;function i(r,o,l){let c=r.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=p!==void 0?p.length:0,h=s.get(o);if(h===void 0||h.count!==u){let U=function(){g.dispose(),s.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;m===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let S=o.attributes.position.count*A,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*T*4*u),g=new si(E,S,T,u);g.type=Is,g.needsUpdate=!0;let w=A*4;for(let I=0;I<u;I++){let D=f[I],F=d[I],V=b[I],R=S*T*4*I;for(let W=0;W<D.count;W++){let Y=W*w;m===!0&&(a.fromBufferAttribute(D,W),E[R+Y+0]=a.x,E[R+Y+1]=a.y,E[R+Y+2]=a.z,E[R+Y+3]=0),x===!0&&(a.fromBufferAttribute(F,W),E[R+Y+4]=a.x,E[R+Y+5]=a.y,E[R+Y+6]=a.z,E[R+Y+7]=0),v===!0&&(a.fromBufferAttribute(V,W),E[R+Y+8]=a.x,E[R+Y+9]=a.y,E[R+Y+10]=a.z,E[R+Y+11]=V.itemSize===4?a.w:1)}}h={count:u,texture:g,size:new Tt(S,T)},s.set(o,h),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:i}}function l0(n,t,e,s,a){let i=new WeakMap;function r(c){let p=a.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==p&&(t.update(h),i.set(h,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==p&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),i.set(c,p))),c.isSkinnedMesh){let m=c.skeleton;i.get(m)!==p&&(m.update(),i.set(m,p))}return h}function o(){i=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),s.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:r,dispose:o}}var c0={[wi]:"LINEAR_TONE_MAPPING",[Si]:"REINHARD_TONE_MAPPING",[Mi]:"CINEON_TONE_MAPPING",[$n]:"ACES_FILMIC_TONE_MAPPING",[Ti]:"AGX_TONE_MAPPING",[Ai]:"NEUTRAL_TONE_MAPPING",[Ei]:"CUSTOM_TONE_MAPPING"};function p0(n,t,e,s,a,i){let r=new Re(t,e,{type:n,depthBuffer:a,stencilBuffer:i,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,p=new Se;p.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new pe([0,2,0,0,2,0],2));let u=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Me(p,u),m=new Xn(-1,1,1,-1,0,1),x=null,v=null,f=!1,d,b=null,A=[],S=!1;this.setSize=function(T,E){r.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let g=0;g<A.length;g++){let w=A[g];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){A=T,S=A.length>0&&A[0].isRenderPass===!0;let E=r.width,g=r.height;A.length>0&&o===null&&(o=new Re(E,g,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),l=new Re(E,g,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let w=a===!0&&A.some(U=>U.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&c===null&&(c=new Qs(E,g),i===!0&&(c.format=nn,c.type=Zn)),r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let U=0;U<A.length;U++){let I=A[U];I.setSize&&I.setSize(E,g),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,E){if(f||T.toneMapping===ks&&A.length===0)return!1;if(b=E,E!==null){let g=E.width,w=E.height;(r.width!==g||r.height!==w)&&this.setSize(g,w)}return S===!1&&T.setRenderTarget(r),d=T.toneMapping,T.toneMapping=ks,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=d,f=!0;let g=r,w=o;for(let U=0;U<A.length;U++){let I=A[U];I.enabled!==!1&&(I.render(T,w,g,E),I.needsSwap!==!1&&(g=w,w=w===o?l:o))}if(x!==T.outputColorSpace||v!==T.toneMapping){x=T.outputColorSpace,v=T.toneMapping,u.defines={},$t.getTransfer(x)===ee&&(u.defines.SRGB_TRANSFER="");let U=c0[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,T.setRenderTarget(b),T.render(h,m),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),p.dispose(),u.dispose()}}var gu=new Xe,xu=new Qs(1,1),yu=new pi(1),_u=new si,vu=new Fr,bu=new li,Jh=[],Zh=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function Da(n,t,e){let s=n[0];if(s<=0||s>0)return n;let a=t*e,i=Jh[a];if(i===void 0&&(i=new Float32Array(a),Jh[a]=i),t!==0){s.toArray(i,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(i,o)}return i}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,s=n.length;e<s;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,s=t.length;e<s;e++)n[e]=t[e]}function Zo(n,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let s=0;s!==t;++s)e[s]=n.allocateTextureUnit();return e}function h0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function d0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function m0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function f0(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,s))return;Qh.set(s),n.uniformMatrix2fv(this.addr,!1,Qh),Le(e,s)}}function g0(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,s))return;jh.set(s),n.uniformMatrix3fv(this.addr,!1,jh),Le(e,s)}}function x0(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,s))return;Kh.set(s),n.uniformMatrix4fv(this.addr,!1,Kh),Le(e,s)}}function y0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function b0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function w0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function M0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function E0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function Ko(n){return n.version===0&&(n.compareFunction=Sc,n.needsUpdate=!0),n}function T0(n,t,e){let s=this.cache,a=e.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a);let i;this.type===n.SAMPLER_2D_SHADOW?i=Ko(xu):i=gu,e.setTexture2D(t||i,a)}function A0(n,t,e){let s=this.cache,a=e.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a),e.setTexture3D(t||vu,a)}function C0(n,t,e){let s=this.cache,a=e.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a);let i;this.type===n.SAMPLER_CUBE_SHADOW?i=Ko(yu):i=bu,e.setTextureCube(t||i,a)}function R0(n,t,e){let s=this.cache,a=e.allocateTextureUnit();s[0]!==a&&(n.uniform1i(this.addr,a),s[0]=a),e.setTexture2DArray(t||_u,a)}function P0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return m0;case 35674:return f0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return y0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return b0;case 5125:return w0;case 36294:return S0;case 36295:return M0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}function I0(n,t){n.uniform1fv(this.addr,t)}function L0(n,t){let e=Da(t,this.size,2);n.uniform2fv(this.addr,e)}function N0(n,t){let e=Da(t,this.size,3);n.uniform3fv(this.addr,e)}function D0(n,t){let e=Da(t,this.size,4);n.uniform4fv(this.addr,e)}function U0(n,t){let e=Da(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function F0(n,t){let e=Da(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function O0(n,t){let e=Da(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k0(n,t){n.uniform1iv(this.addr,t)}function B0(n,t){n.uniform2iv(this.addr,t)}function z0(n,t){n.uniform3iv(this.addr,t)}function H0(n,t){n.uniform4iv(this.addr,t)}function G0(n,t){n.uniform1uiv(this.addr,t)}function V0(n,t){n.uniform2uiv(this.addr,t)}function W0(n,t){n.uniform3uiv(this.addr,t)}function X0(n,t){n.uniform4uiv(this.addr,t)}function q0(n,t,e){let s=this.cache,a=t.length,i=Zo(e,a);Ie(s,i)||(n.uniform1iv(this.addr,i),Le(s,i));let r;this.type===n.SAMPLER_2D_SHADOW?r=Ko(xu):r=gu;for(let o=0;o!==a;++o)e.setTexture2D(t[o]||r,i[o])}function Y0(n,t,e){let s=this.cache,a=t.length,i=Zo(e,a);Ie(s,i)||(n.uniform1iv(this.addr,i),Le(s,i));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||vu,i[r])}function $0(n,t,e){let s=this.cache,a=t.length,i=Zo(e,a);Ie(s,i)||(n.uniform1iv(this.addr,i),Le(s,i));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ko(yu):r=bu;for(let o=0;o!==a;++o)e.setTextureCube(t[o]||r,i[o])}function J0(n,t,e){let s=this.cache,a=t.length,i=Zo(e,a);Ie(s,i)||(n.uniform1iv(this.addr,i),Le(s,i));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||_u,i[r])}function Z0(n){switch(n){case 5126:return I0;case 35664:return L0;case 35665:return N0;case 35666:return D0;case 35674:return U0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return k0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return H0;case 5125:return G0;case 36294:return V0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return J0}}var zc=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=P0(e.type)}},Hc=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z0(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){let a=this.seq;for(let i=0,r=a.length;i!==r;++i){let o=a[i];o.setValue(t,e[o.id],s)}}},kc=/(\w+)(\])?(\[|\.)?/g;function tu(n,t){n.seq.push(t),n.map[t.id]=t}function K0(n,t,e){let s=n.name,a=s.length;for(kc.lastIndex=0;;){let i=kc.exec(s),r=kc.lastIndex,o=i[1],l=i[2]==="]",c=i[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){tu(e,c===void 0?new zc(o,n,t):new Hc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Gc(o),tu(e,u)),e=u}}}var Na=class{constructor(t,e){this.seq=[],this.map={};let s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);K0(o,l,this)}let a=[],i=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(r):i.push(r);a.length>0&&(this.seq=a.concat(i))}setValue(t,e,s,a){let i=this.map[e];i!==void 0&&i.setValue(t,s,a)}setOptional(t,e,s){let a=e[s];a!==void 0&&this.setValue(t,s,a)}static upload(t,e,s,a){for(let i=0,r=e.length;i!==r;++i){let o=e[i],l=s[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){let s=[];for(let a=0,i=t.length;a!==i;++a){let r=t[a];r.id in e&&s.push(r)}return s}};function eu(n,t,e){let s=n.createShader(t);return n.shaderSource(s,e),n.compileShader(s),s}var j0=37297,Q0=0;function tx(n,t){let e=n.split(`
`),s=[],a=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=a;r<i;r++){let o=r+1;s.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return s.join(`
`)}var su=new zt;function ex(n){$t._getMatrix(su,$t.workingColorSpace,n);let t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(n)){case ti:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nu(n,t,e){let s=n.getShaderParameter(t,n.COMPILE_STATUS),i=(n.getShaderInfoLog(t)||"").trim();if(s&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+tx(n.getShaderSource(t),o)}else return i}function sx(n,t){let e=ex(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nx={[wi]:"Linear",[Si]:"Reinhard",[Mi]:"Cineon",[$n]:"ACESFilmic",[Ti]:"AgX",[Ai]:"Neutral",[Ei]:"Custom"};function ax(n,t){let e=nx[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new P;function ix(){$t.getLuminanceCoefficients(Yo);let n=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fi).join(`
`)}function ox(n){let t=[];for(let e in n){let s=n[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function lx(n,t){let e={},s=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){let i=n.getActiveAttrib(t,a),r=i.name,o=1;i.type===n.FLOAT_MAT2&&(o=2),i.type===n.FLOAT_MAT3&&(o=3),i.type===n.FLOAT_MAT4&&(o=4),e[r]={type:i.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function Fi(n){return n!==""}function au(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(n){return n.replace(cx,px)}function px(n,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vc(e)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(n){return n.replace(hx,ux)}function ux(n,t,e,s){let a="";for(let i=parseInt(t);i<parseInt(e);i++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return a}function ou(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dx={[bi]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function mx(n){return dx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fx={[Pa]:"ENVMAP_MODE_REFRACTION"};function gx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xx={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[Eh]:"ENVMAP_BLENDING_ADD"};function yx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xx[n.combine]||"ENVMAP_BLENDING_NONE"}function _x(n,t,e,s){let a=n.getContext(),i=e.defines,r=e.vertexShader,o=e.fragmentShader,l=mx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=gx(e),u=yx(e),h=rx(e),m=ox(i),x=a.createProgram(),v,f,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fi).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fi).join(`
`),f.length>0&&(f+=`
`)):(v=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fi).join(`
`),f=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ks?"#define TONE_MAPPING":"",e.toneMapping!==ks?qt.tonemapping_pars_fragment:"",e.toneMapping!==ks?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fi).join(`
`)),r=Vc(r),r=au(r,e),r=iu(r,e),o=Vc(o),o=au(o,e),o=iu(o,e),r=ru(r),o=ru(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=d+v+r,A=d+f+o,S=eu(a,a.VERTEX_SHADER,b),T=eu(a,a.FRAGMENT_SHADER,A);a.attachShader(x,S),a.attachShader(x,T),e.index0AttributeName!==void 0?a.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let D=a.getProgramInfoLog(x)||"",F=a.getShaderInfoLog(S)||"",V=a.getShaderInfoLog(T)||"",R=D.trim(),W=F.trim(),Y=V.trim(),H=!0,et=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,x,S,T);else{let X=nu(a,S,"vertex"),j=nu(a,T,"fragment");Bt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+X+`
`+j)}else R!==""?Nt("WebGLProgram: Program Info Log:",R):(W===""||Y==="")&&(et=!1);et&&(I.diagnostics={runnable:H,programLog:R,vertexShader:{log:W,prefix:v},fragmentShader:{log:Y,prefix:f}})}a.deleteShader(S),a.deleteShader(T),g=new Na(a,x),w=lx(a,x)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=a.getProgramParameter(x,j0)),U},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var vx=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,s){let a=this._getShaderCacheForMaterial(t);return a.has(e)===!1&&(a.add(e),e.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){let e=this.shaderCache,s=e.get(t);return s===void 0&&(s=new Xc(t),e.set(t,s)),s}},Xc=class{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}};function bx(n){return n===An||n===Ni||n===Di}function wx(n,t,e,s,a,i){let r=new ni,o=new Wc,l=new Set,c=[],p=new Map,u=s.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,w,U,I,D,F){let V=I.fog,R=D.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||W,Y),et=h[g.type],X=s.precision;g.precision!==null&&(X=s.getMaxPrecision(g.precision),X!==g.precision&&Nt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let j=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,tt=j!==void 0?j.length:0,vt=0;R.morphAttributes.position!==void 0&&(vt=1),R.morphAttributes.normal!==void 0&&(vt=2),R.morphAttributes.color!==void 0&&(vt=3);let Lt,B,at,ht;if(et){let xt=zs[et];Lt=xt.vertexShader,B=xt.fragmentShader}else{Lt=g.vertexShader,B=g.fragmentShader;let xt=o.getVertexShaderStage(g),oe=o.getFragmentShaderStage(g);o.update(g,xt,oe),at=xt.id,ht=oe.id}let St=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,ie=D.isBatchedMesh===!0,It=!!g.map,Qt=!!g.matcap,re=!!H,Yt=re&&H.isPMREMTexture===!0,rt=!!g.aoMap,Dt=!!g.lightMap,ye=!!g.bumpMap&&g.wireframe===!1,jt=!!g.normalMap,De=!!g.displacementMap,fe=!!g.emissiveMap,$e=!!g.metalnessMap,Je=!!g.roughnessMap,ps=g.anisotropy>0,N=g.clearcoat>0,xs=g.diffuseRoughness>0,_e=g.dispersion>0,ve=g.retroreflectivity>0,gt=g.iridescence>0,Ce=g.sheen>0,Ut=g.transmission>0,Ht=ps&&!!g.anisotropyMap,M=N&&!!g.clearcoatMap,y=N&&!!g.clearcoatNormalMap,k=N&&!!g.clearcoatRoughnessMap,st=xs&&!!g.diffuseRoughnessMap,Q=gt&&!!g.iridescenceMap,ot=gt&&!!g.iridescenceThicknessMap,dt=Ce&&!!g.sheenColorMap,J=Ce&&!!g.sheenRoughnessMap,Z=!!g.specularMap,ct=!!g.specularColorMap,C=!!g.specularIntensityMap,K=Ut&&!!g.transmissionMap,$=Ut&&!!g.thicknessMap,pt=!!g.gradientMap,it=!!g.alphaMap,lt=g.alphaTest>0,Ct=!!g.alphaHash,Xt=!!g.extensions,nt=ks;g.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(nt=n.toneMapping);let Pt=Yt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Wt={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:Lt,fragmentShader:B,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:ie,batchingColor:ie&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:It,matcap:Qt,envMap:re,envMapMode:re&&H.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Pt.length-1:null,envMapSize:Yt?Pt[0].width:null,aoMap:rt,lightMap:Dt,bumpMap:ye,normalMap:jt,displacementMap:De,emissiveMap:fe,normalMapObjectSpace:jt&&g.normalMapType===Ch,normalMapTangentSpace:jt&&g.normalMapType===Xo,packedNormalMap:jt&&g.normalMapType===Xo&&bx(g.normalMap.format),metalnessMap:$e,roughnessMap:Je,anisotropy:ps,anisotropyMap:Ht,clearcoat:N,clearcoatMap:M,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:xs,diffuseRoughnessMap:st,dispersion:_e,retroreflection:ve,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Ce,sheenColorMap:dt,sheenRoughnessMap:J,specularMap:Z,specularColorMap:ct,specularIntensityMap:C,transmission:Ut,transmissionMap:K,thicknessMap:$,gradientMap:pt,opaque:g.transparent===!1&&g.blending===Ra&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:lt,alphaHash:Ct,combine:g.combine,mapUv:It&&m(g.map.channel),aoMapUv:rt&&m(g.aoMap.channel),lightMapUv:Dt&&m(g.lightMap.channel),bumpMapUv:ye&&m(g.bumpMap.channel),normalMapUv:jt&&m(g.normalMap.channel),displacementMapUv:De&&m(g.displacementMap.channel),emissiveMapUv:fe&&m(g.emissiveMap.channel),metalnessMapUv:$e&&m(g.metalnessMap.channel),roughnessMapUv:Je&&m(g.roughnessMap.channel),anisotropyMapUv:Ht&&m(g.anisotropyMap.channel),clearcoatMapUv:M&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(g.sheenRoughnessMap.channel),specularMapUv:Z&&m(g.specularMap.channel),specularColorMapUv:ct&&m(g.specularColorMap.channel),specularIntensityMapUv:C&&m(g.specularIntensityMap.channel),transmissionMapUv:K&&m(g.transmissionMap.channel),thicknessMapUv:$&&m(g.thicknessMap.channel),alphaMapUv:it&&m(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(jt||ps),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(It||it),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&jt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(xt=>xt.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:It&&g.map.isVideoTexture===!0&&$t.getTransfer(g.map.colorSpace)===ee,decodeVideoTextureEmissive:fe&&g.emissiveMap.isVideoTexture===!0&&$t.getTransfer(g.emissiveMap.colorSpace)===ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===rs,flipSided:g.side===qe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&g.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function v(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)w.push(U),w.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(f(w,g),d(w,g),w.push(n.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function f(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function d(g,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function b(g){let w=h[g.type],U;if(w){let I=zs[w];U=an.clone(I.uniforms)}else U=g.uniforms;return U}function A(g,w){let U=p.get(w);return U!==void 0?++U.usedTimes:(U=new _x(n,w,g,a),c.push(U),p.set(w,U)),U}function S(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),p.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:E}}function Sx(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function s(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function i(){n=new WeakMap}return{has:t,get:e,remove:s,update:a,dispose:i}}function Mx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function lu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cu(){let n=[],t=0,e=[],s=[],a=[];function i(){t=0,e.length=0,s.length=0,a.length=0}function r(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,v,f,d){let b=n[t];return b===void 0?(b={id:h.id,object:h,geometry:m,material:x,materialVariant:r(h),groupOrder:v,renderOrder:h.renderOrder,z:f,group:d},n[t]=b):(b.id=h.id,b.object=h,b.geometry=m,b.material=x,b.materialVariant=r(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=f,b.group=d),t++,b}function l(h,m,x,v,f,d,b){b.reversedDepth===!0&&(f=-f);let A=o(h,m,x,v,f,d);x.transmission>0?s.push(A):x.transparent===!0?a.push(A):e.push(A)}function c(h,m,x,v,f,d){let b=o(h,m,x,v,f,d);x.transmission>0?s.unshift(b):x.transparent===!0?a.unshift(b):e.unshift(b)}function p(h,m){e.length>1&&e.sort(h||Mx),s.length>1&&s.sort(m||lu),a.length>1&&a.sort(m||lu)}function u(){for(let h=t,m=n.length;h<m;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:s,transparent:a,init:i,push:l,unshift:c,finish:u,sort:p}}function Ex(){let n=new WeakMap;function t(s,a){let i=n.get(s),r;return i===void 0?(r=new cu,n.set(s,[r])):a>=i.length?(r=new cu,i.push(r)):r=i[a],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Cx=0;function Rx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Px(n){let t=new Tx,e=Ax(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new P);let a=new P,i=new me,r=new me;function o(c){let p=0,u=0,h=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let m=0,x=0,v=0,f=0,d=0,b=0,A=0,S=0,T=0,E=0,g=0,w=0,U=0,I=0;c.sort(Rx);for(let F=0,V=c.length;F<V;F++){let R=c[F],W=R.color,Y=R.intensity,H=R.distance,et=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===An?et=R.shadow.map.texture:et=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)p+=W.r*Y,u+=W.g*Y,h+=W.b*Y;else if(R.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(R.sh.coefficients[X],Y);I++}else if(R.isSunLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,tt=e.get(R);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),s.sunShadow[x]=tt,s.sunShadowMap[x]=et;let vt=j.getViewportCount();for(let Lt=0;Lt<vt;Lt++)s.sunShadowMatrix[v+Lt]=j.getMatrix(Lt),s.sunShadowCascade[v+Lt]=j._cascadeData[Lt];v+=vt,x++}s.sun[m]=X,m++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,tt=e.get(R);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,s.directionalShadow[f]=tt,s.directionalShadowMap[f]=et,s.directionalShadowMatrix[f]=R.shadow.matrix,T++}s.directional[f]=X,f++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(W).multiplyScalar(Y),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,s.spot[b]=X;let j=R.shadow;if(R.map&&(s.spotLightMap[w]=R.map,w++,j.updateMatrices(R),R.castShadow&&U++),s.spotLightMatrix[b]=j.matrix,R.castShadow){let tt=e.get(R);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,s.spotShadow[b]=tt,s.spotShadowMap[b]=et,g++}b++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(W).multiplyScalar(Y),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),s.rectArea[A]=X,A++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let j=R.shadow,tt=e.get(R);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,tt.shadowCameraNear=j.camera.near,tt.shadowCameraFar=j.camera.far,s.pointShadow[d]=tt,s.pointShadowMap[d]=et,s.pointShadowMatrix[d]=R.shadow.matrix,E++}s.point[d]=X,d++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(Y),X.groundColor.copy(R.groundColor).multiplyScalar(Y),s.hemi[S]=X,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_FLOAT_1,s.rectAreaLTC2=yt.LTC_FLOAT_2):(s.rectAreaLTC1=yt.LTC_HALF_1,s.rectAreaLTC2=yt.LTC_HALF_2)),s.ambient[0]=p,s.ambient[1]=u,s.ambient[2]=h;let D=s.hash;(D.sunLength!==m||D.directionalLength!==f||D.pointLength!==d||D.spotLength!==b||D.rectAreaLength!==A||D.hemiLength!==S||D.numSunShadows!==x||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==g||D.numSpotMaps!==w||D.numLightProbes!==I)&&(s.sun.length=m,s.directional.length=f,s.spot.length=b,s.rectArea.length=A,s.point.length=d,s.hemi.length=S,s.sunShadow.length=x,s.sunShadowMap.length=x,s.sunShadowMatrix.length=v,s.sunShadowCascade.length=v,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.directionalShadowMatrix.length=T,s.pointShadow.length=E,s.pointShadowMap.length=E,s.pointShadowMatrix.length=E,s.spotShadow.length=g,s.spotShadowMap.length=g,s.spotLightMatrix.length=g+w-U,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=I,D.sunLength=m,D.directionalLength=f,D.pointLength=d,D.spotLength=b,D.rectAreaLength=A,D.hemiLength=S,D.numSunShadows=x,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=g,D.numSpotMaps=w,D.numLightProbes=I,s.version=Cx++)}function l(c,p){let u=0,h=0,m=0,x=0,v=0,f=0,d=p.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let T=s.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(d),u++}else if(S.isDirectionalLight){let T=s.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(d),h++}else if(S.isSpotLight){let T=s.spot[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(d),x++}else if(S.isRectAreaLight){let T=s.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),r.identity(),i.copy(S.matrixWorld),i.premultiply(d),r.extractRotation(i),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){let T=s.point[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let T=s.hemi[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(d),f++}}}return{setup:o,setupView:l,state:s}}function pu(n){let t=new Px(n),e=[],s=[],a=[];function i(u){p.camera=u,e.length=0,s.length=0,a.length=0}function r(u){u.isLightProbeGrid?a.push(u):e.push(u)}function o(u){s.push(u)}function l(){t.setup(e),a.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let p={lightsArray:e,shadowsArray:s,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:p,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Ix(n){let t=new WeakMap;function e(a,i=0){let r=t.get(a),o;return r===void 0?(o=new pu(n),t.set(a,[o])):i>=r.length?(o=new pu(n),r.push(o)):o=r[i],o}function s(){t=new WeakMap}return{get:e,dispose:s}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dx=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Ux=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],hu=new me,Ui=new P,Bc=new P;function Fx(n,t,e){let s=new _n,a=new Tt,i=new Tt,r=new be,o=new Wr,l=new Xr,c={},p=e.maxTextureSize,u={[Tn]:qe,[qe]:Tn,[rs]:rs},h=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Lx,fragmentShader:Nx}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new Se;x.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bi;let d=this.type;this.render=function(E,g,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===ih&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bi);let U=n.getRenderTarget(),I=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(tn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=d!==this.type;V&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(W=>W.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,W=E.length;R<W;R++){let Y=E[R],H=Y.shadow;if(H===void 0){Nt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let et=H.getFrameExtents();a.multiply(et),i.copy(H.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(i.x=Math.floor(p/et.x),a.x=i.x*et.x,H.mapSize.x=i.x),a.y>p&&(i.y=Math.floor(p/et.y),a.y=i.y*et.y,H.mapSize.y=i.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ca){if(Y.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Re(a.x,a.y,{format:An,type:Ye,minFilter:is,magFilter:is,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Qs(a.x,a.y,Is),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Ks,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Be,H.map.depthTexture.magFilter=Be}else Y.isPointLight?(H.map=new Oi(a.x),H.map.depthTexture=new pi(a.x,Ps)):(H.map=new Re(a.x,a.y),H.map.depthTexture=new Qs(a.x,a.y,Ps)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Ks,this.type===bi?(H.map.depthTexture.compareFunction=X?wc:bc,H.map.depthTexture.minFilter=is,H.map.depthTexture.magFilter=is):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Be,H.map.depthTexture.magFilter=Be);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,w);let tt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let vt=0;vt<j;vt++){let Lt=H.getCamera(vt);if(Y.isPointLight){let B=H.camera,at=H.matrix,ht=Y.distance||B.far;ht!==B.far&&(B.far=ht,B.updateProjectionMatrix()),Ui.setFromMatrixPosition(Y.matrixWorld),B.position.copy(Ui),Bc.copy(B.position),Bc.add(Dx[vt]),B.up.copy(Ux[vt]),B.lookAt(Bc),B.updateMatrixWorld(),at.makeTranslation(-Ui.x,-Ui.y,-Ui.z),hu.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),H._frustum.setFromProjectionMatrix(hu,B.coordinateSystem,B.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,vt),n.clear();else{vt===0&&(n.setRenderTarget(H.map),n.clear());let B=H.getViewport(vt);r.set(i.x*B.x,i.y*B.y,i.x*B.z,i.y*B.w),F.viewport(r)}s=H.getFrustum(vt),S(g,w,Lt,Y,tt,this.type)}H.isPointLightShadow!==!0&&this.type===Ca&&b(H,w),H.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(U,I,D)};function b(E,g){let w=t.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Re(a.x,a.y,{format:An,type:Ye}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(g,null,w,h,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(g,null,w,m,v,null)}function A(E,g,w,U){let I=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)I=D;else if(I=w.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=I.uuid,V=g.uuid,R=c[F];R===void 0&&(R={},c[F]=R);let W=R[V];W===void 0&&(W=I.clone(),R[V]=W,g.addEventListener("dispose",T)),I=W}if(I.visible=g.visible,I.wireframe=g.wireframe,U===Ca?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:u[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=n.properties.get(I);F.light=w}return I}function S(E,g,w,U,I,D){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ca)&&(!E.frustumCulled||E.intersectsFrustum(s))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let R=t.update(E),W=E.material;if(Array.isArray(W)){let Y=R.groups;for(let H=0,et=Y.length;H<et;H++){let X=Y[H],j=W[X.materialIndex];if(j&&j.visible){let tt=A(E,j,U,D);E.onBeforeShadow(n,E,g,w,R,tt,X),n.renderBufferDirect(w,null,R,tt,E,X),E.onAfterShadow(n,E,g,w,R,tt,X)}}}else if(W.visible){let Y=A(E,W,U,D);E.onBeforeShadow(n,E,g,w,R,Y,null),n.renderBufferDirect(w,null,R,Y,E,null),E.onAfterShadow(n,E,g,w,R,Y,null)}}let V=E.children;for(let R=0,W=V.length;R<W;R++)S(V[R],g,w,U,I,D)}function T(E){E.target.removeEventListener("dispose",T);for(let w in c){let U=c[w],I=E.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function Ox(n,t){function e(){let C=!1,K=new be,$=null,pt=new be(0,0,0,0);return{setMask:function(it){$!==it&&!C&&(n.colorMask(it,it,it,it),$=it)},setLocked:function(it){C=it},setClear:function(it,lt,Ct,Xt,nt){nt===!0&&(it*=Xt,lt*=Xt,Ct*=Xt),K.set(it,lt,Ct,Xt),pt.equals(K)===!1&&(n.clearColor(it,lt,Ct,Xt),pt.copy(K))},reset:function(){C=!1,$=null,pt.set(-1,0,0,0)}}}function s(){let C=!1,K=!1,$=null,pt=null,it=null;return{setReversed:function(lt){if(K!==lt){let Ct=t.get("EXT_clip_control");lt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),K=lt;let Xt=it;it=null,this.setClear(Xt)}},getReversed:function(){return K},setTest:function(lt){lt?ft(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(lt){$!==lt&&!C&&(n.depthMask(lt),$=lt)},setFunc:function(lt){if(K&&(lt=Bh[lt]),pt!==lt){switch(lt){case Mr:n.depthFunc(n.NEVER);break;case Er:n.depthFunc(n.ALWAYS);break;case Tr:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case Ar:n.depthFunc(n.EQUAL);break;case Cr:n.depthFunc(n.GEQUAL);break;case Rr:n.depthFunc(n.GREATER);break;case Pr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=lt}},setLocked:function(lt){C=lt},setClear:function(lt){it!==lt&&(it=lt,K&&(lt=1-lt),n.clearDepth(lt))},reset:function(){C=!1,$=null,pt=null,it=null,K=!1}}}function a(){let C=!1,K=null,$=null,pt=null,it=null,lt=null,Ct=null,Xt=null,nt=null;return{setTest:function(Pt){C||(Pt?ft(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Pt){K!==Pt&&!C&&(n.stencilMask(Pt),K=Pt)},setFunc:function(Pt,Wt,xt){($!==Pt||pt!==Wt||it!==xt)&&(n.stencilFunc(Pt,Wt,xt),$=Pt,pt=Wt,it=xt)},setOp:function(Pt,Wt,xt){(lt!==Pt||Ct!==Wt||Xt!==xt)&&(n.stencilOp(Pt,Wt,xt),lt=Pt,Ct=Wt,Xt=xt)},setLocked:function(Pt){C=Pt},setClear:function(Pt){nt!==Pt&&(n.clearStencil(Pt),nt=Pt)},reset:function(){C=!1,K=null,$=null,pt=null,it=null,lt=null,Ct=null,Xt=null,nt=null}}}let i=new e,r=new s,o=new a,l={},c=new WeakMap,p={},u={},h={},m=new WeakMap,x=[],v=null,f=!1,d=null,b=null,A=null,S=null,T=null,E=null,g=null,w=new Ft(0,0,0),U=0,I=!1,D=null,F=null,V=null,R=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=et>=2);let j=null,tt={},vt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),B=new be().fromArray(vt),at=new be().fromArray(Lt);function ht(C,K,$,pt){let it=new Uint8Array(4),lt=n.createTexture();n.bindTexture(C,lt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<$;Ct++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(K+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return lt}let St={};St[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ft(n.DEPTH_TEST),r.setFunc(xa),ye(!1),jt(oc),ft(n.CULL_FACE),rt(tn);function ft(C){p[C]!==!0&&(n.enable(C),p[C]=!0)}function kt(C){p[C]!==!1&&(n.disable(C),p[C]=!1)}function ie(C,K){return h[C]!==K?(n.bindFramebuffer(C,K),h[C]=K,C===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=K),C===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=K),!0):!1}function It(C,K){let $=x,pt=!1;if(C){$=m.get(K),$===void 0&&($=[],m.set(K,$));let it=C.textures;if($.length!==it.length||$[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Ct=it.length;lt<Ct;lt++)$[lt]=n.COLOR_ATTACHMENT0+lt;$.length=it.length,pt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,pt=!0);pt&&n.drawBuffers($)}function Qt(C){return v!==C?(n.useProgram(C),v=C,!0):!1}let re={[Yn]:n.FUNC_ADD,[oh]:n.FUNC_SUBTRACT,[lh]:n.FUNC_REVERSE_SUBTRACT};re[ch]=n.MIN,re[ph]=n.MAX;let Yt={[hh]:n.ZERO,[uh]:n.ONE,[dh]:n.SRC_COLOR,[pc]:n.SRC_ALPHA,[_h]:n.SRC_ALPHA_SATURATE,[xh]:n.DST_COLOR,[fh]:n.DST_ALPHA,[mh]:n.ONE_MINUS_SRC_COLOR,[hc]:n.ONE_MINUS_SRC_ALPHA,[yh]:n.ONE_MINUS_DST_COLOR,[gh]:n.ONE_MINUS_DST_ALPHA,[vh]:n.CONSTANT_COLOR,[bh]:n.ONE_MINUS_CONSTANT_COLOR,[wh]:n.CONSTANT_ALPHA,[Sh]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(C,K,$,pt,it,lt,Ct,Xt,nt,Pt){if(C===tn){f===!0&&(kt(n.BLEND),f=!1);return}if(f===!1&&(ft(n.BLEND),f=!0),C!==rh){if(C!==d||Pt!==I){if((b!==Yn||T!==Yn)&&(n.blendEquation(n.FUNC_ADD),b=Yn,T=Yn),Pt)switch(C){case Ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case en:n.blendFunc(n.ONE,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case en:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",C);break}A=null,S=null,E=null,g=null,w.set(0,0,0),U=0,d=C,I=Pt}return}it=it||K,lt=lt||$,Ct=Ct||pt,(K!==b||it!==T)&&(n.blendEquationSeparate(re[K],re[it]),b=K,T=it),($!==A||pt!==S||lt!==E||Ct!==g)&&(n.blendFuncSeparate(Yt[$],Yt[pt],Yt[lt],Yt[Ct]),A=$,S=pt,E=lt,g=Ct),(Xt.equals(w)===!1||nt!==U)&&(n.blendColor(Xt.r,Xt.g,Xt.b,nt),w.copy(Xt),U=nt),d=C,I=!1}function Dt(C,K){C.side===rs?kt(n.CULL_FACE):ft(n.CULL_FACE);let $=C.side===qe;K&&($=!$),ye($),C.blending===Ra&&C.transparent===!1?rt(tn):rt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),i.setMask(C.colorWrite);let pt=C.stencilWrite;o.setTest(pt),pt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),fe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(C){D!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),D=C)}function jt(C){C!==nh?(ft(n.CULL_FACE),C!==F&&(C===oc?n.cullFace(n.BACK):C===ah?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),F=C}function De(C){C!==V&&(H&&n.lineWidth(C),V=C)}function fe(C,K,$){C?(ft(n.POLYGON_OFFSET_FILL),(R!==K||W!==$)&&(R=K,W=$,r.getReversed()&&(K=-K,$=-$),n.polygonOffset(K,$))):kt(n.POLYGON_OFFSET_FILL)}function $e(C){C?ft(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Je(C){C===void 0&&(C=n.TEXTURE0+Y-1),j!==C&&(n.activeTexture(C),j=C)}function ps(C,K,$){$===void 0&&(j===null?$=n.TEXTURE0+Y-1:$=j);let pt=tt[$];pt===void 0&&(pt={type:void 0,texture:void 0},tt[$]=pt),(pt.type!==C||pt.texture!==K)&&(j!==$&&(n.activeTexture($),j=$),n.bindTexture(C,K||St[C]),pt.type=C,pt.texture=K)}function N(){let C=tt[j];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function xs(){try{n.compressedTexImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function ve(){try{n.texSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function gt(){try{n.texSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ce(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ht(){try{n.texStorage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function M(){try{n.texStorage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function y(){try{n.texImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function k(){try{n.texImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function st(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function Q(C,K){u[C]!==K&&(n.pixelStorei(C,K),u[C]=K)}function ot(C){B.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),B.copy(C))}function dt(C){at.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),at.copy(C))}function J(C,K){let $=c.get(K);$===void 0&&($=new WeakMap,c.set(K,$));let pt=$.get(C);pt===void 0&&(pt=n.getUniformBlockIndex(K,C.name),n.uniformBlockBinding(K,pt,pt),$.set(C,pt))}function Z(C,K,$){let it=c.get(K).get(C);l[it]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,it,$),l[it]=$)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},u={},j=null,tt={},h={},l={},m=new WeakMap,x=[],v=null,f=!1,d=null,b=null,A=null,S=null,T=null,E=null,g=null,w=new Ft(0,0,0),U=0,I=!1,D=null,F=null,V=null,R=null,W=null,B.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:ft,disable:kt,bindFramebuffer:ie,drawBuffers:It,useProgram:Qt,setBlending:rt,setMaterial:Dt,setFlipSided:ye,setCullFace:jt,setLineWidth:De,setPolygonOffset:fe,setScissorTest:$e,activeTexture:Je,bindTexture:ps,unbindTexture:N,compressedTexImage2D:xs,compressedTexImage3D:_e,texImage2D:y,texImage3D:k,pixelStorei:Q,getParameter:st,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:Ht,texStorage3D:M,texSubImage2D:ve,texSubImage3D:gt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ut,scissor:ot,viewport:dt,reset:ct}}function kx(n,t,e,s,a,i,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,p=new WeakMap,u=new Set,h,m=new WeakMap,x=new Set,v=new FinalizationRegistry(M=>x.delete(M)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(M,y){return f?new OffscreenCanvas(M,y):ei("canvas")}function b(M,y,k){let st=1,Q=Ht(M);if((Q.width>k||Q.height>k)&&(st=k/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let ot=Math.floor(st*Q.width),dt=Math.floor(st*Q.height);h===void 0&&(h=d(ot,dt));let J=y?d(ot,dt):h;return J.width=ot,J.height=dt,J.getContext("2d").drawImage(M,0,0,ot,dt),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+dt+")."),J}else return"data"in M&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),M;return M}function A(M){return M.generateMipmaps}function S(M){n.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(M,y,k,st,Q,ot=!1){if(M!==null){if(n[M]!==void 0)return n[M];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&dt&&(J=dt.R16_EXT),k===n.SHORT&&dt&&(J=dt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),y===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&dt&&(J=dt.RG16_EXT),k===n.SHORT&&dt&&(J=dt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(k===n.UNSIGNED_SHORT&&dt&&(J=dt.RGB16_EXT),k===n.SHORT&&dt&&(J=dt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let Z=ot?ti:$t.getTransfer(Q);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=Z===ee?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&dt&&(J=dt.RGBA16_EXT),k===n.SHORT&&dt&&(J=dt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(M,y){let k;return M?y===null||y===Ps||y===Zn?k=n.DEPTH24_STENCIL8:y===Is?k=n.DEPTH32F_STENCIL8:y===Ia&&(k=n.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ps||y===Zn?k=n.DEPTH_COMPONENT24:y===Is?k=n.DEPTH_COMPONENT32F:y===Ia&&(k=n.DEPTH_COMPONENT16),k}function w(M,y){return A(M)===!0||M.isFramebufferTexture&&M.minFilter!==Be&&M.minFilter!==is?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function U(M){let y=new WeakRef(M);s.get(M).__ref=y,x.add(y),v.register(M,y,y)}function I(M){let y=s.get(M).__ref;y!==void 0&&(x.delete(y),v.unregister(y))}function D(M){V(M.target)}function F(M){R(M.target)}function V(M){M.removeEventListener("dispose",D),I(M),Y(M),M.isVideoTexture&&p.delete(M),M.isHTMLTexture&&u.delete(M)}function R(M){M.removeEventListener("dispose",F),I(M),et(M)}function W(){for(let M of x){let y=M.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):V(y))}x.clear(),u.clear()}function Y(M){let y=s.get(M);if(y.__webglInit===void 0)return;let k=M.source,st=m.get(k);if(st){let Q=st[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(M),Object.keys(st).length===0&&m.delete(k)}s.remove(M)}function H(M){let y=s.get(M);n.deleteTexture(y.__webglTexture);let k=M.source,st=m.get(k);delete st[y.__cacheKey],r.memory.textures--}function et(M){let y=s.get(M);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=M.depthTexture;if(k&&k.renderTarget===M&&V(k),M.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ot=0;ot<y.__webglFramebuffer[Q].length;ot++)n.deleteFramebuffer(y.__webglFramebuffer[Q][ot]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let st=M.textures;for(let Q=0,ot=st.length;Q<ot;Q++){let dt=s.get(st[Q]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),r.memory.textures--),s.remove(st[Q])}s.remove(M)}let X=0;function j(){X=0}function tt(){return X}function vt(M){X=M}function Lt(){let M=X;return M>=a.maxTextures&&Nt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,M}function B(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.mipmapsAutoUpdate),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function at(M,y){let k=s.get(M);if(M.isVideoTexture&&Ce(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&k.__version!==M.version){let st=M.image;if(st===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(k,M,y);return}}else M.isExternalTexture&&(k.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function ht(M,y){let k=s.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&k.__version!==M.version){Dt(k,M,y);return}else M.isExternalTexture&&(k.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function St(M,y){let k=s.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&k.__version!==M.version){Dt(k,M,y);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function ft(M,y){let k=s.get(M);if(M.version>0&&k.__version!==M.version){ye(k,M,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let kt={[Ir]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Lr]:n.MIRRORED_REPEAT},ie={[Be]:n.NEAREST,[Th]:n.NEAREST_MIPMAP_NEAREST,[Ci]:n.NEAREST_MIPMAP_LINEAR,[is]:n.LINEAR,[oo]:n.LINEAR_MIPMAP_NEAREST,[sn]:n.LINEAR_MIPMAP_LINEAR},It={[Ph]:n.NEVER,[Sc]:n.ALWAYS,[Ih]:n.LESS,[bc]:n.LEQUAL,[Lh]:n.EQUAL,[wc]:n.GEQUAL,[Nh]:n.GREATER,[Dh]:n.NOTEQUAL};function Qt(M,y){if(y.type===Is&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===is||y.magFilter===oo||y.magFilter===Ci||y.magFilter===sn||y.minFilter===is||y.minFilter===oo||y.minFilter===Ci||y.minFilter===sn)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,kt[y.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,kt[y.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,kt[y.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,ie[y.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,ie[y.minFilter]),y.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Be||y.minFilter!==Ci&&y.minFilter!==sn||y.type===Is&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||s.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),s.get(y).__currentAnisotropy=y.anisotropy}}}function re(M,y){let k=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",D),U(y));let st=y.source,Q=m.get(st);Q===void 0&&(Q={},m.set(st,Q));let ot=B(y);if(ot!==M.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,k=!0),Q[ot].usedTimes++;let dt=Q[M.__cacheKey];dt!==void 0&&(Q[M.__cacheKey].usedTimes--,dt.usedTimes===0&&H(y)),M.__cacheKey=ot,M.__webglTexture=Q[ot].texture}return k}function Yt(M,y,k){return Math.floor(Math.floor(M/k)/y)}function rt(M,y,k,st){let ot=M.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,k,st,y.data);else{ot.sort((C,K)=>C.start-K.start);let dt=0;for(let C=1;C<ot.length;C++){let K=ot[dt],$=ot[C],pt=K.start+K.count,it=Yt($.start,y.width,4),lt=Yt(K.start,y.width,4);$.start<=pt+1&&it===lt&&Yt($.start+$.count-1,y.width,4)===it?K.count=Math.max(K.count,$.start+$.count-K.start):(++dt,ot[dt]=$)}ot.length=dt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let C=0,K=ot.length;C<K;C++){let $=ot[C],pt=Math.floor($.start/4),it=Math.ceil($.count/4),lt=pt%y.width,Ct=Math.floor(pt/y.width),Xt=it,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,lt,Ct,Xt,nt,k,st,y.data)}M.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function Dt(M,y,k){let st=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(st=n.TEXTURE_3D);let Q=re(M,y),ot=y.source;e.bindTexture(st,M.__webglTexture,n.TEXTURE0+k);let dt=s.get(ot);if(ot.version!==dt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=$t.getPrimaries($t.workingColorSpace),Pt=y.colorSpace===Ns?null:$t.getPrimaries(y.colorSpace),Wt=y.colorSpace===Ns||nt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=b(y.image,!1,a.maxTextureSize);Z=Ut(y,Z);let ct=i.convert(y.format,y.colorSpace),C=i.convert(y.type),K=E(y.internalFormat,ct,C,y.normalized,y.colorSpace,y.isVideoTexture);Qt(st,y);let $,pt=y.mipmaps,it=y.isVideoTexture!==!0,lt=dt.__version===void 0||Q===!0,Ct=ot.dataReady,Xt=w(y,Z);if(y.isDepthTexture)K=g(y.format===nn,y.type),lt&&(it?e.texStorage2D(n.TEXTURE_2D,1,K,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,ct,C,null));else if(y.isDataTexture)if(pt.length>0){it&&lt&&e.texStorage2D(n.TEXTURE_2D,Xt,K,pt[0].width,pt[0].height);for(let nt=0,Pt=pt.length;nt<Pt;nt++)$=pt[nt],it?Ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,$.width,$.height,ct,C,$.data):e.texImage2D(n.TEXTURE_2D,nt,K,$.width,$.height,0,ct,C,$.data);y.generateMipmaps=!1}else it?(lt&&e.texStorage2D(n.TEXTURE_2D,Xt,K,Z.width,Z.height),Ct&&rt(y,Z,ct,C)):e.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,ct,C,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){it&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,K,pt[0].width,pt[0].height,Z.depth);for(let nt=0,Pt=pt.length;nt<Pt;nt++)if($=pt[nt],y.format!==Ls)if(ct!==null)if(it){if(Ct)if(y.layerUpdates.size>0){let Wt=Lc($.width,$.height,y.format,y.type);for(let xt of y.layerUpdates){let oe=$.data.subarray(xt*Wt/$.data.BYTES_PER_ELEMENT,(xt+1)*Wt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,xt,$.width,$.height,1,ct,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,Z.depth,ct,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,K,$.width,$.height,Z.depth,0,$.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,Z.depth,ct,C,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,K,$.width,$.height,Z.depth,0,ct,C,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{it&&lt&&e.texStorage2D(n.TEXTURE_2D,Xt,K,pt[0].width,pt[0].height);for(let nt=0,Pt=pt.length;nt<Pt;nt++)$=pt[nt],y.format!==Ls?ct!==null?it?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,K,$.width,$.height,0,$.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,$.width,$.height,ct,C,$.data):e.texImage2D(n.TEXTURE_2D,nt,K,$.width,$.height,0,ct,C,$.data)}else if(y.isDataArrayTexture)if(it){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,K,Z.width,Z.height,Z.depth),Ct)if(y.layerUpdates.size>0){let nt=Lc(Z.width,Z.height,y.format,y.type);for(let Pt of y.layerUpdates){let Wt=Z.data.subarray(Pt*nt/Z.data.BYTES_PER_ELEMENT,(Pt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pt,Z.width,Z.height,1,ct,C,Wt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ct,C,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Z.width,Z.height,Z.depth,0,ct,C,Z.data);else if(y.isData3DTexture)it?(lt&&e.texStorage3D(n.TEXTURE_3D,Xt,K,Z.width,Z.height,Z.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ct,C,Z.data)):e.texImage3D(n.TEXTURE_3D,0,K,Z.width,Z.height,Z.depth,0,ct,C,Z.data);else if(y.isFramebufferTexture){if(lt)if(it)e.texStorage2D(n.TEXTURE_2D,Xt,K,Z.width,Z.height);else{let nt=Z.width,Pt=Z.height;for(let Wt=0;Wt<Xt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,K,nt,Pt,0,ct,C,null),nt>>=1,Pt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Z.parentNode!==nt){nt.appendChild(Z),u.add(y),nt.onpaint=Pt=>{let Wt=Pt.changedElements;for(let xt of u)Wt.includes(xt.image)&&(xt.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let Wt=n.RGBA,xt=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,xt,oe,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(it&&lt){let nt=Ht(pt[0]);e.texStorage2D(n.TEXTURE_2D,Xt,K,nt.width,nt.height)}for(let nt=0,Pt=pt.length;nt<Pt;nt++)$=pt[nt],it?Ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ct,C,$):e.texImage2D(n.TEXTURE_2D,nt,K,ct,C,$);y.generateMipmaps=!1}else if(it){if(lt){let nt=Ht(Z);e.texStorage2D(n.TEXTURE_2D,Xt,K,nt.width,nt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,C,Z)}else e.texImage2D(n.TEXTURE_2D,0,K,ct,C,Z);A(y)&&y.mipmapsAutoUpdate===!0&&S(st),dt.__version=ot.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function ye(M,y,k){if(y.image.length!==6)return;let st=re(M,y),Q=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+k);let ot=s.get(Q);if(Q.version!==ot.__version||st===!0){e.activeTexture(n.TEXTURE0+k);let dt=$t.getPrimaries($t.workingColorSpace),J=y.colorSpace===Ns?null:$t.getPrimaries(y.colorSpace),Z=y.colorSpace===Ns||dt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ct=y.isCompressedTexture||y.image[0].isCompressedTexture,C=y.image[0]&&y.image[0].isDataTexture,K=[];for(let xt=0;xt<6;xt++)!ct&&!C?K[xt]=b(y.image[xt],!0,a.maxCubemapSize):K[xt]=C?y.image[xt].image:y.image[xt],K[xt]=Ut(y,K[xt]);let $=K[0],pt=i.convert(y.format,y.colorSpace),it=i.convert(y.type),lt=E(y.internalFormat,pt,it,y.normalized,y.colorSpace),Ct=y.isVideoTexture!==!0,Xt=ot.__version===void 0||st===!0,nt=Q.dataReady,Pt=w(y,$);Qt(n.TEXTURE_CUBE_MAP,y);let Wt;if(y.isDepthTexture){if(lt=g(y.format===nn,y.type),Xt)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,$.width,$.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,$.width,$.height,0,pt,it,null)}else if(ct){Ct&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,lt,$.width,$.height);for(let xt=0;xt<6;xt++){Wt=K[xt].mipmaps;for(let oe=0;oe<Wt.length;oe++){let Ue=Wt[oe];y.format!==Ls?pt!==null?Ct?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe,0,0,Ue.width,Ue.height,pt,Ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe,lt,Ue.width,Ue.height,0,Ue.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe,0,0,Ue.width,Ue.height,pt,it,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe,lt,Ue.width,Ue.height,0,pt,it,Ue.data)}}}else{if(Wt=y.mipmaps,Ct&&Xt){Wt.length>0&&Pt++;let xt=Ht(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,lt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(C){Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,K[xt].width,K[xt].height,pt,it,K[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,K[xt].width,K[xt].height,0,pt,it,K[xt].data);for(let oe=0;oe<Wt.length;oe++){let ln=Wt[oe].image[xt].image;Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe+1,0,0,ln.width,ln.height,pt,it,ln.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe+1,lt,ln.width,ln.height,0,pt,it,ln.data)}}else{Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,pt,it,K[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,pt,it,K[xt]);for(let oe=0;oe<Wt.length;oe++){let Ue=Wt[oe];Ct?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe+1,0,0,pt,it,Ue.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,oe+1,lt,pt,it,Ue.image[xt])}}}A(y)&&y.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ot.__version=Q.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function jt(M,y,k,st,Q,ot){let dt=i.convert(k.format,k.colorSpace),J=i.convert(k.type),Z=E(k.internalFormat,dt,J,k.normalized,k.colorSpace),ct=s.get(y),C=s.get(k);if(C.__renderTarget=y,!ct.__hasExternalTextures){let K=Math.max(1,y.width>>ot),$=Math.max(1,y.height>>ot);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,Z,K,$,y.depth,0,dt,J,null):e.texImage2D(Q,ot,Z,K,$,0,dt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),gt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,Q,C.__webglTexture,0,ve(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,Q,C.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function De(M,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,M),y.depthBuffer){let st=y.depthTexture,Q=st&&st.isDepthTexture?st.type:null,ot=g(y.stencilBuffer,Q),dt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(y),ot,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(y),ot,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ot,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,M)}else{let st=y.textures;for(let Q=0;Q<st.length;Q++){let ot=st[Q],dt=i.convert(ot.format,ot.colorSpace),J=i.convert(ot.type),Z=E(ot.internalFormat,dt,J,ot.normalized,ot.colorSpace);gt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(y),Z,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(y),Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(M,y,k){let st=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=s.get(y.depthTexture);Q.__renderTarget=y;let ot=st?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||ot.width!==y.width||ot.height!==y.height)&&(ot.width=y.width,ot.height=y.height,y.depthTexture.needsUpdate=!0),st?ft(y.depthTexture,0):at(y.depthTexture,0);let dt=Q.__webglTexture,J=ve(y),Z=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ct=y.depthTexture.format===nn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ks)gt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Z,dt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Z,dt,0);else if(y.depthTexture.format===nn)gt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Z,dt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Z,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(M){let y=s.get(M),k=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let st=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),st){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=st}if(M.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)fe(y.__webglFramebuffer[st],M,st);else M.texture.mipmaps.length>0?fe(y.__webglFramebuffer[0],M,0):fe(y.__webglFramebuffer,M,0);else if(k){y.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[st]),y.__webglDepthbuffer[st]===void 0)y.__webglDepthbuffer[st]=n.createRenderbuffer(),De(y.__webglDepthbuffer[st],M,!1);else{let Q=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ot)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),De(y.__webglDepthbuffer,M,!1);else{let Q=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(M,y,k){let st=s.get(M);y!==void 0&&jt(st.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&$e(M)}function ps(M){let y=M.texture,k=s.get(M),st=s.get(y);M.addEventListener("dispose",F),U(M);let Q=M.textures,ot=M.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=y.version,r.memory.textures++),ot){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Z=0;Z<y.mipmaps.length;Z++)k.__webglFramebuffer[J][Z]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(dt)for(let J=0,Z=Q.length;J<Z;J++){let ct=s.get(Q[J]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),r.memory.textures++)}if(M.samples>0&&gt(M)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let Z=Q[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ct=i.convert(Z.format,Z.colorSpace),C=i.convert(Z.type),K=E(Z.internalFormat,ct,C,Z.normalized,Z.colorSpace,M.isXRRenderTarget===!0),$=ve(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,K,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),De(k.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)jt(k.__webglFramebuffer[J][Z],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else jt(k.__webglFramebuffer[J],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(y)?S(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let J=0,Z=Q.length;J<Z;J++){let ct=Q[J],C=s.get(ct),K=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(K=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,C.__webglTexture),Qt(K,ct),jt(k.__webglFramebuffer,M,ct,n.COLOR_ATTACHMENT0+J,K,0),A(ct)&&S(K)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(J=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Qt(J,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)jt(k.__webglFramebuffer[Z],M,y,n.COLOR_ATTACHMENT0,J,Z);else jt(k.__webglFramebuffer,M,y,n.COLOR_ATTACHMENT0,J,0);A(y)?S(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&$e(M)}function N(M){let y=M.textures;for(let k=0,st=y.length;k<st;k++){let Q=y[k];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let ot=T(M),dt=s.get(Q).__webglTexture;e.bindTexture(ot,dt),S(ot),e.unbindTexture()}}}let xs=[];function _e(M){if(M.samples>0){if(gt(M)===!1){let y=M.textures,k=M.width,st=M.height,Q=n.COLOR_BUFFER_BIT,ot=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=s.get(M),J=y.length>1;if(J)for(let ct=0;ct<y.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<y.length;ct++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let C=s.get(y[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,k,st,0,0,k,st,Q,n.NEAREST),l===!0&&(xs.length=0,xs.push(n.COLOR_ATTACHMENT0+ct),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&xs.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xs))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ct=0;ct<y.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let C=s.get(y[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,C,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let y=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ve(M){return Math.min(a.maxSamples,M.samples)}function gt(M){let y=s.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ce(M){let y=r.render.frame;p.get(M)!==y&&(p.set(M,y),M.update())}function Ut(M,y){let k=M.colorSpace,st=M.format,Q=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||k!==Qa&&k!==Ns&&($t.getTransfer(k)===ee?(st!==Ls||Q!==os)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",k)),y}function Ht(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=j,this.getTextureUnits=tt,this.setTextureUnits=vt,this.setTexture2D=at,this.setTexture2DArray=ht,this.setTexture3D=St,this.setTextureCube=ft,this.rebindTextures=Je,this.setupRenderTarget=ps,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=gt,this.dispose=W}function Bx(n,t){function e(s,a=Ns){let i,r=$t.getTransfer(a);if(s===os)return n.UNSIGNED_BYTE;if(s===co)return n.UNSIGNED_SHORT_4_4_4_4;if(s===po)return n.UNSIGNED_SHORT_5_5_5_1;if(s===gc)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===xc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===mc)return n.BYTE;if(s===fc)return n.SHORT;if(s===Ia)return n.UNSIGNED_SHORT;if(s===lo)return n.INT;if(s===Ps)return n.UNSIGNED_INT;if(s===Is)return n.FLOAT;if(s===Ye)return n.HALF_FLOAT;if(s===yc)return n.ALPHA;if(s===_c)return n.RGB;if(s===Ls)return n.RGBA;if(s===Ks)return n.DEPTH_COMPONENT;if(s===nn)return n.DEPTH_STENCIL;if(s===vc)return n.RED;if(s===ho)return n.RED_INTEGER;if(s===An)return n.RG;if(s===uo)return n.RG_INTEGER;if(s===mo)return n.RGBA_INTEGER;if(s===Ri||s===Pi||s===Ii||s===Li)if(r===ee)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(s===Ri)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Pi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ii)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Li)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(s===Ri)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Pi)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ii)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Li)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===fo||s===go||s===xo||s===yo)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(s===fo)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===go)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xo)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===yo)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===_o||s===vo||s===bo||s===wo||s===So||s===Ni||s===Mo)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(s===_o||s===vo)return r===ee?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(s===bo)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(s===wo)return i.COMPRESSED_R11_EAC;if(s===So)return i.COMPRESSED_SIGNED_R11_EAC;if(s===Ni)return i.COMPRESSED_RG11_EAC;if(s===Mo)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Eo||s===To||s===Ao||s===Co||s===Ro||s===Po||s===Io||s===Lo||s===No||s===Do||s===Uo||s===Fo||s===Oo||s===ko)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(s===Eo)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===To)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ao)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Co)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ro)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Po)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Io)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Lo)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===No)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Do)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Uo)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Fo)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Oo)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ko)return r===ee?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Bo||s===zo||s===Ho)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(s===Bo)return r===ee?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===zo)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ho)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Go||s===Vo||s===Di||s===Wo)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(s===Go)return i.COMPRESSED_RED_RGTC1_EXT;if(s===Vo)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Di)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Wo)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Zn?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:e}}var zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let s=new hi(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,s=new xe({vertexShader:zx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new ui(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Rs{constructor(t,e){super();let s=this,a=null,i=1,r=null,o="local-floor",l=1,c=null,p=null,u=null,h=null,m=null,x=null,v=typeof XRWebGLBinding<"u",f=new qc,d={},b=e.getContextAttributes(),A=null,S=null,T=[],E=[],g=new Tt,w=null,U=null,I=new as;I.viewport=new be;let D=new as;D.viewport=new be;let F=[I,D],V=new no,R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let at=T[B];return at===void 0&&(at=new wa,T[B]=at),at.getTargetRaySpace()},this.getControllerGrip=function(B){let at=T[B];return at===void 0&&(at=new wa,T[B]=at),at.getGripSpace()},this.getHand=function(B){let at=T[B];return at===void 0&&(at=new wa,T[B]=at),at.getHandSpace()};function Y(B){let at=E.indexOf(B.inputSource);if(at===-1)return;let ht=T[at];ht!==void 0&&(ht.update(B.inputSource,B.frame,c||r),ht.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){a.removeEventListener("select",Y),a.removeEventListener("selectstart",Y),a.removeEventListener("selectend",Y),a.removeEventListener("squeeze",Y),a.removeEventListener("squeezestart",Y),a.removeEventListener("squeezeend",Y),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",et);for(let B=0;B<T.length;B++){let at=E[B];at!==null&&(E[B]=null,T[B].disconnect(at))}R=null,W=null,f.reset();for(let B in d)delete d[B];if(t.setRenderTarget(A),m=null,h=null,u=null,a=null,S=null,Lt.stop(),s.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),U!==null){let B=U.camera;B.fov=U.fov,B.zoom=U.zoom,B.updateProjectionMatrix(),U=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){i=B,s.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,s.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(a,e)),u},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(B){if(a=B,a!==null){if(A=t.getRenderTarget(),a.addEventListener("select",Y),a.addEventListener("selectstart",Y),a.addEventListener("selectend",Y),a.addEventListener("squeeze",Y),a.addEventListener("squeezestart",Y),a.addEventListener("squeezeend",Y),a.addEventListener("end",H),a.addEventListener("inputsourceschange",et),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,St=null,ft=null;b.depth&&(ft=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=b.stencil?nn:Ks,St=b.stencil?Zn:Ps);let kt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:i};u=this.getBinding(),h=u.createProjectionLayer(kt),a.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Re(h.textureWidth,h.textureHeight,{format:Ls,type:os,depthTexture:new Qs(h.textureWidth,h.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ht={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(a,e,ht),a.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Re(m.framebufferWidth,m.framebufferHeight,{format:Ls,type:os,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Lt.setContext(a),Lt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function et(B){for(let at=0;at<B.removed.length;at++){let ht=B.removed[at],St=E.indexOf(ht);St>=0&&(E[St]=null,T[St].disconnect(ht))}for(let at=0;at<B.added.length;at++){let ht=B.added[at],St=E.indexOf(ht);if(St===-1){for(let kt=0;kt<T.length;kt++)if(kt>=E.length){E.push(ht),St=kt;break}else if(E[kt]===null){E[kt]=ht,St=kt;break}if(St===-1)break}let ft=T[St];ft&&ft.connect(ht)}}function X(B,at){at===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(at.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(a===null)return;let at=B.near,ht=B.far;f.texture!==null&&(f.depthNear>0&&(at=f.depthNear),f.depthFar>0&&(ht=f.depthFar)),V.near=D.near=I.near=at,V.far=D.far=I.far=ht,(R!==V.near||W!==V.far)&&(a.updateRenderState({depthNear:V.near,depthFar:V.far}),R=V.near,W=V.far),V.layers.mask=B.layers.mask|6,I.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let St=B.parent,ft=V.cameras;X(V,St);for(let kt=0;kt<ft.length;kt++)X(ft[kt],St);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&B.isPerspectiveCamera&&(U={camera:B,fov:B.fov,zoom:B.zoom}),j(B,V,St)};function j(B,at,ht){ht===null?B.matrix.copy(at.matrixWorld):(B.matrix.copy(ht.matrixWorld),B.matrix.invert(),B.matrix.multiply(at.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(at.projectionMatrix),B.projectionMatrixInverse.copy(at.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=va*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(B){l=B,h!==null&&(h.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(B){return d[B]};let tt=null;function vt(B,at){if(p=at.getViewerPose(c||r),x=at,p!==null){let ht=p.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let St=!1;ht.length!==V.cameras.length&&(V.cameras.length=0,St=!0);for(let It=0;It<ht.length;It++){let Qt=ht[It],re=null;if(m!==null)re=m.getViewport(Qt);else{let rt=u.getViewSubImage(h,Qt);re=rt.viewport,It===0&&(t.setRenderTargetTextures(S,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(S))}let Yt=F[It];Yt===void 0&&(Yt=new as,Yt.layers.enable(It),Yt.viewport=new be,F[It]=Yt),Yt.matrix.fromArray(Qt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Qt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(re.x,re.y,re.width,re.height),It===0&&(V.matrix.copy(Yt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),St===!0&&V.cameras.push(Yt)}let ft=a.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){u=s.getBinding();let It=u.getDepthInformation(ht[0]);It&&It.isValid&&It.texture&&f.init(It,a.renderState)}if(ft&&ft.includes("camera-access")&&v){t.state.unbindTexture(),u=s.getBinding();for(let It=0;It<ht.length;It++){let Qt=ht[It].camera;if(Qt){let re=d[Qt];re||(re=new hi,d[Qt]=re);let Yt=u.getCameraImage(Qt);re.sourceTexture=Yt}}}}for(let ht=0;ht<T.length;ht++){let St=E[ht],ft=T[ht];St!==null&&ft!==void 0&&ft.update(St,at,c||r)}tt&&tt(B,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),x=null}let Lt=new uu;Lt.setAnimationLoop(vt),this.setAnimationLoop=function(B){tt=B},this.dispose=function(){}}},Gx=new me,wu=new zt;wu.set(-1,0,0,0,1,0,0,0,1);function Vx(n,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function s(f,d){d.color.getRGB(f.fogColor.value,Rc(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function a(f,d,b,A,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?i(f,d):d.isMeshLambertMaterial?(i(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(i(f,d),u(f,d)):d.isMeshPhongMaterial?(i(f,d),p(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(i(f,d),h(f,d),d.isMeshPhysicalMaterial&&m(f,d,S)):d.isMeshMatcapMaterial?(i(f,d),x(f,d)):d.isMeshDepthMaterial?i(f,d):d.isMeshDistanceMaterial?(i(f,d),v(f,d)):d.isMeshNormalMaterial?i(f,d):d.isLineBasicMaterial?(r(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,b,A):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function i(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===qe&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===qe&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let b=t.get(d),A=b.envMap,S=b.envMapRotation;A&&(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(wu),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function r(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,b,A){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*b,f.scale.value=A*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function p(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,b){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qe&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,d){d.matcap&&(f.matcap.value=d.matcap)}function v(f,d){let b=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function Wx(n,t,e,s){let a={},i={};function r(b,A){let S=A.program;s.uniformBlockBinding(b,S,a[b.id])}function o(b,A){let S=a[b.id];S===void 0&&(x(b),S=l(b),a[b.id]=S,b.addEventListener("dispose",f));let T=A.program;s.updateUBOMapping(b,T);let E=t.render.frame;i[b.id]!==E&&(c(b),i[b.id]=E)}function l(b){let A=n.createBuffer(),S=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(b){let A=a[b.id],S=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,g=S.length;E<g;E++){let w=S[E];if(Array.isArray(w))for(let U=0,I=w.length;U<I;U++)p(w[U],E,U,T);else p(w,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,A,S,T){if(h(b,A,S,T)===!0){let E=b.__offset,g=b.value;if(Array.isArray(g)){let w=0;for(let U=0;U<g.length;U++){let I=g[U],D=v(I,!0);u(I,b.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,b.__data)}}function u(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function h(b,A,S,T){let E=b.value,g=A+"_"+S;if(Array.isArray(E)){T[g]===void 0&&(T[g]=[]);let w=T[g],U=!1;for(let I=0;I<E.length;I++)m(E[I],w,I)===!0&&(U=!0);return U}return m(E,T,g)}function m(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let T=A[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function x(b){let A=b.uniforms,S=0,T=16;for(let g=0,w=A.length;g<w;g++){let U=Array.isArray(A[g])?A[g]:[A[g]];for(let I=0,D=U.length;I<D;I++){let F=U[I],V=Array.isArray(F.value)?F.value:[F.value],R=Array.isArray(A[g])||Array.isArray(F.value),W=S;for(let H=0,et=V.length;H<et;H++){let X=V[H],j=v(X,R),tt=S%T,vt=tt%j.boundary,Lt=tt+vt;S+=vt,Lt!==0&&T-Lt<j.storage&&(S+=T-Lt),H===0&&(W=S),S+=j.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((S-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let E=S%T;return E>0&&(S+=T-E),b.__size=S,b.__cache={},this}function v(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(b){let A=b.target;A.removeEventListener("dispose",f),n.deleteBuffer(a[A.id]),delete a[A.id],delete i[A.id]}function d(){for(let b in a)n.deleteBuffer(a[b]);a={},i={}}return{bind:r,update:o,dispose:d}}var Xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bs=null;function qx(){return Bs===null&&(Bs=new Or(Xx,16,16,An,Ye),Bs.name="DFG_LUT",Bs.minFilter=is,Bs.magFilter=is,Bs.wrapS=_s,Bs.wrapT=_s,Bs.generateMipmaps=!1,Bs.needsUpdate=!0),Bs}var Jo=class{constructor(t={}){let{canvas:e=Fh(),context:s=null,depth:a=!0,stencil:i=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:m=os}=t;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=r;let v=m,f=new Set([mo,uo,ho]),d=new Set([os,Ps,Ia,Zn,co,po]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,E=null,g=[],w=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,F=null,V=null,R=null,W=null;this._outputColorSpace=ke;let Y=0,H=0,et=null,X=-1,j=null,tt=new be,vt=new be,Lt=null,B=new Ft(0),at=0,ht=e.width,St=e.height,ft=1,kt=null,ie=null,It=new be(0,0,ht,St),Qt=new be(0,0,ht,St),re=!1,Yt=new _n,rt=new kr,Dt=!1,ye=!1,jt=new me,De=new P,fe=new be,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function ps(){return et===null?ft:1}let N=s;function xs(_,L){return e.getContext(_,L)}let _e,ve,gt,Ce,Ut,Ht,M,y,k,st,Q,ot,dt,J,Z,ct,C,K,$,pt,it,lt,Ct;try{let _={alpha:!0,depth:a,stencil:i,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){let L="webgl2";if(N=xs(L,_),N===null)throw xs(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(_){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Bt("WebGLRenderer: "+_.message),_}function Xt(){_e=new n0(N),_e.init(),it=new Bx(N,_e),ve=new qg(N,_e,t,it),gt=new Ox(N,_e),ve.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),V=N.createFramebuffer(),R=N.createFramebuffer(),W=N.createFramebuffer(),Ce=new r0(N),Ut=new Sx,Ht=new kx(N,_e,gt,Ut,ve,it,Ce),M=new s0(I),y=new om(N),lt=new Wg(N,y),k=new a0(N,y,Ce,lt),st=new l0(N,k,y,lt,Ce),K=new o0(N,ve,Ht),Z=new Yg(Ut),Q=new wx(I,M,_e,ve,lt,Z),ot=new Vx(I,Ut),dt=new Ex,J=new Ix(_e),C=new Vg(I,M,gt,st,x,l),ct=new Fx(I,st,ve),Ct=new Wx(N,Ce,ve,gt),$=new Xg(N,_e,Ce),pt=new i0(N,_e,Ce),Ce.programs=Q.programs,I.capabilities=ve,I.extensions=_e,I.properties=Ut,I.renderLists=dt,I.shadowMap=ct,I.state=gt,I.info=Ce}v!==os&&(U=new p0(v,e.width,e.height,o,a,i));let nt=new Yc(I,N);this.xr=nt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=_e.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=_e.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(_){_!==void 0&&(ft=_,this.setSize(ht,St,!1))},this.getSize=function(_){return _.set(ht,St)},this.setSize=function(_,L,G=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=_,St=L,e.width=Math.floor(_*ft),e.height=Math.floor(L*ft),G===!0&&(e.style.width=_+"px",e.style.height=L+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(ht*ft,St*ft).floor()},this.setDrawingBufferSize=function(_,L,G){ht=_,St=L,ft=G,e.width=Math.floor(_*G),e.height=Math.floor(L*G),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(v===os){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(tt)},this.getViewport=function(_){return _.copy(It)},this.setViewport=function(_,L,G,O){_.isVector4?It.set(_.x,_.y,_.z,_.w):It.set(_,L,G,O),gt.viewport(tt.copy(It).multiplyScalar(ps()).round())},this.getScissor=function(_){return _.copy(Qt)},this.setScissor=function(_,L,G,O){_.isVector4?Qt.set(_.x,_.y,_.z,_.w):Qt.set(_,L,G,O),gt.scissor(vt.copy(Qt).multiplyScalar(ps()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(_){gt.setScissorTest(re=_)},this.setOpaqueSort=function(_){kt=_},this.setTransparentSort=function(_){ie=_},this.getClearColor=function(_){return _.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,G=!0){let O=0;if(_){let z=!1;if(et!==null){let mt=et.texture.format;z=f.has(mt)}if(z){let mt=et.texture.type,wt=d.has(mt),ut=C.getClearColor(),_t=C.getClearAlpha(),At=ut.r,Vt=ut.g,Zt=ut.b;wt?(b[0]=At,b[1]=Vt,b[2]=Zt,b[3]=_t,N.clearBufferuiv(N.COLOR,0,b)):(A[0]=At,A[1]=Vt,A[2]=Zt,A[3]=_t,N.clearBufferiv(N.COLOR,0,A))}else O|=N.COLOR_BUFFER_BIT}L&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),F=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),C.dispose(),dt.dispose(),J.dispose(),Ht.dispose(),Ut.dispose(),M.dispose(),st.dispose(),k.dispose(),lt.dispose(),Ct.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",gp),nt.removeEventListener("sessionend",xp),Dn.stop()};function Pt(_){_.preventDefault(),Ec("WebGLRenderer: Context Lost."),D=!0}function Wt(){Ec("WebGLRenderer: Context Restored."),D=!1;let _=Ce.autoReset,L=ct.enabled,G=ct.autoUpdate,O=ct.needsUpdate,z=ct.type;Xt(),Ce.autoReset=_,ct.enabled=L,ct.autoUpdate=G,ct.needsUpdate=O,ct.type=z}function xt(_){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function oe(_){let L=_.target;L.removeEventListener("dispose",oe),Ue(L)}function Ue(_){ln(_),Ut.remove(_)}function ln(_){let L=Ut.get(_).programs;L!==void 0&&(L.forEach(function(G){Q.releaseProgram(G)}),_.isShaderMaterial&&Q.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,G,O,z,mt){L===null&&(L=$e);let wt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ut=od(_,L,G,O,z);gt.setMaterial(O,wt);let _t=G.index,At=1;if(O.wireframe===!0){if(_t=k.getWireframeAttribute(G),_t===void 0)return;At=2}let Vt=G.drawRange,Zt=G.attributes.position,Mt=Vt.start*At,Kt=(Vt.start+Vt.count)*At;mt!==null&&(Mt=Math.max(Mt,mt.start*At),Kt=Math.min(Kt,(mt.start+mt.count)*At)),_t!==null?(Mt=Math.max(Mt,0),Kt=Math.min(Kt,_t.count)):Zt!=null&&(Mt=Math.max(Mt,0),Kt=Math.min(Kt,Zt.count));let Ee=Kt-Mt;if(Ee<0||Ee===1/0)return;lt.setup(z,O,ut,G,_t);let de,ce=$;if(_t!==null&&(de=y.get(_t),ce=pt,ce.setIndex(de)),z.isMesh)O.wireframe===!0?(gt.setLineWidth(O.wireframeLinewidth*ps()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(z.isLine){let Ze=O.linewidth;Ze===void 0&&(Ze=1),gt.setLineWidth(Ze*ps()),z.isLineSegments?ce.setMode(N.LINES):z.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else z.isPoints?ce.setMode(N.POINTS):z.isSprite&&ce.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ze=z._multiDrawStarts,Et=z._multiDrawCounts,ns=z._multiDrawCount,se=_t?y.get(_t).bytesPerElement:1,Un=Ut.get(O).currentProgram.getUniforms();for(let Ke=0;Ke<ns;Ke++)Un.setValue(N,"_gl_DrawID",Ke),ce.render(Ze[Ke]/se,Et[Ke])}else if(z.isInstancedMesh)ce.renderInstances(Mt,Ee,z.count);else if(G.isInstancedBufferGeometry){let Ze=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Et=Math.min(G.instanceCount,Ze);ce.renderInstances(Mt,Ee,Et)}else ce.render(Mt,Ee)};function fp(_,L,G,O){F!==null&&_.isNodeMaterial&&F.setObject(O,_),Dt===!0&&Z.setState(_,G,!1),_.transparent===!0&&_.side===rs&&_.forceSinglePass===!1?(_.side=qe,_.needsUpdate=!0,Va(_,L,O),_.side=Tn,_.needsUpdate=!0,Va(_,L,O),_.side=rs):Va(_,L,O)}this.compile=function(_,L,G=null){G===null&&(G=_),F!==null&&F.renderStart(_,L,G),E=J.get(G),E.init(L),w.push(E),G.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),_!==G&&_.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),ye=this.localClippingEnabled,Dt=Z.init(this.clippingPlanes,ye),Dt===!0&&Z.setGlobalState(this.clippingPlanes,L),F!==null&&ct.render(E.state.shadowsArray,G,L);let O=new Set;return _.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let mt=z.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let ut=mt[wt];fp(ut,G,L,z),O.add(ut)}else fp(mt,G,L,z),O.add(mt)}),E=w.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(_,L,G=null){let O=this.compile(_,L,G);return new Promise(z=>{function mt(){if(O.forEach(function(wt){let _t=Ut.get(wt).currentProgram;(_t===void 0||_t.isReady())&&O.delete(wt)}),O.size===0){z(_);return}setTimeout(mt,10)}_e.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Rl=null;function id(_){Rl&&Rl(_)}function gp(){Dn.stop()}function xp(){Dn.start()}let Dn=new uu;Dn.setAnimationLoop(id),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(_){Rl=_,nt.setAnimationLoop(_),_===null?Dn.stop():Dn.start()},nt.addEventListener("sessionstart",gp),nt.addEventListener("sessionend",xp),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(_,L);let G=nt.enabled===!0&&nt.isPresenting===!0,O=U!==null&&(et===null||G)&&U.begin(I,et);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),_.isScene===!0&&_.onBeforeRender(I,_,L,et),E=J.get(_,w.length),E.init(L),E.state.textureUnits=Ht.getTextureUnits(),w.push(E),jt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?rt.setFromArrayCamera(L):Yt.setFromProjectionMatrix(jt,vs,L.reversedDepth),ye=this.localClippingEnabled,Dt=Z.init(this.clippingPlanes,ye),T=dt.get(_,g.length),T.init(),g.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let wt=I.xr.getDepthSensingMesh();wt!==null&&Pl(wt,L,-1/0,I.sortObjects)}Pl(_,L,0,I.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),I.sortObjects===!0&&T.sort(kt,ie),Je=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Je&&C.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&Z.beginShadows();let z=E.state.shadowsArray;if(ct.render(z,_,L),Dt===!0&&Z.endShadows(),(O&&U.hasRenderPass())===!1){let wt=T.opaque,ut=T.transmissive;if(E.setupLights(),L.isArrayCamera){let _t=L.cameras;if(ut.length>0)for(let At=0,Vt=_t.length;At<Vt;At++){let Zt=_t[At];_p(wt,ut,_,Zt)}Je&&C.render(_);for(let At=0,Vt=_t.length;At<Vt;At++){let Zt=_t[At];yp(T,_,Zt,Zt.viewport)}}else ut.length>0&&_p(wt,ut,_,L),Je&&C.render(_),yp(T,_,L)}et!==null&&H===0&&(Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et)),O&&U.end(I),_.isScene===!0&&_.onAfterRender(I,_,L),lt.resetDefaultState(),X=-1,j=null,w.pop(),w.length>0?(E=w[w.length-1],Ht.setTextureUnits(E.state.textureUnits),Dt===!0&&Z.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,F!==null&&F.renderEnd()};function Pl(_,L,G,O){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let wt=L.isArrayCamera?rt:Yt;if(!_.frustumCulled||_.intersectsFrustum(wt)){O&&fe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(jt);let ut=st.update(_),_t=_.material;_t.visible&&T.push(_,ut,_t,G,fe.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let wt=L.isArrayCamera?rt:Yt;if(!_.frustumCulled||_.intersectsFrustum(wt)){let ut=st.update(_),_t=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),fe.copy(_.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),fe.copy(ut.boundingSphere.center)),fe.applyMatrix4(_.matrixWorld).applyMatrix4(jt)),Array.isArray(_t)){let At=ut.groups;for(let Vt=0,Zt=At.length;Vt<Zt;Vt++){let Mt=At[Vt],Kt=_t[Mt.materialIndex];Kt&&Kt.visible&&T.push(_,ut,Kt,G,fe.z,Mt,L)}}else _t.visible&&T.push(_,ut,_t,G,fe.z,null,L)}}}let mt=_.children;for(let wt=0,ut=mt.length;wt<ut;wt++)Pl(mt[wt],L,G,O)}function yp(_,L,G,O){let{opaque:z,transmissive:mt,transparent:wt}=_;E.setupLightsView(G),Dt===!0&&Z.setGlobalState(I.clippingPlanes,G),O&&gt.viewport(tt.copy(O)),z.length>0&&Ji(z,L,G),mt.length>0&&Ji(mt,L,G),wt.length>0&&Ji(wt,L,G),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function _p(_,L,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let Mt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new Re(1,1,{generateMipmaps:!0,type:Mt?Ye:os,minFilter:sn,samples:Math.max(4,ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let mt=E.state.transmissionRenderTarget[O.id],wt=O.viewport||tt;mt.setSize(wt.z*I.transmissionResolutionScale,wt.w*I.transmissionResolutionScale);let ut=I.getRenderTarget(),_t=I.getActiveCubeFace(),At=I.getActiveMipmapLevel();I.setRenderTarget(mt),I.getClearColor(B),at=I.getClearAlpha(),at<1&&I.setClearColor(16777215,.5),I.clear(),Je&&C.render(G);let Vt=I.toneMapping;I.toneMapping=ks;let Zt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Dt===!0&&Z.setGlobalState(I.clippingPlanes,O),Ji(_,G,O),Ht.updateMultisampleRenderTarget(mt),Ht.updateRenderTargetMipmap(mt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Kt=0,Ee=L.length;Kt<Ee;Kt++){let de=L[Kt],{object:ce,geometry:Ze,material:Et,group:ns}=de;if(Et.side===rs&&ce.layers.test(O.layers)){let se=Et.side;Et.side=qe,Et.needsUpdate=!0,vp(ce,G,O,Ze,Et,ns),Et.side=se,Et.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ht.updateMultisampleRenderTarget(mt),Ht.updateRenderTargetMipmap(mt))}I.setRenderTarget(ut,_t,At),I.setClearColor(B,at),Zt!==void 0&&(O.viewport=Zt),I.toneMapping=Vt}function Ji(_,L,G){let O=L.isScene===!0?L.overrideMaterial:null;for(let z=0,mt=_.length;z<mt;z++){let wt=_[z],{object:ut,geometry:_t,group:At}=wt,Vt=wt.material;Vt.allowOverride===!0&&O!==null&&(Vt=O),ut.layers.test(G.layers)&&vp(ut,L,G,_t,Vt,At)}}function vp(_,L,G,O,z,mt){F!==null&&z.isNodeMaterial&&F.setObject(_,z),_.onBeforeRender(I,L,G,O,z,mt),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),z.onBeforeRender(I,L,G,O,_,mt),z.transparent===!0&&z.side===rs&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,I.renderBufferDirect(G,L,O,z,_,mt),z.side=Tn,z.needsUpdate=!0,I.renderBufferDirect(G,L,O,z,_,mt),z.side=rs):I.renderBufferDirect(G,L,O,z,_,mt),_.onAfterRender(I,L,G,O,z,mt)}function bp(_){let L=0;for(let G of _)G.texture!==null&&L++;return L}function Va(_,L,G){L.isScene!==!0&&(L=$e);let O=Ut.get(_),z=E.state.lights,mt=E.state.shadowsArray,wt=z.state.version,ut=Q.getParameters(_,z.state,mt,L,G,E.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ut),At=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;let Vt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=M.get(_.envMap||O.environment,Vt),O.envMapRotation=O.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,At===void 0&&(_.addEventListener("dispose",oe),At=new Map,O.programs=At,O.programVariants=new Map);let Zt=At.get(_t);if(Zt!==void 0){if(O.currentProgram===Zt&&O.lightsStateVersion===wt)return Sp(_,ut),Zt}else ut.uniforms=Q.getUniforms(_),F!==null&&_.isNodeMaterial&&F.build(_,G,ut),_.onBeforeCompile(ut,I),Zt=Q.acquireProgram(ut,_t),At.set(_t,Zt),O.uniforms=ut.uniforms;let Mt=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Mt.clippingPlanes=Z.uniform),Sp(_,ut),O.needsLights=cd(_),O.lightsStateVersion=wt,O.needsLights&&(Mt.ambientLightColor.value=z.state.ambient,Mt.lightProbe.value=z.state.probe,Mt.sunLights.value=z.state.sun,Mt.sunLightShadows.value=z.state.sunShadow,Mt.directionalLights.value=z.state.directional,Mt.directionalLightShadows.value=z.state.directionalShadow,Mt.spotLights.value=z.state.spot,Mt.spotLightShadows.value=z.state.spotShadow,Mt.rectAreaLights.value=z.state.rectArea,Mt.ltc_1.value=z.state.rectAreaLTC1,Mt.ltc_2.value=z.state.rectAreaLTC2,Mt.pointLights.value=z.state.point,Mt.pointLightShadows.value=z.state.pointShadow,Mt.hemisphereLights.value=z.state.hemi,Mt.sunShadowMatrix.value=z.state.sunShadowMatrix,Mt.sunShadowCascade.value=z.state.sunShadowCascade,Mt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Mt.spotLightMatrix.value=z.state.spotLightMatrix,Mt.spotLightMap.value=z.state.spotLightMap,Mt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=bp(E.state.lightProbeGridArray),O.currentProgram=Zt,O.uniformsList=null,Zt}function rd(_,L,G,O,z){let mt=Ut.get(_),wt=mt.currentProgram.id+","+O+","+z,ut=mt.programVariants.get(wt);return ut===void 0?(ut=Va(_,L,G),mt.programVariants.set(wt,ut)):(mt.currentProgram=ut,mt.uniformsList=null,mt.outputColorSpace=O,mt.toneMapping=z),ut}function wp(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=Na.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Sp(_,L){let G=Ut.get(_);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function od(_,L,G,O,z){L.isScene!==!0&&(L=$e),Ht.resetTextureUnits();let mt=L.fog,wt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,ut=et===null?I.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:$t.workingColorSpace,_t=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,At=M.get(O.envMap||wt,_t),Vt=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Zt=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Mt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,Ee=!!G.morphAttributes.color,de=ks;O.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(de=I.toneMapping);let ce=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ze=ce!==void 0?ce.length:0,Et=Ut.get(O),ns=E.state.lights;if(Dt===!0&&(ye===!0||_!==j)){let we=_===j&&O.id===X;Z.setState(O,_,we)}let se=!1,Un=!1;O.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==ns.state.version||z.isBatchedMesh&&Et.batching===!1||!z.isBatchedMesh&&Et.batching===!0||z.isBatchedMesh&&Et.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Et.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Et.instancing===!1||!z.isInstancedMesh&&Et.instancing===!0||z.isSkinnedMesh&&Et.skinning===!1||!z.isSkinnedMesh&&Et.skinning===!0||z.isInstancedMesh&&Et.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Et.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Et.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Et.instancingMorph===!1&&z.morphTexture!==null||Et.envMap!==At||O.fog===!0&&Et.fog!==mt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Z.numPlanes||Et.numIntersection!==Z.numIntersection)||Et.vertexAlphas!==Vt||Et.vertexTangents!==Zt||Et.morphTargets!==Mt||Et.morphNormals!==Kt||Et.morphColors!==Ee||Et.morphTargetsCount!==Ze||Et.numLightProbeGrids!==bp(E.state.lightProbeGridArray)?se=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==de)&&(Un=!0):(se=!0,Et.__version=O.version);let Ke=Et.currentProgram;(se===!0||Un===!0)&&(Ke=Un===!0?rd(O,L,z,ut,de):Va(O,L,z),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Ke,Et));let Zi=!1,cn=!1,Fn=!1,te=Ke.getUniforms(),Ge=Et.uniforms;if(gt.useProgram(Ke.program)&&(Zi=!0,cn=!0,Fn=!0),O.id!==X&&(X=O.id,cn=!0),Zi||j!==_){gt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),te.setValue(N,"projectionMatrix",_.projectionMatrix),te.setValue(N,"viewMatrix",_.matrixWorldInverse);let Fe=te.map.cameraPosition;Fe!==void 0&&Fe.setValue(N,De.setFromMatrixPosition(_.matrixWorld)),ve.logarithmicDepthBuffer&&te.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&te.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),j!==_&&(j=_,cn=!0,Fn=!0)}if(Et.needsLights&&(ns.state.sunShadowMap.length>0&&te.setValue(N,"sunShadowMap",ns.state.sunShadowMap,Ht),ns.state.directionalShadowMap.length>0&&te.setValue(N,"directionalShadowMap",ns.state.directionalShadowMap,Ht),ns.state.spotShadowMap.length>0&&te.setValue(N,"spotShadowMap",ns.state.spotShadowMap,Ht),ns.state.pointShadowMap.length>0&&te.setValue(N,"pointShadowMap",ns.state.pointShadowMap,Ht)),z.isSkinnedMesh){te.setOptional(N,z,"bindMatrix"),te.setOptional(N,z,"bindMatrixInverse");let we=z.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),te.setValue(N,"boneTexture",we.boneTexture,Ht))}z.isBatchedMesh&&(te.setOptional(N,z,"batchingTexture"),te.setValue(N,"batchingTexture",z._matricesTexture,Ht),te.setOptional(N,z,"batchingIdTexture"),te.setValue(N,"batchingIdTexture",z._indirectTexture,Ht),te.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&te.setValue(N,"batchingColorTexture",z._colorsTexture,Ht));let Es=G.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&K.update(z,G,Ke),(cn||Et.receiveShadow!==z.receiveShadow)&&(Et.receiveShadow=z.receiveShadow,te.setValue(N,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(Ge.envMapIntensity.value=L.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=qx()),cn){if(te.setValue(N,"toneMappingExposure",I.toneMappingExposure),Et.needsLights&&ld(Ge,Fn),mt&&O.fog===!0&&ot.refreshFogUniforms(Ge,mt),ot.refreshMaterialUniforms(Ge,O,ft,St,E.state.transmissionRenderTarget[_.id]),Et.needsLights&&Et.numLightProbeGrids>0){let we=S,Fe=0;for(let Ws of E.state.lightProbeGridArray)Ws.texture!==null&&(we.textures[Fe]=Ws.texture,we.min[Fe]=Ws.boundingBox.min,we.max[Fe]=Ws.boundingBox.max,we.resolution[Fe]=Ws.resolution,Fe++);for(let Ws in we)we[Ws].length=Fe;Ge.probesSH.value=we.textures,Ge.probesMin.value=we.min,Ge.probesMax.value=we.max,Ge.probesResolution.value=we.resolution}Na.upload(N,wp(Et),Ge,Ht)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Na.upload(N,wp(Et),Ge,Ht),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&te.setValue(N,"center",z.center),te.setValue(N,"modelViewMatrix",z.modelViewMatrix),te.setValue(N,"normalMatrix",z.normalMatrix),te.setValue(N,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let we=O.uniformsGroups;for(let Fe=0,Ws=we.length;Fe<Ws;Fe++){let Ep=we[Fe];Ct.update(Ep,Ke),Ct.bind(Ep,Ke)}}return Ke}function ld(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function cd(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(_,L,G){let O=Ut.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ut.get(_.texture).__webglTexture=L,Ut.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let G=Ut.get(_);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,G=0){et=_,Y=L,H=G;let O=null,z=!1,mt=!1;if(_){let ut=Ut.get(_);if(ut.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(N.FRAMEBUFFER,ut.__webglFramebuffer),tt.copy(_.viewport),vt.copy(_.scissor),Lt=_.scissorTest,gt.viewport(tt),gt.scissor(vt),gt.setScissorTest(Lt),X=-1;return}else if(ut.__webglFramebuffer===void 0)Ht.setupRenderTarget(_);else if(ut.__hasExternalTextures)Ht.rebindTextures(_,Ut.get(_.texture).__webglTexture,Ut.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Vt=_.depthTexture;if(ut.__boundDepthTexture!==Vt){if(Vt!==null&&Ut.has(Vt)&&(_.width!==Vt.image.width||_.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(_)}}let _t=_.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(mt=!0);let At=Ut.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(At[L])?O=At[L][G]:O=At[L],z=!0):_.samples>0&&Ht.useMultisampledRTT(_)===!1?O=Ut.get(_).__webglMultisampledFramebuffer:Array.isArray(At)?O=At[G]:O=At,tt.copy(_.viewport),vt.copy(_.scissor),Lt=_.scissorTest}else tt.copy(It).multiplyScalar(ft).floor(),vt.copy(Qt).multiplyScalar(ft).floor(),Lt=re;if(G!==0&&(O=V),gt.bindFramebuffer(N.FRAMEBUFFER,O)&&gt.drawBuffers(_,O),gt.viewport(tt),gt.scissor(vt),gt.setScissorTest(Lt),z){let ut=Ut.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ut.__webglTexture,G)}else if(mt){let ut=L;for(let _t=0;_t<_.textures.length;_t++){let At=Ut.get(_.textures[_t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_t,At.__webglTexture,G,ut)}}else if(_!==null&&G!==0){let ut=Ut.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,G)}X=-1};function Mp(_){let L=Ut.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=ve.textureFormatReadable(_.format),L.__typeReadable=ve.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,G,O,z,mt,wt,ut=0){if(!(_&&_.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ut.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&wt!==void 0&&(_t=_t[wt],Array.isArray(_t)&&(_t=_t[0])),_t){gt.bindFramebuffer(N.FRAMEBUFFER,_t);try{let At=_.textures[ut],Vt=At.format,Zt=At.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ut);let Mt=Mp(At);if(Mt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-O&&G>=0&&G<=_.height-z&&N.readPixels(L,G,O,z,it.convert(Vt),it.convert(Zt),mt)}finally{let At=et!==null?Ut.get(et).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(_,L,G,O,z,mt,wt,ut=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ut.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&wt!==void 0&&(_t=_t[wt],Array.isArray(_t)&&(_t=_t[0])),_t)if(L>=0&&L<=_.width-O&&G>=0&&G<=_.height-z){gt.bindFramebuffer(N.FRAMEBUFFER,_t);let At=_.textures[ut],Vt=At.format,Zt=At.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ut);let Mt=Mp(At);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(L,G,O,z,it.convert(Vt),it.convert(Zt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Ee=et!==null?Ut.get(et).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Ee);let de=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await kh(N,de,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Kt),N.deleteSync(de),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,G=0){let O=Math.pow(2,-G),z=Math.floor(_.image.width*O),mt=Math.floor(_.image.height*O),wt=L!==null?L.x:0,ut=L!==null?L.y:0;Ht.setTexture2D(_,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,wt,ut,z,mt),gt.unbindTexture()},this.copyTextureToTexture=function(_,L,G=null,O=null,z=0,mt=0){let wt,ut,_t,At,Vt,Zt,Mt,Kt,Ee,de=_.isCompressedTexture?_.mipmaps[mt]:_.image;if(G!==null)wt=G.max.x-G.min.x,ut=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,Vt=G.min.y,Zt=G.isBox3?G.min.z:0;else{let te=Math.pow(2,-z);wt=Math.floor(de.width*te),ut=Math.floor(de.height*te),_.isDataArrayTexture?_t=de.depth:_.isData3DTexture?_t=Math.floor(de.depth*te):_t=1,At=0,Vt=0,Zt=0}O!==null?(Mt=O.x,Kt=O.y,Ee=O.z):(Mt=0,Kt=0,Ee=0);let ce=it.convert(L.format),Ze=it.convert(L.type),Et;L.isData3DTexture?(Ht.setTexture3D(L,0),Et=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ht.setTexture2DArray(L,0),Et=N.TEXTURE_2D_ARRAY):(Ht.setTexture2D(L,0),Et=N.TEXTURE_2D),gt.activeTexture(N.TEXTURE0),gt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),gt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),gt.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let ns=gt.getParameter(N.UNPACK_ROW_LENGTH),se=gt.getParameter(N.UNPACK_IMAGE_HEIGHT),Un=gt.getParameter(N.UNPACK_SKIP_PIXELS),Ke=gt.getParameter(N.UNPACK_SKIP_ROWS),Zi=gt.getParameter(N.UNPACK_SKIP_IMAGES);gt.pixelStorei(N.UNPACK_ROW_LENGTH,de.width),gt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de.height),gt.pixelStorei(N.UNPACK_SKIP_PIXELS,At),gt.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),gt.pixelStorei(N.UNPACK_SKIP_IMAGES,Zt);let cn=_.isDataArrayTexture||_.isData3DTexture,Fn=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let te=Ut.get(_),Ge=Ut.get(L),Es=Ut.get(te.__renderTarget),we=Ut.get(Ge.__renderTarget);gt.bindFramebuffer(N.READ_FRAMEBUFFER,Es.__webglFramebuffer),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Fe=0;Fe<_t;Fe++)cn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(_).__webglTexture,z,Zt+Fe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(L).__webglTexture,mt,Ee+Fe)),N.blitFramebuffer(At,Vt,At+wt,Vt+ut,Mt,Kt,Mt+wt,Kt+ut,N.DEPTH_BUFFER_BIT,N.NEAREST);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||_.isRenderTargetTexture||Ut.has(_)){let te=Ut.get(_),Ge=Ut.get(L);gt.bindFramebuffer(N.READ_FRAMEBUFFER,R),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let Es=0;Es<_t;Es++)cn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.__webglTexture,z,Zt+Es):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,te.__webglTexture,z),Fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.__webglTexture,mt,Ee+Es):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ge.__webglTexture,mt),z!==0?N.blitFramebuffer(At,Vt,At+wt,Vt+ut,Mt,Kt,Mt+wt,Kt+ut,N.COLOR_BUFFER_BIT,N.NEAREST):Fn?N.copyTexSubImage3D(Et,mt,Mt,Kt,Ee+Es,At,Vt,wt,ut):N.copyTexSubImage2D(Et,mt,Mt,Kt,At,Vt,wt,ut);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fn?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(Et,mt,Mt,Kt,Ee,wt,ut,_t,ce,Ze,de.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,mt,Mt,Kt,Ee,wt,ut,_t,ce,de.data):N.texSubImage3D(Et,mt,Mt,Kt,Ee,wt,ut,_t,ce,Ze,de):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,Mt,Kt,wt,ut,ce,Ze,de.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,Mt,Kt,de.width,de.height,ce,de.data):N.texSubImage2D(N.TEXTURE_2D,mt,Mt,Kt,wt,ut,ce,Ze,de);gt.pixelStorei(N.UNPACK_ROW_LENGTH,ns),gt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se),gt.pixelStorei(N.UNPACK_SKIP_PIXELS,Un),gt.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),gt.pixelStorei(N.UNPACK_SKIP_IMAGES,Zi),mt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Et),gt.unbindTexture()},this.initRenderTarget=function(_){Ut.get(_).__webglFramebuffer===void 0&&Ht.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ht.setTextureCube(_,0):_.isData3DTexture?Ht.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ht.setTexture2DArray(_,0):Ht.setTexture2D(_,0),gt.unbindTexture()},this.resetState=function(){Y=0,H=0,et=null,gt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Su={type:"change"},Jc={type:"start"},Eu={type:"end"},jo=new yn,Mu=new ts,Yx=Math.cos(70*ls.DEG2RAD),Ne=new P,cs=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$c=1e-6,Qo=class extends vi{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mn.ROTATE,MIDDLE:Mn.DOLLY,RIGHT:Mn.PAN},this.touches={ONE:En.ROTATE,TWO:En.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new We,this._lastTargetPosition=new P,this._quat=new We().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Aa,this._sphericalDelta=new Aa,this._scale=1,this._panOffset=new P,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new P,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jx.bind(this),this._onPointerDown=$x.bind(this),this._onPointerUp=Zx.bind(this),this._onContextMenu=ny.bind(this),this._onMouseWheel=Qx.bind(this),this._onKeyDown=ty.bind(this),this._onTouchStart=ey.bind(this),this._onTouchMove=sy.bind(this),this._onMouseDown=Kx.bind(this),this._onMouseMove=jx.bind(this),this._interceptControlDown=ay.bind(this),this._interceptControlUp=iy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ne.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Su),this.update(),this.state=ne.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(s)&&isFinite(a)&&(s<-Math.PI?s+=cs:s>Math.PI&&(s-=cs),a<-Math.PI?a+=cs:a>Math.PI&&(a-=cs),s<=a?this._spherical.theta=Math.max(s,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+a)/2?Math.max(s,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=r!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Ne.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),i=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(jo.origin.copy(this.object.position),jo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jo.direction))<Yx?this.object.lookAt(this.target):(Mu.setFromNormalAndCoplanarPoint(this.object.up,this.target),jo.intersectPlane(Mu,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>$c||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$c||this._lastTargetPosition.distanceToSquared(this.target)>$c?(this.dispatchEvent(Su),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?cs/60*this.autoRotateSpeed*t:cs/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){let s=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;Ne.copy(a).sub(this.target);let i=Ne.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*i/s.clientHeight,this.object.matrix),this._panUp(2*e*i/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let s=this.domElement.getBoundingClientRect(),a=t-s.left,i=e-s.top,r=s.width,o=s.height;this._mouse.x=a/r*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cs*this._rotateDelta.x/e.clientHeight),this._rotateUp(cs*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(cs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-cs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(cs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-cs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(s,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(s,a)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),s=t.pageX-e.x,a=t.pageY-e.y,i=Math.sqrt(s*s+a*a);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let s=this._getSecondPointerPosition(t),a=.5*(t.pageX+s.x),i=.5*(t.pageY+s.y);this._rotateEnd.set(a,i)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cs*this._rotateDelta.x/e.clientHeight),this._rotateUp(cs*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(s,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),s=t.pageX-e.x,a=t.pageY-e.y,i=Math.sqrt(s*s+a*a);this._dollyEnd.set(0,i),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}};function $x(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Jx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Zx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Eu),this.state=ne.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Kx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Mn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ne.DOLLY;break;case Mn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ne.ROTATE}break;case Mn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Jc)}function jx(n){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Qx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(n.preventDefault(),this.dispatchEvent(Jc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Eu))}function ty(n){this.enabled!==!1&&this._handleKeyDown(n)}function ey(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case En.ROTATE:if(this.enableRotate===!1){this.state=ne.NONE;break}this._handleTouchStartRotate(n),this.state=ne.TOUCH_ROTATE;break;case En.PAN:if(this.enablePan===!1){this.state=ne.NONE;break}this._handleTouchStartPan(n),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case En.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ne.TOUCH_DOLLY_PAN;break;case En.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Jc)}function sy(n){switch(this._trackPointer(n),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ne.NONE}}function ny(n){this.enabled!==!1&&n.preventDefault()}function ay(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var fs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ry=new Xn(-1,1,1,-1,0,1),Zc=class extends Se{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}},oy=new Zc,Cn=class{constructor(t){this._mesh=new Me(oy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ry)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var tl=class extends fs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=an.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Cn(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zi=class extends fs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){let a=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}},el=class extends fs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let s=t.getSize(new Tt);this._width=s.width,this._height=s.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tl(Ua),this.copyPass.material.blending=tn,this.timer=new qn}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),s=!1;for(let a=0,i=this.passes.length;a<i;a++){let r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),r.needsSwap){if(s){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zi!==void 0&&(r instanceof zi?s=!0:r instanceof el&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let s=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(s,a),this.renderTarget2.setSize(s,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var nl=class extends fs{constructor(t,e,s=null,a=null,i=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ft}render(t,e,s){let a=t.autoClear;t.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}};var Tu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Fa=class n extends fs{constructor(t,e=1,s,a){super(),this.strength=e,this.radius=s,this.threshold=a,this.resolution=t!==void 0?new Tt(t.x,t.y):new Tt(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(i,r,{type:Ye,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Re(i,r,{type:Ye,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new Re(i,r,{type:Ye,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+p,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),i=Math.round(i/2),r=Math.round(r/2)}let o=Tu;this.highPassUniforms=an.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Tt(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=an.clone(Ua.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:Ua.vertexShader,fragmentShader:Ua.fragmentShader,premultipliedAlpha:!0,blending:en,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new Hn,this._fsQuad=new Cn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let s=Math.round(t/2),a=Math.round(e/2);this.renderTargetBright.setSize(s,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,a),this.renderTargetsVertical[i].setSize(s,a),this.separableBlurMaterials[i].uniforms.invSize.value=new Tt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2)}render(t,e,s,a,i){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[],s=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(s*s))/s);let a=[],i=[];for(let r=1;r<t;r+=2){let o=e[r],l=r+1<t?e[r+1]:0,c=o+l;a.push((r*o+(r+1)*l)/c),i.push(c)}return new xe({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Tt(.5,.5)},direction:{value:new Tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:a},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Fa.BlurDirectionX=new Tt(1,0);Fa.BlurDirectionY=new Tt(0,1);var Hi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var al=class extends fs{constructor(){super(),this.isOutputPass=!0,this.uniforms=an.clone(Hi.uniforms),this.material=new Ea({name:Hi.name,uniforms:this.uniforms,vertexShader:Hi.vertexShader,fragmentShader:Hi.fragmentShader}),this._fsQuad=new Cn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Si?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$n?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ti?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ai?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ei&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jn={ultra:{scale:1,minScale:.85,maxDpr:2.5,tex:4096,seg:192,plume:14e3,stars:9e3,lines:18,steps:240,bloom:{strength:.5,radius:.5,threshold:.8,res:1}},high:{scale:1,minScale:.75,maxDpr:2,tex:2048,seg:128,plume:7e3,stars:6e3,lines:14,steps:180,bloom:{strength:.45,radius:.45,threshold:.82,res:1}},medium:{scale:.85,minScale:.7,maxDpr:1.5,tex:1024,seg:96,plume:3500,stars:3500,lines:10,steps:120,bloom:{strength:.4,radius:.4,threshold:.85,res:.5}},low:{scale:.65,minScale:.5,maxDpr:1,tex:512,seg:48,plume:2400,stars:1500,lines:7,steps:80,bloom:null}},Ds=["low","medium","high","ultra"],Hs={frames:90,fast:18.5,keepHigh:19.5,slow:34,timeout:6e3,minFrames:15},Gi={fps:30,seconds:4,step:.1};function Au(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function Cu(n){let t=new Jo({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});return t.toneMapping=$n,t.toneMappingExposure=1.05,t.outputColorSpace=ke,t.localClippingEnabled=!0,t.setClearColor(66055,1),t}function Ru(n,t,e){let s=null,a=null,i=null;return{build(r){i=r,s&&(s.dispose(),s=null,a=null),i.bloom&&(s=new sl(n),s.addPass(new nl(t,e)),a=new Fa(new Tt(1,1),i.bloom.strength,i.bloom.radius,i.bloom.threshold),s.addPass(a),s.addPass(new al))},resize(r,o,l){s&&(s.setPixelRatio(l),s.setSize(r,o),a.resolution.set(r*l*i.bloom.res,o*l*i.bloom.res))},render(){s?s.render():n.render(t,e)}}}var Kc={_about:"Every word the tool shows, in English. To translate, copy this file as strings.<language>.json, translate the values (never the keys) and keep the {placeholders} as they are. Numbers and units come from worlds.json.",start:{eyebrow:"Solar system chemistry",lead:"Two small moons hide oceans under their ice. Use real spacecraft results to find out how salty they are, and how scientists can tell the oceans are there at all.",choose:"Choose a world",checking:"Checking graphics\u2026",start:"Start",status_measuring:"Measuring {tier} graphics\u2026",status_result:"Graphics: {tier} ({fps} frames per second measured)",status_unmeasured:"Graphics: {tier} (could not measure)",status_chosen:"Graphics: {tier} (chosen)",graphics:"Graphics",auto:"Auto",no_webgl:"This browser cannot show the 3D view (WebGL is off or not supported). Try another browser, or ask your instructor for the worksheet version."},tiers:{ultra:"Ultra",high:"High",medium:"Medium",low:"Low"},top:{world:"World",graphics:"Graphics",about:"About",menu:"Start screen"},worlds:{enceladus:{name:"Enceladus",host:"moon of Saturn",pick:"Salt in the spray",map_credit:"Surface: Cassini map, enhanced colour (NASA/JPL-Caltech/SSI/LPI)"},europa:{name:"Europa",host:"moon of Jupiter",pick:"An ocean that conducts",map_credit:"Surface: Voyager and Galileo mosaic, colour added (USGS, NASA/JPL)"}},view:{not_to_scale:"Not to scale",not_to_scale_note:"Sizes, distances and layer thicknesses are drawn for clarity, not to scale.",cutaway:"Cutaway",labels:"Labels",plume:"Spray",field:"Jupiter's field",inside:"Inside",inside_ocean:"Salty ocean",inside_ice:"Solid ice only",pause:"Pause motion",resume:"Resume motion",controls:"View controls",rotate_help:"3D view. Drag, or use the arrow keys, to turn it; scroll, or use + and \u2212, to zoom. The Text view tab describes what is shown.",map_drawn:"Surface: drawn for this tool"},labels:{enceladus:"Enceladus",europa:"Europa",saturn:"Saturn (far away)",jupiter:"Jupiter (far away)",stripes:'Warm cracks ("tiger stripes")',plume:"Spray of vapour and ice grains",ice:"Ice shell",ocean:"Salty ocean",core:"Rocky core",interior:"Rocky interior",chaos:"Young chaos terrain (Tara Regio)",induced:"Field made by the ocean",galileo:"Galileo spacecraft (path)",no_ocean:"Solid ice (no ocean)"},panel:{tabs:{data:"Data",samples:"Samples",describe:"Text view",try:"Try it"},source:"Source",status:{sourced:"From the source",calculated:"Calculated from sourced values",model:"Setting for this tool"},show_source:"About this value"},enceladus:{intro:"Cassini flew through the spray from Enceladus's south pole and through Saturn's E ring, which the spray feeds. Its dust analyser broke ice grains apart and measured what was in them.",cards:{salt:"Salt in salt-rich grains",salts:"Salts found",ering:"Out in the E ring",vents:"Close to the vents",phosphate:"Phosphate in the ocean",why:"Why phosphate stays dissolved",seawater:"Earth's seawater, for comparison"},ering_text:"{salt_poor} almost pure ice; {salt_rich} salt-rich",vents_text:"{share} is in salt-rich grains",phosphate_text:"{value} {unit}, at least 100 times Earth's ocean",seawater_text:"{salinity}; Na\u207A {na}; Cl\u207B {cl}",sample_head:"Sample ice grains",sample_help:"Collect grains in two places. Each salt-rich grain gives a practice reading of its salt content. Record them on your worksheet.",sample_vents:"Sample near the vents",sample_ering:"Sample in the E ring",practice_note:"Practice readings are drawn at random within the measured range of {low} to {high} {unit} and rounded to {step} {step_unit}. They are not individual Cassini measurements.",table:{n:"Grain",where:"Where",kind:"Kind",salt:"Sodium salts"},where_vents:"Near the vents",where_ering:"E ring",kind_rich:"Salt-rich",kind_poor:"Almost pure ice",trace:"Traces only",none_yet:"No grains sampled yet.",summary:"{n} grains: {rich} salt-rich, {poor} almost pure ice. Mean of the salt-rich readings: {mean} {unit}.",summary_none:"{n} grains: no salt-rich grains yet.",clear:"Clear samples",describe:{base:"Enceladus, a small white moon of Saturn, is in the centre. Saturn is a pale, banded ball far behind it.",plume_on:"A spray of vapour and ice grains rises from four warm cracks near the south pole. Round points are almost pure ice; diamond-shaped points are salt-rich grains.",plume_off:"The spray is hidden.",cut_on:"A wedge is cut out of the moon to show the layers inside: an ice shell on the outside, a salty ocean under it, and a rocky core in the middle. The layers are not drawn to scale.",cut_off:"The moon is shown whole."}},europa:{intro:"Europa sits inside Jupiter's magnetic field. As Jupiter turns, the field at Europa swings back and forth. A layer that conducts electricity would make a magnetic field of its own in response, and Galileo's magnetometer looked for it.",cards:{flip:"Jupiter's field at Europa reverses every",flyby:"Galileo's closest test flyby",result:"What the magnetometer showed",salt:"Salt on the surface"},flyby_text:"{value} {unit} above the surface, {date}",salt_text:"Irradiated sodium chloride absorbs light at {value} {unit}, seen by the Hubble Space Telescope in young chaos terrain.",test_head:"Try it: what is inside?",test_help:"Switch the inside between a salty ocean and solid ice, and watch whether Europa makes a field of its own. Then check which liquids conduct.",response_ocean:"A conducting layer: Europa makes its own field, pointing against Jupiter's change. This matches what Galileo measured.",response_ice:"No conducting layer: no field of its own. This does not match what Galileo measured.",conduct_head:"Which conducts?",conduct:{pure:{name:"Pure water",result:"Bulb dark: almost no ions."},ice:{name:"Ice",result:"Bulb dark: ions cannot move in the solid."},salt:{name:"Salt water (NaCl)",result:"Bulb lit: NaCl(s) \u2192 Na\u207A(aq) + Cl\u207B(aq). The ions carry the current."}},describe:{base:"Europa, a pale moon criss-crossed with reddish-brown lines, is in the centre. Jupiter is a large banded ball behind it.",field_on:"Curved lines show Jupiter's magnetic field sweeping past Europa. Their direction reverses back and forth.",field_off:"Jupiter's field lines are hidden.",inside_ocean:"Inside is a salty ocean. Short arrows around Europa show the field the ocean makes, which reverses with Jupiter's.",inside_ice:"Inside is solid ice only. Europa makes no field of its own.",cut_on:"A wedge is cut out to show the ice shell, the layer under it and the rocky interior. The layers are not drawn to scale.",cut_off:"The moon is shown whole."},clock:"Time shown (sped up): {h} h. Jupiter's field at Europa reverses every {p} {unit}."},about:{title:"About this tool",what:"A browser tool for learning solution chemistry from the oceans of Enceladus and Europa. It runs on any computer with a web browser and sends nothing anywhere.",scale:"The 3D views are not to scale. Sizes, distances and layer thicknesses are drawn so they can be seen.",values:'Every value shown has a source. Select "About this value" beside it to see where it comes from.',maps:"Pictures: Enceladus is Cassini's global colour map (NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute); its colours are enhanced, reaching into ultraviolet and infrared. Europa is the USGS Voyager and Galileo global mosaic (USGS Astrogeology, NASA/JPL); it is black and white, so the colour is added. Jupiter is Cassini's map from its December 2000 flyby (NASA/JPL/Space Science Institute). Saturn's band colours are measured from Cassini's October 2004 portrait, from the southern half, and repeated in the north; its rings are Cassini's natural-colour scan from the C ring to the F ring (both NASA/JPL/Space Science Institute). The faces of the cutaway are drawn, not photographed.",made_by:"Made by {author}, {affiliation}.",made_by_review:"Author's name withheld for review.",ai:"The code and drafts of the text were developed with the help of generative AI tools. The author checked every scientific value against the cited sources and is responsible for all content.",licence:"Code: MIT licence. Text and data: CC BY 4.0. Fonts: SIL Open Font License. three.js: MIT licence.",close:"Close"},explain:{_about:'Text for the "About this value" box. Keys s1, s2 \u2026 are sentences; f1, f2 \u2026 are formulas in TeX, made into HTML with KaTeX when app.js is built. [[path]] in a formula is a value from data/worlds.json ([[path|n]]: n significant figures). Physics steps use p1 \u2026 and pf1 \u2026.',head_picture:"Picture",head_why:"Why it matters",head_work:"Work it out",head_physics:"The physics",head_value:"The value",assumes:"Assumes",example_note:"Worked example; the numbers chosen for it are listed in the data file as settings, not measurements.",enceladus:{salt_rich_grain_salt:{why:"Percent by mass is the grams of solute in every 100 grams of the mixture. Cassini's dust analyser found sodium salts at this level in the salt-rich grains. The scientists concluded that grains this salty must have frozen from liquid salt water: an ocean under the ice.",alt:"A bar standing for the melted grain: a thin slice is the salt, the rest is water.",assume:"All the salt is treated as sodium chloride, the main salt found, at a round value inside the measured range.",s1:"Melt some salt-rich grains. Percent by mass gives the grams of salt:",f1:"[[examples.basis_mass]]\\ \\cancel{\\text{g melt}}\\times\\dfrac{[[examples.salt_percent]]\\ \\text{g NaCl}}{100\\ \\cancel{\\text{g melt}}}=[[worked.salt_mass]]\\ \\text{g NaCl}",s2:"The rest is water. Change grams to kilograms:",f2:"[[worked.water_mass]]\\ \\cancel{\\text{g}}\\ \\text{water}\\times\\dfrac{1\\ \\text{kg}}{1000\\ \\cancel{\\text{g}}}=[[worked.water_kg]]\\ \\text{kg water}",s3:"Change grams of NaCl to millimoles with the molar mass:",f3:"[[worked.salt_mass]]\\ \\cancel{\\text{g NaCl}}\\times\\dfrac{1\\ \\cancel{\\text{mol NaCl}}}{[[chemistry.molar_mass_nacl]]\\ \\cancel{\\text{g NaCl}}}\\times\\dfrac{1000\\ \\text{mmol NaCl}}{1\\ \\cancel{\\text{mol NaCl}}}=[[worked.nacl_mmol]]\\ \\text{mmol NaCl}",s4:"In water each NaCl gives one sodium ion. Divide by the kilograms of water:",f4:"\\begin{gathered}\\text{NaCl}(s)\\longrightarrow\\text{Na}^{+}(aq)+\\text{Cl}^{-}(aq)\\\\\\dfrac{[[worked.nacl_mmol]]\\ \\text{mmol Na}^{+}}{[[worked.water_kg]]\\ \\text{kg water}}=[[worked.grain_na]]\\ \\text{mmol Na}^{+}/\\text{kg}\\end{gathered}",s5:"Compare with Earth's seawater. The units cancel, leaving how many times as much:",f5:"\\dfrac{[[earth.seawater_na]]\\ \\cancel{\\text{mmol Na}^{+}/\\text{kg}}}{[[worked.grain_na]]\\ \\cancel{\\text{mmol Na}^{+}/\\text{kg}}}=[[worked.seawater_over_grain]]",s6:"Seawater has more sodium ion than this grain, but the grain is still plainly salt water."},salts_found:{why:"All three are ionic compounds of sodium. In water each one comes apart into ions, so a grain that froze from this water carries the salts with it. Sodium carbonate gives three ions per formula unit; the other two give two each. The number of dissolved particles is what changes freezing and boiling points.",alt:"Each salt drawn as the ions it gives in water: sodium chloride and sodium hydrogen carbonate give two ions each, sodium carbonate gives three.",s1:"Each salt dissolving in water:",f1:"\\begin{aligned}\\text{NaCl}(s)&\\longrightarrow\\text{Na}^{+}(aq)+\\text{Cl}^{-}(aq)\\\\\\text{NaHCO}_3(s)&\\longrightarrow\\text{Na}^{+}(aq)+\\text{HCO}_3^{-}(aq)\\\\\\text{Na}_2\\text{CO}_3(s)&\\longrightarrow2\\,\\text{Na}^{+}(aq)+\\text{CO}_3^{2-}(aq)\\end{aligned}",s2:"Molar masses from the atomic weights:",f2:"\\begin{aligned}\\text{NaCl}&:\\ [[chemistry.atomic_weight_na]]+[[chemistry.atomic_weight_cl]]=[[chemistry.molar_mass_nacl]]\\ \\text{g/mol}\\\\\\text{NaHCO}_3&:\\ [[chemistry.atomic_weight_na]]+[[chemistry.atomic_weight_h]]+[[chemistry.atomic_weight_c]]+3([[chemistry.atomic_weight_o]])=[[chemistry.molar_mass_nahco3]]\\ \\text{g/mol}\\\\\\text{Na}_2\\text{CO}_3&:\\ 2([[chemistry.atomic_weight_na]])+[[chemistry.atomic_weight_c]]+3([[chemistry.atomic_weight_o]])=[[chemistry.molar_mass_na2co3]]\\ \\text{g/mol}\\end{aligned}"},e_ring_salt_rich_share:{why:"These percentages are counts: out of every 100 grain spectra Cassini took in the E ring, this many were of each kind. Most E-ring grains are almost pure ice; salt-rich grains are rare out there.",alt:"A grid of 100 grains: most are round (almost pure ice), a few are diamonds (salt-rich), and the rest are grey squares (not in either group).",s1:"How many salt-rich grains would you expect in a set you count?",f1:"[[examples.grains_counted]]\\ \\cancel{\\text{grains}}\\times\\dfrac{[[enceladus.e_ring_salt_rich_share]]\\ \\text{salt-rich grains}}{100\\ \\cancel{\\text{grains}}}=[[worked.e_ring_expected]]\\ \\text{salt-rich grains}",s2:"Try it on the Samples tab: sample the E ring many times and see how close you come."},near_vent_salt_rich_mass_share:{why:"Near the vents almost all the ice, by mass, is in salt-rich grains, yet out in the E ring they are rare. The salt-rich grains are larger and leave more slowly, so most of them fall back onto Enceladus; the small, salt-poor grains escape and feed the ring.",alt:"Enceladus with two grains leaving the surface: a small round grain going fast enough to escape, and a large diamond-shaped grain falling back.",s1:"Why so much mass in so few grains? Mass grows with the cube of the width, so a grain twice as wide has eight times the mass:",f1:"\\begin{gathered}m\\propto r^{3}\\\\[[examples.size_ratio]]^{3}=[[worked.mass_ratio]]\\ \\text{times the mass}\\end{gathered}",p1:"A grain escapes only if it leaves faster than the escape speed. First put GM and the radius in SI units:",pf1:"\\begin{gathered}GM=[[enceladus.gm]]\\ \\cancel{\\text{km}^3}/\\text{s}^2\\times\\dfrac{10^{9}\\ \\text{m}^3}{1\\ \\cancel{\\text{km}^3}}=[[worked.gm_si]]\\ \\text{m}^3/\\text{s}^2\\\\R=[[enceladus.radius]]\\ \\cancel{\\text{km}}\\times\\dfrac{1000\\ \\text{m}}{1\\ \\cancel{\\text{km}}}=[[worked.radius_m]]\\ \\text{m}\\end{gathered}",p2:"Then the escape speed, from setting the kinetic energy equal to the energy needed to climb out of the moon's gravity:",pf2:"v=\\sqrt{\\dfrac{2GM}{R}}=\\sqrt{\\dfrac{2\\,([[worked.gm_si]]\\ \\text{m}^3/\\text{s}^2)}{[[worked.radius_m]]\\ \\text{m}}}=\\sqrt{[[worked.escape_squared]]\\ \\text{m}^2/\\text{s}^2}=[[enceladus.escape_speed]]\\ \\text{m/s}",p3:"That is about the cruising speed of a passenger jet: on a small moon, gravity is weak. Big, slow grains fall short of it."},phosphate:{why:"Phosphorus is one of the elements every living cell on Earth needs, and it is scarce in Earth's seawater. In Enceladus's ocean, dissolved phosphate is at least 100 times as concentrated as in Earth's ocean.",alt:"One small square for Earth's ocean beside a block of 100 squares for Enceladus's ocean.",assume:'Uses the low end of "a few" millimoles per litre.',s1:"Millimoles per litre to moles per litre:",f1:"\\dfrac{[[examples.phosphate]]\\ \\cancel{\\text{mmol}}\\ \\text{PO}_4^{3-}}{1\\ \\text{L}}\\times\\dfrac{1\\ \\text{mol}}{1000\\ \\cancel{\\text{mmol}}}=[[worked.phosphate_mol]]\\ \\text{mol PO}_4^{3-}/\\text{L}",s2:"Molar mass of the phosphate ion, then grams per litre:",f2:"\\begin{gathered}[[chemistry.atomic_weight_p]]+4([[chemistry.atomic_weight_o]])=[[chemistry.molar_mass_po4]]\\ \\text{g/mol}\\\\\\dfrac{[[worked.phosphate_mol]]\\ \\cancel{\\text{mol}}}{1\\ \\text{L}}\\times\\dfrac{[[chemistry.molar_mass_po4]]\\ \\text{g}}{1\\ \\cancel{\\text{mol}}}=[[worked.phosphate_g]]\\ \\text{g/L}\\end{gathered}"},phosphate_reason:{why:"On Earth, calcium ions take phosphate out of water as solid calcium phosphate. Enceladus's ocean is rich in carbonate, which takes the calcium first as solid calcium carbonate. With the calcium gone, phosphate stays dissolved.",alt:"Calcium ions joined to carbonate ions as a solid, while phosphate ions stay free in the water.",s1:"What happens: carbonate takes the calcium out as a solid.",f1:"\\text{Ca}^{2+}(aq)+\\text{CO}_3^{2-}(aq)\\longrightarrow\\text{CaCO}_3(s)",s2:"What that holds back: with little calcium left, this solid cannot form, so phosphate stays in solution.",f2:"3\\,\\text{Ca}^{2+}(aq)+2\\,\\text{PO}_4^{3-}(aq)\\longrightarrow\\text{Ca}_3(\\text{PO}_4)_2(s)",s3:"Both solids are insoluble salts; which one forms depends on which ions are left in the water."}},earth:{seawater_salinity:{why:"Earth's ocean is the yardstick for the other oceans. Grams per kilogram is parts per thousand by mass. Sodium and chloride ions make up most of the salt.",alt:"A bar for the salt in a kilogram of seawater, split into chloride, sodium and all other ions.",s1:"Grams per kilogram as a percent by mass:",f1:"\\dfrac{[[earth.seawater_salinity]]\\ \\text{g salt}}{1\\ \\cancel{\\text{kg}}\\ \\text{seawater}}\\times\\dfrac{1\\ \\cancel{\\text{kg}}}{1000\\ \\text{g}}\\times100\\ \\%=[[worked.seawater_percent]]\\ \\%\\ \\text{by mass}",s2:"Millimoles of each ion to grams, using the atomic weights:",f2:"\\begin{aligned}\\text{Na}^{+}&:\\ \\dfrac{[[earth.seawater_na]]\\ \\cancel{\\text{mmol}}}{\\text{kg}}\\times\\dfrac{1\\ \\cancel{\\text{mol}}}{1000\\ \\cancel{\\text{mmol}}}\\times\\dfrac{[[chemistry.atomic_weight_na]]\\ \\text{g}}{1\\ \\cancel{\\text{mol}}}=[[worked.seawater_na_g]]\\ \\text{g/kg}\\\\\\text{Cl}^{-}&:\\ \\dfrac{[[earth.seawater_cl]]\\ \\cancel{\\text{mmol}}}{\\text{kg}}\\times\\dfrac{1\\ \\cancel{\\text{mol}}}{1000\\ \\cancel{\\text{mmol}}}\\times\\dfrac{[[chemistry.atomic_weight_cl]]\\ \\text{g}}{1\\ \\cancel{\\text{mol}}}=[[worked.seawater_cl_g]]\\ \\text{g/kg}\\end{aligned}",s3:"Together, as a share of all the salt:",f3:"\\dfrac{[[worked.seawater_nacl_g]]\\ \\cancel{\\text{g/kg}}}{[[earth.seawater_salinity]]\\ \\cancel{\\text{g/kg}}}\\times100\\ \\%=[[worked.seawater_nacl_share]]\\ \\%"}},europa:{field_reversal:{why:"Jupiter's magnetic field is tilted from its spin axis. As Jupiter turns, the field at Europa swings one way and then the other. That steady back-and-forth is the changing field Galileo used to test for an ocean.",alt:"A wave showing the swinging part of Jupiter's field at Europa over time, crossing zero at each reversal.",p1:"Europa goes round Jupiter in the same direction that Jupiter turns, so seen from Europa, Jupiter turns more slowly. Put Europa's orbit in hours:",pf1:"[[europa.orbital_period]]\\ \\cancel{\\text{d}}\\times\\dfrac{24\\ \\text{h}}{1\\ \\cancel{\\text{d}}}=[[worked.europa_period_h]]\\ \\text{h}",p2:"Subtract the rates (turns per hour):",pf2:"\\dfrac{1\\ \\text{turn}}{[[jupiter.rotation_period]]\\ \\text{h}}-\\dfrac{1\\ \\text{turn}}{[[worked.europa_period_h]]\\ \\text{h}}=[[worked.jupiter_rate]]-[[worked.europa_rate]]=[[worked.relative_rate]]\\ \\text{turn/h}",p3:"One turn as seen from Europa, then half of it, because the field reverses twice per turn:",pf3:"\\begin{gathered}\\dfrac{1\\ \\cancel{\\text{turn}}}{[[worked.relative_rate]]\\ \\cancel{\\text{turn}}/\\text{h}}=[[worked.synodic]]\\ \\text{h}\\\\\\dfrac{[[worked.synodic]]\\ \\text{h}}{2}=[[worked.half_synodic]]\\ \\text{h}\\ \\approx\\ [[europa.field_reversal]]\\ \\text{h}\\end{gathered}",p4:"The simple calculation agrees with the time the Galileo team gave."},flyby_altitude:{why:"To catch the field Europa's ocean makes, Galileo had to fly close: the field gets weaker quickly with distance.",alt:"A curve of field strength against height above Europa, falling as the height grows, with Galileo's flyby height marked.",p1:"Distance from Europa's centre at closest approach:",pf1:"r=R+h=[[europa.radius]]\\ \\text{km}+[[europa.flyby_altitude]]\\ \\text{km}=[[worked.flyby_distance]]\\ \\text{km}",p2:"The field of a magnet (a dipole) falls as one over the distance cubed. Compared with the surface:",pf2:"\\left(\\dfrac{R}{r}\\right)^{3}=\\left(\\dfrac{[[europa.radius]]\\ \\cancel{\\text{km}}}{[[worked.flyby_distance]]\\ \\cancel{\\text{km}}}\\right)^{3}=([[worked.flyby_ratio]])^{3}\\ \\rightarrow\\ [[worked.flyby_field_share]]\\ \\%",p3:"So at the flyby height the ocean's field still had about half its surface strength: strong enough to measure."},conducting_layer:{why:"A changing magnetic field drives electric currents in anything that conducts. Those currents make a field of their own that pushes back against the change. Galileo measured just such a field at Europa. Salt water conducts because its ions can move; solid ice hardly conducts at all.",alt:"Europa with a ring of ocean: Jupiter's field changes, currents flow round in the ocean, and the ocean's own field points against the change.",p1:"Faraday's law: the voltage driven round a loop equals how fast the magnetic flux through it changes. The minus sign is Lenz's law: the response opposes the change.",pf1:"\\mathcal{E}=-\\dfrac{\\Delta\\Phi_B}{\\Delta t}",p2:"What carries the current in the ocean: ions, free to move in the water.",pf2:"\\text{NaCl}(s)\\longrightarrow\\text{Na}^{+}(aq)+\\text{Cl}^{-}(aq)",p3:"Switch the inside to solid ice in the 3D view and the ocean's field disappears: no moving ions, no current, no answering field."},nacl_band:{why:"Salt is white, but the radiation around Jupiter damages salt crystals so that they absorb blue light near this wavelength. Take blue out of white light and what is left looks yellowish: the colour of Tara Regio. Finding this absorption there points to salt from the ocean below.",alt:"The visible spectrum from violet to red, with the absorbed band in the blue marked.",p1:"Wavelength in metres:",pf1:"\\lambda=[[europa.nacl_band]]\\ \\cancel{\\text{nm}}\\times\\dfrac{10^{-9}\\ \\text{m}}{1\\ \\cancel{\\text{nm}}}=[[worked.lambda_m]]\\ \\text{m}",p2:"Energy of one photon, E = hc/\u03BB:",pf2:"E=\\dfrac{hc}{\\lambda}=\\dfrac{([[constants.planck|4]]\\ \\text{J}\\,\\cancel{\\text{s}})([[constants.light_speed|4]]\\ \\cancel{\\text{m}}/\\cancel{\\text{s}})}{[[worked.lambda_m]]\\ \\cancel{\\text{m}}}=[[worked.photon_j]]\\ \\text{J}",p3:"In electronvolts, and for a mole of photons:",pf3:"\\begin{gathered}[[worked.photon_j]]\\ \\cancel{\\text{J}}\\times\\dfrac{1\\ \\text{eV}}{[[constants.elementary_charge|4]]\\ \\cancel{\\text{J}}}=[[worked.photon_ev]]\\ \\text{eV}\\\\[[worked.photon_j]]\\ \\cancel{\\text{J}}\\times[[constants.avogadro|4]]\\ \\text{mol}^{-1}\\times\\dfrac{1\\ \\text{kJ}}{1000\\ \\cancel{\\text{J}}}=[[worked.photon_kj_mol]]\\ \\text{kJ/mol}\\end{gathered}"}},pic:{salt:"NaCl",water:"water",melt:"melted grain",poor:"almost pure ice",rich:"salt-rich",other:"other kinds",escapes:"small grain: escapes",falls:"big grain: falls back",escape_speed:"escape speed {v}",earth_ocean:"Earth's ocean",enceladus_ocean:"Enceladus's ocean (at least)",sodium:"Na\u207A",chloride:"Cl\u207B",other_ions:"other ions",per_kg:"in 1 kg of seawater: {total}",time:"time",field:"swinging field at Europa",reversal:"reverses every {p}",height:"height above Europa",strength:"ocean's field, share of surface strength",flyby:"Galileo, {h}",jupiter_field:"Jupiter's field (changing)",currents:"currents in the ocean",ocean_field:"ocean's field (opposes the change)",violet:"violet",red:"red",absorbed:"absorbed: {nm}",solid:"solid",dissolved:"stays dissolved"}}};var Pu={_about:"Every science value the tool shows. Each entry has a value (or low and high), a unit, a source with a link, and a status: sourced (taken from the source), calculated (worked out here from sourced values), model (a choice made for the simulation, with the reason in note). Nothing scientific is typed into src/. Checked against the sources on 4 December 2026.",enceladus:{salt_rich_grain_salt:{low:.5,high:2,unit:"% by mass",what:"Sodium salts in salt-rich ice grains of Saturn's E ring",source:"Postberg, F. et al. 2009, Nature 459, 1098\u20131101, doi:10.1038/nature08046",url:"https://www.nature.com/articles/nature08046",status:"sourced"},salts_found:{value:["NaCl","NaHCO\u2083","Na\u2082CO\u2083"],unit:"",what:"Sodium salts identified in the salt-rich grains: sodium chloride and sodium carbonates",source:"Postberg et al. 2009, EPSC abstract EPSC2009-411; ESA summary of Postberg et al. 2009",url:"https://meetingorganizer.copernicus.org/EPSC2009/EPSC2009-411.pdf",status:"sourced"},e_ring_salt_poor_share:{value:90,unit:"% of grain spectra",qualifier:"more than",what:"Share of E-ring grain spectra that are almost pure water ice with only traces of sodium",source:"ESA summary of Postberg et al. 2009",url:"https://sci.esa.int/cassini-huygens/43954-sodium-salts-point-to-subsurface-ocean-on-enceladus",status:"sourced"},e_ring_salt_rich_share:{value:6,unit:"% of grain spectra",qualifier:"about",what:"Share of E-ring grain spectra that contain abundant sodium salts",source:"ESA summary of Postberg et al. 2009",url:"https://sci.esa.int/cassini-huygens/43954-sodium-salts-point-to-subsurface-ocean-on-enceladus",status:"sourced"},near_vent_salt_rich_mass_share:{value:99,unit:"% of the ejected ice mass",qualifier:"more than",what:"Share of the ice mass thrown out near the vents that is in salt-rich grains",source:"Postberg, F. et al. 2011, Nature 474, 620\u2013622, doi:10.1038/nature10175",url:"https://heibib.ub.uni-heidelberg.de/search/Record/1502717859?print=1",status:"sourced"},phosphate:{value:"a few",unit:"mmol/L",what:"Dissolved phosphate in Enceladus's ocean, at least 100 times the concentration in Earth's ocean",source:"Postberg, F. et al. 2023, Nature 618, 489\u2013493, doi:10.1038/s41586-023-05987-9; EGU 2023 abstract EGU23-5425",url:"https://meetingorganizer.copernicus.org/EGU23/EGU23-5425.html",status:"sourced"},phosphate_reason:{value:"Carbonate removes calcium and other multivalent cations as carbonate minerals, so phosphate stays dissolved",unit:"",what:"Why phosphate can build up in a carbonate-rich ocean",source:"Abundant phosphorus expected for possible life in Enceladus's ocean, NTRS 20230002394",url:"https://ntrs.nasa.gov/citations/20230002394",status:"sourced"},gm:{value:7.21037,unit:"km\xB3/s\xB2",what:"Enceladus's mass times the gravitational constant, GM",source:"JPL Solar System Dynamics, Planetary Satellite Physical Parameters",url:"https://ssd.jpl.nasa.gov/sats/phys_par/",status:"sourced"},radius:{value:252.1,unit:"km",what:"Enceladus's mean radius",source:"JPL Solar System Dynamics, Planetary Satellite Physical Parameters",url:"https://ssd.jpl.nasa.gov/sats/phys_par/",status:"sourced",sig:5},escape_speed:{value:239,unit:"m/s",what:"Speed needed to escape Enceladus from its surface, v = \u221A(2GM/R)",formula:"(2*enceladus.gm*1e9/(enceladus.radius*1e3))**0.5",source:"Worked out here from JPL's GM and radius",url:"https://ssd.jpl.nasa.gov/sats/phys_par/",sig:3,status:"calculated"}},europa:{field_reversal:{value:5.5,unit:"h",what:"Time for Jupiter's magnetic field at Europa to reverse direction",source:'NASA/JPL news release, 10 January 2000, "Galileo Findings Boost Idea of Other-Worldly Ocean"',url:"https://www.jpl.nasa.gov/news/galileo-findings-boost-idea-of-other-worldly-ocean/",status:"sourced"},flyby_altitude:{value:351,unit:"km",date:"3 January 2000",what:"Galileo's height above Europa on the flyby that tested for an ocean",source:"NASA/JPL news release, 10 January 2000",url:"https://www.jpl.nasa.gov/news/galileo-findings-boost-idea-of-other-worldly-ocean/",status:"sourced"},conducting_layer:{value:"An electrically conducting layer, such as salt water, beneath the ice best explains the magnetometer readings; ice is a poor conductor",unit:"",what:"What Galileo's magnetometer showed",source:"NASA/JPL news release, 25 August 2000 (Kivelson et al. 2000, Science 289, 1340); Khurana et al. 1998, Nature 395, 777",url:"https://www.jpl.nasa.gov/news/galileo-evidence-points-to-possible-water-world-under-europas-icy-crust",status:"sourced"},nacl_band:{value:450,unit:"nm",what:"Absorption of irradiated sodium chloride seen by the Hubble Space Telescope in young chaos terrain (Tara Regio)",source:"Trumbo, S. K., Brown, M. E. & Hand, K. P. 2019, Science Advances 5, eaaw7123",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6561749",status:"sourced"},tara_regio_center:{lat:-10,lon:75,value:"10\xB0 S, 75\xB0 W",unit:"degrees (planetographic, west longitude)",what:"Centre of Tara Regio, the chaos region with the strongest salt absorption; places it on the Europa map",source:"Gazetteer of Planetary Nomenclature, IAU WGPSN and USGS Astrogeology, feature 14296 (Tara Regio)",url:"https://planetarynames.wr.usgs.gov/Feature/14296",status:"sourced"},radius:{value:1560.8,unit:"km",what:"Europa's mean radius",source:"JPL Solar System Dynamics, Planetary Satellite Physical Parameters",url:"https://ssd.jpl.nasa.gov/sats/phys_par/",status:"sourced",sig:5},orbital_period:{value:3.551181,unit:"d",what:"Time for Europa to go once round Jupiter",source:"NASA Space Science Data Coordinated Archive, Jovian Satellite Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/joviansatfact.html",status:"sourced"}},jupiter:{_about:"Jupiter, for the field that sweeps past Europa.",rotation_period:{value:9.925,unit:"h",what:"Jupiter's rotation period (System III, which follows the magnetic field)",source:"NASA Space Science Data Coordinated Archive, Jupiter Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html",status:"sourced",sig:5},dipole_tilt:{value:9.4,unit:"\xB0",what:"Tilt of Jupiter's magnetic field to its spin axis",source:"NASA Space Science Data Coordinated Archive, Jupiter Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html",status:"sourced"}},saturn:{_about:"Saturn's size and ring edges, used to place the Cassini ring scan around the planet in the background (the background is not to scale with the moon).",equatorial_radius:{value:60268,unit:"km",what:"Saturn's equatorial radius (1 bar level)",source:"NASA Space Science Data Coordinated Archive, Saturn Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html",status:"sourced"},polar_radius:{value:54364,unit:"km",what:"Saturn's polar radius (1 bar level)",source:"NASA Space Science Data Coordinated Archive, Saturn Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html",status:"sourced"},ring_c_inner:{value:74658,unit:"km",what:"Inner edge of the C ring, from Saturn's centre",source:"NASA Space Science Data Coordinated Archive, Saturnian Rings Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/satringfact.html",status:"sourced"},ring_a_outer:{value:136780,unit:"km",what:"Outer edge of the A ring, from Saturn's centre",source:"NASA Space Science Data Coordinated Archive, Saturnian Rings Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/satringfact.html",status:"sourced"},ring_f:{value:139826,unit:"km",what:"The F ring, from Saturn's centre",source:"NASA Space Science Data Coordinated Archive, Saturnian Rings Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/satringfact.html",status:"sourced"}},earth:{seawater_salinity:{value:35,unit:"g/kg",what:"Salt in seawater of salinity 35 (3.5 % by mass)",source:"Major ions in seawater of salinity 35, University of Hawai\u02BBi OCN 623 notes; reference salinity, Millero et al. 2008",url:"https://www.soest.hawaii.edu/oceanography/courses/OCN623/Spring%202015/Salinity2015web.pdf",status:"sourced"},seawater_na:{value:469,unit:"mmol/kg",what:"Sodium ion in seawater of salinity 35",source:"University of Hawai\u02BBi OCN 623 notes",url:"https://www.soest.hawaii.edu/oceanography/courses/OCN623/Spring%202015/Salinity2015web.pdf",status:"sourced"},seawater_cl:{value:546,unit:"mmol/kg",what:"Chloride ion in seawater of salinity 35",source:"University of Hawai\u02BBi OCN 623 notes",url:"https://www.soest.hawaii.edu/oceanography/courses/OCN623/Spring%202015/Salinity2015web.pdf",status:"sourced"}},chemistry:{_about:"Atomic weights, and molar masses worked out from them.",atomic_weight_h:{value:1.008,unit:"g/mol",what:"Atomic weight of hydrogen",source:"IUPAC standard atomic weights (abridged, five significant figures)",url:"https://iupac.qmul.ac.uk/AtWt/",status:"sourced",sig:4},atomic_weight_c:{value:12.011,unit:"g/mol",what:"Atomic weight of carbon",source:"IUPAC standard atomic weights (abridged, five significant figures)",url:"https://iupac.qmul.ac.uk/AtWt/",status:"sourced",sig:5},atomic_weight_o:{value:15.999,unit:"g/mol",what:"Atomic weight of oxygen",source:"IUPAC standard atomic weights (abridged, five significant figures)",url:"https://iupac.qmul.ac.uk/AtWt/",status:"sourced",sig:5},atomic_weight_na:{value:22.99,unit:"g/mol",what:"Atomic weight of sodium",source:"IUPAC standard atomic weights (abridged, five significant figures)",url:"https://iupac.qmul.ac.uk/AtWt/",status:"sourced",sig:5},atomic_weight_p:{value:30.974,unit:"g/mol",what:"Atomic weight of phosphorus",source:"IUPAC standard atomic weights (abridged, five significant figures)",url:"https://iupac.qmul.ac.uk/AtWt/",status:"sourced",sig:5},atomic_weight_cl:{value:35.45,unit:"g/mol",what:"Atomic weight of chlorine",source:"IUPAC standard atomic weights (abridged, five significant figures)",url:"https://iupac.qmul.ac.uk/AtWt/",status:"sourced",sig:4},molar_mass_nacl:{value:58.44,unit:"g/mol",what:"Molar mass of sodium chloride, NaCl",formula:"chemistry.atomic_weight_na + chemistry.atomic_weight_cl",source:"Worked out here from the IUPAC atomic weights",url:"https://iupac.qmul.ac.uk/AtWt/",sig:4,status:"calculated"},molar_mass_nahco3:{value:84.01,unit:"g/mol",what:"Molar mass of sodium hydrogen carbonate, NaHCO\u2083",formula:"chemistry.atomic_weight_na + chemistry.atomic_weight_h + chemistry.atomic_weight_c + 3*chemistry.atomic_weight_o",source:"Worked out here from the IUPAC atomic weights",url:"https://iupac.qmul.ac.uk/AtWt/",sig:4,status:"calculated"},molar_mass_na2co3:{value:105.99,unit:"g/mol",what:"Molar mass of sodium carbonate, Na\u2082CO\u2083",formula:"2*chemistry.atomic_weight_na + chemistry.atomic_weight_c + 3*chemistry.atomic_weight_o",source:"Worked out here from the IUPAC atomic weights",url:"https://iupac.qmul.ac.uk/AtWt/",sig:5,status:"calculated"},molar_mass_po4:{value:94.97,unit:"g/mol",what:"Molar mass of the phosphate ion, PO\u2084\xB3\u207B",formula:"chemistry.atomic_weight_p + 4*chemistry.atomic_weight_o",source:"Worked out here from the IUPAC atomic weights",url:"https://iupac.qmul.ac.uk/AtWt/",sig:4,status:"calculated"}},constants:{_about:"Physical constants.",planck:{value:662607015e-42,unit:"J s",what:"Planck constant, h",source:"NIST, CODATA values of the fundamental physical constants (exact in the SI since 2019)",url:"https://physics.nist.gov/cuu/Constants/",status:"sourced"},light_speed:{value:299792458,unit:"m/s",what:"Speed of light in vacuum, c",source:"NIST, CODATA values of the fundamental physical constants (exact in the SI since 2019)",url:"https://physics.nist.gov/cuu/Constants/",status:"sourced"},avogadro:{value:602214076e15,unit:"1/mol",what:"Avogadro constant",source:"NIST, CODATA values of the fundamental physical constants (exact in the SI since 2019)",url:"https://physics.nist.gov/cuu/Constants/",status:"sourced"},elementary_charge:{value:1602176634e-28,unit:"C",what:"Elementary charge (1 eV = this many joules)",source:"NIST, CODATA values of the fundamental physical constants (exact in the SI since 2019)",url:"https://physics.nist.gov/cuu/Constants/",status:"sourced"}},simulation:{_about:"Settings for the practice readings. These are choices made for the tool, not measurements.",e_ring_salt_rich_chance:{value:6,unit:"% of samples",note:"Set from the share of salt-rich spectra in the E ring (enceladus.e_ring_salt_rich_share).",status:"model"},near_vent_salt_rich_chance:{value:99,unit:"% of samples",note:"Set from the share by mass near the vents (enceladus.near_vent_salt_rich_mass_share); the share by number of grains is not reported.",status:"model"},reading_step:{value:.1,unit:"% by mass",note:"Practice readings are drawn at random within the measured range and rounded to this step. They are not individual measurements.",status:"model"}},examples:{_about:'Numbers chosen for the worked examples in "About this value". They are choices, not measurements.',salt_percent:{value:1,unit:"% by mass",what:"Salt in the worked example",note:"A round value inside the measured range (enceladus.salt_rich_grain_salt). All the salt is treated as NaCl, the main salt found.",status:"model",sig:2},basis_mass:{value:100,unit:"g",what:"Mass of ice grain melted in the worked example",note:"Any mass works; 100 g makes percent by mass easy to read.",status:"model"},grains_counted:{value:500,unit:"grains",what:"Number of E-ring grains in the counting example",note:"A round number of grains for the example.",status:"model"},phosphate:{value:1,unit:"mmol/L",what:"Phosphate in the worked example",note:'The low end of "a few" millimoles per litre (enceladus.phosphate).',status:"model"},size_ratio:{value:2,unit:"times as wide",what:"Size of a big grain compared with a small one",note:"For the example only; Cassini's papers describe salt-rich grains as larger, without one ratio for all.",status:"model"},visible_low:{value:400,unit:"nm",what:"Violet end of the spectrum picture",note:"Drawing range for the picture only; the eye sees a little beyond both ends.",status:"model"},visible_high:{value:700,unit:"nm",what:"Red end of the spectrum picture",note:"Drawing range for the picture only; the eye sees a little beyond both ends.",status:"model"}},worked:{_about:"Results of the worked examples, from the values above. tools/check.py recomputes each one.",salt_mass:{value:1,unit:"g NaCl",what:"Salt in the melted grain",formula:"examples.basis_mass*examples.salt_percent/100",source:"Worked out here",sig:2,status:"calculated"},water_mass:{value:99,unit:"g water",what:"Water in the melted grain",formula:"examples.basis_mass - examples.basis_mass*examples.salt_percent/100",source:"Worked out here",sig:3,status:"calculated"},water_kg:{value:.099,unit:"kg water",what:"Water in the melted grain, in kilograms",formula:"(examples.basis_mass - examples.basis_mass*examples.salt_percent/100)/1000",source:"Worked out here",sig:3,status:"calculated"},nacl_mol:{value:.0171,unit:"mol NaCl",what:"Moles of NaCl in the melted grain",formula:"examples.basis_mass*examples.salt_percent/100/chemistry.molar_mass_nacl",source:"Worked out here",sig:3,status:"calculated"},nacl_mmol:{value:17.1,unit:"mmol NaCl",what:"Millimoles of NaCl in the melted grain",formula:"1000*examples.basis_mass*examples.salt_percent/100/chemistry.molar_mass_nacl",source:"Worked out here",sig:3,status:"calculated"},grain_na:{value:173,unit:"mmol/kg",what:"Sodium ion in the melted grain, per kilogram of water",formula:"1000*examples.basis_mass*examples.salt_percent/100/chemistry.molar_mass_nacl/((examples.basis_mass - examples.basis_mass*examples.salt_percent/100)/1000)",source:"Worked out here",sig:3,status:"calculated"},seawater_over_grain:{value:2.7,unit:"times",what:"How many times more sodium ion seawater has than the example grain",formula:"earth.seawater_na/worked.grain_na",source:"Worked out here",sig:2,status:"calculated"},e_ring_expected:{value:30,unit:"salt-rich grains",what:"Salt-rich grains expected among the grains counted",formula:"examples.grains_counted*enceladus.e_ring_salt_rich_share/100",source:"Worked out here",sig:2,status:"calculated"},mass_ratio:{value:8,unit:"times the mass",what:"Mass of the big grain compared with the small one (mass grows as width cubed)",formula:"examples.size_ratio**3",source:"Worked out here",sig:1,status:"calculated"},seawater_percent:{value:3.5,unit:"% by mass",what:"Salt in seawater as a percent by mass",formula:"earth.seawater_salinity/1000*100",source:"Worked out here",sig:2,status:"calculated"},seawater_na_g:{value:10.78,unit:"g/kg",what:"Sodium in seawater, in grams per kilogram",formula:"earth.seawater_na/1000*chemistry.atomic_weight_na",source:"Worked out here",sig:4,status:"calculated"},seawater_cl_g:{value:19.36,unit:"g/kg",what:"Chloride in seawater, in grams per kilogram",formula:"earth.seawater_cl/1000*chemistry.atomic_weight_cl",source:"Worked out here",sig:4,status:"calculated"},seawater_nacl_g:{value:30.14,unit:"g/kg",what:"Sodium and chloride together, in grams per kilogram",formula:"earth.seawater_na/1000*chemistry.atomic_weight_na + earth.seawater_cl/1000*chemistry.atomic_weight_cl",source:"Worked out here",sig:4,status:"calculated"},seawater_nacl_share:{value:86,unit:"% of the salt",what:"Share of seawater salt that is sodium and chloride ions",formula:"(earth.seawater_na/1000*chemistry.atomic_weight_na + earth.seawater_cl/1000*chemistry.atomic_weight_cl)/earth.seawater_salinity*100",source:"Worked out here",sig:2,status:"calculated"},phosphate_mol:{value:.001,unit:"mol/L",what:"Phosphate in the example, in moles per litre",formula:"examples.phosphate/1000",source:"Worked out here",sig:1,status:"calculated"},phosphate_g:{value:.095,unit:"g/L",what:"Phosphate in the example, in grams per litre",formula:"examples.phosphate/1000*chemistry.molar_mass_po4",source:"Worked out here",sig:3,status:"calculated"},europa_period_h:{value:85.23,unit:"h",what:"Europa's orbit in hours",formula:"europa.orbital_period*24",source:"Worked out here",sig:4,status:"calculated"},jupiter_rate:{value:.1008,unit:"turns/h",what:"How fast Jupiter turns",formula:"1/jupiter.rotation_period",source:"Worked out here",sig:4,status:"calculated"},europa_rate:{value:.01173,unit:"turns/h",what:"How fast Europa goes round",formula:"1/(europa.orbital_period*24)",source:"Worked out here",sig:4,status:"calculated"},relative_rate:{value:.089,unit:"turns/h",what:"How fast Jupiter turns as seen from Europa",formula:"1/jupiter.rotation_period - 1/(europa.orbital_period*24)",source:"Worked out here",sig:3,status:"calculated"},synodic:{value:11.2,unit:"h",what:"Time for Jupiter to turn once as seen from Europa",formula:"1/(1/jupiter.rotation_period - 1/(europa.orbital_period*24))",source:"Worked out here",sig:3,status:"calculated"},half_synodic:{value:5.6,unit:"h",what:"Half of that: the time between reversals of the field Europa feels",formula:"0.5/(1/jupiter.rotation_period - 1/(europa.orbital_period*24))",source:"Worked out here",sig:2,status:"calculated"},flyby_distance:{value:1911.8,unit:"km",what:"Galileo's distance from Europa's centre at closest approach",formula:"europa.radius + europa.flyby_altitude",source:"Worked out here",sig:5,status:"calculated"},flyby_ratio:{value:.8164,unit:"",what:"Europa radius \xF7 distance from the centre",formula:"europa.radius/(europa.radius + europa.flyby_altitude)",source:"Worked out here",sig:4,status:"calculated"},flyby_field_share:{value:54,unit:"% of the surface strength",what:"The ocean's field at the flyby height, compared with at the surface (a dipole field falls as 1/r\xB3)",formula:"100*(europa.radius/(europa.radius + europa.flyby_altitude))**3",source:"Worked out here",sig:2,status:"calculated"},photon_j:{value:4414e-22,unit:"J",what:"Energy of one photon of 450 nm light",formula:"constants.planck*constants.light_speed/(europa.nacl_band*1e-9)",source:"Worked out here",sig:4,status:"calculated"},photon_ev:{value:2.76,unit:"eV",what:"Energy of one photon of 450 nm light, in electronvolts",formula:"constants.planck*constants.light_speed/(europa.nacl_band*1e-9)/constants.elementary_charge",source:"Worked out here",sig:3,status:"calculated"},photon_kj_mol:{value:266,unit:"kJ/mol",what:"Energy of a mole of 450 nm photons",formula:"constants.planck*constants.light_speed/(europa.nacl_band*1e-9)*constants.avogadro/1000",source:"Worked out here",sig:3,status:"calculated"},gm_si:{value:721037e4,unit:"m\xB3/s\xB2",what:"Enceladus's GM in SI units",formula:"enceladus.gm*1e9",source:"Worked out here",sig:6,status:"calculated"},radius_m:{value:252100,unit:"m",what:"Enceladus's radius in metres",formula:"enceladus.radius*1000",source:"Worked out here",sig:5,status:"calculated"},escape_squared:{value:57200,unit:"m\xB2/s\xB2",what:"2GM/R for Enceladus",formula:"2*enceladus.gm*1e9/(enceladus.radius*1000)",source:"Worked out here",sig:4,status:"calculated"},lambda_m:{value:45e-8,unit:"m",what:"450 nm in metres",formula:"europa.nacl_band*1e-9",source:"Worked out here",sig:3,status:"calculated"}}};var ss={_about:"Settings that are not science and not interface text. The author's name and links appear here and nowhere else, so a review copy can hide them: open the tool with ?review=1, or set review to true before building the copy for double-blind review.",title:"Ocean Worlds",subtitle:"The chemistry of the solar system",author:"John Picione",affiliation:"Daytona State College",orcid:"https://orcid.org/0009-0007-9182-9664",repository:"https://github.com/NeoGio73/solar-system-chemistry",review:!1,version:"0.1.0",storage_key:"ssc-prefs"};function q(n,t){let e=n.split(".").reduce((s,a)=>s==null?s:s[a],Kc);return e==null?(console.warn("Missing text:",n),n):(typeof e!="string"||t&&(e=e.replace(/\{(\w+)\}/g,(s,a)=>a in t?String(t[a]):s)),e)}function Gt(n){let t=n.split(".").reduce((e,s)=>e==null?e:e[s],Pu);if(!t)throw new Error("Missing value: "+n);return t}var jc=n=>typeof n=="number"?String(n):n;function gs(n){let t="low"in n?`${jc(n.low)}\u2013${jc(n.high)}`:Array.isArray(n.value)?n.value.join(", "):jc(n.value);return n.unit&&(t+=" "+n.unit),n.qualifier&&(t=n.qualifier+" "+t),t}function Iu(){try{return ss.review||new URLSearchParams(location.search).get("review")==="1"}catch{return!!ss.review}}var Ot=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Oa(n){return typeof n.split(".").reduce((t,e)=>t==null?t:t[e],Kc)=="string"}function il(n,t){let e=t||n.sig,s=e?Number(n.value).toPrecision(e):String(n.value);if(!/e/i.test(s))return s;let[a,i]=s.split(/e/i);return`${a} \xD7 10${String(parseInt(i,10)).replace(/-/g,"\u207B").replace(/\d/g,r=>"\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"[r])}`}function Qn(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Rn(n,t,e=new P){let s=ls.degToRad(n),a=ls.degToRad(t);return e.set(-Math.cos(s)*Math.cos(a),Math.sin(a),Math.sin(s)*Math.cos(a))}function Nu(n){let t=new Float32Array(n*3),e=new Float32Array(n),s=new Float32Array(n*3),a=Qn(12345);for(let l=0;l<n;l++){let c=a()*2-1,p=a()*Math.PI*2,u=Math.sqrt(1-c*c);t[l*3]=u*Math.cos(p)*900,t[l*3+1]=c*900,t[l*3+2]=u*Math.sin(p)*900;let h=a();e[l]=.9+2.4*h*h*h;let m=a(),x=m<.12?[.7,.8,1]:m<.3?[1,.78,.55]:m<.55?[1,.93,.82]:[.93,.95,1],v=.8+.2*a();s[l*3]=x[0]*v,s[l*3+1]=x[1]*v,s[l*3+2]=x[2]*v}let i=new Se;i.setAttribute("position",new Ae(t,3)),i.setAttribute("aSize",new Ae(e,1)),i.setAttribute("aTint",new Ae(s,3));let r=new xe({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a * 0.8, a); }`,blending:en,depthWrite:!1,transparent:!0}),o=new Vn(i,r);return o.frustumCulled=!1,o.renderOrder=-3,o}function Lu(n){let t=new Uint8Array(512),e=Qn(n),s=[...Array(256).keys()];for(let r=255;r>0;r--){let o=Math.floor(e()*(r+1));[s[r],s[o]]=[s[o],s[r]]}for(let r=0;r<512;r++)t[r]=s[r&255];let a=(r,o,l)=>t[t[t[r&255]+o&511]+l&511]/255,i=r=>r*r*(3-2*r);return(r,o,l)=>{let c=Math.floor(r),p=Math.floor(o),u=Math.floor(l),h=i(r-c),m=i(o-p),x=i(l-u),v=(f,d,b)=>f+(d-f)*b;return v(v(v(a(c,p,u),a(c+1,p,u),h),v(a(c,p+1,u),a(c+1,p+1,u),h),m),v(v(a(c,p,u+1),a(c+1,p,u+1),h),v(a(c,p+1,u+1),a(c+1,p+1,u+1),h),m),x)}}function rl(n,t,e,s,a){let i=n,r=n/2,o=document.createElement("canvas");o.width=i,o.height=r;let l=o.getContext("2d"),c=l.createImageData(i,r),p=c.data,u=Lu(t),h=Lu(t+1e3),m=new P;for(let x=0;x<r;x++){let v=90-(x+.5)/r*180;for(let f=0;f<i;f++){Rn((f+.5)/i*360,v,m);let d=.5,b=e,A=0,S=0;for(let g=0;g<s;g++)A+=d*u(m.x*b+31.7,m.y*b+11.3,m.z*b+7.1),S+=d,d*=.5,b*=2.07;let T=a(A/S,v,m,h),E=(x*i+f)*4;p[E]=T[0],p[E+1]=T[1],p[E+2]=T[2],p[E+3]=255}}return l.putImageData(c,0,0),o}function ol(n,t){let e=document.createElement("canvas");e.width=t,e.height=t/2;let s=e.getContext("2d");return s.imageSmoothingEnabled=!0,s.drawImage(n,0,0,e.width,e.height),e}function Gs(n,t,e,s,a,i){let r=n.canvas.width,o=n.canvas.height,l=t/360*r,c=(90-e)/180*o,p=s/180*o,u=Math.min(r/2,p/Math.max(.06,Math.cos(ls.degToRad(e))));n.globalAlpha=i,n.fillStyle=a;for(let h of[0,-r,r])l+h+u<0||l+h-u>r||(n.beginPath(),n.ellipse(l+h,c,u,p,0,0,Math.PI*2),n.fill());n.globalAlpha=1}function ll(n){let t=ls.radToDeg(Math.asin(ls.clamp(n.y,-1,1))),e=ls.radToDeg(Math.atan2(n.z,-n.x));return e<0&&(e+=360),[e,t]}function ta(n,t=!0){let e=new Xe(n);return e.colorSpace=t?ke:Ns,e.anisotropy=4,e.needsUpdate=!0,e}var hy={ultra:"ultra",high:"high",medium:"medium",low:"medium"},ka={};function Du(n){let t=hy[n];return ka[t]||(ka[t]=new Promise(e=>{let s=()=>{let i=window.SSC_MAPS&&window.SSC_MAPS[t];if(!i){delete ka[t],e(null);return}let r=["enceladus","europa","jupiter","saturn","rings"];Promise.all(r.map(o=>new Promise(l=>{let c=new Image;c.onload=()=>(c.decode?c.decode().catch(()=>{}):Promise.resolve()).then(()=>l(c)),c.onerror=()=>l(null),c.src=i[o]}))).then(o=>{let l={stripes:i.stripes};r.forEach((c,p)=>{l[c]=o[p]}),e(l)})};if(window.SSC_MAPS&&window.SSC_MAPS[t]){s();return}let a=document.createElement("script");a.src=`maps/maps-${t}.js`,a.onload=s,a.onerror=()=>{delete ka[t],e(null)},document.head.appendChild(a)})),ka[t]}function Qc(n,t){return Math.atan2(t.x,t.z)-Math.atan2(n.x,n.z)}function cl(n){let t=new ci(n);return t.colorSpace=ke,t.anisotropy=4,t.needsUpdate=!0,t}function pl({radius:n,colors:t=["#888","#aaa","#777","#bbb"],turbulence:e=.05,sun:s,seed:a=1,map:i=null,bands:r=null,flatten:o=1}){let l=i?1:r?2:0,c=new xe({uniforms:{uSun:{value:s.clone().normalize()},uC0:{value:new Ft(t[0])},uC1:{value:new Ft(t[1])},uC2:{value:new Ft(t[2])},uC3:{value:new Ft(t[3])},uTurb:{value:e},uSeed:{value:a},uMap:{value:i||r},uMode:{value:l}},vertexShader:`varying vec3 vN; varying vec3 vP; varying vec3 vWN; varying vec2 vUv;
      void main(){ vP = position; vUv = uv; vN = normalize(normalMatrix * normal); vWN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uSun, uC0, uC1, uC2, uC3; uniform float uTurb, uSeed; uniform int uMode; uniform sampler2D uMap;
      varying vec3 vN; varying vec3 vP; varying vec3 vWN; varying vec2 vUv;
      float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        vec3 p = normalize(vP);
        vec3 col;
        if (uMode == 1) {
          col = texture2D(uMap, vUv).rgb;
        } else if (uMode == 2) {
          float w = n(p * vec3(4.0, 22.0, 4.0) + uSeed) - 0.5;
          float lat = asin(clamp(p.y + 0.012 * w, -1.0, 1.0));
          col = texture2D(uMap, vec2(0.5, 0.5 + lat / 3.14159265)).rgb * (0.96 + 0.08 * n(p * 40.0 + uSeed));
        } else {
          float w = n(p * 3.0 + uSeed) * 0.6 + n(p * 9.0 + uSeed) * 0.3;
          float y = p.y + uTurb * (w - 0.45);
          float b = 0.5 + 0.5 * sin(y * 26.0) * 0.6 + 0.5 * sin(y * 61.0 + 1.3) * 0.25;
          col = mix(mix(uC0, uC1, smoothstep(0.2, 0.6, b)), mix(uC2, uC3, smoothstep(0.4, 0.9, b)), smoothstep(-0.5, 0.5, sin(y * 9.0)));
          col *= 0.85 + 0.3 * n(p * 24.0 + uSeed * 2.0);
        }
        float lit = max(dot(normalize(vWN), uSun), 0.0);
        float limb = pow(max(dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 0.35);
        gl_FragColor = vec4(col * (0.02 + 1.05 * lit) * limb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),p=new Me(new Ma(n,128,80),c);return p.scale.y=o,p}function Uu(){return[new ts(new P(-1,0,0),0),new ts(new P(0,0,-1),0)]}function Pn({radius:n,seg:t,outside:e,insideColor:s,planes:a}){let i=new Ma(n,t,Math.round(t/2)),r=e;r.clippingPlanes=a,r.clipIntersection=!0;let o=new ds({color:s,roughness:.85,side:qe,clippingPlanes:a,clipIntersection:!0}),l=new Ve;return l.add(new Me(i,r),new Me(i,o)),l.userData.inMat=o,l.userData.outMat=r,l}function hl(n,t,e){for(let s of n)for(let a of[s.userData.inMat,s.userData.outMat])a.clippingPlanes=e?t:[],a.needsUpdate=!0}var Vs={ice:0,water:1,rock:2};function ul(n,t){let e=new Ve,s=[];for(let a of n){let i=new xe({uniforms:{uKind:{value:a.kind},uIn:{value:a.rIn},uOut:{value:a.rOut},uSun:{value:t.clone().normalize()},uTime:{value:0},uSeed:{value:a.seed||1}},vertexShader:`varying vec3 vW; varying vec3 vNW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vNW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform int uKind; uniform float uIn, uOut, uTime, uSeed; uniform vec3 uSun; varying vec3 vW; varying vec3 vNW;
        float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
        float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
        void main(){
          vec3 p = vW + uSeed * 3.1;
          float r = length(vW);
          float d = clamp((r - uIn) / max(uOut - uIn, 1e-3), 0.0, 1.0);   // 0 at the bottom of the layer, 1 at its top
          vec3 col; float glow = 0.0;
          if (uKind == 0) {
            // ice: blue-white, deeper blue lower down, faint layers that follow the surface, and thin cracks
            col = mix(vec3(0.40, 0.60, 0.78), vec3(0.76, 0.86, 0.92), smoothstep(0.0, 1.0, d));
            float layers = sin(r * 140.0 + fbm(p * 6.0) * 6.0);
            col *= 0.94 + 0.05 * layers;
            col *= 0.9 + 0.18 * fbm(p * 18.0);
            float crack = abs(fbm(p * vec3(5.0, 3.0, 5.0)) - 0.5);
            col = mix(col, vec3(0.36, 0.55, 0.72), (1.0 - smoothstep(0.0, 0.012, crack)) * 0.7);
            col += vec3(0.05) * step(0.9, n(p * 90.0));                 // small bubbles in the ice
            glow = 0.04;
          } else if (uKind == 1) {
            // water: darker with depth; light ripples drifting slowly through it
            col = mix(vec3(0.015, 0.09, 0.22), vec3(0.06, 0.32, 0.56), pow(d, 0.8));
            vec3 q = p * 5.0 + vec3(0.0, uTime * 0.10, uTime * 0.04);
            col *= 0.78 + 0.45 * smoothstep(0.3, 0.75, fbm(q)) * (0.4 + 0.6 * d);   // soft, drifting light
            col += vec3(0.25, 0.35, 0.4) * step(0.94, n(p * 120.0 + vec3(0.0, uTime * 0.2, 0.0))) * 0.25;   // specks drifting in the water
            glow = 0.3;
          } else {
            // rock: grainy brown-grey, darker pores and lighter mineral specks
            float g = fbm(p * 10.0);
            col = mix(vec3(0.17, 0.14, 0.11), vec3(0.42, 0.34, 0.26), smoothstep(0.25, 0.75, g));
            col *= 0.88 + 0.24 * n(p * 70.0);
            col = mix(col, vec3(0.62, 0.56, 0.47), step(0.9, n(p * 80.0 + 3.0)) * 0.45);
            col = mix(col, vec3(0.08, 0.06, 0.05), step(0.88, n(p * 45.0 + 9.0)) * 0.5);
            col *= 0.75 + 0.25 * d;
            glow = 0.04;
          }
          vec3 nrm = normalize(gl_FrontFacing ? vNW : -vNW);
          float lit = 0.28 + 0.6 * max(dot(nrm, uSun), 0.0);
          gl_FragColor = vec4(col * (lit + glow), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,side:rs,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});s.push(i);let r=96,o=new Wn(Math.max(a.rIn,1e-4),a.rOut,r,1,-Math.PI/2,Math.PI),l=new Me(o,i),c=new Me(o,i);c.rotation.y=-Math.PI/2,e.add(l,c)}return{group:e,setKind(a,i){s[a].uniforms.uKind.value=i},update(a){for(let i of s)i.uniforms.uTime.value=a},dispose(){e.children.forEach(a=>a.geometry.dispose()),s.forEach(a=>a.dispose())}}}function Fu(n,t){let e=[],s=new P,a=new P,i=new P;return{add(r,o,l={}){let c=document.createElement("div");c.className="lbl"+(l.flat?" flat":""),c.textContent=r,n.appendChild(c),e.push({el:c,pos:o,normal:l.normal,when:l.when})},clear(){for(let r of e)r.el.remove();e.length=0},update(r,o,l){for(let c of e){let p=r&&(!c.when||c.when());p&&(c.pos(s),c.normal&&(c.normal(a),i.copy(t.position).sub(s).normalize(),a.dot(i)<.15&&(p=!1)),s.project(t),(s.z>1||s.x<-1.05||s.x>1.05||s.y<-1.05||s.y>1.05)&&(p=!1)),c.el.style.display=p?"":"none",p&&(c.el.style.left=((s.x+1)/2*o).toFixed(1)+"px",c.el.style.top=((1-s.y)/2*l).toFixed(1)+"px")}}}}var uy=-.6;function Ou(){let n=[];for(let t=0;t<4;t++){let e=(t-1.5)*8.5,s=[];for(let a=0;a<=60;a++){let i=-17+34*a/60,r=e+2.2*Math.sin(i/9+t)+.02*i*i,o=Math.hypot(i,r),l=(ls.radToDeg(Math.atan2(r,i))+360)%360;s.push([l,-90+o])}n.push(s)}return n}function dy(n){let t=rl(n/2,7,2.6,5,(c,p,u,h)=>{let m=h(u.x*1.6+5,u.y*1.6,u.z*1.6)>.52&&p>-50?1:0,x=226+(c-.5)*46-m*10+(p<-55?8:0);return[x-8,x-1,x+9]}),e=ol(t,n),s=e.getContext("2d"),a=Qn(99),i=new P,r=new P,o=new We,l=new P;for(let c=0;c<34;c++){i.set(a()*2-1,a()*2-1,a()*2-1).normalize(),r.set(a()*2-1,a()*2-1,a()*2-1).cross(i).normalize();let p=.3+.9*a(),u=a()*Math.PI*2,h=Math.round(p*140);for(let m=0;m<=h;m++){o.setFromAxisAngle(i,u+p*m/h),l.copy(r).applyQuaternion(o);let[x,v]=ll(l);v<-52||Gs(s,x,v,.35,"#8ea7b8",.12)}}for(let c=0;c<n*.45;c++){let p=Math.asin(a()*2-1)*180/Math.PI;if(p<-52)continue;let u=a()*360,h=.25+1.9*Math.pow(a(),4);Gs(s,u,p,h,"#a9b2ba",.22),Gs(s,u+h*.18,p+h*.14,h*.72,"#f2f6f9",.3)}for(let c of Ou()){for(let[p,u]of c)Gs(s,p,u,1.6,"#5f93b8",.2);for(let[p,u]of c)Gs(s,p,u,.4,"#d6ecf8",.55)}return e}function ku({T:n,sun:t,planes:e,maps:s}){let a=new Ve,i=new Ve;i.rotation.x=uy,a.add(i);let r=s&&s.enceladus?ta(s.enceladus):cl(dy(n.tex)),o=Pn({radius:1,seg:n.seg,outside:new ds({map:r,roughness:.78}),insideColor:13624303,planes:e}),l=Pn({radius:.82,seg:n.seg,outside:new ds({color:1925018,roughness:.3,emissive:401466}),insideColor:1725840,planes:e}),c=Pn({radius:.6,seg:n.seg,outside:new ds({color:7035466,roughness:.95}),insideColor:5917244,planes:e});i.add(o,l,c);let p=[o,l,c],u=ul([{rIn:.82,rOut:1,kind:Vs.ice,seed:1},{rIn:.6,rOut:.82,kind:Vs.water,seed:2},{rIn:0,rOut:.6,kind:Vs.rock,seed:3}],t);a.add(u.group);let h=s&&s.stripes?[s.stripes]:Ou(),m=n.plume,x=Qn(4242),v=new Float32Array(m*3),f=new Float32Array(m*3),d=new Float32Array(m*3),b=new P,A=new P,S=new P,T=new P;for(let B=0;B<m;B++){let at=h[Math.floor(x()*h.length)],[ht,St]=at[Math.floor(x()*at.length)];Rn(ht,St,b),A.copy(b),S.set(0,1,0).cross(A),S.lengthSq()<1e-6&&S.set(1,0,0),S.normalize(),T.copy(A).cross(S);let ft=.28*Math.sqrt(x()),kt=x()*Math.PI*2,ie=A.clone().addScaledVector(S,ft*Math.cos(kt)).addScaledVector(T,ft*Math.sin(kt)).normalize();b.multiplyScalar(1.002),v.set([b.x,b.y,b.z],B*3),f.set([ie.x,ie.y,ie.z],B*3);let It=x()<.35?1:0;d.set([x(),.6+.8*x(),It],B*3)}let E=new Se;E.setAttribute("position",new Ae(v,3)),E.setAttribute("aDir",new Ae(f,3)),E.setAttribute("aSeed",new Ae(d,3));let g=new xe({uniforms:{uTime:{value:0},uScale:{value:1}},vertexShader:`attribute vec3 aDir; attribute vec3 aSeed; uniform float uTime, uScale; varying float vA; varying float vKind;
      void main(){
        float rich = aSeed.z;
        float age = fract(uTime * 0.05 * aSeed.y + aSeed.x);
        // salt-rich grains are large and fall back near the moon; small grains go on out
        float dist = rich > 0.5 ? 0.9 * age * (1.0 - 0.55 * age) : 3.2 * age;
        vec3 p = position + aDir * dist * (0.6 + 0.4 * aSeed.y);
        vA = smoothstep(0.0, 0.04, age) * pow(1.0 - age, rich > 0.5 ? 0.8 : 1.6);
        vKind = rich;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (rich > 0.5 ? 5.0 : 2.6) * uScale * (3.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying float vA; varying float vKind;
      void main(){
        vec2 q = gl_PointCoord - 0.5;
        float a;
        vec3 col;
        if (vKind > 0.5) { a = 1.0 - smoothstep(0.38, 0.5, abs(q.x) + abs(q.y)); col = vec3(1.0, 0.78, 0.45); }   // diamond, warm
        else { a = 1.0 - smoothstep(0.25, 0.5, length(q)); col = vec3(0.78, 0.9, 1.0); }                            // round, cool
        gl_FragColor = vec4(col * a * vA * 0.9, a * vA);
      }`,blending:en,depthWrite:!1,transparent:!0}),w=new Vn(E,g);w.frustumCulled=!1,i.add(w);let U=new Ve,I=5,D=Gt("saturn.equatorial_radius").value,F=I*Gt("saturn.ring_c_inner").value/D,V=I*Gt("saturn.ring_f").value*1.004/D,R=s&&s.saturn?ta(s.saturn):null,W=pl({radius:I,colors:["#c9b48a","#e2d3ad","#b79f74","#efe3c4"],turbulence:.05,sun:t,seed:3,bands:R,flatten:Gt("saturn.polar_radius").value/D}),Y=s&&s.rings?ta(s.rings):null;Y&&(Y.wrapS=Y.wrapT=_s);let H=new xe({uniforms:{uIn:{value:F},uOut:{value:V},uTex:{value:Y},uHas:{value:Y?1:0},uSun:{value:t.clone().normalize()},uCenter:{value:new P},uR:{value:I}},vertexShader:`varying vec3 vP; varying vec3 vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uIn, uOut, uR; uniform int uHas; uniform sampler2D uTex; uniform vec3 uSun, uCenter; varying vec3 vP; varying vec3 vW;
      void main(){ float r = (length(vP.xy) - uIn) / (uOut - uIn);
        vec3 col; float a;
        if (uHas == 1) { vec4 t = texture2D(uTex, vec2(clamp(r, 0.0, 1.0), 0.5)); col = t.rgb; a = t.a * 0.92; }
        else {
          float band = 0.55 + 0.25 * sin(r * 90.0) + 0.2 * sin(r * 23.0 + 1.0);
          float gap = smoothstep(0.62, 0.64, r) * (1.0 - smoothstep(0.67, 0.69, r));
          a = band * (1.0 - gap * 0.9) * 0.5; col = vec3(0.62, 0.57, 0.48);
        }
        a *= smoothstep(0.0, 0.01, r) * (1.0 - smoothstep(0.995, 1.0, r));
        // the planet's shadow across the rings
        vec3 oc = vW - uCenter; float b = dot(oc, uSun), c = dot(oc, oc) - uR * uR;
        float shade = (b < 0.0 && b * b - c > 0.0) ? 0.08 : 1.0;
        gl_FragColor = vec4(col * shade * a, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,side:rs,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}),et=new Me(new Wn(F,V,256,1),H);et.rotation.x=-Math.PI/2+.38,U.add(W,et),U.position.set(-31,28,-58),U.rotation.z=.2,H.uniforms.uCenter.value.copy(U.position),a.add(U);let X=new P,j=new P;for(let B of h)for(let[at,ht]of B)X.add(Rn(at,ht,j));X.normalize();let tt=B=>at=>at.set(.02,.9,.44).normalize().multiplyScalar(B),vt={moon:B=>B.set(-.75,1.15,.3),saturn:B=>B.copy(U.position).add(j.set(0,6.2,0)),stripes:B=>B.copy(X).multiplyScalar(1).applyEuler(i.rotation),stripesNormal:B=>B.copy(X).applyEuler(i.rotation),plume:B=>B.copy(X).multiplyScalar(1.9).applyEuler(i.rotation),ice:tt(.92),ocean:tt(.72),core:tt(.3)},Lt=0;return{root:a,layers:p,anchors:vt,camera:{pos:[1.2,-2.1,5],target:[0,-.7,0]},setCut(B){hl(p,e,B),u.group.visible=B},setPlume(B){w.visible=B},realMap:!!(s&&s.enceladus),update(B,at,ht){at&&(Lt+=B,i.rotation.y+=B*.035),g.uniforms.uTime.value=Lt,u.update(Lt),g.uniforms.uScale.value=ht},dispose(){a.traverse(B=>{B.geometry&&B.geometry.dispose(),B.material&&(Array.isArray(B.material)?B.material:[B.material]).forEach(at=>at.dispose())}),r.dispose(),u.dispose(),R&&R.dispose(),Y&&Y.dispose()}}}var ep=[100,-12];function my(){let n=Gt("europa.tara_regio_center");return[360-n.lon,n.lat]}var Bu=[131,-20],tp={pos:[.9,.7,6.6],target:[0,.05,0]};function fy(n){let t=Rn(ep[0],ep[1]),e=rl(n/2,21,2.2,5,(u,h,m,x)=>{let v=(u-.5)*1.4,f=Math.max(0,Math.min(1,(x(m.x*5.5+3,m.y*5.5,m.z*5.5)-.62)*8)),d=x(m.x*18,m.y*18,m.z*18),b=Math.max(0,(m.dot(t)-.93)/.07),A=226+26*v,S=216+24*v,T=198+18*v,E=f*(.55+.45*d);if(A-=E*48,S-=E*62,T-=E*70,b>0){let g=b*(.6+.4*d);A=A*(1-g)+205*g,S=S*(1-g)+168*g,T=T*(1-g)+92*g}return[A,S,T]}),s=ol(e,n),a=s.getContext("2d"),i=Qn(314),r=new P,o=new P,l=new P,c=new We,p=Math.round(60+n/24);for(let u=0;u<p;u++){o.set(i()*2-1,i()*2-1,i()*2-1).normalize(),l.set(i()*2-1,i()*2-1,i()*2-1).cross(o).normalize();let h=.25+1.4*i(),m=i()*Math.PI*2,x=.12+.5*Math.pow(i(),3),v=i()<.15,f=Math.round(h*220),d=.06+.12*i();for(let b=0;b<=f;b++){c.setFromAxisAngle(o,m+h*b/f),r.copy(l).applyQuaternion(c);let[A,S]=ll(r);v?(Gs(a,A,S,x*2.6,"#9a6a4c",d*.7),Gs(a,A,S,x*1.3,"#d9c6ad",d*.6)):Gs(a,A,S,x,"#7c4a32",d)}}return s}function zu({T:n,sun:t,planes:e,period:s,maps:a}){let i=new Ve,r=new Ve;i.add(r);let o=!!(a&&a.europa),l=o?ta(a.europa):cl(fy(n.tex)),c=o?my():ep,p=Rn(c[0],c[1]);r.rotation.y=Qc(p,new P().fromArray(tp.pos)),r.rotation.x=.12;let u=Pn({radius:1,seg:n.seg,outside:new ds({map:l,roughness:.82}),insideColor:14083822,planes:e}),h=new ds({color:1925018,roughness:.3,emissive:401466}),m=Pn({radius:.88,seg:n.seg,outside:h,insideColor:1725840,planes:e}),x=Pn({radius:.68,seg:n.seg,outside:new ds({color:8021590,roughness:.95}),insideColor:6179902,planes:e});r.add(u,m,x);let v=[u,m,x],f=ul([{rIn:.88,rOut:1,kind:Vs.ice,seed:4},{rIn:.68,rOut:.88,kind:Vs.water,seed:5},{rIn:0,rOut:.68,kind:Vs.rock,seed:6}],t);i.add(f.group);let d=a&&a.jupiter?ta(a.jupiter):null,b=pl({radius:8.5,colors:["#b98c62","#efe1c8","#9c6b48","#f3e8d4"],turbulence:.12,sun:t,seed:7,map:d});b.position.set(15,1,-62),d&&(b.rotation.y=Qc(Rn(Bu[0],Bu[1]),new P().fromArray(tp.pos).sub(b.position))),i.add(b);let A=[];for(let rt=0;rt<=80;rt++){let Dt=(rt/80-.5)*7;A.push(new P(Dt,1.22-.02*Dt*Dt,-.4+.1*Dt))}let S=new Se().setFromPoints(A),T=new Gn(S,new di({color:10466500,dashSize:.12,gapSize:.08,transparent:!0,opacity:.75}));T.computeLineDistances(),i.add(T);let E=n.lines,g=n.steps,w=.05,U=[];for(let rt=0;rt<E;rt++){let Dt=-2.5+5*(rt+.5)/E,ye=(rt%3-1)*.55;U.push(new P(Dt,Math.hypot(Dt,ye)<1.1?1.35:0,ye))}let I=new Float32Array(E*g*2*3),D=new Se;D.setAttribute("position",new Ae(I,3));let F=new oi(D,new vn({color:9425140,transparent:!0,opacity:.9}));F.frustumCulled=!1,i.add(F);let V=[];for(let rt=0;rt<10;rt++){let Dt=(rt+.5)/10*Math.PI*2;V.push(new P(Math.cos(Dt),Math.sin(Dt),.5).normalize())}let R=V.map(()=>{let rt=new _i(new P(1,0,0),new P,.2,15774298,.07,.05);return i.add(rt),rt}),W=.55,Y=1,H=.9,et=new P,X=new P,j=new P,tt=!0,vt=!0,Lt=0,B=()=>Y*Math.sin(Math.PI*Lt/s);function at(rt,Dt){let ye=B();if(Dt.set(ye,-W,0),!tt)return Dt;let jt=rt.length();if(jt<.001)return Dt;j.copy(rt).divideScalar(jt),et.set(ye,0,0);let De=-(H*H*H)/(2*jt*jt*jt);return X.copy(j).multiplyScalar(3*et.dot(j)).sub(et).multiplyScalar(De),Dt.add(X)}let ht=new P,St=new P,ft=new P;function kt(){let rt=0,Dt=g/2;for(let ye of U)for(let jt of[1,-1]){ht.copy(ye);for(let De=0;De<Dt;De++){at(ht,St).normalize().multiplyScalar(jt),ft.copy(ht).addScaledVector(St,w/2),at(ft,St).normalize().multiplyScalar(jt);let fe=ht.x,$e=ht.y,Je=ht.z;if(ht.addScaledVector(St,w),ht.lengthSq()<1||fe*fe+$e*$e+Je*Je<1||ht.lengthSq()>30){I.fill(0,rt,rt+6),rt+=6;continue}I[rt++]=fe,I[rt++]=$e,I[rt++]=Je,I[rt++]=ht.x,I[rt++]=ht.y,I[rt++]=ht.z}}D.attributes.position.needsUpdate=!0}function ie(){let rt=B();for(let Dt=0;Dt<R.length;Dt++){let ye=V[Dt],jt=ye.clone().multiplyScalar(1.2);at(jt,St),St.x-=rt,St.y+=W;let De=St.length(),fe=tt&&vt&&De>.02;R[Dt].visible=fe,fe&&(R[Dt].position.copy(jt),R[Dt].setDirection(St.clone().normalize()),R[Dt].setLength(.08+Math.min(.26,De*.6),.07,.05))}}let It=new P,Qt=rt=>Dt=>Dt.set(.02,.9,.44).normalize().multiplyScalar(rt),re={moon:rt=>rt.set(-.75,1.05,.3),jupiter:rt=>rt.copy(b.position).add(It.set(0,9.6,0)),chaos:rt=>rt.copy(p).applyEuler(r.rotation),chaosNormal:rt=>rt.copy(p).applyEuler(r.rotation),galileo:rt=>rt.set(-1.5,1.2,-.55),induced:rt=>rt.copy(V[1]).multiplyScalar(1.55),ice:Qt(.95),ocean:Qt(.79),core:Qt(.34)};kt(),ie();let Yt=0;return{root:i,layers:v,anchors:re,camera:tp,setCut(rt){hl(v,e,rt),f.group.visible=rt},realMap:o,setField(rt){vt=rt,F.visible=rt,ie()},setInside(rt){tt=rt,h.color.set(rt?1925018:12374750),h.emissive.set(rt?401466:0),h.roughness=rt?.3:.7,m.userData.inMat.color.set(rt?1725840:12900580),f.setKind(1,rt?Vs.water:Vs.ice),kt(),ie()},hours:()=>Lt%(2*s),update(rt,Dt){Dt&&(r.rotation.y+=rt*.03,Yt+=rt,f.update(Yt),Lt+=rt*(s/6),vt&&(kt(),ie()))},dispose(){i.traverse(rt=>{rt.geometry&&rt.geometry.dispose(),rt.material&&(Array.isArray(rt.material)?rt.material:[rt.material]).forEach(Dt=>Dt.dispose())}),l.dispose(),f.dispose(),d&&d.dispose()}}}var dl={"explain.enceladus.salt_rich_grain_salt.f1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>100</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g\xA0melt</mtext></menclose><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1.0</mn><mtext>\xA0g\xA0NaCl</mtext></mrow><mrow><mn>100</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g\xA0melt</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>1.0</mn><mtext>\xA0g\xA0NaCl</mtext></mrow><annotation encoding="application/x-tex">100\\ \\cancel{\\text{g melt}}\\times\\dfrac{1.0\\ \\text{g NaCl}}{100\\ \\cancel{\\text{g melt}}}=1.0\\ \\text{g NaCl}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord">100</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g\xA0melt</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8889em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8889em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.2519em;vertical-align:-0.8804em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">100</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g\xA0melt</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8889em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8889em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1.0</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g\xA0NaCl</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord">1.0</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g\xA0NaCl</span></span></span></span></span></span>',"explain.enceladus.salt_rich_grain_salt.uses_examples":!0,"explain.enceladus.salt_rich_grain_salt.f2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>99.0</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g</mtext></menclose><mtext>\xA0water</mtext><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0kg</mtext></mrow><mrow><mn>1000</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>0.0990</mn><mtext>\xA0kg\xA0water</mtext></mrow><annotation encoding="application/x-tex">99.0\\ \\cancel{\\text{g}}\\ \\text{water}\\times\\dfrac{1\\ \\text{kg}}{1000\\ \\cancel{\\text{g}}}=0.0990\\ \\text{kg water}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">99.0</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.625em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.625em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">water</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.2519em;vertical-align:-0.8804em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.625em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.625em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">kg</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord">0.0990</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">kg\xA0water</span></span></span></span></span></span>',"explain.enceladus.salt_rich_grain_salt.f3":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>1.0</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g\xA0NaCl</mtext></menclose><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol\xA0NaCl</mtext></menclose></mrow><mrow><mn>58.44</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g\xA0NaCl</mtext></menclose></mrow></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1000</mn><mtext>\xA0mmol\xA0NaCl</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol\xA0NaCl</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>17.1</mn><mtext>\xA0mmol\xA0NaCl</mtext></mrow><annotation encoding="application/x-tex">1.0\\ \\cancel{\\text{g NaCl}}\\times\\dfrac{1\\ \\cancel{\\text{mol NaCl}}}{58.44\\ \\cancel{\\text{g NaCl}}}\\times\\dfrac{1000\\ \\text{mmol NaCl}}{1\\ \\cancel{\\text{mol NaCl}}}=17.1\\ \\text{mmol NaCl}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord">1.0</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g\xA0NaCl</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8889em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8889em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.2519em;vertical-align:-0.8804em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">58.44</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g\xA0NaCl</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8889em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8889em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol\xA0NaCl</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol\xA0NaCl</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">mmol\xA0NaCl</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">17.1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">mmol\xA0NaCl</span></span></span></span></span></span>',"explain.enceladus.salt_rich_grain_salt.f4":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="center" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mtext>NaCl</mtext><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>\u27F6</mo><msup><mtext>Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>+</mo><msup><mtext>Cl</mtext><mo lspace="0em" rspace="0em">\u2212</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>17.1</mn><mtext>\xA0</mtext><msup><mtext>mmol\xA0Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup></mrow><mrow><mn>0.0990</mn><mtext>\xA0kg\xA0water</mtext></mrow></mfrac></mstyle><mo>=</mo><mn>173</mn><mtext>\xA0</mtext><msup><mtext>mmol\xA0Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mi mathvariant="normal">/</mi><mtext>kg</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{gathered}\\text{NaCl}(s)\\longrightarrow\\text{Na}^{+}(aq)+\\text{Cl}^{-}(aq)\\\\\\dfrac{17.1\\ \\text{mmol Na}^{+}}{0.0990\\ \\text{kg water}}=173\\ \\text{mmol Na}^{+}/\\text{kg}\\end{gathered}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:3.9288em;vertical-align:-1.7144em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.2144em;"><span style="top:-4.8914em;"><span class="pstrut" style="height:3.5327em;"></span><span class="mord"><span class="mord text"><span class="mord">NaCl</span></span><span class="mopen">(</span><span class="mord mathnormal">s</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u27F6</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8446em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord text"><span class="mord">Cl</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span></span></span><span style="top:-2.6987em;"><span class="pstrut" style="height:3.5327em;"></span><span class="mord"><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5327em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">0.0990</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">kg\xA0water</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">17.1</span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">mmol\xA0Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">173</span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">mmol\xA0Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mord">/</span><span class="mord text"><span class="mord">kg</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.7144em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.enceladus.salt_rich_grain_salt.f5":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>469</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mrow><msup><mtext>mmol\xA0Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mi mathvariant="normal">/</mi><mtext>kg</mtext></mrow></menclose></mrow><mrow><mn>173</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mrow><msup><mtext>mmol\xA0Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mi mathvariant="normal">/</mi><mtext>kg</mtext></mrow></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>2.7</mn></mrow><annotation encoding="application/x-tex">\\dfrac{469\\ \\cancel{\\text{mmol Na}^{+}/\\text{kg}}}{173\\ \\cancel{\\text{mmol Na}^{+}/\\text{kg}}}=2.7</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.5283em;vertical-align:-0.9957em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5327em;"><span style="top:-2.2543em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">173</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1057em;"><span class="pstrut" style="height:3.1057em;"></span><span class="mord cancel-pad"><span class="mord"><span class="mord text"><span class="mord">mmol\xA0Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mord">/</span><span class="mord text"><span class="mord">kg</span></span></span></span><span class="svg-align" style="top:-2.8557em;"><span class="pstrut" style="height:3.1057em;"></span><span style="height:1.1057em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="1.1057em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.25em;"><span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">469</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1057em;"><span class="pstrut" style="height:3.1057em;"></span><span class="mord cancel-pad"><span class="mord"><span class="mord text"><span class="mord">mmol\xA0Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mord">/</span><span class="mord text"><span class="mord">kg</span></span></span></span><span class="svg-align" style="top:-2.8557em;"><span class="pstrut" style="height:3.1057em;"></span><span style="height:1.1057em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="1.1057em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.25em;"><span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.9957em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">2.7</span></span></span></span></span>',"explain.enceladus.salts_found.f1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mtext>NaCl</mtext><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>\u27F6</mo><msup><mtext>Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>+</mo><msup><mtext>Cl</mtext><mo lspace="0em" rspace="0em">\u2212</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><msub><mtext>NaHCO</mtext><mn>3</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>\u27F6</mo><msup><mtext>Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>+</mo><msubsup><mtext>HCO</mtext><mn>3</mn><mo lspace="0em" rspace="0em">\u2212</mo></msubsup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><msub><mtext>Na</mtext><mn>2</mn></msub><msub><mtext>CO</mtext><mn>3</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>\u27F6</mo><mn>2</mn><mtext>\u2009</mtext><msup><mtext>Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>+</mo><msubsup><mtext>CO</mtext><mn>3</mn><mrow><mn>2</mn><mo>\u2212</mo></mrow></msubsup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{aligned}\\text{NaCl}(s)&amp;\\longrightarrow\\text{Na}^{+}(aq)+\\text{Cl}^{-}(aq)\\\\\\text{NaHCO}_3(s)&amp;\\longrightarrow\\text{Na}^{+}(aq)+\\text{HCO}_3^{-}(aq)\\\\\\text{Na}_2\\text{CO}_3(s)&amp;\\longrightarrow2\\,\\text{Na}^{+}(aq)+\\text{CO}_3^{2-}(aq)\\end{aligned}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.2676em;vertical-align:-1.8838em;"></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.3838em;"><span style="top:-4.5281em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">NaCl</span></span><span class="mopen">(</span><span class="mord mathnormal">s</span><span class="mclose">)</span></span></span><span style="top:-3.0236em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord text"><span class="mord">NaHCO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">s</span><span class="mclose">)</span></span></span><span style="top:-1.4762em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord text"><span class="mord">CO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">s</span><span class="mclose">)</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.8838em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.3838em;"><span style="top:-4.5281em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u27F6</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8446em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord text"><span class="mord">Cl</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span></span></span><span style="top:-3.0236em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u27F6</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8446em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord text"><span class="mord">HCO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8446em;"><span style="top:-2.453em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span></span></span><span style="top:-1.4762em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u27F6</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8446em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord text"><span class="mord">CO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8873em;"><span style="top:-2.453em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span><span class="mord mtight">\u2212</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.8838em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.enceladus.salts_found.f2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mtext>NaCl</mtext></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>:</mo><mtext>\xA0</mtext><mn>22.990</mn><mo>+</mo><mn>35.45</mn><mo>=</mo><mn>58.44</mn><mtext>\xA0g/mol</mtext></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msub><mtext>NaHCO</mtext><mn>3</mn></msub></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>:</mo><mtext>\xA0</mtext><mn>22.990</mn><mo>+</mo><mn>1.008</mn><mo>+</mo><mn>12.011</mn><mo>+</mo><mn>3</mn><mo stretchy="false">(</mo><mn>15.999</mn><mo stretchy="false">)</mo><mo>=</mo><mn>84.01</mn><mtext>\xA0g/mol</mtext></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><msub><mtext>Na</mtext><mn>2</mn></msub><msub><mtext>CO</mtext><mn>3</mn></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>:</mo><mtext>\xA0</mtext><mn>2</mn><mo stretchy="false">(</mo><mn>22.990</mn><mo stretchy="false">)</mo><mo>+</mo><mn>12.011</mn><mo>+</mo><mn>3</mn><mo stretchy="false">(</mo><mn>15.999</mn><mo stretchy="false">)</mo><mo>=</mo><mn>105.99</mn><mtext>\xA0g/mol</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{aligned}\\text{NaCl}&amp;:\\ 22.990+35.45=58.44\\ \\text{g/mol}\\\\\\text{NaHCO}_3&amp;:\\ 22.990+1.008+12.011+3(15.999)=84.01\\ \\text{g/mol}\\\\\\text{Na}_2\\text{CO}_3&amp;:\\ 2(22.990)+12.011+3(15.999)=105.99\\ \\text{g/mol}\\end{aligned}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.2em;vertical-align:-1.85em;"></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">NaCl</span></span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord text"><span class="mord">NaHCO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord text"><span class="mord">CO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">22.990</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">35.45</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">58.44</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g/mol</span></span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">22.990</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1.008</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">12.011</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">3</span><span class="mopen">(</span><span class="mord">15.999</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">84.01</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g/mol</span></span></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">2</span><span class="mopen">(</span><span class="mord">22.990</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">12.011</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">3</span><span class="mopen">(</span><span class="mord">15.999</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">105.99</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g/mol</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.enceladus.e_ring_salt_rich_share.f1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>500</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>grains</mtext></menclose><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>6</mn><mtext>\xA0salt-rich\xA0grains</mtext></mrow><mrow><mn>100</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>grains</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>30</mn><mtext>\xA0salt-rich\xA0grains</mtext></mrow><annotation encoding="application/x-tex">500\\ \\cancel{\\text{grains}}\\times\\dfrac{6\\ \\text{salt-rich grains}}{100\\ \\cancel{\\text{grains}}}=30\\ \\text{salt-rich grains}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8623em;vertical-align:-0.1944em;"></span><span class="mord">500</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6679em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">grains</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8623em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8623em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.2519em;vertical-align:-0.8804em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">100</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6679em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">grains</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8623em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8623em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">6</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">salt-rich\xA0grains</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord">30</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">salt-rich\xA0grains</span></span></span></span></span></span>',"explain.enceladus.e_ring_salt_rich_share.uses_examples":!0,"explain.enceladus.near_vent_salt_rich_mass_share.f1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="center" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mi>m</mi><mo>\u221D</mo><msup><mi>r</mi><mn>3</mn></msup></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><msup><mn>2</mn><mn>3</mn></msup><mo>=</mo><mn>8</mn><mtext>\xA0times\xA0the\xA0mass</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{gathered}m\\propto r^{3}\\\\2^{3}=8\\ \\text{times the mass}\\end{gathered}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.7482em;vertical-align:-1.1241em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.6241em;"><span style="top:-3.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u221D</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span><span style="top:-2.2359em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord">2</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">8</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">times\xA0the\xA0mass</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.1241em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.enceladus.near_vent_salt_rich_mass_share.uses_examples":!0,"explain.enceladus.near_vent_salt_rich_mass_share.pf1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="center" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mi>G</mi><mi>M</mi><mo>=</mo><mn>7.21037</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><msup><mtext>km</mtext><mn>3</mn></msup></menclose><mi mathvariant="normal">/</mi><msup><mtext>s</mtext><mn>2</mn></msup><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><msup><mn>10</mn><mn>9</mn></msup><mtext>\xA0</mtext><msup><mtext>m</mtext><mn>3</mn></msup></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><msup><mtext>km</mtext><mn>3</mn></msup></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>7.21037</mn><mo>\xD7</mo><msup><mn>10</mn><mn>9</mn></msup><mtext>\xA0</mtext><msup><mtext>m</mtext><mn>3</mn></msup><mi mathvariant="normal">/</mi><msup><mtext>s</mtext><mn>2</mn></msup></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mi>R</mi><mo>=</mo><mn>252.10</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>km</mtext></menclose><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1000</mn><mtext>\xA0m</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>km</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>2.5210</mn><mo>\xD7</mo><msup><mn>10</mn><mn>5</mn></msup><mtext>\xA0m</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{gathered}GM=7.21037\\ \\cancel{\\text{km}^3}/\\text{s}^2\\times\\dfrac{10^{9}\\ \\text{m}^3}{1\\ \\cancel{\\text{km}^3}}=7.21037\\times10^{9}\\ \\text{m}^3/\\text{s}^2\\\\R=252.10\\ \\cancel{\\text{km}}\\times\\dfrac{1000\\ \\text{m}}{1\\ \\cancel{\\text{km}}}=2.5210\\times10^{5}\\ \\text{m}\\end{gathered}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.587em;vertical-align:-2.0435em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5435em;"><span style="top:-4.5435em;"><span class="pstrut" style="height:3.4911em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">GM</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">7.21037</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8984em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord"><span class="mord text"><span class="mord">km</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8984em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8984em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8984em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mord">/</span><span class="mord"><span class="mord text"><span class="mord">s</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.4911em;"><span style="top:-2.2116em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8984em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord"><span class="mord text"><span class="mord">km</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8984em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8984em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8984em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">9</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">m</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.7884em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">7.21037</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">9</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">m</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mord">/</span><span class="mord"><span class="mord text"><span class="mord">s</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span><span style="top:-2.1336em;"><span class="pstrut" style="height:3.4911em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">252.10</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">km</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">km</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">m</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">2.5210</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">5</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">m</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:2.0435em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.enceladus.near_vent_salt_rich_mass_share.pf2":`<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>v</mi><mo>=</mo><msqrt><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><mi>R</mi></mfrac></mstyle></msqrt><mo>=</mo><msqrt><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mtext>\u2009</mtext><mo stretchy="false">(</mo><mn>7.21037</mn><mo>\xD7</mo><msup><mn>10</mn><mn>9</mn></msup><mtext>\xA0</mtext><msup><mtext>m</mtext><mn>3</mn></msup><mi mathvariant="normal">/</mi><msup><mtext>s</mtext><mn>2</mn></msup><mo stretchy="false">)</mo></mrow><mrow><mn>2.5210</mn><mo>\xD7</mo><msup><mn>10</mn><mn>5</mn></msup><mtext>\xA0m</mtext></mrow></mfrac></mstyle></msqrt><mo>=</mo><msqrt><mrow><mn>5.720</mn><mo>\xD7</mo><msup><mn>10</mn><mn>4</mn></msup><mtext>\xA0</mtext><msup><mtext>m</mtext><mn>2</mn></msup><mi mathvariant="normal">/</mi><msup><mtext>s</mtext><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>239</mn><mtext>\xA0m/s</mtext></mrow><annotation encoding="application/x-tex">v=\\sqrt{\\dfrac{2GM}{R}}=\\sqrt{\\dfrac{2\\,(7.21037\\times10^{9}\\ \\text{m}^3/\\text{s}^2)}{2.5210\\times10^{5}\\ \\text{m}}}=\\sqrt{5.720\\times10^{4}\\ \\text{m}^2/\\text{s}^2}=239\\ \\text{m/s}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">v</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.769em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.671em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0077em;">R</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.631em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l0 -0c4,-6.7,10,-10,18,-10 H400000
v40H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M1001 80
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.769em;"><span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:3.04em;vertical-align:-1.0452em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.9948em;"><span class="svg-align" style="top:-5em;"><span class="pstrut" style="height:5em;"></span><span class="mord" style="padding-left:1em;"><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.4911em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2.5210</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">5</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">m</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mopen">(</span><span class="mord">7.21037</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">9</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">m</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="mord">/</span><span class="mord"><span class="mord text"><span class="mord">s</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mclose">)</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.9548em;"><span class="pstrut" style="height:5em;"></span><span class="hide-tail" style="min-width:1.02em;height:3.08em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="3.08em" viewBox="0 0 400000 3240" preserveAspectRatio="xMinYMin slice"><path d="M473,2793
c339.3,-1799.3,509.3,-2700,510,-2702 l0 -0
c3.3,-7.3,9.3,-11,18,-11 H400000v40H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM1001 80h400000v40H1017.7z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.0452em;"><span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.24em;vertical-align:-0.2561em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.9839em;"><span class="svg-align" style="top:-3.2em;"><span class="pstrut" style="height:3.2em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">5.720</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">4</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">m</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span><span class="mord">/</span><span class="mord"><span class="mord text"><span class="mord">s</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span><span style="top:-2.9439em;"><span class="pstrut" style="height:3.2em;"></span><span class="hide-tail" style="min-width:1.02em;height:1.28em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="1.28em" viewBox="0 0 400000 1296" preserveAspectRatio="xMinYMin slice"><path d="M263,681c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l0 -0
c4.7,-7.3,11,-11,19,-11
H40000v40H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M1001 80h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2561em;"><span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">239</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">m/s</span></span></span></span></span></span>`,"explain.enceladus.phosphate.f1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mmol</mtext></menclose><mtext>\xA0</mtext><msubsup><mtext>PO</mtext><mn>4</mn><mrow><mn>3</mn><mo>\u2212</mo></mrow></msubsup></mrow><mrow><mn>1</mn><mtext>\xA0L</mtext></mrow></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0mol</mtext></mrow><mrow><mn>1000</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mmol</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>0.001</mn><mtext>\xA0</mtext><msubsup><mtext>mol\xA0PO</mtext><mn>4</mn><mrow><mn>3</mn><mo>\u2212</mo></mrow></msubsup><mi mathvariant="normal">/</mi><mtext>L</mtext></mrow><annotation encoding="application/x-tex">\\dfrac{1\\ \\cancel{\\text{mmol}}\\ \\text{PO}_4^{3-}}{1\\ \\text{L}}\\times\\dfrac{1\\ \\text{mol}}{1000\\ \\cancel{\\text{mmol}}}=0.001\\ \\text{mol PO}_4^{3-}/\\text{L}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.2503em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5643em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">L</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mmol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">PO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8873em;"><span style="top:-2.453em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span><span class="mord mtight">\u2212</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mmol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">mol</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1484em;vertical-align:-0.25em;"></span><span class="mord">0.001</span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">mol\xA0PO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8984em;"><span style="top:-2.453em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span><span class="mord mtight">\u2212</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mord">/</span><span class="mord text"><span class="mord">L</span></span></span></span></span></span>',"explain.enceladus.phosphate.uses_examples":!0,"explain.enceladus.phosphate.f2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="center" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mn>30.974</mn><mo>+</mo><mn>4</mn><mo stretchy="false">(</mo><mn>15.999</mn><mo stretchy="false">)</mo><mo>=</mo><mn>94.97</mn><mtext>\xA0g/mol</mtext></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>0.001</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol</mtext></menclose></mrow><mrow><mn>1</mn><mtext>\xA0L</mtext></mrow></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>94.97</mn><mtext>\xA0g</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>0.0950</mn><mtext>\xA0g/L</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{gathered}30.974+4(15.999)=94.97\\ \\text{g/mol}\\\\\\dfrac{0.001\\ \\cancel{\\text{mol}}}{1\\ \\text{L}}\\times\\dfrac{94.97\\ \\text{g}}{1\\ \\cancel{\\text{mol}}}=0.0950\\ \\text{g/L}\\end{gathered}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:3.5574em;vertical-align:-1.5287em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.0287em;"><span style="top:-4.5602em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord">30.974</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">4</span><span class="mopen">(</span><span class="mord">15.999</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">94.97</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g/mol</span></span></span></span><span style="top:-2.5287em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">L</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">0.001</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">94.97</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">0.0950</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g/L</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.5287em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.enceladus.phosphate_reason.f1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msup><mtext>Ca</mtext><mrow><mn>2</mn><mo>+</mo></mrow></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>+</mo><msubsup><mtext>CO</mtext><mn>3</mn><mrow><mn>2</mn><mo>\u2212</mo></mrow></msubsup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>\u27F6</mo><msub><mtext>CaCO</mtext><mn>3</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\text{Ca}^{2+}(aq)+\\text{CO}_3^{2-}(aq)\\longrightarrow\\text{CaCO}_3(s)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.1373em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord text"><span class="mord">Ca</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8873em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1373em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord text"><span class="mord">CO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8873em;"><span style="top:-2.453em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span><span class="mord mtight">\u2212</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u27F6</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord text"><span class="mord">CaCO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">s</span><span class="mclose">)</span></span></span></span></span>',"explain.enceladus.phosphate_reason.f2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>3</mn><mtext>\u2009</mtext><msup><mtext>Ca</mtext><mrow><mn>2</mn><mo>+</mo></mrow></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>+</mo><mn>2</mn><mtext>\u2009</mtext><msubsup><mtext>PO</mtext><mn>4</mn><mrow><mn>3</mn><mo>\u2212</mo></mrow></msubsup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>\u27F6</mo><msub><mtext>Ca</mtext><mn>3</mn></msub><mo stretchy="false">(</mo><msub><mtext>PO</mtext><mn>4</mn></msub><msub><mo stretchy="false">)</mo><mn>2</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">3\\,\\text{Ca}^{2+}(aq)+2\\,\\text{PO}_4^{3-}(aq)\\longrightarrow\\text{Ca}_3(\\text{PO}_4)_2(s)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.1373em;vertical-align:-0.25em;"></span><span class="mord">3</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord text"><span class="mord">Ca</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8873em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1373em;vertical-align:-0.25em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord text"><span class="mord">PO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8873em;"><span style="top:-2.453em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span><span class="mord mtight">\u2212</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u27F6</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord text"><span class="mord">Ca</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord"><span class="mord text"><span class="mord">PO</span></span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose"><span class="mclose">)</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">s</span><span class="mclose">)</span></span></span></span></span>',"explain.earth.seawater_salinity.f1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>35</mn><mtext>\xA0g\xA0salt</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>kg</mtext></menclose><mtext>\xA0seawater</mtext></mrow></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>kg</mtext></menclose></mrow><mrow><mn>1000</mn><mtext>\xA0g</mtext></mrow></mfrac></mstyle><mo>\xD7</mo><mn>100</mn><mtext>\xA0</mtext><mi mathvariant="normal">%</mi><mo>=</mo><mn>3.5</mn><mtext>\xA0</mtext><mi mathvariant="normal">%</mi><mtext>\xA0by\xA0mass</mtext></mrow><annotation encoding="application/x-tex">\\dfrac{35\\ \\text{g salt}}{1\\ \\cancel{\\text{kg}}\\ \\text{seawater}}\\times\\dfrac{1\\ \\cancel{\\text{kg}}}{1000\\ \\text{g}}\\times100\\ \\%=3.5\\ \\%\\ \\text{by mass}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.2519em;vertical-align:-0.8804em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">kg</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8889em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8889em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">seawater</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">35</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g\xA0salt</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.2519em;vertical-align:-0.8804em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">kg</span></span></span></span><span class="svg-align" style="top:-2.8056em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.8889em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.8889em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.1944em;"><span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">100</span><span class="mspace">\xA0</span><span class="mord">%</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9444em;vertical-align:-0.1944em;"></span><span class="mord">3.5</span><span class="mspace">\xA0</span><span class="mord">%</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">by\xA0mass</span></span></span></span></span></span>',"explain.earth.seawater_salinity.f2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msup><mtext>Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>:</mo><mtext>\xA0</mtext><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>469</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mmol</mtext></menclose></mrow><mtext>kg</mtext></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol</mtext></menclose></mrow><mrow><mn>1000</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mmol</mtext></menclose></mrow></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>22.990</mn><mtext>\xA0g</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>10.78</mn><mtext>\xA0g/kg</mtext></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msup><mtext>Cl</mtext><mo lspace="0em" rspace="0em">\u2212</mo></msup></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>:</mo><mtext>\xA0</mtext><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>546</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mmol</mtext></menclose></mrow><mtext>kg</mtext></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol</mtext></menclose></mrow><mrow><mn>1000</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mmol</mtext></menclose></mrow></mfrac></mstyle><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>35.45</mn><mtext>\xA0g</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>mol</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>19.36</mn><mtext>\xA0g/kg</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{aligned}\\text{Na}^{+}&amp;:\\ \\dfrac{469\\ \\cancel{\\text{mmol}}}{\\text{kg}}\\times\\dfrac{1\\ \\cancel{\\text{mol}}}{1000\\ \\cancel{\\text{mmol}}}\\times\\dfrac{22.990\\ \\text{g}}{1\\ \\cancel{\\text{mol}}}=10.78\\ \\text{g/kg}\\\\\\text{Cl}^{-}&amp;:\\ \\dfrac{546\\ \\cancel{\\text{mmol}}}{\\text{kg}}\\times\\dfrac{1\\ \\cancel{\\text{mol}}}{1000\\ \\cancel{\\text{mmol}}}\\times\\dfrac{35.45\\ \\text{g}}{1\\ \\cancel{\\text{mol}}}=19.36\\ \\text{g/kg}\\end{aligned}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.8038em;vertical-align:-2.1519em;"></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.6519em;"><span style="top:-4.6519em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8446em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span></span></span><span style="top:-2.1em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord"><span class="mord text"><span class="mord">Cl</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span></span></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:2.1519em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.6519em;"><span style="top:-4.6519em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">kg</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">469</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mmol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mmol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">22.990</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">10.78</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g/kg</span></span></span></span><span style="top:-2.1em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">:</span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">kg</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">546</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mmol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8804em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mmol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">mol</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">35.45</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">19.36</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">g/kg</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:2.1519em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.earth.seawater_salinity.f3":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>30.14</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g/kg</mtext></menclose></mrow><mrow><mn>35</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>g/kg</mtext></menclose></mrow></mfrac></mstyle><mo>\xD7</mo><mn>100</mn><mtext>\xA0</mtext><mi mathvariant="normal">%</mi><mo>=</mo><mn>86</mn><mtext>\xA0</mtext><mi mathvariant="normal">%</mi></mrow><annotation encoding="application/x-tex">\\dfrac{30.14\\ \\cancel{\\text{g/kg}}}{35\\ \\cancel{\\text{g/kg}}}\\times100\\ \\%=86\\ \\%</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.363em;vertical-align:-0.936em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.427em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">35</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.75em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g/kg</span></span></span></span><span class="svg-align" style="top:-2.75em;"><span class="pstrut" style="height:3em;"></span><span style="height:1em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="1em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.25em;"><span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">30.14</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.75em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">g/kg</span></span></span></span><span class="svg-align" style="top:-2.75em;"><span class="pstrut" style="height:3em;"></span><span style="height:1em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="1em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.25em;"><span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.936em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">100</span><span class="mspace">\xA0</span><span class="mord">%</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">86</span><span class="mspace">\xA0</span><span class="mord">%</span></span></span></span></span>',"explain.europa.field_reversal.pf1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mn>3.551181</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>d</mtext></menclose><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>24</mn><mtext>\xA0h</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>d</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>85.23</mn><mtext>\xA0h</mtext></mrow><annotation encoding="application/x-tex">3.551181\\ \\cancel{\\text{d}}\\times\\dfrac{24\\ \\text{h}}{1\\ \\cancel{\\text{d}}}=85.23\\ \\text{h}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord">3.551181</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">d</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">d</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">24</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">85.23</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span></span></span></span></span>',"explain.europa.field_reversal.pf2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0turn</mtext></mrow><mrow><mn>9.9250</mn><mtext>\xA0h</mtext></mrow></mfrac></mstyle><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0turn</mtext></mrow><mrow><mn>85.23</mn><mtext>\xA0h</mtext></mrow></mfrac></mstyle><mo>=</mo><mn>0.1008</mn><mo>\u2212</mo><mn>0.01173</mn><mo>=</mo><mn>0.0890</mn><mtext>\xA0turn/h</mtext></mrow><annotation encoding="application/x-tex">\\dfrac{1\\ \\text{turn}}{9.9250\\ \\text{h}}-\\dfrac{1\\ \\text{turn}}{85.23\\ \\text{h}}=0.1008-0.01173=0.0890\\ \\text{turn/h}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0074em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">9.9250</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">turn</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0074em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">85.23</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">turn</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">0.1008</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6444em;"></span><span class="mord">0.01173</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">0.0890</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">turn/h</span></span></span></span></span></span>',"explain.europa.field_reversal.pf3":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="center" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>turn</mtext></menclose></mrow><mrow><mn>0.0890</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>turn</mtext></menclose><mi mathvariant="normal">/</mi><mtext>h</mtext></mrow></mfrac></mstyle><mo>=</mo><mn>11.2</mn><mtext>\xA0h</mtext></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>11.2</mn><mtext>\xA0h</mtext></mrow><mn>2</mn></mfrac></mstyle><mo>=</mo><mn>5.6</mn><mtext>\xA0h\xA0</mtext><mo>\u2248</mo><mtext>\xA0</mtext><mn>5.5</mn><mtext>\xA0h</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{gathered}\\dfrac{1\\ \\cancel{\\text{turn}}}{0.0890\\ \\cancel{\\text{turn}}/\\text{h}}=11.2\\ \\text{h}\\\\\\dfrac{11.2\\ \\text{h}}{2}=5.6\\ \\text{h}\\ \\approx\\ 5.5\\ \\text{h}\\end{gathered}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.6149em;vertical-align:-2.0574em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5574em;"><span style="top:-4.6074em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3214em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">0.0890</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6151em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">turn</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6151em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6151em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mord">/</span><span class="mord text"><span class="mord">h</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6151em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">turn</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6151em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6151em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.936em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">11.2</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span></span></span><span style="top:-2em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">11.2</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">5.6</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u2248</span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">5.5</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">h</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:2.0574em;"><span></span></span></span></span></span></span></span></span></span></span></span>',"explain.europa.flyby_altitude.pf1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>r</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>h</mi><mo>=</mo><mn>1560.8</mn><mtext>\xA0km</mtext><mo>+</mo><mn>351</mn><mtext>\xA0km</mtext><mo>=</mo><mn>1911.8</mn><mtext>\xA0km</mtext></mrow><annotation encoding="application/x-tex">r=R+h=1560.8\\ \\text{km}+351\\ \\text{km}=1911.8\\ \\text{km}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal">h</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7778em;vertical-align:-0.0833em;"></span><span class="mord">1560.8</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">km</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">351</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">km</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord">1911.8</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">km</span></span></span></span></span></span>',"explain.europa.flyby_altitude.pf2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>R</mi><mi>r</mi></mfrac></mstyle><mo fence="true">)</mo></mrow><mn>3</mn></msup><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1560.8</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>km</mtext></menclose></mrow><mrow><mn>1911.8</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>km</mtext></menclose></mrow></mfrac></mstyle><mo fence="true">)</mo></mrow><mn>3</mn></msup><mo>=</mo><mo stretchy="false">(</mo><mn>0.8164</mn><msup><mo stretchy="false">)</mo><mn>3</mn></msup><mtext>\xA0</mtext><mo>\u2192</mo><mtext>\xA0</mtext><mn>54</mn><mtext>\xA0</mtext><mi mathvariant="normal">%</mi></mrow><annotation encoding="application/x-tex">\\left(\\dfrac{R}{r}\\right)^{3}=\\left(\\dfrac{1560.8\\ \\cancel{\\text{km}}}{1911.8\\ \\cancel{\\text{km}}}\\right)^{3}=(0.8164)^{3}\\ \\rightarrow\\ 54\\ \\%</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.604em;vertical-align:-0.95em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size3">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0077em;">R</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size3">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.654em;"><span style="top:-3.9029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.604em;vertical-align:-0.95em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size3">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1911.8</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">km</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1560.8</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6944em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">km</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6944em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6944em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size3">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.654em;"><span style="top:-3.9029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord">0.8164</span><span class="mclose"><span class="mclose">)</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u2192</span><span class="mspace">\xA0</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8056em;vertical-align:-0.0556em;"></span><span class="mord">54</span><span class="mspace">\xA0</span><span class="mord">%</span></span></span></span></span>',"explain.europa.conducting_layer.pf1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="script">E</mi><mo>=</mo><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi mathvariant="normal">\u0394</mi><msub><mi mathvariant="normal">\u03A6</mi><mi>B</mi></msub></mrow><mrow><mi mathvariant="normal">\u0394</mi><mi>t</mi></mrow></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\mathcal{E}=-\\dfrac{\\Delta\\Phi_B}{\\Delta t}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathcal" style="margin-right:0.0894em;">E</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord">\u2212</span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">\u0394</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">\u0394</span><span class="mord"><span class="mord">\u03A6</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0502em;">B</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',"explain.europa.conducting_layer.pf2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>NaCl</mtext><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>\u27F6</mo><msup><mtext>Na</mtext><mo lspace="0em" rspace="0em">+</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo><mo>+</mo><msup><mtext>Cl</mtext><mo lspace="0em" rspace="0em">\u2212</mo></msup><mo stretchy="false">(</mo><mi>a</mi><mi>q</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\\text{NaCl}(s)\\longrightarrow\\text{Na}^{+}(aq)+\\text{Cl}^{-}(aq)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord text"><span class="mord">NaCl</span></span><span class="mopen">(</span><span class="mord mathnormal">s</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u27F6</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0946em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord text"><span class="mord">Na</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8446em;"><span style="top:-3.1362em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">+</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1057em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord text"><span class="mord">Cl</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8557em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span></span></span></span></span></span></span></span></span><span class="mopen">(</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="mclose">)</span></span></span></span></span>',"explain.europa.nacl_band.pf1":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>\u03BB</mi><mo>=</mo><mn>450</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>nm</mtext></menclose><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>9</mn></mrow></msup><mtext>\xA0m</mtext></mrow><mrow><mn>1</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>nm</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>4.50</mn><mo>\xD7</mo><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>7</mn></mrow></msup><mtext>\xA0m</mtext></mrow><annotation encoding="application/x-tex">\\lambda=450\\ \\cancel{\\text{nm}}\\times\\dfrac{10^{-9}\\ \\text{m}}{1\\ \\cancel{\\text{nm}}}=4.50\\times10^{-7}\\ \\text{m}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6944em;"></span><span class="mord mathnormal">\u03BB</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">450</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">nm</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.4306em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.4306em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1771em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.4911em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">nm</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.4306em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.4306em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">9</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">m</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">4.50</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">7</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">m</span></span></span></span></span></span>',"explain.europa.nacl_band.pf2":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>E</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>h</mi><mi>c</mi></mrow><mi>\u03BB</mi></mfrac></mstyle><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mo stretchy="false">(</mo><mn>6.626</mn><mo>\xD7</mo><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>34</mn></mrow></msup><mtext>\xA0J</mtext><mtext>\u2009</mtext><menclose notation="updiagonalstrike"><mtext>s</mtext></menclose><mo stretchy="false">)</mo><mo stretchy="false">(</mo><mn>2.998</mn><mo>\xD7</mo><msup><mn>10</mn><mn>8</mn></msup><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>m</mtext></menclose><mi mathvariant="normal">/</mi><menclose notation="updiagonalstrike"><mtext>s</mtext></menclose><mo stretchy="false">)</mo></mrow><mrow><mn>4.50</mn><mo>\xD7</mo><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>7</mn></mrow></msup><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>m</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>4.414</mn><mo>\xD7</mo><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>19</mn></mrow></msup><mtext>\xA0J</mtext></mrow><annotation encoding="application/x-tex">E=\\dfrac{hc}{\\lambda}=\\dfrac{(6.626\\times10^{-34}\\ \\text{J}\\,\\cancel{\\text{s}})(2.998\\times10^{8}\\ \\cancel{\\text{m}}/\\cancel{\\text{s}})}{4.50\\times10^{-7}\\ \\cancel{\\text{m}}}=4.414\\times10^{-19}\\ \\text{J}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">h</span><span class="mord mathnormal">c</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.2604em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.4911em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">4.50</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">7</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">m</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.4306em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.4306em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mopen">(</span><span class="mord">6.626</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">34</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">J</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">s</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.4306em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.4306em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mclose">)</span><span class="mopen">(</span><span class="mord">2.998</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">8</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">m</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.4306em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.4306em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mord">/</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.4306em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">s</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.4306em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.4306em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mclose">)</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">4.414</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8641em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">19</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">J</span></span></span></span></span></span>',"explain.europa.nacl_band.pf3":'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="center" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mn>4.414</mn><mo>\xD7</mo><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>19</mn></mrow></msup><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>J</mtext></menclose><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0eV</mtext></mrow><mrow><mn>1.602</mn><mo>\xD7</mo><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>19</mn></mrow></msup><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>J</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>2.76</mn><mtext>\xA0eV</mtext></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mn>4.414</mn><mo>\xD7</mo><msup><mn>10</mn><mrow><mo>\u2212</mo><mn>19</mn></mrow></msup><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>J</mtext></menclose><mo>\xD7</mo><mn>6.022</mn><mo>\xD7</mo><msup><mn>10</mn><mn>23</mn></msup><mtext>\xA0</mtext><msup><mtext>mol</mtext><mrow><mo>\u2212</mo><mn>1</mn></mrow></msup><mo>\xD7</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>1</mn><mtext>\xA0kJ</mtext></mrow><mrow><mn>1000</mn><mtext>\xA0</mtext><menclose notation="updiagonalstrike"><mtext>J</mtext></menclose></mrow></mfrac></mstyle><mo>=</mo><mn>266</mn><mtext>\xA0kJ/mol</mtext></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">\\begin{gathered}4.414\\times10^{-19}\\ \\cancel{\\text{J}}\\times\\dfrac{1\\ \\text{eV}}{1.602\\times10^{-19}\\ \\cancel{\\text{J}}}=2.76\\ \\text{eV}\\\\4.414\\times10^{-19}\\ \\cancel{\\text{J}}\\times6.022\\times10^{23}\\ \\text{mol}^{-1}\\times\\dfrac{1\\ \\text{kJ}}{1000\\ \\cancel{\\text{J}}}=266\\ \\text{kJ/mol}\\end{gathered}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.4871em;vertical-align:-1.9935em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.4935em;"><span style="top:-4.5047em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord">4.414</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">19</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6833em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">J</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6833em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6833em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1.602</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">19</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6833em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">J</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6833em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6833em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">eV</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">2.76</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">eV</span></span></span></span><span style="top:-2.0639em;"><span class="pstrut" style="height:3.3714em;"></span><span class="mord"><span class="mord">4.414</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">19</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6833em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">J</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6833em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6833em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">6.022</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord">1</span><span class="mord"><span class="mord">0</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">23</span></span></span></span></span></span></span></span></span><span class="mspace">\xA0</span><span class="mord"><span class="mord text"><span class="mord">mol</span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8984em;"><span style="top:-3.1473em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">\u2212</span><span class="mord mtight">1</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1000</span><span class="mspace">\xA0</span><span class="mord cancel-lap"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6833em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord cancel-pad"><span class="mord text"><span class="mord">J</span></span></span></span><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span style="height:0.6833em;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="0.6833em"><line x1="0" y1="100%" x2="100%" y2="0" stroke-width="0.046em"/></svg></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">1</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">kJ</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord">266</span><span class="mspace">\xA0</span><span class="mord text"><span class="mord">kJ/mol</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:1.9935em;"><span></span></span></span></span></span></span></span></span></span></span></span>'};var bt={ink:"#ECE8DF",ink2:"#A7AFB6",hair:"#2A323A",line:"#5B6672",accent:"#8CC8E8",amber:"#E3A535",ice:"#DDE8F0",water:"#2f78b8",rock:"#8a7462",grey:"#5B6672"},gl=480,he=(n,t)=>Ot(q("explain.pic."+n,t)),ea=n=>{let t=Gt(n);return`${il(t)} ${t.unit}`},sp=n=>{let t=Gt(n);return`${t.qualifier?t.qualifier+" ":""}${il(t)} ${t.unit.split(" ")[0]}`},Us=(n,t,e)=>`<svg class="pic" viewBox="0 0 ${gl} ${n}" role="img" aria-label="${Ot(e)}" xmlns="http://www.w3.org/2000/svg">${t}</svg>`,le=(n,t,e,s={})=>`<text x="${n}" y="${t}" fill="${s.fill||bt.ink}" font-size="${s.size||13}" text-anchor="${s.anchor||"start"}"${s.weight?` font-weight="${s.weight}"`:""}>${e}</text>`,Vi=(n,t,e,s)=>`<path d="M${n} ${t-e}L${n+e} ${t}L${n} ${t+e}L${n-e} ${t}Z" fill="${s}"/>`,In=(n,t,e,s,a)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="${s}"${a?` stroke="${a}"`:""}/>`,Wi=(n,t,e,s,a,i=2)=>{let r=Math.atan2(s-t,e-n),o=8;return`<line x1="${n}" y1="${t}" x2="${e}" y2="${s}" stroke="${a}" stroke-width="${i}"/><path d="M${e} ${s}L${e-o*Math.cos(r-.4)} ${s-o*Math.sin(r-.4)}L${e-o*Math.cos(r+.4)} ${s-o*Math.sin(r+.4)}Z" fill="${a}"/>`},ml=(n,t,e,s,a,i)=>In(n,t,e,s)+le(n,t+4.5,a,{anchor:"middle",size:12,fill:i?"#0B0E11":bt.ink,weight:600}),Hu={"enceladus.salt_rich_grain_salt"(n){let t=Gt("examples.salt_percent").value/100,e=20,s=gl-40,a=Math.max(3,s*t);return Us(96,le(e,18,he("melt")+" \xB7 "+Ot(ea("examples.basis_mass")),{fill:bt.ink2})+`<rect x="${e}" y="28" width="${s}" height="30" rx="3" fill="${bt.water}"/><rect x="${e}" y="28" width="${a}" height="30" fill="${bt.amber}"/>`+Vi(e+a/2,72,6,bt.amber)+le(e+12,76,Ot(ea("worked.salt_mass")),{fill:bt.amber})+le(e+s,76,Ot(`${il(Gt("worked.water_mass"))} g ${q("explain.pic.water")}`),{anchor:"end"}),n)},"enceladus.salts_found"(n){let t=[["NaCl",[["Na\u207A",bt.amber,1],["Cl\u207B","#7fb27f",0]]],["NaHCO\u2083",[["Na\u207A",bt.amber,1],["HCO\u2083\u207B",bt.accent,1]]],["Na\u2082CO\u2083",[["Na\u207A",bt.amber,1],["Na\u207A",bt.amber,1],["CO\u2083\xB2\u207B",bt.accent,1]]]],e="";return t.forEach(([s,a],i)=>{let r=80+i*160;e+=le(r,20,s,{anchor:"middle",weight:600})+Wi(r,28,r,46,bt.line,1.5),a.forEach(([o,l,c],p)=>{e+=ml(r+(p-(a.length-1)/2)*46,72,20,l,o,c)})}),Us(102,e,n)},"enceladus.e_ring_salt_rich_share"(n){let t=Math.round(Gt("enceladus.e_ring_salt_rich_share").value),e=Math.round(Gt("enceladus.e_ring_salt_poor_share").value),s="",a=0;for(let r=0;r<10;r++)for(let o=0;o<10;o++,a++){let l=24+o*22,c=18+r*22;s+=a<e?In(l,c,7,bt.ice):a<e+t?Vi(l,c,8,bt.amber):`<rect x="${l-6}" y="${c-6}" width="12" height="12" fill="${bt.grey}"/>`}let i=262;return s+=In(i,40,7,bt.ice)+le(i+16,45,he("poor")+" \xB7 "+Ot(sp("enceladus.e_ring_salt_poor_share")))+Vi(i,76,8,bt.amber)+le(i+16,81,he("rich")+" \xB7 "+Ot(sp("enceladus.e_ring_salt_rich_share")),{fill:bt.amber})+`<rect x="${i-6}" y="106" width="12" height="12" fill="${bt.grey}"/>`+le(i+16,117,he("other"),{fill:bt.ink2}),Us(232,s,n)},"enceladus.near_vent_salt_rich_mass_share"(n){let t='<path d="M0 190 Q240 150 480 190 L480 210 L0 210Z" fill="#3a434c"/>';return t+=`<path d="M150 168 Q210 20 300 -10" fill="none" stroke="${bt.ice}" stroke-width="2" stroke-dasharray="5 4"/>`+In(150,166,5,bt.ice)+le(262,34,he("escapes")),t+=`<path d="M170 166 Q215 90 262 164" fill="none" stroke="${bt.amber}" stroke-width="2" stroke-dasharray="5 4"/>`+Vi(170,160,10,bt.amber)+Vi(262,160,10,bt.amber)+le(300,140,he("falls"),{fill:bt.amber}),t+=le(20,24,he("escape_speed",{v:ea("enceladus.escape_speed")}),{fill:bt.ink2}),Us(210,t,n)},"enceladus.phosphate"(n){let t=`<rect x="40" y="60" width="12" height="12" fill="${bt.accent}"/>`+le(46,100,he("earth_ocean"),{anchor:"middle",fill:bt.ink2});for(let e=0;e<10;e++)for(let s=0;s<10;s++)t+=`<rect x="${200+s*14}" y="${8+e*14}" width="12" height="12" fill="${bt.accent}"/>`;return t+=le(270,162,he("enceladus_ocean"),{anchor:"middle",fill:bt.ink2}),Us(172,t,n)},"enceladus.phosphate_reason"(n){let t='<rect x="20" y="20" width="200" height="88" rx="6" fill="#3a434c"/>'+le(120,124,he("solid")+": CaCO\u2083",{anchor:"middle",fill:bt.ink2});for(let e=0;e<3;e++)t+=ml(52+e*68,44,18,"#d9d2c4","Ca\xB2\u207A",1)+ml(52+e*68,84,18,bt.accent,"CO\u2083\xB2\u207B",1);for(let e=0;e<3;e++)t+=ml(300+e*52,40+e%2*44,20,bt.amber,"PO\u2084\xB3\u207B",1);return t+=le(352,124,he("dissolved"),{anchor:"middle",fill:bt.amber}),Us(136,t,n)},"earth.seawater_salinity"(n){let t=Gt("earth.seawater_salinity").value,e=Gt("worked.seawater_na_g").value,s=Gt("worked.seawater_cl_g").value,a=20,i=gl-40,r=i/t,o=[[s,"#7fb27f",he("chloride")],[e,bt.amber,he("sodium")],[t-e-s,bt.grey,he("other_ions")]],l=le(a,18,he("per_kg",{total:ea("earth.seawater_salinity")}),{fill:bt.ink2}),c=a;for(let[p,u,h]of o)l+=`<rect x="${c}" y="28" width="${p*r}" height="30" fill="${u}"/>`+le(c+4,78,h,{size:12}),c+=p*r;return Us(90,l,n)},"europa.field_reversal"(n){let t="";for(let s=0;s<=200;s++){let a=30+s*2.1,i=70-42*Math.sin(s/200*Math.PI*4);t+=(s?"L":"M")+a.toFixed(1)+" "+i.toFixed(1)}let e=`<line x1="30" y1="70" x2="460" y2="70" stroke="${bt.line}"/><path d="${t}" fill="none" stroke="${bt.accent}" stroke-width="2.5"/>`;for(let s=1;s<=3;s++)e+=In(30+s*105,70,4,bt.amber);return e+=le(30,14,he("field"),{fill:bt.ink2})+le(460,134,he("time")+" \u2192",{anchor:"end",fill:bt.ink2})+le(135,134,he("reversal",{p:ea("europa.field_reversal")}),{fill:bt.amber}),Us(142,e,n)},"europa.flyby_altitude"(n){let t=Gt("europa.radius").value,e=Gt("europa.flyby_altitude").value,s=t,a=c=>50+c/s*400,i=c=>150-c*120,r="";for(let c=0;c<=100;c++){let p=s*c/100,u=Math.pow(t/(t+p),3);r+=(c?"L":"M")+a(p).toFixed(1)+" "+i(u).toFixed(1)}let o=Math.pow(t/(t+e),3),l=`<line x1="50" y1="150" x2="455" y2="150" stroke="${bt.line}"/><line x1="50" y1="150" x2="50" y2="22" stroke="${bt.line}"/><path d="${r}" fill="none" stroke="${bt.accent}" stroke-width="2.5"/><line x1="${a(e)}" y1="150" x2="${a(e)}" y2="${i(o)}" stroke="${bt.amber}" stroke-dasharray="4 3"/>`+In(a(e),i(o),5,bt.amber)+le(a(e)+10,i(o)-8,he("flyby",{h:ea("europa.flyby_altitude")})+" \xB7 "+Ot(sp("worked.flyby_field_share")),{fill:bt.amber})+le(455,170,he("height")+" \u2192",{anchor:"end",fill:bt.ink2})+le(54,16,he("strength"),{fill:bt.ink2});return Us(178,l,n)},"europa.conducting_layer"(n){let s=In(170,100,70,bt.water)+In(170,100,54,"#7a6656")+`<circle cx="170" cy="100" r="70" fill="none" stroke="${bt.ice}" stroke-width="5"/>`;return s+=`<ellipse cx="170" cy="100" rx="62" ry="18" fill="none" stroke="${bt.amber}" stroke-width="2" stroke-dasharray="6 4"/>`+Wi(174,118,192,117,bt.amber),s+=Wi(20,186,20,20,bt.accent,3)+le(30,26,he("jupiter_field"),{fill:bt.accent}),s+=Wi(170,104,170,160,bt.amber,3),s+=le(262,98,he("currents"),{fill:bt.amber})+le(262,156,he("ocean_field"),{fill:bt.amber}),Us(200,s,n)},"europa.nacl_band"(n){let t=Gt("examples.visible_low").value,e=Gt("examples.visible_high").value,s=Gt("europa.nacl_band").value,a=20,i=gl-40,r=a+(s-t)/(e-t)*i,l=`<defs><linearGradient id="spec">${["#7a3cff","#3355ff","#00a8ff","#00d26a","#e8e800","#ff9a00","#ff2a1a"].map((c,p,u)=>`<stop offset="${p/(u.length-1)}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect x="${a}" y="26" width="${i}" height="34" rx="3" fill="url(#spec)"/><rect x="${r-10}" y="20" width="20" height="46" fill="#0B0E11" opacity="0.75"/>`+Wi(r,92,r,68,bt.ink)+le(r,108,he("absorbed",{nm:ea("europa.nacl_band")}),{anchor:"middle"})+le(a,16,he("violet"),{fill:bt.ink2})+le(a+i,16,he("red"),{anchor:"end",fill:bt.ink2});return Us(116,l,n)}},fl=(n,t)=>`<h3 class="ex-head">${Ot(n)}</h3>${t}`;function Gu(n,t,e){let s="";for(let a=1;Oa(`${n}.${t}${a}`)||dl[`${n}.${e}${a}`];a++){Oa(`${n}.${t}${a}`)&&(s+=`<p>${Ot(q(`${n}.${t}${a}`))}</p>`);let i=dl[`${n}.${e}${a}`];i&&(s+=`<div class="formula">${i}</div>`)}return s}function Vu(n,t){let e=`explain.${n}`,s=[],a=`<p>${Ot(t.what||"")}</p><p class="ex-val">${Ot(gs(t))}${t.date?" ("+Ot(t.date)+")":""}</p><p class="small muted">${Ot(q("panel.status."+t.status))}</p>`;t.note&&(a+=`<p class="small">${Ot(t.note)}</p>`),t.source&&(a+=`<p class="small">${Ot(q("panel.source"))}: ${t.url?`<a href="${Ot(t.url)}" target="_blank" rel="noopener">${Ot(t.source)}</a>`:Ot(t.source)}</p>`),s.push(a),Hu[n]&&Oa(`${e}.alt`)&&s.push(fl(q("explain.head_picture"),Hu[n](q(`${e}.alt`)))),Oa(`${e}.why`)&&s.push(fl(q("explain.head_why"),`<p>${Ot(q(`${e}.why`))}</p>`));let i=Gu(e,"s","f");if(i){let o=i;Oa(`${e}.assume`)&&(o+=`<p class="small muted">${Ot(q("explain.assumes"))}: ${Ot(q(`${e}.assume`))}</p>`),s.push(fl(q("explain.head_work"),o))}let r=Gu(e,"p","pf");return r&&s.push(fl(q("explain.head_physics"),r)),dl[`${e}.uses_examples`]&&s.push(`<p class="small muted">${Ot(q("explain.example_note"))}</p>`),s.join("")}var Rt=n=>document.getElementById(n),Sl=new URLSearchParams(location.search),vl=n=>new Promise(t=>setTimeout(t,n)),$u=matchMedia("(prefers-reduced-motion: reduce)").matches;function xy(){try{return JSON.parse(localStorage.getItem(ss.storage_key))||{}}catch{return{}}}function Wu(n){try{localStorage.setItem(ss.storage_key,JSON.stringify(n))}catch{}}var Ml=xy();document.title=ss.title;Rt("brand-title").textContent=ss.title;Rt("brand-sub").textContent=ss.subtitle;Rt("start-eyebrow").textContent=q("start.eyebrow");Rt("start-title").textContent=ss.title;Rt("start-lead").textContent=q("start.lead");Rt("start-choose").textContent=q("start.choose");Rt("start-graphics").textContent=q("start.graphics");Rt("btn-graphics").textContent=q("top.graphics");Rt("btn-about").textContent=q("top.about");Rt("dlg-graphics-title").textContent=q("top.graphics");Rt("dlg-graphics-close").textContent=q("about.close");Rt("dlg-about-close").textContent=q("about.close");Rt("dlg-source-close").textContent=q("about.close");Rt("scale-tag").textContent=q("view.not_to_scale");Rt("scale-tag").title=q("view.not_to_scale_note");Rt("world-pick").setAttribute("aria-label",q("top.world"));Rt("view-controls").setAttribute("aria-label",q("view.controls"));if(!Au())throw Rt("fallback-text").textContent=q("start.no_webgl"),Rt("fallback").hidden=!1,Rt("start").hidden=!0,new Error("WebGL not available");var on=Rt("viewport"),za=Cu(Rt("gl")),Ha=new ai,Ss=new as(38,1,.05,2e3),ws=new Qo(Ss,za.domElement);ws.enableDamping=!0;ws.enablePan=!1;ws.minDistance=1.8;ws.maxDistance=9;var rp=new P(6,1.5,2.4).normalize(),Ju=new yi(16774890,2.6);Ju.position.copy(rp).multiplyScalar(50);Ha.add(Ju,new gi(10467536,1053720,.16));var Xu=Uu(),cp=Ru(za,Ha,Ss),ze=Fu(Rt("labels"),Ss);on.tabIndex=0;on.setAttribute("role","img");on.setAttribute("aria-label",q("view.rotate_help"));on.addEventListener("keydown",n=>{let t=Ss.position.clone().sub(ws.target),e=.08;if(n.key==="ArrowLeft"||n.key==="ArrowRight")t.applyAxisAngle(new P(0,1,0),n.key==="ArrowLeft"?-e:e);else if(n.key==="ArrowUp"||n.key==="ArrowDown"){let s=new P().crossVectors(t,Ss.up).normalize();t.applyAxisAngle(s,n.key==="ArrowUp"?e:-e)}else if(n.key==="+"||n.key==="=")t.multiplyScalar(.92);else if(n.key==="-"||n.key==="_")t.multiplyScalar(1.08);else return;n.preventDefault(),t.setLength(ls.clamp(t.length(),ws.minDistance,ws.maxDistance)),Ss.position.copy(ws.target).add(t),ws.update()});var ae={cut:!1,labels:!0,plume:!0,field:!0,ocean:!0,paused:$u},rn=[],Ms="enceladus",ue=null,Ln=null,He=null,Ga=!0,El=1,bl=!1,op=null,sa=!1;function Zu(n,t){let e=jn[He];ue||(t=!1),ue&&(Ha.remove(ue.root),ue.dispose()),ze.clear(),Ms=n,ue=n==="enceladus"?ku({T:e,sun:rp,planes:Xu,maps:op}):zu({T:e,sun:rp,planes:Xu,maps:op,period:Gt("europa.field_reversal").value}),Rt("map-credit").textContent=ue.realMap?q(`worlds.${n}.map_credit`):q("view.map_drawn"),Ha.add(ue.root),ue.setCut(ae.cut),ue.setPlume&&ue.setPlume(ae.plume),ue.setField&&ue.setField(ae.field),ue.setInside&&ue.setInside(ae.ocean),t||(Ss.position.fromArray(ue.camera.pos),ws.target.fromArray(ue.camera.target),ws.update()),Ku()}function Ku(){let n=ue.anchors,t=()=>ae.cut;Ms==="enceladus"?(ze.add(q("labels.enceladus"),n.moon,{flat:!0}),ze.add(q("labels.saturn"),n.saturn),ze.add(q("labels.stripes"),n.stripes,{normal:n.stripesNormal,when:()=>!ae.cut}),ze.add(q("labels.plume"),n.plume,{when:()=>ae.plume&&!ae.cut}),ze.add(q("labels.ice"),n.ice,{when:t}),ze.add(q("labels.ocean"),n.ocean,{when:t}),ze.add(q("labels.core"),n.core,{when:t})):(ze.add(q("labels.europa"),n.moon,{flat:!0}),ze.add(q("labels.jupiter"),n.jupiter),ze.add(q("labels.chaos"),n.chaos,{normal:n.chaosNormal,when:()=>!ae.cut}),ze.add(q("labels.galileo"),n.galileo),ze.add(q("labels.induced"),n.induced,{when:()=>ae.ocean&&ae.field}),ze.add(q("labels.ice"),n.ice,{when:t}),ze.add(ae.ocean?q("labels.ocean"):q("labels.no_ocean"),n.ocean,{when:t}),ze.add(q("labels.interior"),n.core,{when:t}))}function Al(){let n=jn[He],t=on.clientWidth,e=on.clientHeight,s=Math.min(devicePixelRatio,n.maxDpr)*El;za.setPixelRatio(s),za.setSize(t,e,!1),Ss.aspect=t/Math.max(1,e),!sa&&t>900?Ss.setViewOffset(t,e,-t*.2,0,t,e):Ss.clearViewOffset(),Ss.updateProjectionMatrix(),cp.resize(t,e,s),Ln&&(Ln.material.uniforms.uScale.value=s)}new ResizeObserver(()=>He&&Al()).observe(on);async function Nn(n){if(bl)return;bl=!0,op=await Du(n);let t=jn[n];He=n,El=t.scale,Ln&&(Ha.remove(Ln),Ln.geometry.dispose(),Ln.material.dispose()),Ln=Nu(t.stars),Ha.add(Ln),Zu(Ms,!0),cp.build(t),Al(),Cl(),bl=!1}function Cl(){for(let n of["tier-bar-start","tier-bar-run"]){let t=Rt(n);if(t.setAttribute("aria-label",q("top.graphics")),!t.childElementCount)for(let e of["auto","ultra","high","medium","low"]){let s=document.createElement("button");s.type="button",s.className="chip",s.dataset.tier=e,s.textContent=e==="auto"?q("start.auto"):q("tiers."+e),s.addEventListener("click",()=>yy(e)),t.append(s)}t.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",String(Ga?e.dataset.tier==="auto":e.dataset.tier===He)))}Rt("run-status").textContent=ju}var ju="";function Yi(n){ju=n,Rt("start-status").textContent=n,Rt("run-status").textContent=n}function yy(n){if(n==="auto"){Ga=!0,Wu({...Ml,tier:"auto"}),Nn("medium").then(()=>Qu(!1));return}Ga=!1,Wu({...Ml,tier:n}),Nn(n),Yi(q("start.status_chosen",{tier:q("tiers."+n)}))}var Xi=[],Tl=!1;async function np(n){for(;document.hidden;)await new Promise(s=>document.addEventListener("visibilitychange",s,{once:!0}));Xi.length=0,Tl=!0;let t=performance.now();for(;Xi.length<n&&!(performance.now()-t>Hs.timeout);)await vl(50);if(Tl=!1,Xi.length<Hs.minFrames)return null;let e=[...Xi].sort((s,a)=>s-a);return e[Math.floor(e.length*.5)]*.5+e.reduce((s,a)=>s+a,0)/e.length*.5}function qu(n){for(let t of Rt("start-worlds").querySelectorAll("button"))t.disabled=n;n&&Yi(q("start.checking"))}async function Qu(n){n&&qu(!0),Yi(q("start.status_measuring",{tier:q("tiers."+He)})),await vl(600);let t=await np(Hs.frames);if(t!==null&&t<Hs.fast)for(;Ds.indexOf(He)<Ds.length-1;){let e=He;await Nn(Ds[Ds.indexOf(He)+1]),await vl(800);let s=await np(Hs.frames);if(s===null||s>Hs.keepHigh){await Nn(e);break}if(t=s,s>=Hs.fast)break}else if(t!==null&&t>Hs.slow&&Ds.indexOf(He)>0){await Nn(Ds[Ds.indexOf(He)-1]),await vl(800);let e=await np(Hs.frames);e!==null&&(t=e)}Yi(t===null?q("start.status_unmeasured",{tier:q("tiers."+He)}):q("start.status_result",{tier:q("tiers."+He),fps:Math.round(1e3/t)})),Cl(),qu(!1)}function td(){let n=Rt("world-pick");n.innerHTML="";for(let e of["enceladus","europa"]){let s=document.createElement("button");s.type="button",s.className="chip",s.textContent=q(`worlds.${e}.name`),s.setAttribute("aria-current",String(e===Ms)),s.addEventListener("click",()=>{e!==Ms&&dp(e)}),n.append(s)}let t=Rt("start-worlds");if(!t.childElementCount)for(let e of["enceladus","europa"]){let s=document.createElement("button");s.type="button",s.className="btn primary",s.innerHTML=`<span class="w">${Ot(q(`worlds.${e}.name`))}</span><span class="h">${Ot(q(`worlds.${e}.pick`))}</span>`,s.addEventListener("click",()=>mp(e)),t.append(s)}}function xl(n,t,e){let s=document.createElement("button");return s.type="button",s.className="chip",s.textContent=n,s.setAttribute("aria-pressed",String(ae[t])),s.addEventListener("click",()=>{ae[t]=!ae[t],s.setAttribute("aria-pressed",String(ae[t])),e&&e(ae[t]),up()}),s}function _y(){let n=Rt("view-controls");n.innerHTML="",n.append(xl(q("view.cutaway"),"cut",s=>ue.setCut(s))),n.append(xl(q("view.labels"),"labels")),Ms==="enceladus"?n.append(xl(q("view.plume"),"plume",s=>ue.setPlume(s))):(n.append(xl(q("view.field"),"field",s=>ue.setField(s))),n.append(ed("view")));let t=document.createElement("button");t.type="button",t.className="chip";let e=()=>{t.textContent=ae.paused?q("view.resume"):q("view.pause")};e(),t.addEventListener("click",()=>{ae.paused=!ae.paused,e()}),n.append(t)}var $i=[];function ed(n){let t=document.createElement("div");t.className="grp",t.setAttribute("role","radiogroup");let e=document.createElement("span");e.className="grp-label",e.textContent=q("view.inside"),e.id=`inside-lbl-${n}`,t.setAttribute("aria-labelledby",e.id),t.append(e);for(let[s,a]of[[!0,"view.inside_ocean"],[!1,"view.inside_ice"]]){let i=document.createElement("button");i.type="button",i.className="chip",i.setAttribute("role","radio"),i.textContent=q(a),i.dataset.ocean=String(s),i.addEventListener("click",()=>vy(s)),t.append(i)}return $i.push(t),sd(),t}function sd(){for(let n of $i)n.querySelectorAll("[role=radio]").forEach(t=>t.setAttribute("aria-checked",String(t.dataset.ocean===String(ae.ocean))))}function vy(n){ae.ocean=n,ue.setInside(n),ze.clear(),Ku(),sd(),hp(),up()}function by(){let n=Rt("tabs");n.innerHTML="";let t=[["data",q("panel.tabs.data")],["samples",Ms==="enceladus"?q("panel.tabs.samples"):q("panel.tabs.try")],["describe",q("panel.tabs.describe")]],e=t.map(([a,i],r)=>{let o=document.createElement("button");return o.type="button",o.setAttribute("role","tab"),o.id=`tab-btn-${a}`,o.textContent=i,o.setAttribute("aria-controls",`tab-${a}`),Rt(`tab-${a}`).setAttribute("aria-labelledby",o.id),o.addEventListener("click",()=>s(r)),o.addEventListener("keydown",l=>{if(l.key==="ArrowRight"||l.key==="ArrowLeft"){let c=(r+(l.key==="ArrowRight"?1:t.length-1))%t.length;s(c),e[c].focus()}}),n.append(o),o});function s(a){e.forEach((i,r)=>{i.setAttribute("aria-selected",String(a===r)),i.tabIndex=a===r?0:-1,Rt(`tab-${t[r][0]}`).hidden=a!==r})}s(0)}function bs(n,t,e){let s=Gt(t),a=document.createElement("div");a.className="card",a.innerHTML=`<h3>${Ot(n)}</h3>`+(e?`<p class="txt">${Ot(e)}</p>`:`<p class="val">${Ot(gs(s))}</p>`);let i=document.createElement("button");return i.type="button",i.className="src",i.textContent=q("panel.show_source"),i.addEventListener("click",()=>wy(n,t,s)),a.append(i),a}function wy(n,t,e){Rt("dlg-source-title").textContent=n,Rt("source-body").innerHTML=Vu(t,e),Rt("source-body").scrollTop=0,Rt("dlg-source").showModal()}function Sy(){let n=Rt("tab-data");n.innerHTML="";let t=document.createElement("p");if(t.className="intro",Ms==="enceladus"){t.textContent=q("enceladus.intro"),n.append(t);let e=Gt("enceladus.e_ring_salt_poor_share"),s=Gt("enceladus.e_ring_salt_rich_share");n.append(bs(q("enceladus.cards.salt"),"enceladus.salt_rich_grain_salt"),bs(q("enceladus.cards.salts"),"enceladus.salts_found"),bs(q("enceladus.cards.ering"),"enceladus.e_ring_salt_rich_share",q("enceladus.ering_text",{salt_poor:gs(e),salt_rich:gs(s)})),bs(q("enceladus.cards.vents"),"enceladus.near_vent_salt_rich_mass_share",q("enceladus.vents_text",{share:gs(Gt("enceladus.near_vent_salt_rich_mass_share"))})),bs(q("enceladus.cards.phosphate"),"enceladus.phosphate",q("enceladus.phosphate_text",Gt("enceladus.phosphate"))),bs(q("enceladus.cards.why"),"enceladus.phosphate_reason",Gt("enceladus.phosphate_reason").value),bs(q("enceladus.cards.seawater"),"earth.seawater_salinity",q("enceladus.seawater_text",{salinity:gs(Gt("earth.seawater_salinity")),na:gs(Gt("earth.seawater_na")),cl:gs(Gt("earth.seawater_cl"))})))}else{t.textContent=q("europa.intro"),n.append(t);let e=Gt("europa.flyby_altitude");n.append(bs(q("europa.cards.flip"),"europa.field_reversal"),bs(q("europa.cards.flyby"),"europa.flyby_altitude",q("europa.flyby_text",e)),bs(q("europa.cards.result"),"europa.conducting_layer",Gt("europa.conducting_layer").value),bs(q("europa.cards.salt"),"europa.nacl_band",q("europa.salt_text",Gt("europa.nacl_band"))),bs(q("enceladus.cards.seawater"),"earth.seawater_salinity",q("enceladus.seawater_text",{salinity:gs(Gt("earth.seawater_salinity")),na:gs(Gt("earth.seawater_na")),cl:gs(Gt("earth.seawater_cl"))})))}}function My(n){let t=Gt(n==="vents"?"simulation.near_vent_salt_rich_chance":"simulation.e_ring_salt_rich_chance").value/100,e=Math.random()<t,s=null;if(e){let a=Gt("enceladus.salt_rich_grain_salt"),i=Gt("simulation.reading_step").value;s=Math.round((a.low+Math.random()*(a.high-a.low))/i)*i,s=Math.min(a.high,Math.max(a.low,Number(s.toFixed(3))))}rn.push({where:n,rich:e,reading:s}),pp()}function pp(){let n=Rt("tab-samples");n.innerHTML="";let t=Gt("enceladus.salt_rich_grain_salt"),e=Gt("simulation.reading_step");n.insertAdjacentHTML("beforeend",`<h3 class="section-head">${Ot(q("enceladus.sample_head"))}</h3><p>${Ot(q("enceladus.sample_help"))}</p>`);let s=document.createElement("div");s.className="btn-row";for(let[r,o]of[["vents","enceladus.sample_vents"],["ering","enceladus.sample_ering"]]){let l=document.createElement("button");l.type="button",l.className="btn",l.textContent=q(o),l.addEventListener("click",()=>My(r)),s.append(l)}n.append(s);let a=rn.filter(r=>r.rich),i=document.createElement("p");if(i.setAttribute("role","status"),rn.length){let r=a.length?(a.reduce((o,l)=>o+l.reading,0)/a.length).toFixed(2):null;i.textContent=r?q("enceladus.summary",{n:rn.length,rich:a.length,poor:rn.length-a.length,mean:r,unit:t.unit}):q("enceladus.summary_none",{n:rn.length})}if(n.append(i),!rn.length)n.insertAdjacentHTML("beforeend",`<p class="muted">${Ot(q("enceladus.none_yet"))}</p>`);else{let r=rn.map((l,c)=>`<tr><td class="num">${c+1}</td><td>${Ot(q(l.where==="vents"?"enceladus.where_vents":"enceladus.where_ering"))}</td>
      <td><span class="kind-mark ${l.rich?"rich":"poor"}" aria-hidden="true"></span>${Ot(q(l.rich?"enceladus.kind_rich":"enceladus.kind_poor"))}</td>
      <td class="num">${l.rich?Ot(l.reading.toFixed(1)+" "+t.unit):Ot(q("enceladus.trace"))}</td></tr>`).join("");n.insertAdjacentHTML("beforeend",`<table class="samples"><thead><tr><th scope="col">${Ot(q("enceladus.table.n"))}</th><th scope="col">${Ot(q("enceladus.table.where"))}</th><th scope="col">${Ot(q("enceladus.table.kind"))}</th><th scope="col">${Ot(q("enceladus.table.salt"))}</th></tr></thead><tbody>${r}</tbody></table>`);let o=document.createElement("button");o.type="button",o.className="btn",o.textContent=q("enceladus.clear"),o.addEventListener("click",()=>{rn.length=0,pp()}),n.append(o)}n.insertAdjacentHTML("beforeend",`<p class="note">${Ot(q("enceladus.practice_note",{low:t.low,high:t.high,unit:t.unit,step:e.value,step_unit:e.unit}))}</p>`)}var Ba=null,qi=null;function hp(){if(Ms!=="europa")return;let n=Rt("tab-samples");n.innerHTML="",$i.splice(0).forEach(a=>a.isConnected&&$i.push(a)),n.insertAdjacentHTML("beforeend",`<h3 class="section-head">${Ot(q("europa.test_head"))}</h3><p>${Ot(q("europa.test_help"))}</p>`),n.append(ed("panel"));let t=document.createElement("p");t.className="response"+(ae.ocean?" match":""),t.setAttribute("role","status"),t.textContent=ae.ocean?q("europa.response_ocean"):q("europa.response_ice"),n.append(t),qi=document.createElement("p"),qi.className="small muted",n.append(qi),n.insertAdjacentHTML("beforeend",`<h3 class="section-head">${Ot(q("europa.conduct_head"))}</h3>`);let e=document.createElement("div");e.className="conduct";let s=document.createElement("p");s.setAttribute("role","status");for(let a of["pure","ice","salt"]){let i=document.createElement("button");i.type="button",i.setAttribute("aria-pressed",String(Ba===a)),i.innerHTML=`<span class="bulb${Ba===a&&a==="salt"?" on":""}" aria-hidden="true"></span><span>${Ot(q(`europa.conduct.${a}.name`))}</span>`,i.addEventListener("click",()=>{Ba=a,hp()}),e.append(i)}Ba&&(s.textContent=q(`europa.conduct.${Ba}.result`)),n.append(e,s)}function Ey(){if(!qi||Ms!=="europa"||!ue.hours)return;let n=Gt("europa.field_reversal");qi.textContent=q("europa.clock",{h:ue.hours().toFixed(1),p:n.value,unit:n.unit})}function up(){let n=Ms==="enceladus"?"enceladus.describe.":"europa.describe.",t=[q(n+"base")];Ms==="enceladus"?t.push(q(n+(ae.plume?"plume_on":"plume_off"))):t.push(q(n+(ae.field?"field_on":"field_off")),q(n+(ae.ocean?"inside_ocean":"inside_ice"))),t.push(q(n+(ae.cut?"cut_on":"cut_off")),q("view.not_to_scale_note")),Rt("describe").textContent=t.join(" ")}function Ty(){let n=Iu(),t=n?q("about.made_by_review"):q("about.made_by",{author:ss.author,affiliation:ss.affiliation});Rt("dlg-about-title").textContent=q("about.title"),Rt("about-body").innerHTML=[q("about.what"),q("about.scale"),q("about.values"),q("about.maps"),t,q("about.ai"),q("about.licence")].map(e=>`<p>${Ot(e)}</p>`).join("")+(n?"":`<p class="small"><a href="${Ot(ss.repository)}" target="_blank" rel="noopener">${Ot(ss.repository)}</a> \xB7 <a href="${Ot(ss.orcid)}" target="_blank" rel="noopener">ORCID</a> \xB7 v${Ot(ss.version)}</p>`)}Rt("btn-about").addEventListener("click",()=>{Ty(),Rt("dlg-about").showModal()});Rt("btn-graphics").addEventListener("click",()=>{Cl(),Rt("dlg-graphics").showModal()});function dp(n){Ba=null,Zu(n,!1),Rt("world-name").textContent=q(`worlds.${n}.name`),Rt("world-host").textContent=q(`worlds.${n}.host`),$i.length=0,td(),_y(),by(),Sy(),n==="enceladus"?pp():hp(),up()}function mp(n){sa=!0,document.body.classList.remove("starting"),Rt("start").hidden=!0,Al(),dp(n),Rt("world-name").tabIndex=-1,Rt("world-name").focus()}var lp=new qn;lp.connect(document);var yl=0,ap=0,wl=0,_l=0,ip=0;function Ay(n){lp.update(n);let t=Math.min(lp.getDelta(),.1);Tl&&!document.hidden&&Xi.push(t*1e3),ws.update();let e=!ae.paused||!sa;if(ue){if(ue.update(t,e,za.getPixelRatio()),sa||Ss.position.applyAxisAngle(new P(0,1,0),$u?0:t*.02),ze.update(ae.labels&&sa,on.clientWidth,on.clientHeight),cp.render(),yl+=t,ap++,yl>.5&&(wl=ap/yl,yl=0,ap=0),Ga&&sa&&!Tl&&!bl&&(wl>0&&wl<Gi.fps?_l+=t:_l=0,_l>Gi.seconds)){_l=0;let s=jn[He];El-Gi.step>=s.minScale-1e-6?(El-=Gi.step,Al()):Ds.indexOf(He)>0&&Nn(Ds[Ds.indexOf(He)-1])}ip-=t,ip<0&&(ip=.25,Ey())}}var nd=jn[Sl.get("tier")]?Sl.get("tier"):null,ad=jn[Ml.tier]?Ml.tier:null,Cy=nd||ad||"medium";Ga=!nd&&!ad;var Yu=["enceladus","europa"].includes(Sl.get("world"))?Sl.get("world"):null;td();za.setAnimationLoop(Ay);for(let n of Rt("start-worlds").querySelectorAll("button"))n.disabled=!0;Nn(Cy).then(()=>{for(let n of Rt("start-worlds").querySelectorAll("button"))n.disabled=!1;Cl(),Yu?mp(Yu):Ga?Qu(!0):Yi(q("start.status_chosen",{tier:q("tiers."+He)})),window.__ssc.ready=!0});window.__ssc={setTier:Nn,enterWorld:n=>sa?dp(n):mp(n),view:ae,ready:!1,get tier(){return He},get fps(){return wl},get realMaps(){return!!(ue&&ue.realMap)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
