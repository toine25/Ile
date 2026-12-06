(()=>{var B0=0,ld=1,k0=2;var ja=1,H0=2,Do=3,ys=0,Wn=1,fn=2,qs=0,zo=1,ns=2,cd=3,ud=4,No=5;var Ys=100,V0=101,G0=102,W0=103,X0=104,kc=200,Hc=201,Vc=202,q0=203,hd=204,Za=205,Y0=206,$0=207,j0=208,Z0=209,K0=210,J0=211,Q0=212,ep=213,tp=214,oc=0,ac=1,lc=2,bo=3,cc=4,uc=5,hc=6,dc=7,dd=0,np=1,ip=2,Ms=0,fd=1,pd=2,md=3,gd=4,xd=5,vd=6,yd=7,Zh="attached",sp="detached",Md=300,kr=301,Fo=302,Gc=303,Wc=304,So=1e3,fi=1001,fc=1002,bn=1003,rp=1004;var Ka=1005;var qt=1006,Xc=1007;var is=1008;var Xn=1009,_d=1010,bd=1011,Uo=1012,qc=1013,ss=1014,Ri=1015,pn=1016,Yc=1017,$c=1018,Hr=1020,Sd=35902,wd=35899,Ed=1021,Td=1022,qn=1023,Hs=1026,$s=1027,vr=1028,jc=1029,yr=1030,Zc=1031;var Kc=1033,Ja=33776,Qa=33777,el=33778,tl=33779,Jc=35840,Qc=35841,eu=35842,tu=35843,nu=36196,iu=37492,su=37496,ru=37488,ou=37489,nl=37490,au=37491,lu=37808,cu=37809,uu=37810,hu=37811,du=37812,fu=37813,pu=37814,mu=37815,gu=37816,xu=37817,vu=37818,yu=37819,Mu=37820,_u=37821,bu=36492,Su=36494,wu=36495,Eu=36283,Tu=36284,il=36285,Au=36286;var ya=2300,pc=2301,sc=2302,Kh=2303,Jh=2400,Qh=2401,ed=2402;var op=3200;var Ad=0,ap=1,js="",wi="srgb",Fr="srgb-linear",Ma="linear",Wt="srgb";var rc=7680;var lp=519,cp=512,up=513,hp=514,sl=515,dp=516,fp=517,Rd=518,Cd=519,pp=35044,rs=35048;var Id="300 es",Ui=2e3,_a=2001;function B1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function k1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mp(){let n=ba("canvas");return n.style.display="block",n}var i0={},wo=null;function Pd(...n){let e="THREE."+n.shift();wo?wo("log",e,...n):console.log(e,...n)}function gp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function at(...n){n=gp(n);let e="THREE."+n.shift();if(wo)wo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=gp(n);let e="THREE."+n.shift();if(wo)wo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ga(...n){let e=n.join(" ");e in i0||(i0[e]=!0,at(...n))}function xp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vp={[oc]:oc,[lc]:hc,[cc]:cc,[bo]:uc,[ac]:ac,[hc]:lc,[dc]:dc,[uc]:bo},gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wh=Math.PI/180,mc=180/Math.PI;function Vr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function H1(n,e){return(n%e+e)%e}function Eh(n,e,t){return(1-t)*n+t*e}function yp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ld(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V1(n,e){if(e.constructor===Float32Array)return n;let t=Ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function G1(n,e){if(e.constructor===Float32Array)return n;let t=Ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Od=class Od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Od.prototype.isVector2=!0;var be=Od,Rt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+v*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bd=class Bd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(s0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(s0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bd.prototype.isVector3=!0;var V=Bd,Th=new V,s0=new Rt,kd=class kd{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],v=s[0],m=s[3],g=s[6],x=s[1],M=s[4],y=s[7],S=s[2],b=s[5],_=s[8];return r[0]=o*v+a*x+l*S,r[3]=o*m+a*M+l*b,r[6]=o*g+a*y+l*_,r[1]=c*v+u*x+h*S,r[4]=c*m+u*M+h*b,r[7]=c*g+u*y+h*_,r[2]=d*v+f*x+p*S,r[5]=d*m+f*M+p*b,r[8]=d*g+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kd.prototype.isMatrix3=!0;var mt=kd,Ah=new mt,r0=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W1(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=Mo(s.r),s.g=Mo(s.g),s.b=Mo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:e,whitePoint:i,transfer:Ma,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:e,whitePoint:i,transfer:Wt,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),n}var At=W1();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ro,gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=ba("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ks(t[i]/255)*255):t[i]=ks(t[i]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X1=0,Eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rh(s[o].image)):r.push(Rh(s[o]))}else r=Rh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var q1=0,Ch=new V,pi=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,s=fi,r=qt,o=is,a=qn,l=Xn,c=n.DEFAULT_ANISOTROPY,u=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Vr(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Md;pi.DEFAULT_ANISOTROPY=1;var Hd=class Hd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,S=(g+1)/2,b=(u+d)/4,_=(h+v)/4,A=(p+m)/4;return M>y&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=_/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=A/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hd.prototype.isVector4=!0;var Ct=Hd,xc=class extends gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,v,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/oo.setFromMatrixColumn(e,0).length(),r=1/oo.setFromMatrixColumn(e,1).length(),o=1/oo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y1,e,$1)}lookAt(e,t,i){let s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),ar.crossVectors(i,bi),ar.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),ar.crossVectors(i,bi)),ar.normalize(),Ll.crossVectors(bi,ar),s[0]=ar.x,s[4]=Ll.x,s[8]=bi.x,s[1]=ar.y,s[5]=Ll.y,s[9]=bi.y,s[2]=ar.z,s[6]=Ll.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],M=i[7],y=i[11],S=i[15],b=s[0],_=s[4],A=s[8],L=s[12],E=s[1],I=s[5],R=s[9],k=s[13],O=s[2],H=s[6],D=s[10],U=s[14],w=s[3],T=s[7],C=s[11],F=s[15];return r[0]=o*b+a*E+l*O+c*w,r[4]=o*_+a*I+l*H+c*T,r[8]=o*A+a*R+l*D+c*C,r[12]=o*L+a*k+l*U+c*F,r[1]=u*b+h*E+d*O+f*w,r[5]=u*_+h*I+d*H+f*T,r[9]=u*A+h*R+d*D+f*C,r[13]=u*L+h*k+d*U+f*F,r[2]=p*b+v*E+m*O+g*w,r[6]=p*_+v*I+m*H+g*T,r[10]=p*A+v*R+m*D+g*C,r[14]=p*L+v*k+m*U+g*F,r[3]=x*b+M*E+y*O+S*w,r[7]=x*_+M*I+y*H+S*T,r[11]=x*A+M*R+y*D+S*C,r[15]=x*L+M*k+y*U+S*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*f-c*d,M=a*f-c*h,y=a*d-l*h,S=o*f-c*u,b=o*d-l*u,_=o*h-a*u;return t*(v*x-m*M+g*y)-i*(p*x-m*S+g*b)+s*(p*M-v*S+g*_)-r*(p*y-v*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*a-i*o,M=t*l-s*o,y=t*c-r*o,S=i*l-s*a,b=i*c-r*a,_=s*c-r*l,A=u*v-h*p,L=u*m-d*p,E=u*g-f*p,I=h*m-d*v,R=h*g-f*v,k=d*g-f*m,O=x*k-M*R+y*I+S*E-b*L+_*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(a*k-l*R+c*I)*H,e[1]=(s*R-i*k-r*I)*H,e[2]=(v*_-m*b+g*S)*H,e[3]=(d*b-h*_-f*S)*H,e[4]=(l*E-o*k-c*L)*H,e[5]=(t*k-s*E+r*L)*H,e[6]=(m*y-p*_-g*M)*H,e[7]=(u*_-d*y+f*M)*H,e[8]=(o*R-a*E+c*A)*H,e[9]=(i*E-t*R-r*A)*H,e[10]=(p*b-v*y+g*x)*H,e[11]=(h*y-u*b-f*x)*H,e[12]=(a*L-o*I-l*A)*H,e[13]=(t*I-i*L+s*A)*H,e[14]=(v*M-p*S-m*x)*H,e[15]=(u*S-h*M+d*x)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,v=o*u,m=o*h,g=a*h,x=l*c,M=l*u,y=l*h,S=i.x,b=i.y,_=i.z;return s[0]=(1-(v+g))*S,s[1]=(f+y)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+M)*_,s[9]=(m-x)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=oo.set(s[0],s[1],s[2]).length(),a=oo.set(s[4],s[5],s[6]).length(),l=oo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let c=1/o,u=1/a,h=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=u,ji.elements[5]*=u,ji.elements[6]*=u,ji.elements[8]*=h,ji.elements[9]*=h,ji.elements[10]*=h,t.setFromRotationMatrix(ji),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ui,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Ui)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_a)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ui,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Ui)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===_a)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Bc.prototype.isMatrix4=!0;var ke=Bc,oo=new V,ji=new ke,Y1=new V(0,0,0),$1=new V(1,1,1),ar=new V,Ll=new V,bi=new V,a0=new ke,l0=new Rt,mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j1=0,c0=new V,ao=new Rt,zs=new ke,Dl=new V,la=new V,Z1=new V,K1=new Rt,u0=new V(1,0,0),h0=new V(0,1,0),d0=new V(0,0,1),f0={type:"added"},J1={type:"removed"},lo={type:"childadded",child:null},Ih={type:"childremoved",child:null},ei=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new mi,i=new Rt,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new mt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis(u0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dl.copy(e):Dl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(la,Dl,this.up):zs.lookAt(Dl,la,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(zs),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(f0),lo.child=e,this.dispatchEvent(lo),lo.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J1),Ih.child=e,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(f0),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,Z1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,K1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new V(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q1={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},zl={h:0,s:0,l:0};function Ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=H1(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ph(o,r,e+1/3),this.g=Ph(o,r,e),this.b=Ph(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=wi){function i(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wi){let i=Mp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wi){return At.workingToColorSpace(Qn.copy(this),e),Math.round(Et(Qn.r*255,0,255))*65536+Math.round(Et(Qn.g*255,0,255))*256+Math.round(Et(Qn.b*255,0,255))}getHexString(e=wi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=wi){At.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,s=Qn.b;return e!==wi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(zl);let i=Eh(lr.h,zl.h,t),s=Eh(lr.s,zl.s,t),r=Eh(lr.l,zl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new ut;ut.NAMES=Mp;var Ea=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new V,Ns=new V,Lh=new V,Fs=new V,co=new V,uo=new V,p0=new V,Dh=new V,zh=new V,Nh=new V,Fh=new Ct,Uh=new Ct,Oh=new Ct,dr=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zi.subVectors(s,t),Ns.subVectors(i,t),Lh.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(Ns),l=Zi.dot(Lh),c=Ns.dot(Ns),u=Ns.dot(Lh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(o,Fs.y),l.addScaledVector(a,Fs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Fh.setScalar(0),Uh.setScalar(0),Oh.setScalar(0),Fh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),Ns.subVectors(e,t),Zi.cross(Ns).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),Zi.cross(Ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;co.subVectors(s,i),uo.subVectors(r,i),Dh.subVectors(e,i);let l=co.dot(Dh),c=uo.dot(Dh);if(l<=0&&c<=0)return t.copy(i);zh.subVectors(e,s);let u=co.dot(zh),h=uo.dot(zh);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(co,o);Nh.subVectors(e,r);let f=co.dot(Nh),p=uo.dot(Nh);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(uo,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return p0.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(p0,a);let g=1/(m+v+d);return o=v*g,a=d*g,t.copy(i).addScaledVector(co,o).addScaledVector(uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Fl.subVectors(this.max,ca),ho.subVectors(e.a,ca),fo.subVectors(e.b,ca),po.subVectors(e.c,ca),cr.subVectors(fo,ho),ur.subVectors(po,fo),Lr.subVectors(ho,po);let t=[0,-cr.z,cr.y,0,-ur.z,ur.y,0,-Lr.z,Lr.y,cr.z,0,-cr.x,ur.z,0,-ur.x,Lr.z,0,-Lr.x,-cr.y,cr.x,0,-ur.y,ur.x,0,-Lr.y,Lr.x,0];return!Bh(t,ho,fo,po,Fl)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,ho,fo,po,Fl))?!1:(Ul.crossVectors(cr,ur),t=[Ul.x,Ul.y,Ul.z],Bh(t,ho,fo,po,Fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Us=[new V,new V,new V,new V,new V,new V,new V,new V],Ki=new V,Nl=new Qi,ho=new V,fo=new V,po=new V,cr=new V,ur=new V,Lr=new V,ca=new V,Fl=new V,Ul=new V,Dr=new V;function Bh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Dr.fromArray(n,r);let a=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),u=i.dot(Dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bs=ev();function ev(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function tv(n){Math.abs(n)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),n=Et(n,-65504,65504),Bs.floatView[0]=n;let e=Bs.uint32View[0],t=e>>23&511;return Bs.baseTable[t]+((e&8388607)>>Bs.shiftTable[t])}function nv(n){let e=n>>10;return Bs.uint32View[0]=Bs.mantissaTable[Bs.offsetTable[e]+(n&1023)]+Bs.exponentTable[e],Bs.floatView[0]}var Ta=class{static toHalfFloat(e){return tv(e)}static fromHalfFloat(e){return nv(e)}},_n=new V,Ol=new be,iv=0,Xt=class extends gs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pp,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=e!==void 0?Ld(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):V1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):G1(e,this.array)}};var Ur=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Aa=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},sv=new Qi,ua=new V,kh=new V,Ei=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(kh)),this.expandByPoint(ua.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rv=0,Fi=new ke,Hh=new ei,mo=new V,Si=new Qi,ha=new Qi,Fn=new V,Tt=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B1(e)?Aa:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(Si.min,ha.min),Si.expandByPoint(Fn),Fn.addVectors(Si.max,ha.max),Si.expandByPoint(Fn)):(Si.expandByPoint(ha.min),Si.expandByPoint(ha.max))}Si.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fn.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(e,c),Fn.add(mo)),s=Math.max(s,i.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new V,l[L]=new V;let u=new V,h=new V,d=new V,f=new be,p=new be,v=new be,m=new V,g=new V;function x(L,E,I){c[L]=c[E]=c[I]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),h.sub(u),d.sub(u),p.sub(f),v.sub(f);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),a[L].add(m),a[E].add(m),a[I].add(m),l[L].add(g),l[E].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,E=M.length;L<E;++L){let I=M[L],R=I.start,k=I.count;for(let O=R,H=R+k;O<H;O+=3)x(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new V,S=new V,b=new V,_=new V;function A(L){b.fromBufferAttribute(s,L),_.copy(b);let E=a[L];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),S.crossVectors(_,E);let R=S.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,R)}for(let L=0,E=i.count;L<E;++L)c[L]&&A(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Xt(d,u,h)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vh=new V,ov=new V,av=new mt,Ji=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Vh.subVectors(i,t).cross(ov.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||av.getNormalMatrix(e),s=this.coplanarPoint(Vh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lv=0,xs=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=zo,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hd,this.blendDst=Za,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Os=new V,Gh=new V,Bl=new V,kl=new V,Ao=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Os.copy(this.origin).addScaledVector(this.direction,t),Os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gh.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),kl.copy(this.origin).sub(Gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=kl.dot(this.direction),l=-kl.dot(Bl),c=kl.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gh).addScaledVector(Bl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Os.subVectors(e.center,this.origin);let i=Os.dot(this.direction),s=Os.dot(Os)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Os)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=i.x-o.x,x=i.y-o.y,M=i.z-o.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(u),_,A,L,E,I,R,k,O,H,D,U,w;if(y>=S&&y>=b?(L=l,R=h,H=p,w=g,l>=0?(_=c,A=u,E=d,I=f,k=v,O=m,D=x,U=M):(_=u,A=c,E=f,I=d,k=m,O=v,D=M,U=x)):S>=b?(L=c,R=d,H=v,w=x,c>=0?(_=u,A=l,E=f,I=h,k=m,O=p,D=M,U=g):(_=l,A=u,E=h,I=f,k=p,O=m,D=g,U=M)):(L=u,R=f,H=m,w=M,u>=0?(_=l,A=c,E=h,I=d,k=p,O=v,D=g,U=x):(_=c,A=l,E=d,I=h,k=v,O=p,D=x,U=g)),L===0)return null;let T=_/L,C=A/L,F=1/L,P=E-T*R,N=I-C*R,$=k-T*H,q=O-C*H,Z=D-T*w,J=U-C*w,ie=Z*q-J*$,xe=P*J-N*Z,ze=$*N-q*P;if(s){if(ie<0||xe<0||ze<0)return null}else if((ie<0||xe<0||ze<0)&&(ie>0||xe>0||ze>0))return null;let Ce=ie+xe+ze;if(Ce===0)return null;let Ge=F*(ie*R+xe*H+ze*w);return(Ce>0?Ge<0:Ge>0)?null:this.at(Ge/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fr=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},m0=new ke,zr=new Ao,Hl=new Ei,g0=new V,Vl=new V,Gl=new V,Wl=new V,Wh=new V,Xl=new V,x0=new V,ql=new V,gt=class extends ei{constructor(e=new Tt,t=new fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Wh.fromBufferAttribute(h,e),o?Xl.addScaledVector(Wh,u):Xl.addScaledVector(Wh.sub(t),u))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),zr.copy(e.ray).recast(e.near),!(Hl.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Hl,g0)===null||zr.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(r).invert(),zr.copy(e.ray).applyMatrix4(m0),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=M;y<S;y+=3){let b=a.getX(y),_=a.getX(y+1),A=a.getX(y+2);s=Yl(this,g,e,i,c,u,h,b,_,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Yl(this,o,e,i,c,u,h,x,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=M;y<S;y+=3){let b=y,_=y+1,A=y+2;s=Yl(this,g,e,i,c,u,h,b,_,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=m,M=m+1,y=m+2;s=Yl(this,o,e,i,c,u,h,x,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cv(n,e,t,i,s,r,o,a){let l;if(e.side===Wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ys,a),l===null)return null;ql.copy(a),ql.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ql);return c<t.near||c>t.far?null:{distance:c,point:ql.clone(),object:n}}function Yl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Vl),n.getVertexPosition(l,Gl),n.getVertexPosition(c,Wl);let u=cv(n,e,t,i,Vl,Gl,Wl,x0);if(u){let h=new V;dr.getBarycoord(x0,Vl,Gl,Wl,h),s&&(u.uv=dr.getInterpolatedAttribute(s,a,l,c,h,new be)),r&&(u.uv1=dr.getInterpolatedAttribute(r,a,l,c,h,new be)),o&&(u.normal=dr.getInterpolatedAttribute(o,a,l,c,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};dr.getNormal(Vl,Gl,Wl,d.normal),u.face=d,u.barycoord=h}return u}var da=new Ct,v0=new Ct,y0=new Ct,uv=new Ct,M0=new ke,$l=new V,Xh=new Ei,_0=new ke,qh=new Ao,Ra=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$l),this.boundingBox.expandByPoint($l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$l),this.boundingSphere.expandByPoint($l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),e.ray.intersectsSphere(Xh)!==!1&&(_0.copy(s).invert(),qh.copy(e.ray).applyMatrix4(_0),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():at("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;v0.fromBufferAttribute(s.attributes.skinIndex,e),y0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(da.copy(t),t.set(0,0,0,0)):(da.set(t.x,t.y,t.z,1),t.set(0,0,0)),da.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=y0.getComponent(r);if(o!==0){let a=v0.getComponent(r);M0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(uv.copy(da).applyMatrix4(M0),o)}}return t.isVector4&&(t.w=da.w),t.applyMatrix4(this.bindMatrixInverse)}},Ro=class extends ei{constructor(){super(),this.isBone=!0,this.type="Bone"}},oi=class extends pi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=bn,u=bn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},b0=new ke,hv=new ke,Ca=class n{constructor(e=[],t=[]){this.uuid=Vr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){at("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:hv;b0.multiplyMatrices(a,t[r]),b0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new oi(t,e,e,qn,Ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(at("Skeleton: No bone found with UUID:",r),o=new Ro),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Yt=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},go=new ke,S0=new ke,jl=[],w0=new Qi,dv=new ke,fa=new gt,pa=new Ei,ai=class extends gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yt(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),w0.copy(e.boundingBox).applyMatrix4(go),this.boundingBox.union(w0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),pa.copy(e.boundingSphere).applyMatrix4(go),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,go),S0.multiplyMatrices(i,go),fa.matrixWorld=S0,fa.raycast(e,jl);for(let o=0,a=jl.length;o<a;o++){let l=jl[o];l.instanceId=r,l.object=this,t.push(l)}jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(s*this.count),s,this.count,vr,Ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nr=new Ei,fv=new be(.5,.5),Zl=new V,Vs=class{constructor(e=new Ji,t=new Ji,i=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,g-p,S-x).normalize(),s[1].setComponents(c+o,f+u,g+p,S+x).normalize(),s[2].setComponents(c+a,f+h,g+v,S+M).normalize(),s[3].setComponents(c-a,f-h,g-v,S-M).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,S-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,S-y).normalize(),t===Ui)s[5].setComponents(c+l,f+d,g+m,S+y).normalize();else if(t===_a)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=fv.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zl.x=s.normal.x>0?e.max.x:e.min.x,Zl.y=s.normal.y>0?e.max.y:e.min.y,Zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},E0=new ke,yc=class n{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];E0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vs),i[s].setFromProjectionMatrix(E0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Mc=class extends xs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T0=new ke,td=new Ao,Kl=new Ei,Jl=new V,Ia=class extends ei{constructor(e=new Tt,t=new Mc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,e.ray.intersectsSphere(Kl)===!1)return;T0.copy(s).invert(),td.copy(e.ray).applyMatrix4(T0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);Jl.fromBufferAttribute(h,m),A0(Jl,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Jl.fromBufferAttribute(h,p),A0(Jl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function A0(n,e,t,i,s,r,o){let a=td.distanceSqToPoint(n);if(a<t){let l=new V;td.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends pi{constructor(e=[],t=kr,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var es=class extends pi{constructor(e,t,i=ss,s,r,o,a=bn,l=bn,c,u=Hs,h=1){if(u!==Hs&&u!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},La=class extends es{constructor(e,t=ss,i=kr,s,r,o=bn,a=bn,l,c=Hs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xt=class n extends Tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function p(v,m,g,x,M,y,S,b,_,A,L){let E=y/_,I=S/A,R=y/2,k=S/2,O=b/2,H=_+1,D=A+1,U=0,w=0,T=new V;for(let C=0;C<D;C++){let F=C*I-k;for(let P=0;P<H;P++){let N=P*E-R;T[v]=N*x,T[m]=F*M,T[g]=O,c.push(T.x,T.y,T.z),T[v]=0,T[m]=0,T[g]=b>0?1:-1,u.push(T.x,T.y,T.z),h.push(P/_),h.push(1-C/A),U+=1}}for(let C=0;C<A;C++)for(let F=0;F<_;F++){let P=d+F+H*C,N=d+F+H*(C+1),$=d+(F+1)+H*(C+1),q=d+(F+1)+H*C;l.push(P,N,q),l.push(N,$,q),w+=6}a.addGroup(f,w,L),f+=w,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gs=class n extends Tt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class n extends Tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,v=[],m=i/2,g=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function x(){let y=new V,S=new V,b=0,_=(t-e)/i;for(let A=0;A<=r;A++){let L=[],E=A/r,I=E*(t-e)+e;for(let R=0;R<=s;R++){let k=R/s,O=k*l+a,H=Math.sin(O),D=Math.cos(O);S.x=I*H,S.y=-E*i+m,S.z=I*D,h.push(S.x,S.y,S.z),y.set(H,_,D).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-E),L.push(p++)}v.push(L)}for(let A=0;A<s;A++)for(let L=0;L<r;L++){let E=v[L][A],I=v[L+1][A],R=v[L+1][A+1],k=v[L][A+1];(e>0||L!==0)&&(u.push(E,I,k),b+=3),(t>0||L!==r-1)&&(u.push(I,R,k),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let S=p,b=new be,_=new V,A=0,L=y===!0?e:t,E=y===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let R=0;R<=s;R++){let O=R/s*l+a,H=Math.cos(O),D=Math.sin(O);_.x=L*D,_.y=m*E,_.z=L*H,h.push(_.x,_.y,_.z),d.push(0,E,0),b.x=H*.5+.5,b.y=D*.5*E+.5,f.push(b.x,b.y),p++}for(let R=0;R<s;R++){let k=S+R,O=I+R;y===!0?u.push(O,O+1,k):u.push(O+1,O,k),A+=3}c.addGroup(g,A,y===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},li=class n extends _t{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class n extends Tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new V,y=new V,S=new V;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],y),f(t[b+2],S),l(M,y,S,x)}function l(x,M,y,S){let b=S+1,_=[];for(let A=0;A<=b;A++){_[A]=[];let L=x.clone().lerp(y,A/b),E=M.clone().lerp(y,A/b),I=b-A;for(let R=0;R<=I;R++)R===0&&A===b?_[A][R]=L:_[A][R]=L.clone().lerp(E,R/I)}for(let A=0;A<b;A++)for(let L=0;L<2*(b-A)-1;L++){let E=Math.floor(L/2);L%2===0?(d(_[A][E+1]),d(_[A+1][E]),d(_[A][E])):(d(_[A][E+1]),d(_[A+1][E+1]),d(_[A+1][E]))}}function c(x){let M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let x=new V;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;o.push(y,1-S)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){let M=o[x+0],y=o[x+2],S=o[x+4],b=Math.max(M,y,S),_=Math.min(M,y,S);b>.9&&_<.1&&(M<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){let y=x*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let x=new V,M=new V,y=new V,S=new V,b=new be,_=new be,A=new be;for(let L=0,E=0;L<r.length;L+=9,E+=6){x.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),b.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),S.copy(x).add(M).add(y).divideScalar(3);let I=m(S);v(b,E+0,x,I),v(_,E+2,M,I),v(A,E+4,y,I)}}function v(x,M,y,S){S<0&&x.x===1&&(o[M]=x.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Co=class extends Ti{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends Co{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var R0=new V,C0=new V,Yh=new Dd,$h=new Dd,jh=new Dd,ts=class extends Ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(C0.subVectors(s[0],s[1]).add(s[0]),c=C0);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(R0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=R0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Yh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,m),$h.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,m),jh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),$h.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),jh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Yh.calc(l),$h.calc(l),jh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function I0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function pv(n,e){let t=1-n;return t*t*e}function mv(n,e){return 2*(1-n)*n*e}function gv(n,e){return n*n*e}function xa(n,e,t,i){return pv(n,e)+mv(n,t)+gv(n,i)}function xv(n,e){let t=1-n;return t*t*t*e}function vv(n,e){let t=1-n;return 3*t*t*n*e}function yv(n,e){return 3*(1-n)*n*n*e}function Mv(n,e){return n*n*n*e}function va(n,e,t,i,s){return xv(n,e)+vv(n,t)+yv(n,i)+Mv(n,s)}var Na=class extends Ti{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(va(e,s.x,r.x,o.x,a.x),va(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends Ti{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(va(e,s.x,r.x,o.x,a.x),va(e,s.y,r.y,o.y,a.y),va(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Ti{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends Ti{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Ti{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Ti{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y),xa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(I0(a,l.x,c.x,u.x,h.x),I0(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},nd=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:ts,CubicBezierCurve:Na,CubicBezierCurve3:bc,EllipseCurve:Co,LineCurve:Fa,LineCurve3:Sc,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Oa,SplineCurve:Ba}),wc=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new nd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ka=class extends wc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fa(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ua(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Na(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Co(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Io=class extends ka{constructor(e){super(e),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ka().fromJSON(s))}return this}};function _v(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_p(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Tv(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ha(r,o,t,a,l,c,0),o}function _p(n,e,t,i,s){let r;if(s===Uv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=P0(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=P0(o/i|0,n[o],n[o+1],r);return r&&Po(r,r.next)&&(Ga(r),r=r.next),r}function Or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Po(t,t.next)||ln(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ha(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Pv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Sv(n,i,s,r):bv(n)){e.push(l.i,n.i,c.i),Ga(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=wv(Or(n),e),Ha(n,e,t,i,s,r,2)):o===2&&Ev(n,e,t,i,s,r):Ha(Or(n),e,t,i,s,r,1);break}}}function bv(n){let e=n.prev,t=n,i=n.next;if(ln(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&ma(s,a,r,l,o,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sv(n,e,t,i){let s=n.prev,r=n,o=n.next;if(ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),v=Math.max(a,l,c),m=Math.max(u,h,d),g=id(f,p,e,t,i),x=id(v,m,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=g&&y&&y.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ma(a,u,l,h,c,d,M.x,M.y)&&ln(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ma(a,u,l,h,c,d,y.x,y.y)&&ln(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ma(a,u,l,h,c,d,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&ma(a,u,l,h,c,d,y.x,y.y)&&ln(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wv(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Po(i,s)&&Sp(i,t,t.next,s)&&Va(i,s)&&Va(s,i)&&(e.push(i.i,t.i,s.i),Ga(t),Ga(t.next),t=n=s),t=t.next}while(t!==n);return Or(t)}function Ev(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zv(o,a)){let l=wp(o,a);o=Or(o,o.next),l=Or(l,l.next),Ha(o,e,t,i,s,r,0),Ha(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Tv(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=_p(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dv(c))}s.sort(Av);for(let r=0;r<s.length;r++)t=Rv(s[r],t);return t}function Av(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Rv(n,e){let t=Cv(n,e);if(!t)return e;let i=wp(t,n);return Or(i,i.next),Or(t,t.next)}function Cv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Po(n,t))return t;do{if(Po(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&bp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Va(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Iv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Iv(n,e){return ln(n.prev,n,e.prev)<0&&ln(e.next,n,n.next)<0}function Pv(n,e,t,i){let s=n;do s.z===0&&(s.z=id(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lv(s)}function Lv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function id(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function bp(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ma(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&bp(n,e,t,i,s,r,o,a)}function zv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Nv(n,e)&&(Va(n,e)&&Va(e,n)&&Fv(n,e)&&(ln(n.prev,n,e.prev)||ln(n,e.prev,e))||Po(n,e)&&ln(n.prev,n,n.next)>0&&ln(e.prev,e,e.next)>0)}function ln(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Po(n,e){return n.x===e.x&&n.y===e.y}function Sp(n,e,t,i){let s=ec(ln(n,e,t)),r=ec(ln(n,e,i)),o=ec(ln(t,i,n)),a=ec(ln(t,i,e));return!!(s!==r&&o!==a||s===0&&Ql(n,t,e)||r===0&&Ql(n,i,e)||o===0&&Ql(t,n,i)||a===0&&Ql(t,e,i))}function Ql(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ec(n){return n>0?1:n<0?-1:0}function Nv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Sp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Va(n,e){return ln(n.prev,n,n.next)<0?ln(n,e,n.next)>=0&&ln(n,n.prev,e)>=0:ln(n,e,n.prev)<0||ln(n,n.next,e)<0}function Fv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wp(n,e){let t=sd(n.i,n.x,n.y),i=sd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function P0(n,e,t,i){let s=sd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ga(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var rd=class{static triangulate(e,t,i=2){return _v(e,t,i)}},_o=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];L0(e),D0(i,e);let o=e.length;t.forEach(L0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,D0(i,t[l]);let a=rd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function L0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function D0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Un=class n extends za{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ws=class n extends Tt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new V,d=new be,f=new V,p=new V,v=new V,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=t;x++){let M=i+x*u*s,y=Math.sin(M),S=Math.cos(M);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*y,h.y=e[b].y,h.z=e[b].x*S,o.push(h.x,h.y,h.z),d.x=x/t,d.y=b/(e.length-1),a.push(d.x,d.y);let _=l[3*b+0]*y,A=l[3*b+1],L=l[3*b+0]*S;c.push(_,A,L)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let y=M+x*e.length,S=y,b=y+e.length,_=y+e.length+1,A=y+1;r.push(S,b,A),r.push(_,A,b)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Wa=class n extends za{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pn=class n extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let x=g*d-o;for(let M=0;M<c;M++){let y=M*h-r;p.push(y,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let M=x+c*g,y=x+c*(g+1),S=x+1+c*(g+1),b=x+1+c*g;f.push(M,y,b),f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Br=class n extends Tt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new V,p=new be;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,M=x,y=x+i+1,S=x+i+2,b=x+1;a.push(M,y,b),a.push(y,S,b)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xa=class n extends Tt{constructor(e=new Io([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;_o.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];_o.isClockWise(x)===!0&&(p[m]=x.reverse())}let v=_o.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){let x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],M=x[0]+h,y=x[1]+h,S=x[2]+h;i.push(M,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ov(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Ov(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Jt=class n extends Tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,d=new V,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],M=g/i,y=o+M*a,S=e*Math.cos(y),b=Math.sqrt(e*e-S*S),_=0;g===0&&o===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let L=A/t,E=s+L*r;h.x=-b*Math.cos(E),h.y=S,h.z=b*Math.sin(E),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(L+_,1-M),x.push(c++)}u.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let M=u[g][x+1],y=u[g][x],S=u[g+1][x],b=u[g+1][x+1];(g!==0||o>0)&&f.push(M,y,b),(g!==i-1||l<Math.PI)&&f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oi=class n extends Tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new V,f=new V,p=new V;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vs=class n extends Tt{constructor(e=new Oa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new be,u=new V,h=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),g()}function m(M){u=e.getPointAt(M/t,u);let y=o.normals[M],S=o.binormals[M];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,A=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+A*S.x,l.y=L*y.y+A*S.y,l.z=L*y.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let S=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),_=(s+1)*M+y,A=(s+1)*(M-1)+y;p.push(S,b,A),p.push(b,_,A)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new nd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(z0(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(z0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=Gr(n[t]);for(let s in i)e[s]=i[s]}return e}function z0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Wr={clone:Gr,merge:ti},kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kv,this.fragmentShader=Hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=Bv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ec=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tc=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var pr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends pr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=e,a=2*t-i;break;case ed:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=e,l=2*i-t;break;case ed:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+x*o[c+S]+M*o[l+S]+y*o[h+S];return r}},Cc=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ic=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pc=class extends pr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*d+p*2,x=h[g],M=h[g+1],y=e*d+p*2,S=u[y],b=u[y+1],_=Gv(i,t,x,S,s);r[p]=Ep(_,v,M,b,m)}return r}};function Ep(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Vv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Gv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Ep(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Vv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xo(t,this.TimeBufferType),this.values=xo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xo(e.times,Array),values:xo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),tc(e.settings)&&(i.settings={inTangents:xo(e.settings.inTangents,Array),outTangents:xo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case pc:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case Kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return at("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;tc(this.settings)&&(N0(this.settings.inTangents,e),N0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;tc(this.settings)&&(F0(this.settings.inTangents,e),F0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&k1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let v=t[h+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,tc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function N0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function F0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=pc;var mr=class extends Ai{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=ya;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}};Lc.prototype.ValueTypeName="color";var Dc=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}};Dc.prototype.ValueTypeName="number";var zc=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Rt.slerpFlat(r,0,o,c-a,o,c,l);return r}},qa=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Ai{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=ya;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Ai{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="vector";var Fc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Fc,Uc=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var nc=new V,ic=new Rt,ms=new V,Ya=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(nc,ic,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hr=new V,U0=new be,O0=new be,ri=class extends Ya{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,U0,O0),t.subVectors(O0,U0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xr=class extends Ya{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xs=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vo=-90,yo=1,Lo=class extends ei{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(vo,yo,e,t);s.layers=this.layers,this.add(s);let r=new ri(vo,yo,e,t);r.layers=this.layers,this.add(r);let o=new ri(vo,yo,e,t);o.layers=this.layers,this.add(o);let a=new ri(vo,yo,e,t);a.layers=this.layers,this.add(a);let l=new ri(vo,yo,e,t);l.layers=this.layers,this.add(l);let c=new ri(vo,yo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Oc=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$a=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wv(){this._document.hidden===!1&&this.reset()}var Nd="\\[\\]\\.:\\/",Xv=new RegExp("["+Nd+"]","g"),Fd="[^"+Nd+"]",qv="[^"+Nd.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",Fd),$v=/(WCOD+)?/.source.replace("WCOD",qv),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fd),Zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fd),Kv=new RegExp("^"+Yv+$v+jv+Zv+"$"),Jv=["material","materials","bones","map"],od=class{constructor(e,t,i){let s=i||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},nn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(e){let t=Kv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=od;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zT=new Float32Array(1);var Vd=class Vd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Vd.prototype.isMatrix2=!0;var ad=Vd;function Ud(n,e,t,i){let s=Qv(i);switch(t){case Ed:return n*e;case vr:return n*e/s.components*s.byteLength;case jc:return n*e/s.components*s.byteLength;case yr:return n*e*2/s.components*s.byteLength;case Zc:return n*e*2/s.components*s.byteLength;case Td:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case Kc:return n*e*4/s.components*s.byteLength;case Ja:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:case tu:return Math.max(n,16)*Math.max(e,8)/4;case Jc:case eu:return Math.max(n,8)*Math.max(e,8)/2;case nu:case iu:case ru:case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:case nl:case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bu:case Su:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Eu:case Tu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case il:case Au:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qv(n){switch(n){case Xn:case _d:return{byteLength:1,components:1};case Uo:case bd:case pn:return{byteLength:2,components:1};case Yc:case $c:return{byteLength:2,components:4};case ss:case qc:case Ri:return{byteLength:4,components:1};case Sd:case wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $p(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ty(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let v=h[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iy=`#ifdef USE_ALPHAHASH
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
#endif`,sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ay=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ly=`#ifdef USE_AOMAP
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
#endif`,cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uy=`#ifdef USE_BATCHING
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
#endif`,hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,py=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,my=`#ifdef USE_IRIDESCENCE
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
#endif`,gy=`#ifdef USE_BUMPMAP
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
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ey=`#define PI 3.141592653589793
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
} // validated`,Ty=`vec3 transformedNormal = objectNormal;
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
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Py="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dy=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,By=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vy=`#ifdef USE_GRADIENTMAP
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
}`,Gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yy=`#ifdef USE_ENVMAP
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
#endif`,$y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jy=`PhysicalMaterial material;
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
#endif`,Qy=`uniform sampler2D dfgLUT;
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
}`,eM=`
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
#endif`,tM=`#if defined( RE_IndirectDiffuse )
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
#endif`,nM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hM=`#if defined( USE_POINTS_UV )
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
#endif`,dM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mM=`#if defined( USE_MORPHCOLORS )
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
#endif`,gM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xM=`#ifdef USE_MORPHTARGETS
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
#endif`,vM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wM=`#ifdef USE_NORMALMAP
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
#endif`,EM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kM=`float getShadowMask() {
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
}`,HM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VM=`#ifdef USE_SKINNING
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
#endif`,GM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WM=`#ifdef USE_SKINNING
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
#endif`,XM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$M=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jM=`#ifdef USE_TRANSMISSION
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
#endif`,ZM=`#ifdef USE_TRANSMISSION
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
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform float backgroundBlurriness;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,v_=`#define LAMBERT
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
}`,y_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,E_=`#define STANDARD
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
}`,T_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:ny,alphahash_pars_fragment:iy,alphamap_fragment:sy,alphamap_pars_fragment:ry,alphatest_fragment:oy,alphatest_pars_fragment:ay,aomap_fragment:ly,aomap_pars_fragment:cy,batching_pars_vertex:uy,batching_vertex:hy,begin_vertex:dy,beginnormal_vertex:fy,bsdfs:py,iridescence_fragment:my,bumpmap_pars_fragment:gy,clipping_planes_fragment:xy,clipping_planes_pars_fragment:vy,clipping_planes_pars_vertex:yy,clipping_planes_vertex:My,color_fragment:_y,color_pars_fragment:by,color_pars_vertex:Sy,color_vertex:wy,common:Ey,defaultnormal_vertex:Ty,displacementmap_pars_vertex:Ay,displacementmap_vertex:Ry,emissivemap_fragment:Cy,emissivemap_pars_fragment:Iy,colorspace_fragment:Py,colorspace_pars_fragment:Ly,envmap_fragment:Dy,envmap_common_pars_fragment:zy,envmap_pars_fragment:Ny,envmap_pars_vertex:Fy,envmap_physical_pars_fragment:Yy,envmap_vertex:Uy,fog_vertex:Oy,fog_pars_vertex:By,fog_fragment:ky,fog_pars_fragment:Hy,gradientmap_pars_fragment:Vy,lightmap_pars_fragment:Gy,lights_lambert_fragment:Wy,lights_lambert_pars_fragment:Xy,lights_pars_begin:qy,lights_toon_fragment:$y,lights_toon_pars_fragment:jy,lights_phong_fragment:Zy,lights_phong_pars_fragment:Ky,lights_physical_fragment:Jy,lights_physical_pars_fragment:Qy,lights_fragment_begin:eM,lights_fragment_maps:tM,lights_fragment_end:nM,lightprobes_pars_fragment:iM,logdepthbuf_fragment:sM,logdepthbuf_pars_fragment:rM,logdepthbuf_pars_vertex:oM,logdepthbuf_vertex:aM,map_fragment:lM,map_pars_fragment:cM,map_particle_fragment:uM,map_particle_pars_fragment:hM,metalnessmap_fragment:dM,metalnessmap_pars_fragment:fM,morphinstance_vertex:pM,morphcolor_vertex:mM,morphnormal_vertex:gM,morphtarget_pars_vertex:xM,morphtarget_vertex:vM,normal_fragment_begin:yM,normal_fragment_maps:MM,normal_pars_fragment:_M,normal_pars_vertex:bM,normal_vertex:SM,normalmap_pars_fragment:wM,clearcoat_normal_fragment_begin:EM,clearcoat_normal_fragment_maps:TM,clearcoat_pars_fragment:AM,iridescence_pars_fragment:RM,opaque_fragment:CM,packing:IM,premultiplied_alpha_fragment:PM,project_vertex:LM,dithering_fragment:DM,dithering_pars_fragment:zM,roughnessmap_fragment:NM,roughnessmap_pars_fragment:FM,shadowmap_pars_fragment:UM,shadowmap_pars_vertex:OM,shadowmap_vertex:BM,shadowmask_pars_fragment:kM,skinbase_vertex:HM,skinning_pars_vertex:VM,skinning_vertex:GM,skinnormal_vertex:WM,specularmap_fragment:XM,specularmap_pars_fragment:qM,tonemapping_fragment:YM,tonemapping_pars_fragment:$M,transmission_fragment:jM,transmission_pars_fragment:ZM,uv_pars_fragment:KM,uv_pars_vertex:JM,uv_vertex:QM,worldpos_vertex:e_,background_vert:t_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:o_,depth_vert:a_,depth_frag:l_,distance_vert:c_,distance_frag:u_,equirect_vert:h_,equirect_frag:d_,linedashed_vert:f_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:x_,meshlambert_frag:v_,meshmatcap_vert:y_,meshmatcap_frag:M_,meshnormal_vert:__,meshnormal_frag:b_,meshphong_vert:S_,meshphong_frag:w_,meshphysical_vert:E_,meshphysical_frag:T_,meshtoon_vert:A_,meshtoon_frag:R_,points_vert:C_,points_frag:I_,shadow_vert:P_,shadow_frag:L_,sprite_vert:D_,sprite_frag:z_},He={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},bs={basic:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:ti([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:ti([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new ut(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:ti([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:ti([He.points,He.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:ti([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:ti([He.common,He.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:ti([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:ti([He.sprite,He.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:ti([He.common,He.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:ti([He.lights,He.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};bs.physical={uniforms:ti([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Ru={r:0,b:0,g:0},N_=new ke,jp=new mt;jp.set(-1,0,0,0,1,0,0,0,1);function F_(n,e,t,i,s,r){let o=new ut(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(x){let M=!1,y=f(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new gt(new xt(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Gr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jp),c.material.toneMapped=At.getTransfer(y.colorSpace)!==Wt,(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new gt(new Pn(2,2),new lt({name:"BackgroundMaterial",uniforms:Gr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==Wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(Ru,zd(n)),t.buffers.color.setClear(Ru.r,Ru.g,Ru.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:v,dispose:g}}function U_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,R,k,O,H){let D=!1,U=h(I,O,k,R);r!==U&&(r=U,c(r.object)),D=f(I,O,k,H),D&&p(I,O,k,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(I,R,k,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,R,k,O){let H=O.wireframe===!0,D=i[R.id];D===void 0&&(D={},i[R.id]=D);let U=I.isInstancedMesh===!0?I.id:0,w=D[U];w===void 0&&(w={},D[U]=w);let T=w[k.id];T===void 0&&(T={},w[k.id]=T);let C=T[H];return C===void 0&&(C=d(l()),T[H]=C),C}function d(I){let R=[],k=[],O=[];for(let H=0;H<t;H++)R[H]=0,k[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,R,k,O){let H=r.attributes,D=R.attributes,U=0,w=k.getAttributes();for(let T in w)if(w[T].location>=0){let F=H[T],P=D[T];if(P===void 0&&(T==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),T==="instanceColor"&&I.instanceColor&&(P=I.instanceColor)),F===void 0||F.attribute!==P||P&&F.data!==P.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function p(I,R,k,O){let H={},D=R.attributes,U=0,w=k.getAttributes();for(let T in w)if(w[T].location>=0){let F=D[T];F===void 0&&(T==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),T==="instanceColor"&&I.instanceColor&&(F=I.instanceColor));let P={};P.attribute=F,F&&F.data&&(P.data=F.data),H[T]=P,U++}r.attributes=H,r.attributesNum=U,r.index=O}function v(){let I=r.newAttributes;for(let R=0,k=I.length;R<k;R++)I[R]=0}function m(I){g(I,0)}function g(I,R){let k=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;k[I]=1,O[I]===0&&(n.enableVertexAttribArray(I),O[I]=1),H[I]!==R&&(n.vertexAttribDivisor(I,R),H[I]=R)}function x(){let I=r.newAttributes,R=r.enabledAttributes;for(let k=0,O=R.length;k<O;k++)R[k]!==I[k]&&(n.disableVertexAttribArray(k),R[k]=0)}function M(I,R,k,O,H,D,U){U===!0?n.vertexAttribIPointer(I,R,k,H,D):n.vertexAttribPointer(I,R,k,O,H,D)}function y(I,R,k,O){v();let H=O.attributes,D=k.getAttributes(),U=R.defaultAttributeValues;for(let w in D){let T=D[w];if(T.location>=0){let C=H[w];if(C===void 0&&(w==="instanceMatrix"&&I.instanceMatrix&&(C=I.instanceMatrix),w==="instanceColor"&&I.instanceColor&&(C=I.instanceColor)),C!==void 0){let F=C.normalized,P=C.itemSize,N=e.get(C);if(N===void 0)continue;let $=N.buffer,q=N.type,Z=N.bytesPerElement,J=q===n.INT||q===n.UNSIGNED_INT||C.gpuType===qc;if(C.isInterleavedBufferAttribute){let ie=C.data,xe=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ze=C.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Ce=0;Ce<T.locationSize;Ce++)g(T.location+Ce,ie.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<T.locationSize;Ce++)m(T.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ce=0;Ce<T.locationSize;Ce++)M(T.location+Ce,P/T.locationSize,q,F,xe*Z,(ze+P/T.locationSize*Ce)*Z,J)}else{if(C.isInstancedBufferAttribute){for(let ie=0;ie<T.locationSize;ie++)g(T.location+ie,C.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ie=0;ie<T.locationSize;ie++)m(T.location+ie);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ie=0;ie<T.locationSize;ie++)M(T.location+ie,P/T.locationSize,q,F,P*Z,P/T.locationSize*ie*Z,J)}}else if(U!==void 0){let F=U[w];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(T.location,F);break;case 3:n.vertexAttrib3fv(T.location,F);break;case 4:n.vertexAttrib4fv(T.location,F);break;default:n.vertexAttrib1fv(T.location,F)}}}}x()}function S(){L();for(let I in i){let R=i[I];for(let k in R){let O=R[k];for(let H in O){let D=O[H];for(let U in D)u(D[U].object),delete D[U];delete O[H]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let R=i[I.id];for(let k in R){let O=R[k];for(let H in O){let D=O[H];for(let U in D)u(D[U].object),delete D[U];delete O[H]}}delete i[I.id]}function _(I){for(let R in i){let k=i[R];for(let O in k){let H=k[O];if(H[I.id]===void 0)continue;let D=H[I.id];for(let U in D)u(D[U].object),delete D[U];delete H[I.id]}}}function A(I){for(let R in i){let k=i[R],O=I.isInstancedMesh===!0?I.id:0,H=k[O];if(H!==void 0){for(let D in H){let U=H[D];for(let w in U)u(U[w].object),delete U[w];delete H[D]}delete k[O],Object.keys(k).length===0&&delete i[R]}}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function O_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function B_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==qn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Xn&&_!==Ri&&!A&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(at("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function k_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ji,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let x=r?0:i,M=x*4,y=g.clippingState||null;l.value=y,y=u(p,d,M,f);for(let S=0;S!==M;++S)y[S]=t[S];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var al=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:qs});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===is&&(t.minFilter=qt),new Lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ap=256,H_=3,V_=20,Zp=256,Kp=16,G_=3,W_=new V,X_=new ut,Iu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lo(1,10,null),this._boxMesh=new gt(new xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=W_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(X_));let m=new Lo(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ap,yp(e))}_fromTexture(e,t){e.mapping===kr||e.mapping===Fo?this._setSize(e.image.length===0?Ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Rp(e,!1,!1),i=Math.log2(e)-H_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===kr||e.mapping===Fo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q_(),this._integrationMaterial=Y_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-G_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Rp(n,e,t){return new al(n,{minFilter:is,generateMipmaps:e,type:pn,colorSpace:Fr,depthBuffer:t})}function ll(n,e,t){return new lt({name:n,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:Wn,blending:qs,depthTest:!1,depthWrite:!1})}function q_(){return ll("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function Y_(){return ll("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function $_(){return ll("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V_}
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
	`)}function Cp(){return ll("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(){return ll("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Gc||f===Wc)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new al(p.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Gc||f===Wc,v=f===kr||f===Fo;if(p||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Iu(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Iu(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Gc?d.mapping=kr:f===Wc&&(d.mapping=Fo),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Z_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ga("WebGLRenderer: "+i+" extension not supported."),s}}}function K_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?Aa:Ur,y=new M(Math.ceil(x/3)*6,1),S=y.array;if(v!==null){let _=v.array;g=v.version;for(let A=0,L=0;A<x;A+=3){let E=_[A+0],I=_[A+1],R=_[A+2];S[L++]=E,S[L++]=I,S[L++]=I,S[L++]=R,S[L++]=R,S[L++]=E}}else{g=m.version;for(let _=0,A=0;_<x;_+=3){let L=_+0,E=_+1,I=_+2;S[A++]=L,S[A++]=E,S[A++]=E,S[A++]=I,S[A++]=I,S[A++]=L}}y.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,y)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function J_(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Q_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function eb(n,e,t){let i=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let L=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*S*4*h),_=new Sa(b,y,S,h);_.type=Ri,_.needsUpdate=!0;let A=M*4;for(let E=0;E<h;E++){let I=m[E],R=g[E],k=x[E],O=y*S*4*E;for(let H=0;H<I.count;H++){let D=H*A;f===!0&&(s.fromBufferAttribute(I,H),b[O+D+0]=s.x,b[O+D+1]=s.y,b[O+D+2]=s.z,b[O+D+3]=0),p===!0&&(s.fromBufferAttribute(R,H),b[O+D+4]=s.x,b[O+D+5]=s.y,b[O+D+6]=s.z,b[O+D+7]=0),v===!0&&(s.fromBufferAttribute(k,H),b[O+D+8]=s.x,b[O+D+9]=s.y,b[O+D+10]=s.z,b[O+D+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new be(y,S)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function tb(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var nb={[fd]:"LINEAR_TONE_MAPPING",[pd]:"REINHARD_TONE_MAPPING",[md]:"CINEON_TONE_MAPPING",[gd]:"ACES_FILMIC_TONE_MAPPING",[vd]:"AGX_TONE_MAPPING",[yd]:"NEUTRAL_TONE_MAPPING",[xd]:"CUSTOM_TONE_MAPPING"};function ib(n,e,t,i,s,r){let o=new cn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Tt;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let h=new Ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gt(u,h),f=new xr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,M=[],y=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let _=0;_<M.length;_++){let A=M[_];A.setSize&&A.setSize(S,b)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let b=o.width,_=o.height;M.length>0&&a===null&&(a=new cn(b,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(b,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(L=>L.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new es(b,_),r===!0&&(c.format=$s,c.type=Hr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let L=0;L<M.length;L++){let E=M[L];E.setSize&&E.setSize(b,_),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Ms&&M.length===0)return!1;if(x=b,b!==null){let _=b.width,A=b.height;(o.width!==_||o.height!==A)&&this.setSize(_,A)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ms,!0},this.hasRenderPass=function(){return y},this.end=function(S,b){S.toneMapping=g,m=!0;let _=o,A=a;for(let L=0;L<M.length;L++){let E=M[L];E.enabled!==!1&&(E.render(S,A,_,b),E.needsSwap!==!1&&(_=A,A=A===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},At.getTransfer(p)===Wt&&(h.defines.SRGB_TRANSFER="");let L=nb[v];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(x),S.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Jp=new pi,Qp=new es(1,1),em=new La(1),tm=new Sa,nm=new vc,im=new Pa,Pp=[],Lp=[],Dp=new Float32Array(16),zp=new Float32Array(9),Np=new Float32Array(4);function Bo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lu(n,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Np.set(i),n.uniformMatrix2fv(this.addr,!1,Np),Dn(t,i)}}function cb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;zp.set(i),n.uniformMatrix3fv(this.addr,!1,zp),Dn(t,i)}}function ub(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Dp.set(i),n.uniformMatrix4fv(this.addr,!1,Dp),Dn(t,i)}}function hb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function Du(n){return n.version===0&&(n.compareFunction=Cd,n.needsUpdate=!0),n}function yb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Du(Qp):r=Jp,t.setTexture2D(e||r,s)}function Mb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nm,s)}function _b(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Du(em):r=im,t.setTextureCube(e||r,s)}function bb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tm,s)}function Sb(n){switch(n){case 5126:return sb;case 35664:return rb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return cb;case 35676:return ub;case 5124:case 35670:return hb;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return xb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return bb}}function wb(n,e){n.uniform1fv(this.addr,e)}function Eb(n,e){let t=Bo(e,this.size,2);n.uniform2fv(this.addr,t)}function Tb(n,e){let t=Bo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ab(n,e){let t=Bo(e,this.size,4);n.uniform4fv(this.addr,t)}function Rb(n,e){let t=Bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cb(n,e){let t=Bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ib(n,e){let t=Bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Pb(n,e){n.uniform1iv(this.addr,e)}function Lb(n,e){n.uniform2iv(this.addr,e)}function Db(n,e){n.uniform3iv(this.addr,e)}function zb(n,e){n.uniform4iv(this.addr,e)}function Nb(n,e){n.uniform1uiv(this.addr,e)}function Fb(n,e){n.uniform2uiv(this.addr,e)}function Ub(n,e){n.uniform3uiv(this.addr,e)}function Ob(n,e){n.uniform4uiv(this.addr,e)}function Bb(n,e,t){let i=this.cache,s=e.length,r=Lu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Du(Qp):o=Jp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function kb(n,e,t){let i=this.cache,s=e.length,r=Lu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nm,r[o])}function Hb(n,e,t){let i=this.cache,s=e.length,r=Lu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Du(em):o=im;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Vb(n,e,t){let i=this.cache,s=e.length,r=Lu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tm,r[o])}function Gb(n){switch(n){case 5126:return wb;case 35664:return Eb;case 35665:return Tb;case 35666:return Ab;case 35674:return Rb;case 35675:return Cb;case 35676:return Ib;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Db;case 35669:case 35673:return zb;case 5125:return Nb;case 36294:return Fb;case 36295:return Ub;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Vb}}var Xd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sb(t.type)}},qd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gb(t.type)}},Yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Gd=/(\w+)(\])?(\[|\.)?/g;function Fp(n,e){n.seq.push(e),n.map[e.id]=e}function Wb(n,e,t){let i=n.name,s=i.length;for(Gd.lastIndex=0;;){let r=Gd.exec(i),o=Gd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fp(t,c===void 0?new Xd(a,n,e):new qd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Yd(a),Fp(t,h)),t=h}}}var Oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Wb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Up(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Xb=37297,qb=0;function Yb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Op=new mt;function $b(n){At._getMatrix(Op,At.workingColorSpace,n);let e=`mat3( ${Op.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case Ma:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yb(n.getShaderSource(e),a)}else return r}function jb(n,e){let t=$b(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zb={[fd]:"Linear",[pd]:"Reinhard",[md]:"Cineon",[gd]:"ACESFilmic",[vd]:"AgX",[yd]:"Neutral",[xd]:"Custom"};function Kb(n,e){let t=Zb[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cu=new V;function Jb(){At.getLuminanceCoefficients(Cu);let n=Cu.x.toFixed(4),e=Cu.y.toFixed(4),t=Cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function e2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function t2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ol(n){return n!==""}function kp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(n){return n.replace(n2,i2)}function i2(n,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $d(t)}var s2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(n){return n.replace(s2,r2)}function r2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var o2={[ja]:"SHADOWMAP_TYPE_PCF",[Do]:"SHADOWMAP_TYPE_VSM"};function a2(n){return o2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l2={[Fo]:"ENVMAP_MODE_REFRACTION"};function c2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":l2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u2={[dd]:"ENVMAP_BLENDING_MULTIPLY",[np]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function h2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":u2[n.combine]||"ENVMAP_BLENDING_NONE"}function d2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=a2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=c2(t),h=h2(t),d=Qb(t),f=e2(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ol).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ol).join(`
`),m.length>0&&(m+=`
`)):(v=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),m=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?bt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?Kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,jb("linearToOutputTexel",t.outputColorSpace),Jb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ol).join(`
`)),o=$d(o),o=kp(o,t),o=Hp(o,t),a=$d(a),a=kp(a,t),a=Hp(a,t),o=Vp(o),a=Vp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+o,M=g+m+a,y=Up(s,s.VERTEX_SHADER,x),S=Up(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(S)||"",O=I.trim(),H=R.trim(),D=k.trim(),U=!0,w=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,S);else{let T=Bp(s,y,"vertex"),C=Bp(s,S,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+T+`
`+C)}else O!==""?at("WebGLProgram: Program Info Log:",O):(H===""||D==="")&&(w=!1);w&&(E.diagnostics={runnable:U,programLog:O,vertexShader:{log:H,prefix:v},fragmentShader:{log:D,prefix:m}})}s.deleteShader(y),s.deleteShader(S),_=new Oo(s,p),A=t2(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let A;this.getAttributes=function(){return A===void 0&&b(this),A};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Xb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var f2=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zd(e),t.set(e,i)),i}},Zd=class{constructor(e){this.id=f2++,this.code=e,this.usedTimes=0}};function p2(n){return n===yr||n===nl||n===il}function m2(n,e,t,i,s,r){let o=new wa,a=new jd,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,A,L,E,I,R){let k=E.fog,O=I.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||H,D),w=d[_.type],T=i.precision;_.precision!==null&&(T=i.getMaxPrecision(_.precision),T!==_.precision&&at("WebGLProgram.getParameters:",_.precision,"not supported, using",T,"instead."));let C=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,F=C!==void 0?C.length:0,P=0;O.morphAttributes.position!==void 0&&(P=1),O.morphAttributes.normal!==void 0&&(P=2),O.morphAttributes.color!==void 0&&(P=3);let N,$,q,Z;if(w){let Pe=bs[w];N=Pe.vertexShader,$=Pe.fragmentShader}else{N=_.vertexShader,$=_.fragmentShader;let Pe=a.getVertexShaderStage(_),st=a.getFragmentShaderStage(_);a.update(_,Pe,st),q=Pe.id,Z=st.id}let J=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),xe=I.isInstancedMesh===!0,ze=I.isBatchedMesh===!0,Ce=!!_.map,Ge=!!_.matcap,et=!!U,ct=et&&U.isPMREMTexture===!0,St=!!_.aoMap,ot=!!_.lightMap,Ke=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,Ut=!!_.displacementMap,wt=!!_.emissiveMap,X=!!_.metalnessMap,se=!!_.roughnessMap,ce=_.anisotropy>0,W=_.clearcoat>0,Ae=_.diffuseRoughness>0,ve=_.dispersion>0,Ue=_.retroreflectivity>0,ge=_.iridescence>0,je=_.sheen>0,Ie=_.transmission>0,We=ce&&!!_.anisotropyMap,G=W&&!!_.clearcoatMap,z=W&&!!_.clearcoatNormalMap,ne=W&&!!_.clearcoatRoughnessMap,_e=Ae&&!!_.diffuseRoughnessMap,me=ge&&!!_.iridescenceMap,Le=ge&&!!_.iridescenceThicknessMap,Re=je&&!!_.sheenColorMap,he=je&&!!_.sheenRoughnessMap,ue=!!_.specularMap,K=!!_.specularColorMap,j=!!_.specularIntensityMap,oe=Ie&&!!_.transmissionMap,ee=Ie&&!!_.thicknessMap,ye=!!_.gradientMap,de=!!_.alphaMap,Te=_.alphaTest>0,we=!!_.alphaHash,qe=!!_.extensions,Me=Ms;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Me=n.toneMapping);let Fe=ct?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Je={shaderID:w,shaderType:_.type,shaderName:_.name,vertexShader:N,fragmentShader:$,defines:_.defines,customVertexShaderID:q,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:T,batching:ze,batchingColor:ze&&I._colorsTexture!==null,instancing:xe,instancingColor:xe&&I.instanceColor!==null,instancingMorph:xe&&I.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:Ge,envMap:et,envMapMode:et&&U.mapping,envMapPMREM:ct,envMapMaxLod:ct?Fe.length-1:null,envMapSize:ct?Fe[0].width:null,aoMap:St,lightMap:ot,bumpMap:Ke,normalMap:yt,displacementMap:Ut,emissiveMap:wt,normalMapObjectSpace:yt&&_.normalMapType===ap,normalMapTangentSpace:yt&&_.normalMapType===Ad,packedNormalMap:yt&&_.normalMapType===Ad&&p2(_.normalMap.format),metalnessMap:X,roughnessMap:se,anisotropy:ce,anisotropyMap:We,clearcoat:W,clearcoatMap:G,clearcoatNormalMap:z,clearcoatRoughnessMap:ne,diffuseRoughness:Ae,diffuseRoughnessMap:_e,dispersion:ve,retroreflection:Ue,iridescence:ge,iridescenceMap:me,iridescenceThicknessMap:Le,sheen:je,sheenColorMap:Re,sheenRoughnessMap:he,specularMap:ue,specularColorMap:K,specularIntensityMap:j,transmission:Ie,transmissionMap:oe,thicknessMap:ee,gradientMap:ye,opaque:_.transparent===!1&&_.blending===zo&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:Te,alphaHash:we,combine:_.combine,mapUv:Ce&&f(_.map.channel),aoMapUv:St&&f(_.aoMap.channel),lightMapUv:ot&&f(_.lightMap.channel),bumpMapUv:Ke&&f(_.bumpMap.channel),normalMapUv:yt&&f(_.normalMap.channel),displacementMapUv:Ut&&f(_.displacementMap.channel),emissiveMapUv:wt&&f(_.emissiveMap.channel),metalnessMapUv:X&&f(_.metalnessMap.channel),roughnessMapUv:se&&f(_.roughnessMap.channel),anisotropyMapUv:We&&f(_.anisotropyMap.channel),clearcoatMapUv:G&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:z&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:he&&f(_.sheenRoughnessMap.channel),specularMapUv:ue&&f(_.specularMap.channel),specularColorMapUv:K&&f(_.specularColorMap.channel),specularIntensityMapUv:j&&f(_.specularIntensityMap.channel),transmissionMapUv:oe&&f(_.transmissionMap.channel),thicknessMapUv:ee&&f(_.thicknessMap.channel),alphaMapUv:de&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||ce),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Ce||de),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:P,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:R.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&At.getTransfer(_.map.colorSpace)===Wt,decodeVideoTextureEmissive:wt&&_.emissiveMap.isVideoTexture===!0&&At.getTransfer(_.emissiveMap.colorSpace)===Wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function v(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)A.push(L),A.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(A,_),g(A,_),A.push(n.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function g(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let A=d[_.type],L;if(A){let E=bs[A];L=Wr.clone(E.uniforms)}else L=_.uniforms;return L}function M(_,A){let L=u.get(A);return L!==void 0?++L.usedTimes:(L=new d2(n,A,_,s),c.push(L),u.set(A,L)),L}function y(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function g2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function x2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,g){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=o(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=g),e++,x}function l(d,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let M=a(d,f,p,v,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(d,f,p,v,m,g){let x=a(d,f,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||x2),i.length>1&&i.sort(f||Wp),s.length>1&&s.sort(f||Wp)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function v2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Xp,n.set(i,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function y2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ut};break;case"SpotLight":t={position:new V,direction:new V,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function M2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _2=0;function b2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function S2(n){let e=new y2,t=M2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new ke,o=new ke;function a(c){let u=0,h=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,x=0,M=0,y=0,S=0,b=0,_=0,A=0,L=0,E=0;c.sort(b2);for(let R=0,k=c.length;R<k;R++){let O=c[R],H=O.color,D=O.intensity,U=O.distance,w=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===yr?w=O.shadow.map.texture:w=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=H.r*D,h+=H.g*D,d+=H.b*D;else if(O.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(O.sh.coefficients[T],D);E++}else if(O.isSunLight){let T=e.get(O);if(T.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let C=O.shadow,F=t.get(O);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=w;let P=C.getViewportCount();for(let N=0;N<P;N++)i.sunShadowMatrix[v+N]=C.getMatrix(N),i.sunShadowCascade[v+N]=C._cascadeData[N];v+=P,p++}i.sun[f]=T,f++}else if(O.isDirectionalLight){let T=e.get(O);if(T.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let C=O.shadow,F=t.get(O);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize=C.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=w,i.directionalShadowMatrix[m]=O.shadow.matrix,S++}i.directional[m]=T,m++}else if(O.isSpotLight){let T=e.get(O);T.position.setFromMatrixPosition(O.matrixWorld),T.color.copy(H).multiplyScalar(D),T.distance=U,T.coneCos=Math.cos(O.angle),T.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),T.decay=O.decay,i.spot[x]=T;let C=O.shadow;if(O.map&&(i.spotLightMap[A]=O.map,A++,C.updateMatrices(O),O.castShadow&&L++),i.spotLightMatrix[x]=C.matrix,O.castShadow){let F=t.get(O);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize=C.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=w,_++}x++}else if(O.isRectAreaLight){let T=e.get(O);T.color.copy(H).multiplyScalar(D),T.halfWidth.set(O.width*.5,0,0),T.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=T,M++}else if(O.isPointLight){let T=e.get(O);if(T.color.copy(O.color).multiplyScalar(O.intensity),T.distance=O.distance,T.decay=O.decay,O.castShadow){let C=O.shadow,F=t.get(O);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize=C.mapSize,F.shadowCameraNear=C.camera.near,F.shadowCameraFar=C.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=w,i.pointShadowMatrix[g]=O.shadow.matrix,b++}i.point[g]=T,g++}else if(O.isHemisphereLight){let T=e.get(O);T.skyColor.copy(O.color).multiplyScalar(D),T.groundColor.copy(O.groundColor).multiplyScalar(D),i.hemi[y]=T,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=M,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+A-L,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=E,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=E,i.version=_2++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function qp(n){let e=new S2(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new qp(n),e.set(s,[a])):r>=o.length?(a=new qp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var E2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`,A2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],R2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Yp=new ke,rl=new V,Wd=new V;function C2(n,e,t){let i=new Vs,s=new be,r=new be,o=new Ct,a=new Tc,l=new Ac,c={},u=t.maxTextureSize,h={[ys]:Wn,[Wn]:ys,[fn]:fn},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:E2,fragmentShader:T2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Tt;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let g=this.type;this.render=function(b,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===H0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let L=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),R=n.state;R.setBlending(qs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let k=g!==this.type;k&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=b.length;O<H;O++){let D=b[O],U=D.shadow;if(U===void 0){at("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let w=U.getFrameExtents();s.multiply(w),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/w.x),s.x=r.x*w.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/w.y),s.y=r.y*w.y,U.mapSize.y=r.y));let T=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=T,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Do){if(D.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new cn(s.x,s.y,{format:yr,type:pn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new es(s.x,s.y,Ri),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=Hs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bn,U.map.depthTexture.magFilter=bn}else D.isPointLight?(U.map=new al(s.x),U.map.depthTexture=new La(s.x,ss)):(U.map=new cn(s.x,s.y),U.map.depthTexture=new es(s.x,s.y,ss)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=Hs,this.type===ja?(U.map.depthTexture.compareFunction=T?Rd:sl,U.map.depthTexture.minFilter=qt,U.map.depthTexture.magFilter=qt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bn,U.map.depthTexture.magFilter=bn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let C=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();D.isPointLight!==!0&&U.updateMatrices(D,A);let F=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:A.layers;for(let P=0;P<C;P++){let N=U.getCamera(P);if(D.isPointLight){let $=U.camera,q=U.matrix,Z=D.distance||$.far;Z!==$.far&&($.far=Z,$.updateProjectionMatrix()),rl.setFromMatrixPosition(D.matrixWorld),$.position.copy(rl),Wd.copy($.position),Wd.add(A2[P]),$.up.copy(R2[P]),$.lookAt(Wd),$.updateMatrixWorld(),q.makeTranslation(-rl.x,-rl.y,-rl.z),Yp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Yp,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,P),n.clear();else{P===0&&(n.setRenderTarget(U.map),n.clear());let $=U.getViewport(P);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),R.viewport(o)}i=U.getFrustum(P),y(_,A,N,D,F,this.type)}U.isPointLightShadow!==!0&&this.type===Do&&x(U,A),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,E,I)};function x(b,_){let A=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(s.x,s.y,{format:yr,type:pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,A,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,A,f,v,null)}function M(b,_,A,L){let E=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=A.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=E.uuid,k=_.uuid,O=c[R];O===void 0&&(O={},c[R]=O);let H=O[k];H===void 0&&(H=E.clone(),O[k]=H,_.addEventListener("dispose",S)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,L===Do?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:h[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=A}return E}function y(b,_,A,L,E,I){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Do)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let O=e.update(b),H=b.material;if(Array.isArray(H)){let D=O.groups;for(let U=0,w=D.length;U<w;U++){let T=D[U],C=H[T.materialIndex];if(C&&C.visible){let F=M(b,C,L,I);b.onBeforeShadow(n,b,_,A,O,F,T),n.renderBufferDirect(A,null,O,F,b,T),b.onAfterShadow(n,b,_,A,O,F,T)}}}else if(H.visible){let D=M(b,H,L,I);b.onBeforeShadow(n,b,_,A,O,D,null),n.renderBufferDirect(A,null,O,D,b,null),b.onAfterShadow(n,b,_,A,O,D,null)}}let k=b.children;for(let O=0,H=k.length;O<H;O++)y(k[O],_,A,L,E,I)}function S(b){b.target.removeEventListener("dispose",S);for(let A in c){let L=c[A],E=b.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function I2(n,e){function t(){let j=!1,oe=new Ct,ee=null,ye=new Ct(0,0,0,0);return{setMask:function(de){ee!==de&&!j&&(n.colorMask(de,de,de,de),ee=de)},setLocked:function(de){j=de},setClear:function(de,Te,we,qe,Me){Me===!0&&(de*=qe,Te*=qe,we*=qe),oe.set(de,Te,we,qe),ye.equals(oe)===!1&&(n.clearColor(de,Te,we,qe),ye.copy(oe))},reset:function(){j=!1,ee=null,ye.set(-1,0,0,0)}}}function i(){let j=!1,oe=!1,ee=null,ye=null,de=null;return{setReversed:function(Te){if(oe!==Te){let we=e.get("EXT_clip_control");Te?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),oe=Te;let qe=de;de=null,this.setClear(qe)}},getReversed:function(){return oe},setTest:function(Te){Te?ie(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Te){ee!==Te&&!j&&(n.depthMask(Te),ee=Te)},setFunc:function(Te){if(oe&&(Te=vp[Te]),ye!==Te){switch(Te){case oc:n.depthFunc(n.NEVER);break;case ac:n.depthFunc(n.ALWAYS);break;case lc:n.depthFunc(n.LESS);break;case bo:n.depthFunc(n.LEQUAL);break;case cc:n.depthFunc(n.EQUAL);break;case uc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Te}},setLocked:function(Te){j=Te},setClear:function(Te){de!==Te&&(de=Te,oe&&(Te=1-Te),n.clearDepth(Te))},reset:function(){j=!1,ee=null,ye=null,de=null,oe=!1}}}function s(){let j=!1,oe=null,ee=null,ye=null,de=null,Te=null,we=null,qe=null,Me=null;return{setTest:function(Fe){j||(Fe?ie(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(Fe){oe!==Fe&&!j&&(n.stencilMask(Fe),oe=Fe)},setFunc:function(Fe,Je,Pe){(ee!==Fe||ye!==Je||de!==Pe)&&(n.stencilFunc(Fe,Je,Pe),ee=Fe,ye=Je,de=Pe)},setOp:function(Fe,Je,Pe){(Te!==Fe||we!==Je||qe!==Pe)&&(n.stencilOp(Fe,Je,Pe),Te=Fe,we=Je,qe=Pe)},setLocked:function(Fe){j=Fe},setClear:function(Fe){Me!==Fe&&(n.clearStencil(Fe),Me=Fe)},reset:function(){j=!1,oe=null,ee=null,ye=null,de=null,Te=null,we=null,qe=null,Me=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,y=null,S=null,b=null,_=null,A=new ut(0,0,0),L=0,E=!1,I=null,R=null,k=null,O=null,H=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,w=0,T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(T)[1]),U=w>=1):T.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),U=w>=2);let C=null,F={},P=n.getParameter(n.SCISSOR_BOX),N=n.getParameter(n.VIEWPORT),$=new Ct().fromArray(P),q=new Ct().fromArray(N);function Z(j,oe,ee,ye){let de=new Uint8Array(4),Te=n.createTexture();n.bindTexture(j,Te),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<ee;we++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(oe+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return Te}let J={};J[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(bo),Ke(!1),yt(ld),ie(n.CULL_FACE),St(qs);function ie(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function xe(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function ze(j,oe){return d[j]!==oe?(n.bindFramebuffer(j,oe),d[j]=oe,j===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=oe),j===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ce(j,oe){let ee=p,ye=!1;if(j){ee=f.get(oe),ee===void 0&&(ee=[],f.set(oe,ee));let de=j.textures;if(ee.length!==de.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,we=de.length;Te<we;Te++)ee[Te]=n.COLOR_ATTACHMENT0+Te;ee.length=de.length,ye=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ye=!0);ye&&n.drawBuffers(ee)}function Ge(j){return v!==j?(n.useProgram(j),v=j,!0):!1}let et={[Ys]:n.FUNC_ADD,[V0]:n.FUNC_SUBTRACT,[G0]:n.FUNC_REVERSE_SUBTRACT};et[W0]=n.MIN,et[X0]=n.MAX;let ct={[kc]:n.ZERO,[Hc]:n.ONE,[Vc]:n.SRC_COLOR,[hd]:n.SRC_ALPHA,[K0]:n.SRC_ALPHA_SATURATE,[j0]:n.DST_COLOR,[Y0]:n.DST_ALPHA,[q0]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[Z0]:n.ONE_MINUS_DST_COLOR,[$0]:n.ONE_MINUS_DST_ALPHA,[J0]:n.CONSTANT_COLOR,[Q0]:n.ONE_MINUS_CONSTANT_COLOR,[ep]:n.CONSTANT_ALPHA,[tp]:n.ONE_MINUS_CONSTANT_ALPHA};function St(j,oe,ee,ye,de,Te,we,qe,Me,Fe){if(j===qs){m===!0&&(xe(n.BLEND),m=!1);return}if(m===!1&&(ie(n.BLEND),m=!0),j!==No){if(j!==g||Fe!==E){if((x!==Ys||S!==Ys)&&(n.blendEquation(n.FUNC_ADD),x=Ys,S=Ys),Fe)switch(j){case zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFunc(n.ONE,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",j);break}else switch(j){case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cd:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ud:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",j);break}M=null,y=null,b=null,_=null,A.set(0,0,0),L=0,g=j,E=Fe}return}de=de||oe,Te=Te||ee,we=we||ye,(oe!==x||de!==S)&&(n.blendEquationSeparate(et[oe],et[de]),x=oe,S=de),(ee!==M||ye!==y||Te!==b||we!==_)&&(n.blendFuncSeparate(ct[ee],ct[ye],ct[Te],ct[we]),M=ee,y=ye,b=Te,_=we),(qe.equals(A)===!1||Me!==L)&&(n.blendColor(qe.r,qe.g,qe.b,Me),A.copy(qe),L=Me),g=j,E=!1}function ot(j,oe){j.side===fn?xe(n.CULL_FACE):ie(n.CULL_FACE);let ee=j.side===Wn;oe&&(ee=!ee),Ke(ee),j.blending===zo&&j.transparent===!1?St(qs):St(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let ye=j.stencilWrite;a.setTest(ye),ye&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),wt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(j){I!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),I=j)}function yt(j){j!==B0?(ie(n.CULL_FACE),j!==R&&(j===ld?n.cullFace(n.BACK):j===k0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),R=j}function Ut(j){j!==k&&(U&&n.lineWidth(j),k=j)}function wt(j,oe,ee){j?(ie(n.POLYGON_OFFSET_FILL),(O!==oe||H!==ee)&&(O=oe,H=ee,o.getReversed()&&(oe=-oe,ee=-ee),n.polygonOffset(oe,ee))):xe(n.POLYGON_OFFSET_FILL)}function X(j){j?ie(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function se(j){j===void 0&&(j=n.TEXTURE0+D-1),C!==j&&(n.activeTexture(j),C=j)}function ce(j,oe,ee){ee===void 0&&(C===null?ee=n.TEXTURE0+D-1:ee=C);let ye=F[ee];ye===void 0&&(ye={type:void 0,texture:void 0},F[ee]=ye),(ye.type!==j||ye.texture!==oe)&&(C!==ee&&(n.activeTexture(ee),C=ee),n.bindTexture(j,oe||J[j]),ye.type=j,ye.texture=oe)}function W(){let j=F[C];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Ae(){try{n.compressedTexImage2D(...arguments)}catch(j){dt("WebGLState:",j)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(j){dt("WebGLState:",j)}}function Ue(){try{n.texSubImage2D(...arguments)}catch(j){dt("WebGLState:",j)}}function ge(){try{n.texSubImage3D(...arguments)}catch(j){dt("WebGLState:",j)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(j){dt("WebGLState:",j)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(j){dt("WebGLState:",j)}}function We(){try{n.texStorage2D(...arguments)}catch(j){dt("WebGLState:",j)}}function G(){try{n.texStorage3D(...arguments)}catch(j){dt("WebGLState:",j)}}function z(){try{n.texImage2D(...arguments)}catch(j){dt("WebGLState:",j)}}function ne(){try{n.texImage3D(...arguments)}catch(j){dt("WebGLState:",j)}}function _e(j){return h[j]!==void 0?h[j]:n.getParameter(j)}function me(j,oe){h[j]!==oe&&(n.pixelStorei(j,oe),h[j]=oe)}function Le(j){$.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),$.copy(j))}function Re(j){q.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),q.copy(j))}function he(j,oe){let ee=c.get(oe);ee===void 0&&(ee=new WeakMap,c.set(oe,ee));let ye=ee.get(j);ye===void 0&&(ye=n.getUniformBlockIndex(oe,j.name),n.uniformBlockBinding(oe,ye,ye),ee.set(j,ye))}function ue(j,oe,ee){let de=c.get(oe).get(j);l[de]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ee),l[de]=ee)}function K(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},C=null,F={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,y=null,S=null,b=null,_=null,A=new ut(0,0,0),L=0,E=!1,I=null,R=null,k=null,O=null,H=null,$.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:xe,bindFramebuffer:ze,drawBuffers:Ce,useProgram:Ge,setBlending:St,setMaterial:ot,setFlipSided:Ke,setCullFace:yt,setLineWidth:Ut,setPolygonOffset:wt,setScissorTest:X,activeTexture:se,bindTexture:ce,unbindTexture:W,compressedTexImage2D:Ae,compressedTexImage3D:ve,texImage2D:z,texImage3D:ne,pixelStorei:me,getParameter:_e,updateUBOMapping:he,uniformBlockBinding:ue,texStorage2D:We,texStorage3D:G,texSubImage2D:Ue,texSubImage3D:ge,compressedTexSubImage2D:je,compressedTexSubImage3D:Ie,scissor:Le,viewport:Re,reset:K}}function P2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(G=>p.delete(G)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(G,z){return m?new OffscreenCanvas(G,z):ba("canvas")}function x(G,z,ne){let _e=1,me=We(G);if((me.width>ne||me.height>ne)&&(_e=ne/Math.max(me.width,me.height)),_e<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Le=Math.floor(_e*me.width),Re=Math.floor(_e*me.height);d===void 0&&(d=g(Le,Re));let he=z?g(Le,Re):d;return he.width=Le,he.height=Re,he.getContext("2d").drawImage(G,0,0,Le,Re),at("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Le+"x"+Re+")."),he}else return"data"in G&&at("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),G;return G}function M(G){return G.generateMipmaps}function y(G){n.generateMipmap(G)}function S(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(G,z,ne,_e,me,Le=!1){if(G!==null){if(n[G]!==void 0)return n[G];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Re;_e&&(Re=e.get("EXT_texture_norm16"),Re||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=z;if(z===n.RED&&(ne===n.FLOAT&&(he=n.R32F),ne===n.HALF_FLOAT&&(he=n.R16F),ne===n.UNSIGNED_BYTE&&(he=n.R8),ne===n.UNSIGNED_SHORT&&Re&&(he=Re.R16_EXT),ne===n.SHORT&&Re&&(he=Re.R16_SNORM_EXT)),z===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(he=n.R8UI),ne===n.UNSIGNED_SHORT&&(he=n.R16UI),ne===n.UNSIGNED_INT&&(he=n.R32UI),ne===n.BYTE&&(he=n.R8I),ne===n.SHORT&&(he=n.R16I),ne===n.INT&&(he=n.R32I)),z===n.RG&&(ne===n.FLOAT&&(he=n.RG32F),ne===n.HALF_FLOAT&&(he=n.RG16F),ne===n.UNSIGNED_BYTE&&(he=n.RG8),ne===n.UNSIGNED_SHORT&&Re&&(he=Re.RG16_EXT),ne===n.SHORT&&Re&&(he=Re.RG16_SNORM_EXT)),z===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(he=n.RG8UI),ne===n.UNSIGNED_SHORT&&(he=n.RG16UI),ne===n.UNSIGNED_INT&&(he=n.RG32UI),ne===n.BYTE&&(he=n.RG8I),ne===n.SHORT&&(he=n.RG16I),ne===n.INT&&(he=n.RG32I)),z===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(he=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(he=n.RGB16UI),ne===n.UNSIGNED_INT&&(he=n.RGB32UI),ne===n.BYTE&&(he=n.RGB8I),ne===n.SHORT&&(he=n.RGB16I),ne===n.INT&&(he=n.RGB32I)),z===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),ne===n.UNSIGNED_INT&&(he=n.RGBA32UI),ne===n.BYTE&&(he=n.RGBA8I),ne===n.SHORT&&(he=n.RGBA16I),ne===n.INT&&(he=n.RGBA32I)),z===n.RGB&&(ne===n.UNSIGNED_SHORT&&Re&&(he=Re.RGB16_EXT),ne===n.SHORT&&Re&&(he=Re.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),z===n.RGBA){let ue=Le?Ma:At.getTransfer(me);ne===n.FLOAT&&(he=n.RGBA32F),ne===n.HALF_FLOAT&&(he=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(he=ue===Wt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&Re&&(he=Re.RGBA16_EXT),ne===n.SHORT&&Re&&(he=Re.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function _(G,z){let ne;return G?z===null||z===ss||z===Hr?ne=n.DEPTH24_STENCIL8:z===Ri?ne=n.DEPTH32F_STENCIL8:z===Uo&&(ne=n.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===ss||z===Hr?ne=n.DEPTH_COMPONENT24:z===Ri?ne=n.DEPTH_COMPONENT32F:z===Uo&&(ne=n.DEPTH_COMPONENT16),ne}function A(G,z){return M(G)===!0||G.isFramebufferTexture&&G.minFilter!==bn&&G.minFilter!==qt?Math.log2(Math.max(z.width,z.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?z.mipmaps.length:1}function L(G){let z=new WeakRef(G);i.get(G).__ref=z,p.add(z),v.register(G,z,z)}function E(G){let z=i.get(G).__ref;z!==void 0&&(p.delete(z),v.unregister(z))}function I(G){k(G.target)}function R(G){O(G.target)}function k(G){G.removeEventListener("dispose",I),E(G),D(G),G.isVideoTexture&&u.delete(G),G.isHTMLTexture&&h.delete(G)}function O(G){G.removeEventListener("dispose",R),E(G),w(G)}function H(){for(let G of p){let z=G.deref();z!==void 0&&(z.isRenderTarget===!0?O(z):k(z))}p.clear(),h.clear()}function D(G){let z=i.get(G);if(z.__webglInit===void 0)return;let ne=G.source,_e=f.get(ne);if(_e){let me=_e[z.__cacheKey];me.usedTimes--,me.usedTimes===0&&U(G),Object.keys(_e).length===0&&f.delete(ne)}i.remove(G)}function U(G){let z=i.get(G);n.deleteTexture(z.__webglTexture);let ne=G.source,_e=f.get(ne);delete _e[z.__cacheKey],o.memory.textures--}function w(G){let z=i.get(G);z.__depthDisposeCallback&&z.__depthDisposeCallback();let ne=G.depthTexture;if(ne&&ne.renderTarget===G&&k(ne),G.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(z.__webglFramebuffer[me]))for(let Le=0;Le<z.__webglFramebuffer[me].length;Le++)n.deleteFramebuffer(z.__webglFramebuffer[me][Le]);else n.deleteFramebuffer(z.__webglFramebuffer[me]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[me])}else{if(Array.isArray(z.__webglFramebuffer))for(let me=0;me<z.__webglFramebuffer.length;me++)n.deleteFramebuffer(z.__webglFramebuffer[me]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let me=0;me<z.__webglColorRenderbuffer.length;me++)z.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[me]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let _e=G.textures;for(let me=0,Le=_e.length;me<Le;me++){let Re=i.get(_e[me]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(_e[me])}i.remove(G)}let T=0;function C(){T=0}function F(){return T}function P(G){T=G}function N(){let G=T;return G>=s.maxTextures&&at("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,G}function $(G){let z=[];return z.push(G.wrapS),z.push(G.wrapT),z.push(G.wrapR||0),z.push(G.magFilter),z.push(G.minFilter),z.push(G.anisotropy),z.push(G.internalFormat),z.push(G.format),z.push(G.type),z.push(G.generateMipmaps),z.push(G.mipmapsAutoUpdate),z.push(G.premultiplyAlpha),z.push(G.flipY),z.push(G.unpackAlignment),z.push(G.colorSpace),z.join()}function q(G,z){let ne=i.get(G);if(G.isVideoTexture&&je(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ne.__version!==G.version){let _e=G.image;if(_e===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(ne,G,z);return}}else G.isExternalTexture&&(ne.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+z)}function Z(G,z){let ne=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ne.__version!==G.version){ot(ne,G,z);return}else G.isExternalTexture&&(ne.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+z)}function J(G,z){let ne=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ne.__version!==G.version){ot(ne,G,z);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+z)}function ie(G,z){let ne=i.get(G);if(G.version>0&&ne.__version!==G.version){Ke(ne,G,z);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+z)}let xe={[So]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[fc]:n.MIRRORED_REPEAT},ze={[bn]:n.NEAREST,[rp]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Xc]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},Ce={[cp]:n.NEVER,[Cd]:n.ALWAYS,[up]:n.LESS,[sl]:n.LEQUAL,[hp]:n.EQUAL,[Rd]:n.GEQUAL,[dp]:n.GREATER,[fp]:n.NOTEQUAL};function Ge(G,z){if(z.type===Ri&&e.has("OES_texture_float_linear")===!1&&(z.magFilter===qt||z.magFilter===Xc||z.magFilter===Ka||z.magFilter===is||z.minFilter===qt||z.minFilter===Xc||z.minFilter===Ka||z.minFilter===is)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,xe[z.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,xe[z.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,xe[z.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,ze[z.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,ze[z.minFilter]),z.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Ce[z.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===bn||z.minFilter!==Ka&&z.minFilter!==is||z.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function et(G,z){let ne=!1;G.__webglInit===void 0&&(G.__webglInit=!0,z.addEventListener("dispose",I),L(z));let _e=z.source,me=f.get(_e);me===void 0&&(me={},f.set(_e,me));let Le=$(z);if(Le!==G.__cacheKey){me[Le]===void 0&&(me[Le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),me[Le].usedTimes++;let Re=me[G.__cacheKey];Re!==void 0&&(me[G.__cacheKey].usedTimes--,Re.usedTimes===0&&U(z)),G.__cacheKey=Le,G.__webglTexture=me[Le].texture}return ne}function ct(G,z,ne){return Math.floor(Math.floor(G/ne)/z)}function St(G,z,ne,_e){let Le=G.updateRanges;if(Le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,z.width,z.height,ne,_e,z.data);else{Le.sort((j,oe)=>j.start-oe.start);let Re=0;for(let j=1;j<Le.length;j++){let oe=Le[Re],ee=Le[j],ye=oe.start+oe.count,de=ct(ee.start,z.width,4),Te=ct(oe.start,z.width,4);ee.start<=ye+1&&de===Te&&ct(ee.start+ee.count-1,z.width,4)===de?oe.count=Math.max(oe.count,ee.start+ee.count-oe.start):(++Re,Le[Re]=ee)}Le.length=Re+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),K=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,z.width);for(let j=0,oe=Le.length;j<oe;j++){let ee=Le[j],ye=Math.floor(ee.start/4),de=Math.ceil(ee.count/4),Te=ye%z.width,we=Math.floor(ye/z.width),qe=de,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,Te,we,qe,Me,ne,_e,z.data)}G.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,K)}}function ot(G,z,ne){let _e=n.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(_e=n.TEXTURE_2D_ARRAY),z.isData3DTexture&&(_e=n.TEXTURE_3D);let me=et(G,z),Le=z.source;t.bindTexture(_e,G.__webglTexture,n.TEXTURE0+ne);let Re=i.get(Le);if(Le.version!==Re.__version||me===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Me=At.getPrimaries(At.workingColorSpace),Fe=z.colorSpace===js?null:At.getPrimaries(z.colorSpace),Je=z.colorSpace===js||Me===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment);let ue=x(z.image,!1,s.maxTextureSize);ue=Ie(z,ue);let K=r.convert(z.format,z.colorSpace),j=r.convert(z.type),oe=b(z.internalFormat,K,j,z.normalized,z.colorSpace,z.isVideoTexture);Ge(_e,z);let ee,ye=z.mipmaps,de=z.isVideoTexture!==!0,Te=Re.__version===void 0||me===!0,we=Le.dataReady,qe=A(z,ue);if(z.isDepthTexture)oe=_(z.format===$s,z.type),Te&&(de?t.texStorage2D(n.TEXTURE_2D,1,oe,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,oe,ue.width,ue.height,0,K,j,null));else if(z.isDataTexture)if(ye.length>0){de&&Te&&t.texStorage2D(n.TEXTURE_2D,qe,oe,ye[0].width,ye[0].height);for(let Me=0,Fe=ye.length;Me<Fe;Me++)ee=ye[Me],de?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ee.width,ee.height,K,j,ee.data):t.texImage2D(n.TEXTURE_2D,Me,oe,ee.width,ee.height,0,K,j,ee.data);z.generateMipmaps=!1}else de?(Te&&t.texStorage2D(n.TEXTURE_2D,qe,oe,ue.width,ue.height),we&&St(z,ue,K,j)):t.texImage2D(n.TEXTURE_2D,0,oe,ue.width,ue.height,0,K,j,ue.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){de&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,oe,ye[0].width,ye[0].height,ue.depth);for(let Me=0,Fe=ye.length;Me<Fe;Me++)if(ee=ye[Me],z.format!==qn)if(K!==null)if(de){if(we)if(z.layerUpdates.size>0){let Je=Ud(ee.width,ee.height,z.format,z.type);for(let Pe of z.layerUpdates){let st=ee.data.subarray(Pe*Je/ee.data.BYTES_PER_ELEMENT,(Pe+1)*Je/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Pe,ee.width,ee.height,1,K,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ee.width,ee.height,ue.depth,K,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,oe,ee.width,ee.height,ue.depth,0,ee.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ee.width,ee.height,ue.depth,K,j,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,oe,ee.width,ee.height,ue.depth,0,K,j,ee.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{de&&Te&&t.texStorage2D(n.TEXTURE_2D,qe,oe,ye[0].width,ye[0].height);for(let Me=0,Fe=ye.length;Me<Fe;Me++)ee=ye[Me],z.format!==qn?K!==null?de?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,ee.width,ee.height,K,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,oe,ee.width,ee.height,0,ee.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ee.width,ee.height,K,j,ee.data):t.texImage2D(n.TEXTURE_2D,Me,oe,ee.width,ee.height,0,K,j,ee.data)}else if(z.isDataArrayTexture)if(de){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,oe,ue.width,ue.height,ue.depth),we)if(z.layerUpdates.size>0){let Me=Ud(ue.width,ue.height,z.format,z.type);for(let Fe of z.layerUpdates){let Je=ue.data.subarray(Fe*Me/ue.data.BYTES_PER_ELEMENT,(Fe+1)*Me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,ue.width,ue.height,1,K,j,Je)}z.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,K,j,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,ue.width,ue.height,ue.depth,0,K,j,ue.data);else if(z.isData3DTexture)de?(Te&&t.texStorage3D(n.TEXTURE_3D,qe,oe,ue.width,ue.height,ue.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,K,j,ue.data)):t.texImage3D(n.TEXTURE_3D,0,oe,ue.width,ue.height,ue.depth,0,K,j,ue.data);else if(z.isFramebufferTexture){if(Te)if(de)t.texStorage2D(n.TEXTURE_2D,qe,oe,ue.width,ue.height);else{let Me=ue.width,Fe=ue.height;for(let Je=0;Je<qe;Je++)t.texImage2D(n.TEXTURE_2D,Je,oe,Me,Fe,0,K,j,null),Me>>=1,Fe>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in n){let Me=n.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ue.parentNode!==Me){Me.appendChild(ue),h.add(z),Me.onpaint=Fe=>{let Je=Fe.changedElements;for(let Pe of h)Je.includes(Pe.image)&&(Pe.needsUpdate=!0)},Me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{let Je=n.RGBA,Pe=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,Pe,st,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(de&&Te){let Me=We(ye[0]);t.texStorage2D(n.TEXTURE_2D,qe,oe,Me.width,Me.height)}for(let Me=0,Fe=ye.length;Me<Fe;Me++)ee=ye[Me],de?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,K,j,ee):t.texImage2D(n.TEXTURE_2D,Me,oe,K,j,ee);z.generateMipmaps=!1}else if(de){if(Te){let Me=We(ue);t.texStorage2D(n.TEXTURE_2D,qe,oe,Me.width,Me.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K,j,ue)}else t.texImage2D(n.TEXTURE_2D,0,oe,K,j,ue);M(z)&&z.mipmapsAutoUpdate===!0&&y(_e),Re.__version=Le.version,z.onUpdate&&z.onUpdate(z)}G.__version=z.version}function Ke(G,z,ne){if(z.image.length!==6)return;let _e=et(G,z),me=z.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ne);let Le=i.get(me);if(me.version!==Le.__version||_e===!0){t.activeTexture(n.TEXTURE0+ne);let Re=At.getPrimaries(At.workingColorSpace),he=z.colorSpace===js?null:At.getPrimaries(z.colorSpace),ue=z.colorSpace===js||Re===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let K=z.isCompressedTexture||z.image[0].isCompressedTexture,j=z.image[0]&&z.image[0].isDataTexture,oe=[];for(let Pe=0;Pe<6;Pe++)!K&&!j?oe[Pe]=x(z.image[Pe],!0,s.maxCubemapSize):oe[Pe]=j?z.image[Pe].image:z.image[Pe],oe[Pe]=Ie(z,oe[Pe]);let ee=oe[0],ye=r.convert(z.format,z.colorSpace),de=r.convert(z.type),Te=b(z.internalFormat,ye,de,z.normalized,z.colorSpace),we=z.isVideoTexture!==!0,qe=Le.__version===void 0||_e===!0,Me=me.dataReady,Fe=A(z,ee);Ge(n.TEXTURE_CUBE_MAP,z);let Je;if(z.isDepthTexture){if(Te=_(z.format===$s,z.type),qe)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,ee.width,ee.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,ee.width,ee.height,0,ye,de,null)}else if(K){we&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Te,ee.width,ee.height);for(let Pe=0;Pe<6;Pe++){Je=oe[Pe].mipmaps;for(let st=0;st<Je.length;st++){let it=Je[st];z.format!==qn?ye!==null?we?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,it.width,it.height,ye,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Te,it.width,it.height,0,it.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,it.width,it.height,ye,de,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Te,it.width,it.height,0,ye,de,it.data)}}}else{if(Je=z.mipmaps,we&&qe){Je.length>0&&Fe++;let Pe=We(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Te,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(j){we?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,oe[Pe].width,oe[Pe].height,ye,de,oe[Pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,oe[Pe].width,oe[Pe].height,0,ye,de,oe[Pe].data);for(let st=0;st<Je.length;st++){let vt=Je[st].image[Pe].image;we?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,vt.width,vt.height,ye,de,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Te,vt.width,vt.height,0,ye,de,vt.data)}}else{we?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ye,de,oe[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,ye,de,oe[Pe]);for(let st=0;st<Je.length;st++){let it=Je[st];we?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,ye,de,it.image[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Te,ye,de,it.image[Pe])}}}M(z)&&z.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Le.__version=me.version,z.onUpdate&&z.onUpdate(z)}G.__version=z.version}function yt(G,z,ne,_e,me,Le){let Re=r.convert(ne.format,ne.colorSpace),he=r.convert(ne.type),ue=b(ne.internalFormat,Re,he,ne.normalized,ne.colorSpace),K=i.get(z),j=i.get(ne);if(j.__renderTarget=z,!K.__hasExternalTextures){let oe=Math.max(1,z.width>>Le),ee=Math.max(1,z.height>>Le);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Le,ue,oe,ee,z.depth,0,Re,he,null):t.texImage2D(me,Le,ue,oe,ee,0,Re,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,G),ge(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,me,j.__webglTexture,0,Ue(z)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_e,me,j.__webglTexture,Le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(G,z,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,G),z.depthBuffer){let _e=z.depthTexture,me=_e&&_e.isDepthTexture?_e.type:null,Le=_(z.stencilBuffer,me),Re=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(z),Le,z.width,z.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(z),Le,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,Le,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,G)}else{let _e=z.textures;for(let me=0;me<_e.length;me++){let Le=_e[me],Re=r.convert(Le.format,Le.colorSpace),he=r.convert(Le.type),ue=b(Le.internalFormat,Re,he,Le.normalized,Le.colorSpace);ge(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(z),ue,z.width,z.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(z),ue,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,ue,z.width,z.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(G,z,ne){let _e=z.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,G),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(z.depthTexture);me.__renderTarget=z;let Le=_e?z.depthTexture.image[0]:z.depthTexture.image;(!me.__webglTexture||Le.width!==z.width||Le.height!==z.height)&&(Le.width=z.width,Le.height=z.height,z.depthTexture.needsUpdate=!0),_e?ie(z.depthTexture,0):q(z.depthTexture,0);let Re=me.__webglTexture,he=Ue(z),ue=_e?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,K=z.depthTexture.format===$s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(z.depthTexture.format===Hs)ge(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ue,Re,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,K,ue,Re,0);else if(z.depthTexture.format===$s)ge(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ue,Re,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,K,ue,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function X(G){let z=i.get(G),ne=G.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==G.depthTexture){let _e=G.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),_e){let me=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,_e.removeEventListener("dispose",me)};_e.addEventListener("dispose",me),z.__depthDisposeCallback=me}z.__boundDepthTexture=_e}if(G.depthTexture&&!z.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)wt(z.__webglFramebuffer[_e],G,_e);else G.texture.mipmaps.length>0?wt(z.__webglFramebuffer[0],G,0):wt(z.__webglFramebuffer,G,0);else if(ne){z.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[_e]),z.__webglDepthbuffer[_e]===void 0)z.__webglDepthbuffer[_e]=n.createRenderbuffer(),Ut(z.__webglDepthbuffer[_e],G,!1);else{let me=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=z.__webglDepthbuffer[_e];n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Le)}}else if(G.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=n.createRenderbuffer(),Ut(z.__webglDepthbuffer,G,!1);else{let me=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=z.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(G,z,ne){let _e=i.get(G);z!==void 0&&yt(_e.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&X(G)}function ce(G){let z=G.texture,ne=i.get(G),_e=i.get(z);G.addEventListener("dispose",R),L(G);let me=G.textures,Le=G.isWebGLCubeRenderTarget===!0,Re=me.length>1;if(Re||(_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture()),_e.__version=z.version,o.memory.textures++),Le){ne.__webglFramebuffer=[];for(let he=0;he<6;he++)if(z.mipmaps.length>0){ne.__webglFramebuffer[he]=[];for(let ue=0;ue<z.mipmaps.length;ue++)ne.__webglFramebuffer[he][ue]=n.createFramebuffer()}else ne.__webglFramebuffer[he]=n.createFramebuffer()}else{if(z.mipmaps.length>0){ne.__webglFramebuffer=[];for(let he=0;he<z.mipmaps.length;he++)ne.__webglFramebuffer[he]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Re)for(let he=0,ue=me.length;he<ue;he++){let K=i.get(me[he]);K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&ge(G)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let he=0;he<me.length;he++){let ue=me[he];ne.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[he]);let K=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),oe=b(ue.internalFormat,K,j,ue.normalized,ue.colorSpace,G.isXRRenderTarget===!0),ee=Ue(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,oe,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ne.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(ne.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Le){t.bindTexture(n.TEXTURE_CUBE_MAP,_e.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,z);for(let he=0;he<6;he++)if(z.mipmaps.length>0)for(let ue=0;ue<z.mipmaps.length;ue++)yt(ne.__webglFramebuffer[he][ue],G,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else yt(ne.__webglFramebuffer[he],G,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);M(z)?y(n.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let he=0,ue=me.length;he<ue;he++){let K=me[he],j=i.get(K),oe=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(oe=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),Ge(oe,K),yt(ne.__webglFramebuffer,G,K,n.COLOR_ATTACHMENT0+he,oe,0),M(K)&&y(oe)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(he=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,_e.__webglTexture),Ge(he,z),z.mipmaps.length>0)for(let ue=0;ue<z.mipmaps.length;ue++)yt(ne.__webglFramebuffer[ue],G,z,n.COLOR_ATTACHMENT0,he,ue);else yt(ne.__webglFramebuffer,G,z,n.COLOR_ATTACHMENT0,he,0);M(z)?y(he):z.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}G.depthBuffer&&X(G)}function W(G){let z=G.textures;for(let ne=0,_e=z.length;ne<_e;ne++){let me=z[ne];if(M(me)&&me.mipmapsAutoUpdate===!0){let Le=S(G),Re=i.get(me).__webglTexture;t.bindTexture(Le,Re),y(Le),t.unbindTexture()}}}let Ae=[];function ve(G){if(G.samples>0){if(ge(G)===!1){let z=G.textures,ne=G.width,_e=G.height,me=n.COLOR_BUFFER_BIT,Le=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(G),he=z.length>1;if(he)for(let K=0;K<z.length;K++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let K=0;K<z.length;K++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[K]);let j=i.get(z[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,me,n.NEAREST),l===!0&&(Ae.length=0,Ae.push(n.COLOR_ATTACHMENT0+K),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Ae.push(Le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let K=0;K<z.length;K++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,Re.__webglColorRenderbuffer[K]);let j=i.get(z[K]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,j,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let z=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[z])}}}function Ue(G){return Math.min(s.maxSamples,G.samples)}function ge(G){let z=i.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function je(G){let z=o.render.frame;u.get(G)!==z&&(u.set(G,z),G.update())}function Ie(G,z){let ne=G.colorSpace,_e=G.format,me=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ne!==Fr&&ne!==js&&(At.getTransfer(ne)===Wt?(_e!==qn||me!==Xn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",ne)),z}function We(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=C,this.getTextureUnits=F,this.setTextureUnits=P,this.setTexture2D=q,this.setTexture2DArray=Z,this.setTexture3D=J,this.setTextureCube=ie,this.rebindTextures=se,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ge,this.dispose=H}function L2(n,e){function t(i,s=js){let r,o=At.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===Yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_d)return n.BYTE;if(i===bd)return n.SHORT;if(i===Uo)return n.UNSIGNED_SHORT;if(i===qc)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===Ed)return n.ALPHA;if(i===Td)return n.RGB;if(i===qn)return n.RGBA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===vr)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===yr)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Ja||i===Qa||i===el||i===tl)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Qc||i===eu||i===tu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===su||i===ru||i===ou||i===nl||i===au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nu||i===iu)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===su)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ru)return r.COMPRESSED_R11_EAC;if(i===ou)return r.COMPRESSED_SIGNED_R11_EAC;if(i===nl)return r.COMPRESSED_RG11_EAC;if(i===au)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lu||i===cu||i===uu||i===hu||i===du||i===fu||i===pu||i===mu||i===gu||i===xu||i===vu||i===yu||i===Mu||i===_u)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mu)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_u)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bu||i===Su||i===wu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bu)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eu||i===Tu||i===il||i===Au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var D2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z2=`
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

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new lt({vertexShader:D2,fragmentShader:z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Kd,g={},x=t.getContextAttributes(),M=null,y=null,S=[],b=[],_=new be,A=null,L=null,E=new ri;E.viewport=new Ct;let I=new ri;I.viewport=new Ct;let R=[E,I],k=new Oc,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let q=S[$];return q===void 0&&(q=new To,S[$]=q),q.getTargetRaySpace()},this.getControllerGrip=function($){let q=S[$];return q===void 0&&(q=new To,S[$]=q),q.getGripSpace()},this.getHand=function($){let q=S[$];return q===void 0&&(q=new To,S[$]=q),q.getHandSpace()};function D($){let q=b.indexOf($.inputSource);if(q===-1)return;let Z=S[q];Z!==void 0&&(Z.update($.inputSource,$.frame,c||o),Z.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",w);for(let $=0;$<S.length;$++){let q=b[$];q!==null&&(b[$]=null,S[$].disconnect(q))}O=null,H=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(M),f=null,d=null,h=null,s=null,y=null,N.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",w),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,J=null,ie=null;x.depth&&(ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=x.stencil?$s:Hs,J=x.stencil?Hr:ss);let xe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new cn(d.textureWidth,d.textureHeight,{format:qn,type:Xn,depthTexture:new es(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cn(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),N.setContext(s),N.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function w($){for(let q=0;q<$.removed.length;q++){let Z=$.removed[q],J=b.indexOf(Z);J>=0&&(b[J]=null,S[J].disconnect(Z))}for(let q=0;q<$.added.length;q++){let Z=$.added[q],J=b.indexOf(Z);if(J===-1){for(let xe=0;xe<S.length;xe++)if(xe>=b.length){b.push(Z),J=xe;break}else if(b[xe]===null){b[xe]=Z,J=xe;break}if(J===-1)break}let ie=S[J];ie&&ie.connect(Z)}}function T($,q){q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let q=$.near,Z=$.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),k.near=I.near=E.near=q,k.far=I.far=E.far=Z,(O!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,H=k.far),k.layers.mask=$.layers.mask|6,E.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let J=$.parent,ie=k.cameras;T(k,J);for(let xe=0;xe<ie.length;xe++)T(ie[xe],J);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),C($,k,J)};function C($,q,Z){Z===null?$.matrix.copy(q.matrixWorld):($.matrix.copy(Z.matrixWorld),$.matrix.invert(),$.matrix.multiply(q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=mc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function($){return g[$]};let F=null;function P($,q){if(u=q.getViewerPose(c||o),p=q,u!==null){let Z=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let J=!1;Z.length!==k.cameras.length&&(k.cameras.length=0,J=!0);for(let Ce=0;Ce<Z.length;Ce++){let Ge=Z[Ce],et=null;if(f!==null)et=f.getViewport(Ge);else{let St=h.getViewSubImage(d,Ge);et=St.viewport,Ce===0&&(e.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(y))}let ct=R[Ce];ct===void 0&&(ct=new ri,ct.layers.enable(Ce),ct.viewport=new Ct,R[Ce]=ct),ct.matrix.fromArray(Ge.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ge.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(et.x,et.y,et.width,et.height),Ce===0&&(k.matrix.copy(ct.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),J===!0&&k.cameras.push(ct)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Ce=h.getDepthInformation(Z[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(ie&&ie.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Ce=0;Ce<Z.length;Ce++){let Ge=Z[Ce].camera;if(Ge){let et=g[Ge];et||(et=new Da,g[Ge]=et);let ct=h.getCameraImage(Ge);et.sourceTexture=ct}}}}for(let Z=0;Z<S.length;Z++){let J=b[Z],ie=S[Z];J!==null&&ie!==void 0&&ie.update(J,q,c||o)}F&&F($,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),p=null}let N=new $p;N.setAnimationLoop(P),this.setAnimationLoop=function($){F=$},this.dispose=function(){}}},N2=new ke,sm=new mt;sm.set(-1,0,0,0,1,0,0,0,1);function F2(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,zd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U2(n,e,t,i){let s={},r={};function o(x,M){let y=M.program;i.uniformBlockBinding(x,y,s[x.id])}function a(x,M){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let S=M.program;i.updateUBOMapping(x,S);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let M=n.createBuffer(),y=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let A=y[b];if(Array.isArray(A))for(let L=0,E=A.length;L<E;L++)u(A[L],b,L,S);else u(A,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,M,y,S){if(d(x,M,y,S)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let A=0;for(let L=0;L<_.length;L++){let E=_[L],I=v(E,!0);h(E,x.__data,A),A+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,x.__data)}}function h(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function d(x,M,y,S){let b=x.value,_=M+"_"+y;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let A=S[_],L=!1;for(let E=0;E<b.length;E++)f(b[E],A,E)===!0&&(L=!0);return L}return f(b,S,_)}function f(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let S=M[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){let M=x.uniforms,y=0,S=16;for(let _=0,A=M.length;_<A;_++){let L=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,I=L.length;E<I;E++){let R=L[E],k=Array.isArray(R.value)?R.value:[R.value],O=Array.isArray(M[_])||Array.isArray(R.value),H=y;for(let U=0,w=k.length;U<w;U++){let T=k[U],C=v(T,O),F=y%S,P=F%C.boundary,N=F+P;y+=P,N!==0&&S-N<C.storage&&(y+=S-N),U===0&&(H=y),y+=C.storage}let D=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new D((y-H)/Float32Array.BYTES_PER_ELEMENT),R.__offset=H}}let b=y%S;return b>0&&(y+=S-b),x.__size=y,x.__cache={},this}function v(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):at("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let M=x.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var O2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function B2(){return _s===null&&(_s=new oi(O2,16,16,yr,pn),_s.name="DFG_LUT",_s.minFilter=qt,_s.magFilter=qt,_s.wrapS=fi,_s.wrapT=fi,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Pu=class{constructor(e={}){let{canvas:t=mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Xn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Kc,Zc,jc]),g=new Set([Xn,ss,Uo,Hr,Yc,$c]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,b=null,_=[],A=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,R=null,k=null,O=null,H=null;this._outputColorSpace=wi;let D=0,U=0,w=null,T=-1,C=null,F=new Ct,P=new Ct,N=null,$=new ut(0),q=0,Z=t.width,J=t.height,ie=1,xe=null,ze=null,Ce=new Ct(0,0,Z,J),Ge=new Ct(0,0,Z,J),et=!1,ct=new Vs,St=new yc,ot=!1,Ke=!1,yt=new ke,Ut=new V,wt=new Ct,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ce(){return w===null?ie:1}let W=i;function Ae(B,Q){return t.getContext(B,Q)}let ve,Ue,ge,je,Ie,We,G,z,ne,_e,me,Le,Re,he,ue,K,j,oe,ee,ye,de,Te,we;try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),W===null){let Q="webgl2";if(W=Ae(Q,B),W===null)throw Ae(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(B){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),dt("WebGLRenderer: "+B.message),B}function qe(){ve=new Z_(W),ve.init(),de=new L2(W,ve),Ue=new B_(W,ve,e,de),ge=new I2(W,ve),Ue.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),k=W.createFramebuffer(),O=W.createFramebuffer(),H=W.createFramebuffer(),je=new Q_(W),Ie=new g2,We=new P2(W,ve,ge,Ie,Ue,de,je),G=new j_(E),z=new ty(W),Te=new U_(W,z),ne=new K_(W,z,je,Te),_e=new tb(W,ne,z,Te,je),oe=new eb(W,Ue,We),ue=new k_(Ie),me=new m2(E,G,ve,Ue,Te,ue),Le=new F2(E,Ie),Re=new v2,he=new w2(ve),j=new F_(E,G,ge,_e,p,l),K=new C2(E,_e,Ue),we=new U2(W,je,Ue,ge),ee=new O_(W,ve,je),ye=new J_(W,ve,je),je.programs=me.programs,E.capabilities=Ue,E.extensions=ve,E.properties=Ie,E.renderLists=Re,E.shadowMap=K,E.state=ge,E.info=je}v!==Xn&&(L=new ib(v,t.width,t.height,a,s,r));let Me=new Jd(E,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let B=ve.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=ve.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(B){B!==void 0&&(ie=B,this.setSize(Z,J,!1))},this.getSize=function(B){return B.set(Z,J)},this.setSize=function(B,Q,le=!0){if(Me.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=B,J=Q,t.width=Math.floor(B*ie),t.height=Math.floor(Q*ie),le===!0&&(t.style.width=B+"px",t.style.height=Q+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,B,Q)},this.getDrawingBufferSize=function(B){return B.set(Z*ie,J*ie).floor()},this.setDrawingBufferSize=function(B,Q,le){Z=B,J=Q,ie=le,t.width=Math.floor(B*le),t.height=Math.floor(Q*le),this.setViewport(0,0,B,Q)},this.setEffects=function(B){if(v===Xn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let Q=0;Q<B.length;Q++)if(B[Q].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(F)},this.getViewport=function(B){return B.copy(Ce)},this.setViewport=function(B,Q,le,re){B.isVector4?Ce.set(B.x,B.y,B.z,B.w):Ce.set(B,Q,le,re),ge.viewport(F.copy(Ce).multiplyScalar(ce()).round())},this.getScissor=function(B){return B.copy(Ge)},this.setScissor=function(B,Q,le,re){B.isVector4?Ge.set(B.x,B.y,B.z,B.w):Ge.set(B,Q,le,re),ge.scissor(P.copy(Ge).multiplyScalar(ce()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(B){ge.setScissorTest(et=B)},this.setOpaqueSort=function(B){xe=B},this.setTransparentSort=function(B){ze=B},this.getClearColor=function(B){return B.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(B=!0,Q=!0,le=!0){let re=0;if(B){let ae=!1;if(w!==null){let De=w.texture.format;ae=m.has(De)}if(ae){let De=w.texture.type,Ye=g.has(De),Ne=j.getClearColor(),Oe=j.getClearAlpha(),Y=Ne.r,te=Ne.g,pe=Ne.b;Ye?(x[0]=Y,x[1]=te,x[2]=pe,x[3]=Oe,W.clearBufferuiv(W.COLOR,0,x)):(M[0]=Y,M[1]=te,M[2]=pe,M[3]=Oe,W.clearBufferiv(W.COLOR,0,M))}else re|=W.COLOR_BUFFER_BIT}Q&&(re|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(re|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&W.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),R=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),j.dispose(),Re.dispose(),he.dispose(),We.dispose(),Ie.dispose(),G.dispose(),_e.dispose(),ne.dispose(),Te.dispose(),we.dispose(),me.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Mi),Me.removeEventListener("sessionend",_i),dn.stop()};function Fe(B){B.preventDefault(),Pd("WebGLRenderer: Context Lost."),I=!0}function Je(){Pd("WebGLRenderer: Context Restored."),I=!1;let B=je.autoReset,Q=K.enabled,le=K.autoUpdate,re=K.needsUpdate,ae=K.type;qe(),je.autoReset=B,K.enabled=Q,K.autoUpdate=le,K.needsUpdate=re,K.type=ae}function Pe(B){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function st(B){let Q=B.target;Q.removeEventListener("dispose",st),it(Q)}function it(B){vt(B),Ie.remove(B)}function vt(B){let Q=Ie.get(B).programs;Q!==void 0&&(Q.forEach(function(le){me.releaseProgram(le)}),B.isShaderMaterial&&me.releaseShaderCache(B))}this.renderBufferDirect=function(B,Q,le,re,ae,De){Q===null&&(Q=X);let Ye=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ne=zn(B,Q,le,re,ae);ge.setMaterial(re,Ye);let Oe=le.index,Y=1;if(re.wireframe===!0){if(Oe=ne.getWireframeAttribute(le),Oe===void 0)return;Y=2}let te=le.drawRange,pe=le.attributes.position,Ee=te.start*Y,Qe=(te.start+te.count)*Y;De!==null&&(Ee=Math.max(Ee,De.start*Y),Qe=Math.min(Qe,(De.start+De.count)*Y)),Oe!==null?(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Oe.count)):pe!=null&&(Ee=Math.max(Ee,0),Qe=Math.min(Qe,pe.count));let Lt=Qe-Ee;if(Lt<0||Lt===1/0)return;Te.setup(ae,re,Ne,le,Oe);let It,Pt=ee;if(Oe!==null&&(It=z.get(Oe),Pt=ye,Pt.setIndex(It)),ae.isMesh)re.wireframe===!0?(ge.setLineWidth(re.wireframeLinewidth*ce()),Pt.setMode(W.LINES)):Pt.setMode(W.TRIANGLES);else if(ae.isLine){let Cn=re.linewidth;Cn===void 0&&(Cn=1),ge.setLineWidth(Cn*ce()),ae.isLineSegments?Pt.setMode(W.LINES):ae.isLineLoop?Pt.setMode(W.LINE_LOOP):Pt.setMode(W.LINE_STRIP)}else ae.isPoints?Pt.setMode(W.POINTS):ae.isSprite&&Pt.setMode(W.TRIANGLES);if(ae.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Pt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Cn=ae._multiDrawStarts,Ze=ae._multiDrawCounts,In=ae._multiDrawCount,Ot=Oe?z.get(Oe).bytesPerElement:1,Ls=Ie.get(re).currentProgram.getUniforms();for(let $e=0;$e<In;$e++)Ls.setValue(W,"_gl_DrawID",$e),Pt.render(Cn[$e]/Ot,Ze[$e])}else if(ae.isInstancedMesh)Pt.renderInstances(Ee,Lt,ae.count);else if(le.isInstancedBufferGeometry){let Cn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ze=Math.min(le.instanceCount,Cn);Pt.renderInstances(Ee,Lt,Ze)}else Pt.render(Ee,Lt)};function Vn(B,Q,le,re){R!==null&&B.isNodeMaterial&&R.setObject(re,B),ot===!0&&ue.setState(B,le,!1),B.transparent===!0&&B.side===fn&&B.forceSinglePass===!1?(B.side=Wn,B.needsUpdate=!0,Ni(B,Q,re),B.side=ys,B.needsUpdate=!0,Ni(B,Q,re),B.side=fn):Ni(B,Q,re)}this.compile=function(B,Q,le=null){le===null&&(le=B),R!==null&&R.renderStart(B,Q,le),b=he.get(le),b.init(Q),A.push(b),le.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Q.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),B!==le&&B.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Q.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),Ke=this.localClippingEnabled,ot=ue.init(this.clippingPlanes,Ke),ot===!0&&ue.setGlobalState(this.clippingPlanes,Q),R!==null&&K.render(b.state.shadowsArray,le,Q);let re=new Set;return B.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let De=ae.material;if(De)if(Array.isArray(De))for(let Ye=0;Ye<De.length;Ye++){let Ne=De[Ye];Vn(Ne,le,Q,ae),re.add(Ne)}else Vn(De,le,Q,ae),re.add(De)}),b=A.pop(),R!==null&&R.renderEnd(),re},this.compileAsync=function(B,Q,le=null){let re=this.compile(B,Q,le);return new Promise(ae=>{function De(){if(re.forEach(function(Ye){let Oe=Ie.get(Ye).currentProgram;(Oe===void 0||Oe.isReady())&&re.delete(Ye)}),re.size===0){ae(B);return}setTimeout(De,10)}ve.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let di=null;function zi(B){di&&di(B)}function Mi(){dn.stop()}function _i(){dn.start()}let dn=new $p;dn.setAnimationLoop(zi),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(B){di=B,Me.setAnimationLoop(B),B===null?dn.stop():dn.start()},Me.addEventListener("sessionstart",Mi),Me.addEventListener("sessionend",_i),this.render=function(B,Q){if(Q!==void 0&&Q.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(B,Q);let le=Me.enabled===!0&&Me.isPresenting===!0,re=L!==null&&(w===null||le)&&L.begin(E,w);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Q),Q=Me.getCamera()),B.isScene===!0&&B.onBeforeRender(E,B,Q,w),b=he.get(B,A.length),b.init(Q),b.state.textureUnits=We.getTextureUnits(),A.push(b),yt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?St.setFromArrayCamera(Q):ct.setFromProjectionMatrix(yt,Ui,Q.reversedDepth),Ke=this.localClippingEnabled,ot=ue.init(this.clippingPlanes,Ke),S=Re.get(B,_.length),S.init(),_.push(S),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ye=E.xr.getDepthSensingMesh();Ye!==null&&Gt(Ye,Q,-1/0,E.sortObjects)}Gt(B,Q,0,E.sortObjects),S.finish(),R!==null&&R.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(xe,ze),se=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,se&&j.addToRenderList(S,B),this.info.autoReset===!0&&this.info.reset(),ot===!0&&ue.beginShadows();let ae=b.state.shadowsArray;if(K.render(ae,B,Q),ot===!0&&ue.endShadows(),(re&&L.hasRenderPass())===!1){let Ye=S.opaque,Ne=S.transmissive;if(b.setupLights(),Q.isArrayCamera){let Oe=Q.cameras;if(Ne.length>0)for(let Y=0,te=Oe.length;Y<te;Y++){let pe=Oe[Y];xn(Ye,Ne,B,pe)}se&&j.render(B);for(let Y=0,te=Oe.length;Y<te;Y++){let pe=Oe[Y];Kt(S,B,pe,pe.viewport)}}else Ne.length>0&&xn(Ye,Ne,B,Q),se&&j.render(B),Kt(S,B,Q)}w!==null&&U===0&&(We.updateMultisampleRenderTarget(w),We.updateRenderTargetMipmap(w)),re&&L.end(E),B.isScene===!0&&B.onAfterRender(E,B,Q),Te.resetDefaultState(),T=-1,C=null,A.pop(),A.length>0?(b=A[A.length-1],We.setTextureUnits(b.state.textureUnits),ot===!0&&ue.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,R!==null&&R.renderEnd()};function Gt(B,Q,le,re){if(B.visible===!1)return;if(B.layers.test(Q.layers)){if(B.isGroup)le=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(Q);else if(B.isLight)b.pushLight(B),B.castShadow&&b.pushShadow(B);else if(B.isSprite){let Ye=Q.isArrayCamera?St:ct;if(!B.frustumCulled||B.intersectsFrustum(Ye)){re&&wt.setFromMatrixPosition(B.matrixWorld).applyMatrix4(yt);let Ne=_e.update(B),Oe=B.material;Oe.visible&&S.push(B,Ne,Oe,le,wt.z,null,Q)}}else if(B.isMesh||B.isLine||B.isPoints){let Ye=Q.isArrayCamera?St:ct;if(!B.frustumCulled||B.intersectsFrustum(Ye)){let Ne=_e.update(B),Oe=B.material;if(re&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),wt.copy(B.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),wt.copy(Ne.boundingSphere.center)),wt.applyMatrix4(B.matrixWorld).applyMatrix4(yt)),Array.isArray(Oe)){let Y=Ne.groups;for(let te=0,pe=Y.length;te<pe;te++){let Ee=Y[te],Qe=Oe[Ee.materialIndex];Qe&&Qe.visible&&S.push(B,Ne,Qe,le,wt.z,Ee,Q)}}else Oe.visible&&S.push(B,Ne,Oe,le,wt.z,null,Q)}}}let De=B.children;for(let Ye=0,Ne=De.length;Ye<Ne;Ye++)Gt(De[Ye],Q,le,re)}function Kt(B,Q,le,re){let{opaque:ae,transmissive:De,transparent:Ye}=B;b.setupLightsView(le),ot===!0&&ue.setGlobalState(E.clippingPlanes,le),re&&ge.viewport(F.copy(re)),ae.length>0&&fs(ae,Q,le),De.length>0&&fs(De,Q,le),Ye.length>0&&fs(Ye,Q,le),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function xn(B,Q,le,re){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[re.id]===void 0){let Ee=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[re.id]=new cn(1,1,{generateMipmaps:!0,type:Ee?pn:Xn,minFilter:is,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let De=b.state.transmissionRenderTarget[re.id],Ye=re.viewport||F;De.setSize(Ye.z*E.transmissionResolutionScale,Ye.w*E.transmissionResolutionScale);let Ne=E.getRenderTarget(),Oe=E.getActiveCubeFace(),Y=E.getActiveMipmapLevel();E.setRenderTarget(De),E.getClearColor($),q=E.getClearAlpha(),q<1&&E.setClearColor(16777215,.5),E.clear(),se&&j.render(le);let te=E.toneMapping;E.toneMapping=Ms;let pe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),b.setupLightsView(re),ot===!0&&ue.setGlobalState(E.clippingPlanes,re),fs(B,le,re),We.updateMultisampleRenderTarget(De),We.updateRenderTargetMipmap(De),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Qe=0,Lt=Q.length;Qe<Lt;Qe++){let It=Q[Qe],{object:Pt,geometry:Cn,material:Ze,group:In}=It;if(Ze.side===fn&&Pt.layers.test(re.layers)){let Ot=Ze.side;Ze.side=Wn,Ze.needsUpdate=!0,rr(Pt,le,re,Cn,Ze,In),Ze.side=Ot,Ze.needsUpdate=!0,Ee=!0}}Ee===!0&&(We.updateMultisampleRenderTarget(De),We.updateRenderTargetMipmap(De))}E.setRenderTarget(Ne,Oe,Y),E.setClearColor($,q),pe!==void 0&&(re.viewport=pe),E.toneMapping=te}function fs(B,Q,le){let re=Q.isScene===!0?Q.overrideMaterial:null;for(let ae=0,De=B.length;ae<De;ae++){let Ye=B[ae],{object:Ne,geometry:Oe,group:Y}=Ye,te=Ye.material;te.allowOverride===!0&&re!==null&&(te=re),Ne.layers.test(le.layers)&&rr(Ne,Q,le,Oe,te,Y)}}function rr(B,Q,le,re,ae,De){R!==null&&ae.isNodeMaterial&&R.setObject(B,ae),B.onBeforeRender(E,Q,le,re,ae,De),B.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ae.onBeforeRender(E,Q,le,re,B,De),ae.transparent===!0&&ae.side===fn&&ae.forceSinglePass===!1?(ae.side=Wn,ae.needsUpdate=!0,E.renderBufferDirect(le,Q,re,ae,B,De),ae.side=ys,ae.needsUpdate=!0,E.renderBufferDirect(le,Q,re,ae,B,De),ae.side=fn):E.renderBufferDirect(le,Q,re,ae,B,De),B.onAfterRender(E,Q,le,re,ae,De)}function or(B){let Q=0;for(let le of B)le.texture!==null&&Q++;return Q}function Ni(B,Q,le){Q.isScene!==!0&&(Q=X);let re=Ie.get(B),ae=b.state.lights,De=b.state.shadowsArray,Ye=ae.state.version,Ne=me.getParameters(B,ae.state,De,Q,le,b.state.lightProbeGridArray),Oe=me.getProgramCacheKey(Ne),Y=re.programs;re.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?Q.environment:null,re.fog=Q.fog;let te=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;re.envMap=G.get(B.envMap||re.environment,te),re.envMapRotation=re.environment!==null&&B.envMap===null?Q.environmentRotation:B.envMapRotation,Y===void 0&&(B.addEventListener("dispose",st),Y=new Map,re.programs=Y,re.programVariants=new Map);let pe=Y.get(Oe);if(pe!==void 0){if(re.currentProgram===pe&&re.lightsStateVersion===Ye)return no(B,Ne),pe}else Ne.uniforms=me.getUniforms(B),R!==null&&B.isNodeMaterial&&R.build(B,le,Ne),B.onBeforeCompile(Ne,E),pe=me.acquireProgram(Ne,Oe),Y.set(Oe,pe),re.uniforms=Ne.uniforms;let Ee=re.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ee.clippingPlanes=ue.uniform),no(B,Ne),re.needsLights=io(B),re.lightsStateVersion=Ye,re.needsLights&&(Ee.ambientLightColor.value=ae.state.ambient,Ee.lightProbe.value=ae.state.probe,Ee.sunLights.value=ae.state.sun,Ee.sunLightShadows.value=ae.state.sunShadow,Ee.directionalLights.value=ae.state.directional,Ee.directionalLightShadows.value=ae.state.directionalShadow,Ee.spotLights.value=ae.state.spot,Ee.spotLightShadows.value=ae.state.spotShadow,Ee.rectAreaLights.value=ae.state.rectArea,Ee.ltc_1.value=ae.state.rectAreaLTC1,Ee.ltc_2.value=ae.state.rectAreaLTC2,Ee.pointLights.value=ae.state.point,Ee.pointLightShadows.value=ae.state.pointShadow,Ee.hemisphereLights.value=ae.state.hemi,Ee.sunShadowMatrix.value=ae.state.sunShadowMatrix,Ee.sunShadowCascade.value=ae.state.sunShadowCascade,Ee.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ee.spotLightMatrix.value=ae.state.spotLightMatrix,Ee.spotLightMap.value=ae.state.spotLightMap,Ee.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=or(b.state.lightProbeGridArray),re.currentProgram=pe,re.uniformsList=null,pe}function vn(B,Q,le,re,ae){let De=Ie.get(B),Ye=De.currentProgram.id+","+re+","+ae,Ne=De.programVariants.get(Ye);return Ne===void 0?(Ne=Ni(B,Q,le),De.programVariants.set(Ye,Ne)):(De.currentProgram=Ne,De.uniformsList=null,De.outputColorSpace=re,De.toneMapping=ae),Ne}function to(B){if(B.uniformsList===null){let Q=B.currentProgram.getUniforms();B.uniformsList=Oo.seqWithValue(Q.seq,B.uniforms)}return B.uniformsList}function no(B,Q){let le=Ie.get(B);le.outputColorSpace=Q.outputColorSpace,le.batching=Q.batching,le.batchingColor=Q.batchingColor,le.instancing=Q.instancing,le.instancingColor=Q.instancingColor,le.instancingMorph=Q.instancingMorph,le.skinning=Q.skinning,le.morphTargets=Q.morphTargets,le.morphNormals=Q.morphNormals,le.morphColors=Q.morphColors,le.morphTargetsCount=Q.morphTargetsCount,le.numClippingPlanes=Q.numClippingPlanes,le.numIntersection=Q.numClipIntersection,le.vertexAlphas=Q.vertexAlphas,le.vertexTangents=Q.vertexTangents,le.toneMapping=Q.toneMapping}function zn(B,Q,le,re,ae){Q.isScene!==!0&&(Q=X),We.resetTextureUnits();let De=Q.fog,Ye=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Q.environment:null,Ne=w===null?E.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:At.workingColorSpace,Oe=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Y=G.get(re.envMap||Ye,Oe),te=re.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pe=!!le.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ee=!!le.morphAttributes.position,Qe=!!le.morphAttributes.normal,Lt=!!le.morphAttributes.color,It=Ms;re.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(It=E.toneMapping);let Pt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Cn=Pt!==void 0?Pt.length:0,Ze=Ie.get(re),In=b.state.lights;if(ot===!0&&(Ke===!0||B!==C)){let an=B===C&&re.id===T;ue.setState(re,B,an)}let Ot=!1,Ls=!1;re.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==In.state.version||ae.isBatchedMesh&&Ze.batching===!1||!ae.isBatchedMesh&&Ze.batching===!0||ae.isBatchedMesh&&Ze.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ze.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ze.instancing===!1||!ae.isInstancedMesh&&Ze.instancing===!0||ae.isSkinnedMesh&&Ze.skinning===!1||!ae.isSkinnedMesh&&Ze.skinning===!0||ae.isInstancedMesh&&Ze.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ze.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ze.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ze.instancingMorph===!1&&ae.morphTexture!==null||Ze.envMap!==Y||re.fog===!0&&Ze.fog!==De||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ue.numPlanes||Ze.numIntersection!==ue.numIntersection)||Ze.vertexAlphas!==te||Ze.vertexTangents!==pe||Ze.morphTargets!==Ee||Ze.morphNormals!==Qe||Ze.morphColors!==Lt||Ze.morphTargetsCount!==Cn||Ze.numLightProbeGrids!==or(b.state.lightProbeGridArray)?Ot=!0:(Ze.outputColorSpace!==Ne||Ze.toneMapping!==It)&&(Ls=!0):(Ot=!0,Ze.__version=re.version);let $e=Ze.currentProgram;(Ot===!0||Ls===!0)&&($e=Ls===!0?vn(re,Q,ae,Ne,It):Ni(re,Q,ae),R&&re.isNodeMaterial&&R.onUpdateProgram(re,$e,Ze));let yn=!1,Mn=!1,ps=!1,Bt=$e.getUniforms(),Gn=Ze.uniforms;if(ge.useProgram($e.program)&&(yn=!0,Mn=!0,ps=!0),re.id!==T&&(T=re.id,Mn=!0),yn||C!==B){ge.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Bt.setValue(W,"projectionMatrix",B.projectionMatrix),Bt.setValue(W,"viewMatrix",B.matrixWorldInverse);let Nn=Bt.map.cameraPosition;Nn!==void 0&&Nn.setValue(W,Ut.setFromMatrixPosition(B.matrixWorld)),Ue.logarithmicDepthBuffer&&Bt.setValue(W,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Bt.setValue(W,"isOrthographic",B.isOrthographicCamera===!0),C!==B&&(C=B,Mn=!0,ps=!0)}if(Ze.needsLights&&(In.state.sunShadowMap.length>0&&Bt.setValue(W,"sunShadowMap",In.state.sunShadowMap,We),In.state.directionalShadowMap.length>0&&Bt.setValue(W,"directionalShadowMap",In.state.directionalShadowMap,We),In.state.spotShadowMap.length>0&&Bt.setValue(W,"spotShadowMap",In.state.spotShadowMap,We),In.state.pointShadowMap.length>0&&Bt.setValue(W,"pointShadowMap",In.state.pointShadowMap,We)),ae.isSkinnedMesh){Bt.setOptional(W,ae,"bindMatrix"),Bt.setOptional(W,ae,"bindMatrixInverse");let an=ae.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Bt.setValue(W,"boneTexture",an.boneTexture,We))}ae.isBatchedMesh&&(Bt.setOptional(W,ae,"batchingTexture"),Bt.setValue(W,"batchingTexture",ae._matricesTexture,We),Bt.setOptional(W,ae,"batchingIdTexture"),Bt.setValue(W,"batchingIdTexture",ae._indirectTexture,We),Bt.setOptional(W,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Bt.setValue(W,"batchingColorTexture",ae._colorsTexture,We));let $i=le.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&oe.update(ae,le,$e),(Mn||Ze.receiveShadow!==ae.receiveShadow)&&(Ze.receiveShadow=ae.receiveShadow,Bt.setValue(W,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Q.environment!==null&&(Gn.envMapIntensity.value=Q.environmentIntensity),Gn.dfgLUT!==void 0&&(Gn.dfgLUT.value=B2()),Mn){if(Bt.setValue(W,"toneMappingExposure",E.toneMappingExposure),Ze.needsLights&&Pl(Gn,ps),De&&re.fog===!0&&Le.refreshFogUniforms(Gn,De),Le.refreshMaterialUniforms(Gn,re,ie,J,b.state.transmissionRenderTarget[B.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let an=y,Nn=0;for(let Ds of b.state.lightProbeGridArray)Ds.texture!==null&&(an.textures[Nn]=Ds.texture,an.min[Nn]=Ds.boundingBox.min,an.max[Nn]=Ds.boundingBox.max,an.resolution[Nn]=Ds.resolution,Nn++);for(let Ds in an)an[Ds].length=Nn;Gn.probesSH.value=an.textures,Gn.probesMin.value=an.min,Gn.probesMax.value=an.max,Gn.probesResolution.value=an.resolution}Oo.upload(W,to(Ze),Gn,We)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Oo.upload(W,to(Ze),Gn,We),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Bt.setValue(W,"center",ae.center),Bt.setValue(W,"modelViewMatrix",ae.modelViewMatrix),Bt.setValue(W,"normalMatrix",ae.normalMatrix),Bt.setValue(W,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let an=re.uniformsGroups;for(let Nn=0,Ds=an.length;Nn<Ds;Nn++){let n0=an[Nn];we.update(n0,$e),we.bind(n0,$e)}}return $e}function Pl(B,Q){B.ambientLightColor.needsUpdate=Q,B.lightProbe.needsUpdate=Q,B.sunLights.needsUpdate=Q,B.sunLightShadows.needsUpdate=Q,B.directionalLights.needsUpdate=Q,B.directionalLightShadows.needsUpdate=Q,B.pointLights.needsUpdate=Q,B.pointLightShadows.needsUpdate=Q,B.spotLights.needsUpdate=Q,B.spotLightShadows.needsUpdate=Q,B.rectAreaLights.needsUpdate=Q,B.hemisphereLights.needsUpdate=Q}function io(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(B,Q,le){let re=Ie.get(B);re.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ie.get(B.texture).__webglTexture=Q,Ie.get(B.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:le,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,Q){let le=Ie.get(B);le.__webglFramebuffer=Q,le.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(B,Q=0,le=0){w=B,D=Q,U=le;let re=null,ae=!1,De=!1;if(B){let Ne=Ie.get(B);if(Ne.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(W.FRAMEBUFFER,Ne.__webglFramebuffer),F.copy(B.viewport),P.copy(B.scissor),N=B.scissorTest,ge.viewport(F),ge.scissor(P),ge.setScissorTest(N),T=-1;return}else if(Ne.__webglFramebuffer===void 0)We.setupRenderTarget(B);else if(Ne.__hasExternalTextures)We.rebindTextures(B,Ie.get(B.texture).__webglTexture,Ie.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let te=B.depthTexture;if(Ne.__boundDepthTexture!==te){if(te!==null&&Ie.has(te)&&(B.width!==te.image.width||B.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(B)}}let Oe=B.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(De=!0);let Y=Ie.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Y[Q])?re=Y[Q][le]:re=Y[Q],ae=!0):B.samples>0&&We.useMultisampledRTT(B)===!1?re=Ie.get(B).__webglMultisampledFramebuffer:Array.isArray(Y)?re=Y[le]:re=Y,F.copy(B.viewport),P.copy(B.scissor),N=B.scissorTest}else F.copy(Ce).multiplyScalar(ie).floor(),P.copy(Ge).multiplyScalar(ie).floor(),N=et;if(le!==0&&(re=k),ge.bindFramebuffer(W.FRAMEBUFFER,re)&&ge.drawBuffers(B,re),ge.viewport(F),ge.scissor(P),ge.setScissorTest(N),ae){let Ne=Ie.get(B.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne.__webglTexture,le)}else if(De){let Ne=Q;for(let Oe=0;Oe<B.textures.length;Oe++){let Y=Ie.get(B.textures[Oe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Oe,Y.__webglTexture,le,Ne)}}else if(B!==null&&le!==0){let Ne=Ie.get(B.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ne.__webglTexture,le)}T=-1};function so(B){let Q=Ie.get(B);return(Q.__readFormat!==B.format||Q.__readType!==B.type)&&(Q.__readFormat=B.format,Q.__readType=B.type,Q.__formatReadable=Ue.textureFormatReadable(B.format),Q.__typeReadable=Ue.textureTypeReadable(B.type)),Q}this.readRenderTargetPixels=function(B,Q,le,re,ae,De,Ye,Ne=0){if(!(B&&B.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ie.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ye!==void 0&&(Oe=Oe[Ye],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){ge.bindFramebuffer(W.FRAMEBUFFER,Oe);try{let Y=B.textures[Ne],te=Y.format,pe=Y.type;B.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ne);let Ee=so(Y);if(Ee.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=B.width-re&&le>=0&&le<=B.height-ae&&W.readPixels(Q,le,re,ae,de.convert(te),de.convert(pe),De)}finally{let Y=w!==null?Ie.get(w).__webglFramebuffer:null;ge.bindFramebuffer(W.FRAMEBUFFER,Y)}}},this.readRenderTargetPixelsAsync=async function(B,Q,le,re,ae,De,Ye,Ne=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ie.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ye!==void 0&&(Oe=Oe[Ye],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(Q>=0&&Q<=B.width-re&&le>=0&&le<=B.height-ae){ge.bindFramebuffer(W.FRAMEBUFFER,Oe);let Y=B.textures[Ne],te=Y.format,pe=Y.type;B.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ne);let Ee=so(Y);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Qe),W.bufferData(W.PIXEL_PACK_BUFFER,De.byteLength,W.STREAM_READ),W.readPixels(Q,le,re,ae,de.convert(te),de.convert(pe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Lt=w!==null?Ie.get(w).__webglFramebuffer:null;ge.bindFramebuffer(W.FRAMEBUFFER,Lt);let It=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await xp(W,It,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Qe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,De),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Qe),W.deleteSync(It),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,Q=null,le=0){let re=Math.pow(2,-le),ae=Math.floor(B.image.width*re),De=Math.floor(B.image.height*re),Ye=Q!==null?Q.x:0,Ne=Q!==null?Q.y:0;We.setTexture2D(B,0),W.copyTexSubImage2D(W.TEXTURE_2D,le,0,0,Ye,Ne,ae,De),ge.unbindTexture()},this.copyTextureToTexture=function(B,Q,le=null,re=null,ae=0,De=0){let Ye,Ne,Oe,Y,te,pe,Ee,Qe,Lt,It=B.isCompressedTexture?B.mipmaps[De]:B.image;if(le!==null)Ye=le.max.x-le.min.x,Ne=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,Y=le.min.x,te=le.min.y,pe=le.isBox3?le.min.z:0;else{let Bt=Math.pow(2,-ae);Ye=Math.floor(It.width*Bt),Ne=Math.floor(It.height*Bt),B.isDataArrayTexture?Oe=It.depth:B.isData3DTexture?Oe=Math.floor(It.depth*Bt):Oe=1,Y=0,te=0,pe=0}re!==null?(Ee=re.x,Qe=re.y,Lt=re.z):(Ee=0,Qe=0,Lt=0);let Pt=de.convert(Q.format),Cn=de.convert(Q.type),Ze;Q.isData3DTexture?(We.setTexture3D(Q,0),Ze=W.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(We.setTexture2DArray(Q,0),Ze=W.TEXTURE_2D_ARRAY):(We.setTexture2D(Q,0),Ze=W.TEXTURE_2D),ge.activeTexture(W.TEXTURE0),ge.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Q.flipY),ge.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),ge.pixelStorei(W.UNPACK_ALIGNMENT,Q.unpackAlignment);let In=ge.getParameter(W.UNPACK_ROW_LENGTH),Ot=ge.getParameter(W.UNPACK_IMAGE_HEIGHT),Ls=ge.getParameter(W.UNPACK_SKIP_PIXELS),$e=ge.getParameter(W.UNPACK_SKIP_ROWS),yn=ge.getParameter(W.UNPACK_SKIP_IMAGES);ge.pixelStorei(W.UNPACK_ROW_LENGTH,It.width),ge.pixelStorei(W.UNPACK_IMAGE_HEIGHT,It.height),ge.pixelStorei(W.UNPACK_SKIP_PIXELS,Y),ge.pixelStorei(W.UNPACK_SKIP_ROWS,te),ge.pixelStorei(W.UNPACK_SKIP_IMAGES,pe);let Mn=B.isDataArrayTexture||B.isData3DTexture,ps=Q.isDataArrayTexture||Q.isData3DTexture;if(B.isDepthTexture){let Bt=Ie.get(B),Gn=Ie.get(Q),$i=Ie.get(Bt.__renderTarget),an=Ie.get(Gn.__renderTarget);ge.bindFramebuffer(W.READ_FRAMEBUFFER,$i.__webglFramebuffer),ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Nn=0;Nn<Oe;Nn++)Mn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,ae,pe+Nn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(Q).__webglTexture,De,Lt+Nn)),W.blitFramebuffer(Y,te,Y+Ye,te+Ne,Ee,Qe,Ee+Ye,Qe+Ne,W.DEPTH_BUFFER_BIT,W.NEAREST);ge.bindFramebuffer(W.READ_FRAMEBUFFER,null),ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ae!==0||B.isRenderTargetTexture||Ie.has(B)){let Bt=Ie.get(B),Gn=Ie.get(Q);ge.bindFramebuffer(W.READ_FRAMEBUFFER,O),ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,H);for(let $i=0;$i<Oe;$i++)Mn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.__webglTexture,ae,pe+$i):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Bt.__webglTexture,ae),ps?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Gn.__webglTexture,De,Lt+$i):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Gn.__webglTexture,De),ae!==0?W.blitFramebuffer(Y,te,Y+Ye,te+Ne,Ee,Qe,Ee+Ye,Qe+Ne,W.COLOR_BUFFER_BIT,W.NEAREST):ps?W.copyTexSubImage3D(Ze,De,Ee,Qe,Lt+$i,Y,te,Ye,Ne):W.copyTexSubImage2D(Ze,De,Ee,Qe,Y,te,Ye,Ne);ge.bindFramebuffer(W.READ_FRAMEBUFFER,null),ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ps?B.isDataTexture||B.isData3DTexture?W.texSubImage3D(Ze,De,Ee,Qe,Lt,Ye,Ne,Oe,Pt,Cn,It.data):Q.isCompressedArrayTexture?W.compressedTexSubImage3D(Ze,De,Ee,Qe,Lt,Ye,Ne,Oe,Pt,It.data):W.texSubImage3D(Ze,De,Ee,Qe,Lt,Ye,Ne,Oe,Pt,Cn,It):B.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,De,Ee,Qe,Ye,Ne,Pt,Cn,It.data):B.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,De,Ee,Qe,It.width,It.height,Pt,It.data):W.texSubImage2D(W.TEXTURE_2D,De,Ee,Qe,Ye,Ne,Pt,Cn,It);ge.pixelStorei(W.UNPACK_ROW_LENGTH,In),ge.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ot),ge.pixelStorei(W.UNPACK_SKIP_PIXELS,Ls),ge.pixelStorei(W.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(W.UNPACK_SKIP_IMAGES,yn),De===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&W.generateMipmap(Ze),ge.unbindTexture()},this.initRenderTarget=function(B){Ie.get(B).__webglFramebuffer===void 0&&We.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?We.setTextureCube(B,0):B.isData3DTexture?We.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?We.setTexture2DArray(B,0):We.setTexture2D(B,0),ge.unbindTexture()},this.resetState=function(){D=0,U=0,w=null,ge.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Ve={x:230,z:-210,height:180,craterRadius:45,lavaLevel:150},ko=960,rm={angle:-2.75},Ss={x:128,z:-88,poolX:116,poolZ:-70},Ho={x:300,z:-300},Yn={cascade:{x:122,z:-80,clear:22},crique:{x:-490,z:-203,clear:26},cratere:{x:230,z:-165,clear:30},ruines:{x:300,z:60,clear:20},baobabgeant:{x:-214,z:90,clear:16},epave:{x:-248,z:341,clear:18},pointe:{x:-124,z:-532,clear:18},sources:{x:300,z:-300,clear:18}},Bi=[{id:"cascade",x:116,z:-70,r:9,level:49.5,depth:1.3},{id:"source1",x:300,z:-300,r:4,level:107.2,depth:.9},{id:"source2",x:311.3,z:-292.6,r:4,level:106.2,depth:.9},{id:"source3",x:324.7,z:-290.7,r:4,level:105.2,depth:.9}],Vo=[{id:"ruines",x:300,z:60,r:13,level:18.5}],zu={bas:{pixelRatio:2,grassRadius:24,grassCount:12e3,densityMul:.5,oceanRes:128,lodMul:.6,shadow:null,leafFx:0,lodFade:!1},moyen:{pixelRatio:2.5,grassRadius:36,grassCount:3e4,densityMul:.8,oceanRes:192,lodMul:1,shadow:{size:1024,radius:40},leafFx:1},haut:{pixelRatio:3,grassRadius:64,grassCount:9e4,densityMul:1,oceanRes:256,lodMul:1.8,shadow:{size:2048,radius:60},leafFx:1}},Qd=["bas","moyen","haut"];function ht(n){let e=n>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ef=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],k2=.5*(Math.sqrt(3)-1),cl=(3-Math.sqrt(3))/6;function ki(n){let e=ht(n),t=new Uint8Array(256);for(let s=0;s<256;s++)t[s]=s;for(let s=255;s>0;s--){let r=Math.floor(e()*(s+1)),o=t[s];t[s]=t[r],t[r]=o}let i=new Uint8Array(512);for(let s=0;s<512;s++)i[s]=t[s&255];return function(r,o){let a=(r+o)*k2,l=Math.floor(r+a),c=Math.floor(o+a),u=(l+c)*cl,h=r-(l-u),d=o-(c-u),f=h>d?1:0,p=h>d?0:1,v=h-f+cl,m=d-p+cl,g=h-1+2*cl,x=d-1+2*cl,M=l&255,y=c&255,S=0,b=.5-h*h-d*d;if(b>0){let E=ef[i[M+i[y]]&7];b*=b,S+=b*b*(E[0]*h+E[1]*d)}let _=.5-v*v-m*m;if(_>0){let E=ef[i[M+f+i[y+p]]&7];_*=_,S+=_*_*(E[0]*v+E[1]*m)}let A=.5-g*g-x*x;if(A>0){let E=ef[i[M+1+i[y+1]]&7];A*=A,S+=A*A*(E[0]*g+E[1]*x)}let L=70*S;return L>1?1:L<-1?-1:L}}function Go(n,e,t,i=5,s=2,r=.5){let o=0,a=1,l=1,c=0;for(let u=0;u<i;u++)o+=a*n(e*l,t*l),c+=a,a*=r,l*=s;return o/c}var om=Math.PI*2,H2=(n,e)=>{let t=n-e;for(;t>Math.PI;)t-=om;for(;t<-Math.PI;)t+=om;return t},am=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},tf=[{a:-2.55,len:205,w0:6,w1:17,ph:.3},{a:-1.45,len:145,w0:5,w1:14,ph:1.9},{a:.25,len:190,w0:6.5,w1:18,ph:3.1},{a:1.02,len:150,w0:5,w1:13,ph:4.4},{a:2.95,len:150,w0:6,w1:19,ph:5.2}],V2=Ve.craterRadius+245;function G2(n,e){let t=e-Ve.craterRadius;return n.a+(.12*Math.sin(t/38+n.ph)+.06*Math.sin(t/17+n.ph*2))*Math.min(1,t/40)}function ws(n,e){let t=n-Ve.x,i=e-Ve.z,s=Math.hypot(t,i),r={m:0,u:1};if(s<Ve.craterRadius||s>V2)return r;let o=Math.atan2(i,t);for(let a of tf){let l=(s-Ve.craterRadius)/a.len;if(l>1.15)continue;let c=s-Ve.craterRadius,u=(a.w0+(a.w1-a.w0)*Math.min(1,l))*(1+.35*am(.75,1,l))*(1+.22*Math.sin(c/21+a.ph*3)+.1*Math.sin(c/7.3+a.ph)),h=Math.abs(H2(o,G2(a,s)))*s,d=Math.max(0,l-1)*a.len,f=Math.hypot(h,d),p=1-am(u*.7,u,f);p>r.m&&(r.m=p,r.u=Math.min(1,l))}return r}function lm(n,e){let{m:t}=ws(n,e);return t<=0?0:.9*t+.6*Math.sin(Math.PI*t)**2}function ul(){let n=0;for(;n<1&&Ve.height-42*(1-n*n)*(1-n*n*.3)<Ve.lavaLevel;)n+=.002;return n*Ve.craterRadius}var Nu=(()=>{let n=ul(),e=[];for(let t=0;t<6;t++){let i=.7+t*1.1,s=n+7+t%3*2.5;e.push({x:Ve.x+Math.cos(i)*s,z:Ve.z+Math.sin(i)*s})}return e})();var X2=ki(1337),q2=ki(1338),Y2=ki(1339),cm=ki(1340),$2=ki(1341),gi=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Es=(n,e,t)=>n+(e-n)*t;function j2(n,e,t){let i=Math.max(t-Math.abs(n-e),0)/t;return Math.max(n,e)+i*i*t*.25}function Z2(n,e){let t=n-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Ts(n,e){let t=Math.hypot(n,e)+1e-6,i=Math.atan2(e,n),s=gi(.35,.85,e/t),r=gi(.35,.8,-e/t),o=Math.exp(-((Z2(i,rm.angle)/.055)**2)),a=565+70*Go(X2,Math.cos(i)*1.6+3,Math.sin(i)*1.6+3,4);a*=1-.22*s,a-=38*o;let l=t-a;return{r:t,theta:i,south:s,north:r,cove:o,R:a,dc:l,d:t/a}}function K2(n,e){let t=Math.hypot(n-Ve.x,e-Ve.z),i=Ve.craterRadius,s=Ve.height;if(t<i){let l=t/i;return s-42*(1-l*l)*(1-l*l*.3)}let r=Math.min(1,(t-i)/(400-i)),o=Math.atan2(e-Ve.z,n-Ve.x),a=-7*Math.abs($2(Math.cos(o)*4+t*.004,Math.sin(o)*4))*gi(i+5,i+60,t)*(1-r);return s*Math.pow(1-r,2.3)-90*r*r*r+a}function hl(n,e){let t=Ts(n,e),i;if(t.dc<0){let s=-t.dc;i=26*(1-Math.exp(-s/155));let r=Go(q2,n/230,e/230,4);i+=Math.max(-4,34*(r+.15))*gi(30,200,s);let o=t.north*(1-t.cove);i+=o*24*gi(0,9,s)*(.8+.4*cm(n/60,e/60))}else{let s=-42*(1-Math.exp(-t.dc/55)),r=-.4-3.4*gi(0,45,t.dc);r=Es(r,-.35,gi(118,140,t.dc)*(1-gi(150,172,t.dc))),r=Es(r,s,gi(160,230,t.dc)),i=Es(s,r,t.south),t.north>.2&&(i=Math.min(i,Es(i,-8-t.dc*.2,t.north*gi(0,6,t.dc))))}return i+=.6*cm(n/22,e/22)*gi(1,6,i),i=j2(i,K2(n,e),18),i+=lm(n,e),Q2(i,n,e)}var J2=[...Bi].sort((n,e)=>n.level-e.level),nf=2.5,um=6;function Q2(n,e,t){for(let i of Vo){let s=Math.hypot(e-i.x,t-i.z);s<i.r+12&&(n=Es(i.level,n,gi(i.r,i.r+12,s)))}for(let i of J2){let s=Math.hypot(e-i.x,t-i.z);if(s>=i.r+nf+um)continue;let r=i.level-i.depth*Math.max(0,1-(s/i.r)**2),o=Es(r,i.level+.5,gi(i.r-.8,i.r+.6,s));n=Es(o,n,gi(i.r+nf,i.r+nf+um,s))}return n}function dl(n,e){let t=.5+.48*(n/520)+.1*(e/520)+.34*Go(Y2,n/210,e/210,4);return Math.min(1,Math.max(0,t))}function xi(n,e,t=hl(n,e)){let i=Ts(n,e);if(t<0)return i.south>.5&&i.dc<165?"lagon":"ocean";let s=Math.hypot(n-Ve.x,e-Ve.z);return s<230&&t>105?"volcan":i.north*(1-i.cove)>.5&&i.dc>-70?"falaises":t<2.5?"plage":t>52||s<320&&t>38?"foret":dl(n,e)<.45?"savane":"jungle"}function hm(n=2048,e=513){let t=new Float32Array(e*e),i=n/(e-1),s=n/2;for(let r=0;r<e;r++){let o=-s+r*i;for(let a=0;a<e;a++){let l=-s+a*i;t[r*e+a]=hl(l,o)}}return{size:n,res:e,step:i,data:t}}function $t(n,e,t){let i=n.size/2,s=(e+i)/n.step,r=(t+i)/n.step;if(s<0||r<0||s>=n.res-1||r>=n.res-1)return-42;let o=Math.floor(s),a=Math.floor(r),l=s-o,c=r-a,u=n.res,h=n.data,d=h[a*u+o],f=h[a*u+o+1],p=h[(a+1)*u+o],v=h[(a+1)*u+o+1];return Es(Es(d,f,l),Es(p,v,l),c)}function Wo(n=hl){let e=Math.PI/2+.18,t=Math.cos(e),i=Math.sin(e),s=50;for(;s<700&&n(t*s,i*s)>1.4;)s+=2;return s-=10,{x:t*s,z:i*s,yaw:Math.atan2(-t,-i)}}var Be={uTime:{value:0},uLightDir:{value:new V(.3,.8,.3).normalize()},uSunDir:{value:new V(.3,.8,.3).normalize()},uSunColor:{value:new ut(1,1,1)},uAmbient:{value:new ut(.5,.55,.65)},uSkyTop:{value:new ut(.2,.5,.95)},uHorizon:{value:new ut(.7,.85,.95)},uFogColor:{value:new ut(.7,.82,.95)},uFogDensity:{value:1/1150},uNight:{value:0},uWind:{value:new be(.8,.3)},uWindK:{value:.8},uPlayer:{value:new V(0,0,0)},uCove:{value:new Ct(0,0,1,0)},uLava:{value:new Ct(0,0,0,0)},uHaze:{value:new Ct(.6,.7,.6,0)},uErupt:{value:0},uFire:{value:new Ct(0,0,0,0)},uTorch:{value:new Ct(0,0,0,0)},uCanopy:{value:null},uShadowMap:{value:null},uShadowMat:{value:new ke},uShadowOn:{value:0},uShadowFocus:{value:new Ct(0,0,40,0)},uShadowTexel:{value:1/1024},uLeafFx:{value:1},uFoot:{value:null},uFootBox:{value:new V(0,0,0)},uFootFocus:{value:new Ct(0,0,0,0)}},os={shadow:"hw"},fm={hw:"",manual:`#define SHADOW_MANUAL
`,off:`#define NO_SUN_SHADOW
`};function pm(n){return{hw:"manual",manual:"off"}[n]||null}var mm=n=>typeof n.fragmentShader=="string"&&n.fragmentShader.includes("sunShadowAt("),Fu=new Set,eS=n=>Fu.delete(n.target);function gm(n){if(!(!(n in fm)||os.shadow===n)){os.shadow=n;for(let e of Fu)e.needsUpdate=!0}}lt.prototype.onBeforeCompile=function(n){if(typeof n.vertexShader=="string"&&n.vertexShader.includes("sunShadowAt(")&&(n.vertexShader=`#define IS_VERTEX
`+n.vertexShader),!mm(this))return;Fu.has(this)||(Fu.add(this),this.addEventListener("dispose",eS));let e=fm[os.shadow];n.vertexShader=e+n.vertexShader,n.fragmentShader=e+n.fragmentShader};lt.prototype.customProgramCacheKey=function(){return mm(this)&&os.shadow!=="hw"?`sun-shadow-${os.shadow}`:xs.prototype.customProgramCacheKey.call(this)};var zt=`
uniform float uTime;
uniform vec3 uLightDir;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uAmbient;
uniform vec3 uSkyTop;
uniform vec3 uHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uNight;
uniform vec2 uWind;
uniform float uWindK;
uniform vec3 uPlayer;
uniform vec4 uCove;
uniform vec4 uLava;
uniform vec4 uHaze;
uniform float uErupt;
uniform vec4 uFire;
uniform vec4 uTorch;
uniform sampler2D uCanopy;
#if defined(NO_SUN_SHADOW) || defined(IS_VERTEX)
#elif defined(SHADOW_MANUAL)
uniform sampler2D uShadowMap;
#else
uniform sampler2DShadow uShadowMap;
#endif
uniform mat4 uShadowMat;
uniform float uShadowOn;
uniform vec4 uShadowFocus;
uniform float uShadowTexel;
uniform float uLeafFx;
uniform sampler2D uFoot;
uniform vec3 uFootBox;
uniform vec4 uFootFocus;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
// How much the real sun shadows count at a point: full near the explorer, fading out toward the
// edge of the shadow box, and with the sun's strength (none at night).
float shadowNear(vec3 p) {
#ifdef NO_SUN_SHADOW
  return 0.0;
#else
  if (uShadowOn < 0.5) return 0.0;
  float d = distance(p.xz, uShadowFocus.xy);
  return (1.0 - smoothstep(0.8 * uShadowFocus.z, uShadowFocus.z, d)) * uShadowFocus.w;
#endif
}
// How much sun reaches a point (1 = full sun, 0 = in a shadow): 2\xD72 filtered depth comparisons
// (each one bilinear, so the shadow edges are soft with no stair steps).
float sunShadowAt(vec3 p, vec3 n) {
#if defined(NO_SUN_SHADOW) || defined(IS_VERTEX)
  return 1.0;
#else
  float k = shadowNear(p);
  if (k <= 0.0) return 1.0;
  vec4 sc = uShadowMat * vec4(p + n * 0.08, 1.0);
  vec3 q = sc.xyz / sc.w * 0.5 + 0.5;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  float z = q.z - 0.0015;
#if defined(SHADOW_MANUAL)
  // By hand: the 4\xD74 texels around, weighted as three bilinear taps a texel apart would be.
  vec2 tc = q.xy / uShadowTexel - 0.5, b = floor(tc), f = tc - b;
  vec4 wx = vec4(1.0 - f.x, 1.0, 1.0, f.x), wy = vec4(1.0 - f.y, 1.0, 1.0, f.y);
  float lit = 0.0;
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
    vec2 uv = (b + vec2(float(i) - 0.5, float(j) - 0.5)) * uShadowTexel;
    lit += wx[i] * wy[j] * step(z, texture(uShadowMap, uv).r);
  }
  return mix(1.0, lit / 9.0, k);
#else
  float st = uShadowTexel * 0.9;
  float lit = texture(uShadowMap, vec3(q.xy + vec2(-st, -st), z)) + texture(uShadowMap, vec3(q.xy + vec2(st, -st), z))
            + texture(uShadowMap, vec3(q.xy + vec2(-st, st), z)) + texture(uShadowMap, vec3(q.xy + vec2(st, st), z));
  return mix(1.0, lit * 0.25, k);
#endif
#endif
}
// Natural light: a soft wrapped sun with no band edge, a cool sky from above and a warm bounce
// from the ground. sunK and ambK dim the sun and the sky light (shade under the leaves); shift
// moves the terminator so leaf clusters catch the sun in patches.
// The same light, with the sun shadow already looked up (sh = sunShadowAt(p, n)), so a pixel that
// also needs it for its sheen or its glow looks it up only once.
vec3 natLightSh(vec3 albedo, vec3 n, vec3 p, float occl, float shift, float sunK, float ambK, float sh) {
  float ndl = dot(n, uLightDir) + shift;
  float wrap = clamp((ndl + 0.3) / 1.3, 0.0, 1.0);
  vec3 sky = uAmbient * 0.72 + uSkyTop * 0.28;
  vec3 bounce = uAmbient * vec3(0.62, 0.54, 0.44);
  vec3 hemi = mix(bounce, sky, n.y * 0.5 + 0.5);
  // Near the explorer the real shadows take over from the drifting flecks under the leaves.
  float sun = mix(sunK, 1.0, shadowNear(p)) * sh;
  return albedo * (hemi * occl * ambK + uSunColor * wrap * mix(0.7, 1.0, occl) * sun);
}
vec3 natLightShift(vec3 albedo, vec3 n, vec3 p, float occl, float shift, float sunK, float ambK) {
  return natLightSh(albedo, n, p, occl, shift, sunK, ambK, sunShadowAt(p, n));
}
vec3 natLight(vec3 albedo, vec3 n, vec3 p, float occl, float sunK, float ambK) {
  return natLightShift(albedo, n, p, occl, 0.0, sunK, ambK);
}
// A light shiny reflection on what is smooth or wet (gloss 0 dull \u2026 1 glossy).
vec3 natSpecSh(vec3 n, vec3 p, float gloss, float sh) {
  vec3 h = normalize(uLightDir + normalize(cameraPosition - p));
  return uSunColor * pow(max(dot(n, h), 0.0), 8.0 + 56.0 * gloss) * gloss * 0.35 * sh;
}
vec3 natSpec(vec3 n, vec3 p, float gloss) { return natSpecSh(n, p, gloss, sunShadowAt(p, n)); }
// The sun through a leaf seen against it: the leaf lights up yellow-green, a tight bright glow
// around the sun and a wider soft one. sunLit: how much sun reaches the leaf (flecks \xD7 shadow).
vec3 leafTransmit(vec3 albedo, vec3 V, float sunLit) {
  float c = max(dot(-V, uLightDir), 0.0);
  float lobe = pow(c, 5.0) * 1.3 + c * c * 0.4;
  return (albedo * vec3(1.35, 1.45, 0.55) + vec3(0.03, 0.04, 0.0)) * uSunColor * lobe * sunLit;
}
// Warm light from the closest fire and the held torch, strongest at night (multiply by the albedo).
float fireOne(vec4 f, vec3 p, vec3 n) {
  vec3 d = f.xyz - p;
  float l = length(d);
  return f.w * (0.35 + 0.65 * max(dot(n, d / max(l, 0.001)), 0.0)) / (1.0 + l * l * 0.09);
}
vec3 fireGlow(vec3 p, vec3 n) {
  float g = 0.0;
  if (uFire.w > 0.0) g += fireOne(uFire, p, n);
  if (uTorch.w > 0.0) g += fireOne(uTorch, p, n);
  return vec3(1.0, 0.58, 0.26) * g * (0.12 + 0.88 * uNight);
}
// Gusts: bands of stronger wind, about 140 m apart, rolling across the island along the wind at
// 20 m/s with a slow sideways wobble, times the wind's overall strength (0 still \u2026 ~1 strong).
float windGust(vec2 xz) {
  vec2 wd = normalize(uWind), pd = vec2(-wd.y, wd.x);
  float a = dot(xz, wd) * 0.045 - uTime * 0.9 + sin(dot(xz, pd) * 0.021 + uTime * 0.07) * 1.8;
  float g = 0.5 + 0.5 * sin(a);
  return uWindK * (0.35 + 0.65 * g * g);
}
// Shade where a trunk or a rock meets the ground (0 none \u2026 1 full), near the explorer only.
float footShade(vec2 xz) {
  if (uFootBox.z <= 0.0) return 0.0;
  vec2 uv = (xz - (uFootBox.xy - uFootBox.z)) / (2.0 * uFootBox.z);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
  // Faded around the explorer, inside the painted box: nothing pops in when the map is repainted.
  return texture2D(uFoot, uv).r * (1.0 - smoothstep(uFootFocus.z, uFootFocus.w, distance(xz, uFootFocus.xy)));
}
// How closed the leaf roof is over a ground spot (0 open sky \u2026 1 jungle canopy).
float canopyAt(vec2 xz) { return texture2D(uCanopy, xz / 1536.0 + 0.5).r; }
// Sunlight under the leaves: deep shade pierced by flecks of sun that drift with the wind.
float leafSun(vec3 p, float cover) {
  vec2 q = p.xz * 0.27 + p.y * 0.11 + uWind * uTime * 0.06;
  float f = smoothstep(0.6, 0.71, vnoise(q) * 0.62 + vnoise(q * 2.7 + 5.3) * 0.38);
  return mix(1.0, 0.15 + 0.85 * f, cover);
}
float leafSky(float cover) { return mix(1.0, 0.66, cover); }
// Gentle highlight shoulder so bright sand and sky never clip harshly.
vec3 shoulder(vec3 c) {
  vec3 x = max(c - 0.78, 0.0);
  return min(c, 0.78 + x / (1.0 + x * 1.8));
}
vec3 applyFog(vec3 col, float dist) {
  float f = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
  col = mix(col, uFogColor, clamp(f, 0.0, 1.0));
  // Jungle mist: soft green-gold layers between the trunks while the explorer walks in the forest.
  col = mix(col, uHaze.rgb, uHaze.a * (1.0 - exp(-dist / 55.0)));
  return shoulder(col);
}
`,tS=`
${zt}
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix;
  #endif
  vec4 wp = m * vec4(position, 1.0);
  vN = normalize(mat3(m) * normal);
  vColor = color;
  #ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
  #endif
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,nS=`
${zt}
uniform float uEmissive;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 col = natLight(vColor, n, vWorld, 1.0, 1.0, 1.0) + vColor * fireGlow(vWorld, n);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  col += (uSunColor * 0.35 + uSkyTop * 0.1) * rim * 0.45;
  col = mix(col, vColor * 1.4, uEmissive);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;function On(n={}){let e=new lt({uniforms:{...Be,uEmissive:{value:n.emissive||0}},vertexShader:tS,fragmentShader:nS,vertexColors:!0,side:n.doubleSide?fn:ys});return e.userData.depth=rS(),e}var iS=`
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix;
  #endif
  gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
}`,sS="void main() { gl_FragColor = vec4(1.0); }",dm=null,rS=()=>dm||(dm=oS());function oS(){return new lt({vertexShader:iS,fragmentShader:sS,side:fn})}var aS=`
varying vec2 vUv;
uniform float uOpacity;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.05, 0.08, 0.06, (1.0 - smoothstep(0.35, 1.0, d)) * uOpacity);
}`;function xm(n=.6,e=.35){let t=new lt({uniforms:{uOpacity:{value:e}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:aS,transparent:!0,depthWrite:!1}),i=new gt(new Pn(n*2,n*2).rotateX(-Math.PI/2),t);return i.renderOrder=2,i}var Qt={sand:[.96,.88,.67],wet:[.8,.7,.5],under:[.92,.84,.62],savA:[.86,.72,.36],savB:[.76,.6,.29],savG:[.62,.66,.31],junA:[.17,.42,.18],junB:[.24,.5,.21],junD:[.12,.3,.14],litter:[.36,.33,.18],forA:[.29,.47,.24],forM:[.42,.56,.27],volR:[.21,.19,.19],volA:[.38,.33,.31],volH:[.45,.22,.15],scoria:[.44,.26,.19],ash:[.52,.49,.46],basalt:[.15,.14,.16],lichen:[.4,.45,.32],sulfur:[.88,.78,.24],cliffR:[.58,.55,.5],cliffG:[.52,.64,.33],rock:[.55,.49,.41],travW:[.9,.84,.72],travO:[.8,.55,.32]},Sn=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},rn=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],vm=ki(1348),lS=ki(1349);function cS(n,e,t,i){if(t<-.2)return rn(Qt.under,Qt.wet,Sn(-.2,-6,t)*.3);let s=dl(n,e),r=vm(n/70,e/70)*.5+.5,o=lS(n/23,e/23)*.5+.5,a=rn(rn(Qt.savA,Qt.savB,r),Qt.savG,Sn(.32,.46,s)*.7),l=rn(rn(rn(Qt.junA,Qt.junB,r),Qt.junD,o*.55),Qt.litter,Math.max(0,o-.62)*1.2),c=rn(a,l,Sn(.4,.52,s));c=rn(c,rn(Qt.forA,Qt.forM,o),Sn(36,58,t));let u=Math.hypot(n-Ve.x,e-Ve.z),h=Sn(100,128,t)*(u<260?1:0),d=rn(Qt.volA,Qt.volR,r);if(h>0){d=rn(d,Qt.scoria,Sn(.58,.76,o)*.6);let M=Math.atan2(e-Ve.z,n-Ve.x),y=vm(Math.cos(M)*9+u/160,Math.sin(M)*9)*.5+.5;d=rn(d,Qt.ash,Sn(.6,.8,y)*Sn(120,165,t)*.75)}c=rn(c,d,h),u<Ve.craterRadius+4&&(c=rn(c,Qt.volH,Sn(Ve.craterRadius+4,Ve.craterRadius-12,u)*.8));for(let M of Nu){let y=Math.hypot(n-M.x,e-M.z);y<8&&(c=rn(c,Qt.sulfur,Sn(8,3,y+o*2.5)*.9))}let f=Ts(n,e),p=f.north*(1-f.cove)*Sn(-70,-5,f.dc);c=rn(c,rn(Qt.cliffG,Qt.cliffR,Sn(.25,.5,i)),p);let v=Sn(.32,.55,i)*(1-p);c=rn(c,h>.5?Qt.volR:Qt.rock,v);let m=Math.hypot(n-Ho.x-12,e-Ho.z-6);m<42&&(c=rn(c,rn(Qt.travW,Qt.travO,Sn(.35,.7,o*.6+m/60)),Sn(42,26,m)*(1-Sn(.55,.9,i)*.6)));let g=ws(n,e);g.m>0&&(c=rn(c,rn(Qt.basalt,Qt.lichen,Sn(.55,1,g.u)*.55*o),Sn(.2,.75,g.m)));let x=1-Sn(1.2,3,t);return c=rn(c,rn(Qt.wet,Qt.sand,Sn(0,.9,t)),x*(1-p*.8)),c}var uS=`
${zt}
attribute float aOcc;
attribute vec2 aFlow;
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vOcc;
varying vec2 vFlow;
void main() {
  vColor = color;
  vFlow = aFlow;
  vNormal = normal;
  vOcc = aOcc;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,hS=`
${zt}
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vOcc;
varying vec2 vFlow; // lava flow: (0 off \u2026 1 in the middle, 0 at the rim \u2026 1 at its end)
const vec2 VOLC = vec2(${Ve.x.toFixed(1)}, ${Ve.z.toFixed(1)});
const float CRATER_R = ${Ve.craterRadius.toFixed(1)};
const float LAVA_Y = ${Ve.lavaLevel.toFixed(1)};
// Crust cells: distance to the nearest cell edge (small on a crack) and the cell's random id.
vec2 crust(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    float h = hash12(i + g);
    vec2 o = g + 0.5 + 0.38 * vec2(sin(h * 40.0), cos(h * 23.0)) - f;
    float d = dot(o, o);
    if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d;
  }
  return vec2(sqrt(d2) - sqrt(d1), id);
}
float caustic(vec2 p, float t) {
  vec2 q = p + vec2(sin(p.y * 1.3 + t * 0.8), cos(p.x * 1.1 - t * 0.7)) * 0.6;
  float v = sin(q.x * 2.1 + t) * sin(q.y * 2.3 - t * 1.1);
  return pow(1.0 - abs(v), 6.0);
}
void main() {
  vec3 col = vColor;
  float n = vnoise(vWorld.xz * 0.22) * 0.55 + vnoise(vWorld.xz * 1.1) * 0.45;
  col *= 0.9 + 0.17 * n;
  vec3 nrm = normalize(vNormal);
  vec3 glow = vec3(0.0);
  float dv = length(vWorld.xz - VOLC);
  // Old lava flows: ropy dark basalt, rough brown clinker, ragged edges; near the summit a few
  // seams still smoulder, glowing red at night.
  if (vFlow.x > 0.05) {
    float fm = smoothstep(0.38, 0.62, vFlow.x + (vnoise(vWorld.xz * 0.45) - 0.5) * 0.5 + (vnoise(vWorld.xz * 1.7) - 0.5) * 0.2);
    float rope = sin(dv * 2.4 + vnoise(vWorld.xz * 0.35) * 6.0);
    vec3 bas = vec3(0.13, 0.12, 0.14) * (0.85 + 0.3 * smoothstep(0.3, 1.0, rope)) * (0.9 + 0.2 * n);
    bas = mix(bas, vec3(0.25, 0.17, 0.14) * (0.8 + 0.4 * vnoise(vWorld.xz * 2.3)), smoothstep(0.55, 0.75, vnoise(vWorld.xz * 0.11 + 4.0)));
    bas = mix(bas, vec3(0.38, 0.42, 0.3), smoothstep(0.6, 1.0, vFlow.y) * smoothstep(0.62, 0.8, vnoise(vWorld.xz * 0.6)) * 0.6);
    col = mix(col, bas, fm);
    vec2 cr = crust(vWorld.xz * 0.75 + vec2(vnoise(vWorld.xz * 0.2), vnoise(vWorld.xz * 0.2 + 9.0)) * 1.5);
    float crack = 1.0 - smoothstep(0.02, 0.07, cr.x);
    float veins = smoothstep(0.42, 0.7, vnoise(vWorld.xz * 0.09 + cr.y * 0.6));
    float heat = pow(1.0 - vFlow.y, 2.5) * fm * veins;
    float pulse = 0.7 + 0.3 * sin(uTime * 0.7 + cr.y * 6.283);
    col = mix(col, col * 0.6, crack * fm);
    glow += vec3(1.0, 0.3, 0.06) * crack * heat * pulse * (0.1 + 0.9 * uNight + 0.8 * uErupt) * 2.0;
  }
  // The bare cone: gravel and long rills of ash running down from the rim.
  if (dv < 250.0 && vWorld.y > 95.0 && vFlow.x < 0.3) {
    float ang = atan(vWorld.z - VOLC.y, vWorld.x - VOLC.x);
    float rill = vnoise(vec2(ang * 70.0, dv * 0.045)) * 0.7 + vnoise(vec2(ang * 190.0, dv * 0.1)) * 0.3;
    float bare = smoothstep(95.0, 125.0, vWorld.y);
    col *= mix(1.0, (0.8 + 0.3 * smoothstep(0.35, 0.75, rill)) * (0.92 + 0.16 * vnoise(vWorld.xz * 2.7)), bare);
  }
  // The crater wall: bands of old lava and ash, rust, ochre and grey.
  if (dv < CRATER_R + 3.0 && vWorld.y > LAVA_Y + 0.5) {
    float b = vWorld.y / 3.1 + (vnoise(vWorld.xz * 0.06) - 0.5) * 1.6;
    float hb = hash12(vec2(floor(b), 7.0));
    vec3 band = hb < 0.3 ? vec3(0.5, 0.25, 0.15) : hb < 0.55 ? vec3(0.6, 0.46, 0.27) : hb < 0.8 ? vec3(0.23, 0.2, 0.2) : vec3(0.62, 0.57, 0.5);
    band *= 0.85 + 0.25 * smoothstep(0.0, 0.25, fract(b)) * (1.0 - smoothstep(0.8, 1.0, fract(b)));
    float wall = smoothstep(0.25, 0.55, 1.0 - nrm.y) * (1.0 - smoothstep(CRATER_R - 2.0, CRATER_R + 3.0, dv));
    col = mix(col, band * (0.92 + 0.16 * n), wall * 0.85);
  }
  float cover = vWorld.y > 0.3 ? canopyAt(vWorld.xz) : 0.0;
  // The forest floor under a closed canopy: darker, mossier, with leaf litter.
  col = mix(col, col * vec3(0.78, 0.8, 0.62) + vec3(0.04, 0.03, 0.0), cover * 0.6);
  // Up close: ripples on the sand, a fine speckle on soil and grass, a dark wet band at the shore.
  float dist = length(vWorld - cameraPosition);
  float near = 1.0 - smoothstep(40.0, 60.0, dist);
  float wet = 0.0;
  if (near > 0.0 && vWorld.y > -0.3) {
    float sand = (1.0 - smoothstep(1.2, 3.0, vWorld.y)) * smoothstep(0.8, 0.92, nrm.y);
    vec2 rd = vec2(0.94, 0.34);
    float ph = dot(vWorld.xz, rd) * 9.0 + vnoise(vWorld.xz * 0.7) * 4.0;
    nrm = normalize(nrm + vec3(rd.x, 0.0, rd.y) * cos(ph) * 0.18 * sand * near);
    float sp = vnoise(vWorld.xz * 3.1) * 0.6 + vnoise(vWorld.xz * 9.7) * 0.4;
    col *= 1.0 + 0.2 * (sp - 0.5) * near * (1.0 - 0.6 * sand);
    wet = smoothstep(-0.05, 0.05, vWorld.y) * (1.0 - smoothstep(0.3, 0.5, vWorld.y)) * near;
    col *= 1.0 - 0.28 * wet;
  }
  // Darker ground where trunks and rocks meet it.
  float occl = vOcc * (1.0 - 0.45 * footShade(vWorld.xz));
  vec3 lit = natLight(col, nrm, vWorld, occl, leafSun(vWorld, cover), leafSky(cover)) + col * fireGlow(vWorld, nrm);
  lit += natSpec(nrm, vWorld, 0.5) * wet;
  if (vWorld.y < 0.0) {
    float depth = -vWorld.y;
    float c = caustic(vWorld.xz * 0.16, uTime * 1.2) + 0.6 * caustic(vWorld.xz * 0.31 + 3.0, uTime * 1.6);
    lit += vec3(0.75, 0.95, 0.9) * c * 0.22 * exp(-depth * 0.22) * (1.0 - uNight * 0.85) * uSunColor.g;
    lit = mix(lit, vec3(0.08, 0.42, 0.52) * (uAmbient + uSunColor * 0.4), 1.0 - exp(-depth * 0.11));
  }
  // Lava lake light on the crater walls, strongest at night and while the volcano erupts.
  if (uLava.w > 0.0) {
    float lg = exp(-max(0.0, length(vWorld - uLava.xyz) - uLava.w) / (20.0 + 22.0 * uErupt));
    lit += vec3(1.0, 0.36, 0.1) * lg * (0.12 + 0.88 * uNight + 0.9 * uErupt) * 0.85;
  }
  lit += glow;
  gl_FragColor = vec4(applyFog(lit, dist), 1.0);
}`;function ym(n,e=780){let t=n.step,i=n.size/2,s=n.res,r=Math.round((i-e)/t),a=Math.round((i+e)/t)-r+1,l=(M,y)=>n.data[Math.min(s-1,Math.max(0,y))*s+Math.min(s-1,Math.max(0,M))],c=new Float32Array(a*a*3),u=new Float32Array(a*a*3),h=new Float32Array(a*a*3),d=new Float32Array(a*a),f=new Float32Array(a*a*2),p=0;for(let M=0;M<a;M++)for(let y=0;y<a;y++,p++){let S=r+y,b=r+M,_=-i+S*t,A=-i+b*t,L=l(S,b);c[p*3]=_,c[p*3+1]=L,c[p*3+2]=A;let E=l(S+1,b)-l(S-1,b),I=l(S,b+1)-l(S,b-1),R=-E,k=2*t,O=-I,H=Math.hypot(R,k,O);R/=H,k/=H,O/=H,u[p*3]=R,u[p*3+1]=k,u[p*3+2]=O;let D=cS(_,A,L,1-k);h[p*3]=D[0],h[p*3+1]=D[1],h[p*3+2]=D[2];let U=(l(S+3,b)+l(S-3,b)+l(S,b+3)+l(S,b-3))/4;d[p]=Math.min(1.08,Math.max(.62,1+(L-U)*.05));let w=ws(_,A);f[p*2]=w.m,f[p*2+1]=w.u}let v=new Uint32Array((a-1)*(a-1)*6),m=0;for(let M=0;M<a-1;M++)for(let y=0;y<a-1;y++){let S=M*a+y,b=S+1,_=S+a,A=_+1;v[m++]=S,v[m++]=_,v[m++]=b,v[m++]=b,v[m++]=_,v[m++]=A}let g=new Tt;g.setAttribute("position",new Xt(c,3)),g.setAttribute("normal",new Xt(u,3)),g.setAttribute("color",new Xt(h,3)),g.setAttribute("aOcc",new Xt(d,1)),g.setAttribute("aFlow",new Xt(f,2)),g.setIndex(new Xt(v,1)),g.computeBoundingSphere();let x=new lt({uniforms:Be,vertexShader:uS,fragmentShader:hS,vertexColors:!0});return new gt(g,x)}var Uu=[{t:0,top:[.04,.07,.17],hor:[.13,.18,.33],sun:[.62,.72,.98],int:.55,amb:[.32,.39,.6],fog:[.11,.15,.28],stars:1},{t:.19,top:[.06,.08,.2],hor:[.16,.19,.35],sun:[.62,.72,.98],int:.56,amb:[.42,.46,.68],fog:[.14,.16,.29],stars:.9},{t:.23,top:[.2,.28,.55],hor:[.85,.52,.52],sun:[1,.55,.45],int:.55,amb:[.38,.34,.45],fog:[.62,.46,.52],stars:.25},{t:.27,top:[.3,.5,.85],hor:[1,.72,.55],sun:[1,.72,.48],int:1.05,amb:[.5,.48,.52],fog:[.86,.72,.64],stars:0},{t:.34,top:[.24,.55,.96],hor:[.74,.86,.96],sun:[1,.93,.76],int:1.35,amb:[.55,.6,.7],fog:[.72,.84,.94],stars:0},{t:.5,top:[.16,.5,.97],hor:[.68,.85,.98],sun:[1,.98,.92],int:1.5,amb:[.58,.64,.74],fog:[.68,.83,.96],stars:0},{t:.66,top:[.22,.5,.92],hor:[.86,.86,.84],sun:[1,.88,.66],int:1.35,amb:[.58,.58,.64],fog:[.8,.82,.84],stars:0},{t:.73,top:[.3,.36,.7],hor:[1,.58,.34],sun:[1,.58,.3],int:1,amb:[.52,.42,.46],fog:[.92,.62,.46],stars:0},{t:.77,top:[.16,.16,.42],hor:[.8,.36,.38],sun:[.95,.45,.45],int:.5,amb:[.32,.26,.38],fog:[.55,.3,.38],stars:.2},{t:.82,top:[.06,.08,.2],hor:[.18,.19,.37],sun:[.62,.72,.98],int:.58,amb:[.42,.46,.68],fog:[.14,.16,.3],stars:.85},{t:1,top:[.04,.07,.17],hor:[.13,.18,.33],sun:[.62,.72,.98],int:.55,amb:[.32,.39,.6],fog:[.11,.15,.28],stars:1}],fl=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],Mm=n=>{let e=Math.hypot(n[0],n[1],n[2]);return[n[0]/e,n[1]/e,n[2]/e]};function _m(n){n=(n%1+1)%1;let e=0;for(;e<Uu.length-2&&Uu[e+1].t<=n;)e++;let t=Uu[e],i=Uu[e+1],s=(n-t.t)/(i.t-t.t);s=s*s*(3-2*s);let r=(n-.25)*Math.PI*2,o=Mm([Math.cos(r),Math.sin(r),.35]),a=[o[0],Math.abs(o[1]),o[2]],l=[o[0],Math.max(Math.abs(o[1]),.15),o[2]];return{sunDir:o,moonDir:a,lightDir:Mm(l),sunColor:fl(t.sun,i.sun,s),sunIntensity:t.int+(i.int-t.int)*s,ambient:fl(t.amb,i.amb,s),skyTop:fl(t.top,i.top,s),skyHorizon:fl(t.hor,i.hor,s),fog:fl(t.fog,i.fog,s),starAlpha:t.stars+(i.stars-t.stars)*s,night:Math.min(1,Math.max(0,-o[1]*4+.2))}}var dS=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,fS=`
${zt}
uniform vec3 uMoonDir;
uniform float uStars;
varying vec3 vDir;
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float fbm4(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return s;
}
// The 6-octave cover, from the first four octaves (shared with the lighting) plus two finer ones.
float fbm6From4(vec2 p, float b4) {
  for (int i = 0; i < 4; i++) p = p * 2.03 + 7.1;
  return b4 + 0.03125 * vnoise(p) + 0.015625 * vnoise(p * 2.03 + 7.1);
}
// Fair-weather clouds: a layer seen in perspective, drifting with the wind, lit on the sun side and
// thinning toward the horizon. Returns the cover (0 clear \u2026 1 cloud); col gets the cloud colour.
float cloudLayer(vec3 d, out vec3 col) {
  col = vec3(0.0);
  if (d.y <= 0.0) return 0.0;
  vec2 q = d.xz / (d.y + 0.08) * 0.9 + uWind * uTime * 0.004;
  float b4 = fbm4(q);
  float cov = fbm6From4(q, b4);
  float cl = smoothstep(0.54, 0.8, cov) * smoothstep(0.0, 0.18, d.y);
  if (cl <= 0.0) return 0.0;
  // The sun side of each cloud: the broad shape is enough (fewer octaves).
  float lit = b4 - fbm4(q + uSunDir.xz * 0.12);
  // Both capped below the halo threshold, so a cloud never blooms into a white blob.
  vec3 light = min(mix(vec3(1.0), uSunColor, 0.45), vec3(0.97));
  vec3 shade = min(mix(uSkyTop, uHorizon, 0.5) * 0.8, vec3(0.97));
  col = mix(shade, light, clamp(0.55 + lit * 6.0, 0.0, 1.0));
  col = mix(col, uSkyTop * 0.5, uNight);
  return cl * 0.85;
}
void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 col = mix(uHorizon, uSkyTop, pow(smoothstep(-0.02, 0.55, y), 0.7));
  col = mix(col, uFogColor, smoothstep(0.02, -0.12, y));
  float sunVis = smoothstep(-0.12, 0.02, uSunDir.y);
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunColor * (pow(sd, 10.0) * 0.22 + pow(sd, 90.0) * 0.4) * sunVis;
  col = mix(col, vec3(1.0, 0.97, 0.86), smoothstep(0.99925, 0.9996, sd) * sunVis);
  float moonVis = smoothstep(0.0, -0.08, uSunDir.y);
  float md = max(dot(d, uMoonDir), 0.0);
  col += vec3(0.5, 0.6, 0.9) * pow(md, 40.0) * 0.18 * moonVis;
  col = mix(col, vec3(0.92, 0.94, 1.0), smoothstep(0.99955, 0.99975, md) * moonVis);
  vec3 cc;
  float cl = cloudLayer(d, cc);
  col = mix(col, cc, cl);
  if (uStars > 0.01) {
    vec3 p = d * 260.0;
    vec3 c = floor(p);
    float h = hash13(c);
    float s = step(0.988, h) * smoothstep(0.32, 0.0, length(fract(p) - 0.5));
    float tw = 0.6 + 0.4 * sin(uTime * (1.5 + h * 3.0) + h * 40.0);
    col += vec3(1.0, 0.97, 0.9) * s * tw * uStars * smoothstep(0.02, 0.25, y) * (1.0 - cl);
  }
  gl_FragColor = vec4(col, 1.0);
}`;function bm(){let n=new Dt,e={...Be,uMoonDir:{value:new V(0,1,0)},uStars:{value:0}},t=new gt(new Jt(3e3,40,20),new lt({uniforms:e,vertexShader:dS,fragmentShader:fS,side:Wn,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=-10,n.add(t),{group:n,update(i,s){t.position.copy(s),e.uMoonDir.value.set(...i.moonDir),e.uStars.value=i.starAlpha}}}function Sm(n){Be.uLightDir.value.set(...n.lightDir),Be.uSunDir.value.set(...n.sunDir);let e=n.sunIntensity*.56;Be.uSunColor.value.setRGB(n.sunColor[0]*e,n.sunColor[1]*e,n.sunColor[2]*e),Be.uAmbient.value.setRGB(...n.ambient),Be.uSkyTop.value.setRGB(...n.skyTop),Be.uHorizon.value.setRGB(...n.skyHorizon),Be.uFogColor.value.setRGB(...n.fog),Be.uNight.value=n.night}function wm(n=.3,e=0){return{tod:n,n:e,speed:1,now(){return this.n+this.tod},update(t){if(!this.speed)return;let i=this.tod+t*this.speed/ko;for(;i>=1;)i-=1,this.n++;for(;i<0;)i+=1,this.n=Math.max(0,this.n-1);this.tod=i},skipTo(t){t<=this.tod&&this.n++,this.tod=t}}}var Em=5;function Tm(n){let e=new V(...n).normalize(),t=e.clone().negate(),i=Math.abs(e.y)>.99?new V(0,0,1):new V(0,1,0),s=new V().crossVectors(t,i).normalize(),r=new V().crossVectors(s,t);return{s:e,fwd:t,up:i,right:s,upL:r}}function pS(n,e,t,i){let{fwd:s,right:r,upL:o}=Tm(e),a=new V(...n),l=2*t/i,c=Math.floor(a.dot(r)/l)*l,u=Math.floor(a.dot(o)/l)*l,h=Math.floor(a.dot(s)/l)*l,d=r.multiplyScalar(c).addScaledVector(o,u).addScaledVector(s,h);return[d.x,d.y,d.z]}function mS(n,e){return Math.min(1,Math.max(0,(Math.max(n[0],n[1],n[2])-.15)/.5))*(1-.7*e)}function Am(n,e){let t=new xr(-1,1,1,-1,1,400);t.layers.set(Em);let i=[],s=[],r=null,o=null,a=0;function l(d,f=!1){if(r&&(r.depthTexture.dispose(),r.dispose(),r=null),o=d||null,Be.uShadowOn.value=0,Be.uShadowMap.value=null,!o)return;let p=new es(o.size,o.size);f?(p.compareFunction=null,p.minFilter=p.magFilter=bn):(p.compareFunction=sl,p.minFilter=p.magFilter=qt),r=new cn(o.size,o.size,{depthTexture:p,depthBuffer:!0}),t.left=t.bottom=-o.radius,t.right=t.top=o.radius,t.updateProjectionMatrix(),Be.uShadowMap.value=p,Be.uShadowTexel.value=1/o.size}function c(d,f,p,v){if(a=o?mS(p,v):0,!o||a<=0)return;let m=pS(d,f,o.radius,o.size),{s:g,up:x}=Tm(f);t.up.copy(x),t.position.set(m[0]+g.x*200,m[1]+g.y*200,m[2]+g.z*200),t.lookAt(m[0],m[1],m[2]),t.updateMatrixWorld(),Be.uShadowMat.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Be.uShadowFocus.value.set(d[0],d[2],o.radius,a)}function u(d,f){let p=f||d.material&&d.material.userData&&d.material.userData.depth;!p||!d.visible||(s.push(d,d.material,d.layers.mask),d.material=p,d.layers.enable(Em))}function h(d){if(!o||!r||a<=0){Be.uShadowOn.value=0;return}for(let[p,v]of i)p.visible&&(p.isMesh?u(p,v):p.traverseVisible(m=>{m.isMesh&&u(m,v)}));let f=n.getRenderTarget();Be.uShadowOn.value=0,n.setRenderTarget(r),n.clear(!0,!0,!1),n.render(d,t),n.setRenderTarget(f);for(let p=0;p<s.length;p+=3)s[p].material=s[p+1],s[p].layers.mask=s[p+2];s.length=0,Be.uShadowOn.value=1}return l(e),{camera:t,addCaster(d,f=null){i.push([d,f])},update:c,render:h,setLevel:l,get on(){return!!o&&a>0},dispose(){l(null)}}}var Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var as=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gS=new xr(-1,1,1,-1,0,1),sf=class extends Tt{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},xS=new sf,qo=class{constructor(e){this._mesh=new gt(xS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Yo=class extends as{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wr.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pl=class extends as{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ou=class extends as{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Bu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new be);this._width=i.width,this._height=i.height,t=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yo(Xo),this.copyPass.material.blending=qs,this.timer=new $a}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pl!==void 0&&(o instanceof pl?i=!0:o instanceof Ou&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ku=class extends as{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Rm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $o=class n extends as{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new cn(r,o,{type:pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new cn(r,o,{type:pn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Rm;this.highPassUniforms=Wr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wr.clone(Xo.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,premultipliedAlpha:!0,blending:ns,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new fr,this._fsQuad=new qo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new lt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};$o.BlurDirectionX=new be(1,0);$o.BlurDirectionY=new be(0,1);var Vi={sharpen:1.6,saturation:1.3,contrast:1.32,shadows:[-.025,0,.05],highlights:[.06,.028,-.045],vignette:.55},rf={strength:.42,radius:.45,threshold:1},Hu={exposure:1.45,contrast:1.05,vignette:.8,saturation:.72},Vu=(n,e,t)=>n+(e-n)*t;function vS(n){let e=Math.min(1,Math.max(0,n));return e===0?{exposure:1,contrast:Vi.contrast,vignette:Vi.vignette,saturation:Vi.saturation}:{exposure:Vu(1,Hu.exposure,e),contrast:Vu(Vi.contrast,Hu.contrast,e),vignette:Vu(Vi.vignette,Hu.vignette,e),saturation:Vu(Vi.saturation,Hu.saturation,e)}}function Cm(n,e){return!e.isWebGL2||!e.halfFloat?"direct":n==="bas"?"grade":"bloom+grade"}var yS=`
uniform sampler2D tDiffuse;
uniform vec2 uRes;
uniform float uSharp, uSat, uCon, uVig, uExpo;
uniform vec3 uLo, uHi;
varying vec2 vUv;
vec3 shoulder(vec3 c) {
  vec3 x = max(c - 0.78, 0.0);
  return min(c, 0.78 + x / (1.0 + x * 1.8));
}
void main() {
  vec2 px = 1.0 / uRes;
  vec3 c = texture2D(tDiffuse, vUv).rgb;
#ifdef SHARPEN
  vec3 b = (texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
    + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb) * 0.25;
  c += (c - b) * uSharp;
#endif
  c = max(c, 0.0) * uExpo;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uSat);
  // Contrast as a soft S around mid-grey: slope uCon in the middle, black and white stay put, so
  // the bright sand never clips and the shade never crushes to black.
  c = clamp(c, 0.0, 1.0);
  c += (uCon - 1.0) * (c - 0.5) * 4.0 * c * (1.0 - c);
  c += mix(uLo, uHi, smoothstep(0.15, 0.85, l));
  // The same highlight shoulder as the materials: the gold tint and the halo roll off, never clip.
  c = shoulder(max(c, 0.0));
  c *= mix(uVig, 1.0, smoothstep(0.95, 0.3, length((vUv - 0.5) * vec2(1.2, 1.0))));
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;function Im(n,e,t,i){let s={isWebGL2:!!n.capabilities.isWebGL2,halfFloat:n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float")},r=new be(1,1),o=1,a="direct",l=null,c=null,u=null;function h(){if(l&&(c&&c.dispose(),u&&u.dispose(),l.dispose(),l=c=u=null),a==="direct")return;let f=Math.max(1,Math.round(r.x*o)),p=Math.max(1,Math.round(r.y*o)),v=a==="bloom+grade"?pn:Xn;l=new Bu(n,new cn(f,p,{samples:4,type:v})),l.setPixelRatio(o),l.setSize(r.x,r.y),l.addPass(new ku(e,t)),a==="bloom+grade"&&(c=new $o(new be(f,p),rf.strength,rf.radius,rf.threshold),l.addPass(c)),u=new Yo({defines:a==="bloom+grade"?{SHARPEN:""}:{},uniforms:{tDiffuse:{value:null},uRes:{value:new be(f,p)},uSharp:{value:Vi.sharpen},uSat:{value:Vi.saturation},uCon:{value:Vi.contrast},uLo:{value:new V(...Vi.shadows)},uHi:{value:new V(...Vi.highlights)},uVig:{value:Vi.vignette},uExpo:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:yS}),l.addPass(u)}function d(f){let p=Cm(f,s);p===a&&(l||p==="direct")||(a=p,h())}return a=Cm(i,s),h(),{get mode(){return a},render(){l?l.render():n.render(e,t)},setSize(f,p,v){r.set(f,p),o=v,l&&(l.setPixelRatio(o),l.setSize(f,p),u.uniforms.uRes.value.set(Math.round(f*o),Math.round(p*o)))},setLevel:d,setNight(f){if(!u)return;let p=vS(f),v=u.uniforms;v.uExpo.value=p.exposure,v.uCon.value=p.contrast,v.uVig.value=p.vignette,v.uSat.value=p.saturation}}}var ci={cocotier:{name:"Cocotier",biomes:{plage:1,savane:.03,jungle:.04},coastal:!0,scale:[.85,1.25],collide:.32,hi:120,cull:900,thin:260},hibiscus:{name:"Hibiscus",biomes:{plage:.22,jungle:.04,savane:.04},scale:[.8,1.3],collide:.6,top:.8,soft:!0,hi:70,cull:170},acacia:{name:"Acacia parasol",biomes:{savane:1},scale:[.8,1.3],collide:.3,hi:120,cull:900,thin:260},baobab:{name:"Baobab",biomes:{savane:.06},scale:[.8,1.1],collide:1.45,hi:160,cull:900,thin:400},herbes:{name:"Herbes dor\xE9es",biomes:{savane:1.7,falaises:.7,foret:.06},scale:[.8,1.4],hi:90,cull:90},fromager:{name:"Fromager g\xE9ant",biomes:{jungle:.42},scale:[.9,1.3],collide:1.15,hi:72,cull:900,thin:160},bananier:{name:"Bananier",biomes:{jungle:.12},scale:[.8,1.2],collide:.3,hi:48,cull:220},fougere:{name:"Foug\xE8re arborescente",biomes:{jungle:.14,foret:.35},scale:[.8,1.25],collide:.22,hi:48,cull:200},heliconia:{name:"H\xE9liconia",biomes:{jungle:.03},scale:[.8,1.3],hi:60,cull:60},pin:{name:"Pin des pentes",biomes:{foret:.9,falaises:.15,volcan:.05},scale:[.8,1.3],collide:.32,hi:110,cull:900,thin:230},feuillu:{name:"Laurier des nuages",biomes:{foret:1,jungle:.6},scale:[.9,1.4],collide:.38,hi:75,cull:900,thin:170},arbremort:{name:"Arbre mort",biomes:{volcan:.25,savane:.02},scale:[.8,1.3],collide:.28,hi:100,cull:700},rocher:{name:"Rocher",biomes:{volcan:.6,falaises:.5,savane:.16,foret:.1,jungle:.04,plage:.04},scale:[.6,2.2],collide:1.05,top:.85,hi:70,cull:500},palmier:{name:"Palmier ar\xE9quier",biomes:{jungle:.5,plage:.03},scale:[.8,1.25],collide:.24,hi:62,cull:900,thin:150},figuier:{name:"Figuier \xE9trangleur",biomes:{jungle:.3,foret:.06},scale:[.85,1.2],collide:1.25,hi:72,cull:900,thin:160},bambou:{name:"Bambou g\xE9ant",biomes:{jungle:.12,foret:.1},wet:!0,scale:[.85,1.2],collide:1,hi:55,cull:600,thin:140},buisson:{name:"Buisson sauvage",biomes:{jungle:.2,foret:.22,savane:.03},scale:[.8,1.4],collide:.75,top:.9,soft:!0,hi:45,cull:200},alocasia:{name:"Oreille d\u2019\xE9l\xE9phant",biomes:{jungle:.05,foret:.02},wet:!0,scale:[.8,1.35],hi:55,cull:55},tronc:{name:"Tronc moussu",biomes:{jungle:.05,foret:.08},scale:[.85,1.2],collide:.5,log:3,top:.93,hi:65,cull:200},champignons:{name:"Champignons lumineux",biomes:{jungle:.02,foret:.03},scale:[.8,1.5],hi:45,cull:45},nepenthes:{name:"N\xE9penth\xE8s",biomes:{jungle:.03},scale:[.9,1.4],hi:50,cull:50},dionee:{name:"Dion\xE9e g\xE9ante",biomes:{jungle:.02,foret:.01},scale:[1,1.6],hi:50,cull:50},sarracenie:{name:"Sarrac\xE9nie",biomes:{jungle:.015,foret:.03,savane:.01},wet:!0,scale:[.9,1.4],hi:50,cull:50}},Pm={jungle:.9,foret:.75,savane:.3,plage:.16,volcan:.1,falaises:.22},Lm={jungle:4.7,foret:4.4,savane:2.2,plage:1.8,volcan:1.7,falaises:2.1},Dm={jungle:{tries:2,p:.4,types:{fougere:1.5,heliconia:1,alocasia:1.3,buisson:.8,bananier:.45,nepenthes:.55,dionee:.35,champignons:.45,sarracenie:.2,hibiscus:.25}},foret:{tries:2,p:.32,types:{fougere:1.4,buisson:.7,rocher:.25,champignons:.5,alocasia:.25,sarracenie:.25,dionee:.08}}},of=new Set(["cocotier","acacia","baobab","fromager","bananier","fougere","pin","feuillu","arbremort","palmier","figuier","bambou","buisson","tronc","hibiscus","rocher"]);function MS(n,e,t,i=128,s=32){let r=new Float32Array(i*i),o=2*s/i,a=e-s,l=t-s;for(let u of n){let h=ci[u.type];if(!h)continue;let d=2.2*(h.log||h.collide||.2)*u.s;if(u.x<a-d||u.x>e+s+d||u.z<l-d||u.z>t+s+d)continue;let f=Math.max(0,Math.ceil((u.x-d-a)/o)),p=Math.min(i-1,Math.floor((u.x+d-a)/o)),v=Math.max(0,Math.ceil((u.z-d-l)/o)),m=Math.min(i-1,Math.floor((u.z+d-l)/o));for(let g=v;g<=m;g++){let x=l+g*o-u.z;for(let M=f;M<=p;M++){let y=a+M*o-u.x,S=Math.hypot(y,x);if(S<d){let b=1-S/d;r[g*i+M]+=b*b}}}}let c=new Uint8Array(i*i);for(let u=0;u<c.length;u++)c[u]=Math.round(Math.min(1,r[u])*255);return c}var af=8;function zm(n,e=128,t=32){let i=new oi(new Uint8Array(e*e),e,e,vr,Xn);i.magFilter=i.minFilter=qt,i.needsUpdate=!0,Be.uFoot.value=i;let s=1e9,r=1e9;return{tex:i,update(o,a){let l=2*t/e;Be.uFootFocus.value.set(o,a,t-af-l-6,t-af-l),!(Math.hypot(o-s,a-r)<af)&&(s=Math.round(o/l)*l,r=Math.round(a/l)*l,i.image.data.set(MS(n,s,r,e,t)),i.needsUpdate=!0,Be.uFootBox.value.set(s-l/2,r-l/2,t))}}}function Nm(n){return .8+.22*Math.sin(n*.013)+.1*Math.sin(n*.031+1.7)}function Fm(n,e,t,i,s){let r=Math.hypot(i[0],i[1])||1,o=i[0]/r,a=i[1]/r,l=(n*o+e*a)*.045-t*.9+Math.sin((n*-a+e*o)*.021+t*.07)*1.8,c=.5+.5*Math.sin(l);return s*(.35+.65*c*c)}var _S=9.81,Gu=(n,e,t,i,s,r=.75)=>{let o=Math.hypot(n,e),a=Math.PI*2/i;return{dir:[n/o,e/o],amp:t,len:i,steep:s,k:a,omega:Math.sqrt(_S*a)*r}},lf=[Gu(1,.35,.5,42,.55),Gu(.55,.85,.32,23,.5),Gu(-.35,1,.18,13,.45),Gu(.9,-.45,.1,7.5,.4)];function Om(n,e,t,i=40){let s=Math.min(1,Math.max(.25,i/12)),r=0;for(let o of lf)r+=o.amp*s*Math.sin(o.k*(o.dir[0]*n+o.dir[1]*e)-o.omega*t);return r}function Bm(n){let e=new Uint16Array(n.data.length);for(let i=0;i<e.length;i++)e[i]=Ta.toHalfFloat(n.data[i]);let t=new oi(e,n.res,n.res,vr,pn);return t.magFilter=qt,t.minFilter=qt,t.wrapS=t.wrapT=fi,t.needsUpdate=!0,t}var bS=`
${zt}
uniform sampler2D uHeight;
uniform float uHSize;
uniform vec3 uCenter;
uniform vec4 uW[4];
uniform vec2 uWA[4];
varying vec3 vWorld;
varying vec3 vN;
varying float vCrest;
varying float vDist;
void main() {
  vec3 p = position + vec3(uCenter.x, 0.0, uCenter.z);
  float dist = length(p.xz - cameraPosition.xz);
  float depth = max(-texture2D(uHeight, p.xz / uHSize + 0.5).r, 0.0);
  float shallow = clamp(depth / 12.0, 0.25, 1.0);
  float fade = 1.0 - smoothstep(260.0, 1000.0, dist);
  vec3 disp = vec3(0.0);
  float dhdx = 0.0, dhdz = 0.0, crest = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 d = uW[i].xy;
    float k = uW[i].z, w = uW[i].w;
    float a = uWA[i].x * shallow * fade;
    float q = uWA[i].y;
    float th = k * dot(d, p.xz) - w * uTime;
    float s = sin(th), c = cos(th);
    disp.x += q * a * d.x * c;
    disp.z += q * a * d.y * c;
    disp.y += a * s;
    dhdx += a * k * d.x * c;
    dhdz += a * k * d.y * c;
    crest += a * s;
  }
  p += disp;
  vN = normalize(vec3(-dhdx, 1.0, -dhdz));
  vCrest = crest;
  vWorld = p;
  vDist = dist;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,SS=`
${zt}
uniform sampler2D uHeight;
uniform float uHSize;
varying vec3 vWorld;
varying vec3 vN;
varying float vCrest;
varying float vDist;
void main() {
  float depth = max(-texture2D(uHeight, vWorld.xz / uHSize + 0.5).r, 0.0);
  vec3 V = normalize(cameraPosition - vWorld);
  vec2 rp = vWorld.xz * 0.35;
  float r1 = vnoise(rp + vec2(uTime * 0.6, uTime * 0.3));
  float r2 = vnoise(rp * 2.3 - vec2(uTime * 0.4, -uTime * 0.7));
  float near = 1.0 - smoothstep(60.0, 420.0, vDist);
  vec3 N = normalize(vN + vec3((r1 - 0.5) * 0.16 + (r2 - 0.5) * 0.08, 0.0, (r2 - 0.5) * 0.16 - (r1 - 0.5) * 0.07) * near);

  vec3 shallowC = vec3(0.24, 0.90, 0.82);
  vec3 midC = vec3(0.09, 0.63, 0.80);
  vec3 deepC = vec3(0.03, 0.29, 0.56);
  vec3 body = mix(shallowC, midC, smoothstep(0.6, 6.0, depth));
  body = mix(body, deepC, smoothstep(6.0, 32.0, depth));
  float ndl = max(dot(N, uLightDir), 0.0);
  vec3 lit = body * (uAmbient * 0.8 + uSunColor * (0.45 + 0.5 * ndl));
  float crest = smoothstep(0.12, 0.7, vCrest);
  lit += vec3(0.05, 0.36, 0.30) * crest * (uSunColor.g * 0.9 + 0.12) * smoothstep(1.5, 10.0, depth);

  vec3 R = reflect(-V, N);
  vec3 skyC = mix(uHorizon, uSkyTop, smoothstep(0.0, 0.5, R.y));
  float fres = 0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  fres = min(fres, 0.7);
  vec3 col = mix(lit, skyC, fres);

  // Glints follow the real sun by day and the moon (sun mirrored) at night.
  vec3 specDir = normalize(vec3(uSunDir.x, abs(uSunDir.y), uSunDir.z));
  float sd = max(dot(R, specDir), 0.0);
  float low = 1.0 - smoothstep(0.05, 0.4, specDir.y);
  col += uSunColor * (pow(sd, 70.0) * 0.9 + pow(sd, 12.0) * 0.25 * low);
  float spark = step(mix(0.9955, 0.985, low), sd) * step(0.55, vnoise(vWorld.xz * 1.8 + uTime * 1.7));
  col += vec3(1.0) * spark * 0.9 * min(1.0, uSunColor.r * 1.8);

  // Foam: solid at the waterline, bands rolling toward the shore, reef surf, whitecaps.
  float nf = vnoise(vWorld.xz * 0.45 + vec2(uTime * 0.2, 0.0));
  float nf2 = vnoise(vWorld.xz * 1.6 - vec2(0.0, uTime * 0.3));
  float edge = 1.0 - smoothstep(0.05, 0.45, depth + (nf2 - 0.5) * 0.25);
  float band = fract(depth * 1.05 - uTime * 0.32 + nf * 0.7);
  float lines = smoothstep(0.0, 0.05, band) * (1.0 - smoothstep(0.11, 0.19, band));
  float shoreMask = 1.0 - smoothstep(0.5, 2.4, depth);
  float foam = max(edge, lines * shoreMask * step(0.32, nf2));
  float cap = smoothstep(0.6, 0.85, vCrest) * step(0.62, vnoise(vWorld.xz * 0.22 + uTime * 0.08));
  foam = max(foam, cap * 0.8 * near);
  vec3 foamC = vec3(0.96, 0.99, 1.0) * (uAmbient * 0.65 + uSunColor * 0.8);
  col = mix(col, foamC, foam);

  float alpha = mix(0.38, 0.96, smoothstep(0.2, 7.0, depth));
  alpha = max(max(alpha, foam), fres);

  // Hidden cove: plankton glow at night, brighter in the surf and where the explorer stirs the water.
  float inCove = (1.0 - smoothstep(uCove.z * 0.55, uCove.z, length(vWorld.xz - uCove.xy))) * uCove.w * uNight;
  if (inCove > 0.001) {
    vec2 q = mat2(0.8, -0.6, 0.6, 0.8) * vWorld.xz;
    float sp = smoothstep(0.62, 0.86, vnoise(q * 1.7 + vec2(uTime * 0.5, -uTime * 0.35)) * 0.6 + vnoise(q * 4.3 - uTime * 0.3) * 0.4)
      * (0.55 + 0.45 * sin(uTime * 3.0 + vWorld.x * 4.0));
    float stir = exp(-pow(length(vWorld.xz - uPlayer.xz) / 3.2, 2.0)) * step(uPlayer.y, 1.6);
    vec3 glow = vec3(0.12, 0.85, 1.0) * (0.22 + sp * 0.9 + stir * 1.8 + foam * 1.2);
    col += glow * inCove;
    alpha = max(alpha, min(1.0, inCove * (0.55 + stir)));
  }
  float fogA = 1.0 - exp(-pow(vDist * uFogDensity, 2.0));
  gl_FragColor = vec4(applyFog(col, vDist), max(alpha, fogA));
}`;function Um(n,e,t=3200){let s=Math.log(t/12+1)/n,r=[0,0,0];for(let l=1;l<=n;l++){let c=12*(Math.exp(s*l)-1);for(let u=0;u<e;u++){let h=u/e*Math.PI*2;r.push(Math.cos(h)*c,0,Math.sin(h)*c)}}let o=[];for(let l=0;l<e;l++)o.push(0,1+(l+1)%e,1+l);for(let l=1;l<n;l++){let c=1+(l-1)*e,u=c+e;for(let h=0;h<e;h++){let d=(h+1)%e;o.push(c+h,c+d,u+h,c+d,u+d,u+h)}}let a=new Tt;return a.setAttribute("position",new Xe(r,3)),a.setIndex(o),a}function km(n,e,t=192){let i={...Be,uHeight:{value:e},uHSize:{value:n.size},uCenter:{value:new V},uW:{value:lf.map(o=>new Ct(o.dir[0],o.dir[1],o.k,o.omega))},uWA:{value:lf.map(o=>new be(o.amp,o.steep))}},s=new lt({uniforms:i,vertexShader:bS,fragmentShader:SS,transparent:!0}),r=new gt(Um(Math.round(t/2),t),s);return r.frustumCulled=!1,r.renderOrder=1,{get mesh(){return r},setResolution(o){r.geometry.dispose(),r.geometry=Um(Math.round(o/2),o)},update(o){i.uCenter.value.set(Math.round(o.x/4)*4,0,Math.round(o.z/4)*4)}}}var Xr={walk:4.5,run:9,swim:3,swimFast:4.5,gravity:30,jump:10,accel:14},cf=1.1,Wu=1.2,wS=Ve.craterRadius*.6,uf=.35,Vm=.3,Gm=(n,e)=>(n.base??e.height(n.x,n.z))+n.h;function Wm(n,e,t,i){let s=-1/0;if(!n.colliders)return s;for(let r of n.colliders(e,t)){if(!(r.h>0)||r.soft)continue;let o=e-r.x,a=t-r.z;if(o*o+a*a>r.r*r.r)continue;let l=Gm(r,n);l<=i+Vm&&l>s&&(s=l)}return s}function Xm(n,e,t,i){let s=n.height(e,t),r=Wm(n,e,t,i);return r>s?r:s}function ES(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}function Xu(n,e,t){let i=t.height(n,e),s={pos:[n,i,e],vel:[0,0,0],yaw:0,mode:"walk",speed:0,wading:0};return i<-cf&&(s.mode="swim",s.pos[1]=t.wave(n,e,t.t||0)-Wu),s}function qm(n,e,t,i,s){i=Math.min(Math.max(i,0),.1);let r=s.t||0,o=Math.min(1,Math.hypot(e.mx,e.mz)),a=-Math.sin(t),l=-Math.cos(t),c=Math.cos(t),u=-Math.sin(t),h=c*e.mx+a*e.mz,d=u*e.mx+l*e.mz,f=Math.hypot(h,d);f>1e-6&&(h/=f,d/=f);let p=n.pos[0],v=n.pos[2],m=s.height(p,v),g=n.mode==="swim"?e.run?Xr.swimFast:Xr.swim:e.run?Xr.run:Xr.walk;if(e.speedMul!=null&&(g*=e.speedMul),n.wading=n.mode==="walk"?Math.min(1,Math.max(0,-m/cf)):0,n.mode==="walk"&&-m>.25&&(g*=1-.35*n.wading),n.mode==="walk"&&f>1e-6){let U=s.height(p+h,v+d)-m;U>.6&&(g*=Math.max(.35,1-(U-.6)*.9))}let x=o*g,M=1-Math.exp(-Xr.accel*i);n.vel[0]+=(h*x-n.vel[0])*M,n.vel[2]+=(d*x-n.vel[2])*M;let y=0,S=0,b=Math.hypot(p,v);if(b>850){let U=3+(b-850)*.04;y-=p/b*U,S-=v/b*U}let _=p-Ve.x,A=v-Ve.z,L=Math.hypot(_,A);L<wS&&(L>.001?(y+=_/L*9,S+=A/L*9):y+=9);let E=p+(n.vel[0]+y)*i,I=v+(n.vel[2]+S)*i;if(s.colliders)for(let U=0;U<2;U++)for(let w of s.colliders(E,I)){if(n.mode==="swim"&&!w.sea)continue;let T=E-w.x,C=I-w.z,F=w.r+uf,P=T*T+C*C;if(P>=F*F||w.h>0&&n.pos[1]>=Gm(w,s)-Vm)continue;let N=Math.sqrt(P);if(N<1e-4){E=w.x+F;continue}E=w.x+T/N*F,I=w.z+C/N*F;let $=(n.vel[0]*T+n.vel[2]*C)/N;$<0&&(n.vel[0]-=$*T/N,n.vel[2]-=$*C/N)}n.speed=Math.hypot(n.vel[0],n.vel[2]),n.speed>.3&&(n.yaw=ES(n.yaw,Math.atan2(n.vel[0],n.vel[2]),1-Math.exp(-10*i)));let R=s.height(E,I),k=Wm(s,E,I,n.pos[1]),O=k>R?k:R,H=s.wave(E,I,r),D=R<-cf&&k===-1/0;if(n.mode==="air"){let U=n.vel[1];n.vel[1]-=Xr.gravity*i;let w=n.pos[1]+(U+n.vel[1])*.5*i;D&&w<=H-Wu?(n.mode="swim",w=H-Wu,n.vel[1]=0):w<=R?(w=R,n.mode="walk",n.vel[1]=0):n.vel[1]<=0&&w<=k&&(w=k,n.mode="walk",n.vel[1]=0),n.pos[1]=w}else D?(n.mode="swim",n.vel[1]=0,n.pos[1]+=(H-Wu-n.pos[1])*(1-Math.exp(-10*i))):(n.mode==="swim"&&(n.mode="walk"),e.jump?(n.mode="air",n.vel[1]=Xr.jump,n.pos[1]=Math.max(n.pos[1],O)):n.pos[1]-O>(n.onTop?.25:.9)?(n.mode="air",n.vel[1]=0):n.pos[1]=O);return n.onTop=n.mode==="walk"&&k>R&&n.pos[1]===k,n.pos[0]=E,n.pos[2]=I,n}var hf=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];function tt(n,e,t={}){let i=n.index?n.toNonIndexed():n,s=i.attributes.position.count,r=new Float32Array(s*3),o=typeof e=="number"?hf(e):e;for(let a=0;a<s;a++)r[a*3]=o[0],r[a*3+1]=o[1],r[a*3+2]=o[2];i.setAttribute("color",new Xt(r,3));for(let[a,l]of Object.entries(t)){let c=new Float32Array(s),u=i.attributes.position;for(let h=0;h<s;h++)c[h]=l(u.getX(h),u.getY(h),u.getZ(h));i.setAttribute(a,new Xt(c,1))}return i.attributes.normal||i.computeVertexNormals(),i}function ft(n){let e=Object.keys(n[0].attributes),t=0;for(let s of n)t+=s.attributes.position.count;let i=new Tt;for(let s of e){let r=n[0].attributes[s].itemSize,o=new Float32Array(t*r),a=0;for(let l of n)o.set(l.attributes[s].array,a),a+=l.attributes[s].array.length;i.setAttribute(s,new Xt(o,r))}return i.computeBoundingSphere(),i}function qu(n,e=.06,t=1){let i=n.attributes.color,s=t;for(let r=0;r<i.count;r+=3){s=s*16807%2147483647;let o=1+(s/2147483647-.5)*2*e;for(let a=r;a<Math.min(r+3,i.count);a++)i.setXYZ(a,i.getX(a)*o,i.getY(a)*o,i.getZ(a)*o)}return n}var ff=new V,pf=new V,Ym=new V,$m=new ke,df=new ke;function jm(n,e,t,i,s,r={mid:new V,end:new V}){let o=ff.subVectors(e,n),a=o.length();a<1e-6?(o.set(0,-1,0),a=1e-6):o.divideScalar(a);let l=a;a=Math.min(Math.max(a,Math.abs(t-i)+1e-4),t+i-1e-4);let c=(t*t+a*a-i*i)/(2*t*a),u=Math.sqrt(Math.max(0,1-c*c)),h=pf.copy(s).addScaledVector(o,-s.dot(o));return h.lengthSq()<1e-8&&h.set(0,0,1).addScaledVector(o,-o.z),h.normalize(),r.mid.copy(n).addScaledVector(o,t*c).addScaledVector(h,t*u),r.end.copy(n).addScaledVector(o,a),r.reach=l,r}function ml(n,e,t,i,s=new Rt){let r=ff.copy(n).normalize(),o=Ym.crossVectors(r,e).normalize(),a=pf.crossVectors(o,r);$m.makeBasis(r,a,o);let l=ff.copy(t).normalize(),c=Ym.crossVectors(l,i);c.lengthSq()<1e-10&&c.crossVectors(l,Math.abs(l.y)<.9?new V(0,1,0):new V(1,0,0)),c.normalize();let u=pf.crossVectors(c,l);return df.makeBasis(l,u,c),df.multiply($m.transpose()),s.setFromRotationMatrix(df)}var Jm=n=>n+"L",Qm=n=>n+"R";function Zm(n){let e=n>0?Jm:Qm,t=(i,s,r,o,a)=>[e(i),e(s),[r*n,o,a]];return[[e("clav"),"chest",[.03*n,.15,0]],t("upperArm","clav",.15,-.02,-.01),t("foreArm","upperArm",.03,-.28,0),t("hand","foreArm",.02,-.25,.01),t("thumb1","hand",-.012,-.025,.035),t("thumb2","thumb1",-.006,-.036,.018),t("index1","hand",-.004,-.085,.03),t("index2","index1",0,-.042,0),t("middle1","hand",-.004,-.09,.01),t("middle2","middle1",0,-.046,0),t("ring1","hand",-.004,-.087,-.01),t("ring2","ring1",0,-.042,0),t("pinky1","hand",-.002,-.078,-.028),t("pinky2","pinky1",0,-.034,0)]}function Km(n){let e=n>0?Jm:Qm;return[[e("thigh"),"hips",[.095*n,-.03,0]],[e("shin"),e("thigh"),[0,-.43,.01]],[e("foot"),e("shin"),[0,-.43,-.01]],[e("toes"),e("foot"),[0,-.07,.13]]]}var Yu=[["hips",null,[0,.98,0]],["spine","hips",[0,.12,0]],["chest","spine",[0,.16,0]],["neck","chest",[0,.2,0]],["head","neck",[0,.08,.01]],["jaw","head",[0,.06,.035]],["eyeL","head",[.042,.115,.098]],["eyeR","head",[-.042,.115,.098]],["lidL","head",[.042,.115,.098]],["lidR","head",[-.042,.115,.098]],["hairA","head",[0,.13,-.105]],["hairB","hairA",[0,-.1,-.035]],["pack","chest",[0,.02,-.15]],...Zm(1),...Zm(-1),...Km(1),...Km(-1)],$u=["thumb","index","middle","ring","pinky"];function gl(){let n={};for(let[e,t,i]of Yu){let s=t?n[t]:[0,0,0];n[e]=[s[0]+i[0],s[1]+i[1],s[2]+i[2]]}return n}function eg(){let n={},e=[];for(let[t,i,s]of Yu){let r=new Ro;r.name=t,r.position.set(s[0],s[1],s[2]),r.rotation.order="ZXY",n[t]=r,e.push(r),i&&n[i].add(r)}return{list:e,byName:n,root:n.hips,index:Object.fromEntries(e.map((t,i)=>[t.name,i]))}}var rt={skin:15775890,skinD:14260090,lip:14257012,hair:3876376,shirt:15233370,shirtD:12999238,shorts:13217916,shortsD:11112284,belt:5913124,sandal:7031347,strap:9395768,band:3116934,eyeW:16250094,iris:5209914,pupil:1446157,mouth:6170150,nail:16242374,pack:9067068,packD:7226928,roll:6060618,button:15985371},nt=(n,e,t)=>new V(n,e,t),TS=gl(),en=Object.fromEntries(Object.entries(TS).map(([n,e])=>[n,nt(...e)])),Mr=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},mf=class{constructor(e){this.index=e,this.pos=[],this.nor=[],this.col=[],this.si=[],this.sw=[],this.ind=[]}add(e,t,i){let s=(e.index,e),r=s.attributes.position,o=s.attributes.normal,a=this.pos.length/3,l=new V,c=new V;for(let u=0;u<r.count;u++){l.fromBufferAttribute(r,u),c.fromBufferAttribute(o,u),this.pos.push(l.x,l.y,l.z),this.nor.push(c.x,c.y,c.z);let h=typeof t=="function"?t(l,c):t,d=typeof h=="number"?hf(h):h;this.col.push(d[0],d[1],d[2]);let f=i(l).filter(([,v])=>v>1e-4).sort((v,m)=>m[1]-v[1]).slice(0,4),p=f.reduce((v,[,m])=>v+m,0)||1;for(let v=0;v<4;v++)this.si.push(f[v]?this.index[f[v][0]]:0),this.sw.push(f[v]?f[v][1]/p:0)}if(s.index)for(let u=0;u<s.index.count;u++)this.ind.push(a+s.index.getX(u));else for(let u=0;u<r.count;u++)this.ind.push(a+u)}build(){let e=new Tt;return e.setAttribute("position",new Xe(this.pos,3)),e.setAttribute("normal",new Xe(this.nor,3)),e.setAttribute("color",new Xe(this.col,3)),e.setAttribute("skinIndex",new Ur(this.si,4)),e.setAttribute("skinWeight",new Xe(this.sw,4)),e.setIndex(this.ind),e.computeBoundingSphere(),e}},jt=n=>()=>[[n,1]],ls=(n,e,t,i,s)=>r=>{let o=r.clone().sub(t).dot(i),a=Mr(-s,s,o);return[[n,1-a],[e,a]]},tg=n=>e=>{if(e.y<=n[0][1])return[[n[0][0],1]];for(let t=0;t<n.length-1;t++){let[i,s]=n[t],[r,o]=n[t+1];if(e.y<=o){let a=Mr(s,o,e.y);return[[i,1-a],[r,a]]}}return[[n[n.length-1][0],1]]},AS=(n,e,t)=>i=>{let s=t(i);return s<=0?n(i):s>=1?e(i):[...n(i).map(([r,o])=>[r,o*(1-s)]),...e(i).map(([r,o])=>[r,o*s])]},Yr=(n,e)=>e.clone().sub(n).normalize();function ju(n,e,t,{seg:i=10,rings:s=6,cap:r=3,sx:o=1,sz:a=1,side:l=nt(1,0,0)}={}){let c=n.distanceTo(e),u=t(0),h=t(1),d=[];for(let p=0;p<=r;p++){let v=p/r*Math.PI/2;d.push(new be(Math.max(1e-4,u*Math.sin(v)),-u*Math.cos(v)))}for(let p=1;p<s;p++){let v=p/s;d.push(new be(t(v),v*c))}for(let p=0;p<=r;p++){let v=p/r*Math.PI/2;d.push(new be(Math.max(1e-4,h*Math.cos(v)),c+h*Math.sin(v)))}let f=new Ws(d,i);return f.scale(o,1,a),f.applyQuaternion(ml(nt(0,1,0),nt(1,0,0),Yr(n,e),l)),f.translate(n.x,n.y,n.z),f}var ni=(n,e,t,i,s)=>ju(n,e,r=>t+(i-t)*r,s);function wn(n,e,t,i,s=12,r=8,o){let a=new Jt(1,s,r);return a.scale(e,t,i),o&&a.applyQuaternion(o),a.translate(n.x,n.y,n.z),a}function qr(n,e,t,i=0,s=0,r=0,o=18){let a=new Oi(e,t,5,o);return a.rotateX(Math.PI/2+i),a.rotateY(s),a.rotateZ(r),a.translate(n.x,n.y,n.z),a}function ng(n,e,t,i=22,s=0,r=0,o=0){let a=new Ws(n.map(([l,c])=>new be(l,c)),i);return a.scale(e,1,t),a.translate(s,0,r+o),a}function RS(n){let e=new mf(n),t=nt(0,1,0),i=en.head.clone().add(nt(0,.105,.012)),s=x=>Mr(i.y-.025,i.y-.075,x.y)*Mr(i.z-.03,i.z+.05,x.z),r=AS(jt("head"),jt("jaw"),s),o=wn(i,.106,.118,.11,26,20);{let x=o.attributes.position;for(let M=0;M<x.count;M++){let y=x.getX(M)-i.x,S=x.getY(M)-i.y,b=x.getZ(M)-i.z,_=Mr(0,-.1,S);x.setXYZ(M,i.x+y*(1-.18*_),i.y+S,i.z+b*(b<0?.93:1)+_*.012)}o.computeVertexNormals()}e.add(o,rt.skin,r),e.add(wn(i.clone().add(nt(0,-.082,.058)),.045,.032,.04),rt.skin,jt("jaw")),e.add(wn(i.clone().add(nt(0,-.01,.112)),.016,.026,.02,10,8),rt.skin,jt("head")),e.add(wn(i.clone().add(nt(0,-.03,.122)),.014,.012,.012,10,8),rt.skinD,jt("head"));for(let x of[1,-1])e.add(wn(i.clone().add(nt(.105*x,-.005,-.005)),.014,.03,.022,8,6),rt.skin,jt("head")),e.add(wn(i.clone().add(nt(.109*x,-.005,-.003)),.006,.019,.012,8,6),rt.skinD,jt("head")),e.add(wn(i.clone().add(nt(.058*x,-.033,.08)),.024,.018,.012,8,6),15904144,jt("head"));for(let x of["L","R"]){let M=en["eye"+x];e.add(wn(M,.024,.024,.024,12,10),_=>{let A=_.clone().sub(M).normalize();return A.z>.95?rt.pupil:A.z>.82?rt.iris:rt.eyeW},jt("eye"+x));let y=new Jt(.0272,12,8,0,Math.PI,0,1.68);y.translate(M.x,M.y,M.z),e.add(y,_=>_.y<M.y+.004?2759958:rt.skin,jt("lid"+x));let S=new Jt(.0262,12,4,0,Math.PI,2.05,.5);S.translate(M.x,M.y,M.z),e.add(S,rt.skinD,jt("head"));let b=x==="L"?1:-1;e.add(ni(i.clone().add(nt(.018*b,.052,.1)),i.clone().add(nt(.068*b,.047,.083)),.007,.005,{seg:6,rings:2,cap:2}),rt.hair,jt("head"))}let a=i.clone().add(nt(0,-.062,.103));e.add(wn(a,.024,.0075,.008,12,6),rt.mouth,x=>x.y<a.y?[["jaw",1]]:[["head",1]]),e.add(ni(a.clone().add(nt(-.024,.006,-.004)),a.clone().add(nt(.024,.006,-.004)),.0042,.0042,{seg:6,rings:3,cap:2}),rt.lip,jt("head")),e.add(ni(a.clone().add(nt(-.021,-.008,-.002)),a.clone().add(nt(.021,-.008,-.002)),.005,.005,{seg:6,rings:3,cap:2}),rt.lip,jt("jaw"));let l=i.clone().add(nt(0,.006,-.006)),c=new Jt(.117,22,12,0,Math.PI*2,0,1.95);{let x=c.attributes.position;for(let M=0;M<x.count;M++){let y=x.getX(M),S=x.getY(M),b=x.getZ(M);b>.045&&S<.05&&(y*=.88,S*=.88,b*=.88),Math.abs(y)>.08&&S<-.03&&b>-.04&&(y*=.9,b*=.9),x.setXYZ(M,y+l.x,S+l.y,b+l.z)}c.computeVertexNormals()}e.add(c,rt.hair,jt("head")),e.add(qr(i.clone().add(nt(0,.05,-.006)),.114,.013,-.32,0,0,26),rt.band,jt("head"));let u=i.clone().add(nt(0,.022,-.112));e.add(wn(u,.02,.016,.014),rt.band,jt("head"));for(let x of[1,-1])e.add(ni(u,u.clone().add(nt(.035*x,-.07,-.025)),.012,.004,{seg:5,rings:3,cap:2,sz:.4}),rt.band,ls("head","hairA",u,nt(0,-1,0),.03));e.add(qr(en.hairA,.024,.008,.5,0,0,12),rt.band,jt("hairA"));let h=en.hairB.clone().add(nt(0,-.11,-.02));e.add(ni(en.hairA,en.hairB,.026,.034,{seg:8,rings:4,cap:2}),rt.hair,ls("hairA","hairB",en.hairB,Yr(en.hairA,en.hairB),.04)),e.add(ni(en.hairB,h,.034,.006,{seg:8,rings:4,cap:2}),rt.hair,jt("hairB")),e.add(ni(en.neck.clone().add(nt(0,-.04,-.005)),en.head.clone().add(nt(0,.05,0)),.056,.049,{seg:12,rings:4}),rt.skin,tg([["chest",en.neck.y-.02],["neck",en.neck.y+.04],["neck",en.head.y-.01],["head",en.head.y+.03]]));let d=x=>{let M=tg([["hips",1],["spine",1.11],["chest",1.25]])(x),y=Mr(.1,.17,Math.abs(x.x))*Mr(1.3,1.42,x.y)*.6;return y<=0?M:[...M.map(([S,b])=>[S,b*(1-y)]),[x.x>0?"clavL":"clavR",y]]};e.add(ng([[0,.95],[.166,.96],[.152,1.05],[.163,1.17],[.183,1.29],[.178,1.37],[.135,1.43],[.07,1.465],[0,1.47]],1,.66,20,0,0,.005),x=>x.y<.985?rt.shirtD:rt.shirt,d);let f=[[.152,1.05],[.163,1.17],[.183,1.29],[.178,1.37],[.135,1.43]],p=(x,M)=>{let y=f[0][0];for(let S=0;S<f.length-1;S++){let[b,_]=f[S],[A,L]=f[S+1];M>=_&&M<=L&&(y=b+(A-b)*(M-_)/(L-_))}return .66*Math.sqrt(Math.max(0,y*y-x*x))*Math.cos(Math.PI/20)+.005};for(let x=0;x<3;x++){let M=1.12+x*.1;e.add(wn(nt(0,M,p(0,M)+.001),.0065,.0065,.003,6,4),rt.button,d)}let v=x=>{let M=Mr(.88,.78,x.y);return M>0?[["hips",1-M*.6],[x.x>0?"thighL":"thighR",M*.6]]:[["hips",1]]};e.add(ng([[0,.79],[.13,.795],[.168,.85],[.176,.95],[.17,1.02],[0,1.025]],1,.7,20),rt.shorts,v),e.add(qr(nt(0,.995,0),.172,.013,0,0,0,22).scale(1,1,.71),rt.belt,jt("hips")),e.add(wn(nt(0,.995,.125),.022,.016,.008,8,6),13148746,jt("hips"));for(let x of[1,-1]){let M=k=>k+(x>0?"L":"R"),y=en[M("upperArm")],S=en[M("foreArm")],b=en[M("hand")],_=Yr(y,S),A=Yr(S,b),L=ls(M("clav"),M("upperArm"),y,_,.05);e.add(wn(y.clone().add(nt(-.005*x,0,0)),.068,.066,.064,10,7),rt.shirt,k=>[[M("clav"),.5],[M("upperArm"),.5]]),e.add(ni(y,S,.05,.041,{seg:10,rings:4}),rt.skin,L);let E=y.clone().lerp(S,.45);e.add(ni(y.clone().add(nt(0,.01,0)),E,.066,.058,{seg:10,rings:3}),rt.shirt,L),e.add(qr(E,.058,.008,0,0,x*.1,14),rt.shirtD,jt(M("upperArm"))),e.add(ju(S,b,k=>.04+.006*Math.sin(Math.PI*Math.min(1,k*1.6))-.012*k,{seg:10,rings:4,sx:1,sz:1.15}),rt.skin,ls(M("upperArm"),M("foreArm"),S,A,.04));let I=b.clone().add(nt(-.006*x,-.045,.002));e.add(wn(I,.019,.05,.041,10,8),rt.skin,ls(M("foreArm"),M("hand"),b,nt(0,-1,0),.025)),e.add(wn(b.clone().add(nt(-.012*x,-.035,.03)),.017,.026,.017,8,6),rt.skin,k=>[[M("hand"),.6],[M("thumb1"),.4]]);let R={thumb:[.0125,.03],index:[.0098,.036],middle:[.0102,.04],ring:[.0096,.036],pinky:[.0085,.029]};for(let k of $u){let O=en[M(k+"1")],H=en[M(k+"2")],[D,U]=R[k],w=Yr(O,H),T=H.clone().addScaledVector(w,U);e.add(ni(O,H,D,D*.93,{seg:6,rings:1,cap:2}),rt.skin,ls("hand"+(x>0?"L":"R"),M(k+"1"),O,w,.009)),e.add(ni(H,T,D*.92,D*.8,{seg:6,rings:2,cap:2}),C=>{let F=C.clone().sub(H).dot(w)/U,P=(C.x-(H.x+w.x*F*U))*x;return F>.62&&P>D*.35?rt.nail:rt.skin},ls(M(k+"1"),M(k+"2"),H,w,.008))}}for(let x of[1,-1]){let M=T=>T+(x>0?"L":"R"),y=en[M("thigh")],S=en[M("shin")],b=en[M("foot")],_=en[M("toes")],A=Yr(y,S),L=Yr(S,b),E=ls("hips",M("thigh"),y.clone().add(nt(0,-.06,0)),A,.06),I=ls(M("thigh"),M("shin"),S,L,.045),R=T=>{let C=E(T)[0][1],F=I(T)[1][1];return[["hips",C],[M("thigh"),Math.max(0,1-C-F)],[M("shin"),F]]};e.add(ni(y,S,.078,.056,{seg:12,rings:3}),rt.skin,R);let k=.67;e.add(ni(nt(y.x+.005*x,.93,0),nt(y.x+.012*x,k,.005),.094,.083,{seg:12,rings:3,cap:2}),rt.shorts,E),e.add(qr(nt(y.x+.012*x,k+.005,.005),.083,.009,0,0,0,14),rt.shortsD,jt(M("thigh"))),e.add(wn(S.clone().add(nt(0,.005,.02)),.05,.055,.045,10,7),rt.skin,()=>[[M("thigh"),.45],[M("shin"),.55]]),e.add(ju(S,b,T=>.052+.012*Math.sin(Math.PI*Math.min(1,T*2.2))*(T<.45?1:.5)-.02*T,{seg:12,rings:5,sz:1.1}),rt.skin,ls(M("thigh"),M("shin"),S,L,.045));let O=ls(M("shin"),M("foot"),b,nt(0,-1,0),.03),H=b.clone().add(nt(0,-.055,-.045)),D=_.clone().add(nt(-.004*x,-.002,-.012));e.add(ju(H,D,T=>.034+.008*Math.sin(Math.PI*T),{seg:10,rings:4,sx:1.12,sz:.72,side:nt(1,0,0)}),rt.skin,T=>T.z>D.z-.01?[[M("foot"),.5],[M("toes"),.5]]:O(T)),e.add(wn(b.clone().add(nt(0,.005,0)),.038,.04,.042,10,7),rt.skin,O);for(let T of[1,-1])e.add(wn(b.clone().add(nt(.033*T,0,-.005)),.012,.014,.012,6,4),rt.skin,jt(M("foot")));let U=[[-.022,.0145,.042],[-.004,.0105,.036],[.011,.0098,.032],[.024,.0092,.028],[.035,.0085,.022]];for(let[T,C,F]of U){let P=_.clone().add(nt(T*x,-.012,.004-Math.abs(T)*.4)),N=P.clone().add(nt(T*x*.15,-.004,F));e.add(ni(P,N,C,C*.85,{seg:5,rings:1,cap:2,sx:1,sz:.8,side:nt(1,0,0)}),$=>$.z>N.z-C*.6&&$.y>N.y+C*.2?rt.nail:rt.skin,jt(M("toes")))}let w=wn(nt(b.x+.008*x,.012,.045),.05,.012,.125,14,6);e.add(w,rt.sandal,T=>T.z>_.z-.01?[[M("toes"),1]]:[[M("foot"),1]]),e.add(qr(_.clone().add(nt(.003*x,-.01,-.02)),.042,.007,0,0,Math.PI/2,10).scale(1,.7,1).translate(0,.005,0),rt.strap,()=>[[M("foot"),.6],[M("toes"),.4]]),e.add(qr(b.clone().add(nt(0,.01,-.005)),.042,.007,0,0,0,10),rt.strap,jt(M("foot")))}let m=en.pack.clone().add(nt(0,.02,-.02)),g=new xt(.27,.33,.13,3,3,2);{let x=g.attributes.position;for(let M=0;M<x.count;M++){let y=x.getX(M),S=x.getY(M),b=x.getZ(M),_=1-.18*(Math.abs(y)/.135)*(Math.abs(S)/.165);x.setXYZ(M,y*_+m.x,S+m.y,b*(b<0?1:.8)+m.z)}g.computeVertexNormals()}e.add(g,x=>x.y>m.y+.1?rt.packD:rt.pack,jt("pack")),e.add(wn(m.clone().add(nt(0,-.05,-.07)),.09,.07,.03,10,8),rt.packD,jt("pack")),e.add(ni(m.clone().add(nt(-.16,.2,0)),m.clone().add(nt(.16,.2,0)),.045,.045,{seg:10,rings:3,cap:2}),rt.roll,jt("pack"));for(let x of[1,-1]){let M=[nt(.08*x,1.42,-.07),nt(.088*x,1.448,0)];for(let y of[1.42,1.37,1.31,1.25,1.2]){let S=(.092+(1.42-y)*.05)*x;M.push(nt(S,y,p(Math.abs(S),y)+.006))}for(let y=0;y<M.length-1;y++)e.add(ni(M[y],M[y+1],.012,.012,{seg:6,rings:1,cap:1,sx:1.8,sz:.5,side:nt(1,0,0)}),rt.packD,d)}return e.build()}var CS=`
${zt}
#include <skinning_pars_vertex>
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 transformed = vec3(position);
  vec3 objectNormal = vec3(normal);
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  vN = normalize(mat3(modelMatrix) * objectNormal);
  vColor = color;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,IS=`
${zt}
uniform float uWet;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 n = normalize(vN);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 alb = vColor * (1.0 - 0.18 * uWet);
  // In the jungle the explorer walks through shade and flecks of sun, like the plants around.
  float cover = canopyAt(uPlayer.xz);
  float sun = leafSun(vWorld, cover);
  vec3 col = natLight(alb, n, vWorld, 1.0, sun, leafSky(cover)) + alb * fireGlow(vWorld, n);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  col += (uSunColor * 0.4 + uSkyTop * 0.12) * rim * 0.5;
  // Wet skin and cloth shine a little after a swim.
  col += natSpec(n, vWorld, 0.15 + 0.6 * uWet);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`,PS=`
#include <skinning_pars_vertex>
void main() {
  vec3 transformed = vec3(position);
  #include <skinbase_vertex>
  #include <skinning_vertex>
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(transformed, 1.0);
}`,LS="void main() { gl_FragColor = vec4(1.0); }",ig=1.12,sg=["head","jaw","eyeL","eyeR","lidL","lidR","hairA","hairB"];function rg(){let n=eg(),e=RS(n.index);{let s=gl().head,r=new Set(sg.map(c=>n.index[c])),o=e.attributes.position,a=e.attributes.skinIndex,l=e.attributes.skinWeight;for(let c=0;c<o.count;c++){let u=0;for(let d=0;d<4;d++)r.has(a.getComponent(c,d))&&(u+=l.getComponent(c,d));if(u<=0)continue;let h=1+(ig-1)*u;o.setXYZ(c,s[0]+(o.getX(c)-s[0])*h,s[1]+(o.getY(c)-s[1])*h,s[2]+(o.getZ(c)-s[2])*h)}for(let c of sg)c!=="head"&&n.byName[c].position.multiplyScalar(ig);e.computeBoundingSphere()}let t=new lt({uniforms:{...Be,uWet:{value:0}},vertexShader:CS,fragmentShader:IS,vertexColors:!0});t.userData.depth=new lt({vertexShader:PS,fragmentShader:LS});let i=new Ra(e,t);return i.add(n.root),i.bind(new Ca(n.list)),i.frustumCulled=!1,{mesh:i,rig:n}}var lg=gl(),Tn=n=>new V(...lg[n]),cg=Tn("shinL").distanceTo(Tn("thighL")),ug=Tn("footL").distanceTo(Tn("shinL")),DS=Tn("foreArmL").distanceTo(Tn("upperArmL")),zS=Tn("handL").distanceTo(Tn("foreArmL")),gf=(cg+ug)*.995,En=Math.PI*2,$n=(n,e,t)=>Math.min(t,Math.max(e,n)),un=(n,e,t)=>{let i=$n((t-n)/(e-n),0,1);return i*i*(3-2*i)},Zt=(n,e,t)=>n+(e-n)*t,vi=(n,e)=>1-Math.exp(-n*e),ui=[["L",1],["R",-1]],jo=Yu.map(n=>n[0]);function NS(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var on=(n,e,t,i=.08)=>un(e-i,e+i,n)*(1-un(t-i,t+i,n)),_r=n=>e=>e>=n?1:0,xf=(n,e,t)=>i=>Math.max(0,Math.min(t,Math.floor((i-n)/e)+1)),Zo=(n,e,t)=>[Zt(n[0],e[0],t),Zt(n[1],e[1],t),Zt(n[2],e[2],t)];function og(n,e){n.hips(0,-.44*e,-.08*e),n.e("thighR",-1.45*e,0,0),n.e("shinR",1.5*e,0,0),n.e("footR",-.05*e,0,0),n.e("thighL",.05*e,0,.05*e),n.e("shinL",1.55*e,0,0),n.e("footL",.75*e,0,0)}var ag={pick:{dur:1.4,hits:_r(.71),pose(n,e){let t=on(e,.22,.78,.18);n.hips(0,-.6*t,-.14*t),n.e("spine",.55*t,0,0),n.e("chest",.42*t,0,0),n.e("neck",.15*t,0,0),n.e("head",.2*t,0,0),n.hand("R",[-.1,.06,.42],on(e,.3,.62,.12)),n.hand("L",[.18,.62,.3],t*.6),n.curl("R",e>.5?1:.1)}},reach:{dur:1.7,hits:_r(.83),pose(n,e){let t=on(e,.18,.72,.16);n.heels(.55*t),n.hips(0,.06*t,0),n.e("spine",-.1*t,0,0),n.e("neck",-.3*t,0,0),n.e("head",-.25*t,0,0),n.hand("R",[.02,2.22,.32],on(e,.22,.62,.14)),n.hand("L",[.2,1.75,.28],t*.7),n.curl("R",e>.48?1:.05)}},shake:{dur:2,hits:xf(.547,1/6.4,6),pose(n,e,t){let i=on(e,.15,.85,.12),s=Math.sin(t*En*3.2)*i;n.hips(0,-.08*i,-.06*i+.05*s),n.e("spine",.15*i-.1*s,0,0);for(let[r,o]of ui)n.hand(r,[.11*o,1.25+.03*s,.36+.04*s],i);n.curl("L",1.1*i),n.curl("R",1.1*i)}},chop:{dur:3.3,hits:xf(.674,1.1,3),pose(n,e,t){let i=t/1.1%1,s=on(e,.06,.94,.06),r=i<.5?un(0,.5,i):1-un(.5,.66,i);n.hips(0,-.07*s,0),n.e("spine",(-.12*r+.32*(1-r))*s,(.25*r-.2*(1-r))*s,0),n.e("chest",.1*(1-r)*s,(.2*r-.15*(1-r))*s,0);for(let[o,a]of ui)n.e("upperArm"+o,Zt(-.85,-2.5,r)*s,0,-.32*a*s),n.e("foreArm"+o,Zt(-.25,-1.1,r)*s,0,0),n.e("hand"+o,.2*s,0,0),n.curl(o,1.25*s)}},drink:{dur:2.8,legsFK:!0,hits:_r(1.68),pose(n,e){let t=on(e,.12,.88,.12),i=on(e,.25,.48,.07),s=on(e,.56,.82,.08);n.hips(0,-.46*t,-.06*t);for(let[r]of ui)n.e("thigh"+r,-.05*t,0,0),n.e("shin"+r,1.55*t,0,0),n.e("foot"+r,.75*t,0,0);n.e("spine",(.55*i+.15)*t,0,0),n.e("chest",.35*i*t,0,0),n.e("neck",(.2*i-.15*s)*t,0,0),n.e("head",(.2*i-.25*s)*t,0,0);for(let[r,o]of ui)n.hand(r,[.05*o,.1,.42],i*t),n.hand(r,[.035*o,-.07,.07],s*t,"mouth"),n.curl(r,.35*t);n.jaw(.25*s)}},eat:{dur:2.3,hits:_r(.7),pose(n,e,t){let i=on(e,.2,.42,.08)+on(e,.55,.75,.08);n.hand("R",[-.01,-.06,.035],i,"mouth"),n.e("neck",.05*i,0,0),n.e("head",.08*i,0,0),n.curl("R",.9),n.jaw(i*.3+(1-i)*.12*Math.max(0,Math.sin(t*En*4.5))*on(e,.1,.95,.05))}},build:{dur:2.4,hits:xf(.516,.8,3),pose(n,e,t){let i=t/.8%1,s=on(e,.08,.92,.08),r=i<.55?un(0,.55,i):1-un(.55,.68,i);n.hips(0,-.3*s,-.05*s),n.e("spine",.35*s,0,0),n.e("chest",.12*s,.1*s,0),n.e("neck",.2*s,0,0),n.e("upperArmR",Zt(-.55,-1.9,r)*s,0,.15*s),n.e("foreArmR",Zt(-.4,-1.4,r)*s,0,0),n.e("handR",Zt(.35,-.3,r)*s,0,0),n.curl("R",1.2*s),n.hand("L",[.1,.62,.52],s),n.curl("L",.8*s)}},craft:{dur:2.6,legsFK:!0,pose(n,e,t){let i=on(e,.12,.88,.12),s=Math.sin(t*En*1.6);n.hips(0,-.44*i,-.08*i),n.e("thighR",-1.45*i,0,0),n.e("shinR",1.5*i,0,0),n.e("footR",-.05*i,0,0),n.e("thighL",.05*i,0,.05*i),n.e("shinL",1.55*i,0,0),n.e("footL",.75*i,0,0),n.e("spine",.3*i,0,0),n.e("neck",.35*i,0,0),n.e("head",.15*i,0,0),n.hand("R",[-.08,.66+.03*s,.42],i),n.hand("L",[.08,.64-.03*s,.4],i),n.curl("R",.9*i),n.curl("L",.7*i)}},sit:{dur:4,loop:!0,legsFK:!0,pose(n,e,t,i){let s=Math.sin(t*En*.22);n.hips(0,-.84*i,-.12*i);for(let[r,o]of ui)n.e("thigh"+r,-2.2*i,0,.14*o*i),n.e("shin"+r,1.45*i,0,0),n.e("foot"+r,-.2*i,0,0),n.hand(r,[.14*o,.42,.42],i),n.curl(r,.5*i);n.e("spine",(.22+.01*s)*i,0,0),n.e("chest",.05*i,0,0),n.e("neck",-.05*i,0,0)}},seat:{dur:4,loop:!0,legsFK:!0,pose(n,e,t,i){let s=Math.sin(t*En*.22);n.hips(0,-.43*i,-.02*i);for(let[r,o]of ui)n.e("thigh"+r,-1.5*i,0,.1*o*i),n.e("shin"+r,1.45*i,0,0),n.e("foot"+r,.05*i,0,0),n.hand(r,[.2*o,.5,.22],i),n.curl(r,.5*i);n.e("spine",(-.06+.01*s)*i,0,0),n.e("chest",.02*i,0,0),n.e("neck",.05*i,0,0)}},sleep:{dur:5,loop:!0,legsFK:!0,pose(n,e,t,i){n.hips(0,-.8*i,0),n.e("hips",0,0,1.5*i),n.e("thighL",-.85*i,0,0),n.e("shinL",1.3*i,0,0),n.e("thighR",-.6*i,0,0),n.e("shinR",1*i,0,0),n.e("spine",.2*i,0,0),n.e("neck",.15*i,0,-.35*i),n.e("upperArmL",-2.4*i,0,.2*i),n.e("foreArmL",-1.6*i,0,0),n.e("upperArmR",-.9*i,0,-.3*i),n.e("foreArmR",-.9*i,0,0),n.curl("L",.6*i),n.curl("R",.6*i),n.lids(i)}},stretch:{dur:2.6,pose(n,e){let t=on(e,.22,.75,.18);n.heels(.3*t),n.hips(0,.03*t,0),n.e("spine",-.18*t,0,0),n.e("chest",-.1*t,0,0),n.e("neck",-.25*t,0,0);for(let[i,s]of ui)n.e("upperArm"+i,-2.85*t,0,.25*s*t),n.e("foreArm"+i,-.25*t,0,0),n.curl(i,-.1*t);n.jaw(.4*on(e,.3,.6,.1)),n.lids(.6*on(e,.3,.6,.1))}},shoot:{dur:1.6,hits:_r(.9),pose(n,e){let t=on(e,.12,.86,.1),i=un(.24,.5,e),s=un(.56,.6,e);n.hips(0,-.04*t,0),n.e("spine",0,-.32*t,0),n.e("chest",-.04*t,-.22*t,0),n.e("neck",0,.28*t,0),n.e("head",0,.22*t,0),n.hand("L",[.05,1.45,.64],t);let r=[.03,1.46,.5],o=[-.08,1.52,.06],a=[-.2,1.5,-.05];n.hand("R",s>0?Zo(o,a,s):Zo(r,o,i),t),n.curl("L",1.15*t),n.curl("R",.85*t*(1-s))}},throw:{dur:1.5,hits:_r(.84),pose(n,e){let t=on(e,.06,.88,.1),i=un(.08,.42,e),s=un(.5,.58,e),r=un(.58,.8,e),o=i*(1-s);n.hips(0,-.06*t,(-.08*o+.12*s)*t),n.e("spine",(-.12*o+.32*s*(1-.5*r))*t,(-.5*o+.25*s)*t,0),n.e("chest",(-.05*o+.1*s)*t,(-.25*o+.15*s)*t,0),n.e("neck",0,(.45*o-.2*s)*t,0),n.e("head",0,(.3*o-.1*s)*t,0);let a=[-.22,1.2,.15],l=[-.3,1.68,-.42],c=[-.12,1.62,.62],u=[-.02,1.12,.42];n.hand("R",e<.5?Zo(a,l,i):e<.58?Zo(l,c,s):Zo(c,u,r),t),n.hand("L",Zo([.22,1.5,.55],[.28,.95,-.05],s),t*i),n.curl("R",1.15*t*(1-s)),n.curl("L",.3*t)}},skin:{dur:2.8,legsFK:!0,hits:_r(2.1),pose(n,e,t){let i=on(e,.1,.9,.1),s=Math.sin(t*En*2.2);og(n,i),n.hips(0,-.06*i,-.02*i),n.e("spine",.48*i,0,0),n.e("chest",.14*i,0,0),n.e("neck",.3*i,0,0),n.e("head",.2*i,0,0),n.hand("R",[-.06+.05*s,.34,.56+.04*s],i),n.hand("L",[.13,.32,.5],i),n.curl("R",1.1*i),n.curl("L",.6*i)}},cook:{dur:3.4,legsFK:!0,hits:_r(2.9),pose(n,e,t){let i=on(e,.1,.9,.1),s=Math.sin(t*En*.8);og(n,i),n.e("spine",.22*i,0,0),n.e("neck",.2*i,0,0),n.e("head",.1*i,0,0),n.hand("R",[-.08,.74+.02*s,.48],i),n.hand("L",[.17,.52,.3],i*.8),n.curl("R",1*i),n.curl("L",.5*i)}}};function hg(n,e){let t=n.byName,i=Object.fromEntries(jo.map(w=>[w,[0,0,0]])),s=Object.fromEntries(jo.map(w=>[w,[0,0,0]])),r=Object.fromEntries(jo.map(w=>[w,t[w].position.clone()])),o=NS(7),a=new V,l=new V,c=new V,u=new Rt,h=new Rt,d=new Rt,f=new Rt,p=new Rt,v=new V(0,1,0),m=Tn("shinL").sub(Tn("thighL")).normalize(),g=Tn("footL").sub(Tn("shinL")).normalize(),x={L:Tn("foreArmL").sub(Tn("upperArmL")).normalize(),R:Tn("foreArmR").sub(Tn("upperArmR")).normalize()},M={L:Tn("handL").sub(Tn("foreArmL")).normalize(),R:Tn("handR").sub(Tn("foreArmR")).normalize()},y={phase:0,swimPhase:0,swim:0,air:0,run:0,move:0,wade:0,tread:1,crawl:0,drop:0,land:0,landV:0,lastMode:"walk",lastY:null,vy:0,lastYaw:null,yawRate:0,fatigue:0,blinkT:2,blink:1,gazeT:2,gaze:[0,0],look:[0,0],idleT:0,shiftT:3,shift:0,shiftTo:0,hair:[0,0,0,0],prevHead:null,headVel:new V,wet:0,stepState:[!0,!0],strokeL:0,crawlHandIn:[!1,!1]},S=[{stance:!0,s:.5},{stance:!0,s:.5}],b=null,_=[],A=w=>{for(let T of jo){let C=w[T];C[0]=C[1]=C[2]=0}},L=(w,T,C,F,P,N=1)=>{let $=w[T];$[0]+=C*N,$[1]+=F*N,$[2]+=P*N},E=(w,T,C,F=1,P=0)=>{let N=T==="L"?1:-1;$u.forEach(($,q)=>{if($==="thumb"){L(w,"thumb1"+T,.25*C,0,-N*.35*C,F),L(w,"thumb2"+T,0,0,-N*.55*C,F);return}let Z=.9+q*.07;L(w,$+"1"+T,0,0,-N*1.15*C*Z,F),L(w,$+"2"+T,0,0,-N*1.35*C*Z,F),L(w,$+"1"+T,(q-2.5)*P*.12,0,0,F)})},I=new Rt,R=new Rt,k=new V;function O(w,T,C,F,P){return I.setFromAxisAngle(k.set(0,0,1),C),R.setFromAxisAngle(k.set(1,0,0),T+F),P.copy(w).multiply(I).multiply(R)}function H(w,T,C=1){w.parent.getWorldQuaternion(d).invert().multiply(T),C>=1?w.quaternion.copy(d):w.quaternion.slerp(d,C),w.updateMatrixWorld(!0)}function D(w,T,C,F,P,N,$,q,Z,J){let ie=w.getWorldPosition(new V),xe=jm(ie,q,C,F,Z),ze=l.copy(Z),Ce=c.subVectors(xe.mid,ie).normalize();ml(P,$,Ce,ze,u),H(w,u,J);let Ge=new V().subVectors(xe.end,xe.mid).normalize();return ml(N,$,Ge,ze,h),H(T,h,J),xe}function U(w,T,C){T=Math.min(Math.max(T,1e-4),.1);let F=C.t||0,P=w.speed||0,N=y,$=w.mode==="swim"?1:0;N.swim+=($-N.swim)*vi(5,T),N.lastY!==null&&(N.vy=Zt(N.vy,(w.pos[1]-N.lastY)/T,vi(20,T))),N.lastY=w.pos[1];let q=w.mode==="air"?1:0;if(N.air+=(q-N.air)*vi(12,T),N.lastMode==="air"&&w.mode==="walk"){let K=$n(-N.vy/11,.15,1);N.landV=-K*3.2,_.push({type:"land",impact:K,x:w.pos[0],y:w.pos[1],z:w.pos[2]})}if(N.lastMode=w.mode,N.landV+=(-90*N.land-16*N.landV)*T,N.land=$n(N.land+N.landV*T,-.6,.2),N.lastYaw!==null){let K=w.yaw-N.lastYaw;for(;K>Math.PI;)K-=En;for(;K<-Math.PI;)K+=En;N.yawRate=Zt(N.yawRate,K/T,vi(8,T))}N.lastYaw=w.yaw;let Z=un(.12,1,P);N.move+=(Z-N.move)*vi(8,T),N.wade+=((w.wading||0)-N.wade)*vi(4,T);let J=P>6?1:0;N.fatigue=$n(N.fatigue+(J?T/12:-T/20),0,1),N.swim>.5?N.wet=1:N.wet=Math.max(0,N.wet-T/45);let ie=.85+.48*P,xe=Math.min(.62*ie,Zt(.84,.7,un(1.8,3.5,P))-.25*N.wade),ze=$n(xe/ie,.18,.62);N.run+=(un(.5,.3,ze)-N.run)*vi(6,T);let Ce=un(5.5,8.5,P),Ge=N.run,et=N.move,ct=1-N.swim;P>.05&&(N.phase=(N.phase+T*P/ie)%1),e.position.set(w.pos[0],w.pos[1],w.pos[2]),f.setFromAxisAngle(v,w.yaw),e.quaternion.copy(f),p.copy(f).invert(),e.updateMatrixWorld(!0),A(i);let St=new V,ot=b?b.w:0,Ke=(1-et)*ct*(1-N.air),yt=N.phase,Ut=Math.sin(F*En*(.24+.32*N.fatigue)),wt=1+1.6*N.fatigue;N.br=Ut,N.shiftT-=T*Ke,N.shiftT<=0&&(N.shiftT=4+o()*5,N.shiftTo=o()<.5?-1:1),N.shift+=(N.shiftTo*Ke-N.shift)*vi(1.5,T);{let K=ct,j=ze/2,oe=et*(Zt(.018,-.025,Ge)*Math.cos(En*2*(yt-j))-.012-.018*Ge),ee=et*.024*(1-.7*Ge)*Math.cos(En*(yt-j));St.x+=(ee+.022*N.shift)*K,St.y+=(oe-.012*Math.abs(N.shift)+.004*Ut*Ke)*K,St.z+=.05*Ge*K;let ye=-et*Zt(.13,.2,Ge)*Math.cos(En*yt),de=et*.05*(1-Ge)*Math.cos(En*(yt-j))+.03*N.shift,Te=$n(-N.yawRate*P*.016,-.25,.25);L(i,"hips",.05*Ge,ye,de+Te,K);let we=C.ground(w.pos[0]+Math.sin(w.yaw)*.8,w.pos[2]+Math.cos(w.yaw)*.8)-w.pos[1],qe=.04*et+.1*Ge+.1*Ce+$n(we*.35,-.1,.25)*et;L(i,"spine",qe*.6+.012*Ut*wt*Ke,-ye*.55,-de*.5,K),L(i,"chest",qe*.4-.018*Ut*wt,-ye*.6,-de*.3,K),L(i,"neck",-qe*.5,0,de*.3,K),L(i,"head",-qe*.35,ye*.15,de*.3,K);let Me=et*Zt(.32,.6,Ge)*(1+.35*Ce)*(1-.5*N.wade);for(let[st,it]of ui){let vt=it*Me*Math.cos(En*yt)+.04;L(i,"clav"+st,-.06*Ge,0,it*(-.03+.025*Ut*wt*Ke),K),L(i,"upperArm"+st,vt-.2*N.wade,it*.1,it*(.09+.07*Ge+.42*N.wade),K),L(i,"foreArm"+st,-(.18+.2*et+1*Ge+.25*Ce+.35*Math.max(0,-vt)+.75*N.wade),0,0,K),L(i,"hand"+st,.08+.15*Ge,0,it*.05,K),E(i,st,Zt(Zt(.32,.4,et),.9,Ge)*(1-.7*N.wade),K*(1-N.air))}let Fe=N.air*K,Je=N.vy>0?1:0;for(let[st,it]of ui){let vt=st==="L"?1:.6;L(i,"thigh"+st,Zt(-.4,-.85,Je)*vt,0,it*.06,Fe),L(i,"shin"+st,Zt(.55,1.3,Je)*vt,0,0,Fe),L(i,"foot"+st,.35,0,0,Fe),L(i,"upperArm"+st,Zt(-.4,-1.5,Je),0,it*Zt(.9,.35,Je),Fe),L(i,"foreArm"+st,-.5,0,0,Fe),E(i,st,.2,Fe,.5)}L(i,"spine",.08,0,0,Fe);let Pe=Math.max(0,-N.land)*K;St.y-=.32*Pe,L(i,"spine",.5*Pe,0,0),L(i,"neck",-.3*Pe,0,0);for(let[st,it]of ui)L(i,"upperArm"+st,-.7*Pe,0,it*.2*Pe)}if(N.swim>.01){let K=N.swim;N.tread+=(1-un(.35,1.2,P)-N.tread)*vi(3,T),N.crawl+=(un(3.4,4.2,P)-N.crawl)*vi(3,T);let j=N.tread,oe=N.crawl*(1-j),ee=Math.max(0,1-j-oe);N.swimPhase+=T*(.75*j+.85*ee+.72*oe);let ye=N.swimPhase,de=ye%1,Te=C.water(w.pos[0],w.pos[2])-w.pos[1],we=(de<.5?0:Math.sin((de-.5)*En))*ee,qe=de<.4?Math.sin(Math.PI*de/.4):0,Me=(de+.5)%1,Fe=Me<.4?Math.sin(Math.PI*Me/.4):0,Je=.55*(qe-Fe)*oe,Pe=(Te-.56+.03*Math.sin(F*En*.8))*j+(Te-.24+.07*we)*ee+(Te-.13)*oe;St.y+=(Pe-lg.hips[1])*K,St.z-=(.25*ee+.45*oe)*K,L(i,"hips",.22*j+1.12*ee+1.36*oe,Je*.45,0,K),L(i,"spine",-.05*j+.05*ee,Je*.3,0,K),L(i,"chest",-.05*j-.1*we,Je*.25,0,K);let st=oe*(Math.floor(ye)%2===0?qe:0);L(i,"neck",-.12*j-.55*ee-.15*oe,-Je*.4+.7*st,0,K),L(i,"head",-.1*j-(.45+.25*we)*ee-.15*oe,.5*st,0,K),L(i,"jaw",.25*st+.12*ee*Math.max(0,we),0,0,K),ui.forEach(([it,vt],Vn)=>{let di=Math.sin(F*En*1.1+Vn*Math.PI);L(i,"upperArm"+it,-.35+.22*di,.5*di*vt,vt*1.1,K*j),L(i,"foreArm"+it,-.85,0,0,K*j),L(i,"hand"+it,0,0,-vt*.3*di,K*j);let zi=F*En*1.2+Vn*Math.PI;L(i,"thigh"+it,-.75+.25*Math.sin(zi),0,vt*(.35+.18*Math.cos(zi)),K*j),L(i,"shin"+it,1.25+.2*Math.cos(zi),0,0,K*j),L(i,"foot"+it,.3,0,0,K*j);let Mi=un(0,.35,de)*(1-un(.42,.6,de)),_i=on(de,.45,.62,.06),dn=1-Mi-_i;L(i,"upperArm"+it,-2.9*dn-2.2*Mi-1.4*_i,0,vt*(.12*dn+.95*Mi+.25*_i),K*ee),L(i,"foreArm"+it,-.05*dn-.4*Mi-1.7*_i,0,0,K*ee),L(i,"hand"+it,0,0,vt*.3*Mi,K*ee);let Gt=on(de,.55,.75,.06),Kt=on(de,.78,.9,.04);L(i,"thigh"+it,-.95*Gt-.2*Kt,0,vt*(.5*Gt+.55*Kt+.05),K*ee),L(i,"shin"+it,2*Gt+.4*Kt+.05,0,0,K*ee),L(i,"foot"+it,-.35*Gt+.6*(1-Gt),0,0,K*ee);let xn=(de+Vn*.5)%1,fs=xn<.4?Math.PI*xn/.4:Math.PI+Math.PI*(xn-.4)/.6,rr=xn<.4?Math.sin(Math.PI*xn/.4):0,or=xn>=.4?Math.sin(Math.PI*(xn-.4)/.6):0;L(i,"upperArm"+it,fs,0,vt*(.5*rr+.1),K*oe),L(i,"foreArm"+it,-1.3*rr-.55*or,0,0,K*oe),L(i,"hand"+it,.2*or,0,0,K*oe);let Ni=Math.sin(F*En*2.6+Vn*Math.PI);L(i,"thigh"+it,-.08+.2*Ni,0,0,K*oe),L(i,"shin"+it,.18+.18*Math.max(0,-Ni),0,0,K*oe),L(i,"foot"+it,.75,0,0,K*oe),L(i,"toes"+it,.25,0,0,K),E(i,it,.12,K,0);let vn=xn>.38&&xn<.5;vn&&!N.crawlHandIn[Vn]&&oe>.5&&K>.9&&_.push({type:"stroke",side:it,style:"crawl"}),N.crawlHandIn[Vn]=vn}),ee>.5&&K>.9&&Math.floor(ye)!==Math.floor(ye-T*.85)&&_.push({type:"stroke",style:"breast"})}N.idleT=Ke>.9&&!b?N.idleT+T:0,N.idleT>24&&(N.idleT=0,b={name:"stretch",def:ag.stretch,t:0,w:0,cancel:!1,cancelAt:0,impacted:!1,hitN:0,noHits:!1});let X=[],se=0,ce=0,W=0,Ae=0;if(b){b.t+=T;let K=b.def,j=K.loop?b.cancel?un(0,.5,b.t-b.cancelAt):0:un(K.dur-.3,K.dur,b.t),oe=un(0,.3,b.t)*(1-j);b.w=oe,A(s);let ee=new V,ye=!1,de={e:(we,qe,Me,Fe)=>L(s,we,qe,Me,Fe),hips:(we,qe,Me)=>ee.set(ee.x+we,ee.y+qe,ee.z+Me),hand:(we,qe,Me,Fe="root")=>{Me>.001&&X.push({s:we,p:qe,w:Me*oe,frame:Fe})},curl:(we,qe)=>E(s,we,qe),jaw:we=>{W=Math.max(W,we*oe)},lids:we=>{ce=Math.max(ce,we*oe)},heels:we=>{se=Math.max(se,we*oe)},impact:()=>{ye=!0}},Te=K.loop?b.t/K.dur%1:$n(b.t/K.dur,0,1);if(K.pose(de,Te,b.t,1),K.hits){let we=b.noHits?b.hitN:K.hits(b.t);for(;b.hitN<we;)b.hitN++,_.push({type:"impact",action:b.name})}else ye&&!b.impacted&&(b.impacted=!0,_.push({type:"impact",action:b.name})),ye||(b.impacted=!1);for(let we of jo){let qe=s[we];if(qe[0]===0&&qe[1]===0&&qe[2]===0)continue;let Me=i[we];for(let Fe=0;Fe<3;Fe++)Me[Fe]=Zt(Me[Fe],qe[Fe],oe)}St.addScaledVector(ee,oe),K.legsFK&&(Ae=oe),(K.loop&&b.cancel&&j>=1||!K.loop&&b.t>=K.dur)&&(b=null)}N.gazeT-=T,N.gazeT<=0&&(N.gazeT=2.5+o()*4.5,N.gaze=Ke>.5?[(o()-.5)*1.5,(o()-.6)*.35]:[(o()-.5)*.4,(o()-.5)*.12]);let ve=N.gaze[0],Ue=N.gaze[1];C.look&&(e.worldToLocal(a.set(C.look[0],C.look[1],C.look[2])),a.y-=1.62,ve=Math.atan2(a.x,a.z),Ue=-Math.atan2(a.y,Math.hypot(a.x,a.z)));let ge=(1-N.swim*(1-N.tread))*(1-ot*.8);N.look[0]+=($n(ve,-1.15,1.15)*ge-N.look[0])*vi(4,T),N.look[1]+=($n(Ue,-.45,.5)*ge-N.look[1])*vi(4,T),L(i,"neck",N.look[1]*.35,N.look[0]*.35,0),L(i,"head",N.look[1]*.5,N.look[0]*.55,0);let je=$n((ve-N.look[0])*.6+N.look[0]*.1,-.5,.5),Ie=$n((Ue-N.look[1])*.5,-.3,.3);N.blinkT-=T,N.blinkT<=0&&(N.blink=0,N.blinkT=1.8+o()*3.8,o()<.15&&(N.blinkT=.35)),N.blink=Math.min(1,N.blink+T/.16);let We=Math.sin(Math.PI*N.blink),G=Math.max(We,ce);for(let[K]of ui)L(i,"eye"+K,Ie,je,0),L(i,"lid"+K,Zt(-.72+Ie*.6,.85,G),0,0);L(i,"jaw",Math.max(W,.04+.12*N.fatigue*(.5+.5*Ut)),0,0);for(let K of jo){let j=i[K];t[K].rotation.set(j[0],j[1],j[2]),t[K].position.copy(r[K])}t.hips.position.add(St),e.updateMatrixWorld(!0);let z=t.head.getWorldPosition(a);N.prevHead?N.headVel.lerp(l.subVectors(z,N.prevHead).divideScalar(T),vi(10,T)):N.prevHead=new V,N.prevHead.copy(z),t.head.getWorldQuaternion(u);let ne=l.copy(N.headVel).applyQuaternion(h.copy(u).invert()),_e=c.set(0,1,0).applyQuaternion(u).applyQuaternion(p),me=$n(ne.z*.1-Math.asin($n(_e.z,-1,1))*.85,-1.5,1.2),Le=$n(-ne.x*.08+Math.asin($n(_e.x,-1,1))*.85,-1.2,1.2),Re=N.hair;Re[1]+=((me-Re[0])*60-Re[1]*7)*T,Re[0]+=Re[1]*T,Re[3]+=((Le-Re[2])*60-Re[3]*7)*T,Re[2]+=Re[3]*T,t.hairA.rotation.set(Re[0]*.6,0,Re[2]*.6),t.hairB.rotation.set(Re[0]*.5+.1,0,Re[2]*.5);let he=ct*(1-N.air)*(1-Ae),ue=[];if(he>.001){e.updateMatrixWorld(!0),ui.forEach(([j,oe],ee)=>{let ye=(yt+ee*.5)%1,de,Te=0,we,qe;if(ye<ze){qe=!0;let Gt=ye/ze;de=xe*(.5-Gt)-.12*Ge*xe,we=Gt<.12?-.24*(1-Gt/.12):Gt>.62?.6*Math.pow((Gt-.62)/.38,1.5):0,S[ee].s=Gt}else{qe=!1;let Gt=(ye-ze)/(1-ze),Kt=Gt*Gt*(3-2*Gt);de=xe*(-.5+Kt)-.12*Ge*xe,Te=(Zt(.1,.2,Ge)+.12*Ce+.16*N.wade)*Math.pow(Math.sin(Math.PI*Math.pow(Gt,.75)),1.2),we=Gt<.4?Zt(.6,-.08,Gt/.4):Zt(-.08,-.24,(Gt-.4)/.6),S[ee].s=Gt}S[ee].stance=qe;let Me=oe*.108,Fe=oe*.03+.01,Je=Zt(Me,oe*Zt(.1,.075,Ge),et),Pe=Zt(Fe,de,et);Te*=et,we*=et,we+=se,qe&&!N.stepState[ee]&&et>.3&&_.push({type:"step",foot:ee,run:Ge,wade:N.wade}),N.stepState[ee]=qe;let st,it=0;we>0?(st=.02+.07*Math.cos(we)+.13*Math.sin(we),it=.07*Math.sin(we)+.13*(1-Math.cos(we))):(st=.01+.08*Math.cos(we)-.05*Math.sin(we),it=.08*Math.sin(we)+.05*(Math.cos(we)-1));let vt=e.localToWorld(new V(Je,0,Pe+it)),Vn=C.ground(vt.x,vt.z),di=a.set(0,0,.15).applyQuaternion(f),zi=l.set(.12,0,0).applyQuaternion(f),Mi=-Math.atan2(C.ground(vt.x+di.x,vt.z+di.z)-C.ground(vt.x-di.x,vt.z-di.z),.3),_i=Math.atan2(C.ground(vt.x+zi.x,vt.z+zi.z)-C.ground(vt.x-zi.x,vt.z-zi.z),.24),dn=1-un(.02,.12,Te);vt.y=Vn+st/Math.max(.7,Math.cos(Mi*dn))+Te,ue.push({pos:vt,sx:Mi*dn,sz:_i*dn,pitch:we,toes:qe?Math.max(0,we-se*.5):-.1*et})});let K=0;ui.forEach(([j],oe)=>{let ee=t["thigh"+j].getWorldPosition(a),ye=ue[oe].pos,de=Math.hypot(ye.x-ee.x,ye.z-ee.z),Te=ee.y-ye.y;de<gf&&(K=Math.max(K,Te-Math.sqrt(gf*gf-de*de)))}),K=$n(K,0,.45),N.drop+=(K-N.drop)*(K>N.drop?1:vi(10,T)),N.drop>1e-4&&(t.hips.position.addScaledVector(a.set(0,-1,0).applyQuaternion(p),N.drop*he),e.updateMatrixWorld(!0)),ui.forEach(([j,oe],ee)=>{let ye=ue[ee],de=c.set(0,0,1).applyQuaternion(t.hips.getWorldQuaternion(u)),Te=new V(de.x+oe*.15*Math.cos(w.yaw),0,de.z-oe*.15*Math.sin(w.yaw)).normalize();D(t["thigh"+j],t["shin"+j],cg,ug,m,g,new V(0,0,1),ye.pos,Te,he),O(f,ye.sx,ye.sz,ye.pitch,h),H(t["foot"+j],h,he);let we=t["toes"+j];we.quaternion.slerp(u.setFromAxisAngle(a.set(1,0,0),-ye.toes),he),we.updateMatrixWorld(!0)})}if(X.length){e.updateMatrixWorld(!0);let K=t.jaw.localToWorld(new V(0,-.02,.07)),j=t.head.getWorldQuaternion(new Rt),oe={};for(let ee of X){let ye=ee.frame==="mouth"?K.clone().add(new V(...ee.p).applyQuaternion(j)):e.localToWorld(new V(...ee.p)),de=oe[ee.s]||(oe[ee.s]={p:new V,w:0});de.p.addScaledVector(ye,ee.w),de.w+=ee.w}for(let[ee,ye]of Object.entries(oe)){let de=ee==="L"?1:-1,Te=Math.min(1,ye.w);ye.p.divideScalar(ye.w);let we=new V(de*.5,-.5,-.45).applyQuaternion(f).normalize();D(t["upperArm"+ee],t["foreArm"+ee],DS,zS,x[ee],M[ee],new V(0,0,-1),ye.p,we,Te)}}e.updateMatrixWorld(!0)}return{update:U,feet:S,events:_,get busy(){return!!b&&(b.def.loop?!b.cancel:b.t<b.def.dur)},get action(){return b?b.name:null},get actT(){return b?b.t:0},get wet(){return y.wet},get fatigue(){return y.fatigue},get breath(){return y.br||0},act(w){let T=ag[w];return T?(b={name:w,def:T,t:0,w:0,cancel:!1,cancelAt:0,impacted:!1,hitN:0,noHits:!1},T.dur):0},cancel(){b&&(b.noHits=!0,b.def.loop?b.cancel||(b.cancel=!0,b.cancelAt=b.t):b.t=Math.max(b.t,b.def.dur-.3))}}}var As={arc:{range:34,speed:40,ammo:"fleche",label:"Tirer \xE0 l\u2019arc",icon:"\u{1F3F9}"},lance:{range:15,speed:22,label:"Lancer la lance",icon:"\u{1F531}"}},br={gazelle:{name:"la gazelle",r:.55,meat:{viande:3},skin:!0},crabe:{name:"le crabe",r:.32,meat:{crabe:1}},poissons:{name:"un poisson",r:1.4,meat:{poisson:1},water:!0}},Zu=9.8,FS=.42;function US(n,e,t){return br[n]&&br[n].water?t.lance&&e<=As.lance.range?"lance":null:t.lance&&e<=7?"lance":t.arc&&e<=As.arc.range?"arc":t.lance&&e<=As.lance.range?"lance":null}function vf(n,e,t=0){let i=As[n].range,s=.96-.5*Math.pow(Math.min(1,e/i),1.5)-Math.min(.32,t*.03);return Math.max(.25,Math.min(.96,s))}function dg(n){let e=null,t=1/0;for(let i of n.prey){let s=i.x-n.x,r=i.z-n.z,o=Math.hypot(s,r);if(o<1.2)continue;let a=Math.acos(Math.max(-1,Math.min(1,(s*n.fx+r*n.fz)/o)));if(a>FS)continue;let l=US(i.id,o,n.has);if(!l)continue;let c=a*30+o;c>=t||n.clear&&!n.clear(i)||(t=c,e={prey:i,weapon:l,d:o,chance:vf(l,o,Math.hypot(i.vx||0,i.vz||0))})}return e}function fg(n,e,t,i,s=Zu){let r=e[0],o=e[2],a=0;for(let l=0;l<3;l++)a=Math.max(.05,Math.hypot(r-n[0],e[1]-n[1],o-n[2])/i),r=e[0]+t[0]*a,o=e[2]+t[1]*a;return{T:a,aim:[r,e[1],o],vel:[(r-n[0])/a,(e[1]-n[1])/a+.5*s*a,(o-n[2])/a]}}var pt={branche:{name:"Branche",icon:"\u{1F33F}",kind:"res"},pierre:{name:"Pierre",icon:"\u{1FAA8}",kind:"res"},fibre:{name:"Fibres",icon:"\u{1F33E}",kind:"res"},palme:{name:"Feuille de palme",icon:"\u{1F334}",kind:"res"},buche:{name:"B\xFBche",icon:"\u{1FAB5}",kind:"res"},coco:{name:"Noix de coco",icon:"\u{1F965}",kind:"food",food:{faim:.15,soif:.35}},banane:{name:"Banane",icon:"\u{1F34C}",kind:"food",food:{faim:.3,soif:.02}},baies:{name:"Baies",icon:"\u{1FAD0}",kind:"food",food:{faim:.12,soif:.06}},figue:{name:"Figue",icon:"\u{1F7E3}",kind:"food",food:{faim:.2,soif:.04}},patate:{name:"Patate douce",icon:"\u{1F360}",kind:"food",food:{faim:.35,soif:0}},viande:{name:"Viande crue",icon:"\u{1F969}",kind:"food",raw:!0,food:{faim:.08,soif:0}},poisson:{name:"Poisson cru",icon:"\u{1F41F}",kind:"food",raw:!0,food:{faim:.08,soif:.02}},crabe:{name:"Crabe cru",icon:"\u{1F980}",kind:"food",raw:!0,food:{faim:.06,soif:.02}},viande_grillee:{name:"Viande grill\xE9e",icon:"\u{1F356}",kind:"food",food:{faim:.55,soif:0}},poisson_grille:{name:"Poisson grill\xE9",icon:"\u{1F362}",kind:"food",food:{faim:.4,soif:.04}},crabe_grille:{name:"Crabe grill\xE9",icon:"\u{1F99E}",kind:"food",food:{faim:.3,soif:.04}},hache:{name:"Hache de pierre",icon:"\u{1FA93}",kind:"tool"},marteau:{name:"Marteau",icon:"\u{1F528}",kind:"tool"},gourde:{name:"Gourde",icon:"\u{1F9C9}",kind:"tool"},torche:{name:"Torche",icon:"\u{1F525}",kind:"tool"},couteau:{name:"Couteau de pierre",icon:"\u{1F52A}",kind:"tool"},lance:{name:"Lance",icon:"\u{1F531}",kind:"tool"},arc:{name:"Arc",icon:"\u{1F3F9}",kind:"tool"},fleche:{name:"Fl\xE8ches",icon:"\u{1FAB6}",kind:"ammo"}},Rs={hache:{cost:{branche:2,pierre:1,fibre:2},text:"Pour couper les arbres et r\xE9colter des b\xFBches."},marteau:{cost:{branche:1,pierre:2,fibre:1},text:"Pour construire abris, cabanes et maisons."},gourde:{cost:{coco:1,fibre:2},text:"Se remplit \xE0 l\u2019eau douce : trois gorg\xE9es \xE0 emporter."},torche:{cost:{branche:1,fibre:1,palme:1},text:"\xC9claire la nuit autour de toi."},couteau:{cost:{pierre:2,branche:1,fibre:1},text:"Pour d\xE9pecer le gibier et tailler un arc et des fl\xE8ches."},lance:{cost:{branche:2,pierre:1,fibre:2},text:"Se lance sur le gibier proche et p\xEAche les poissons du lagon. Va la ramasser apr\xE8s."},arc:{cost:{branche:2,fibre:4},needs:"couteau",text:"Tire des fl\xE8ches loin sur les gazelles et les crabes."},fleche:{cost:{branche:1,pierre:1,fibre:1},needs:"couteau",gives:5,text:"Cinq fl\xE8ches pour l\u2019arc. Celles qui manquent leur cible se ramassent."}},yf={viande:"viande_grillee",poisson:"poisson_grille",crabe:"crabe_grille"},Ci={sips:3,soif:.35},pg=.5,mg=n=>!!(pt[n]&&pt[n].food);function Mf(){return ft([tt(new _t(.008,.008,.74,5).rotateX(Math.PI/2).translate(0,0,-.25),11831893),tt(new li(.02,.08,5).rotateX(Math.PI/2).translate(0,0,.16),7301734),tt(new xt(.002,.04,.1).translate(0,.012,-.55),16052198),tt(new xt(.04,.002,.1).translate(0,0,-.55),14045242)])}function _f(){return ft([tt(new _t(.017,.02,1.75,6).rotateX(Math.PI/2).translate(0,0,-.17),9068346),tt(new li(.035,.16,5).rotateX(Math.PI/2).translate(0,0,.79),8222320),tt(new _t(.024,.024,.07,6).rotateX(Math.PI/2).translate(0,0,.68),13218426)])}var gg=new V(0,0,1),OS=1.8,BS=2.6,kS=90,HS=180,VS=14;function xg(n){let{fauna:e,player:t,inv:i}=n,s=n.rand||Math.random,r=On(),o={fleche:Mf(),lance:_f()},a=new Dt;a.name="hunt",n.scene.add(a);let l=[],c={aim:null,locked:null,spear:null,findT:0,outOfArrows:!1},u=new V,h=new V,d=()=>{let E=n.hand?n.hand():null;return{arc:E==="arc"&&i.count("arc")>0&&i.count("fleche")>0,lance:E==="lance"&&i.count("lance")>0&&!c.spear}},f=()=>[t.pos[0],t.pos[1]+1.5,t.pos[2]];function p(E){let[I,R,k]=f();for(let O=1;O<10;O++){let H=O/10,D=I+(E.x-I)*H,U=k+(E.z-k)*H,w=R+(E.y-R)*H;if(n.ground(D,U)>w+.05)return!1}return!0}function v(){let E=d();if(!E.arc&&!E.lance)return null;let[I,R]=n.look(),[k,O,H]=f();return dg({x:k,y:O,z:H,fx:I,fz:R,prey:e.prey(k,H,As.arc.range+2),has:E,clear:p})}function m(E,I,R,k,O){let H=new gt(o[E],r);H.frustumCulled=!1,a.add(H);let D={kind:E,mesh:H,p0:I,v0:R.vel,T:R.T,aim:R.aim,hit:k,entry:O,age:0,state:"fly",t:0,off:null,pos:new V(...I)};return l.push(D),x(D,0),D}function g(E){a.remove(E.mesh);let I=l.indexOf(E);I>=0&&l.splice(I,1),c.spear===E&&(c.spear=null)}function x(E,I){let R=.5*Zu*I*I;if(u.set(E.p0[0]+E.v0[0]*I,E.p0[1]+E.v0[1]*I-R,E.p0[2]+E.v0[2]*I),h.set(E.v0[0],E.v0[1]-Zu*I,E.v0[2]),E.hit&&E.entry){e.track(E.entry);let k=Math.min(1,I/E.T);u.x+=(E.entry.x-E.aim[0])*k,u.y+=(E.entry.y-E.aim[1])*k,u.z+=(E.entry.z-E.aim[2])*k}E.pos.copy(u),E.mesh.position.copy(u),h.lengthSq()>1e-6&&E.mesh.quaternion.setFromUnitVectors(gg,h.normalize())}function M(E){let I=E.entry,R=br[I.id];if(e.track(I),!I.alive||!e.kill(I,t.pos[0],t.pos[2])){E.hit=!1;return}if(R.water){e.splash(E.pos.x,0,E.pos.z,.6),n.audio.sfx("splash",{power:.6}),i.add("poisson",1)&&n.gains(`+1 ${pt.poisson.name}`,pt.poisson.icon),n.toast("Bien vis\xE9 :","\u{1F41F}","un poisson au bout de la lance !"),y(E);return}n.audio.sfx("thunk"),n.toast("Touch\xE9 :","\u{1F3AF}",R.skin?`${R.name} est \xE0 terre, prends le couteau pour la d\xE9pecer`:`${R.name} est \xE0 terre`),E.state="carcass",E.t=0;let k=E.pos.x-I.x,O=E.pos.z-I.z,H=Math.hypot(k,O),D=H>.3?.3/H:1;E.off=[k*D,Math.min(.15,Math.max(-.1,E.pos.y-I.y)),O*D]}function y(E){E.state="float",E.t=0,E.pos.y=.02;let I=Math.atan2(h.x,h.z);E.mesh.quaternion.setFromAxisAngle(ei.DEFAULT_UP,I)}function S(E,I){if(e.scare(E.pos.x,E.pos.z,12),I){e.splash(E.pos.x,0,E.pos.z,E.kind==="lance"?.6:.3),n.audio.sfx("splash",{power:E.kind==="lance"?.5:.25}),E.kind==="lance"?y(E):(E.state="sink",E.t=0);return}n.audio.sfx("thunk",{power:.6}),E.state="stuck",E.t=0;let R=Math.hypot(h.x,h.z);-h.y<R*.6&&(h.y=-R*.6,h.normalize()),E.mesh.quaternion.setFromUnitVectors(gg,h),E.pos.addScaledVector(h,E.kind==="lance"?.3:.12),E.mesh.position.copy(E.pos),b()}function b(){let E=l.filter(I=>I.kind==="fleche"&&I.state!=="fly");for(;E.length>VS;)g(E.shift())}function _(E){E.kind==="lance"?n.gains("Lance r\xE9cup\xE9r\xE9e",pt.lance.icon):i.add("fleche",1)&&n.gains(`+1 ${pt.fleche.name}`,pt.fleche.icon),n.audio.sfx("pick"),g(E)}let A=E=>E.pos.y<=Math.max(n.ground(E.pos.x,E.pos.z),0);function L(E,I){c.findT-=E,c.findT<=0&&(c.findT=.1,c.aim=I&&!c.locked?v():null),c.aim&&e.track(c.aim.prey),c.locked&&e.track(c.locked.prey);let R=t.pos[0],k=t.pos[1],O=t.pos[2];for(let H=l.length-1;H>=0;H--){let D=l[H];if(D.state==="fly"){let T=D.age;if(D.age+=E,D.hit&&D.age>=D.T&&(x(D,D.T),M(D),D.hit)||(x(D,D.age),D.hit))continue;if(D.age>D.T+4){g(D);continue}if(A(D)&&D.age>.05){let C=T,F=D.age;for(let N=0;N<8;N++){let $=(C+F)/2;x(D,$),A(D)?F=$:C=$}x(D,F);let P=n.ground(D.pos.x,D.pos.z);S(D,P<0&&D.pos.y<=.02)}continue}if(D.t+=E,D.state==="sink"){D.mesh.position.y-=E*.6,D.t>1.2&&g(D);continue}D.state==="carcass"&&(e.track(D.entry),D.entry.gone?(D.state="stuck",D.pos.y=n.ground(D.pos.x,D.pos.z)+.1,D.mesh.position.copy(D.pos)):(D.pos.set(D.entry.x+D.off[0],D.entry.y+D.off[1],D.entry.z+D.off[2]),D.mesh.position.copy(D.pos))),D.state==="float"&&D.mesh.position.set(D.pos.x,.03+.03*Math.sin(D.t*2.2),D.pos.z);let U=Math.hypot(D.pos.x-R,D.pos.z-O),w=D.state==="float"?BS:OS;if(U<w&&Math.abs(D.pos.y-k)<2.5){_(D);continue}if(D.kind==="lance"&&D.t>kS){g(D),n.toast("Tu retrouves",pt.lance.icon,"ta lance");continue}D.kind==="fleche"&&D.t>HS&&g(D)}}return{group:a,update:L,get aim(){return c.aim},get locked(){return c.locked},get spearOut(){return!!c.spear},get shots(){return l},lock(){return c.locked=c.aim,c.aim=null,c.locked},unlock(){c.locked=null},release(E){let I=c.locked;if(c.locked=null,!I)return null;let R=As[I.weapon];if(I.weapon==="arc"&&!i.remove("fleche",1)||I.weapon==="lance"&&c.spear)return null;let k=e.track(I.prey),O=Math.hypot(k.x-E[0],k.z-E[2]),H=k.alive&&s()<vf(I.weapon,O,Math.hypot(k.vx,k.vz)),D=[k.x,k.y,k.z];if(!H){let T=(k.x-E[0])/(O||1),C=(k.z-E[2])/(O||1),F=(s()<.5?-1:1)*(br[k.id].r+.5+s()*1.4),P=(s()-.4)*2.5;D=[k.x-C*F+T*P,k.y,k.z+T*F+C*P]}let U=fg(E,D,[k.vx,k.vz],R.speed),w=m(I.weapon==="arc"?"fleche":"lance",E,U,H,k);return I.weapon==="lance"&&(c.spear=w),n.audio.sfx(I.weapon==="arc"?"twang":"whoosh"),I.weapon==="arc"&&!i.count("fleche")&&n.toast("Plus de fl\xE8ches :",pt.fleche.icon,"fabrique-en dans ton sac ou ramasse les tiennes"),w},marker(E){let I=c.locked||c.aim;return I?E.set(I.prey.x,I.prey.y,I.prey.z):null},clear(){for(let E of[...l])g(E);c.spear=null,c.locked=null,c.aim=null}}}var Ko=null,vg={axe:()=>ft([tt(new _t(.018,.022,.5,6).translate(0,-.12,0),9068346),tt(new xt(.03,.1,.13).translate(0,-.34,.06),10134440),tt(new xt(.036,.04,.04).translate(0,-.3,0),6110500)]),hammer:()=>ft([tt(new _t(.016,.02,.36,6).translate(0,-.08,0),9068346),tt(new xt(.06,.06,.15).translate(0,-.25,.02),8221544)]),fruit:()=>tt(new Jt(.04,10,8).scale(1,1.1,1).translate(0,-.03,.035),15245882),coconut:()=>tt(new Jt(.075,10,8).translate(0,-.05,.06),7031342),torch:()=>ft([tt(new _t(.018,.024,.5,6).translate(0,.1,0),7227948),tt(new _t(.04,.03,.08,7).translate(0,.36,0),4008732)]),wood:()=>tt(new _t(.045,.05,.6,7).rotateZ(Math.PI/2).translate(0,-.05,.05),1012e4),gourd:()=>ft([tt(new Jt(.07,9,7).scale(1,1.15,1).translate(0,-.1,.04),12094026),tt(new Jt(.045,8,6).translate(0,0,.04),12752466),tt(new _t(.014,.016,.04,6).translate(0,.05,.04),7227948)]),knife:()=>ft([tt(new _t(.016,.018,.12,6).translate(0,-.02,0),7227948),tt(new xt(.012,.15,.036).translate(0,-.15,.008),9277331)])},xl=.62;function GS(){let n=[];for(let e=0;e<=12;e++){let t=-xl+2*xl*e/12;n.push(new V(0,t,-.17*(t/xl)**2))}return ft([tt(new vs(new ts(n),16,.014,5),8015402),tt(new _t(.022,.022,.12,6),4074010)])}function WS(){return ft([tt(new _t(.008,.008,.9,5).rotateX(Math.PI/2).translate(0,0,.35),1012e4),tt(new Jt(.05,7,6).scale(1,.85,1.25).translate(0,0,.62),9325100),tt(new Jt(.045,7,6).scale(1,.85,1.2).translate(0,0,.73),10770996)])}var yg={bow:!0,spear:!0,skewer:!0};function Mg(){let n=new Dt,{mesh:e,rig:t}=rg();n.add(e);let i=hg(t,n),s=xm(.55,.38),r=new Dt;r.position.set(-.01,-.08,.02),t.byName.handR.add(r);let o=null,a={name:null,parts:[],bow:null,string:null,arrow:null,spear:null,skewer:null,loosed:!1},l=new _t(.004,.004,1,4).translate(0,.5,0),c=new V,u=new V,h=new V,d=new V,f=new V,p=new V(0,1,0),v=new V(0,0,1),m=new Rt;function g(_,A){Ko=Ko||On();let L=new gt(A?tt(_,A):_,Ko);return L.frustumCulled=!1,n.add(L),a.parts.push(L),L}function x(){for(let _ of a.parts)n.remove(_),_.geometry!==l&&_.geometry.dispose();a.parts=[],a.name=null,a.bow=a.string=a.arrow=a.spear=a.skewer=null,a.loosed=!1}function M(_){x(),a.name=_,_==="bow"?(a.bow=g(GS()),a.string=[g(l.clone(),15787728),g(l.clone(),15787728)],a.arrow=g(Mf())):_==="spear"?a.spear=g(_f()):_==="skewer"&&(a.skewer=g(WS()))}function y(_,A,L){f.subVectors(L,A);let E=f.length();_.position.copy(A),_.quaternion.setFromUnitVectors(p,f.divideScalar(E||1)),_.scale.set(1,E,1)}function S(){if(!a.name)return;n.updateMatrixWorld(!0),n.worldToLocal(t.byName.handL.getWorldPosition(c)),n.worldToLocal(t.byName.handR.getWorldPosition(u));let _=i.busy?i.action:null;if(a.bow){let A=_==="shoot"&&!a.loosed,L=h.copy(c).add(f.set(0,-.06,.04));a.bow.position.copy(L),_==="shoot"?a.bow.rotation.set(0,0,-.12):a.bow.rotation.set(.3,0,.06),a.bow.updateMatrix();let E=d.set(0,xl,-.17).applyEuler(a.bow.rotation).add(L),I=new V(0,-xl,-.17).applyEuler(a.bow.rotation).add(L),k=A&&u.distanceTo(L)<.8&&u.z<L.z-.1?u:f.addVectors(E,I).multiplyScalar(.5);y(a.string[0],E,k.clone()),y(a.string[1],I,k.clone()),a.arrow.visible=A,A&&(a.arrow.position.copy(u).addScaledVector(f.subVectors(L,u).normalize(),.62),a.arrow.quaternion.setFromUnitVectors(v,f))}a.spear&&(a.spear.visible=!a.loosed,_==="throw"?(a.spear.position.copy(u),a.spear.quaternion.setFromUnitVectors(v,f.set(0,.28,1).normalize())):(f.set(-.08,.88,.46).normalize(),a.spear.quaternion.setFromUnitVectors(v,f),a.spear.position.copy(u).addScaledVector(f,.32))),a.skewer&&(a.skewer.position.copy(u),a.skewer.quaternion.setFromUnitVectors(v,f.set(.12,-.42,1).normalize()),a.skewer.quaternion.multiply(m.setFromAxisAngle(v,i.actT*2.4)))}function b(_,A,L){if(typeof L=="number"){let k=L;L={ground:()=>k,water:()=>-1e3,t:0,look:null}}i.update(_,A,L),S(),e.material.uniforms.uWet.value=i.wet;let E=L.ground(_.pos[0],_.pos[2]),I=L.water(_.pos[0],_.pos[2]);s.visible=_.mode!=="swim"&&E>I-.3,s.position.set(_.pos[0],Math.max(E,I)+.06,_.pos[2]);let R=Math.max(0,_.pos[1]-E);s.scale.setScalar(1/(1+R*.25)),s.material.uniforms.uOpacity.value=.38/(1+R*.4)}return{group:n,shadow:s,mesh:e,rig:t,anim:i,animate:b,act:_=>i.act(_),cancel:()=>i.cancel(),get busy(){return i.busy},get action(){return i.action},get events(){return i.events},get wet(){return i.wet},hold(_){if(_&&yg[_]&&a.name===_){a.loosed=!1;return}if(o&&(r.remove(o),o.geometry.dispose(),o=null),a.name&&x(),_&&yg[_]){M(_);return}!_||!vg[_]||(Ko=Ko||On(),o=new gt(vg[_](),Ko),o.frustumCulled=!1,o.name=_,r.add(o))},get held(){return o?o.name:a.name},release(){a.loosed=!0},torchTip(_){return r.updateWorldMatrix(!0,!1),_.set(0,.43,0).applyMatrix4(r.matrixWorld)}}}var _g=45,XS=1.8,qS=`
attribute float aBirth;
uniform float uNow;
varying vec2 vUv;
varying float vFade;
void main() {
  vUv = uv;
  float age = uNow - aBirth;
  vFade = (1.0 - smoothstep(PRINT_LIFE * 0.45, PRINT_LIFE, age)) * smoothstep(0.0, 0.15, age);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`,YS=`
varying vec2 vUv;
varying float vFade;
float ell(vec2 p, vec2 c, vec2 r) { vec2 d = (p - c) / r; return length(d) - 1.0; }
void main() {
  vec2 p = vUv * vec2(0.13, 0.28);
  float d = ell(p, vec2(0.066, 0.05), vec2(0.03, 0.036));                 // heel
  d = min(d, ell(p, vec2(0.074, 0.115), vec2(0.022, 0.05)));               // outer arch
  d = min(d, ell(p, vec2(0.064, 0.175), vec2(0.04, 0.03)));                // ball
  d = min(d, ell(p, vec2(0.036, 0.222), vec2(0.0135, 0.016)));             // big toe
  d = min(d, ell(p, vec2(0.059, 0.229), vec2(0.009, 0.011)));
  d = min(d, ell(p, vec2(0.077, 0.225), vec2(0.008, 0.01)));
  d = min(d, ell(p, vec2(0.093, 0.217), vec2(0.0075, 0.009)));
  d = min(d, ell(p, vec2(0.106, 0.206), vec2(0.007, 0.008)));
  float inside = 1.0 - smoothstep(-0.25, 0.2, d);
  float rim = smoothstep(0.05, 0.3, d) * (1.0 - smoothstep(0.3, 0.8, d));  // pushed-up sand
  float a = vFade;
  vec3 c = mix(vec3(1.0), vec3(0.72, 0.66, 0.6), inside * a) + vec3(0.08) * rim * a;
  if (inside * a < 0.01 && rim * a < 0.01) discard;
  gl_FragColor = vec4(c, 1.0);
}`,$S=`
attribute vec2 aInfo; // birth, strength
uniform float uNow;
varying vec2 vUv;
varying float vAge;
varying float vStr;
void main() {
  vUv = uv * 2.0 - 1.0;
  vAge = (uNow - aInfo.x) / RIPPLE_LIFE;
  vStr = aInfo.y;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`,jS=`
varying vec2 vUv;
varying float vAge;
varying float vStr;
void main() {
  if (vAge < 0.0 || vAge > 1.0) discard;
  float r = length(vUv);
  float radius = mix(0.15, 1.0, sqrt(vAge));
  float w = mix(0.05, 0.12, vAge);
  float ring = 1.0 - smoothstep(0.0, w, abs(r - radius));
  float inner = (1.0 - smoothstep(0.0, w * 2.0, abs(r - radius * 0.62))) * 0.45;
  float a = (ring + inner) * (1.0 - vAge) * (1.0 - vAge) * vStr * 0.55;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vec3(0.92, 0.97, 1.0), a);
}`;function bg(n,e,t){let i=new Dt;n.add(i);let s=new ke,r=new Rt,o=new V,a=new V,l=new V(0,1,0),c=0,u=96,h=new Pn(.13,.28).rotateX(-Math.PI/2);{let T=h.attributes.uv;for(let C=0;C<T.count;C++)T.setY(C,1-T.getY(C))}let d=new Yt(new Float32Array(u).fill(-1e4),1);h.setAttribute("aBirth",d);let f=new lt({uniforms:{uNow:{value:0}},vertexShader:qS,fragmentShader:YS,defines:{PRINT_LIFE:_g.toFixed(1)},depthWrite:!1,side:fn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:No,blendSrc:kc,blendDst:Vc,blendEquation:Ys}),p=new ai(h,f,u);p.frustumCulled=!1,p.renderOrder=1;for(let T=0;T<u;T++)p.setMatrixAt(T,s.makeScale(0,0,0));i.add(p);let v=0;function m(T,C,F,P){let N=e.height(T,C),$=e.height(T+.2,C)-e.height(T-.2,C),q=e.height(T,C+.2)-e.height(T,C-.2),Z=o.set(-$/.4,1,-q/.4).normalize();r.setFromUnitVectors(l,Z).multiply(new Rt().setFromAxisAngle(l,F)),s.compose(a.set(T,N+.015,C),r,new V(P?1:-1,1,1)),p.setMatrixAt(v,s),d.setX(v,c),d.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,v=(v+1)%u}let g=40,x=new Pn(1,1).rotateX(-Math.PI/2),M=new Yt(new Float32Array(g*2).fill(-1e4),2);x.setAttribute("aInfo",M);let y=new lt({uniforms:{uNow:{value:0}},vertexShader:$S,fragmentShader:jS,defines:{RIPPLE_LIFE:XS.toFixed(1)},transparent:!0,depthWrite:!1}),S=new ai(x,y,g);S.frustumCulled=!1,S.renderOrder=2;for(let T=0;T<g;T++)S.setMatrixAt(T,s.makeScale(0,0,0));i.add(S);let b=[],_=0;function A(T,C,F,P=1){let N=_;_=(_+1)%g,M.setXY(N,c,P),M.needsUpdate=!0;let $=b.findIndex(q=>q.i===N);$>=0&&b.splice($,1),b.push({i:N,x:T,z:C,size:F})}let L=220,E=new Un(1,0);E.setAttribute("color",new Xt(new Float32Array(E.attributes.position.count*3).fill(.93),3));let I=new ai(E,On({emissive:.6}),L);I.frustumCulled=!1,I.count=0,i.add(I);let R=[],k=1,O=()=>(k=k*16807%2147483647,k/2147483647);function H(T,C,F){let P=e.wave(T,C,e.t)+.03,N=Math.round(8+22*F);for(let $=0;$<N;$++){R.length>=L&&R.shift();let q=O()*Math.PI*2,Z=(.4+O()*1.1)*(.6+.6*F),J=(1.4+O()*2.4)*(.55+.6*F);R.push({x:T+Math.cos(q)*.08,y:P,z:C+Math.sin(q)*.08,vx:Math.cos(q)*Z,vy:J,vz:Math.sin(q)*Z,r:(.014+O()*.022)*(.8+.4*F),floor:P-.05,age:0})}}let D=(T,C)=>T.rig.byName[C].getWorldPosition(new V),U=null,w=0;return{group:i,get printCount(){let T=0;for(let C=0;C<u;C++)c-d.getX(C)<_g&&T++;return T},get splashCount(){return R.length},event(T,C,F){if(T.type==="step"){let P=D(C,T.foot?"footR":"footL"),N=e.wave(P.x,P.z,e.t);if(T.wade>.12||P.y<N+.05)H(P.x,P.z,.22+.25*T.run+.2*T.wade),A(P.x,P.z,1.2+.6*T.run,.8);else if(t(P.x,P.z)){let $=Math.sin(F.yaw)*.07,q=Math.cos(F.yaw)*.07;m(P.x+$,P.z+q,F.yaw,T.foot===0)}}else if(T.type==="land"){let P=e.wave(T.x,T.z,e.t);if(T.y<P+.1)H(T.x,T.z,.5+T.impact),A(T.x,T.z,2.6,1);else if(t(T.x,T.z))for(let[N,$]of[[1,!0],[-1,!1]]){let q=Math.cos(F.yaw)*.11*N,Z=-Math.sin(F.yaw)*.11*N;m(T.x+q,T.z+Z,F.yaw,$)}}else if(T.type==="stroke")if(T.style==="crawl"){let P=D(C,T.side==="L"?"handL":"handR");H(P.x,P.z,.32),A(P.x,P.z,1.4,.7)}else A(F.pos[0]+Math.sin(F.yaw)*.6,F.pos[2]+Math.cos(F.yaw)*.6,2.2,.8)},update(T,C,F){c+=T,f.uniforms.uNow.value=c,y.uniforms.uNow.value=c,U==="air"&&C.mode==="swim"&&(H(C.pos[0],C.pos[2],1.3),A(C.pos[0],C.pos[2],3.2,1)),U=C.mode;let P=C.mode==="walk"&&C.wading>.15;if((C.mode==="swim"||P)&&(w-=T*(C.mode==="swim"?1+C.speed*.4:C.speed>.5?2.2:.6),w<=0)){w=1;let $=F?D(F,"chest"):o.set(C.pos[0],0,C.pos[2]);A($.x,$.z,C.mode==="swim"?2:1.5,.75)}for(let $ of b){let q=e.wave($.x,$.z,e.t)+.04;S.setMatrixAt($.i,s.makeScale($.size*2,1,$.size*2).setPosition($.x,q,$.z))}b.length&&(S.instanceMatrix.needsUpdate=!0);let N=0;for(let $=R.length-1;$>=0;$--){let q=R[$];if(q.age+=T,q.vy-=9.8*T,q.x+=q.vx*T,q.y+=q.vy*T,q.z+=q.vz*T,q.y<q.floor||q.age>1.5){R.splice($,1);continue}let Z=q.r*(1-.4*Math.min(1,q.age/1.2));I.setMatrixAt(N++,s.makeScale(Z,Z*(1+Math.min(1.5,Math.abs(q.vy)*.25)),Z).setPosition(q.x,q.y,q.z))}I.count=N,N&&(I.instanceMatrix.needsUpdate=!0)}}}var ZS=(n,e,t)=>Math.min(t,Math.max(e,n));function Sg(n){return{yaw:Math.PI,pitch:.32,dist:7.5,curDist:7.5,sinceLook:99,pos:[0,10,0],look(t,i){!t&&!i||(this.yaw-=t*.0065,this.pitch=ZS(this.pitch+i*.005,-.2,1.2),this.sinceLook=0)},update(t,i,s,r){if(this.sinceLook+=s,this.sinceLook>2.5&&t.speed>2&&i.mz>.3&&Math.abs(i.mx)<.6){let _=t.yaw+Math.PI-this.yaw;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;this.yaw+=_*Math.min(1,s*.9)}let o=t.pos[0],a=t.pos[2],l=t.pos[1]+(t.mode==="swim"?1.5:1.55),c=Math.sin(this.yaw),u=Math.cos(this.yaw),h=Math.cos(this.pitch),d=Math.sin(this.pitch),f=o+c*h*this.dist,p=a+u*h*this.dist,v=Math.max(0,r.height(f,p)+.9-(l+d*this.dist)),m=this.dist;for(let b=1;b<8;b++){let _=b/8,A=o+c*h*this.dist*_,L=a+u*h*this.dist*_,E=l+(d*this.dist+v)*_;if(r.height(A,L)+.4>E){m=Math.max(1.8,this.dist*_-.6);break}}this.curDist+=(m-this.curDist)*Math.min(1,s*(m<this.curDist?12:3)),this.curLift=(this.curLift||0)+(v-(this.curLift||0))*Math.min(1,s*6);let g=this.curDist,x=g/this.dist,M=o+c*h*g,y=a+u*h*g,S=l+d*g+this.curLift*x;S=Math.max(S,r.height(M,y)+.6,r.wave(M,y,r.t)+.45),this.pos[0]=M,this.pos[1]=S,this.pos[2]=y,n.position.set(M,S,y),n.lookAt(o,l-.15+Math.max(0,-this.pitch)*1.5,a)}}}function wg(n,e,t,i=(r,o)=>({x:r,y:o}),s=()=>({w:window.innerWidth,h:window.innerHeight})){let r={move:{x:0,y:0},run:!1,jumpQueued:!1,lookDx:0,lookDy:0,lastTouch:0},o=60,a=null,l=0,c=0,u=null,h=0,d=0,f=new Set,p=(b,_)=>{e.style.transform=`translate(${b-70}px, ${_-70}px)`,e.classList.add("on")},v=(b,_)=>{t.style.transform=`translate(${b}px, ${_}px)`},m=()=>{a=null,r.move.x=0,r.move.y=0,r.run=!1,e.classList.remove("on")};function g(b,_,A,L){r.lastTouch=performance.now();let E=i(_,A),I=E.x<s().w*.45;!L&&I&&a===null?(a=b,l=E.x,c=E.y,p(l,c),v(0,0)):u===null&&(!I||L||a!==null)&&(u=b,h=E.x,d=E.y)}function x(b,_,A){let L=i(_,A);if(b===a){let E=L.x-l,I=L.y-c,R=Math.hypot(E,I);R>o&&(E=E/R*o,I=I/R*o),v(E,I),r.move.x=E/o,r.move.y=-I/o,r.run=R>o*.85}else b===u&&(r.lookDx+=L.x-h,r.lookDy+=L.y-d,h=L.x,d=L.y)}function M(b){b===a&&m(),b===u&&(u=null)}let y={passive:!1};n.addEventListener("touchstart",b=>{b.preventDefault();for(let _ of b.changedTouches)g("t"+_.identifier,_.clientX,_.clientY,!1)},y),n.addEventListener("touchmove",b=>{b.preventDefault();for(let _ of b.changedTouches)x("t"+_.identifier,_.clientX,_.clientY)},y);let S=b=>{b.preventDefault();for(let _ of b.changedTouches)M("t"+_.identifier);b.touches.length===0&&(a!==null&&m(),u=null)};return n.addEventListener("touchend",S,y),n.addEventListener("touchcancel",S,y),n.addEventListener("pointerdown",b=>{if(b.pointerType==="mouse"){g("m",b.clientX,b.clientY,!0);try{n.setPointerCapture(b.pointerId)}catch{}}}),n.addEventListener("pointermove",b=>{b.pointerType==="mouse"&&x("m",b.clientX,b.clientY)}),n.addEventListener("pointerup",b=>{b.pointerType==="mouse"&&M("m")}),window.addEventListener("keydown",b=>{f.add(b.code),b.code==="Space"&&(r.jumpQueued=!0)}),window.addEventListener("keyup",b=>f.delete(b.code)),window.addEventListener("blur",()=>{f.clear(),m(),u=null}),document.addEventListener("gesturestart",b=>b.preventDefault()),document.addEventListener("gesturechange",b=>b.preventDefault()),document.addEventListener("dblclick",b=>b.preventDefault()),{get move(){if(a!==null)return r.move;let b=(f.has("KeyD")||f.has("ArrowRight")?1:0)-(f.has("KeyA")||f.has("KeyQ")||f.has("ArrowLeft")?1:0),_=(f.has("KeyW")||f.has("KeyZ")||f.has("ArrowUp")?1:0)-(f.has("KeyS")||f.has("ArrowDown")?1:0),A=Math.hypot(b,_)||1;return{x:b/A,y:_/A}},get run(){return a!==null?r.run:f.has("ShiftLeft")||f.has("ShiftRight")},jump(){r.jumpQueued=!0},consumeJump(){let b=r.jumpQueued;return r.jumpQueued=!1,b},consumeLook(){let b={dx:r.lookDx,dy:r.lookDy};return r.lookDx=0,r.lookDy=0,b},get lastTouch(){return r.lastTouch}}}function Tg(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),v=d*p;for(let g=0;g<r;g++){let x=i?i.getX(g):g,M="";for(let y=0,S=a.length;y<S;y++){let b=a[y],_=n.getAttribute(b),A=_.itemSize;for(let L=0;L<A;L++)M+=`${Math.trunc(_[h[L]](x)*p+v)},`}M in t?u.push(t[M]):(l.push(x),t[M]=o,u.push(o),o++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,Eg(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(x=>Eg(x,l,c));return m.setIndex(u),m}function Eg(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var jn={broad:0,fine:1,needle:2,tropical:3},Zs=n=>Math.min(1,Math.max(0,n)),bf=(n,e,t)=>{let i=Zs((t-n)/(e-n));return i*i*(3-2*i)},KS=n=>n-Math.floor(n),Ju=class{constructor(e,t,i){this.size=e,this.wrap=t;let s=e*e;this.r=new Float32Array(s).fill(i[0]),this.g=new Float32Array(s).fill(i[1]),this.b=new Float32Array(s).fill(i[2]),this.a=new Float32Array(s).fill(i[3]??1),this.clip=[0,0,e-1,e-1]}each(e,t,i,s){let r=this.size,o=this.wrap?[-r,0,r]:[0],[a,l,c,u]=this.clip;for(let h of o)for(let d of o){let f=Math.max(a,Math.floor(e+h-i)),p=Math.min(c,Math.ceil(e+h+i)),v=Math.max(l,Math.floor(t+d-i)),m=Math.min(u,Math.ceil(t+d+i));for(let g=v;g<=m;g++)for(let x=f;x<=p;x++)s(g*r+x,x+.5-(e+h),g+.5-(t+d))}}put(e,t,i,s,r){let o=1-t;this.r[e]=i*t+this.r[e]*o,this.g[e]=s*t+this.g[e]*o,this.b[e]=r*t+this.b[e]*o,this.a[e]=t+this.a[e]*o}rgba(){let e=this.size*this.size,t=new Uint8Array(e*4);for(let i=0;i<e;i++)t[i*4]=Math.round(Zs(this.r[i])*255),t[i*4+1]=Math.round(Zs(this.g[i])*255),t[i*4+2]=Math.round(Zs(this.b[i])*255),t[i*4+3]=Math.round(Zs(this.a[i])*255);return{size:this.size,data:t}}},JS=Float32Array.from({length:257},(n,e)=>Math.pow(Math.sin(Math.PI*Math.pow(e/256,.75)),.8));function Sf(n,e,t,i,s,r,o,a,l={}){let c=Math.cos(i),u=Math.sin(i),h=l.soft||.5;n.each(e+c*s/2,t+u*s/2,s/2+r+h+1,(d,f,p)=>{let v=f+c*s/2,m=p+u*s/2,g=-v*u+m*c,x=Math.abs(g);if(x>r+h)return;let M=(v*c+m*u)/s;if(M<-.03||M>1.03)return;let y=M<0?0:M>1?1:M,S=r*(l.needle?y<.8?1:(1-y)/.2:JS[y*256|0]),b=Zs((S-x+h)/(2*h));if(b<=0)return;if(l.shadow){let L=1-b*l.shadow;n.r[d]*=L,n.g[d]*=L;return}let _=x/Math.max(S,.6),A=o*(.8+.32*Math.min(1,y*1.4))*(g>0?1.06:.93);A*=1-.22*_*_*_*_,l.needle||(x<.6+r*.06?A*=1.16:Math.abs(KS(y*(l.veins||7)-_*.8)-.5)>.42&&_<.85&&(A*=.92)),n.put(d,b,A,1,a)})}function QS(n,e,t,i,s){for(let r=0;r<e.length-1;r++){let[o,a]=e[r],[l,c]=e[r+1],u=t+(i-t)*(r/(e.length-1)),h=t+(i-t)*((r+1)/(e.length-1)),d=l-o,f=c-a,p=d*d+f*f;n.each((o+l)/2,(a+c)/2,Math.sqrt(p)/2+Math.max(u,h)+1,(v,m,g)=>{let x=m+(l-o)/2,M=g+(c-a)/2,y=Zs((x*d+M*f)/p),S=Math.hypot(x-d*y,M-f*y),b=u+(h-u)*y,_=Zs(b-S+.5);_>0&&n.put(v,_,s*(S<b*.45?1.2:.9),0,.5)})}}var Ag=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n));function Rg(){let t=new Ju(1024,!1,[.62,1,.5,0]),i=(o,a,l,c,u,h,d,f)=>Sf(t,o,a,l,c*2,u*2,h,d,f&&{...f,soft:(f.soft||.5)*2}),s=(o,a,l,c)=>QS(t,o,a*2,l*2,c),r=(o,a)=>{let l=o%2*512,c=Math.floor(o/2)*512;t.clip=[l+1,c,l+512-2,c+512-2],a((u,h)=>[l+u*2,c+h*2])};return r(jn.broad,o=>{let a=ht(31),l=(f,p)=>f+(p-f)*a(),c=128,u=100,h=(f,p,v,m,g)=>s(Ag(4,x=>o(f+(v-f)*x+Math.sin(x*Math.PI)*l(-6,6),p+(m-p)*x)),g,g*.5,.5);h(128,2,c,u,3.4);for(let f=0;f<6;f++){let p=Math.PI/2+(f-2.5)*.62+l(-.15,.15),v=l(45,75);h(c,u-l(0,25),c+Math.cos(p)*v,u+Math.sin(p)*v,1.5)}let d=[];for(let f=0;f<46;f++){let p=Math.PI/2+l(-2.4,2.4),v=l(8,70),m=c+Math.cos(p)*v,g=u+Math.sin(p)*v*.9,x=p+l(-.45,.45),M=Math.cos(x),y=Math.sin(x),S=Math.min(M>0?(248-m)/M:M<0?(m-8)/-M:1e3,y>0?(248-g)/y:y<0?(g-8)/-y:1e3),b=Math.min(l(52,82),S);b<24||d.push([m,g,x,b,b*l(.3,.42),l(.7,1.15),a()])}d.sort((f,p)=>f[5]-p[5]);for(let[f,p,v,m,g,x,M]of d){let[y,S]=o(f,p);i(y,S,v,m,g,x,M,{veins:8})}}),r(jn.fine,o=>{let a=ht(32),l=d=>o(128+8*Math.sin(d*3),3+225*d);s(Ag(8,l),2.4,.9,.5);let c=(d,f,p,v,m)=>{let g=Math.cos(p),x=Math.sin(p);s([[d,f],[d+g*v*2,f+x*v*2]],1.4,.6,.5);for(let M=0;M<m;M++){let y=.1+.88*M/m,S=d+g*v*2*y,b=f+x*v*2*y,_=27*(1-.3*y);for(let A of[-1,1])i(S,b,p+A*(1.25+(a()-.5)*.25),_,_*.21,.82+a()*.25,a(),{veins:3})}};[.1,.24,.38,.52,.66].forEach((d,f)=>{let[p,v]=l(d);c(p,v,Math.PI/2+(f%2?1:-1)*(.95-.2*d),108-45*d,9)});let[u,h]=l(.7);c(u,h,Math.PI/2+.04,62,8)}),r(jn.needle,o=>{let a=ht(33),l=[[o(128,3),o(134,190)],[o(128,50),o(62,175)],[o(128,80),o(196,190)]];for(let[[c,u],[h,d]]of l){s([[c,u],[h,d]],2.6,1.2,.45);let f=Math.atan2(d-u,h-c);for(let p=0;p<44;p++){let v=.06+.94*(p/44),m=p%2?1:-1,g=(54+18*a())*(1-.45*v);i(c+(h-c)*v,u+(d-u)*v,f+m*(.5+.45*a()),g,1.4,.75+a()*.3,a(),{needle:!0})}}}),r(jn.tropical,o=>{let a=ht(34),[l,c]=o(128,5),u=[[-.95,120],[-.4,190],[-.13,218],[.15,208],[.42,186],[.95,118]];for(let[h,d]of u)s([[l,c],[l+Math.cos(Math.PI/2+h)*14*2,c+Math.sin(Math.PI/2+h)*14*2]],2.6,2,.55),i(l,c,Math.PI/2+h+(a()-.5)*.06,d,d*.22,.85+a()*.2,a(),{veins:11})}),t.rgba()}function Cg(){let n=new Ju(256,!0,[.26,.32,.5,1]),e=ht(41);for(let t=0;t<330;t++){let i=e()*256,s=e()*256,r=e()*Math.PI*2,o=30+14*e(),a=o*(.3+.06*e()),l=.72+.3*e(),c=e();Sf(n,i+2.5,s-3,r,o*1.08,a*1.15,0,0,{shadow:.42,soft:3}),Sf(n,i,s,r,o,a,l,c)}return n.rgba()}function Ku(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177)|0;return i=Math.imul(i^i>>>13,1103515245),i^=i>>>16,(i>>>0)/4294967296}function Sr(n,e,t,i,s){let r=Math.floor(n),o=Math.floor(e),a=n-r,l=e-o,c=a*a*(3-2*a),u=l*l*(3-2*l),h=(m,g)=>(m%g+g)%g,d=Ku(h(r,t),h(o,i),s),f=Ku(h(r+1,t),h(o,i),s),p=Ku(h(r,t),h(o+1,i),s),v=Ku(h(r+1,t),h(o+1,i),s);return d+(f-d)*c+(p-d)*u+(d-f-p+v)*c*u}function Ig(){let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let i=0;i<256;i++){let s=(i+.5)/256,r=(t+.5)/256,o=s+(Sr(s*3,r*3,3,3,1)-.5)*.12+(Sr(s*6,r*2,6,2,2)-.5)*.05,a=Sr(o*16,r*2,16,2,3)*.55+Sr(o*32,r*4,32,4,4)*.3+Sr(o*64,r*8,64,8,5)*.15,l=bf(.3,.4,a),c=Sr(o*64,r*6,64,6,6),u=.18+l*(.42+.2*c+.22*bf(.42,.7,a));u*=.88+.24*Sr(s*3,r*3,3,3,7);let h=bf(.68,.78,Sr(s*6,r*5,6,5,8))*l,d=(t*256+i)*4;e[d]=Math.round(Zs(u)*255),e[d+1]=Math.round(l*255),e[d+2]=Math.round(h*255),e[d+3]=255}return{size:256,data:e}}var Nt={none:-1,stone:-2,smooth:-3,bark:-4,glow:-6,palm:0,banana:2,fern:4,plain:6},Ef=new Set(["cocotier","bananier","fougere","palmier"]),ew=8,Ng=new Map([["feuillu",jn.broad],["hibiscus",jn.broad],["acacia",jn.fine],["baobab",jn.fine],["pin",jn.needle],["fromager",jn.tropical],["figuier",jn.tropical],["buisson",jn.broad]]),Tf=new Set(["dionee"]),fe=(n,e,t)=>new V(n,e,t),Ks=fe(0,1,0),Pg=[Nt.none,0],cs=[Nt.smooth,0],tn=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.l=[],this.u=[],this.hp=null,this.ha=null,this.h=null}hinge(e,t,i){this.hp||(this.hp=new Array(this.p.length).fill(0),this.ha=new Array(this.p.length/3*4).fill(0)),this.h=e?[e.x,e.y,e.z,t.x,t.y,t.z,i]:null}tri(e,t,i,s,r,o,a,l,c,u,h,d,f,p=Pg,v=p,m=p){for(let[g,x,M,y,S]of[[e,s,a,u,p],[t,r,l,h,v],[i,o,c,d,m]])if(this.p.push(g.x,g.y,g.z),this.n.push(x.x,x.y,x.z),this.c.push(M[0],M[1],M[2]),this.s.push(y),this.l.push(f),this.u.push(S[0],S[1]),this.hp){let b=this.h||[0,0,0,0,1,0,0];this.hp.push(b[0],b[1],b[2]),this.ha.push(b[3],b[4],b[5],b[6])}}geo(e,t,i,s,r,o=Pg){let a=e.index?e:null,l=e.attributes.position,c=e.attributes.normal,u=a?a.index.count:l.count,h=new V,d=new V;for(let f=0;f<u;f+=3){let p=[],v=[],m=[],g=[],x=[];for(let M=0;M<3;M++){let y=a?a.index.getX(f+M):f+M;h.fromBufferAttribute(l,y),d.fromBufferAttribute(c,y);let S=r?r(h.clone(),d.clone()):d.clone();p.push(h.clone()),v.push(S),m.push(t(h)),g.push(i(h)),x.push(typeof o=="function"?o(y):o)}this.tri(p[0],p[1],p[2],v[0],v[1],v[2],m[0],m[1],m[2],g[0],g[1],g[2],s,x[0],x[1],x[2])}}build(){let e=new Tt;return e.setAttribute("position",new Xe(this.p,3)),e.setAttribute("normal",new Xe(this.n,3)),e.setAttribute("color",new Xe(this.c,3)),e.setAttribute("aSway",new Xe(this.s,1)),e.setAttribute("aLeaf",new Xe(this.l,1)),e.setAttribute("aUV",new Xe(this.u,2)),this.hp&&(e.setAttribute("aPivot",new Xe(this.hp,3)),e.setAttribute("aAxis",new Xe(this.ha,4))),e.computeBoundingSphere(),e}},Vt=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],Gi=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],us=n=>Math.min(1,Math.max(0,n)),tw=(n,e,t)=>{let i=us((t-n)/(e-n));return i*i*(3-2*i)},wf=!1;function nw(n,e,t){return t?Math.min(14,Math.max(e,Math.ceil(n*48))):e}function kt(n,e,t,i,s,r,o,a,l=Nt.bark){s=nw(t,s,wf);let c=[],u=[0];for(let f=1;f<e.length;f++)u.push(u[f-1]+e[f].distanceTo(e[f-1]));let h=1/(1.2*Math.PI*Math.max(t,.03)),d=(f,p)=>l===Nt.bark?[Nt.bark-p/s,u[f]*h]:[l,0];for(let f=0;f<e.length;f++){let p=e[f],v=(f<e.length-1?e[f+1].clone().sub(p):p.clone().sub(e[f-1])).normalize(),m=Math.abs(v.y)>.9?fe(1,0,0):fe(0,1,0),g=new V().crossVectors(v,m).normalize(),x=new V().crossVectors(v,g).normalize(),M=f/(e.length-1),y=(t+(i-t)*M)*(a?a(M):1),S=[];for(let b=0;b<s;b++){let _=b/s*Math.PI*2,A=g.clone().multiplyScalar(Math.cos(_)).add(x.clone().multiplyScalar(Math.sin(_)));S.push({v:p.clone().add(A.clone().multiplyScalar(y)),n:A,t:M})}c.push(S)}for(let f=0;f<c.length-1;f++)for(let p=0;p<s;p++){let v=c[f][p],m=c[f][(p+1)%s],g=c[f+1][p],x=c[f+1][(p+1)%s],M=r(v.t,f),y=r(g.t,f+1),S=d(f,p),b=d(f,p+1),_=d(f+1,p),A=d(f+1,p+1);n.tri(v.v,g.v,m.v,v.n,g.n,m.n,M,y,M,o(v.v),o(g.v),o(m.v),0,S,_,b),n.tri(m.v,g.v,x.v,m.n,g.n,x.n,M,y,y,o(m.v),o(g.v),o(x.v),0,b,_,A)}}function wr(n,e,t,i,s,r,o={}){let a=new Un(i,s),l=a.attributes.position,c=e()*100;for(let d=0;d<l.count;d++){let f=l.getX(d),p=l.getY(d),v=l.getZ(d),m=1+.16*Math.sin(f*3.1+c)*Math.sin(p*2.7+c*.5)*Math.sin(v*3.3+c*1.3);l.setXYZ(d,f*m*(o.sx||1),p*m*(o.sy||1),v*m*(o.sz||1))}a.translate(t.x,t.y,t.z),a.computeVertexNormals();let u=o.top||Gi(r,1.3),h=o.bottom||Gi(r,.62);n.geo(a,d=>Vt(h,u,us((d.y-t.y)/(i*(o.sy||1))*.5+.5)),o.sway||(()=>.8),1,d=>d.sub(t).normalize().lerp(Ks,.15).normalize(),cs)}function Jo(n,e){let t=e.clone().sub(n.c);return t.y/=n.sy,t.normalize()}function Fg(n,e){let t=us((e.y-(n.c.y-n.R*n.sy))/(2*n.R*n.sy)),i=e.clone().sub(n.c);i.y/=n.sy;let s=us(i.length()/n.R);return Vt(n.bottom,n.top,us(t*.7+s*.45-.12))}function Lg(n,e,t,i,s,r,o,a,l=!1){let c=r.boughs?i*.72:i;if(r.boughs&&!l){Dg(n,e,r,t,i,Jo(r,t));return}let u=new Un(c,s),h=u.attributes.position,d=e()*100;for(let v=0;v<h.count;v++){let m=h.getX(v)/c,g=h.getY(v)/c,x=h.getZ(v)/c,M=1+.2*Math.sin(m*3.1+d)*Math.sin(g*2.7+d*.5)*Math.sin(x*3.3+d*1.3);h.setXYZ(v,m*c*M,g*c*M*o,x*c*M)}u.translate(t.x,t.y,t.z);let f=r.boughs?.86:1;if(n.geo(u,v=>Gi(Fg(r,v),f),()=>r.sway,1,v=>v.clone().sub(t).normalize().lerp(Jo(r,v),.45).addScaledVector(Ks,.12).normalize()),!r.C)return;let p=Jo(r,t);if(r.boughs&&!l){Dg(n,e,r,t,i,p);return}for(let v=0;v<a;v++){let m=p.clone().multiplyScalar(.9).add(fe(e()*2-1,e()*2-1,e()*2-1)).normalize(),g=t.clone().add(fe(m.x*c*.8,m.y*c*.8*o,m.z*c*.8));vl(r.C,e,r,g,Jo(r,g).lerp(m,.4).normalize(),r.cardSize*(.8+e()*.4),r.cardOut)}}function Dg(n,e,t,i,s,r){let o=t.boughs,a=()=>o.wood,l=h=>t.sway*us(h.distanceTo(o.from)/(t.R*1.1))**1.5,c=o.from.clone().lerp(i,.55).add(fe(0,t.R*.12*t.sy,0)),u=Math.min(.09,t.R*.022);kt(n,[o.from,c,i],u,u*.45,4,a,l);for(let h=0;h<o.twigs;h++){let d=r.clone().add(fe(e()*2-1,e()*1.4-.5,e()*2-1).multiplyScalar(.75)).normalize(),f=s*(1.05+e()*.35),p=i.clone().addScaledVector(d,f);kt(n,[i,p],u*.4,u*.12,3,a,l);for(let v=0;v<o.per;v++){let m=i.clone().lerp(p,.3+.7*(v+e()*.6)/o.per);vl(t.C,e,t,m,Jo(t,m).lerp(d,.5).normalize(),t.cardSize*o.size*(.75+e()*.45),t.cardOut)}}}function vl(n,e,t,i,s,r,o){let a=fe(e()*2-1,e()*2-1,e()*2-1),l=new V().crossVectors(s,a).normalize(),c=s.clone().multiplyScalar(o).add(l).addScaledVector(Ks,-.25*e()).normalize(),u=new V().crossVectors(c,s).normalize().applyAxisAngle(c,(e()-.5)*1.2),h=i.clone().addScaledVector(u,-r/2),d=i.clone().addScaledVector(u,r/2),f=d.clone().addScaledVector(c,r),p=h.clone().addScaledVector(c,r),v=e()<.5,m=v?1:0,g=1-m,x=_=>ew+2*t.cell+_,M=_=>Jo(t,_).lerp(s,.3).addScaledVector(Ks,.1).normalize(),y=(_,A)=>Gi(Fg(t,_),A?1.08:.92),S=t.sway,b=t.sway*1.2;n.tri(h,d,f,M(h),M(d),M(f),y(h),y(d),y(f,1),S,S,b,1,[x(m),0],[x(g),0],[x(g),1]),n.tri(h,f,p,M(h),M(f),M(p),y(h),y(f,1),y(p,1),S,b,b,1,[x(m),0],[x(g),1],[x(m),1])}function Ii(n,e,t,i,s){let r={c:t,R:i,sy:s.sy??.75,top:s.top||Gi(s.col,1.35),bottom:s.bottom||Gi(s.col,.52),sway:s.sway??.8};s.C&&Object.assign(r,{C:s.C,cell:s.cell,cardSize:s.cardSize??1.2,cardOut:s.cardOut??.55}),s.C&&s.twigs&&(r.boughs={from:s.from||fe(t.x,t.y-i*r.sy*.75,t.z),twigs:s.twigs,per:s.per??6,size:s.twigSize??.8,wood:s.wood||[.36,.28,.2]});let o=s.detail??1,a=s.n??9,l=s.rc??i*.45,c=s.lowY??-.35,u=s.csq??.85;Lg(n,e,t,i*(s.core??.74),s.coreDetail??o,r,r.sy,s.coreCards??0,!0);let h=i-l*.55;for(let d=0;d<a;d++){let f=1-(d+.5)/a*(1-c),p=Math.sqrt(Math.max(0,1-f*f)),v=d*2.39996+e()*.5,m=fe(t.x+Math.cos(v)*p*h,t.y+f*h*r.sy,t.z+Math.sin(v)*p*h);Lg(n,e,m,l*(.85+e()*.3),o,r,u,s.cards??0)}}function Wi(n,e,t,i,s,r=.25,o=Nt.plain){for(let a=0;a<e.length-1;a++){let l=a/(e.length-1),c=(a+1)/(e.length-1),u=e[a],h=e[a+1],d=h.clone().sub(u).normalize(),f=new V().crossVectors(d,Ks);f.lengthSq()<1e-4&&f.set(1,0,0),f.normalize();let p=new V().crossVectors(f,d).normalize(),v=t(l),m=t(c),g=u.clone().addScaledVector(f,-v).addScaledVector(p,-v*r),x=u.clone().addScaledVector(f,v).addScaledVector(p,-v*r),M=h.clone().addScaledVector(f,-m).addScaledVector(p,-m*r),y=h.clone().addScaledVector(f,m).addScaledVector(p,-m*r),S=i(l),b=i(c),_=Gi(S,1.12),A=Gi(b,1.12),L=s(l),E=s(c),I=p.clone().addScaledVector(f,-.35).normalize(),R=p.clone().addScaledVector(f,.35).normalize(),k=[o+l,0],O=[o+c,0],H=[o+l,-1],D=[o+c,-1],U=[o+l,1],w=[o+c,1];n.tri(u,g,h,p,I,p,S,_,b,L,L,E,1,k,H,O),n.tri(g,M,h,I,I,p,_,A,b,L,E,E,1,H,D,O),n.tri(u,h,x,p,p,R,S,b,_,L,E,L,1,k,O,U),n.tri(x,h,y,R,p,R,_,b,A,L,E,E,1,U,O,w)}}function Qo(n,e,t,i,s,r){let o=[];for(let a=0;a<=r;a++){let l=a/r;o.push(fe(n.x+Math.cos(e)*t*l,n.y+i*l-s*l*l,n.z+Math.sin(e)*t*l))}return o}var An=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),$r=(n,e,t,i,s,r={})=>n?{C:n,cell:Ng.get(e),cards:t,cardSize:i,cardOut:s,...r}:{};function iw(n,e,t,i,s,r,o,a=0){for(let l=0;l<e;l++){let c=l/e*Math.PI*2+a,u=fe(Math.cos(c),0,Math.sin(c)),h=fe(-Math.sin(c),0,Math.cos(c)),d=u.clone().multiplyScalar(t*.8),f=u.clone().multiplyScalar(i).setY(-.1),p=u.clone().multiplyScalar(t*.85).setY(s),v=d.clone().lerp(f,.45).setY(s*.28),m=b=>b.clone().addScaledVector(h,-r),g=b=>b.clone().addScaledVector(h,r),x=h.clone().negate(),M=h,y=Gi(o,1.1);for(let[b,_,A]of[[m,x,!1],[g,M,!0]]){let L=[b(d),b(f),b(v),b(p)],E=A?[L[0],L[2],L[1]]:[L[0],L[1],L[2]],I=A?[L[0],L[3],L[2]]:[L[0],L[2],L[3]];n.tri(E[0],E[1],E[2],_,_,_,o,o,y,0,0,0,0),n.tri(I[0],I[1],I[2],_,_,_,o,y,y,0,0,0,0)}let S=u.clone().add(fe(0,.6,0)).normalize();n.tri(m(f),g(f),m(v),S,S,S,o,o,y,0,0,0,0),n.tri(g(f),g(v),m(v),S,S,S,o,y,y,0,0,0,0),n.tri(m(v),g(v),m(p),S,S,S,y,y,y,0,0,0,0),n.tri(g(v),g(p),m(p),S,S,S,y,y,y,0,0,0,0)}}function sw(n){let e=new tn,t=ht(11),i=8.2,s=n?8:5,r=n?14:4,o=An(r,h=>fe(1.1*h*h,i*h,.15*Math.sin(h*3)));kt(e,o,.26,.15,s,(h,d)=>d%2?[.6,.47,.33]:[.45,.34,.25],h=>Math.pow(Math.max(0,h.y)/i,1.6),h=>(1+.6*Math.max(0,.12-h)*8*.12)*(n?h*r%1<.5?1.06:.97:1),Nt.smooth);let l=o[o.length-1],c=n?12:6,u=n?Nt.palm:Nt.plain;for(let h=0;h<c;h++){let d=h/c*Math.PI*2+t()*.4,f=h%4===0,p=Qo(l,d,(f?3:4)+t()*.6,f?2:1.3,(f?1.6:3.1)+t()*.8,n?9:3);Wi(e,p,v=>.78*Math.sin(Math.PI*Math.min(1,v*1.1+.05))+.05,v=>Vt([.2,.47,.16],f?[.62,.78,.3]:[.52,.7,.24],v),v=>1+v*.8,.3,u)}if(n){for(let h=0;h<2;h++){let d=h*2.6+1,f=An(5,p=>fe(l.x+Math.cos(d)*(.3+1.1*p),l.y-.2-2.4*p*p,l.z+Math.sin(d)*(.3+1.1*p)));Wi(e,f,p=>.5*Math.sin(Math.PI*Math.min(1,p+.1))+.04,p=>Vt([.55,.42,.25],[.72,.6,.38],p),p=>.8+p*.4,.2,Nt.palm)}for(let h=0;h<4;h++){let d=h*1.6;wr(e,t,fe(l.x+Math.cos(d)*.24,l.y-.38-h%2*.12,l.z+Math.sin(d)*.24),.18,1,h%3?[.42,.35,.16]:[.45,.52,.2],{sway:()=>1})}}return e.build()}function rw(n,e){let t=new tn,i=ht(12);Ii(t,i,fe(0,.85,0),.95,{col:[.2,.48,.2],top:[.36,.64,.27],sy:.8,n:6,rc:.46,sway:.6,lowY:-.5,...$r(e,"hibiscus",3,.55,.5)});for(let s=0;s<10;s++){let r=i()*Math.PI*2,o=.55+i()*.75,a=.85+i()*.2,l=fe(Math.cos(r)*a,o,Math.sin(r)*a),c=s%3===0;for(let u=0;u<5;u++){let h=u/5*Math.PI*2,d=fe(Math.cos(r),.4,Math.sin(r)).normalize(),f=new V().crossVectors(d,Ks).normalize(),p=new V().crossVectors(d,f).normalize(),v=f.clone().multiplyScalar(Math.cos(h)).addScaledVector(p,Math.sin(h)),m=l.clone().addScaledVector(v,.16).addScaledVector(d,.04),g=l.clone().addScaledVector(v.clone().applyAxisAngle(d,.6),.1),x=l.clone().addScaledVector(v.clone().applyAxisAngle(d,-.6),.1),M=c?[1,.55,.66]:[.95,.22,.28];t.tri(l,g,m,d,d,d,Gi(M,.8),M,M,.7,.7,.7,1,cs),t.tri(l,m,x,d,d,d,Gi(M,.8),M,M,.7,.7,.7,1,cs)}wr(t,i,l.clone().add(fe(0,.02,0)),.035,0,[1,.85,.3],{sway:()=>.7})}return t.build()}function ow(n,e){let t=new tn,i=ht(13),s=l=>Vt([.3,.23,.19],[.42,.32,.25],l),r=l=>Math.max(0,l.y/5)**2*.6;kt(t,An(n?4:2,l=>fe(.25*Math.sin(l*2),2.6*l,0)),.22,.14,n?7:4,s,r,l=>1+Math.max(0,.15-l)*3);let o=n?4:2;for(let l=0;l<o;l++){let c=l/o*Math.PI*2+.4;kt(t,An(n?3:1,u=>fe(Math.cos(c)*2*u,2.6+1.7*u-.3*u*u,Math.sin(c)*2*u)),.12,.06,n?5:3,s,r)}let a=[.42,.54,.21];return n?Ii(t,i,fe(0,4.7,0),3.3,{col:a,top:[.6,.68,.3],sy:.3,n:10,rc:1.35,csq:.55,lowY:.05,sway:.7,...$r(e,"acacia",5,1.4,.25,{twigs:4,per:5,from:fe(0,3.9,0)})}):Ii(t,i,fe(0,4.6,0),3.3,{col:a,top:[.6,.68,.3],sy:.3,n:4,rc:1.4,csq:.55,lowY:.1,detail:0,coreDetail:1,sway:.7}),t.build()}function aw(n,e){let t=new tn,i=ht(14),s=[[0,0],[1.3,0],[1.45,.8],[1.58,2.6],[1.28,4.6],[.94,6.2],[.8,7.3],[0,7.4]].map(([l,c])=>new be(l,c)),r=new Ws(s,n?14:6),o=r.attributes.uv;t.geo(r,l=>Vt([.5,.43,.4],[.68,.6,.55],l.y/7.4),()=>0,0,null,l=>[Nt.bark-o.getX(l),o.getY(l)*.75]);let a=n?6:4;for(let l=0;l<a;l++){let c=l/a*Math.PI*2+i()*.5,u=fe(Math.cos(c)*2.5,9+i()*.8,Math.sin(c)*2.5);kt(t,[fe(Math.cos(c)*.4,7,Math.sin(c)*.4),fe(Math.cos(c)*1.3,8.2,Math.sin(c)*1.3),u],.3,.12,n?5:3,()=>[.6,.53,.48],d=>(d.y-7)/3*.3);let h=u.clone().add(fe(0,.55,0));n?Ii(t,i,h,1.3,{col:[.4,.54,.22],top:[.56,.68,.3],sy:.6,n:1,rc:.75,sway:.5,core:.85,...$r(e,"baobab",5,.95,.5,{coreCards:4})}):Ii(t,i,h,1.3,{col:[.4,.54,.22],sy:.6,n:0,core:.95,detail:0,sway:.5})}return t.build()}function lw(){let n=new tn,e=ht(15);for(let t=0;t<11;t++){let i=e()*Math.PI*2,s=.2+e()*.35,r=.9+e()*.6,o=fe(Math.cos(i)*.12,0,Math.sin(i)*.12),a=fe(Math.cos(i)*(.12+s),r,Math.sin(i)*(.12+s)),l=fe(-Math.sin(i),0,Math.cos(i)).multiplyScalar(.06),c=fe(Math.cos(i),.6,Math.sin(i)).normalize(),u=[.62,.5,.22],h=Vt([.93,.8,.42],[.85,.86,.45],e());n.tri(o.clone().sub(l),o.clone().add(l),a,c,c,c,u,u,h,0,0,1,1,cs)}return n.build()}function cw(n,e){let t=new tn,i=ht(16),s=15,r=c=>Vt([.46,.42,.36],[.58,.53,.45],c),o=c=>Math.max(0,c.y/22)**2*.5;kt(t,An(n?5:1,c=>fe(.3*Math.sin(c*2.5),s*c,0)),.78,.42,n?9:5,r,o),n&&iw(t,5,.75,2.6,3.4,.13,[.5,.45,.38],.3);let a=n?5:3;for(let c=0;c<a;c++){let u=c/a*Math.PI*2+.3;kt(t,[fe(0,s-3,0),fe(Math.cos(u)*2.4,s+.3,Math.sin(u)*2.4),fe(Math.cos(u)*4.3,s+1.6,Math.sin(u)*4.3)],.32,.14,n?5:3,r,o)}let l=[.14,.4,.17];if(n){let c={c:fe(0,s*.5,0),R:8,sy:1,top:[.3,.55,.22],bottom:[.14,.36,.15],sway:.35,cell:jn.tropical};[.4,4.5,.5,6.5].forEach((u,h)=>{let d=h/a*Math.PI*2+.3,f=Math.cos(d),p=Math.sin(d),v=fe(f*3.2,s+.8,p*3.2),m=o(v),g=An(8,x=>fe(v.x+f*.7*x+.25*Math.sin(x*5+h),v.y-(v.y-u)*x-.4*Math.sin(x*Math.PI),v.z+p*.7*x+.25*Math.cos(x*4+h)));if(kt(t,g,.05,.035,4,()=>[.36,.33,.22],x=>m+(v.y-x.y)/v.y*.2),e)for(let x of[.3,.55,.8])vl(e,i,c,g[Math.round(x*8)],fe(f,.3,p).normalize(),.8,.3)});for(let u of[1,2,4]){let h=u/a*Math.PI*2+.3,d=Math.cos(h),f=Math.sin(h),p=fe(d*1.5,s-.72,f*1.5),v=o(p);for(let m=0;m<7;m++){let g=m/7*Math.PI*2+u,x=Math.cos(g),M=Math.sin(g);Wi(t,[p,p.clone().add(fe(x*.25,.3,M*.25)),p.clone().add(fe(x*.55,.36,M*.55))],y=>.07*(1-y*.6),y=>Vt([.25,.45,.18],[.75,.32,.28],y*y),()=>v,.3,Nt.plain)}}Ii(t,i,fe(0,s+2.4,0),6.4,{col:l,top:[.34,.6,.25],sy:.5,n:13,rc:2.3,lowY:-.15,sway:.8,...$r(e,"fromager",5,2,.45,{twigs:3,per:5,from:fe(0,s+.4,0),wood:[.5,.46,.38]})})}else Ii(t,i,fe(0,s+2.2,0),6.4,{col:l,top:[.32,.58,.24],sy:.5,n:6,rc:2.5,lowY:0,detail:0,coreDetail:1});return t.build()}function uw(n){let e=new tn,t=ht(17),i=n?3:1;for(let s=0;s<i;s++){let r=s*2.1,o=fe(Math.cos(r)*.38*(s?1:0),0,Math.sin(r)*.38*(s?1:0)),a=2.4-s*.4;kt(e,[o,o.clone().add(fe(.05,a*.5,0)),o.clone().add(fe(0,a,0))],.17,.11,n?7:4,u=>Vt([.36,.44,.21],[.47,.57,.26],u),u=>u.y/3*.4,null,Nt.smooth);let l=n?6:3,c=o.clone().add(fe(0,a,0));for(let u=0;u<l;u++){let h=u/l*Math.PI*2+t()+s,d=n&&u===l-1,f=d?An(5,p=>fe(c.x+Math.cos(h)*(.2+1.4*p),c.y-.1-1.1*p*p,c.z+Math.sin(h)*(.2+1.4*p))):Qo(c,h,2.4+t()*.4,1.4,1.9,n?7:2);Wi(e,f,p=>.5*Math.sin(Math.PI*Math.min(1,.08+p*.95))+.05,d?p=>Vt([.55,.5,.24],[.7,.58,.3],p):p=>Vt([.28,.6,.19],[.5,.78,.3],p),p=>.6+p,.12,Nt.banana)}if(n&&s===0){let u=c.clone().add(fe(.35,-.5,.1));for(let h=0;h<3;h++)for(let d=0;d<5;d++){let f=d/5*Math.PI*2+h*.6;wr(e,t,u.clone().add(fe(Math.cos(f)*.13,-h*.16,Math.sin(f)*.13)),.07,0,[.5,.62,.22],{sy:1.9,sway:()=>.5})}wr(e,t,u.clone().add(fe(.02,-.65,0)),.1,1,[.55,.18,.32],{sy:1.6,sway:()=>.6})}}return e.build()}function hw(n){let e=new tn,t=ht(18),i=2.9;kt(e,An(n?4:1,o=>fe(.15*o,i*o,0)),.18,.13,n?7:4,o=>Vt([.24,.17,.12],[.34,.25,.17],o),o=>o.y/i*.3,o=>1+.25*Math.max(0,.2-o)*5);let s=fe(.15,i,0),r=n?12:5;for(let o=0;o<r;o++){let a=o/r*Math.PI*2+t()*.3;Wi(e,Qo(s,a,2.4,1,1.9,n?8:2),l=>.44*Math.sin(Math.PI*Math.min(1,l*1.05+.06)),l=>Vt([.18,.44,.16],[.44,.68,.26],l),l=>.6+l,.05,n?Nt.fern:Nt.plain)}if(n)for(let o=0;o<3;o++){let a=o*2.1+.5,l=s.clone().add(fe(Math.cos(a)*.15,.1,Math.sin(a)*.15));kt(e,An(6,c=>l.clone().add(fe(Math.cos(a)*.35*Math.sin(c*3),.55*c+.12*Math.cos(c*6),Math.sin(a)*.35*Math.sin(c*3)))),.04,.03,4,()=>[.42,.55,.22],()=>.5,null,Nt.smooth)}return e.build()}function dw(){let n=new tn,e=ht(19);for(let t=0;t<6;t++){let i=t/6*Math.PI*2+e()*.4,s=An(4,r=>fe(Math.cos(i)*.5*r,1.6*r,Math.sin(i)*.5*r));Wi(n,s,r=>.24*Math.sin(Math.PI*Math.min(1,.15+r*.9)),r=>Vt([.18,.45,.18],[.36,.62,.24],r),r=>r,.1,Nt.plain)}for(let t=0;t<2;t++){let i=t?.25:-.2,s=t?-.15:.2;for(let r=0;r<5;r++){let o=.8+r*.16,a=r%2?1:-1,l=new li(.07,.3,5).rotateZ(a*1.1).translate(i+a*.12,o,s);n.geo(l,c=>Vt([.92,.18,.12],[1,.8,.2],Math.max(0,Math.abs(c.x-i)-.1)*5),()=>.8,1,null,cs)}}return n.build()}function fw(n,e){let t=new tn,i=ht(20);kt(t,[fe(0,0,0),fe(0,5,0),fe(0,10.5,0)],.28,.08,n?7:4,o=>Vt([.34,.23,.17],[.42,.3,.21],o),o=>(o.y/11)**2*.4);let s=n?[[2.7,2.6,2],[2.35,2.5,3.6],[1.95,2.3,5.1],[1.5,2.1,6.6],[1.05,1.9,8],[.6,1.7,9.3]]:[[2.5,5,2.6],[1.5,4,6.2]],r=n?12:6;for(let[o,a,l]of s){let c=new li(o,a,r,n?2:1,!0),u=c.attributes.position;for(let h=0;h<u.count;h++){if(u.getY(h)>-a/2+.001)continue;let d=Math.round(Math.atan2(u.getZ(h),u.getX(h))/(Math.PI*2/r)),f=d%2?1.18:.9;u.setXYZ(h,u.getX(h)*f,u.getY(h)-(d%2?.35:0)-i()*.15,u.getZ(h)*f)}c.translate(0,l+a/2,0),c.computeVertexNormals(),t.geo(c,h=>Vt([.09,.27,.2],[.26,.48,.32],us((h.y-l)/a+.1)),h=>(h.y/11)**1.5*.7,1,(h,d)=>d.lerp(Ks,.25).normalize())}if(e){let o={c:fe(0,6,0),R:4,sy:1.3,top:[.26,.48,.32],bottom:[.09,.27,.2],sway:.45,cell:jn.needle};s.forEach(([a,l,c],u)=>{for(let h=0;h<9;h++){let d=h/9*Math.PI*2+u*.35+i()*.3;vl(e,i,o,fe(Math.cos(d)*a*.72,c+l*.12,Math.sin(d)*a*.72),fe(Math.cos(d),.7,Math.sin(d)).normalize(),1.2+a*.15,.6)}})}return t.build()}function pw(n,e){let t=new tn,i=ht(21),s=l=>Vt([.34,.26,.2],[.44,.34,.26],l),r=l=>Math.max(0,l.y/9)**2*.6;kt(t,An(n?4:1,l=>fe(.2*Math.sin(l*2),4.8*l,0)),.32,.19,n?7:4,s,r,l=>1+Math.max(0,.12-l)*4);let o=[.25,.49,.2],a=[.46,.68,.28];if(n){for(let l=0;l<4;l++){let c=l*1.7+.5;kt(t,[fe(0,3.4+l*.3,0),fe(Math.cos(c)*1,4.6+l*.3,Math.sin(c)*1),fe(Math.cos(c)*1.9,5.7+l*.2,Math.sin(c)*1.9)],.13,.06,4,s,r)}for(let l=0;l<4;l++){let c=l*1.57+.2;kt(t,[fe(Math.cos(c)*.2,.3,Math.sin(c)*.2),fe(Math.cos(c)*.7,-.05,Math.sin(c)*.7)],.17,.05,4,s,()=>0)}Ug(t,e,i,[[.5,1.9,6.3,.6],[2.2,1.7,6,2.4],[4.1,1.8,6.1,1.2]],r,jn.broad),Ii(t,i,fe(0,7,0),3,{col:o,top:a,sy:.82,n:9,rc:1.35,sway:.8,...$r(e,"feuillu",5,1.3,.55,{twigs:4,per:6,from:fe(.15,4.6,0)})})}else Ii(t,i,fe(0,6.8,0),3,{col:o,top:a,sy:.82,n:5,rc:1.5,detail:0,coreDetail:0,core:.8});return t.build()}function mw(n){let e=new tn,t=ht(22),i=s=>Vt([.33,.3,.29],[.52,.49,.46],s);if(kt(e,An(n?4:2,s=>fe(.5*Math.sin(s*2.2),4.2*s,.3*Math.sin(s*3))),.22,.09,n?5:4,i,()=>0),n)for(let s=0;s<4;s++){let r=s*1.7+t(),o=2.4+s*.5;kt(e,[fe(.4,o,0),fe(Math.cos(r)*1.2,o+.9,Math.sin(r)*1.2),fe(Math.cos(r)*1.9,o+1+t(),Math.sin(r)*1.9)],.09,.03,4,i,()=>0)}return e.build()}var gw=(n,e,t)=>{let i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)};function xw(n,e,t){let i=Math.floor(n),s=Math.floor(e),r=Math.floor(t),o=n-i,a=e-s,l=t-r;o=o*o*(3-2*o),a=a*a*(3-2*a),l=l*l*(3-2*l);let c=(h,d,f)=>h+(d-h)*f,u=(h,d,f)=>gw(i+h,s+d,r+f);return c(c(c(u(0,0,0),u(1,0,0),o),c(u(0,1,0),u(1,1,0),o),a),c(c(u(0,0,1),u(1,0,1),o),c(u(0,1,1),u(1,1,1),o),a),l)}function zg(n,e,t){let i=0,s=.5;for(let r=0;r<5;r++)i+=s*xw(n,e,t),n=n*2.03+1.7,e=e*2.03+1.7,t=t*2.03+1.7,s*=.5;return i}function vw(n){let e=new tn,t=ht(40),i=new Un(1,n?5:1);i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=Tg(i);let s=Array.from({length:6},()=>[fe(t()*2-1,t()*1.2-.2,t()*2-1).normalize(),.62+t()*.23]),r=i.attributes.position,o=new V;for(let a=0;a<r.count;a++){o.fromBufferAttribute(r,a);let l=zg(o.x*1.2+3.1,o.y*1.2,o.z*1.2)-.5,c=zg(o.x*4.5+3.1,o.y*4.5,o.z*4.5)-.5;o.multiplyScalar(1+l*.7+c*.14);for(let[u,h]of s){let d=o.dot(u)-h;d>0&&o.addScaledVector(u,-d*.88)}r.setXYZ(a,o.x*1.3,Math.max(-.3,o.y*.7)+.25,o.z)}return i.computeVertexNormals(),e.geo(i,a=>Vt([.44,.42,.39],[.66,.63,.58],Math.min(1,a.y*.8+.3)),()=>0,0,null,[Nt.stone,0]),e.build()}function Ug(n,e,t,i,s,r){let o={c:fe(0,4,0),R:6,sy:1,top:[.32,.56,.22],bottom:[.14,.36,.15],sway:.35,cell:r};i.forEach(([a,l,c,u],h)=>{let d=Math.cos(a),f=Math.sin(a),p=fe(d*l,c,f*l),v=s(p),m=An(7,g=>fe(p.x+d*.4*g+.18*Math.sin(g*5+h),c-(c-u)*g-.3*Math.sin(g*Math.PI),p.z+f*.4*g+.18*Math.cos(g*4+h)));if(kt(n,m,.04,.028,4,()=>[.36,.33,.22],g=>v+(c-g.y)/c*.2),e)for(let g of[.35,.65,.9])vl(e,t,o,m[Math.round(g*7)],fe(d,.3,f).normalize(),.65,.3)})}function Af(n,e,t,i,s,r,o=cs,a=1){let l=new Ws(e.map(([c,u])=>new be(c,u)),t);l.applyMatrix4(i),n.geo(l,s,r,a,null,o)}var Rf=(n,e,t=1)=>new ke().compose(n,new Rt().setFromUnitVectors(Ks,e.clone().normalize()),new V(t,t,t)),yw=(n,e)=>us((Math.sin(n.x*e+1.3)*Math.sin(n.y*e*.9+.4)*Math.sin(n.z*e*1.1+2.1)-.15)*4);function Mw(n){let e=new tn,t=ht(23),i=n?[[0,0,10.2,.04,9],[.75,1.9,7.8,.12,7],[.65,4.2,5.9,.2,6]]:[[0,0,10.2,.04,4]],s=n?Nt.palm:Nt.plain;for(let[r,o,a,l,c]of i){let u=Math.cos(o),h=Math.sin(o),d=fe(u*r,0,h*r),f=x=>Math.pow(Math.max(0,x.y)/10.5,1.5),p=An(n?6:2,x=>fe(d.x+u*l*a*x*x,a*x,d.z+h*l*a*x*x));kt(e,p,.15,.1,n?7:4,(x,M)=>M%2?[.6,.6,.52]:[.5,.5,.43],f,x=>1+Math.max(0,.1-x)*3,Nt.smooth);let v=p[p.length-1],m=v.clone().sub(p[p.length-2]).normalize(),g=v.clone().addScaledVector(m,1.3);kt(e,[v,g],.12,.1,n?7:4,()=>[.38,.55,.22],f,null,Nt.smooth);for(let x=0;x<c;x++){let M=x/c*Math.PI*2+t()*.5,y=x%3===0,S=Qo(g,M,(y?2.4:3.1)*a/10+.6,y?1.9:1.2,y?1.2:2.3,n?8:2);Wi(e,S,b=>.55*Math.sin(Math.PI*Math.min(1,b*1.05+.06))+.04,b=>Vt([.18,.44,.16],y?[.55,.74,.3]:[.42,.66,.24],b),b=>.9+b*.8,.32,s)}}return e.build()}function _w(n,e){let t=new tn,i=ht(24),s=12,r=h=>Vt([.42,.38,.32],[.56,.51,.43],h),o=h=>Math.max(0,h.y/18)**2*.5;kt(t,An(n?3:1,h=>fe(.15*Math.sin(h*3),s*.88*h,0)),.55,.38,n?6:4,r,o);let a=n?5:3;for(let h=0;h<a;h++){let d=h/a*Math.PI*2+.4;kt(t,An(n?6:2,f=>{let p=d+f*2.4,v=.5*(1-f*.35)+1.7*Math.max(0,.16-f)*6;return fe(Math.cos(p)*v,s*.86*f-.15,Math.sin(p)*v)}),.26,.15,n?5:3,r,o)}let l=n?4:3,c=[];for(let h=0;h<l;h++){let d=h/l*Math.PI*2+.9,f=Math.cos(d),p=Math.sin(d),v=fe(f*4.4,s+.9,p*4.4);c.push([d,v]),kt(t,[fe(0,s*.72,0),fe(f*2.2,s+.1,p*2.2),v],.3,.12,n?5:3,r,o)}let u=[.15,.4,.17];if(n){for(let[h,d]of c){let f=Math.cos(h),p=Math.sin(h),v=fe(f*3.3,s+.4,p*3.3),m=o(v);kt(t,An(5,g=>fe(v.x+.12*Math.sin(g*7+h),v.y*(1-g)-.1,v.z+.12*Math.cos(g*6+h))),.06,.1,4,r,g=>m*Math.max(0,g.y/v.y),g=>1+Math.max(0,g-.85)*6)}Ug(t,e,i,[[.3,3,s+.8,.5],[2.4,3.4,s+.9,3.5],[4.3,2.8,s+.7,1.4]],o,jn.tropical),Ii(t,i,fe(0,s+1.6,0),5.8,{col:u,top:[.36,.62,.26],sy:.46,n:9,rc:2.2,lowY:-.1,sway:.75,...$r(e,"figuier",5,1.9,.45,{twigs:4,per:6,from:fe(0,s-.5,0)})})}else Ii(t,i,fe(0,s+1.5,0),5.8,{col:u,top:[.32,.58,.24],sy:.46,n:5,rc:2.4,lowY:0,detail:0,coreDetail:1});return t.build()}function bw(n){let e=new tn,t=ht(25),i=n?11:5;for(let s=0;s<i;s++){let r=t()*Math.PI*2,o=Math.sqrt(t())*.85,a=7+t()*3.5,l=Math.cos(r),c=Math.sin(r),u=fe(l*o,0,c*o),h=.9+t()*1.4,d=v=>Math.pow(Math.max(0,v.y)/10,1.6)*1.1,f=An(n?6:2,v=>fe(u.x+l*h*v*v,a*v,u.z+c*h*v*v));kt(e,f,.075,.045,n?5:3,(v,m)=>m%2?[.52,.62,.26]:[.44,.54,.22],d,v=>v*6%1<.15?1.12:1,Nt.smooth);let p=n?3:1;for(let v=0;v<p;v++){let m=n?.55+v*.18:.8,g=f[Math.min(f.length-1,Math.round(m*(f.length-1)))],x=3;for(let M=0;M<x;M++){let y=r+M/x*Math.PI*2+t(),S=.55+t()*.3,b=g.clone().add(fe(Math.cos(y)*S,-.25-t()*.2,Math.sin(y)*S));Wi(e,[g,g.clone().lerp(b,.5).add(fe(0,.06,0)),b],_=>.055*Math.sin(Math.PI*Math.min(1,_*.9+.1)),_=>Vt([.3,.5,.18],[.5,.7,.28],_),()=>d(g)+.2,.2,Nt.plain)}}}return e.build()}function Sw(n,e){let t=new tn,i=ht(26),s={col:[.2,.44,.18],top:[.42,.63,.26],sy:.72,rc:.62,lowY:-.65,sway:.5};if(n){Ii(t,i,fe(0,1,0),1.35,{...s,n:5,...$r(e,"buisson",3,.75,.5,{coreCards:3})});for(let r=0;r<6;r++){let o=r*2.3+i(),a=.6+i()*.9,l=1.15+i()*.15;wr(t,i,fe(Math.cos(o)*l,a,Math.sin(o)*l),.06,0,r%2?[.85,.2,.25]:[.95,.75,.3],{sway:()=>.5})}}else Ii(t,i,fe(0,.95,0),1.35,{...s,n:3,detail:0,coreDetail:0,core:.85});return t.build()}function ww(){let n=new tn,e=ht(27),t=6;for(let i=0;i<t;i++){let s=i/t*Math.PI*2+e()*.5,r=Math.cos(s),o=Math.sin(s),a=fe(r*.45,1.15+e()*.55,o*.45),l=h=>h.y/2*.8;kt(n,[fe(r*.05,0,o*.05),fe(r*.2,a.y*.55,o*.2),a],.04,.025,4,()=>[.38,.5,.2],l,null,Nt.smooth);let c=a.clone().add(fe(-r*.22,.05,-o*.22)),u=An(6,h=>fe(c.x+r*1.2*h,c.y+.12*h-.75*h*h,c.z+o*1.2*h));Wi(n,u,h=>.58*Math.sqrt(Math.sin(Math.PI*Math.min(1,.1+h*.9)))*(1-.25*h),h=>Vt([.1,.33,.13],[.22,.5,.2],h*.7+.2),h=>.5+h*.6,.18,Nt.plain)}return n.build()}function Ew(n){let e=new tn,t=ht(28),i=3.2,s=r=>Vt([.36,.3,.24],[.46,.39,.3],r);if(kt(e,An(n?6:2,r=>fe(-i+2*i*r,.4+.06*Math.sin(r*5),.15*Math.sin(r*3))),.48,.34,n?9:5,s,()=>0),n){for(let r=0;r<7;r++){let o=r/7*Math.PI*2+.3;kt(e,[fe(-i+.1,.4,0),fe(-i-.35,.4+Math.cos(o)*.95,Math.sin(o)*.95)],.13,.03,4,s,()=>0)}for(let[r,o,a]of[[-.8,.7,1.1],[.9,-.9,.8],[1.9,.4,.6]])kt(e,[fe(r,.7,0),fe(r+.2,.7+Math.cos(o)*a,Math.sin(o)*a)],.09,.04,4,s,()=>0);for(let r=0;r<4;r++){let o=-2.4+r*1.5+t()*.4;wr(e,t,fe(o,.82,.1*Math.sin(o)),.36,1,[.3,.46,.17],{sy:.35,sx:1.6,sway:()=>0})}for(let r=0;r<5;r++){let o=-2.2+r*1.05,a=r%2?1:-1;wr(e,t,fe(o,.45+t()*.2,a*.47),.13,0,r%3?[.9,.72,.45]:[.85,.5,.25],{sy:.3,sway:()=>0})}}return e.build()}function Tw(){let n=new tn,e=ht(29);for(let t=0;t<7;t++){let i=e()*Math.PI*2,s=Math.sqrt(e())*.45,r=.1+e()*.3,o=.05+r*.3,a=fe(Math.cos(i)*s,0,Math.sin(i)*s),l=fe(e()-.5,4,e()-.5).normalize(),c=a.clone().addScaledVector(l,r);kt(n,[a,c],.02+o*.25,.015+o*.2,4,()=>[.82,.84,.74],()=>0,null,Nt.smooth);let u=t%4===3?[.6,.95,.55]:[.5,.88,.92];Af(n,[[0,-.01],[o*.95,0],[o,o*.15],[o*.8,o*.5],[o*.4,o*.72],[0,o*.78]],6,Rf(c,l),h=>Vt(u,Gi(u,.55),us((h.y-c.y)/(o*.8))),()=>0,[Nt.glow,0],0)}return n.build()}function Aw(){let n=new tn,e=ht(30),t=[];for(let i=0;i<7;i++){let s=i/7*Math.PI*2+e()*.4,r=Qo(fe(0,.12,0),s,.85,.55,.65,4);Wi(n,r,o=>.11*Math.sin(Math.PI*Math.min(1,.1+o*.95)),o=>Vt([.2,.45,.15],[.45,.62,.2],o),o=>.4+o*.4,.2,Nt.plain),t.push(r[r.length-1])}return t.slice(0,6).forEach((i,s)=>{let r=fe(i.x,0,i.z).normalize(),o=fe(i.x+r.x*.15,.08+s%3*.12,i.z+r.z*.15);kt(n,[i,i.clone().lerp(o,.5).add(fe(0,-.15,0)),o],.012,.01,3,()=>[.4,.5,.18],()=>.4,null,Nt.smooth);let a=.85+e()*.5,l=fe(r.x*.25,1,r.z*.25),c=Rf(o,l,a),u=.3*a;Af(n,[[0,0],[.07,.02],[.1,.09],[.096,.16],[.065,.235],[.074,.28],[.088,.3]],7,c,d=>{let f=us((d.y-o.y)/u),p=Vt([.55,.62,.22],[.72,.18,.18],tw(.25,.85,f));return f>.92?[.5,.06,.1]:Vt(p,[.55,.1,.14],yw(d,47)*.7)},()=>.4);let h=new Gs(.085,6).rotateX(-Math.PI/2+.9).translate(0,.33,-.07);h.applyMatrix4(c),n.geo(h,()=>[.62,.22,.16],()=>.45,1,null,cs)}),n.build()}function Rw(){let n=new tn,e=ht(31),t=7;for(let i=0;i<t;i++){let s=i/t*Math.PI*2+e()*.3,r=Math.cos(s),o=Math.sin(s),a=.35+e()*.35,l=fe(r*.32,.1,o*.32);n.hinge(null),Wi(n,[fe(r*.03,.02,o*.03),fe(r*.17,.08,o*.17),l],p=>.035+.05*p,()=>[.35,.55,.18],()=>.2,.1,Nt.plain);let c=fe(r*Math.cos(a),Math.sin(a),o*Math.cos(a)),u=.42+e()*.1,h=new V().crossVectors(c,Ks).normalize(),d=new V().crossVectors(h,c).normalize(),f=.6;for(let p of[1,-1]){let v=h.clone().multiplyScalar(p*Math.cos(f)).addScaledVector(d,Math.sin(f)).normalize(),m=new V().crossVectors(c,v).multiplyScalar(p).normalize();n.hinge(l,c,-p*(Math.PI/2-f)*.96);let g=6,x=b=>l.clone().addScaledVector(c,u*b),M=b=>x(b).addScaledVector(v,.2*Math.sin(Math.PI*b)),y=[.86,.2,.18],S=[.62,.7,.24];for(let b=0;b<g;b++){let _=b/g,A=(b+1)/g;n.tri(x(_),M(_),x(A),m,m,m,y,S,y,.3,.35,.3,1,cs),n.tri(M(_),M(A),x(A),m,m,m,S,S,y,.35,.35,.3,1,cs)}for(let b=1;b<8;b++){let _=b/8,A=M(_),L=A.clone().addScaledVector(v,.09).addScaledVector(d,.02);n.tri(A.clone().addScaledVector(c,-.015),A.clone().addScaledVector(c,.015),L,m,m,m,S,S,[.85,.8,.35],.35,.35,.4,1,cs)}}}n.hinge(null),kt(n,[fe(0,0,0),fe(.05,.4,0),fe(.02,.8,.04)],.012,.008,3,()=>[.4,.55,.2],i=>i.y,null,Nt.smooth);for(let i=0;i<3;i++)wr(n,e,fe(.02+(i-1)*.04,.82+i*.03,.04),.03,0,[.95,.95,.9],{sway:()=>.8});return n.build()}function Cw(){let n=new tn,e=ht(32);for(let t=0;t<9;t++){let i=e()*Math.PI*2,s=Math.sqrt(e())*.28,r=.6+e()*.5,o=fe(Math.cos(i)*s,0,Math.sin(i)*s),a=fe(Math.cos(i)*.12,1,Math.sin(i)*.12),l=Rf(o,a,r);Af(n,[[.012,0],[.025,.2],[.045,.5],[.07,.78],[.1,.92],[.106,.95]],6,l,u=>{let h=us(u.y/(r*.95));return h>.9?[.6,.1,.12]:Vt([.45,.6,.22],[.9,.78,.28],h*h)},u=>u.y*.5);let c=new Gs(.12,6).rotateX(-Math.PI/2+1.1).translate(0,1,-.08);c.applyMatrix4(l),n.geo(c,()=>[.82,.32,.16],u=>u.y*.5,1,null,cs)}for(let t=0;t<4;t++){let i=t*1.6+.3;Wi(n,Qo(fe(0,.02,0),i,.45,.12,.15,2),s=>.06*Math.sin(Math.PI*Math.min(1,.1+s)),()=>[.4,.56,.2],()=>.2,.1,Nt.plain)}return n.build()}var Iw={cocotier:sw,hibiscus:rw,acacia:ow,baobab:aw,herbes:lw,fromager:cw,bananier:uw,fougere:hw,heliconia:dw,pin:fw,feuillu:pw,arbremort:mw,rocher:vw,palmier:Mw,figuier:_w,bambou:bw,buisson:Sw,alocasia:ww,tronc:Ew,champignons:Tw,nepenthes:Aw,dionee:Rw,sarracenie:Cw},Pw=new Set(["hibiscus","herbes","heliconia","alocasia","champignons","nepenthes","dionee","sarracenie"]);function Og(){let n={};for(let[e,t]of Object.entries(Iw)){let i=Ng.has(e)?new tn:null;wf=!0;let s=t(!0,i);wf=!1,n[e]={hi:s,lo:Pw.has(e)?null:t(!1,null),cards:i?i.build():null}}return n}var Qu={cocotier:.35,hibiscus:.06,acacia:.12,baobab:.05,herbes:.16,fromager:.18,bananier:.2,fougere:.16,heliconia:.1,pin:.15,feuillu:.16,arbremort:0,rocher:0,palmier:.3,figuier:.15,bambou:.32,buisson:.07,alocasia:.1,tronc:0,champignons:0,nepenthes:.05,dionee:.04,sarracenie:.05};var Lw=768,Cf={fromager:7,figuier:6.2,feuillu:3.3,palmier:3.2,bambou:2.6,acacia:3.3,baobab:2.4,cocotier:3.8,pin:2.6,fougere:2.4,bananier:2.1,buisson:1.3};function Bg(n,e=384,t=Lw){let i=2*t/e,s=new Float32Array(e*e).fill(1);for(let l of n){let c=(Cf[l.type]||0)*l.s;if(!c)continue;let u=(l.x+t)/i-.5,h=(l.z+t)/i-.5,d=c/i+.5;for(let f=Math.max(0,Math.floor(h-d));f<=Math.min(e-1,Math.ceil(h+d));f++)for(let p=Math.max(0,Math.floor(u-d));p<=Math.min(e-1,Math.ceil(u+d));p++){let v=Math.hypot(p-u,f-h)/d;v<1&&(s[f*e+p]*=1-.62*(1-v*v))}}let r=new Float32Array(e*e);for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=0,h=0;for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){let p=c+f,v=l+d;if(p<0||v<0||p>=e||v>=e)continue;let m=f||d?f&&d?.5:1:2;u+=s[v*e+p]*m,h+=m}r[l*e+c]=1-u/h}let o=new Uint8Array(e*e*4);for(let l=0;l<e*e;l++)o[l*4]=Math.round(r[l]*255),o[l*4+3]=255;let a=new oi(o,e,e,qn);return a.magFilter=qt,a.minFilter=qt,a.needsUpdate=!0,{tex:a,at(l,c){let u=(l+t)/i-.5,h=(c+t)/i-.5,d=Math.floor(u),f=Math.floor(h),p=u-d,v=h-f,m=(g,x)=>g<0||x<0||g>=e||x>=e?0:r[x*e+g];return(m(d,f)*(1-p)+m(d+1,f)*p)*(1-v)+(m(d,f+1)*(1-p)+m(d+1,f+1)*p)*v}}}var Er=3.6,kg=Math.tan(38*Math.PI/180),Hg=.04,Dw=.09,zw=ki(4242),Nw=ki(777),Vg=(n,e)=>Math.abs(Go(zw,n/75,e/75,2)),Fw=(n,e)=>Nw(n/55,e/55)>.62;function Gg(n,e){let t=0;for(let[,s]of n)t+=s;let i=e*t;for(let[s,r]of n)if(i-=r,i<=0)return s;return n[n.length-1][0]}function Xg(n,e,t=hl){let i=ht(n),s=[],r=Wo(t),o=[...Object.values(Yn),...Bi.map(p=>({x:p.x,z:p.z,clear:p.r+4})),{x:r.x,z:r.z,clear:16}],a=[...Bi,{x:Ss.x,z:Ss.z}],l=(p,v)=>o.some(m=>(p-m.x)**2+(v-m.z)**2<=m.clear*m.clear),c=(p,v)=>Math.hypot(t(p+2,v)-t(p-2,v),t(p,v+2)-t(p,v-2))/4,u=(p,v)=>dl(p,v)>.78||a.some(m=>(p-m.x)**2+(v-m.z)**2<2025),h=Er*Er/56.25,d=(p,v,m,g,x,M)=>{let[y,S]=ci[p].scale;s.push({type:p,x:v,z:m,s:y+(S-y)*g,r:x*Math.PI*2,tint:M})};for(let p=-700;p<=700;p+=Er)for(let v=-700;v<=700;v+=Er){let m=v+(i()-.5)*Er*.9,g=p+(i()-.5)*Er*.9,x=i(),M=i(),y=i(),S=i(),b=i(),_=t(m,g);if(_<.3)continue;let A=xi(m,g,_),L=Dm[A],E=Math.min(.97,(Pm[A]||0)*h*(Lm[A]||1))*e;if(x>E&&!L)continue;let I=A==="jungle"||A==="foret",R=I?Vg(m,g):1;if(R<Hg)continue;let k=I&&Fw(m,g);if(k&&(E*=.35),l(m,g))continue;let O=c(m,g),H=O>kg,D=ws(m,g).m>.25||Math.hypot(m-Ve.x,g-Ve.z)<Ve.craterRadius-2;if(x<=E&&!D){let w=Ts(m,g).dc>-45&&_<8,T=u(m,g),C=[];for(let[F,P]of Object.entries(ci)){let N=P.biomes[A]||0;N&&(H&&F!=="rocher"||k&&of.has(F)&&F!=="rocher"||P.log&&O>.2||(P.coastal&&w&&(N*=12),P.wet&&T&&(N*=6),C.push([F,N])))}C.length&&d(Gg(C,M),m,g,y,S,b)}if(!L||H)continue;let U=L.p*e*(R<Dw?1.6:1)*(k?.6:1);for(let w=0;w<L.tries;w++){let T=m+(i()-.5)*Er,C=g+(i()-.5)*Er,F=i(),P=i(),N=i(),$=i(),q=i();if(F>U)continue;let Z=t(T,C);if(Z<.3||xi(T,C,Z)!==A||Vg(T,C)<Hg||c(T,C)>kg||l(T,C)||ws(T,C).m>.25)continue;let J=Object.entries(L.types).filter(([ie])=>!(k&&of.has(ie))).map(([ie,xe])=>[ie,ci[ie].wet&&u(T,C)?xe*4:xe]);J.length&&d(Gg(J,P),T,C,N,$,q)}}let f=Yn.baobabgeant;return s.push({type:"baobab",x:f.x,z:f.z,s:2.6,r:.7,tint:.5,giant:!0}),s}function ea(n,e){let t=ci[e.type],i=(t.log||t.collide||.2)*e.s*.8,s=n(e.x,e.z);for(let r=0;r<8;r++)s=Math.min(s,n(e.x+Math.cos(r*Math.PI/4)*i,e.z+Math.sin(r*Math.PI/4)*i));return s-(e.type==="rocher"?.35*e.s:.1)}var Uw=`
${zt}
attribute float aSway;
attribute float aLeaf;
attribute vec2 aUV;
uniform float uSwayAmp;
#ifdef SNAP
attribute vec3 aPivot;
attribute vec4 aAxis;
vec3 rotAxis(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
#endif
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying float vLeaf;
varying vec3 vLocal;
varying vec3 vLN;
varying vec2 vUV;
varying vec3 vOrigin;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec3 origin = (m * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 pos = position, nrm = normal;
#ifdef SNAP
  if (aAxis.w != 0.0) {
    // The trap shuts as the explorer comes near, and opens again once they have gone.
    float shut = smoothstep(3.2, 1.4, distance(origin.xz, uPlayer.xz));
    float a = aAxis.w * shut;
    pos = aPivot + rotAxis(position - aPivot, aAxis.xyz, a);
    nrm = rotAxis(normal, aAxis.xyz, a);
  }
#endif
  vec4 wp = m * vec4(pos, 1.0);
  float ph = origin.x * 0.13 + origin.z * 0.17;
  // Three motions on top of each other, all stronger in a gust: the tree leans and sways at its own
  // pace (more at the top), each branch rocks to its own rhythm, the leaves flutter fast.
  float g = windGust(origin.xz);
  float sw = aSway * uSwayAmp * g * 0.85;
  vec2 wd = normalize(uWind);
  float main = sin(uTime * 1.5 + ph);
  float branch = sin(uTime * 2.6 + ph * 1.7 + dot(pos, vec3(0.8, 0.5, 0.6))) * aLeaf;
  float flutter = sin(uTime * 7.0 + ph * 3.0 + pos.x * 2.3 + pos.z * 1.9) * aLeaf;
  wp.xz += wd * sw * (1.0 + 0.5 * main + 0.3 * branch + 0.12 * flutter) + vec2(-wd.y, wd.x) * sw * 0.25 * branch;
  wp.y += sw * flutter * 0.08;
  vN = normalize(mat3(m) * nrm);
  vColor = color;
  #ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
  #endif
  vWorld = wp.xyz;
  vLeaf = aLeaf;
  // Local position, offset per plant so neighbours of one species don't share the same pattern.
  vLocal = pos + vec3(origin.x, 0.0, origin.z) * 0.137;
  vUV = aUV;
  vLN = nrm;
  vOrigin = origin;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Ow=`
${zt}
uniform sampler2D uCarpet;
uniform sampler2D uBark;
uniform vec3 uLodFade;
#ifdef CARDS
uniform sampler2D uCards;
uniform vec2 uCardFade;
#endif
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying float vLeaf;
varying vec3 vLocal;
varying vec3 vLN;
varying vec2 vUV;
varying vec3 vOrigin;
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), u.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), u.x), u.y),
             mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), u.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), u.x), u.y), u.z);
}
float fb4(vec3 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise3(p); p = p * 2.03 + 1.7; a *= 0.5; }
  return s / 0.9375;
}
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
// Bark: light plates, dark furrows, pale lichen, and moss on the surfaces that face the sky.
vec3 barkPaint(vec3 albedo, vec4 b, vec3 n, float near, out float occl) {
  albedo *= mix(1.0, mix(0.45, 1.3, b.r), near);
  albedo = mix(albedo, vec3(0.56, 0.58, 0.47) * (0.75 + 0.4 * b.r), b.b * 0.3 * near);
  occl = mix(1.0, 0.72 + 0.28 * b.g, near);
  float moss = smoothstep(0.35, 0.8, n.y) * smoothstep(0.45, 0.7, vnoise3(vLocal * 3.1 + 2.0));
  return mix(albedo, vec3(0.3, 0.42, 0.16) * (0.8 + 0.4 * b.r), moss * 0.55 * near);
}
void main() {
  // What stands between the camera and the explorer dissolves in a fine dither, so they are never
  // lost in the jungle; so does a leaf brushing the lens.
  // (Not in the sun's shadow pass: hidden leaves still cast their shadow.)
  vec3 rel = vWorld - cameraPosition;
  float lodA = 1.0;
#ifndef DEPTH
  // Near and far models of a tree cross-fade over a band (uLodFade: start, end, +1 near model
  // going / \u22121 far model coming), in two halves so nothing behind ever shows through: first the far
  // model appears around the near one, then the near one fades away inside it. Their opacity goes
  // to the anti-aliasing samples (alpha to coverage): a soft blend inside each pixel.
  if (uLodFade.z != 0.0) {
    float ld = distance(vOrigin.xz, cameraPosition.xz), lm = 0.5 * (uLodFade.x + uLodFade.y);
    lodA = uLodFade.z > 0.0 ? 1.0 - smoothstep(lm, uLodFade.y, ld) : smoothstep(uLodFade.x, lm, ld);
    if (lodA < 0.02) discard;
  }
  vec3 toP = uPlayer + vec3(0.0, 0.9, 0.0) - cameraPosition;
  float L = max(length(toP), 1e-3);
  float along = dot(rel, toP) / L;
  float perp = length(rel - toP * (along / L));
  float hide = step(0.3, along) * (1.0 - smoothstep(L - 1.3, L - 0.5, along)) * (1.0 - smoothstep(0.6, 1.5, perp)) * step(L, 30.0);
  hide = max(hide, 1.0 - smoothstep(0.6, 1.5, length(rel)));
  if (hide * 0.88 > bayer4(gl_FragCoord.xy) + 0.001) discard;
#endif
  vec3 n = normalize(vN);
  float kindU = vUV.x;
  float dist = length(rel);
  vec3 albedo = vColor;
  float shift = 0.0, occl = 1.0, glow = 0.0, gloss = 0.0;
#ifdef CARDS
  // A painted leaf spray from the atlas (2\xD72 cells). Its coverage is kept up in the smaller
  // mipmaps, then the leaves thin out toward the distance where the tree swaps to its far model.
  float cell = floor((kindU - 8.0) * 0.5 + 0.001);
  float cu = clamp(kindU - 8.0 - cell * 2.0, 0.0, 1.0);
  vec2 cuv = (vec2(mod(cell, 2.0), floor(cell * 0.5)) + vec2(cu, clamp(vUV.y, 0.0, 1.0)) * 0.996 + 0.002) * 0.5;
  vec4 tc = texture2D(uCards, cuv);
  vec2 tp = cuv * 1024.0;
  float mip = max(0.0, 0.5 * log2(max(dot(dFdx(tp), dFdx(tp)), dot(dFdy(tp), dFdy(tp)))));
#ifdef DEPTH
  float cut = 0.5;  // seen from the sun, far away: no thinning with distance
#else
  float cut = mix(0.5, 0.64, smoothstep(uCardFade.x, uCardFade.y, dist));
#endif
  // A card seen edge-on would show as a stray line: let it fade out as it turns away.
  vec3 faceN = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  cut += (1.0 - smoothstep(0.1, 0.35, abs(dot(faceN, normalize(cameraPosition - vWorld))))) * 0.55;
  if (tc.a * (1.0 + mip * 0.3) < cut) discard;
  albedo *= mix(0.5, 1.3, tc.r) * mix(vec3(0.95, 1.0, 1.05), vec3(1.1, 1.05, 0.84), tc.b);
  albedo = mix(vec3(0.36, 0.27, 0.19) * (0.6 + tc.r), albedo, smoothstep(0.2, 0.8, tc.g));
  occl = 0.85 + 0.15 * tc.r;
  shift = (tc.r - 0.6) * 0.3;
#else
  // Canopy leaves light the same from both sides; blades, bark and stone show their shaded back.
  bool canopy = vLeaf > 0.5 && kindU > -1.5 && kindU < -0.5;
  if (!gl_FrontFacing && !canopy) n = -n;
  float near = 1.0 - smoothstep(45.0, 150.0, dist);
  if (kindU >= 0.0) {
    float kind = floor(kindU * 0.5 + 0.001) * 2.0, s = kindU - kind, aw = abs(vUV.y);
#ifdef BLADES
    if (kind < 1.0) {
      // Palm: a bare stalk at the base, then leaflets slanting toward the tip, thinner at their ends.
      float x = s * 26.0 - aw * 1.1, f = fract(x), fw = fwidth(x);
      float w = 0.36 * (1.0 - 0.7 * aw);
      if (fw < 0.45 && aw > 0.07 && (abs(f - 0.5) > w || s < 0.07)) discard;
      albedo *= 0.92 + 0.16 * smoothstep(w, 0.0, abs(f - 0.5)) * near;
    } else if (kind < 3.0) {
      // Banana: fine parallel veins, and a few tears from the edge along the veins.
      float x = s * 9.0, cell = floor(x), f = fract(x);
      if (aw > 0.4 && s > 0.15 && hash12(vec2(cell, 7.0)) > 0.5 && abs(f - 0.5) < 0.09 * (aw - 0.3) && fwidth(x) < 0.12) discard;
      albedo *= 1.0 + 0.07 * near * (smoothstep(0.08, 0.0, abs(fract(s * 70.0 - aw * 0.6) - 0.5)) - 0.4);
    } else if (kind < 5.0) {
      // Fern: many small pinnae, shorter toward the tip.
      float x = s * 34.0 - aw * 0.6, f = fract(x);
      float w = 0.4 * (1.0 - 0.55 * aw) * (1.0 - 0.4 * s);
      if (fwidth(x) < 0.45 && aw > 0.06 && abs(f - 0.5) > w) discard;
      albedo *= 0.94 + 0.12 * smoothstep(w, 0.0, abs(f - 0.5)) * near;
    }
#endif
    // Every blade: a lighter midrib and a little darker toward the base.
    albedo = mix(albedo, albedo * vec3(1.18, 1.16, 0.95), smoothstep(0.06, 0.0, aw) * 0.7);
    albedo *= 0.88 + 0.12 * smoothstep(0.0, 0.3, s);
    occl = 0.9 + 0.1 * s;
  } else if (kindU < -5.5) {
    // Glowing caps: a soft light of their own, bright at night.
    glow = 1.0;
  } else if (kindU < -3.5) {
    // Bark wrapped around a trunk or branch: twice around, along its length.
    vec4 b = texture2D(uBark, vec2((-4.0 - kindU) * 2.0, vUV.y));
    albedo = barkPaint(albedo, b, n, 1.0 - smoothstep(30.0, 130.0, dist), occl);
  } else if (kindU < -2.5) {
    // Smooth: palm trunks, stems, fruit, petals. Soft streaks only.
    float st = vnoise3(vLocal * vec3(9.0, 0.9, 9.0)) * 0.7 + vnoise3(vLocal * 4.0) * 0.3;
    albedo *= mix(1.0, mix(0.84, 1.08, st), near);
  } else if (kindU < -1.5) {
    // Stone: mottled grey; up close a fine relief that catches the light, thin cracks, moss on top
    // and a faint sheen on the bare rock.
    float m = vnoise3(vLocal * 2.4) * 0.6 + vnoise3(vLocal * 7.0) * 0.4;
    albedo *= mix(1.0, mix(0.82, 1.12, m), near);
    float rn = 1.0 - smoothstep(20.0, 40.0, dist);  // the fine relief only within 40 m
    if (rn > 0.0) {
      vec3 p = vWorld * 1.7;
      float b = fb4(p);
      vec2 e = vec2(0.035, 0.0);
      vec3 g = vec3(fb4(p + e.xyy) - b, fb4(p + e.yxy) - b, fb4(p + e.yyx) - b) / e.x;
      vec3 n0 = n;
      n = normalize(n0 - 0.32 * rn * (g - n0 * dot(g, n0)));
      // Thin cracks, only in some places on the stone.
      float crack = (1.0 - smoothstep(0.0, 0.022, abs(fb4(p * 1.6 + 5.0) - 0.5))) * smoothstep(0.5, 0.68, fb4(p * 0.8 + 2.0));
      albedo *= 1.0 - 0.45 * crack * rn;
      occl = 1.0 - 0.3 * crack * rn;
      float moss = smoothstep(0.62, 0.9, n0.y + (vnoise3(p * 0.6 + 9.0) - 0.5) * 0.9) * rn;
      albedo = mix(albedo, vec3(0.3, 0.42, 0.16) * (0.8 + 0.4 * b), moss * 0.7);
      gloss = 0.12 * (1.0 - moss) * rn;
    }
  } else if (canopy) {
    // Canopy clumps: a carpet of painted leaves wrapped over them (projected from three sides);
    // further away, broad soft clusters that catch the light in patches.
    vec3 w = pow(abs(normalize(vLN)), vec3(4.0));
    w /= w.x + w.y + w.z;
    vec3 p = vLocal * 0.85;
    vec4 tx = texture2D(uCarpet, p.yz) * w.x + texture2D(uCarpet, p.xz) * w.y + texture2D(uCarpet, p.xy) * w.z;
    float fc = 1.0 - smoothstep(50.0, 170.0, dist);
    // Toward its outline (where the ball turns away), the gaps between the painted leaves open up:
    // the edge is ragged with leaf shapes, never a smooth curve.
    vec3 Vc = normalize(cameraPosition - vWorld);
    float rim2 = 1.0 - min(abs(dot(normalize(cross(dFdx(vWorld), dFdy(vWorld))), Vc)), abs(dot(n, Vc)));
    if (tx.g < smoothstep(0.35, 0.85, rim2) * 0.95) discard;
    float c = smoothstep(0.25, 0.75, vnoise3(vLocal * 1.1) * 0.7 + vnoise3(vLocal * 3.0 + 7.3) * 0.3);
    albedo *= mix(0.88, 1.1, c);
    albedo *= mix(vec3(1.0), mix(0.68, 1.18, tx.r) * mix(vec3(0.96, 1.0, 1.04), vec3(1.08, 1.04, 0.86), tx.b), fc);
    shift = (tx.g - 0.6) * 0.35 * fc + (c - 0.5) * 0.4;
    occl = mix(1.0, 0.8 + 0.2 * tx.g, fc) * (0.9 + 0.1 * c);
  } else {
    // Other wood (buttress roots, pine boughs' wood): bark projected from the sides.
    vec3 a = abs(normalize(vLN));
    vec2 q = vec2(0.0, vLocal.y * 0.3);
    vec4 b = mix(texture2D(uBark, (q + vec2(vLocal.x, 0.0)) * 0.6), texture2D(uBark, (q + vec2(vLocal.z, 0.0)) * 0.6), a.x / (a.x + a.z + 1e-3));
    albedo = barkPaint(albedo, b, n, 1.0 - smoothstep(30.0, 130.0, dist), occl);
  }
#endif
#ifdef DEPTH
  gl_FragColor = vec4(1.0);
  return;
#endif
  vec3 V = normalize(cameraPosition - vWorld);
  // Under the canopy the light is dim and flecked; the crowns up in the sun are not.
  float cover = canopyAt(vOrigin.xz) * (1.0 - smoothstep(7.0, 17.0, vWorld.y - vOrigin.y));
  float sun = leafSun(vWorld, cover);
  // Each tree its own green: some yellower, some bluer.
  albedo *= mix(vec3(1.0), mix(vec3(0.9, 1.0, 0.9), vec3(1.1, 1.04, 0.8), hash13(floor(vOrigin) + 0.5)), vLeaf);
  float sh = sunShadowAt(vWorld, n);
  vec3 col = natLightSh(albedo, n, vWorld, occl, shift, sun, leafSky(cover), sh) + albedo * fireGlow(vWorld, n);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  if (uLeafFx > 0.5 && vLeaf > 0.0) {
    // Leaves against the sun light up, brightest at the thin edges of a crown (a little even in the
    // shade of others); their wax sparkles.
    float lit = mix(sun, 1.0, shadowNear(vWorld)) * mix(0.25, 1.0, sh);
    col += (leafTransmit(albedo, V, lit) * (0.7 + 1.3 * rim) + natSpecSh(n, vWorld, 0.22, sh) * sun) * vLeaf;
  }
  if (gloss > 0.0) col += natSpecSh(n, vWorld, gloss, sh);
  col += uSunColor * rim * 0.12 * vLeaf;
  col = mix(col, albedo * (0.45 + 1.4 * uNight), glow * (0.3 + 0.65 * uNight));
  gl_FragColor = vec4(applyFog(col, dist * (1.0 - 0.6 * glow * uNight)), lodA);
}`,eh=null;function Bw(){if(eh)return eh;let n=({size:e,data:t},i)=>{let s=new oi(t,e,e,qn);return s.wrapS=s.wrapT=i?So:fi,s.magFilter=qt,s.minFilter=is,s.generateMipmaps=!0,s.needsUpdate=!0,s};return eh={cards:n(Rg(),!1),carpet:n(Cg(),!0),bark:n(Ig(),!0)},eh}function th(n,e,t,i=!1,s={}){let r={...Be,uSwayAmp:{value:n},uCarpet:{value:t.carpet},uBark:{value:t.bark},uLodFade:{value:new V(0,1,0)}};e==="cards"&&Object.assign(r,{uCards:{value:t.cards},uCardFade:{value:new be(60,100)}});let o=e==="blades"?{BLADES:""}:e==="cards"?{CARDS:""}:{};i&&(o.SNAP=""),s.depth&&(o.DEPTH="");let a=new lt({uniforms:r,defines:o,vertexShader:Uw,fragmentShader:Ow,vertexColors:!0,side:fn,alphaToCoverage:!s.depth});return s.depth||(a.userData.depth=th(n,e,t,i,{depth:!0})),a}var jr=48,If=34,nh=17,kw=(n,e)=>(Math.floor(e/jr)+nh)*If+Math.floor(n/jr)+nh,Wg=6;function Hw(n){return[n*.8,n]}function Vw(n,e,t,i,s,r,o=new Ei){let a=[],l=jr*.7072;for(let c=0;c<n.length;c++){let u=n[c],h=Math.hypot(u.x-e,u.z-i);h-l>r||s&&h>jr*1.2&&(o.center.set(u.x,u.y,u.z),o.radius=Math.hypot(l+7,u.h*.5+12)+h*.32,!s.intersectsSphere(o))||a.push({i:c,d:h})}return a.sort((c,u)=>c.d-u.d)}function qg(n,e,t){let i=new Dt,s=Og(),r=Bw(),o=Object.keys(s),a={},l=new ke,c=new Rt,u=new V(0,1,0),h=new V,d=new V,f=new Map,p=[],v=n.map(w=>kw(w.x,w.z));for(let w of v)f.has(w)||f.set(w,-1);[...f.keys()].sort((w,T)=>w-T).forEach((w,T)=>{f.set(w,T);let C=(w%If-nh+.5)*jr,F=(Math.floor(w/If)-nh+.5)*jr;p.push({x:C,z:F,y:0,h:0,lo:1/0,hi:-1/0,start:new Int32Array(o.length),end:new Int32Array(o.length)})});for(let w of o)a[w]={list:[],chunk:[]};let m=new Map;n.forEach((w,T)=>{let C=a[w.type];C.list.push(w),C.chunk.push(f.get(v[T]))});let g=(w,T)=>$t(e,w,T);o.forEach((w,T)=>{let C=a[w],F=C.list.map((q,Z)=>Z).sort((q,Z)=>C.chunk[q]-C.chunk[Z]||q-Z);C.list=F.map(q=>C.list[q]),C.chunk=F.map(q=>C.chunk[q]);let P=C.list.length;C.hidden=new Uint8Array(P),C.list.forEach((q,Z)=>m.set(q,[w,Z])),C.mat=new Float32Array(P*16),C.col=new Float32Array(P*3),C.xz=new Float32Array(P*2),C.rank=new Float32Array(P),C.list.forEach((q,Z)=>{let J=ea(g,q);d.set(q.x,J,q.z),c.setFromAxisAngle(u,q.r),h.setScalar(q.s),l.compose(d,c,h).toArray(C.mat,Z*16);let ie=.88+q.tint*.24,xe=[ie*(1.02-q.tint*.05),ie,ie*(.96+q.tint*.06)];w==="rocher"&&g(q.x,q.z)>100&&(xe=[.52,.48,.48]),C.col.set(xe,Z*3),C.xz[Z*2]=q.x,C.xz[Z*2+1]=q.z,C.rank[Z]=(Math.sin(q.x*12.9898+q.z*78.233)*43758.5453%1+1)%1;let ze=p[C.chunk[Z]];(Z===0||C.chunk[Z]!==C.chunk[Z-1])&&(ze.start[T]=Z),ze.end[T]=Z+1,ze.lo=Math.min(ze.lo,J),ze.hi=Math.max(ze.hi,J)});let N=th(Qu[w],Ef.has(w)?"blades":"plain",r,Tf.has(w)),$=(q,Z=N)=>{if(!q||!P)return null;let J=new ai(q,Z,P);return J.instanceMatrix.setUsage(rs),J.instanceColor=new Yt(new Float32Array(P*3),3),J.instanceColor.setUsage(rs),J.frustumCulled=!1,J.count=0,i.add(J),J};C.hi=$(s[w].hi),C.lo=$(s[w].lo,th(Qu[w],Ef.has(w)?"blades":"plain",r,Tf.has(w))),C.triHi=s[w].hi.attributes.position.count/3,C.triLo=s[w].lo?s[w].lo.attributes.position.count/3:0,C.triCards=s[w].cards?s[w].cards.attributes.position.count/3:0,s[w].cards&&C.hi&&(C.cards=$(s[w].cards,th(Qu[w],"cards",r)),C.cards.instanceMatrix=C.hi.instanceMatrix,C.cards.instanceColor=C.hi.instanceColor,C.cards.renderOrder=1)});for(let w of p)w.lo===1/0&&(w.lo=w.hi=0),w.y=(w.lo+w.hi)/2+8,w.h=w.hi-w.lo+16;let x=0;for(let w of o)x=Math.max(x,ci[w].cull);let M=t.lodMul||1,y=t.lodFade!==!1,S=0,b=0,_={},A={x:1e9,y:0,z:1e9,dir:new V},L=new Vs,E=new ke,I=new V,R={instances:0,tris:0,chunks:0,refreshes:0};function k(){for(let[w,T]of Object.entries(a)){if(!T.hi)continue;let[C,F]=Hw(ci[w].hi*M),P=y?1:0;T.hi.material.uniforms.uLodFade.value.set(C,F,P),T.lo&&T.lo.material.uniforms.uLodFade.value.set(C,F,-P),T.cards&&(T.cards.material.uniforms.uCardFade.value.set(C*.75,F),T.cards.material.uniforms.uLodFade.value.set(C,F,P))}}k();let O=(w,T)=>{for(let C of[w.instanceMatrix,w.instanceColor])C.clearUpdateRanges(),C.addUpdateRange(0,Math.max(1,T)*C.itemSize),C.needsUpdate=!0},H={on:!1,nLx:0,nLz:0,nRx:0,nRz:0};function D(w,T){let C=Math.hypot(T.x,T.z);if(H.on=!!w&&Math.abs(T.y)<.5&&C>.001,!H.on)return;let P=2*Math.atan(Math.tan(w.fov*Math.PI/360)*w.aspect)/2+22*Math.PI/180;if(P>=Math.PI/2){H.on=!1;return}let N=Math.atan2(T.z,T.x);H.nRx=-Math.sin(N-P),H.nRz=Math.cos(N-P),H.nLx=Math.sin(N+P),H.nLz=-Math.cos(N+P)}function U(w,T,C,F){let P=Vw(p,w,T,C,F?L:null,x*Math.max(1,M));R.instances=0,R.tris=0,R.chunks=P.length,R.refreshes++,R.byType={},o.forEach((N,$)=>{let q=a[N];if(!q.hi)return;let Z=ci[N],J=Z.hi*M,ie=Z.cull*(N==="herbes"||!q.lo?M:Math.max(1,M)),xe=y?J+Wg:J,ze=y?Math.max(0,J*.8-Wg):J,Ce=xe*xe,Ge=q.lo?ze*ze:1/0,et=ie*ie,ct=(Z.thin||1e9)*M,St=ct*ct,ot=0,Ke=0,yt=H.on,Ut=(Cf[N]||1.5)*1.4+2.5,wt=q.hi.instanceMatrix.array,X=q.hi.instanceColor.array,se=q.lo?q.lo.instanceMatrix.array:null,ce=q.lo?q.lo.instanceColor.array:null;for(let W of P){let Ae=p[W.i];if(!(W.d-jr*.71>ie))for(let ve=Ae.start[$],Ue=Ae.end[$];ve<Ue;ve++){if(q.hidden[ve])continue;let ge=q.xz[ve*2]-w,je=q.xz[ve*2+1]-C,Ie=ge*ge+je*je;if(!(Ie>et)&&!(yt&&Ie>b&&(ge*H.nLx+je*H.nLz<-Ut||ge*H.nRx+je*H.nRz<-Ut))&&(Ie<Ce&&(wt.set(q.mat.subarray(ve*16,ve*16+16),ot*16),X.set(q.col.subarray(ve*3,ve*3+3),ot*3),ot++),se&&Ie>Ge)){let We=1;if(Ie>St){let z=St/Ie;if(q.rank[ve]>z)continue;We=Math.min(1.35,1/Math.sqrt(z))}let G=Ke*16;if(se.set(q.mat.subarray(ve*16,ve*16+16),G),We!==1)for(let z of[0,1,2,4,5,6,8,9,10])se[G+z]*=We;ce.set(q.col.subarray(ve*3,ve*3+3),Ke*3),Ke++}}}q.hi.count=ot,O(q.hi,ot),q.cards&&(q.cards.count=ot),q.lo&&(q.lo.count=Ke,O(q.lo,Ke)),R.instances+=ot+Ke,R.tris+=ot*(q.triHi+q.triCards)+Ke*q.triLo,R.byType[N]=[ot,Ke,Math.round((ot*(q.triHi+q.triCards)+Ke*q.triLo)/1e3)]})}return{group:i,stats:R,setQuality(w){M=w.lodMul||1,y=w.lodFade!==!1,A.x=1e9,k()},casters(){return Object.values(a).flatMap(w=>[w.hi,w.cards]).filter(Boolean)},setShadowKeep(w){w*w!==b&&(b=w*w,A.x=1e9)},setHidden(w,T){let C=m.get(w);C&&(a[C[0]].hidden[C[1]]=T?1:0,A.x=1e9)},crown(w){if(_[w])return _[w];let T=s[w].hi.attributes.position,C=0;for(let $=0;$<T.count;$++)C=Math.max(C,T.getY($));let F=0,P=0,N=0;for(let $=0;$<T.count;$++)T.getY($)>C*.8&&(F+=T.getX($),P+=T.getZ($),N++);return _[w]={x:N?F/N:0,z:N?P/N:0,top:C}},single(w){let T=a[w.type],C=new Dt,F=m.get(w),P=(q,Z)=>{let J=new ai(q,Z,1);return J.instanceColor=new Yt(new Float32Array(T.col.subarray(F[1]*3,F[1]*3+3)),3),J.frustumCulled=!1,C.add(J),J},N=[P(s[w.type].hi,T.hi.material)];if(T.cards){let q=P(s[w.type].cards,T.cards.material);q.renderOrder=1,N.push(q)}let $=new ke().fromArray(T.mat,F[1]*16);return{group:C,base:$,set(q){for(let Z of N)Z.setMatrixAt(0,q),Z.instanceMatrix.needsUpdate=!0}}},update(w,T){let C=!!T.isCamera,F=C?T.position:T;S+=w,C?T.getWorldDirection(I):I.set(0,0,0);let P=Math.hypot(F.x-A.x,F.y-A.y,F.z-A.z),N=I.distanceTo(A.dir);(P>6||N>.2||S>.12&&(P>1.5||N>.08)||S>1&&(P>.2||N>.02))&&(C&&(T.updateMatrixWorld(),E.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),L.setFromProjectionMatrix(E)),D(C?T:null,I),U(F.x,F.y,F.z,C),A.x=F.x,A.y=F.y,A.z=F.z,A.dir.copy(I),S=0)}}}var Gw=`
${zt}
uniform sampler2D uHeight;
uniform sampler2D uMask;
uniform float uHSize;
uniform vec2 uCenter;
uniform float uR;
attribute float aTip;
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vN;
varying float vCover;
void main() {
  vec2 off = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
  vec2 wpos = uCenter + mod(off - uCenter + uR, 2.0 * uR) - uR;
  vec2 uv = wpos / uHSize + 0.5;
  float h = texture2D(uHeight, uv).r;
  vec4 mk = texture2D(uMask, uv);
  float hv = fract(sin(dot(off, vec2(12.9898, 78.233))) * 43758.5453);
  float dist = length(wpos - cameraPosition.xz);
  float fade = 1.0 - smoothstep(uR * 0.55, uR * 0.95, dist);
  vCover = canopyAt(wpos);
  // Under a closed canopy only a few tufts grow.
  float s = step(hv, mk.r * (1.0 - 0.6 * vCover)) * fade * step(0.35, h);
  float tall = mix(0.75, 1.05, mk.g) * (0.75 + 0.5 * fract(hv * 13.7));
  vec3 lp = mat3(instanceMatrix) * position;
  lp.xz *= s;
  lp.y *= s * tall;
  vec2 wd = normalize(uWind);
  float wave = sin(dot(wpos, wd) * 0.16 - uTime * 2.1) * 0.5 + 0.5;
  // The same gusts as the trees: a wave of bending runs through the grass.
  float gust = windGust(wpos) * 1.3;
  vec2 bend = wd * (0.06 + 0.36 * wave * (0.3 + gust)) * aTip * aTip * tall * s;
  vec3 wp = vec3(wpos.x + lp.x + bend.x, h + lp.y - 0.05 - (1.0 - s) * 0.1, wpos.y + lp.z + bend.y);
  vec3 green = vec3(0.26, 0.52, 0.18), gold = vec3(0.90, 0.75, 0.38);
  vec3 base = mix(green, gold, mk.g) * (0.82 + 0.32 * fract(hv * 7.31));
  vColor = mix(base * 0.5, base * 1.15, aTip) * (0.9 + 0.2 * wave * aTip);
  vWorld = wp;
  vN = normalize(vec3(bend.x * 2.0, 1.0, bend.y * 2.0));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,Ww=`
${zt}
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vN;
varying float vCover;
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float sun = leafSun(vWorld, vCover);
  vec3 n = normalize(vN);
  float sh = sunShadowAt(vWorld, n);
  vec3 col = natLightSh(vColor, n, vWorld, 1.0, 0.0, sun, leafSky(vCover), sh) + vColor * fireGlow(vWorld, n);
  // Blades against the sun light up too.
  if (uLeafFx > 0.5) col += leafTransmit(vColor, V, mix(sun, 1.0, shadowNear(vWorld)) * mix(0.25, 1.0, sh)) * 0.8;
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;function Yg(n,e=257){let t=new Uint8Array(e*e*4),i=n.size/(e-1),s=n.size/2,r={savane:1,jungle:.95,foret:.75,falaises:.75,volcan:.04,plage:0,lagon:0,ocean:0};for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=-s+l*i,u=-s+a*i;if(Math.abs(c)>760||Math.abs(u)>760)continue;let h=$t(n,c,u);if(h<.3)continue;let d=xi(c,u,h);if(Bi.some(x=>Math.hypot(c-x.x,u-x.z)<x.r+1.5)||Vo.some(x=>Math.hypot(c-x.x,u-x.z)<10))continue;let f=Math.hypot($t(n,c+3,u)-$t(n,c-3,u),$t(n,c,u+3)-$t(n,c,u-3))/6,p=1-Math.min(1,Math.max(0,(ws(c,u).m-.15)/.3)),v=(r[d]||0)*p*Math.max(0,1-Math.max(0,f-.5)*2)*Math.min(1,(h-.3)/1.6),m=d==="savane"?1:d==="falaises"?.3:d==="plage"?.6:0,g=(a*e+l)*4;t[g]=Math.round(v*255),t[g+1]=Math.round(m*255),t[g+3]=255}let o=new oi(t,e,e,qn);return o.magFilter=qt,o.minFilter=qt,o.needsUpdate=!0,o}function $g(n,e,t,i,s){let r=n.image.width,o=n.image.data,a=e/(r-1),l=e/2,c=Math.max(0,Math.floor((t-s+l)/a)-1),u=Math.min(r-1,Math.ceil((t+s+l)/a)+1),h=Math.max(0,Math.floor((i-s+l)/a)-1),d=Math.min(r-1,Math.ceil((i+s+l)/a)+1),f=!1;for(let p=h;p<=d;p++)for(let v=c;v<=u;v++){let m=Math.hypot(-l+v*a-t,-l+p*a-i);if(m>s+a*.5)continue;let g=(p*r+v)*4,x=Math.min(1,Math.max(0,(m-s)/(a*.5)+.5)),M=Math.round(o[g]*x);M!==o[g]&&(o[g]=M,f=!0)}f&&(n.needsUpdate=!0)}function Xw(){let n=[],e=[],t=[],i=ht(5);for(let r=0;r<7;r++){let o=i()*Math.PI*2,a=i()*.35,l=Math.cos(o)*a,c=Math.sin(o)*a,u=i()*Math.PI,h=.035+i()*.02,d=.4+i()*.3,f=Math.cos(u)*h,p=Math.sin(u)*h,v=i()*.15;n.push(l-f,0,c-p,l+f,0,c+p,l+Math.cos(o)*v,d,c+Math.sin(o)*v);for(let m=0;m<3;m++)e.push(0,1,0);t.push(0,0,1)}let s=new Tt;return s.setAttribute("position",new Xe(n,3)),s.setAttribute("normal",new Xe(e,3)),s.setAttribute("aTip",new Xe(t,1)),s}function jg(n,e,t,i){let s={...Be,uHeight:{value:e},uMask:{value:t},uHSize:{value:n.size},uCenter:{value:new be},uR:{value:i.grassRadius}},r=new lt({uniforms:s,vertexShader:Gw,fragmentShader:Ww,side:fn}),o=Xw(),a=null,l=new Dt;function c(u){a&&(l.remove(a),a.dispose());let h=Math.round(u.grassCount/7),d=u.grassRadius;s.uR.value=d,a=new ai(o,r,h),a.frustumCulled=!1;let f=ht(77),p=new ke;for(let v=0;v<h;v++)p.makeRotationY(f()*Math.PI*2),p.setPosition((f()*2-1)*d,0,(f()*2-1)*d),a.setMatrixAt(v,p);l.add(a)}return c(i),{group:l,setQuality:c,update(u,h){let d=s.uR.value;s.uCenter.value.set(u.x-Math.sin(h)*d*.35,u.z-Math.cos(h)*d*.35)}}}var qw=4,Zg=.5,Yw=32;function Kg(n,e){let t=0,i=0,s=Zg,r={level:n,reset(){t=0,i=0,s=Zg},sample(o){if(o>.5){r.reset();return}if(s>0){s-=o;return}if(t+=o,i++,t<qw)return;let a=i/t;r.reset();let l=Qd.indexOf(r.level);a<Yw&&l>0&&(r.level=Qd[l-1],e(r.level))}};return r}var ta=8,Jg=(n,e)=>n*73856093^e*19349663;function Qg(n,e=null){let t=new Map,i=new Map,s=(c,u)=>{let h=Math.floor((c.x-c.r)/ta),d=Math.floor((c.x+c.r)/ta),f=Math.floor((c.z-c.r)/ta),p=Math.floor((c.z+c.r)/ta);for(let v=h;v<=d;v++)for(let m=f;m<=p;m++)u(Jg(v,m))},r=c=>s(c,u=>{let h=t.get(u),d=h?h.indexOf(c):-1;d>=0&&h.splice(d,1)}),o=c=>s(c,u=>{let h=t.get(u);h||t.set(u,h=[]),h.push(c)}),a=c=>{let u=ci[c.type],h=u&&u.collide,d=[];if(!h)return d;let f=u.top?{h:u.top*c.s,...e?{base:ea(e,c)}:{},...u.soft?{soft:!0}:{}}:{};if(u.log){let p=u.log*c.s,v=Math.max(2,Math.round(p/(h*c.s))+1),m=Math.cos(c.r),g=-Math.sin(c.r);for(let x=0;x<v;x++){let M=-p+2*p*x/(v-1);d.push({x:c.x+m*M,z:c.z+g*M,r:h*c.s,...f})}}else d.push({x:c.x,z:c.z,r:h*c.s,...f});return d};for(let c of n){let u=a(c);if(u.length){i.set(c,u);for(let h of u)o(h)}}let l=[];return{add:o,remove:r,setPlant(c,u){let h=i.get(c);if(h)for(let d of h)r(d),u&&o(d)},circlesOf:c=>i.get(c)||l,query(c,u){return t.get(Jg(Math.floor(c/ta),Math.floor(u/ta)))||l}}}var mn=700,Rn=64,ii=320,$w=70,Pf={ocean:[29,95,154],lagon:[74,214,200],plage:[241,226,176],savane:[216,185,96],jungle:[58,132,60],foret:[86,136,74],volcan:[92,80,76],falaises:[154,149,134]};function jw(n){let e=document.createElement("canvas");e.width=e.height=ii;let t=e.getContext("2d"),i=t.createImageData(ii,ii),s=document.createElement("canvas");s.width=s.height=ii;let r=s.getContext("2d"),o=r.createImageData(ii,ii),a=2*mn/ii;for(let l=0;l<ii;l++)for(let c=0;c<ii;c++){let u=-mn+(c+.5)*a,h=-mn+(l+.5)*a,d=$t(n,u,h),f=xi(u,h,d),p=Pf[f].slice();if(d<0){let x=Math.min(1,-d/30);p=(f==="lagon"?Pf.lagon:[64,178,206]).map((y,S)=>y+(Pf.ocean[S]-y)*x),d>-.7&&(p=p.map(y=>y+(255-y)*.55))}else{let x=$t(n,u+a,h)-$t(n,u-a,h),M=$t(n,u,h+a)-$t(n,u,h-a),y=Math.max(.62,Math.min(1.25,1+(x+M)*-.05));p=p.map(S=>S*y),Math.hypot(u-Ve.x,h-Ve.z)<Ve.craterRadius*.55&&(p=[236,110,40])}let v=(l*ii+c)*4;i.data[v]=p[0],i.data[v+1]=p[1],i.data[v+2]=p[2],i.data[v+3]=255;let m=d>0,g=m!==$t(n,u+a,h)>0||m!==$t(n,u,h+a)>0;o.data[v]=92,o.data[v+1]=104,o.data[v+2]=110,o.data[v+3]=g?150:m?34:0}return t.putImageData(i,0,0),r.putImageData(o,0,0),{map:e,sketch:s}}function ex(n,e=new Uint8Array(Rn*Rn)){let{map:t,sketch:i}=jw(n),s=document.createElement("canvas");s.width=s.height=ii;let r=s.getContext("2d");r.fillStyle="#c9d6dc",r.fillRect(0,0,ii,ii),r.drawImage(i,0,0);for(let p=0;p<1800;p++)r.fillStyle=`rgba(120,140,150,${Math.random()*.12})`,r.fillRect(Math.random()*ii,Math.random()*ii,2,2);let o=ii/Rn;function a(p,v){let m=(p+.5)*o,g=(v+.5)*o,x=o*1.6,M=r.createRadialGradient(m,g,0,m,g,x);M.addColorStop(0,"rgba(0,0,0,1)"),M.addColorStop(.6,"rgba(0,0,0,0.85)"),M.addColorStop(1,"rgba(0,0,0,0)"),r.globalCompositeOperation="destination-out",r.fillStyle=M,r.fillRect(m-x,g-x,x*2,x*2),r.globalCompositeOperation="source-over"}for(let p=0;p<Rn;p++)for(let v=0;v<Rn;v++)e[p*Rn+v]&&a(v,p);let l=p=>Math.floor((p+mn)/(2*mn)*Rn),c=p=>-mn+(p+.5)*(2*mn)/Rn,u=[];for(let p=0;p<Rn;p++)for(let v=0;v<Rn;v++)$t(n,c(v),c(p))>0&&u.push(p*Rn+v);let h=[];function d(p,v){p.beginPath(),p.moveTo(0,-v),p.lineTo(v*.72,v*.75),p.lineTo(0,v*.35),p.lineTo(-v*.72,v*.75),p.closePath(),p.fillStyle="#ff6b4a",p.strokeStyle="#fff",p.lineWidth=v*.28,p.lineJoin="round",p.stroke(),p.fill()}function f(p){p.imageSmoothingEnabled=!0,p.drawImage(t,-mn,-mn,2*mn,2*mn),p.drawImage(s,-mn,-mn,2*mn,2*mn)}return{explored:e,markers:h,exploredLand(){let p=0;for(let v of u)p+=e[v];return u.length?p/u.length:0},reveal(p,v,m=$w){let g=!1,x=Math.ceil(m/(2*mn/Rn)),M=l(p),y=l(v);for(let S=y-x;S<=y+x;S++)for(let b=M-x;b<=M+x;b++){if(b<0||S<0||b>=Rn||S>=Rn)continue;let _=-mn+(b+.5)*(2*mn)/Rn,A=-mn+(S+.5)*(2*mn)/Rn;if(Math.hypot(_-p,A-v)>m)continue;let L=S*Rn+b;e[L]||(e[L]=1,a(b,S),g=!0)}return g},draw(p,v,m,g=240){let x=p.getContext("2d"),M=p.width,y=M/2;x.clearRect(0,0,M,M),x.save(),x.beginPath(),x.arc(y,y,y-2,0,Math.PI*2),x.clip(),x.fillStyle="#1d5f9a",x.fillRect(0,0,M,M);let S=y/g;x.translate(y,y),x.rotate(m),x.scale(S,S),x.translate(-v.pos[0],-v.pos[2]),f(x);for(let A of h)x.beginPath(),x.arc(A.x,A.z,7/S,0,Math.PI*2),x.fillStyle=A.color||"#ffd34a",x.fill(),x.lineWidth=2/S,x.strokeStyle="#fff",x.stroke();x.translate(v.pos[0],v.pos[2]),x.rotate(Math.PI-v.yaw),d(x,11/S),x.restore(),x.lineWidth=4,x.strokeStyle="rgba(255,255,255,.85)",x.beginPath(),x.arc(y,y,y-2,0,Math.PI*2),x.stroke();let b=y+Math.sin(m)*(y-17),_=y-Math.cos(m)*(y-17);x.fillStyle="rgba(20,40,60,.8)",x.beginPath(),x.arc(b,_,15,0,Math.PI*2),x.fill(),x.fillStyle="#fff",x.font="600 19px Fredoka, ui-rounded, system-ui, sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText("N",b,_+1)},drawFull(p,v){let m=p.getContext("2d"),g=p.width,x=p.height;m.clearRect(0,0,g,x);let M=Math.min(g,x)/(2*mn);m.save(),m.translate(g/2,x/2),m.scale(M,M),f(m);for(let y of h)m.beginPath(),m.arc(y.x,y.z,9/M,0,Math.PI*2),m.fillStyle=y.color||"#ffd34a",m.fill(),m.lineWidth=2.5/M,m.strokeStyle="#fff",m.stroke(),y.label&&(m.save(),m.translate(y.x,y.z),m.scale(1/M,1/M),m.font="600 14px Fredoka, ui-rounded, system-ui, sans-serif",m.textAlign="center",m.lineWidth=4,m.strokeStyle="rgba(10,40,60,.7)",m.strokeText(y.label,0,-14),m.fillStyle="#fff",m.fillText(y.label,0,-14),m.restore());m.translate(v.pos[0],v.pos[2]),m.rotate(Math.PI-v.yaw),d(m,13/M),m.restore()}}}var tx=n=>n>=.22&&n<=.8,Ft=Math.PI*2,Zr=(n,e,t)=>Math.min(t,Math.max(e,n)),hn=(n,e,t)=>n+(e-n)*t,Js=n=>(n=Zr(n,0,1),n*n*(3-2*n));function Qs(n,e){let t=e-n;for(;t>Math.PI;)t-=Ft;for(;t<-Math.PI;)t+=Ft;return t}function Zn(n,e,t,i,s=680,r=8e3){let o=[];for(let a=0;a<r&&o.length<t;a++){let l=(e()*2-1)*s,c=(e()*2-1)*s,u=n.height(l,c);i(l,c,u,xi(l,c,u))&&o.push({x:l,z:c,h:u})}return o}function er(n,e,t,i,s){if(!s(n.height(e,t)))return!1;for(let r=0;r<8;r++)if(!s(n.height(e+Math.cos(r*Ft/8)*i,t+Math.sin(r*Ft/8)*i)))return!1;return!0}var ih=new Rt,sh=new mi,rh=new V,oh=new V;function si(n,e,t,i,s,r=0,o=0,a=1){return sh.set(-r,s,o,"YXZ"),ih.setFromEuler(sh),oh.set(e,t,i),rh.setScalar(a),n.compose(oh,ih,rh)}function gn(n,e,t,i,s=0,r=0,o=0,a=1,l=1,c=1){return sh.set(s,r,o,"YXZ"),ih.setFromEuler(sh),oh.set(e,t,i),rh.set(a,l,c),n.compose(oh,ih,rh)}var Bn=class{constructor(e,t,i,s,r=!1){this.m={},this.tmp=new ke;for(let[o,a]of Object.entries(i)){let l=new ai(a,t.isMaterial?t:t[o]||t.default,s);l.instanceMatrix.setUsage(rs),r&&(l.instanceColor=new Yt(new Float32Array(s*3).fill(1),3),l.instanceColor.setUsage(rs)),l.frustumCulled=!1,l.count=0,e.add(l),this.m[o]=l}}begin(){for(let e in this.m)this.m[e].count=0}put(e,t,i,s){let r=this.m[e],o=r.count;o>=r.instanceMatrix.count||(i?(this.tmp.multiplyMatrices(t,i),r.setMatrixAt(o,this.tmp)):r.setMatrixAt(o,t),s&&r.instanceColor&&r.instanceColor.setXYZ(o,s[0],s[1],s[2]),r.count=o+1)}end(){for(let e in this.m){let t=this.m[e];t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}};function nx(n,e,t=220){let i=new Un(1,1),s=new Float32Array(i.attributes.position.count*3).fill(1);i.setAttribute("color",new Xt(s,3));let r=new Bn(n,e,{drop:i},t),o=[],a=new ke;function l(c,u,h,d,f,p,v,m,g){o.length>=t&&o.shift(),o.push({x:c,y:u,z:h,vx:d,vy:f,vz:p,size:v,life:m,age:0,grav:g})}return{splash(c,u,h,d=1,f=Math.random){let p=Math.round(6+8*d);for(let v=0;v<p;v++){let m=f()*Ft,g=(.6+f()*1.6)*d;l(c,u,h,Math.cos(m)*g,(2.5+f()*3)*d,Math.sin(m)*g,(.12+f()*.16)*(.6+d*.5),.7+f()*.4,12)}},spout(c,u,h,d=Math.random){for(let f=0;f<28;f++){let p=d()*Ft,v=.4+d()*1.8,m=5+d()*7;l(c,u,h,Math.cos(p)*v,m,Math.sin(p)*v,.45+d()*.6,1.8+d()*1,2.6)}},update(c){r.begin();for(let u=o.length-1;u>=0;u--){let h=o[u];if(h.age+=c,h.age>=h.life){o.splice(u,1);continue}h.vy-=h.grav*c,h.vx*=1-.8*c,h.vz*=1-.8*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c;let d=h.age/h.life,f=h.size*(.6+d*(h.grav<5?2.6:1.2))*(1-d*d);a.makeScale(f,f,f).setPosition(h.x,h.y,h.z),r.put("drop",a)}r.end()},get count(){return o.length}}}var Zw=(n,e,t)=>new V(n,e,t),Se={sph:(n,e,t=0,i=0,s=0,r=1,o=1,a=1,l=10)=>tt(new Jt(n,l,Math.max(6,Math.round(l*.7))).scale(r,o,a).translate(t,i,s),e),box:(n,e,t,i,s=0,r=0,o=0)=>tt(new xt(n,e,t).translate(s,r,o),i),cone:(n,e,t,i=0,s=0,r=0,o=Math.PI/2,a=8)=>tt(new li(n,e,a).rotateX(o).translate(i,s,r),t),leg:(n,e,t,i,s=6)=>tt(new _t(n,e,t,s).translate(0,-t/2,0),i),tube:(n,e,t,i=12)=>tt(new vs(new ts(n.map(s=>Zw(...s))),i,e,6),t),wing:(n,e=.025)=>{let t=[],i=0;for(let[s,r,o]of n)t.push(tt(new xt(s,e,r).translate(i+s/2,0,-r*.15),o)),i+=s;return ft(t)}};var Df=16053488,Lf=11450562,hs=2501168,Kw=15906358;function Jw(){return{body:ft([Se.sph(.16,Df,0,0,0,.85,.8,2.3),Se.sph(.105,Df,0,.07,.36),Se.cone(.026,.13,Kw,0,.05,.5),Se.sph(.018,hs,.055,.1,.42),Se.sph(.018,hs,-.055,.1,.42),Se.box(.17,.03,.2,Lf,0,.02,-.43)]),wing:Se.wing([[.46,.26,Lf],[.3,.2,Lf],[.2,.15,hs]])}}function Qw(){return{body:ft([Se.sph(.16,Df,0,-.02,0,.85,.75,2.2),Se.sph(.15,7231046,0,.04,-.05,.75,.55,2),Se.sph(.1,15327958,0,.07,.34),Se.cone(.03,.2,8229800,0,.05,.52),Se.sph(.016,hs,.05,.1,.4),Se.sph(.016,hs,-.05,.1,.4),Se.box(.15,.03,.2,7231046,0,.02,-.42),Se.sph(.05,4175336,.05,-.1,-.3,1,.5,1.6),Se.sph(.05,4175336,-.05,-.1,-.3,1,.5,1.6)]),wing:Se.wing([[.45,.24,7231046],[.3,.19,7231046],[.18,.13,3812644]])}}function eE(){return{body:ft([Se.sph(.13,14168618,0,0,0,.9,.9,2),Se.sph(.1,14168618,0,.06,.26),Se.sph(.06,16183270,0,.06,.33,1.3,.9,.8),Se.cone(.04,.09,15260872,0,.02,.38,Math.PI/2+.5),Se.sph(.015,hs,.06,.09,.32),Se.sph(.015,hs,-.06,.09,.32),Se.box(.08,.02,.36,14168618,0,-.01,-.42),Se.box(.06,.018,.2,2777801,0,-.01,-.68)]),wing:Se.wing([[.2,.2,14168618],[.16,.17,15909424],[.2,.14,2777801]])}}function tE(){return{stand:ft([Se.sph(.2,15896488,0,1.05,0,.9,.82,1.55),Se.sph(.14,15234703,0,1.08,-.18,1.1,.7,1.1),Se.tube([[0,1.12,.22],[0,1.38,.3],[0,1.6,.17],[0,1.78,.21],[0,1.86,.32]],.04,15896488),Se.sph(.07,15896488,0,1.87,.35),Se.cone(.03,.12,15985890,0,1.83,.44,Math.PI/2+.7),Se.cone(.02,.06,hs,0,1.77,.48,Math.PI/2+1.3),Se.sph(.014,hs,.05,1.9,.38),Se.sph(.014,hs,-.05,1.9,.38)]),leg:ft([Se.leg(.02,.016,1,14977696),Se.box(.06,.02,.12,14252431,0,-1,.03)]),fly:ft([Se.sph(.2,15896488,0,0,0,.9,.8,1.55),Se.tube([[0,.02,.25],[0,.06,.6],[0,.07,.95]],.035,15896488,6),Se.sph(.07,15896488,0,.08,1),Se.cone(.03,.14,15985890,0,.04,1.1,Math.PI/2+.4),Se.tube([[.05,-.05,-.2],[.05,-.06,-.7],[.05,-.07,-1.2]],.018,14977696,4),Se.tube([[-.05,-.05,-.2],[-.05,-.06,-.7],[-.05,-.07,-1.2]],.018,14977696,4)]),fwing:Se.wing([[.32,.3,15896488],[.26,.24,15234703],[.25,.18,hs]])}}var Pi=new ke,Tr=new ke,nE=new ke;function na(n,e,t,i,s,r,o,a,l,c=1,u="body",h="wing",d=.07){si(Pi,e,t,i,s,r,o,a),n.put(u,Pi),n.put(h,Pi,gn(Tr,d,.04,.04,0,0,l,c,1,1)),n.put(h,Pi,gn(Tr,-d,.04,.04,0,0,-l,-c,1,1))}function yl(n,e,t,i){let s=Math.atan2(e,t),r=i>0&&n.yaw!==void 0?Qs(n.yaw,s)/i:0;n.yaw=s,n.roll=hn(n.roll||0,Zr(-r*.9,-.7,.7),1-Math.exp(-4*i))}function ix(n,e,t){let{env:i,rand:s,spawn:r}=t,o={body:e.solid,wing:e.thin,stand:e.solid,leg:e.solid,fly:e.solid,fwing:e.thin},a=new Bn(n,o,Jw(),40),l=new Bn(n,o,Qw(),24),c=new Bn(n,o,eE(),14),u=new Bn(n,o,tE(),30),h=[],d=Math.atan2(r.z,r.x);for(let C=0;C<8;C++){let F=d+C*Ft/8+(s()-.5)*.3,P=Ts(Math.cos(F)*500,Math.sin(F)*500).R,N=Math.cos(F)*(P+15),$=Math.sin(F)*(P+15),q=C===0?4:3;for(let Z=0;Z<q;Z++)h.push({cx:N,cz:$,k:C,rad:14+s()*16,ph:s()*Ft,dir:s()<.5?-1:1,alt:Math.max(0,i.height(N,$))+14+s()*16,v:6+s()*2,flapT:s()*8,x:N,y:20,z:$})}let f=Yn.pointe,p=Math.hypot(f.x,f.z),v={x:f.x+f.x/p*40,z:f.z+f.z/p*40},m=[];for(let C=0;C<10;C++)m.push({rad:16+s()*26,ph:s()*Ft,dir:s()<.5?-1:1,alt:16+s()*22,v:7+s()*2,state:"circle",timer:4+s()*14,x:v.x,y:20,z:v.z});let g=[];for(let C=0;C<400&&g.length<6;C++){let F=f.x+(s()*2-1)*26,P=f.z+(s()*2-1)*26,N=i.height(F,P);N>.6&&N<30&&er(i,F,P,.8,$=>Math.abs($-N)<.6)&&g.push({x:F,z:P,y:N,yaw:Math.atan2(f.x,f.z)+(s()-.5)*2,t:s()*10})}let x=Zn(i,s,60,(C,F,P,N)=>N==="jungle"&&P>4),M=(C,F)=>[.25,.5,.75].every(P=>i.height(hn(C.x,F.x,P),hn(C.z,F.z,P))>.5);function y(C){for(let F=0;F<40;F++){let P=x[Math.floor(s()*x.length)],N=Math.hypot(P.x-C.x,P.z-C.z);if(N>40&&N<170&&M(C,P))return P}return x[Math.floor(s()*x.length)]}let S=[];for(let C=0;C<6&&x.length>2;C++){let F=x[C%x.length];S.push({a:F,b:y(F),u:s(),ph:s()*Ft,birds:[{},{}]})}let b=C=>C>-.6&&C<-.05,_=(C,F,P)=>P>-.5&&P<-.12&&er(i,C,F,6,b),A=(C,F)=>Math.hypot(C-r.x,F-r.z),L=Zn(i,s,1,(C,F,P)=>F>0&&_(C,F,P)&&A(C,F)>80&&A(C,F)<200,700,12e4);L.length||(L=Zn(i,s,1,(C,F,P)=>_(C,F,P),700,3e4));let E=L[0]||{x:r.x,z:r.z+20},I=Zn(i,s,4,(C,F,P)=>_(C,F,P)&&Math.hypot(C-E.x,F-E.z)>60&&Math.hypot(C-E.x,F-E.z)<180,700,4e4);L=[E,...I];let R={cx:E.x,cz:E.z,flying:!1,cool:0};function k(C,F,P){for(let N=0;N<30;N++){let $=C+(s()*2-1)*P,q=F+(s()*2-1)*P;if(b(i.height($,q)))return{x:$,z:q}}return{x:C,z:F}}let O=[];for(let C=0;C<10;C++){let F=k(E.x,E.z,7);O.push({x:F.x,z:F.z,y:i.height(F.x,F.z),tx:F.x,tz:F.z,yaw:s()*Ft,state:"rest",timer:s()*8,oneLeg:s()<.5,ph:s()*Ft})}let H=(C,F,P)=>(C-t.px)**2+(F-t.pz)**2<P*P;function D(C,F){a.begin();for(let P of h){P.ph+=P.dir*P.v/P.rad*C;let N=P.cx+8*Math.sin(F*.03+P.k),$=P.cz+8*Math.cos(F*.027+P.k);P.x=N+Math.cos(P.ph)*P.rad,P.z=$+Math.sin(P.ph)*P.rad,P.y=P.alt+2.5*Math.sin(F*.25+P.ph),yl(P,-Math.sin(P.ph)*P.dir,Math.cos(P.ph)*P.dir,C),P.flapT-=C,P.flapT<-1.4&&(P.flapT=5+s()*6);let q=P.flapT<0?.15+.7*Math.sin(F*9+P.ph):.12+.05*Math.sin(F*1.7+P.ph);H(P.x,P.z,700)&&na(a,P.x,P.y,P.z,P.yaw,0,P.roll,1.6,q)}a.end()}function U(C,F){l.begin();for(let P of m){P.ph+=P.dir*P.v/P.rad*C;let N=v.x+Math.cos(P.ph)*P.rad,$=v.z+Math.sin(P.ph)*P.rad,q=P.alt+2*Math.sin(F*.3+P.ph);if(P.timer-=C,P.state==="circle")P.x=N,P.y=q,P.z=$,yl(P,-Math.sin(P.ph)*P.dir,Math.cos(P.ph)*P.dir,C),P.timer<=0&&i.height(N,$)<-2&&(P.state="dive",P.s={x:N,y:q,z:$,yaw:P.yaw},P.timer=q/16,P.T=P.timer),H(P.x,P.z,700)&&na(l,P.x,P.y,P.z,P.yaw,0,P.roll,1.6,.12+.6*Math.max(0,Math.sin(F*7+P.ph))*(Math.sin(F*.4+P.ph)>.6?1:0));else if(P.state==="dive"){let Z=1-Math.max(0,P.timer)/P.T;P.x=P.s.x+Math.sin(P.s.yaw)*10*Z,P.z=P.s.z+Math.cos(P.s.yaw)*10*Z,P.y=hn(P.s.y,-.2,Z*Z),H(P.x,P.z,700)&&na(l,P.x,P.y,P.z,P.s.yaw,-1.25,0,1.6,-.25,.35),P.timer<=0&&(P.state="under",P.timer=1.4,t.spray.splash(P.x,0,P.z,.8,s),P.q={x:P.x,z:P.z})}else if(P.state==="under")P.timer<=0&&(P.state="rise",P.timer=3,t.spray.splash(P.q.x,0,P.q.z,.4,s));else{let Z=Js(1-P.timer/3),J=P.x,ie=P.z;P.x=hn(P.q.x,N,Z),P.z=hn(P.q.z,$,Z),P.y=hn(.2,q,Z),yl(P,P.x-J+1e-4,P.z-ie,C),H(P.x,P.z,700)&&na(l,P.x,P.y,P.z,P.yaw,.35*(1-Z),P.roll,1.6,.2+.8*Math.sin(F*11+P.ph)),P.timer<=0&&(P.state="circle",P.timer=6+s()*14)}}for(let P of g){P.t+=C;let N=H(P.x,P.z,6),$=N||P.t%11<1.2;if(!H(P.x,P.z,400))continue;si(Pi,P.x,P.y+.14,P.z,P.yaw,.25,0,1.6),l.put("body",Pi);let q=$?.4+.6*Math.abs(Math.sin(F*(N?9:4))):-.15,Z=$?1:.38;l.put("wing",Pi,gn(Tr,.07,.04,.04,0,0,q,Z,1,1)),l.put("wing",Pi,gn(Tr,-.07,.04,.04,0,0,-q,-Z,1,1))}l.end()}function w(C,F){c.begin();for(let P of S){let N=Math.hypot(P.b.x-P.a.x,P.b.z-P.a.z)||1;P.u+=10/N*C,P.u>=1&&(P.a=P.b,P.b=y(P.a),P.u=0);let $=(P.b.x-P.a.x)/N,q=(P.b.z-P.a.z)/N;P.birds.forEach((Z,J)=>{let ie=Zr(P.u-J*.012,0,1),xe=(J?-1:1)*(.8+.3*Math.sin(F*1.3+P.ph+J)),ze=hn(P.a.x,P.b.x,ie)-q*xe,Ce=hn(P.a.z,P.b.z,ie)+$*xe,Ge=hn(P.a.h,P.b.h,ie)+24+5*Math.sin(Math.PI*ie),et=Math.max(Ge,i.height(ze,Ce)+20)+.4*Math.sin(F*2.1+P.ph+J*2);Z.x=ze,Z.y=et,Z.z=Ce,yl(Z,$,q,C),H(ze,Ce,500)&&na(c,ze,et,Ce,Z.yaw,.05,Z.roll,2.1,.1+.8*Math.sin(F*11+P.ph+J*1.3),1,"body","wing",.06)})}c.end()}function T(C,F){if(u.begin(),R.cool-=C,!R.flying&&R.cool<=0&&O.some($=>{let q=Math.hypot($.x-t.px,$.z-t.pz);return q<9||t.speed>6&&q<18})){let $=L.filter(Z=>Math.hypot(Z.x-t.px,Z.z-t.pz)>50&&Math.hypot(Z.x-R.cx,Z.z-R.cz)>40),q=$.length?$[Math.floor(s()*$.length)]:L[0];R.flying=!0,R.cx=q.x,R.cz=q.z;for(let Z of O){let J=k(q.x,q.z,7);Z.f={x0:Z.x,z0:Z.z,y0:Z.y,x1:J.x,z1:J.z,T:Math.hypot(J.x-Z.x,J.z-Z.z)/9+3+s()*.8,e:-s()*.6},Z.state="fly"}}let P=0;for(let N of O){if(N.state==="fly"){P++,N.f.e+=C;let J=Zr(N.f.e/N.f.T,0,1),ie=N.x,xe=N.z,ze=Js(J);N.x=hn(N.f.x0,N.f.x1,ze),N.z=hn(N.f.z0,N.f.z1,ze);let Ce=i.height(N.x,N.z);N.y=hn(N.f.y0,Ce,J)+11*Math.sin(Math.PI*J),J>.02&&yl(N,N.x-ie+1e-5,N.z-xe,C),J>=1?(N.state="rest",N.timer=2+s()*6,N.y=i.height(N.x,N.z),N.tx=N.x,N.tz=N.z):H(N.x,N.z,500)&&na(u,N.x,N.y+1,N.z,N.yaw,.1,N.roll*.6,1,.15+.75*Math.sin(F*6+N.ph),1,"fly","fwing",.09);continue}if(N.timer-=C,N.state==="rest"&&N.timer<=0){let J=k(R.cx,R.cz,8);N.tx=J.x,N.tz=J.z,N.state="wade"}if(N.state==="wade"){let J=N.tx-N.x,ie=N.tz-N.z,xe=Math.hypot(J,ie);if(xe<.2)N.state="rest",N.timer=4+s()*9,N.oneLeg=s()<.45;else{let ze=N.x+J/xe*.3*C,Ce=N.z+ie/xe*.3*C;b(i.height(ze,Ce))?(N.x=ze,N.z=Ce):(N.state="rest",N.timer=1),N.yaw+=Qs(N.yaw,Math.atan2(J,ie))*(1-Math.exp(-3*C))}}if(N.y=i.height(N.x,N.z),!H(N.x,N.z,500))continue;let $=N.state==="wade",q=!$&&!N.oneLeg?.5*Math.max(0,Math.sin(F*.7+N.ph)):0;si(Pi,N.x,N.y,N.z,N.yaw),u.put("stand",Pi,gn(Tr,0,1,0,q,0,0).multiply(gn(nE,0,-1,0)));let Z=$?.35*Math.sin(F*3.4+N.ph):0;u.put("leg",Pi,gn(Tr,.06,1,-.02,Z,0,0)),N.oneLeg&&!$?u.put("leg",Pi,gn(Tr,-.06,1,-.02,-2.5,0,0,1,.55,1)):u.put("leg",Pi,gn(Tr,-.06,1,-.02,-Z,0,0))}R.flying&&P===0&&(R.flying=!1,R.cool=4),u.end()}return{update(C){let F=t.t;D(C,F),U(C,F),w(C,F),T(C,F)},targets(C){for(let F of h)C.push({id:"mouette",x:F.x,y:F.y,z:F.z,r:40});for(let F of m)F.state!=="under"&&C.push({id:"fou",x:F.x,y:F.y,z:F.z,r:45});for(let F of g)C.push({id:"fou",x:F.x,y:F.y,z:F.z,r:30});for(let F of S)for(let P of F.birds)P.x!==void 0&&C.push({id:"perroquet",x:P.x,y:P.y,z:P.z,r:35});for(let F of O)C.push({id:"flamant",x:F.x,y:F.y,z:F.z,r:30})}}}var Ar=2501168;function iE(){return{fish:ft([Se.sph(.12,16777215,0,0,0,.42,.78,1.5),Se.box(.02,.15,.11,12105912,0,0,-.21),Se.box(.015,.06,.12,13684944,0,.1,-.02),Se.sph(.018,Ar,.04,.025,.11),Se.sph(.018,Ar,-.04,.025,.11)])}}function sE(){return{shell:ft([Se.sph(.42,6257210,0,.05,0,1,.42,1.25),Se.sph(.34,4874800,0,.1,-.02,.85,.36,1.05),Se.sph(.4,14206874,0,-.02,0,.95,.2,1.2),Se.sph(.12,9083483,0,.05,.56,1,.85,1.25),Se.sph(.022,Ar,.07,.1,.64),Se.sph(.022,Ar,-.07,.1,.64),Se.cone(.06,.16,9083483,0,0,-.56,-Math.PI/2)]),flipper:Se.box(.42,.03,.16,9083483,.21,0,0)}}function rE(){return{dolphin:ft([Se.sph(.3,8229800,0,0,0,.85,.8,3.1),Se.sph(.26,14410730,0,-.08,.1,.8,.62,2.7),Se.cone(.08,.3,9676730,0,-.04,1.05),Se.cone(.1,.36,8229800,0,.3,-.1,-.5),Se.box(.72,.04,.22,8229800,0,0,-1.02),Se.box(.3,.03,.12,8229800,.25,-.12,.35),Se.box(.3,.03,.12,8229800,-.25,-.12,.35),Se.sph(.03,Ar,.17,.06,.72),Se.sph(.03,Ar,-.17,.06,.72)])}}function oE(){return{whale:ft([Se.sph(1.6,4018022,0,0,0,1.25,1,4.6),Se.sph(1.45,11122886,0,-.5,.6,1.15,.6,3.9),Se.sph(.5,4018022,0,1.25,-2.6,.5,.6,1.4),Se.box(3.6,.2,.9,14673644,2.4,-.7,2.2),Se.box(3.6,.2,.9,14673644,-2.4,-.7,2.2),Se.sph(.12,Ar,1.4,.1,4.9),Se.sph(.12,Ar,-1.4,.1,4.9)]),fluke:ft([Se.sph(.7,4018022,0,0,-1,.8,.6,1.8),Se.box(4.6,.22,1.5,4018022,0,0,-2.5),Se.box(4.2,.08,1.2,14673644,0,-.14,-2.45)])}}var Cs=new ke,sx=new ke,rx=[[1,.85,.2],[1,.52,.18],[.35,.65,1],[.95,.35,.45],[.4,.95,.75],[1,.95,.85],[.75,.5,1]];function ox(n,e,t){let{env:i,rand:s,spawn:r}=t,o=new Bn(n,e.solid,iE(),90,!0),a=new Bn(n,{shell:e.solid,flipper:e.thin},sE(),40),l=new Bn(n,e.solid,rE(),3),c=new Bn(n,e.solid,oE(),1),u=(D,U)=>Math.hypot(D-r.x,U-r.z),h=(D,U,w)=>(D-t.px)**2+(U-t.pz)**2<w*w,d=(D,U)=>er(i,D,U,2.6,w=>w<-.95),f=(D,U,w)=>U>0&&w<-1.4&&w>-3.6&&d(D,U),p=[...Zn(i,s,1,(D,U,w)=>f(D,U,w)&&u(D,U)>15&&u(D,U)<70,700,3e5),...Zn(i,s,2,(D,U,w)=>f(D,U,w)&&u(D,U)>=70&&u(D,U)<170,700,1e5),...Zn(i,s,4,(D,U,w)=>f(D,U,w)&&u(D,U)>=170,700,6e4)].map((D,U)=>({x:D.x,z:D.z,tx:D.x,tz:D.z,vx:0,vz:1,dart:0,col:rx[U%rx.length],ph:s()*Ft,caught:0,regrow:0,fish:Array.from({length:11},()=>({r:.4+s()*2,a:s()*Ft,dy:(s()-.5)*.4,ph:s()*Ft}))}));function v(D,U){for(let w=0;w<14;w++){let T=U!==void 0?U+(s()-.5)*1.2:s()*Ft,C=(U!==void 0?8:6)+s()*18,F=D.x+Math.sin(T)*C,P=D.z+Math.cos(T)*C;if(d(F,P)&&d((F+D.x)/2,(P+D.z)/2)){D.tx=F,D.tz=P;return}}D.tx=D.x,D.tz=D.z}let m=[],g=(D,U,w,T)=>T==="plage"&&w>.4&&w<1.6&&U/Math.hypot(D,U)>.4,x=[...Zn(i,s,2,(D,U,w,T)=>g(D,U,w,T)&&u(D,U)>22&&u(D,U)<90,700,2e5),...Zn(i,s,2,(D,U,w,T)=>g(D,U,w,T)&&u(D,U)>=90&&u(D,U)<300,700,6e4),...Zn(i,s,3,(D,U,w,T)=>g(D,U,w,T)&&u(D,U)>=300,700,6e4)];for(let D of x){let U=Math.hypot(D.x,D.z),w=D.x/U,T=D.z/U,C=null;for(let N=4;N<90;N+=2){let $=D.x+w*N,q=D.z+T*N;if(i.height($,q)<-1.3){C={x:$,z:q};break}}if(!C)continue;let F=["rest","swim","swim"][Math.floor(s()*3)],P=F==="rest"?D:C;m.push({beach:D,sea:C,x:P.x,z:P.z,y:0,tx:P.x,tz:P.z,yaw:s()*Ft,state:F,timer:5+s()*25,ph:s()*Ft})}function M(D){for(let U=0;U<12;U++){let w=s()*Ft,T=s()*18,C=D.sea.x+Math.sin(w)*T,F=D.sea.z+Math.cos(w)*T,P=i.height(C,F);if(P<-.9&&P>-4.5){D.tx=C,D.tz=F;return}}D.tx=D.sea.x,D.tz=D.sea.z}let y={next:6+s()*6,ev:null},S=1.15,b=1.85,_=3,A=[0,1,2].map(D=>({i:D,air:!1,x:0,y:-5,z:0,active:!1}));function L(D,U,w,T){let C=Ts(Math.cos(D)*500,Math.sin(D)*500).R;for(let F=U;F<=w;F+=20){let P=Math.cos(D)*(C+F),N=Math.sin(D)*(C+F);if(i.height(P,N)<T)return{x:P,z:N}}return null}let E={next:50+s()*30,ev:null,x:0,y:-10,z:0,active:!1};function I(D,U){o.begin();for(let w of p){w.caught>0&&(w.regrow+=D)>60&&(w.caught--,w.regrow=0),Math.hypot(w.x-t.px,w.z-t.pz)<4&&w.dart<=0&&(w.dart=1.6,v(w,Math.atan2(w.x-t.px,w.z-t.pz))),w.dart-=D;let C=w.tx-w.x,F=w.tz-w.z,P=Math.hypot(C,F);if(P<1)v(w);else{let q=w.dart>0?4:1,Z=w.x+C/P*q*D,J=w.z+F/P*q*D;d(Z,J)?(w.x=Z,w.z=J,w.vx=hn(w.vx,C/P,1-Math.exp(-3*D)),w.vz=hn(w.vz,F/P,1-Math.exp(-3*D))):v(w)}if(!h(w.x,w.z,150))continue;let N=U*.35+w.ph,$=Math.atan2(w.vx,w.vz);for(let q=w.caught;q<w.fish.length;q++){let Z=w.fish[q],J=Z.a+N,ie=w.x+Math.cos(J)*Z.r,xe=w.z+Math.sin(J)*Z.r,ze=i.height(ie,xe),Ce=Math.min(-.42,Math.max(ze+.35,ze*.45))+Z.dy+.08*Math.sin(U*2+Z.ph),Ge=Math.atan2(-Math.sin(J),Math.cos(J)),et=$+Qs($,Ge)*.25+.22*Math.sin(U*12+Z.ph);si(Cs,ie,Ce,xe,et,0,0,1.6),o.put("fish",Cs,null,w.col)}}o.end()}function R(D,U){a.begin();for(let w of m){w.timer-=D;let T=i.height(w.x,w.z),C=0;if(w.state==="rest"?w.timer<=0&&(w.state="down",w.tx=w.sea.x,w.tz=w.sea.z):w.state==="swim"?(C=.9,w.timer<=0?(w.state="shore",w.tx=w.beach.x,w.tz=w.beach.z):Math.hypot(w.tx-w.x,w.tz-w.z)<1&&M(w)):w.state==="shore"?(C=.8,T>-.35&&(w.state="up")):w.state==="up"?(C=.25,Math.hypot(w.beach.x-w.x,w.beach.z-w.z)<.5&&(w.state="rest",w.timer=15+s()*20)):w.state==="down"&&(C=.25,T<-.7&&(w.state="swim",w.timer=25+s()*30,M(w))),C>0){let J=w.tx-w.x,ie=w.tz-w.z,xe=Math.hypot(J,ie);if(xe>.05){let ze=Math.min(1,C*D/xe);w.x+=J*ze,w.z+=ie*ze,w.yaw+=Qs(w.yaw,Math.atan2(J,ie))*(1-Math.exp(-2*D))}}let F=i.height(w.x,w.z),P=w.state==="swim"||w.state==="shore";if(w.y=P?Math.max(F+.25,i.wave(w.x,w.z,U)-.45):F+.12,!h(w.x,w.z,250))continue;si(Cs,w.x,w.y,w.z,w.yaw,P?0:Zr((i.height(w.x+Math.sin(w.yaw),w.z+Math.cos(w.yaw))-F)*.8,-.3,.3),0,1),a.put("shell",Cs);let N=!P&&C>0,$=!P&&C===0,q=P?.55*Math.sin(U*2.2+w.ph):0,Z=N?.5*Math.sin(U*3+w.ph):$?.1*Math.sin(U*.5+w.ph):0;for(let[J,ie,xe,ze]of[[1,.3,1,0],[-1,.3,1,0],[1,-.38,.6,1.2],[-1,-.38,.6,1.2]]){let Ce=J*(q*(ze?.4:1)-.12),Ge=J*Z*(ze?-1:1)+J*(ze?.9:.35);a.put("flipper",Cs,gn(sx,J*.3,-.02,ie,0,Ge,Ce,J*xe,1,xe))}}a.end()}function k(D,U){if(l.begin(),!y.ev&&U>=y.next){let C=Math.atan2(t.pz,t.px)+(s()-.5)*.5,F=L(C,180,380,-12);if(F){let P=Math.hypot(F.x,F.z),N=s()<.5?1:-1,$=q=>({x:F.x+-F.z/P*q*36,z:F.z+F.x/P*q*36});i.height($(N).x,$(N).z)>-6&&(N=-N),y.ev={x0:F.x,z0:F.z,dx:-F.z/P*N,dz:F.x/P*N,t0:U}}y.next=U+16+s()*8}let w=y.ev,T=!1;for(let C of A){if(C.active=!1,!w)continue;let F=U-w.t0-C.i*.35;if(F<-.5||F>_*b+.5)continue;T=!0,C.active=!0;let P=Math.max(0,F)*6,N=(C.i-1)*3;C.x=w.x0+w.dx*P-w.dz*N,C.z=w.z0+w.dz*P+w.dx*N;let $=Math.floor(F/b),q=(F-$*b)/S,Z=F>=0&&$<_&&q<=1;if(Z!==C.air&&t.spray.splash(C.x,0,C.z,.7,s),C.air=Z,C.y=Z?-.6+3*Math.sin(Math.PI*q):-1.5,Z&&h(C.x,C.z,900)){let J=Math.atan2(3*Math.PI*Math.cos(Math.PI*q)/S,6);si(Cs,C.x,C.y,C.z,Math.atan2(w.dx,w.dz),J,0,1.15),l.put("dolphin",Cs)}}w&&!T&&U-w.t0>1&&(y.ev=null),l.end()}function O(D,U){if(c.begin(),E.active=!1,!E.ev&&U>=E.next){let T=Math.atan2(t.pz,t.px)+(s()-.5)*.6,C=L(T,480,560,-20);if(C){let F=Math.hypot(C.x,C.z),P=s()<.5?1:-1;E.ev={x0:C.x,z0:C.z,dx:-C.z/F*P,dz:C.x/F*P,t0:U,blows:0}}E.next=U+170+s()*90}let w=E.ev;if(w){let T=U-w.t0;if(T>18)E.ev=null;else{E.active=!0;let C=T*1.6;E.x=w.x0+w.dx*C,E.z=w.z0+w.dz*C;let F,P=0,N=0;if(T<2)F=hn(-6,-1.1,Js(T/2));else if(T<14)F=-1.1+.25*Math.sin(T*.8);else{let q=(T-14)/4;F=-1.1-q*6,P=-.45*Js(q*1.6),N=1.1*Math.sin(Math.PI*Math.min(1,q*1.2))}E.y=F;let $=[2.2,7,11.8];w.blows<3&&T>=$[w.blows]&&(t.spray.spout(E.x+w.dx*6,.6,E.z+w.dz*6,s),w.blows++),si(Cs,E.x,F,E.z,Math.atan2(w.dx,w.dz),P,0,1.2),c.put("whale",Cs),c.put("fluke",Cs,gn(sx,0,0,-6.8,N,0,0))}}c.end()}let H={force(D){D==="dauphin"?(y.ev=null,y.next=t.t):D==="baleine"&&(E.ev=null,E.next=t.t)},update(D){let U=t.t;I(D,U),R(D,U),k(D,U),O(D,U)},targets(D){for(let U of p)D.push({id:"poissons",x:U.x,y:-.6,z:U.z,r:12});for(let U of m)D.push({id:"tortue",x:U.x,y:U.y,z:U.z,r:10});for(let U of A)U.active&&D.push({id:"dauphin",x:U.x,y:U.y,z:U.z,r:350});E.active&&D.push({id:"baleine",x:E.x,y:E.y,z:E.z,r:900})},prey(D,U,w,T){for(let C of p)C.fish.length-C.caught>3&&Math.abs(C.x-U)<T&&Math.abs(C.z-w)<T&&D.push(H.track({id:"poissons",o:C,src:H}))},track(D){let U=D.o,w=U.dart>0?4:1;return D.x=U.x,D.z=U.z,D.y=Math.min(-.45,i.height(U.x,U.z)*.45),D.vx=U.vx*w,D.vz=U.vz*w,D.alive=U.fish.length-U.caught>3,D},kill(D,U,w){return D.fish.length-D.caught<=3?!1:(D.caught++,D.regrow=0,D.dart=1.6,v(D,Math.atan2(D.x-U,D.z-w)),!0)},carcasses(){},remove(){},scare(D,U,w){for(let T of p)T.dart<=0&&Math.hypot(T.x-D,T.z-U)<w&&(T.dart=1.6,v(T,Math.atan2(T.x-D,T.z-U)))}};return H}var lh=2501168;function aE(){let t=[];for(let i of[-1,1])for(let s=0;s<3;s++)t.push(Se.box(.16,.022,.022,13125674,i*.17,-.03,-.05+s*.06)),t.push(Se.box(.022,.08,.022,13125674,i*.25,-.07,-.05+s*.06));return{body:ft([Se.sph(.12,14701871,0,0,0,1.35,.55,1),...t,Se.sph(.045,15755836,.13,0,.13,1.2,.8,1),Se.sph(.045,15755836,-.13,0,.13,1.2,.8,1),Se.box(.015,.06,.015,14701871,.04,.07,.09),Se.box(.015,.06,.015,14701871,-.04,.07,.09),Se.sph(.02,lh,.04,.1,.09),Se.sph(.02,lh,-.04,.1,.09)])}}function lE(){return{body:ft([Se.sph(.25,13208911,0,.88,0,.8,.8,1.75),Se.sph(.21,15918802,0,.8,0,.78,.6,1.55),Se.box(.03,.08,.36,5913124,.19,.86,0),Se.box(.03,.08,.36,5913124,-.19,.86,0),Se.cone(.05,.18,13208911,0,.96,-.46,-Math.PI/2-.6),Se.sph(.08,15918802,0,.88,-.4,.9,1,.5)]),head:ft([Se.tube([[0,0,0],[0,.22,.1],[0,.4,.15]],.07,13208911,6),Se.sph(.09,13208911,0,.44,.2,.8,.85,1.4),Se.cone(.05,.12,15918802,0,.41,.33,Math.PI/2+.2),Se.sph(.017,lh,.06,.47,.25),Se.sph(.017,lh,-.06,.47,.25),Se.cone(.03,.12,13208911,.07,.53,.15,-.6),Se.cone(.03,.12,13208911,-.07,.53,.15,-.6),Se.tube([[.03,.5,.18],[.04,.68,.12],[.05,.78,0]],.014,5913124,5),Se.tube([[-.03,.5,.18],[-.04,.68,.12],[-.05,.78,0]],.014,5913124,5)]),leg:ft([Se.leg(.035,.02,.74,13208911),Se.box(.04,.04,.05,5913124,0,-.74,.01)])}}var Xi=new ke,ah=new ke;function ax(n,e,t){let{env:i,rand:s,spawn:r}=t,o=new Bn(n,e.solid,aE(),40),a=new Bn(n,e.solid,lE(),80),l=(E,I,R,k)=>k==="plage"&&R>.15&&R<2.2,c=(E,I)=>Math.hypot(E-r.x,I-r.z),u=[...Zn(i,s,6,(E,I,R,k)=>l(E,I,R,k)&&c(E,I)>8&&c(E,I)<40,700,2e5),...Zn(i,s,12,(E,I,R,k)=>l(E,I,R,k)&&c(E,I)>=40&&c(E,I)<220,700,6e4),...Zn(i,s,12,(E,I,R,k)=>l(E,I,R,k)&&c(E,I)>=220,700,4e4)].map(E=>({x:E.x,z:E.z,hx:E.x,hz:E.z,y:E.h,yaw:s()*Ft,vx:0,vz:0,move:0,wait:s()*3,ph:s()*Ft,state:"alive",deadT:0})),f=Zn(i,s,3,(E,I,R,k)=>k==="savane"&&R>2&&er(i,E,I,12,O=>O>1.2),650,4e4).map(E=>({cx:E.x,cz:E.z,tx:E.x,tz:E.z,flee:0,fx:0,fz:0,members:[]})),p=[];for(let E of f)for(let I=0;I<6;I++){let R=I/6*Ft+s()*.6,k=2.5+s()*6,O={herd:E,ox:Math.cos(R)*k,oz:Math.sin(R)*k,x:E.cx+Math.cos(R)*k,z:E.cz+Math.sin(R)*k,yaw:s()*Ft,speed:0,head:0,graze:s()*6,ph:s()*Ft,stride:s()*Ft,s:.9+s()*.2,vx:0,vz:0,state:"alive",deadT:0,side:1};E.members.push(O),p.push(O)}let v=(E,I,R)=>(E-t.px)**2+(I-t.pz)**2<R*R,m=(E,I)=>i.height(E,I)>-.15,g=(E,I)=>i.height(E,I)>.8,x=300,M=240,y=150;function S(E,I,R){E.flee=4.5+s()*1.5;let k=Math.hypot(E.cx-I,E.cz-R)||1;E.fx=(E.cx-I)/k,E.fz=(E.cz-R)/k}function b(E,I){if(E.deadT+=I,E.state==="dead"&&E.deadT>x&&(E.state="gone",E.deadT=0),E.state==="gone"){let D=E.herd;E.deadT>M&&!v(D.cx,D.cz,80)&&D.flee<=0&&(E.state="alive",E.x=D.cx+E.ox,E.z=D.cz+E.oz,E.speed=0,E.head=0,g(E.x,E.z)||(E.x=D.cx,E.z=D.cz));return}if(!v(E.x,E.z,300))return;let R=Js(E.deadT/.55),k=E.side*(Math.PI/2)*R,O=Math.sin(k)*.88*E.s,H=i.height(E.x,E.z);si(Xi,E.x+O*Math.cos(E.yaw),H+.2*E.s*R,E.z-O*Math.sin(E.yaw),E.yaw,0,k,E.s),a.put("body",Xi),a.put("head",Xi,gn(ah,0,.98,.36,hn(E.head,.9,R),0,0));for(let[D,U,w]of[[.12,.34,.25],[-.12,.34,.05],[.12,-.34,-.2],[-.12,-.34,.1]])a.put("leg",Xi,gn(ah,D,.78,U,w*R,0,0))}function _(E,I){o.begin();for(let R of u){if(R.state!=="alive"){if(R.deadT+=E,R.state==="dead"&&R.deadT>x&&(R.state="gone",R.deadT=0),R.state==="gone"){R.deadT>y&&!v(R.hx,R.hz,30)&&(R.state="alive",R.x=R.hx,R.z=R.hz,R.move=0,R.vx=R.vz=0);continue}let U=Js(R.deadT/.4);si(Xi,R.x,Math.max(R.y,-.1)+.09+.1*Math.sin(U*Math.PI),R.z,R.yaw,0,Math.PI*U,1.7),o.put("body",Xi);continue}let k=R.x-t.px,O=R.z-t.pz,H=Math.hypot(k,O);if(H<4&&R.move<=.3){let U=Math.atan2(k,O);for(let w of[0,.7,-.7,1.4,-1.4,2.1,-2.1]){let T=U+w,C=R.x+Math.sin(T)*3,F=R.z+Math.cos(T)*3;if(m(C,F)){R.vx=Math.sin(T)*3.4,R.vz=Math.cos(T)*3.4,R.move=1.5,R.yaw=T+Math.PI/2;break}}}else if(R.move<=0&&(R.wait-=E,R.wait<=0)){let w=Math.hypot(R.hx-R.x,R.hz-R.z)>3?Math.atan2(R.hx-R.x,R.hz-R.z):s()*Ft;R.vx=Math.sin(w)*1.1,R.vz=Math.cos(w)*1.1,R.move=.5+s()*.6,R.wait=1.5+s()*3.5,R.yaw=w+Math.PI/2}if(R.move<=0&&(R.vx*=.8,R.vz*=.8),R.move>0){R.move-=E;let U=R.x+R.vx*E,w=R.z+R.vz*E;m(U,w)?(R.x=U,R.z=w):R.move=0,H<8&&(R.hx=R.x,R.hz=R.z)}if(R.y=i.height(R.x,R.z),!v(R.x,R.z,140))continue;let D=R.move>0?.025*Math.abs(Math.sin(I*30+R.ph)):0;si(Xi,R.x,Math.max(R.y,-.1)+.09+D,R.z,R.yaw,0,R.move>0?.08*Math.sin(I*30+R.ph):0,1.7),o.put("body",Xi)}o.end()}function A(E,I){for(let R of f){if(R.flee<=0)for(let k of R.members){if(k.state!=="alive")continue;let O=Math.hypot(k.x-t.px,k.z-t.pz);if(O<6||O<25&&t.speed>6){S(R,t.px,t.pz);break}}if(R.flee>0){if(R.flee-=E,R.flee<=0){let k=0,O=0,H=0;for(let D of R.members)D.state==="alive"&&(k+=D.x,O+=D.z,H++);H&&(R.cx=k/H,R.cz=O/H),R.tx=R.cx,R.tz=R.cz;for(let D of R.members)D.state==="alive"&&(D.ox=D.x-R.cx,D.oz=D.z-R.cz)}}else{let k=R.tx-R.cx,O=R.tz-R.cz,H=Math.hypot(k,O);if(H<1)for(let D=0;D<10;D++){let U=s()*Ft,w=10+s()*25,T=R.cx+Math.sin(U)*w,C=R.cz+Math.cos(U)*w;if(g(T,C)&&g((T+R.cx)/2,(C+R.cz)/2)){R.tx=T,R.tz=C;break}}else R.cx+=k/H*.3*E,R.cz+=O/H*.3*E}}a.begin();for(let R of p){let k=R.herd;if(R.state!=="alive"){b(R,E);continue}let O=0,H=0,D=0;if(k.flee>0){let Z=Math.atan2(k.fx,k.fz)+.25*Math.sin(R.ph);for(let J=0;J<8;J++){let ie=R.x+Math.sin(Z)*6,xe=R.z+Math.cos(Z)*6;if(g(ie,xe)&&Math.abs(i.height(ie,xe)-i.height(R.x,R.z))<4)break;Z+=(J%2?-1:1)*.5*(J+1)}D=11,O=Math.sin(Z),H=Math.cos(Z)}else{let Z=k.cx+R.ox,J=k.cz+R.oz,ie=Z-R.x,xe=J-R.z,ze=Math.hypot(ie,xe);ze>.6&&(D=Math.min(1.2,ze*.6),O=ie/ze,H=xe/ze)}if(R.speed=hn(R.speed,D,1-Math.exp(-(D>R.speed?5:3)*E)),R.vx=O*R.speed,R.vz=H*R.speed,R.speed>.05){let Z=R.x+O*R.speed*E,J=R.z+H*R.speed*E;g(Z,J)&&(R.x=Z,R.z=J),(O||H)&&(R.yaw+=Qs(R.yaw,Math.atan2(O,H))*(1-Math.exp(-6*E)))}if(i.colliders)for(let Z of i.colliders(R.x,R.z)){let J=R.x-Z.x,ie=R.z-Z.z,xe=Z.r+uf,ze=J*J+ie*ie;if(ze<xe*xe&&ze>1e-6){let Ce=Math.sqrt(ze);R.x=Z.x+J/Ce*xe,R.z=Z.z+ie/Ce*xe}}let U=Math.hypot(R.x-t.px,R.z-t.pz);R.graze-=E,R.graze<-4&&(R.graze=3+s()*6);let w=U<25&&k.flee<=0,T=R.speed>.6||w?0:R.graze>0?1.9:.15;if(R.head=hn(R.head,T,1-Math.exp(-4*E)),w&&(R.yaw+=Qs(R.yaw,Math.atan2(t.px-R.x,t.pz-R.z))*(1-Math.exp(-1.5*E))*.5),!v(R.x,R.z,300))continue;let C=R.speed>4;R.stride+=E*(C?10:R.speed*4.5);let F=C?.35*Math.abs(Math.sin(R.stride)):0,P=i.height(R.x,R.z);si(Xi,R.x,P+F,R.z,R.yaw,C?.12*Math.cos(R.stride):-.05*R.head,0,R.s),a.put("body",Xi),a.put("head",Xi,gn(ah,0,.98,.36,R.head,0,0));let N=C?.9:Math.min(.5,R.speed*.45),$=Math.sin(R.stride)*N,q=C?[[.12,.34,$],[-.12,.34,$*.9],[.12,-.34,-$],[-.12,-.34,-$*.9]]:[[.12,.34,$],[-.12,.34,-$],[.12,-.34,-$],[-.12,-.34,$]];for(let[Z,J,ie]of q)a.put("leg",Xi,gn(ah,Z,.78,J,ie,0,0))}a.end()}let L={update(E){_(E,t.t),A(E,t.t)},targets(E){for(let I of u)I.state==="alive"&&E.push({id:"crabe",x:I.x,y:I.y,z:I.z,r:6});for(let I of p)I.state==="alive"&&E.push({id:"gazelle",x:I.x,y:i.height(I.x,I.z),z:I.z,r:40})},prey(E,I,R,k){for(let O of u)O.state==="alive"&&Math.abs(O.x-I)<k&&Math.abs(O.z-R)<k&&E.push(L.track({id:"crabe",o:O,src:L}));for(let O of p)O.state==="alive"&&Math.abs(O.x-I)<k&&Math.abs(O.z-R)<k&&E.push(L.track({id:"gazelle",o:O,src:L}))},track(E){let I=E.o;return E.id==="crabe"?(E.x=I.x,E.z=I.z,E.y=Math.max(I.y,-.1)+.12,E.vx=I.move>0?I.vx:0,E.vz=I.move>0?I.vz:0):(E.x=I.x,E.z=I.z,E.y=i.height(I.x,I.z)+(I.state==="alive"?.86*I.s:.25),E.vx=I.state==="alive"?I.vx:0,E.vz=I.state==="alive"?I.vz:0),E.alive=I.state==="alive",E.gone=I.state==="gone",E},kill(E,I,R){return E.state!=="alive"?!1:(E.state="dead",E.deadT=0,E.herd?(E.side=s()<.5?-1:1,E.speed=0,S(E.herd,I,R)):E.move=0,!0)},carcasses(E){for(let I of u)I.state==="dead"&&E.push({id:"crabe",x:I.x,y:I.y,z:I.z,o:I,src:L});for(let I of p)I.state==="dead"&&I.deadT>.4&&E.push({id:"gazelle",x:I.x,y:i.height(I.x,I.z),z:I.z,o:I,src:L})},remove(E){E.state==="dead"&&(E.state="gone",E.deadT=0)},scare(E,I,R){for(let k of f)k.flee>0||k.members.some(O=>O.state==="alive"&&Math.hypot(O.x-E,O.z-I)<R)&&S(k,E,I)}};return L}var lx=[[.25,.55,1],[1,.55,.15],[1,.88,.3],[.98,.98,.95],[.95,.35,.55]];function cE(){return{body:Se.sph(.012,2761760,0,0,0,1,1,5),wing:ft([Se.sph(.06,16777215,.062,0,.02,1,.1,.85),Se.sph(.045,14277081,.045,0,-.04,1,.1,.8)])}}var uE=`
uniform float uTime;
uniform float uFade;
uniform float uScale;
attribute float aPhase;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float b = pow(max(0.0, sin(uTime * (1.3 + fract(aPhase * 7.0) * 1.6) + aPhase * 6.2832)), 3.0);
  vA = (0.15 + 0.85 * b) * uFade;
  gl_PointSize = uScale * (0.45 + 0.55 * b) / max(0.5, -mv.z);
}`,hE=`
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = 1.0 - smoothstep(0.0, 1.0, d);
  a *= a;
  gl_FragColor = vec4(vec3(0.9, 1.0, 0.45) * (a + 0.6 * smoothstep(0.35, 0.0, d)) * vA * 1.8, 1.0);
}`;function cx(n,e,t){let{env:i,rand:s}=t,r=new Bn(n,{body:e.solid,wing:e.thin},cE(),32,!0),o=Array.from({length:14},(M,y)=>({on:!1,ax:0,az:0,ph:s()*Ft,col:lx[y%lx.length],x:0,y:0,z:0})),a=64,l=new Float32Array(a*3),c=new Float32Array(a);for(let M=0;M<a;M++)c[M]=s();let u=new Tt;u.setAttribute("position",new Xt(l,3).setUsage(rs)),u.setAttribute("aPhase",new Xt(c,1));let h={uTime:{value:0},uFade:{value:0},uScale:{value:160}},d=new Ia(u,new lt({uniforms:h,vertexShader:uE,fragmentShader:hE,transparent:!0,depthWrite:!1,blending:ns}));d.frustumCulled=!1,d.renderOrder=3,n.add(d);let f=Array.from({length:a},(M,y)=>({on:!1,ax:0,az:0,h:1,ph:c[y]*Ft,x:0,y:-50,z:0}));function p(M,y,S,b,_){for(let A=0;A<14;A++){let L=s()*Ft,E=y+s()*(S-y),I=t.px+Math.sin(L)*E,R=t.pz+Math.cos(L)*E;if(!(_&&A<9&&i.height(I,R)<2.5)&&er(i,I,R,b,k=>k>.15)){M.ax=I,M.az=R,M.on=!0;return}}M.on=!1}let v=(M,y)=>(M.ax-t.px)**2+(M.az-t.pz)**2>y*y,m=0,g=new ke,x=new ke;return{points:d,setScale(M){h.uScale.value=.55*M},update(M){let y=t.t;r.begin();for(let S of o){if(!t.day){S.on=!1;continue}if((!S.on||v(S,26))&&p(S,4,18,3,!1),!S.on)continue;S.x=S.ax+1.8*Math.sin(y*.6+S.ph),S.z=S.az+1.8*Math.sin(y*.47+S.ph*1.7),S.y=i.height(S.x,S.z)+.9+.5*Math.sin(y*1.1+S.ph)+.12*Math.sin(y*8+S.ph);let b=Math.atan2(1.08*Math.cos(y*.6+S.ph),.846*Math.cos(y*.47+S.ph*1.7)),_=.15+1.15*Math.abs(Math.sin(y*13+S.ph));si(g,S.x,S.y,S.z,b,.2,0,2.2),r.put("body",g),r.put("wing",g,gn(x,.01,0,0,0,0,_),S.col),r.put("wing",g,gn(x,-.01,0,0,0,0,-_,-1,1,1),S.col)}if(r.end(),m+=((t.day?0:1)-m)*Math.min(1,M*.8),h.uFade.value=m,h.uTime.value=y,m<.01){for(let S of f)S.on=!1;d.visible=!1;return}d.visible=!0;for(let S=0;S<a;S++){let b=f[S];(!b.on||v(b,32))&&(p(b,3,24,2,!0),b.h=.4+s()*2.2),b.on?(b.x=b.ax+1.2*Math.sin(y*.21+b.ph),b.z=b.az+1.2*Math.cos(y*.17+b.ph*1.3),b.y=i.height(b.x,b.z)+b.h+.3*Math.sin(y*.5+b.ph)):b.y=-50,l[S*3]=b.x,l[S*3+1]=b.y,l[S*3+2]=b.z}u.attributes.position.needsUpdate=!0},targets(M){for(let y of o)y.on&&t.day&&M.push({id:"papillon",x:y.x,y:y.y,z:y.z,r:7});if(m>.3)for(let y of f)y.on&&M.push({id:"luciole",x:y.x,y:y.y,z:y.z,r:8})}}}function ux(n,e){let t=new Dt;t.name="fauna",n.add(t);let i={solid:On(),thin:On({doubleSide:!0}),bright:On({emissive:.45})},s={env:e,rand:ht(23508),spawn:Wo(e.height),spray:null,t:0,tod:.5,day:!0,px:0,py:0,pz:0,speed:0};s.spray=nx(t,i.bright);let r=ix(t,i,s),o=ox(t,i,s),a=ax(t,i,s),l=cx(t,i,s),c=[r,o,a,l],u=null;return{group:t,force(h){o.force(h)},resize(h,d){l.setScale(h/(2*Math.tan(d*Math.PI/360)))},update(h,d,f,p){if(u&&h>0){let v=Math.hypot(f[0]-u[0],f[2]-u[2])/h;s.speed+=((v>30?0:v)-s.speed)*(1-Math.exp(-10*h))}u=[f[0],f[1],f[2]],s.px=f[0],s.py=f[1],s.pz=f[2],s.t=d,s.tod=p,s.day=tx(p);for(let v of c)v.update(h);s.spray.update(h)},targets(){let h=[];for(let d of c)d.targets(h);return h},prey(h,d,f){let p=[];return a.prey(p,h,d,f),o.prey(p,h,d,f),p},track:h=>h.src.track(h),kill:(h,d,f)=>h.src.kill(h.o,d,f),carcasses(){let h=[];return a.carcasses(h),h},remove:h=>h.src.remove(h.o),splash(h,d,f,p=.5){s.spray.splash(h,d,f,p)},scare(h,d,f=14){a.scare(h,d,f),o.scare(h,d,f)}}}var hx=`
varying vec3 vWorld;
varying vec2 vUv;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,dE=`
${zt}
uniform vec3 uCenter;
uniform float uR;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uImpact; // x, z, strength of the foam where the waterfall lands
varying vec3 vWorld;
void main() {
  float d = length(vWorld.xz - uCenter.xz) / uR;
  float depth = 1.0 - smoothstep(0.15, 1.0, d);
  vec2 rp = vWorld.xz * 0.9;
  float n1 = vnoise(rp + vec2(uTime * 0.35, uTime * 0.2));
  float n2 = vnoise(rp * 1.9 - vec2(uTime * 0.25, -uTime * 0.4));
  vec3 nrm = normalize(vec3((n1 - 0.5) * 0.45, 1.0, (n2 - 0.5) * 0.45));
  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(nrm, V), 0.0), 4.0);
  vec3 col = mix(uShallow, uDeep, depth) * (uAmbient * 0.75 + uSunColor * 0.45);
  col = mix(col, mix(uHorizon, uSkyTop, 0.4) * (0.35 + 0.65 * (1.0 - uNight)), fres * 0.55);
  vec3 H = normalize(uSunDir + V);
  col += uSunColor * pow(max(dot(nrm, H), 0.0), 140.0) * 0.8 * (1.0 - uNight);
  float di = length(vWorld.xz - uImpact.xy);
  float foam = uImpact.z * (1.0 - smoothstep(0.6, 4.5, di))
    * smoothstep(0.3, 0.6, vnoise(vWorld.xz * 2.4 + vec2(0.0, uTime * 1.6)) + 0.35 * (1.0 - di / 4.5));
  foam += smoothstep(0.86, 1.0, d) * 0.4 * smoothstep(0.45, 0.7, n1);
  foam = clamp(foam, 0.0, 1.0);
  col = mix(col, vec3(0.96) * (uAmbient * 0.6 + uSunColor * 0.5), foam);
  float alpha = max(mix(0.6, 0.9, depth), max(foam, fres));
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), alpha);
}`;function zf(n,e,t,i=null){let s=new lt({uniforms:{...Be,uCenter:{value:new V(n.x,n.level,n.z)},uR:{value:n.r},uShallow:{value:new ut(...e)},uDeep:{value:new ut(...t)},uImpact:{value:new V(i?i.x:0,i?i.z:0,i?1:0)}},vertexShader:hx,fragmentShader:dE,transparent:!0,depthWrite:!1}),r=new gt(new Gs(n.r+2,40).rotateX(-Math.PI/2),s);return r.position.set(n.x,n.level,n.z),r.renderOrder=1,r}var fE=`
attribute float aLen;
attribute float aFall;
varying vec3 vWorld;
varying vec2 vUv;
varying float vLen;
varying float vFall;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vUv = uv;
  vLen = aLen;
  vFall = aFall;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,pE=`
${zt}
varying vec3 vWorld;
varying vec2 vUv;
varying float vLen;
varying float vFall;
void main() {
  float edge = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
  float s = vLen * 0.32 - uTime * mix(1.2, 2.4, vFall);
  float w = smoothstep(0.32, 0.78, vnoise(vec2(vUv.x * 13.0, s)) * 0.6 + vnoise(vec2(vUv.x * 29.0 + 7.0, s * 1.7)) * 0.45);
  w *= mix(0.35, 1.0, vFall);
  vec3 water = mix(vec3(0.3, 0.62, 0.68), vec3(0.5, 0.76, 0.84), vFall);
  vec3 c = mix(water, vec3(1.0), w) * (uAmbient * 0.8 + uSunColor * 0.5);
  float a = edge * mix(0.42 + 0.35 * w, 0.5 + 0.45 * w, vFall);
  gl_FragColor = vec4(applyFog(c, length(vWorld - cameraPosition)), a);
}`;function dx(n){let e=n.length,t=[],i=[],s=[],r=[],o=[],a=0;for(let u=0;u<e;u++){let h=n[u],d=n[Math.min(e-1,u+1)],f=n[Math.max(0,u-1)];u>0&&(a+=Math.hypot(h.x-f.x,h.y-f.y,h.z-f.z));let p=d.x-f.x,v=d.z-f.z,m=Math.hypot(p,v)||1;p/=m,v/=m;for(let g=0;g<=2;g++){let x=g/2,M=(x-.5)*h.w;t.push(h.x-v*M,h.y+(g===1?.12:0),h.z+p*M),i.push(x,u/(e-1)),s.push(a),r.push(h.fall?1:0)}}for(let u=0;u<e-1;u++)for(let h=0;h<2;h++){let d=u*3+h,f=d+3;o.push(d,f,d+1,d+1,f,f+1)}let l=new Tt;l.setAttribute("position",new Xe(t,3)),l.setAttribute("uv",new Xe(i,2)),l.setAttribute("aLen",new Xe(s,1)),l.setAttribute("aFall",new Xe(r,1)),l.setIndex(o),l.computeBoundingSphere();let c=new gt(l,new lt({uniforms:Be,vertexShader:fE,fragmentShader:pE,transparent:!0,depthWrite:!1,side:fn}));return c.renderOrder=2,c}var mE=`
${zt}
varying vec3 vWorld;
// Distance to the nearest plate edge (small on a seam) and the plate's random id.
vec2 plates(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    float h = hash12(i + g);
    vec2 o = g + 0.5 + 0.4 * vec2(sin(uTime * 0.11 + h * 40.0), cos(uTime * 0.09 + h * 23.0)) - f;
    float d = dot(o, o);
    if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d;
  }
  return vec2(sqrt(d2) - sqrt(d1), id);
}
void main() {
  vec2 p = vWorld.xz;
  vec2 drift = vec2(uTime * 0.05, uTime * 0.03);
  vec2 warp = vec2(vnoise(p * 0.07 + drift), vnoise(p * 0.07 + 5.2 - drift)) - 0.5;
  vec2 pl = plates(p * 0.2 + warp * 2.2 + drift);
  float seam = 1.0 - smoothstep(0.02, (0.07 + 0.1 * vnoise(p * 0.3)) * (1.0 + uErupt), pl.x);
  // Wide open pools of molten lava between the plates.
  float molten = smoothstep(0.62, 0.8, vnoise(p * 0.09 - drift * 0.7));
  seam = max(seam, molten);
  float n = vnoise(p * 0.6 - uTime * 0.07);
  vec3 crust = mix(vec3(0.1, 0.035, 0.03), vec3(0.28, 0.08, 0.035), vnoise(p * 1.3) * 0.7 + pl.y * 0.3);
  // Plates thin out and glow toward their edges.
  float warm = smoothstep(0.35, 0.0, pl.x) * 0.5 + smoothstep(0.7, 1.0, vnoise(p * 0.12 + uTime * 0.02)) * 0.6;
  // Bubbles: each cell of a coarse grid holds one that swells, then bursts.
  vec2 bc = floor(p * 0.22), bf = fract(p * 0.22) - 0.5;
  float bh = hash12(bc + 3.1), cyc = fract(uTime / (3.0 + bh * 4.0) + bh);
  vec2 bo = (vec2(hash12(bc + 7.7), hash12(bc + 1.3)) - 0.5) * 0.5;
  float br = length(bf - bo), grow = smoothstep(0.0, 0.85, cyc) * 0.22;
  float dome = (1.0 - smoothstep(grow * 0.6, grow, br)) * step(cyc, 0.88) * step(0.4, bh);
  float burst = smoothstep(0.88, 0.9, cyc) * (1.0 - smoothstep(0.9, 1.0, cyc)) * (1.0 - smoothstep(0.0, 0.28, abs(br - (cyc - 0.88) * 2.4))) * step(0.4, bh);
  float pulse = 0.78 + 0.22 * sin(uTime * 1.3 + n * 9.0);
  vec3 hot = mix(vec3(1.0, 0.33, 0.05), vec3(1.0, 0.84, 0.38), clamp(seam * pulse + burst + uErupt * 0.4, 0.0, 1.0));
  float heat = clamp(max(seam, warm * 0.75) + dome * 0.55 + burst + uErupt * 0.35, 0.0, 1.0);
  vec3 col = mix(crust, hot, heat) * (1.0 + 0.4 * uErupt);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), 1.0);
}`;function fx(n,e,t,i){let s=new gt(new Gs(i,40).rotateX(-Math.PI/2),new lt({uniforms:Be,vertexShader:hx,fragmentShader:mE}));return s.position.set(n,e,t),s}var gE=`
uniform float uIn;
uniform float uOut;
varying float vR;
varying float vAng;
varying vec3 vWorld;
void main() {
  vR = (length(position.xy) - uIn) / (uOut - uIn);
  vAng = atan(position.y, position.x);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,xE=`
uniform float uVis;
varying float vR;
varying float vAng;
varying vec3 vWorld;
vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
void main() {
  vec3 c = hue((1.0 - vR) * 0.78);
  float a = sin(3.14159 * vR) * uVis * smoothstep(0.1, 0.55, vAng) * smoothstep(0.1, 0.55, 3.14159 - vAng);
  gl_FragColor = vec4(c * a * 0.4, 1.0);
}`;function px(n,e,t,i,s=6.4,r=7.6){let o={uIn:{value:s},uOut:{value:r},uVis:{value:0}},a=new gt(new Br(s,r,48,1,0,Math.PI),new lt({uniforms:o,vertexShader:gE,fragmentShader:xE,transparent:!0,depthWrite:!1,blending:ns,side:fn}));return a.position.set(n,e,t),a.rotation.y=i,a.renderOrder=3,a.userData.uniforms=o,a}var vE=`
${zt}
attribute vec3 aOrigin;
attribute vec4 aP;   // life (s), rise (m), spread (m), size (m)
attribute vec4 aC;   // rgb, alpha
attribute float aSeed;
varying vec2 vUv;
varying float vA;
varying vec3 vCol;
varying vec3 vWorld;
void main() {
  float cyc = uTime / aP.x + aSeed;
  float age = fract(cyc), k = floor(cyc);
  vec2 j = vec2(hash12(vec2(aSeed * 91.0, k)), hash12(vec2(k, aSeed * 37.0))) - 0.5;
  vec3 c = aOrigin + vec3(j.x, 0.0, j.y) * aP.z * (0.5 + age)
    + vec3(uWind.x, 0.0, uWind.y) * age * age * aP.y * 0.45 + vec3(0.0, aP.y * age, 0.0);
  float s = aP.w * (0.45 + age * 1.2);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 wp = c + (right * position.x + up * position.y) * s;
  vA = aC.a * smoothstep(0.0, 0.15, age) * (1.0 - smoothstep(0.5, 1.0, age));
  vCol = aC.rgb;
  vUv = uv;
  vWorld = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,yE=`
${zt}
varying vec2 vUv;
varying float vA;
varying vec3 vCol;
varying vec3 vWorld;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = (1.0 - smoothstep(0.25, 1.0, d)) * vA * (0.75 + 0.25 * vnoise(vUv * 5.0 + vWorld.xz * 0.1));
  if (a < 0.004) discard;
  vec3 col = vCol * (uAmbient * 0.85 + uSunColor * 0.45);
  if (uLava.w > 0.0) {
    float lg = exp(-max(0.0, length(vWorld - uLava.xyz) - uLava.w) / 28.0);
    // The plume over the crater is lit from below by the lava, its belly glowing high into the night.
    float column = 1.0 - smoothstep(25.0, 60.0, length(vWorld.xz - uLava.xz));
    lg = max(lg, column * exp(-max(0.0, vWorld.y - uLava.y) / (55.0 + 50.0 * uErupt)));
    col += vec3(1.0, 0.4, 0.12) * lg * (0.25 + 0.75 * uNight + 0.8 * uErupt) * 0.7;
  }
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), a);
}`;function mx(n){let e=n.reduce((u,h)=>u+h.n,0),t=new Pn(1,1),i=new Xs;i.index=t.index,i.setAttribute("position",t.attributes.position),i.setAttribute("uv",t.attributes.uv);let s=new Float32Array(e*3),r=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e),l=0;for(let u of n)for(let h=0;h<u.n;h++,l++)s.set([u.x,u.y,u.z],l*3),r.set([u.life*(.85+.3*(h*.618%1)),u.rise,u.spread,u.size],l*4),o.set([...u.color,u.alpha],l*4),a[l]=h/u.n+h*.381%1*.05;i.setAttribute("aOrigin",new Yt(s,3)),i.setAttribute("aP",new Yt(r,4)),i.setAttribute("aC",new Yt(o,4)),i.setAttribute("aSeed",new Yt(a,1)),i.instanceCount=e;let c=new gt(i,new lt({uniforms:Be,vertexShader:vE,fragmentShader:yE,transparent:!0,depthWrite:!1}));return c.frustumCulled=!1,c.renderOrder=4,c}var gx=new ke,xx=new Rt,vx=new mi,ME=new V,_E=new V,kn=Math.PI*2,uh=class{constructor(e){this.solid=[],this.thin=[],this.colliders=[],this.puffs=[],this.extra=[],this.rand=ht(e)}add(e,t,i,s,r,o=0,a=0,l=0,c=1,u=c,h=c,d=!1){vx.set(a,o,l,"YXZ"),xx.setFromEuler(vx),gx.compose(ME.set(i,s,r),xx,_E.set(c,u,h));let f=tt(e,t).applyMatrix4(gx);return(d?this.thin:this.solid).push(f),f}block(e,t,i,s=!1,r=0){this.colliders.push(r>0?{x:e,z:t,r:i,sea:s,h:r}:{x:e,z:t,r:i,sea:s})}build(e){let t=new Dt;this.solid.length&&t.add(new gt(qu(ft(this.solid),.07,7),e.solid)),this.thin.length&&t.add(new gt(ft(this.thin),e.thin));for(let i of this.extra)t.add(i);return t}};function ia(n,e=1){let t=new Un(1,e),i=t.attributes.position,s=n*1.7;for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r),c=1+.2*Math.sin(o*3.9+s)*Math.cos(l*3.3-s)+.1*Math.sin(a*5.1+s*2);i.setXYZ(r,o*c,a*c,l*c)}return t.computeVertexNormals(),t}function bE(n){let e=new Un(1,1),t=e.attributes.position,i=n*2.3;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s),l=(o+1)/2,c=(1-.72*l)*(1+.28*Math.sin(r*4.7+i)*Math.cos(a*3.9-i)+.18*Math.sin(o*6.3+i*1.7));t.setXYZ(s,r*c+.25*l*l*Math.sin(i),o,a*c+.25*l*l*Math.cos(i))}return e.computeVertexNormals(),e}function SE(n,e,t,i,s,r){let o=n.rand,a=Math.min(e(t,i),-1)-1,l=(r-a)/2;n.add(ia(Math.floor(o()*50)),5920336,t,a+l,i,o()*kn,(o()-.5)*.2,(o()-.5)*.2,s,l,s*.85)}function Ml(n,e,t,i,s,r=9077880,o=.65,a=.35){let l=n.rand;n.add(ia(Math.floor(l()*50)),r,t,e(t,i)-s*a*o,i,l()*kn,(l()-.5)*.3,(l()-.5)*.3,s*(.9+l()*.3),s*o,s)}var Is=(n,e,t,i=10)=>new _t(n,e,t,i),tr=(n,e,t)=>new xt(n,e,t),Kr=(n,e=10)=>new Jt(n,e,Math.max(6,Math.round(e*.7))),Sl=(n,e,t=32,i=kn)=>new Oi(n,e,6,t,i);function yx(n,e,t,i){let s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r),a=s/o,l=r/o,c=t.r+3;for(let x=t.r+3;x<o+6;x+=.5)if(e(t.x+a*(x+1),t.z+l*(x+1))-e(t.x+a*x,t.z+l*x)<1.2){c=x;break}let u=[];for(let x=c+14;x>c;x-=1){let M=t.x+a*x,y=t.z+l*x;u.push({x:M,y:e(M,y)+.14,z:y,w:1.8+(c+14-x)*.07,fall:x<c+1.5})}let h=t.x+a*c,d=t.z+l*c,f=e(h,d)+.2,p=6.2,v={x:h,z:d,d:c};for(let x=0;x<=26;x++){let M=x*.075,y=p*M,S=f-.5*9.8*M*M,b=h-a*y,_=d-l*y;if(u.push({x:b,y:Math.max(S,t.level-.3),z:_,w:3.4+y*.22,fall:!0}),v={x:b,z:_,d:c-y},S<t.level-.3)break}let m=-l,g=a;for(let x of[-1,1])Ml(n,e,h+m*x*3.4,d+g*x*3.4,1.8,7304552,.9,.4),Ml(n,e,h+m*x*4.6-a*.8,d+g*x*4.6-l*.8,1.2,7304552,.9,.4);for(let x=0;x<9;x++){let M=Math.atan2(l,a)+.75+x*((kn-1.5)/8),y=t.r+1.6+n.rand()*1.2,S=t.x+Math.cos(M)*y,b=t.z+Math.sin(M)*y,_=.7+n.rand()*.9;Ml(n,e,S,b,_,x%2?8225396:7042150,.7,.4),_>1&&n.block(S,b,_*.9,!1,_*.45)}return n.add(Sl(t.r+.15,.6,40),6254674,t.x,t.level-.05,t.z,0,Math.PI/2,0,1,1,.45),n.puffs.push({x:v.x,y:t.level+.3,z:v.z,n:16,life:3.2,rise:3.5,spread:4.5,size:3.2,color:[.95,.97,1],alpha:.32}),n.puffs.push({x:(h+v.x)/2,y:t.level+5,z:(d+v.z)/2,n:6,life:4,rise:2.5,spread:3,size:2.6,color:[.95,.97,1],alpha:.18}),{path:u,impact:v,dir:[a,l]}}function Mx(n,e,t){let i=Math.hypot(t.x,t.z),s=t.x/i,r=t.z/i,o=-r,a=s,l=(h,d)=>[t.x+s*h+o*d,t.z+r*h+a*d];for(let[h,d,f,p]of[[44,46,4.5,6],[52,38,3.2,8.5],[40,57,2.6,3.5],[50,-56,3.4,4.5],[56,-48,2.2,7]]){let[v,m]=l(h,d);e(v,m)<0?SE(n,e,v,m,f,p):Ml(n,e,v,m,f,5920336,p/f,.2),n.block(v,m,f*.85,!0)}let[c,u]=l(-6,8);n.add(Is(.22,.3,4.2,7),11049604,c,e(c,u)+.15,u,.9,0,Math.PI/2-.05),n.add(Is(.08,.12,1.4,5),11049604,c+1.2,e(c,u)+.4,u-.6,.2,.6,.9);for(let h=0;h<16;h++){let[d,f]=l(-12+n.rand()*14,-16+n.rand()*32),p=n.rand()<.5;n.add(new li(.09,.16,6),p?15906992:16051680,d,e(d,f)+.04,f,n.rand()*kn,Math.PI/2-.3,0)}}function wE(n,e,t){let i=[{a:Math.atan2(e.z-n.z,e.x-n.x),w:.36}];for(let s of t)i.push({a:s.a,w:(s.w0+3)/n.craterRadius});return i}var EE=(n,e)=>e.some(t=>Math.abs(Math.atan2(Math.sin(n-t.a),Math.cos(n-t.a)))<t.w);function _x(n,e,t,i,s,r,o={}){let{flows:a=[],fumaroles:l=[]}=o,c=t.x-i.x,u=t.z-i.z,h=Math.hypot(c,u),d=c/h,f=u/h,p=t.x+d*2.5,v=t.z+f*2.5,g=e(p,v)-.1;for(let b=0;b<6;b++){let _=.75-b*.1,A=.32-b*.02;n.add(ia(b+3,1),b%2?7234138:6116430,p+(n.rand()-.5)*.12,g+A*.5,v+(n.rand()-.5)*.12,n.rand()*kn,0,0,_,A,_*.9),g+=A*.9}n.block(p,v,.9);for(let b=0;b<7;b++){let _=Math.atan2(f,d)+(n.rand()-.5)*1.6,A=6+n.rand()*9;Ml(n,e,t.x+Math.cos(_)*A,t.z+Math.sin(_)*A,.5+n.rand()*.8,5980216,.7,.4)}let x=wE(i,t,a),M=[],y=i.craterRadius,S=[4011318,5914680,7030324,4866625];for(let b=0;b<46;b++){let _=b/46*kn+(n.rand()-.5)*.05,A=3+n.rand()*6,L=1.1+n.rand()*1.3,E=y+(n.rand()-.35)*4.5;if(EE(_,x)){n.rand(),n.rand();continue}let I=i.x+Math.cos(_)*E,R=i.z+Math.sin(_)*E,k=e(I,R)-.8,O=.12+n.rand()*.18,H=-_+Math.PI/2;n.add(bE(10+b),S[b%4],I,k+A*.5,R,H,O,(n.rand()-.5)*.2,L,A*.5,L*.8),A>5&&n.add(ia(60+b,0),S[(b+1)%4],I+Math.cos(_+1.6)*L,k+A*.22,R+Math.sin(_+1.6)*L,H,O*.5,0,L*.7,A*.24,L*.6),M.push({x:I,z:R,r:L*.85,h:A}),A>4&&n.block(I,R,L*.85)}n.puffs.push({x:i.x,y:s+1,z:i.z,n:40,life:22,rise:170,spread:22,size:28,color:[.6,.58,.57],alpha:.5}),n.puffs.push({x:i.x,y:s+2,z:i.z,n:16,life:14,rise:95,spread:12,size:20,color:[.36,.34,.34],alpha:.45});for(let b of l){let _=e(b.x,b.z);n.puffs.push({x:b.x,y:_+.2,z:b.z,n:7,life:4.5,rise:9,spread:1.4,size:3.2,color:[.97,.95,.8],alpha:.32});for(let A=0;A<5;A++){let L=n.rand()*kn,E=.6+n.rand()*2.2,I=b.x+Math.cos(L)*E,R=b.z+Math.sin(L)*E,k=.18+n.rand()*.3;n.add(new Wa(1,0),A%2?15257664:14267690,I,e(I,R)+k*.4,R,n.rand()*kn,n.rand()*.6,0,k,k*1.6,k)}}return M}var _l=[6,4.5,3],ch=.45,bx=1.2,bl=7.2;function Nf(n,e,t,i){let s=t-n.x,r=i-n.z;if(Math.abs(s)>9||Math.abs(r)>9)return-1/0;let o=Math.cos(e),a=Math.sin(e),l=o*s-a*r,c=a*s+o*r,u=Math.max(Math.abs(l),Math.abs(c)),h=0;for(let f of _l)u<f&&h++;let d=h?n.level+ch*h:-1/0;if(Math.abs(l)<bx&&c>0&&c<bl){let f=(bl-_l[2])/9,p=Math.min(9,Math.ceil((bl-c)/f));d=Math.max(d,n.level+.15*p)}return d}function Sx(n,e,t,i){let s=Math.cos(i),r=Math.sin(i),o=(x,M)=>[t.x+s*x+r*M,t.z-r*x+s*M],a=9277312,l=7304037,c=5798460;_l.forEach((x,M)=>{let y=t.level+ch*(M+1),S=ch+1.2;n.add(tr(x*2,S,x*2),M%2?l:a,t.x,y-S/2,t.z,i);for(let b=0;b<5;b++){let _=n.rand()*4,A=(n.rand()-.5)*x*1.6,[L,E]=_<1?[A,x]:_<2?[A,-x]:_<3?[x,A]:[-x,A],[I,R]=o(L,E);n.add(Kr(.8,8),c,I,y-.05,R,n.rand()*kn,0,0,1.1+n.rand(),.25,.8)}});let u=(bl-_l[2])/9;for(let x=1;x<=9;x++){let M=bl-(x-1)*u,y=_l[2],S=t.level+.15*x,b=.15*x+1,[_,A]=o(0,(M+y)/2);n.add(tr(bx*2,b,M-y),x%2?a:l,_,S-b/2,A,i)}let h=[[-3.8,-3.8,3.4],[3.8,-3.8,1.6],[-3.8,3.8,3.4],[3.8,3.8,2.3],[-2.5,6.6,3],[2.5,6.6,1.2]];for(let[x,M,y]of h){let[S,b]=o(x,M),_=Math.max(e(S,b),Nf(t,i,S,b));if(n.add(Is(.42,.48,y,10),a,S,_+y/2,b),n.add(tr(1.15,.3,1.15),l,S,_+.15,b,i),y>3){n.add(tr(1.2,.35,1.2),l,S,_+y+.17,b,i);let A=new ts([new V(.6,0,0),new V(.55,-y*.4,.2),new V(.5,-y*.85,-.1)]);n.add(new vs(A,8,.06,5),4155946,S,_+y+.1,b,n.rand()*kn),n.add(Kr(.35,8),c,S,_+y+.4,b,0,0,0,1.6,.4,1.6)}else n.add(Is(.38,.42,.5,7),a,S+.2,_+y+.1,b,0,.5,.3);n.block(S,b,.6)}let[d,f]=o(8.6,-2.5),p=e(d,f);n.add(Is(.42,.42,2.6,10),a,d,p+.3,f,i+.3,0,Math.PI/2);let[v,m]=o(9.2,.6);n.add(Is(.42,.42,1.8,10),l,v,e(v,m)+.3,m,i+.8,0,Math.PI/2-.1),n.block(d,f,1.1,!1,.8),n.block(v,m,.8,!1,.75);let g=t.level+ch*3;n.add(tr(1.6,.9,1),l,t.x,g+.45,t.z,i),n.add(tr(1.9,.18,1.25),a,t.x,g+.98,t.z,i),n.add(Kr(.22,10),14267210,t.x,g+1.25,t.z),n.block(t.x,t.z,.9)}function wx(n,e,t,i){let s=e(t.x,t.z);for(let r=0;r<8;r++){let o=r*(kn/8)+n.rand()*.35,a=2.5+n.rand()*2.5,l=[];for(let f=0;f<=5;f++){let p=f/5,v=i*.8+a*p,m=t.x+Math.cos(o+p*.15)*v,g=t.z+Math.sin(o+p*.15)*v;l.push(new V(m,Math.max(e(m,g),s-1)+1.3*(1-p)**1.6-.15*p,g))}let c=new ts(l),u=new vs(c,10,1,6),h=u.attributes.position,d=new V;for(let f=0;f<h.count;f++){let p=Math.floor(f/7)/10;c.getPointAt(p,d);let v=.75*(1-p)+.12;h.setXYZ(f,d.x+(h.getX(f)-d.x)*v,d.y+(h.getY(f)-d.y)*v*1.3,d.z+(h.getZ(f)-d.z)*v)}u.computeVertexNormals(),n.add(u,9402988,0,0,0)}for(let r=0;r<8;r++){let o=r*(kn/8)+.3,a=i+6.5,l=t.x+Math.cos(o)*a,c=t.z+Math.sin(o)*a;n.add(ia(r,1),10129794,l,e(l,c)+.1,c,o,0,0,.75,.32,.6)}for(let r=0;r<12;r++){let o=n.rand()*kn,a=i+.8+n.rand()*5,l=t.x+Math.cos(o)*a,c=t.z+Math.sin(o)*a;n.add(Kr(.16,7),9080666,l,e(l,c)+.12,c,o,0,0,1,.8,1.6)}}function Ex(n,e,t){let i=Math.hypot(t.x,t.z),s=t.x/i,r=t.z/i,o=t.x+s*3,a=t.z+r*3,l=Math.atan2(s,r)+1.1,c=.38,u=Math.sin(l),h=Math.cos(l),d=Math.max(e(o,a),-.4)+1.3,f=new Jt(1,20,10,0,kn,Math.PI/2,Math.PI/2);n.add(f,7031347,o,d,a,l,.04,c,2.5,2.3,7.6,!0),n.add(Sl(1,.05,40).rotateX(Math.PI/2),5191204,o,d,a,l,.04,c,2.5,1,7.6),n.add(tr(3.6,.14,3.2),8018494,o-u*4.6,d-.1,a-h*4.6,l,.04,c),n.add(tr(.9,.9,.7),5913896,o-u*5.2,d+.4,a-h*5.2,l,.04,c);for(let S=0;S<4;S++){let b=3.2+S*.9,_=o+u*b,A=a+h*b,L=2.5*Math.sqrt(Math.max(.05,1-(b/7.6)**2));n.add(Sl(L,.09,12,Math.PI),5913896,_,d+.1,A,l,0,Math.PI+c,.97,.9,1)}let p=o-u*1+Math.cos(l)*.6,v=a-h*1-Math.sin(l)*.6;n.add(Is(.16,.22,5.2,8),6177584,p,d+2,v,l,0,c-.15),n.add(Is(.09,.09,3.2,6),6177584,p-Math.cos(l)*.55,d+3.9,v+Math.sin(l)*.55,l,Math.PI/2,c-.15);let m=new Io([new be(-1.5,0),new be(1.5,0),new be(1.1,-1.2),new be(.4,-.8),new be(.1,-2.1),new be(-.5,-1.4),new be(-1.3,-1.9)]),g=new Xa(m),x=g.attributes.position;for(let S=0;S<x.count;S++)x.setZ(S,.3*Math.sin(x.getX(S)*1.8)-.15*x.getY(S));g.computeVertexNormals(),n.add(g,15655880,p-Math.cos(l)*.55,d+3.85,v+Math.sin(l)*.55,l-Math.PI/2,.05,0,1,1,1,!0);for(let[S,b,_]of[[-6,4.5,1],[-2,5.5,0],[3,-4.6,1],[-9,1.5,0]]){let A=o+u*S+Math.cos(l)*b,L=a+h*S-Math.sin(l)*b,E=e(A,L);n.add(Is(.42,.42,1.1,10),8017206,A,E+(_?.38:.5),L,n.rand()*kn,0,_?Math.PI/2:0),n.add(Is(.45,.45,.08,10),4012598,A,E+(_?.38:.75),L,0,0,_?Math.PI/2:0),n.block(A,L,.6,!1,_?.85:1.1)}let M=o+u*-4+Math.cos(l)*-4,y=a+h*-4-Math.sin(l)*-4;n.add(tr(1.1,.8,.9),9399109,M,e(M,y)+.32,y,.4,0,.12),n.block(M,y,.7,!1,.8);for(let S=-6;S<=6;S+=3)n.block(o+u*S,a+h*S,2.1*Math.sqrt(1-(S/8)**2))}function Tx(n,e,t){let i=Math.hypot(t.x,t.z),s=t.x/i,r=t.z/i,o=-r,a=s,l=(h,d)=>[t.x+s*h+o*d,t.z+r*h+a*d];for(let[h,d,f,p]of[[64,-18,16,5],[80,14,22,6],[92,-32,11,4]]){let[v,m]=l(h,d),g=e(v,m)-1,x=f-g,M=Math.ceil(x/4.5);for(let y=0;y<M;y++){let S=y/M,b=p*(1.15-S*.35);n.add(ia(y+h,1),y%2?7825757:6970964,v+(n.rand()-.5)*.5,g+(y+.5)*(x/M),m+(n.rand()-.5)*.5,n.rand()*kn,0,0,b,x/M*.95,b*.9)}n.add(Kr(1,10),15855592,v,f+.2,m,0,0,0,p*.75,.9,p*.7),n.block(v,m,p*.95,!0)}let[c,u]=l(72,42);n.add(new Oi(8,2.6,7,18,Math.PI),7299671,c,-3,u,Math.atan2(-a,o),0,0,1,1.25,1),n.block(c+o*8,u+a*8,3,!0),n.block(c-o*8,u-a*8,3,!0);for(let h=0;h<6;h++){let[d,f]=l(16+n.rand()*18,(n.rand()-.5)*30),p=e(d,f);if(!(p<5)){n.add(Sl(.32,.12,12),9073488,d,p+.06,f,0,Math.PI/2,0);for(let v=0;v<2;v++)n.add(Kr(.09,7),16184040,d+(v-.5)*.14,p+.1,f,0,0,0,1,.8,1.25)}}}function Ax(n,e,t){for(let i of t){n.add(Sl(i.r+.2,.6,32),14271392,i.x,i.level-.02,i.z,0,Math.PI/2,0,1,1,.42),n.puffs.push({x:i.x,y:i.level+.2,z:i.z,n:12,life:5,rise:6,spread:i.r*.9,size:3,color:[.97,.97,.95],alpha:.4});for(let s=0;s<7;s++){let r=n.rand()*kn,o=i.r+1.8+n.rand()*2.5,a=i.x+Math.cos(r)*o,l=i.z+Math.sin(r)*o;n.add(Kr(.6,8),n.rand()<.5?14861898:13609290,a,e(a,l)+.02,l,r,0,0,1+n.rand(),.12,.8)}}}var TE=[["cascade","La Cascade",40],["crique","La Crique cach\xE9e",45],["cratere","Le Bord du crat\xE8re",35],["ruines","Les Ruines de la jungle",35],["baobabgeant","Le Baobab g\xE9ant",30],["epave","L\u2019\xC9pave",35],["pointe","La Pointe aux oiseaux",40],["sources","Les Sources chaudes",35]],wl=TE.map(([n,e,t])=>({id:n,name:e,r:t,x:Yn[n].x,z:Yn[n].z}));var Rx=Math.hypot(Yn.crique.x,Yn.crique.z),sa={x:Yn.crique.x*(1+34/Rx),z:Yn.crique.z*(1+34/Rx),r:52},Cx=.5,AE=3.4;function Ix(n){let e=(S,b)=>$t(n,S,b),t=new Dt;t.name="landmarks";let i={solid:On(),thin:On({doubleSide:!0})},s=[],r=[],o=(S,b,_)=>{let A=new uh(b),L=_(A),E=A.build(i);return E.name=S,t.add(E),s.push(...A.colliders),r.push(...A.puffs),{g:E,out:L}},a=Yn,c=(S=>Bi.find(b=>b.id===S))("cascade"),{g:u,out:h}=o("cascade",11,S=>yx(S,e,c,Ss));u.add(dx(h.path)),u.add(zf(c,[.36,.72,.62],[.05,.32,.38],h.impact));let d=px(h.impact.x,c.level-.8,h.impact.z,Math.atan2(-h.dir[0],-h.dir[1]));u.add(d),o("crique",12,S=>Mx(S,e,a.crique)),Be.uCove.value.set(sa.x,sa.z,sa.r,1);let f=ul(),{g:p,out:v}=o("cratere",13,S=>_x(S,e,a.cratere,Ve,Ve.lavaLevel,f,{flows:tf,fumaroles:Nu}));p.add(fx(Ve.x,Ve.lavaLevel,Ve.z,f+3)),Be.uLava.value.set(Ve.x,Ve.lavaLevel,Ve.z,f);let m=Vo.find(S=>S.id==="ruines");o("ruines",14,S=>Sx(S,e,m,Cx)),o("baobabgeant",15,S=>wx(S,e,a.baobabgeant,AE)),o("epave",16,S=>Ex(S,e,a.epave)),o("pointe",17,S=>Tx(S,e,a.pointe));let g=Bi.filter(S=>S.id.startsWith("source")),{g:x}=o("sources",18,S=>Ax(S,e,g));for(let S of g)x.add(zf(S,[.62,.9,.86],[.18,.62,.72]));let M=mx(r);t.add(M);let y=[{x:c.x,z:c.z,r:c.r+1.4,name:"le bassin"},...h.path.filter(S=>!S.fall).filter((S,b)=>b%2===0).map(S=>({x:S.x,z:S.z,r:S.w/2+1.3,name:"le ruisseau"})),...g.map(S=>({x:S.x,z:S.z,r:S.r+1.4,name:"la source"}))];return{group:t,colliders:s,crags:v,water:y,floor:(S,b)=>Nf(m,Cx,S,b),get rainbow(){return d.userData.uniforms.uVis.value},update(S,b){let _=Math.min(1,Math.max(0,1-Be.uNight.value*3)),A=1-Math.min(1,Math.max(0,(Be.uSunDir.value.y-.55)/.3));d.userData.uniforms.uVis.value=_*(.35+.65*A)}}}var Jr={first:25,min:30,max:70,dur:11,seed:9},El=9.8;function RE(n){if(n<0||n>Jr.dur)return 0;let e=(t,i,s)=>{let r=Math.min(1,Math.max(0,(s-t)/(i-t)));return r*r*(3-2*r)};return e(0,2,n)*(1-e(6.5,Jr.dur,n))}function CE(n,e){if(n<0||n>8)return 0;let t=Math.min(1,n/1.2)*Math.exp(-Math.max(0,n-1.5)/1.4);return .16*Math.exp(-e/180)*t}function IE(n=Jr.seed){let e,t,i,s,r=()=>{e=ht(n),t=-1,i=-1/0,s=Jr.first};return r(),{at(o){for(o<i&&r();o>=s;)t++,i=s,s+=Jr.min+(Jr.max-Jr.min)*e();return{k:t,age:t<0?-1:o-i,next:s}}}}function PE(n,e,t,{blobs:i=190,bombs:s=8,trail:r=5,seed:o=31}={}){let a=ht(o),l=[],c=(d,f)=>Math.max(n.lavaLevel,t(d,f)),u=d=>{let f=d.vy/El;for(;f<30;f+=.02){let p=d.x+d.vx*f,v=d.z+d.vz*f;if(d.y+d.vy*f-.5*El*f*f<=c(p,v))break}return f},h=[0,1,2].map(d=>{let f=d*2.2+a()*.8,p=e*(.12+a()*.25);return[n.x+Math.cos(f)*p,n.z+Math.sin(f)*p]});for(let d=0;d<i+s;d++){let f=d>=i,[p,v]=h[d%3],m=a()*Math.PI*2,g=a()*2.5,x={x:p+Math.cos(m)*g,y:n.lavaLevel+.3,z:v+Math.sin(m)*g,bomb:f};x.vy=f?46+a()*12:18+a()*26;let M=2*x.vy/El,y=a(),S=f?n.craterRadius*(.55+a()*.2):e*.7*y*y,b=a()*Math.PI*2,_=S/M;if(x.vx=Math.cos(b)*_,x.vz=Math.sin(b)*_,x.delay=f?1.4+a()*3:1+a()*5.8,x.size=f?3.2+a()*1:1.6+a()*1.8,x.T=u(x),x.lag=0,l.push(x),f)for(let A=1;A<=r;A++)l.push({...x,lag:A*.07,size:x.size*(1-A/(r+1.5))})}return l}var LE=`
${zt}
uniform float uAge;
attribute vec3 aO;
attribute vec3 aV;
attribute vec4 aT; // delay, flight time, size, trail lag
varying vec2 vUv;
varying float vHeat;
varying float vFade;
varying float vDist;
void main() {
  float tau = uAge - aT.x - aT.w;
  if (tau < 0.0 || tau > aT.y) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
  vec3 c = aO + aV * tau + vec3(0.0, -0.5 * ${El.toFixed(1)} * tau * tau, 0.0);
  float cool = tau / aT.y;
  float s = aT.z * (1.0 - 0.3 * cool) * (aT.w > 0.0 ? 1.4 : 1.0);
  // Stretched along its motion, like a streak of molten rock caught by the eye.
  vec3 vel = aV + vec3(0.0, -${El.toFixed(1)} * tau, 0.0);
  vec3 toCam = normalize(c - cameraPosition);
  vec3 along = vel - dot(vel, toCam) * toCam;
  float sp = length(along);
  along = sp > 0.01 ? along / sp : vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 side = normalize(cross(toCam, along));
  vec3 wp = c + side * position.x * s + along * position.y * s * (1.0 + sp * 0.07);
  vUv = uv;
  vHeat = 1.0 - cool * (aT.w > 0.0 ? 0.9 : 0.55);
  vFade = (aT.w > 0.0 ? 0.55 - aT.w * 1.2 : 1.0) * smoothstep(0.0, 0.08, tau) * (1.0 - smoothstep(0.85, 1.0, cool));
  vDist = length(wp - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,DE=`
${zt}
varying vec2 vUv;
varying float vHeat;
varying float vFade;
varying float vDist;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float core = 1.0 - smoothstep(0.12, 0.42, d);
  float halo = exp(-d * d * 5.0) * (1.0 - smoothstep(0.7, 1.0, d)) * 0.45;
  vec3 hot = mix(vec3(0.85, 0.14, 0.03), vec3(1.0, 0.86, 0.42), vHeat * core);
  float a = (core + halo) * vFade;
  if (a < 0.01) discard;
  // Premultiplied: the glowing core covers the sky behind it, the halo only adds light. Through
  // the haze the glow fades with distance.
  float fog = exp(-pow(vDist * uFogDensity, 2.0));
  gl_FragColor = vec4(hot * a * mix(0.6, 1.0, fog) * (0.9 + 0.4 * uNight), core * vFade * fog);
}`,zE=`
${zt}
uniform float uAge;
attribute vec3 aO;
attribute vec4 aP; // delay, life, rise, size
attribute vec2 aDir;
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
void main() {
  float tau = uAge - aP.x;
  if (tau < 0.0 || tau > aP.y) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
  float u = tau / aP.y;
  float climb = 1.0 - exp(-tau / 3.2);
  vec3 c = aO + vec3(aDir.x, 0.0, aDir.y) * (4.0 + 18.0 * climb) + vec3(0.0, aP.z * climb, 0.0)
    + vec3(uWind.x, 0.0, uWind.y) * u * u * 40.0;
  float s = aP.w * (0.35 + 1.4 * climb);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 wp = c + (right * position.x + up * position.y) * s;
  vUv = uv;
  vA = smoothstep(0.0, 0.06, u) * (1.0 - smoothstep(0.45, 1.0, u));
  vWorld = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,NE=`
${zt}
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = (1.0 - smoothstep(0.3, 1.0, d)) * vA * (0.7 + 0.3 * vnoise(vUv * 4.0 + vWorld.xz * 0.05)) * 0.7;
  if (a < 0.004) discard;
  vec3 col = vec3(0.3, 0.28, 0.27) * (uAmbient * 0.8 + uSunColor * 0.4);
  // Lit from below by the lava, brightest near the crater.
  float under = exp(-max(0.0, vWorld.y - uLava.y) / 60.0);
  col += vec3(1.0, 0.38, 0.1) * under * (0.35 + 0.65 * uNight) * (0.4 + 0.6 * uErupt);
  gl_FragColor = vec4(applyFog(col, length(vWorld - cameraPosition)), a);
}`;function Px(n){let e=new Pn(1,1),t=new Xs;return t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv),t.instanceCount=n,t}function Lx(n,e,t){let i=new Dt;i.name="eruption";let s={value:-1},r=PE(n,e,t),o=Px(r.length),a=new Float32Array(r.length*3),l=new Float32Array(r.length*3),c=new Float32Array(r.length*4);r.forEach((S,b)=>{a.set([S.x,S.y,S.z],b*3),l.set([S.vx,S.vy,S.vz],b*3),c.set([S.delay,S.T,S.size,S.lag],b*4)}),o.setAttribute("aO",new Yt(a,3)),o.setAttribute("aV",new Yt(l,3)),o.setAttribute("aT",new Yt(c,4));let u=new gt(o,new lt({uniforms:{...Be,uAge:s},vertexShader:LE,fragmentShader:DE,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:No,blendSrc:Hc,blendDst:Za}));u.frustumCulled=!1,u.renderOrder=5;let h=22,d=ht(57),f=Px(h),p=new Float32Array(h*3),v=new Float32Array(h*4),m=new Float32Array(h*2);for(let S=0;S<h;S++){let b=d()*Math.PI*2,_=d()*e*.6;p.set([n.x+Math.cos(b)*_,n.lavaLevel+2,n.z+Math.sin(b)*_],S*3),v.set([.8+d()*3.8,12+d()*6,70+d()*90,14+d()*12],S*4),m.set([Math.cos(b)*d(),Math.sin(b)*d()],S*2)}f.setAttribute("aO",new Yt(p,3)),f.setAttribute("aP",new Yt(v,4)),f.setAttribute("aDir",new Yt(m,2));let g=new gt(f,new lt({uniforms:{...Be,uAge:s},vertexShader:zE,fragmentShader:NE,transparent:!0,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=4,i.add(g,u);let x=IE(),M=-1,y=null;return{group:i,particles:r,clock:x,force(S){y=S},update(S,b){let _=y===null?x.at(S):{k:M,age:y};s.value=_.age,i.visible=_.age>=0&&_.age<20;let A=RE(_.age);Be.uErupt.value=A;let L=_.k!==M&&_.k>=0;M=_.k;let E=b?Math.hypot(b[0]-n.x,b[1]-n.lavaLevel,b[2]-n.z):1e9;return{age:_.age,power:A,started:L,dist:E,shake:CE(_.age,E)}}}}var Nx=[{id:"lieu",label:"Lieux"},{id:"animal",label:"Animaux"},{id:"plante",label:"Plantes"},{id:"merveille",label:"Merveilles"}],Dx={cascade:["\u{1F3DE}\uFE0F","Un ruisseau de la for\xEAt plonge d\u2019une falaise dans un bassin frais. Le matin et le soir, un arc-en-ciel danse dans la brume."],crique:["\u{1F3DD}\uFE0F","Une petite baie cach\xE9e derri\xE8re de grands rochers. La nuit, l\u2019eau s\u2019illumine de plancton bleu d\xE8s qu\u2019on la remue."],cratere:["\u{1F30B}","Tout en haut du volcan, la vue embrasse l\u2019\xEEle enti\xE8re. Au fond, le lac de lave respire doucement."],ruines:["\u{1F3DB}\uFE0F","Des marches de pierre envahies par la mousse et les lianes. Qui a bien pu les b\xE2tir, et pourquoi ?"],baobabgeant:["\u{1F333}","Le plus vieil arbre de l\u2019\xEEle, il aurait mille ans. Ses racines sont si grosses qu\u2019on pourrait s\u2019y asseoir."],epave:["\u26F5","Un vieux voilier \xE9chou\xE9 sur le sable, couch\xE9 sur le flanc. Les tonneaux sont vides depuis bien longtemps."],pointe:["\u{1FABA}","Au bout des falaises du nord, les fous nichent sur les rochers et plongent dans la mer comme des fl\xE8ches."],sources:["\u2668\uFE0F","Trois bassins ti\xE8des et laiteux en escalier sur le flanc du volcan. La vapeur sent un peu le soufre."]},FE=[["mouette","\u{1F54A}\uFE0F","Mouette","Elle tourne au-dessus des plages en criant, port\xE9e par le vent, sans presque battre des ailes."],["fou","\u{1F426}","Fou brun","Il rep\xE8re un poisson depuis le ciel, replie ses ailes et plonge t\xEAte la premi\xE8re."],["perroquet","\u{1F99C}","Ara","Les aras volent en couple au-dessus de la jungle et s\u2019appellent avec de grands cris."],["tortue","\u{1F422}","Tortue verte","Elle remonte sur la plage pour se reposer au soleil, puis repart glisser dans le lagon."],["crabe","\u{1F980}","Crabe des sables","Il file de c\xF4t\xE9 d\xE8s qu\u2019on approche et dispara\xEEt en un clin d\u2019\u0153il."],["poissons","\u{1F420}","Poissons du lagon","Un banc de petits poissons color\xE9s qui tournent tous ensemble dans l\u2019eau claire."],["gazelle","\u{1F98C}","Gazelle","Elles broutent en troupeau dans la savane. Approche doucement : si tu cours, elles d\xE9talent !"],["flamant","\u{1F9A9}","Flamant rose","Il p\xEAche dans l\u2019eau peu profonde, perch\xE9 sur ses longues pattes, et s\u2019envole si on le d\xE9range."],["papillon","\u{1F98B}","Papillon","Des papillons de toutes les couleurs volettent au soleil, d\u2019une fleur \xE0 l\u2019autre."],["luciole","\u2728","Luciole","La nuit, de petites lumi\xE8res clignotent au-dessus de l\u2019herbe : ce sont les lucioles."],["dauphin","\u{1F42C}","Dauphin","Un groupe de dauphins bondit au large. Regarde la mer depuis la plage, ils passent souvent."],["baleine","\u{1F40B}","Baleine \xE0 bosse","Tr\xE8s rare : on la voit souffler au loin, puis plonger en levant sa grande queue."]],hh={cocotier:["\u{1F334}","Il penche vers la mer et se balance dans le vent. Ses noix de coco flottent jusqu\u2019aux \xEEles voisines."],hibiscus:["\u{1F33A}","Un buisson aux grandes fleurs rouges, au bord des plages et dans les clairi\xE8res."],acacia:["\u{1F333}","Son feuillage plat donne de l\u2019ombre dans la savane, comme un grand parasol."],baobab:["\u{1FAB5}","Un tronc \xE9norme qui garde l\u2019eau pour la saison s\xE8che, et des branches qui ressemblent \xE0 des racines."],herbes:["\u{1F33E}","Les hautes herbes de la savane, qui ondulent comme des vagues sous le vent."],fromager:["\u{1F333}","Le g\xE9ant de la jungle, avec des racines en ailes plus hautes qu\u2019un homme."],bananier:["\u{1F34C}","Ses grandes feuilles, d\xE9chir\xE9es par le vent, abritent des r\xE9gimes de bananes."],fougere:["\u{1F33F}","Une foug\xE8re haute comme un arbre, qui existait d\xE9j\xE0 au temps des dinosaures."],heliconia:["\u{1F337}","Des fleurs rouges et jaunes en forme de pinces de homard, cach\xE9es dans la jungle."],pin:["\u{1F332}","Il pousse sur les pentes fra\xEEches du volcan et sur les falaises balay\xE9es par le vent."],feuillu:["\u{1F343}","L\u2019arbre des for\xEAts d\u2019altitude, souvent pris dans la brume du matin."],arbremort:["\u{1F940}","Blanchi par le soleil et la cendre du volcan, il reste debout depuis des ann\xE9es."],palmier:["\u{1F334}","Un palmier \xE9lanc\xE9 qui pousse en touffe \xE0 l\u2019ombre des grands arbres. Ses palmes forment des arches au-dessus des sentiers."],figuier:["\u{1FAA2}","Il commence sa vie tout en haut d\u2019un autre arbre, laisse pendre ses racines jusqu\u2019au sol, puis l\u2019enveloppe tout entier. Ses racines tress\xE9es forment son tronc."],bambou:["\u{1F38B}","Une herbe g\xE9ante ! Elle peut grandir de presque un m\xE8tre en un seul jour. Dans le vent, les tiges s\u2019entrechoquent doucement."],buisson:["\u{1FAD0}","Un fouillis de feuilles et de petites baies qui borde les sentiers de la jungle. Les oiseaux adorent s\u2019y cacher."],alocasia:["\u{1F418}","Ses feuilles en forme de c\u0153ur sont si grandes qu\u2019on pourrait s\u2019en servir de parapluie."],tronc:["\u{1F41E}","Un vieil arbre tomb\xE9 il y a bien longtemps. La mousse, les champignons et les insectes en ont fait leur maison."],champignons:["\u{1F344}","Le jour, on les remarque \xE0 peine. La nuit, leurs chapeaux brillent d\u2019une douce lumi\xE8re bleue dans le sous-bois."],nepenthes:["\u{1F3FA}","Une plante carnivore ! Au bout de ses vrilles pendent des urnes pleines d\u2019un liquide sucr\xE9 : les insectes qui s\u2019y posent glissent au fond."],dionee:["\u{1FAA4}","Une plante carnivore g\xE9ante. Ses pi\xE8ges rouges bord\xE9s de dents se referment d\xE8s qu\u2019on s\u2019approche\u2026 Tout doux !"],sarracenie:["\u{1F3BA}","Une plante carnivore en forme de trompette, qui aime les endroits humides. Les insectes attir\xE9s par son nectar tombent au fond du tube."]},zx={bambou:"en bosquets dans la jungle, souvent pr\xE8s de l\u2019eau.",alocasia:"dans le sous-bois humide de la jungle.",champignons:"dans le sous-bois ; la nuit, ils brillent.",nepenthes:"dans le sous-bois de la jungle, parmi les foug\xE8res.",dionee:"cach\xE9e dans la jungle, au bord des sentiers.",sarracenie:"elle aime les endroits humides, pr\xE8s de l\u2019eau."},UE=[["aube","\u{1F305}","L\u2019aube","Le ciel rosit au-dessus de la mer et l\u2019\xEEle se r\xE9veille doucement."],["coucher","\u{1F307}","Coucher de soleil","Le soleil plonge dans la mer et dore toute l\u2019\xEEle. Le plus beau moment de la journ\xE9e."],["etoiles","\u{1F30C}","Nuit \xE9toil\xE9e","Loin de toute ville, le ciel de la nuit est rempli d\u2019\xE9toiles."],["arcenciel","\u{1F308}","Arc-en-ciel","Dans la brume de la cascade, quand le soleil est bas, un arc-en-ciel appara\xEEt."],["eaulumineuse","\u{1F4AB}","Eau lumineuse","La nuit, dans la crique, chaque geste allume des milliers d\u2019\xE9tincelles bleues."],["laverouge","\u{1F525}","Lave rouge","La nuit, depuis le bord du crat\xE8re, la lave rougeoie et \xE9claire la fum\xE9e."],["panorama","\u{1F52D}","Le grand panorama","Du bord du crat\xE8re, on voit toute l\u2019\xEEle : la jungle, la savane, le lagon et le large."],["fumerolles","\u{1F4A8}","Fumerolles","Le volcan respire : des panaches de vapeur s\u2019\xE9chappent du sol pr\xE8s des sources chaudes."],["eruption","\u{1F30B}","\xC9ruption","Le volcan gronde, le sol tremble et des fontaines de lave jaillissent du crat\xE8re. Il se rendort vite\u2026 jusqu\u2019\xE0 la prochaine fois."],["village","\u{1F3D8}\uFE0F","Ton village","Trois constructions c\xF4te \xE0 c\xF4te, de la fum\xE9e qui monte du feu : un vrai petit village est n\xE9 sur l\u2019\xEEle, rien qu\u2019\xE0 toi."]],Ff={cascade:"on entend l\u2019eau tomber dans la for\xEAt, au pied du volcan.",crique:"une plage cach\xE9e sur la c\xF4te ouest, derri\xE8re de grands rochers.",cratere:"tout en haut du volcan.",ruines:"quelque part dans la jungle, \xE0 l\u2019est.",baobabgeant:"un arbre immense veille sur la savane, \xE0 l\u2019ouest.",epave:"sur une plage du sud-ouest, quelque chose s\u2019est \xE9chou\xE9.",pointe:"au bout des falaises du nord, l\xE0 o\xF9 tournent les oiseaux.",sources:"de la vapeur monte sur le flanc est du volcan.",mouette:"l\xE8ve les yeux au-dessus des plages.",fou:"il vit pr\xE8s des falaises du nord.",perroquet:"regarde au-dessus de la jungle.",tortue:"elle se repose sur le sable, pr\xE8s du lagon.",crabe:"il court sur les plages, \xE0 tes pieds.",poissons:"nage un peu dans le lagon, tout pr\xE8s du bord.",gazelle:"dans la savane, en troupeau.",flamant:"dans l\u2019eau peu profonde du lagon, au sud.",papillon:"il vole pr\xE8s du sol, quand il fait jour.",luciole:"seulement la nuit, au-dessus de l\u2019herbe.",dauphin:"regarde le large depuis la plage.",baleine:"tr\xE8s loin au large\u2026 il faut de la patience.",aube:"sois r\xE9veill\xE9 quand le soleil se l\xE8ve.",coucher:"regarde la mer quand le soleil se couche.",etoiles:"la nuit, loin des arbres, l\xE8ve la t\xEAte.",arcenciel:"\xE0 la cascade, le matin ou en fin d\u2019apr\xE8s-midi.",eaulumineuse:"nage dans la crique cach\xE9e, la nuit.",laverouge:"monte au bord du crat\xE8re quand il fait nuit.",panorama:"monte tout en haut du volcan, de jour.",fumerolles:"approche-toi des sources chaudes.",eruption:"reste un moment pr\xE8s du volcan : il se r\xE9veille de temps en temps.",village:"construis trois b\xE2timents les uns pr\xE8s des autres (sac \u{1F392}, onglet Construire)."},OE={plage:"les plages",savane:"la savane",jungle:"la jungle",foret:"la for\xEAt d\u2019altitude",volcan:"les pentes du volcan",falaises:"les falaises du nord"},BE=n=>{if(zx[n])return zx[n];let e=Object.entries(ci[n].biomes).sort((t,i)=>i[1]-t[1])[0][0];return`il pousse surtout dans ${OE[e]||"l\u2019\xEEle"}.`},Qr=[...wl.map(n=>({id:n.id,cat:"lieu",name:n.name,icon:Dx[n.id][0],text:Dx[n.id][1],hint:Ff[n.id]})),...FE.map(([n,e,t,i])=>({id:n,cat:"animal",name:t,icon:e,text:i,hint:Ff[n]})),...Object.keys(hh).map(n=>({id:n,cat:"plante",name:ci[n].name,icon:hh[n][0],text:hh[n][1],hint:BE(n)})),...UE.map(([n,e,t,i])=>({id:n,cat:"merveille",name:t,icon:e,text:i,hint:Ff[n]}))],Uf=new Map(Qr.map(n=>[n.id,n])),eo=n=>Uf.get(n);function Fx(n=[]){let e=new Set;for(let t of n)Uf.has(t)&&e.add(t);return{total:Qr.length,has:t=>e.has(t),unlock(t){return!Uf.has(t)||e.has(t)?!1:(e.add(t),!0)},count:()=>e.size,list:()=>[...e],reset(){e.clear()}}}function Of(n,e){let t=[];for(let i of e){if(t.includes(i.id))continue;let s=i.y===void 0?0:i.y-n[1];(i.x-n[0])**2+s*s+(i.z-n[2])**2<=i.r*i.r&&t.push(i.id)}return t}function Ux(n){let t=new Map,i=(s,r)=>s*100003+r;for(let s of n){if(!hh[s.type])continue;let r=i(Math.floor(s.x/16),Math.floor(s.z/16));t.has(r)||t.set(r,[]),t.get(r).push(s)}return{near(s,r,o){let a=[],l=Math.floor((s-o)/16),c=Math.floor((s+o)/16),u=Math.floor((r-o)/16),h=Math.floor((r+o)/16);for(let d=l;d<=c;d++)for(let f=u;f<=h;f++)for(let p of t.get(i(d,f))||[])!a.includes(p.type)&&(p.x-s)**2+(p.z-r)**2<=o*o&&a.push(p.type);return a}}}var kE=Bi.find(n=>n.id==="cascade"),HE=Bi.filter(n=>n.id.startsWith("source")),VE=["jungle","foret"];function Ox(n){let[e,t,i]=n.pos,s=[],r=(a,l)=>Math.hypot(e-a.x,i-a.z)<l;return n.tod>=.21&&n.tod<=.29&&s.push("aube"),n.tod>=.71&&n.tod<=.79&&n.seaAhead&&s.push("coucher"),n.night>.85&&!VE.includes(n.biome)&&s.push("etoiles"),n.rainbow>.5&&r(kE,40)&&s.push("arcenciel"),n.night>.6&&r(sa,sa.r)&&s.push("eaulumineuse"),r(Ve,Ve.craterRadius+25)&&t>160&&n.night>.6&&s.push("laverouge"),t>172&&n.night<.3&&s.push("panorama"),HE.some(a=>r(a,25))&&s.push("fumerolles"),n.erupt>.5&&r(Ve,450)&&s.push("eruption"),s}var Bx="ile-deserte-v1";function kx(){try{return globalThis.localStorage||null}catch{return null}}var nr=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{};function Hx(n=kx()){try{if(!n)return null;let e=n.getItem(Bx);if(!e)return null;let t=JSON.parse(e);if(!t||!Array.isArray(t.found))return null;let i=Array.isArray(t.pos)&&t.pos.length===2&&t.pos.every(Number.isFinite)?t.pos:null;return{found:t.found.filter(s=>typeof s=="string"),explored:typeof t.explored=="string"?t.explored:"",pos:i,tod:Number.isFinite(t.tod)&&t.tod>=0&&t.tod<1?t.tod:null,settings:t.settings&&typeof t.settings=="object"?t.settings:{},day:Number.isInteger(t.day)&&t.day>=0?t.day:0,bag:nr(t.bag),needs:nr(t.needs),builds:Array.isArray(t.builds)?t.builds.filter(s=>s&&typeof s=="object"):[],land:{taken:nr(nr(t.land).taken),picked:nr(nr(t.land).picked),cut:nr(nr(t.land).cut)},hands:nr(t.hands)}}catch{return null}}function Vx(n,e=kx()){try{return e?(e.setItem(Bx,JSON.stringify({v:1,...n})),!0):!1}catch{return!1}}function Gx(n){let e=new Uint8Array(Math.ceil(n.length/8));for(let i=0;i<n.length;i++)n[i]&&(e[i>>3]|=1<<(i&7));let t="";for(let i of e)t+=String.fromCharCode(i);return btoa(t)}function Wx(n,e){let t=new Uint8Array(e);try{let i=atob(n);if(i.length!==Math.ceil(e/8))return t;for(let s=0;s<e;s++)t[s]=i.charCodeAt(s>>3)>>(s&7)&1}catch{}return t}function Xx(n,e){let t=document.createElement("div");t.id="toasts",n.appendChild(t);let i=[],s=!1;function r(){if(s||!i.length)return;s=!0;let o=i.shift(),a=document.createElement("div");a.className="toast",a.innerHTML='<span class="ti"></span><span class="tt"><span class="tm"></span> <b></b></span>',a.querySelector(".ti").textContent=o.icon,a.querySelector(".tm").textContent=o.msg!==void 0?o.msg:"Nouvelle d\xE9couverte :",a.querySelector("b").textContent=o.name;let l=c=>{c.preventDefault(),c.stopPropagation(),o.id&&e&&e(o.id)};a.addEventListener("touchstart",l,{passive:!1}),a.addEventListener("mousedown",l),t.appendChild(a),requestAnimationFrame(()=>a.classList.add("on")),setTimeout(()=>{a.classList.remove("on"),setTimeout(()=>{a.remove(),s=!1,r()},450)},o.msg!==void 0?2600:3200)}return{push(o){o.msg!==void 0&&i.some(a=>a.msg===o.msg&&a.name===o.name)||(i.push(o),r())},get pending(){return i.length+(s?1:0)}}}function qx(n,e){let t=document.createElement("div");t.className="btn fade",t.id="bBook",t.setAttribute("aria-label","Carnet"),t.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/></svg><i class="dot"></i>';let i=s=>{s.preventDefault(),s.stopPropagation(),e()};return t.addEventListener("touchstart",i,{passive:!1}),t.addEventListener("mousedown",i),n.appendChild(t),{setUnread(s){t.classList.toggle("unread",!!s)}}}function Yx(n,e,t){let i=document.createElement("div");i.className="btn fade",i.id="bSound";let s=()=>{i.setAttribute("aria-label",e?"Couper le son":"Remettre le son"),i.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>'+(e?'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+"</svg>"};s();let r=o=>{o.preventDefault(),o.stopPropagation(),e=!e,s(),t(e)};return i.addEventListener("touchstart",r,{passive:!1}),i.addEventListener("mousedown",r),n.appendChild(i),{set(o){e=o,s()}}}function $x(n){let e=document.createElement("div");e.id="gpuNote",e.innerHTML='<span class="gm"></span><span class="gd"></span>',n.appendChild(e);let t=0,i=()=>e.classList.remove("on");return e.addEventListener("pointerdown",s=>{s.stopPropagation(),i()}),{show(s,r){e.querySelector(".gm").textContent={manual:"Souci d\u2019affichage sur cet appareil : ombres du soleil pass\xE9es en mode compatible.",off:"Souci d\u2019affichage sur cet appareil : ombres du soleil coup\xE9es pour que l\u2019\xEEle s\u2019affiche."}[r]||"Le souci d\u2019affichage continue sur cet appareil :",e.querySelector(".gd").textContent=s.detail||s.kind,e.classList.add("on"),clearTimeout(t),t=setTimeout(i,4e4)},get text(){return e.textContent}}}var GE=[1,2,4,6,9,11],Bf={Dmaj9:{root:2,tones:[2,6,9,1,4]},Gmaj9s11:{root:7,tones:[7,11,2,6,1]},Bm11:{root:11,tones:[11,2,6,9,4]},Asus:{root:9,tones:[9,11,4,6,1]},Em9:{root:4,tones:[4,7,11,2,6]},Fsm7:{root:6,tones:[6,9,1,4,11]}},WE={Dmaj9:[["Gmaj9s11",3.5],["Bm11",2.5],["Asus",2],["Em9",2]],Gmaj9s11:[["Dmaj9",4],["Em9",2],["Bm11",2],["Asus",2]],Bm11:[["Gmaj9s11",4],["Em9",3],["Dmaj9",3]],Asus:[["Dmaj9",5],["Bm11",3],["Gmaj9s11",2]],Em9:[["Asus",4],["Gmaj9s11",3],["Dmaj9",3]],Fsm7:[["Gmaj9s11",5],["Bm11",5]]},XE={Bm11:[["Em9",3.5],["Gmaj9s11",3.5],["Fsm7",2],["Asus",1]],Em9:[["Bm11",4],["Fsm7",2.5],["Gmaj9s11",2.5]],Gmaj9s11:[["Bm11",4],["Em9",3],["Dmaj9",1.5]],Fsm7:[["Bm11",5],["Gmaj9s11",3]],Dmaj9:[["Bm11",4],["Em9",3],["Gmaj9s11",3]],Asus:[["Bm11",5],["Em9",3]]};function Rr(n){let e=n>>>0||1;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function qE(n,e){let t=0;for(let[,s]of e)t+=s;let i=n()*t;for(let[s,r]of e)if((i-=r)<=0)return s;return e[e.length-1][0]}var Tl=n=>(n%12+12)%12,ir=(n,e)=>e+(n-Tl(e)+12)%12;function YE(n,e){let t=[];for(let i=n;i<=e;i++)GE.includes(Tl(i))&&t.push(i);return t}function jx(n=1){let e=Rr(n),t={playing:!1,nextPiece:5,pieceEnd:0,cursor:0,beat:.9,chord:"Dmaj9",chordBeats:8,beatInChord:0,step:0,melody:74,phrase:0,rest:0,lastNight:0,pieces:0},i=[];function s(a,l){t.playing=!0,t.pieces++;let c=l.night>.5;t.beat=60/(c?52+e()*6:62+e()*8),t.pieceEnd=a+(70+e()*40)*(c?.85:1),t.cursor=Math.max(t.cursor,a),t.chord=c?e()<.6?"Bm11":"Em9":e()<.55?"Dmaj9":"Gmaj9s11",t.beatInChord=0,t.step=0,t.chordBeats=e()<.5?8:12,t.melody=c?69:74,t.phrase=0,t.rest=2+Math.floor(e()*3)}function r(a,l){let c=Bf[t.chord],u=l.night,h=u>.5?45:50,d=[ir(c.root,h-10)],f=c.tones.slice(1,4+(e()<.5?1:0));for(let v of f)d.push(ir(v,55+(u>.5?-3:0)));let p=t.chordBeats*t.beat;i.push({t:a,kind:"pad",midi:d,vel:.5-.15*u,dur:p+2.5}),e()<.8&&i.push({t:a+.02,kind:"bass",midi:ir(c.root,38),vel:.42,dur:p*.9}),e()<.45&&i.push({t:a+t.beat*2,kind:"piano",midi:ir(c.tones[2],50),vel:.22,dur:t.beat*4}),l.volcano>.3&&i.push({t:a,kind:"drone",midi:[ir(c.root,26),ir(c.root,26)+7],vel:.5*l.volcano,dur:p+3})}function o(a,l,c){let u=Bf[t.chord],h=l.night>.5,d=h?60:64,f=h?79:88;if(l.water>.5&&c%2===0&&e()<.75){let A=u.tones.map(L=>ir(L,57)).sort((L,E)=>L-E);i.push({t:a,kind:"harp",midi:A[t.step/2%A.length|0],vel:.2,dur:t.beat*2})}if(t.rest>0){t.rest--;return}let p=(h?.3:.46)*(1-.4*l.volcano),v=c%2===0;if(e()>p*(v?1.25:.6))return;let m=YE(d,f),g=m.indexOf(t.melody);g<0&&(g=m.findIndex(A=>A>=t.melody)),g<0&&(g=m.length-1);let x=(d+f)/2,M=e(),y=M<.35?1:M<.7?-1:M<.82?2:M<.94?-2:e()<.5?4:-3;t.melody>x+6&&y>0&&e()<.6&&(y=-y),t.melody<x-6&&y<0&&e()<.6&&(y=-y),g=Math.max(0,Math.min(m.length-1,g+y));let S=m[g];if(v&&!u.tones.includes(Tl(S))){let A=m[Math.min(m.length-1,g+1)],L=m[Math.max(0,g-1)];S=u.tones.includes(Tl(A))?A:u.tones.includes(Tl(L))?L:S}t.melody=S;let b=(h?.26:.34)+e()*.16+(v?.05:0),_=t.beat*(v?2+Math.floor(e()*3):1.5);i.push({t:a,kind:"piano",midi:S,vel:b,dur:_}),S+12<=93&&e()<(h?.12:.08)&&i.push({t:a+t.beat*1.5,kind:h?"bell":"piano",midi:S+12,vel:b*.45,dur:t.beat*2}),t.phrase++,t.phrase>=3+Math.floor(e()*5)&&(t.phrase=0,t.rest=3+Math.floor(e()*6))}return{state:t,next(a,l,c){i.length=0;let u=a+l;if(!t.playing)if(t.cursor=Math.max(t.cursor,a),a>=t.nextPiece)s(a,c);else return i;for(;t.cursor<u;){let h=t.cursor;if(h>=t.pieceEnd&&t.beatInChord===0&&t.step%2===0){t.playing=!1,t.nextPiece=h+22+e()*30;break}if(t.step%2===0&&t.beatInChord===0&&r(h,c),o(h,c,t.step),t.step++,t.cursor+=t.beat/2,t.step%2===0&&(t.beatInChord++,t.beatInChord>=t.chordBeats)){t.beatInChord=0;let d=c.night>.5?XE:WE;t.chord=qE(e,d[t.chord]||d[Object.keys(d)[0]]),t.chordBeats=e()<.6?8:12}}return i},motif(a,l={night:0}){let c=Bf[t.chord],u=l.night>.5?69:74,h=[...new Set(c.tones.map(p=>ir(p,u)))].sort((p,v)=>p-v),d=[];return[h[0],h[1],h[2],h[Math.min(3,h.length-1)]+(h.length>3?0:12),h[0]+12].forEach((p,v)=>d.push({t:a+v*.32,kind:"bell",midi:p,vel:.5-v*.04,dur:2.5})),d.push({t:a,kind:"pad",midi:[ir(c.root,45),...h.slice(0,3)],vel:.45,dur:6}),t.playing||(t.nextPiece=Math.min(t.nextPiece,a+4)),d}}}var Ps=n=>Math.min(1,Math.max(0,n)),Li=(n,e,t)=>{let i=Ps((t-n)/(e-n));return i*i*(3-2*i)};function Zx(n){let e=n.biome,t=1-n.night,i=e==="jungle"?1:e==="foret"?.85:e==="savane"?.3:e==="plage"?.25:.1,s=e==="savane"||e==="falaises"||e==="volcan"||e==="plage"?1:.4,r=1+1.2*Math.exp(-(((n.tod-.26)/.04)**2))+.5*Math.exp(-(((n.tod-.74)/.04)**2)),o=n.gust==null?.6:n.gust,a=n.swimming?.55:Li(110,6,n.shoreDist)*(e==="falaises"?1.15:1);return{surf:Ps(a),wind:Ps((.18+.5*s*Li(5,120,n.altitude)+.35*Li(100,180,n.altitude))*(.7+.5*o)),leaves:Ps(i*(1-Li(110,150,n.altitude))*(n.swimming?0:1)*(.4+o)),volcano:Ps(Li(520,90,n.volcanoDist)),lava:Ps(Li(130,40,n.craterDist)),waterfall:Ps(Li(160,12,n.cascadeDist)),springs:Ps(Li(45,6,n.springsDist)),swim:n.swimming?1:Ps(n.wading*.6),birds:t*r*(e==="jungle"?.55:e==="foret"?.42:e==="savane"?.2:e==="plage"?.12:e==="falaises"?.1:e==="volcan"?.03:.05)*(n.swimming?.4:1),gulls:t*(Li(140,20,n.shoreDist)*.08+(e==="falaises"?.12:0)),parrots:t*(e==="jungle"?.05:0),cicadas:t*Li(.32,.45,n.tod)*Li(.72,.6,n.tod)*(e==="savane"?.06:e==="jungle"?.035:0),crickets:Ps(Li(.35,.8,n.night)*(e==="volcan"?.15:e==="plage"?.55:1)*(n.swimming?.35:1)),frogs:n.night>.5?(e==="jungle"?.35:e==="foret"?.15:0)+Li(80,15,n.cascadeDist)*.4:0,owls:n.night>.6&&(e==="foret"||e==="jungle")?.025:0}}function Kx({biome:n,wading:e,onFloor:t}){return e>.12?"water":t||(n==="plage"||n==="lagon"?"sand":n==="jungle"||n==="foret"?"leaves":n==="volcan"||n==="falaises"?"rock":"grass")}function dh(n,e,t){let i=Math.hypot(e,t);return i<1e-6?0:Math.max(-1,Math.min(1,(e*Math.cos(n)-t*Math.sin(n))/i))}var fh=n=>440*Math.pow(2,(n-69)/12),Cr=(n,e,t)=>Math.min(t,Math.max(e,n));function kf(n,e,t,i){let s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0),a=Rr(i),l=0,c=0,u=0,h=0,d=0,f=0,p=0,v=0;for(let g=0;g<s;g++){let x=a()*2-1;e==="white"?o[g]=x*.5:e==="pink"?(l=.99886*l+x*.0555179,c=.99332*c+x*.0750759,u=.969*u+x*.153852,h=.8665*h+x*.3104856,d=.55*d+x*.5329522,f=-.7616*f-x*.016898,o[g]=(l+c+u+h+d+f+p+x*.5362)*.09,p=x*.115926):(v=(v+.02*x)/1.02,o[g]=v*3.2)}let m=Math.min(2e3,s>>3);for(let g=0;g<m;g++){let x=g/m;o[g]=o[g]*x+o[s-m+g]*(1-x)}return r}function $E(n,e,t){let i=Math.floor(n.sampleRate*e),s=n.createBuffer(2,i,n.sampleRate),r=Rr(t);for(let o=0;o<2;o++){let a=s.getChannelData(o),l=0;for(let c=0;c<i;c++){let u=c/i,h=.55-.45*u;l+=(r()*2-1-l)*h,a[c]=l*Math.pow(1-u,2.6)*(c<90?c/90:1)}}return s}function Jx(n,e){let t=n.sampleRate,i=Math.floor(t*2.4),s=n.createBuffer(1,i,t),r=s.getChannelData(0),o=Rr(e),a=4300+o()*500;for(let l=0;l<4;l++){let c=l*.6+o()*.05;for(let u=0;u<3;u++){let h=Math.floor((c+u*.034)*t),d=Math.floor(.02*t);for(let f=0;f<d&&h+f<i;f++)r[h+f]+=Math.sin(2*Math.PI*a*f/t)*Math.sin(Math.PI*f/d)*.4}}return s}function jE(n,e){let t=n.sampleRate,i=Math.floor(t*.75),s=n.createBuffer(1,i,t),r=s.getChannelData(0),a=150+Rr(e)()*70,l=0;for(let c=0;c<i;c++){let u=c/t,h=Math.sin(Math.PI*Math.min(1,u/.7))**.6*(u<.7?1:0),d=a*(1+.18*Math.sin(Math.PI*u/.7));l+=2*Math.PI*d/t;let f=.5+.5*Math.sign(Math.sin(2*Math.PI*28*u));r[c]=h*f*(Math.sin(l)+.5*Math.sin(2*l)+.25*Math.sin(3*l))*.3}return s}function ZE(n,e){let t=n.sampleRate,i=Math.floor(t*5),s=n.createBuffer(1,i,t),r=s.getChannelData(0),o=Rr(e),a=0,l=0;for(let c=0;c<i;c++){let u=c/i,h=o()*2-1;a+=(h-a)*.75,l+=(a-l)*.75;let d=a-l,f=Math.sin(Math.PI*u)**1.5,p=.55+.45*Math.sin(2*Math.PI*170*(c/t));r[c]=d*f*p*.5}return s}function Hf(n,e,{seed:t=7}={}){let i=Rr(t),s={white:kf(n,"white",3,t+1),pink:kf(n,"pink",4,t+2),brown:kf(n,"brown",4,t+3),cricket:[Jx(n,t+4),Jx(n,t+5)],frog:jE(n,t+6),cicada:ZE(n,t+7)},r=n.createGain();r.gain.value=1.6;let o=n.createBiquadFilter();o.type="highpass",o.frequency.value=45,o.Q.value=.6;let a=n.createDynamicsCompressor();a.threshold.value=-16,a.knee.value=12,a.ratio.value=3,a.attack.value=.01,a.release.value=.3,r.connect(o).connect(a).connect(e);let l=(X,se=0)=>{let ce=n.createGain();if(ce.gain.value=X,se){let W=n.createBiquadFilter();W.type="highpass",W.frequency.value=se,W.Q.value=.5,ce.connect(W).connect(r)}else ce.connect(r);return ce},c=l(.55,70),u=l(.7,60),h=l(.75),d=n.createConvolver();d.buffer=$E(n,3.2,t+8);let f=n.createGain();f.gain.value=.55,d.connect(f).connect(r);let p=n.createGain();p.gain.value=.6,p.connect(d);let v=n.createGain();v.gain.value=.3,v.connect(d);let m=n.createGain();m.gain.value=.35,m.connect(d);let g=n.createGain();g.gain.value=.55,g.connect(p);let x=(X,se)=>{if(!n.createStereoPanner)return se;let ce=n.createStereoPanner();return ce.pan.value=Cr(X,-1,1),ce.connect(se),ce},M=(X,se,ce,W,Ae)=>{let ve=n.createGain();return ve.gain.setValueAtTime(0,X),ve.gain.linearRampToValueAtTime(ce,X+se),ve.gain.setTargetAtTime(0,X+se,W/4),ve.connect(Ae),ve},y=(X,se,ce,W,Ae=1)=>{let ve=n.createBufferSource();return ve.buffer=X,ve.loop=!0,ve.playbackRate.value=Ae,ve.connect(W),ve.start(se,i()*(X.duration-.2)),ve.stop(se+ce+.4),ve},S=(X,se,ce,W)=>{let Ae=n.createBiquadFilter();return Ae.type=X,Ae.frequency.value=se,Ae.Q.value=ce,Ae.connect(W),Ae},b=0,_=(X,se)=>{b++,X.onended=()=>{b--}},A=n.createPeriodicWave(new Float32Array([0,1,.5,.3,.16,.09,.05,.03,.02]),new Float32Array(9)),L=n.createPeriodicWave(new Float32Array([0,1,.25,.11,.06,.04,.025]),new Float32Array(7)),E=(X,se)=>{let ce=n.createGain();ce.connect(x(X,c));let W=n.createGain();return W.gain.value=se,ce.connect(W),W.connect(g),ce};function I(X,se,ce,W,{pluck:Ae=!1}={}){let ve=fh(se),Ue=Cr(6.5-(se-48)*.07,2.2,6.5)*(Ae?.5:1),ge=X+Math.min(W+1.2,Ue),je=E(Cr((se-66)/30,-.5,.5),Ae?.5:.7),Ie=S("lowpass",0,.4,je),We=Math.min(9e3,ve*(2.5+5*ce)+400);Ie.frequency.setValueAtTime(We,X),Ie.frequency.setTargetAtTime(Math.max(ve*1.2,300),X+.01,Ue*.18);let G=n.createGain();G.connect(Ie);let z=ce*.22;G.gain.setValueAtTime(0,X),G.gain.linearRampToValueAtTime(z,X+(Ae?.004:.008)),G.gain.setTargetAtTime(z*.35,X+.01,.25),G.gain.setTargetAtTime(0,X+.3,Ue/5),G.gain.setTargetAtTime(0,Math.min(ge-.3,X+W),.18);let ne=n.createOscillator();ne.setPeriodicWave(A),ne.frequency.value=ve,ne.detune.value=(i()-.5)*6;let _e=n.createOscillator();_e.frequency.value=ve,_e.detune.value=(i()-.5)*4;let me=n.createGain();me.gain.value=.6,_e.connect(me).connect(G),ne.connect(G),ne.start(X),_e.start(X),ne.stop(ge),_e.stop(ge),_(ne,ge)}function R(X,se,ce,W,Ae){let ve=E(0,.8),Ue=S("lowpass",Ae?650:1100,.5,ve);Ue.frequency.setValueAtTime(Ae?420:700,X),Ue.frequency.linearRampToValueAtTime(Ae?760:1400,X+W*.5),Ue.frequency.linearRampToValueAtTime(Ae?450:800,X+W);let ge=n.createGain();ge.connect(Ue);let je=ce*.05;ge.gain.setValueAtTime(0,X),ge.gain.linearRampToValueAtTime(je,X+Math.min(3.5,W*.35)),ge.gain.setValueAtTime(je,X+W-3),ge.gain.linearRampToValueAtTime(0,X+W),se.forEach((Ie,We)=>{for(let G of We===0?[0]:[-5,5]){let z=n.createOscillator();if(z.setPeriodicWave(L),z.frequency.value=fh(Ie),z.detune.value=G+(i()-.5)*3,We===0){let ne=n.createGain();ne.gain.value=.7,z.connect(ne).connect(ge)}else z.connect(ge);z.start(X),z.stop(X+W+.05),_(z)}})}function k(X,se,ce,W){let Ae=fh(se),ve=X+W+2.5,Ue=E((i()-.5)*.6,.9),ge=M(X,.004,ce*.09,W+1.5,Ue),je=n.createOscillator();je.frequency.value=Ae;let Ie=n.createOscillator();Ie.frequency.value=Ae*3.5;let We=n.createGain();We.gain.setValueAtTime(Ae*1.4,X),We.gain.setTargetAtTime(Ae*.15,X,.4),Ie.connect(We).connect(je.frequency),je.connect(ge),je.start(X),Ie.start(X),je.stop(ve),Ie.stop(ve),_(je)}function O(X,se,ce,W){let Ae=E(0,.4),ve=S("lowpass",180,.7,Ae),Ue=n.createGain();Ue.connect(ve),Ue.gain.setValueAtTime(0,X),Ue.gain.linearRampToValueAtTime(ce*.12,X+4),Ue.gain.setValueAtTime(ce*.12,X+W-3),Ue.gain.linearRampToValueAtTime(0,X+W);for(let ge of se){let je=n.createOscillator();je.type="triangle",je.frequency.value=fh(ge),je.connect(Ue),je.start(X),je.stop(X+W+.05),_(je)}}function H(X,se){X.kind==="piano"?I(X.t,X.midi,X.vel,X.dur):X.kind==="bass"?I(X.t,X.midi,X.vel*.6,X.dur):X.kind==="harp"?I(X.t,X.midi,X.vel,X.dur,{pluck:!0}):X.kind==="pad"?R(X.t,X.midi,X.vel,X.dur,se.night>.5):X.kind==="bell"?k(X.t,X.midi,X.vel,X.dur):X.kind==="drone"&&O(X.t,X.midi,X.vel,X.dur)}function D(X,se,ce=1){let W=n.createBufferSource();W.buffer=X,W.loop=!0,W.playbackRate.value=ce;let Ae=n.createGain();Ae.gain.value=0;let ve=n.createStereoPanner?n.createStereoPanner():null,Ue=W;for(let ge of se)Ue.connect(ge),Ue=ge;return Ue.connect(Ae),ve?(Ae.connect(ve),ve.connect(u)):Ae.connect(u),W.start(0,i()*X.duration),{src:W,g:Ae,p:ve,f:se}}let U=(X,se,ce)=>{let W=n.createBiquadFilter();return W.type=X,W.frequency.value=se,W.Q.value=ce,W},w={surfLow:D(s.brown,[U("highpass",90,.5),U("lowpass",500,.5)]),surfHiss:D(s.white,[U("bandpass",2600,.6),U("lowpass",6e3,.3)]),wind:D(s.pink,[U("bandpass",420,.8)]),leaves:D(s.white,[U("highpass",2800,.5),U("lowpass",8e3,.4)],.9),volcano:D(s.brown,[U("lowpass",95,.8)],.8),waterfall:D(s.pink,[U("highpass",140,.5),U("lowpass",2600,.4),U("peaking",700,.8)]),swim:D(s.brown,[U("bandpass",520,.9)],1.3),breath:D(s.pink,[U("bandpass",1150,1.4)]),crickets:[0,1,2].map(X=>D(s.cricket[X%2],[],.94+X*.05))};w.waterfall.f[2].gain.value=4;let T=(X,se,ce,W=.25)=>X.setTargetAtTime(se,ce,W),C=(X,se,ce)=>{X.p&&X.p.pan.setTargetAtTime(Cr(se,-1,1),ce,.3)},F={start:0,len:7,power:1},P=X=>X<.55?Math.pow(X/.55,1.6)*.75:X<.62?.75+.25*((X-.55)/.07):Math.exp(-(X-.62)*5),N={birds:2,gulls:4,parrots:8,cicadas:10,frogs:3,owls:20,lava:1,springs:.5};function $(X,se,ce=.5){let W=n.createGain();W.gain.value=se,W.connect(x(X,u));let Ae=n.createGain();return Ae.gain.value=ce,W.connect(Ae),Ae.connect(v),W}function q(X,se,ce,W,Ae,ve,Ue,ge=.01){let je=n.createOscillator();je.type=ce,je.frequency.setValueAtTime(W,X),je.frequency.exponentialRampToValueAtTime(Math.max(20,Ae),X+ve);let Ie=n.createGain();return Ie.gain.setValueAtTime(0,X),Ie.gain.linearRampToValueAtTime(Ue,X+ge),Ie.gain.setTargetAtTime(0,X+Math.max(ge,ve-.04),.02),je.connect(Ie).connect(se),je.start(X),je.stop(X+ve+.15),_(je),je}let Z=[(X,se)=>{let ce=4+Math.floor(i()*7),W=2600+i()*1400,Ae=.06+i()*.03;for(let ve=0;ve<ce;ve++)q(X+ve*Ae,se,"sine",W*(.9+.03*ve),W*(1.15+.03*ve),Ae*.8,.5,.006)},(X,se)=>{let ce=1500+i()*700;q(X,se,"sine",ce,ce*1.18,.28,.6,.04),q(X+.36,se,"sine",ce*1.25,ce*1.33,.36,.55,.04)},(X,se)=>{let ce=420+i()*120;q(X,se,"sine",ce,ce*.92,.35,.8,.08),q(X+.5,se,"sine",ce*1.05,ce*.9,.55,.7,.1)},(X,se)=>{let ce=3200+i()*800;for(let W=0;W<5;W++)q(X+W*.09,se,"sine",ce*(1-W*.07),ce*(.92-W*.07),.07,.45,.005)},(X,se)=>{let ce=2200+i()*900,W=q(X,se,"sine",ce,ce*1.1,.7,.45,.03),Ae=n.createOscillator();Ae.frequency.value=22+i()*10;let ve=n.createGain();ve.gain.value=ce*.06,Ae.connect(ve).connect(W.frequency),Ae.start(X),Ae.stop(X+.8)}];function J(X,se,ce){Z[Math.floor(i()*Z.length)](X,$(se,.05*ce))}function ie(X,se,ce){let W=$(se,.04*ce,.6),Ae=S("bandpass",1600,1.2,W),ve=2+Math.floor(i()*3),Ue=1700+i()*300;for(let ge=0;ge<ve;ge++)q(X+ge*.38,Ae,"sawtooth",Ue,Ue*.62,.32,.6,.02)}function xe(X,se,ce){let W=$(se,.025*ce,.4),Ae=S("bandpass",1400,2,W),ve=q(X,Ae,"sawtooth",820,700,.22,.7,.01),Ue=n.createOscillator();Ue.frequency.value=95;let ge=n.createGain();ge.gain.value=260,Ue.connect(ge).connect(ve.frequency),Ue.start(X),Ue.stop(X+.3)}function ze(X,se,ce,W,Ae=1,ve=.4){let Ue=n.createBufferSource();Ue.buffer=X,Ue.playbackRate.value=Ae,Ue.connect($(ce,W,ve)),Ue.start(se),_(Ue)}function Ce(X,se){let ce=$(se,.05,.8);q(X,ce,"sine",380,360,.5,.8,.08),q(X+.75,ce,"sine",390,350,.3,.6,.05),q(X+1.1,ce,"sine",395,340,.75,.75,.08)}function Ge(X,se,ce,W,Ae,ve){q(X,se,"sine",ce,W,Ae,ve,.004)}function et(X,se,ce){let W=Cr(ce,.2,1.6)*2.4,Ae=.9+i()*.2,ve=n.createGain();if(ve.gain.value=1,ve.connect(h),se==="water"){y(s.white,X,.3,M(X,.01,.16*W,.25,S("bandpass",1100*Ae,.8,ve))),Ge(X+.03,ve,300*Ae,650*Ae,.09,.1*W);return}let Ue={sand:[["lowpass",900,.6],.02,.18,.16],grass:[["bandpass",3e3,.7],.008,.12,.09],leaves:[["bandpass",2400,.6],.006,.14,.1],rock:[["highpass",1600,.6],.002,.11,.05],stone:[["highpass",1200,.6],.002,.1,.06],wood:[["bandpass",700,1.2],.002,.16,.08]}[se]||[["lowpass",1200,.6],.01,.12,.1],[[ge,je,Ie],We,G,z]=Ue;y(s.white,X,z+.2,M(X,We,G*W,z,S(ge,je*Ae,Ie,ve))),(se==="leaves"||se==="grass")&&y(s.white,X+.03,.12,M(X+.03,.003,.05*W,.04,S("highpass",4500,.7,ve))),(se==="rock"||se==="stone")&&q(X,ve,"sine",210*Ae,120*Ae,.05,.12*W,.002),se==="wood"&&q(X,ve,"triangle",160*Ae,110*Ae,.09,.2*W,.002),se==="sand"&&y(s.brown,X,.2,M(X,.01,.12*W,.12,ve))}function ct(X,se){let ce=n.createGain();ce.gain.value=1.6,ce.connect(h),ce.connect(m),y(s.white,X,.9,M(X,.01,.3*se,.5+.4*se,S("bandpass",1300,.6,ce))),y(s.brown,X,.6,M(X,.01,.25*se,.3,ce));let W=Math.round(2+4*se);for(let Ae=0;Ae<W;Ae++)Ge(X+.05+i()*.4*se,ce,400+i()*500,900+i()*900,.05+i()*.05,.06)}let St={step:(X,se)=>et(X,se.surface,se.power??1),land:(X,se)=>{q(X,h,"sine",95,45,.18,.35*(se.power??1),.004),et(X,se.surface,1.2*(se.power??1))},jump:X=>y(s.pink,X,.25,M(X,.02,.07,.12,S("bandpass",1300,1.2,h))),stroke:(X,se)=>ct(X,se.power??.35),splash:(X,se)=>ct(X,se.power??1),chop:X=>{q(X,h,"triangle",170,110,.12,.4,.002),y(s.white,X,.2,M(X,.002,.2,.08,S("bandpass",700,1,h)))},hammer:X=>{q(X,h,"triangle",420,380,.08,.3,.001),q(X,h,"sine",1250,1200,.15,.06,.001),y(s.white,X,.08,M(X,.001,.15,.03,S("highpass",2e3,.7,h)))},rustle:X=>y(s.white,X,.5,M(X,.05,.08,.3,S("bandpass",3500,.5,h))),pick:X=>{y(s.white,X,.3,M(X,.02,.06,.15,S("bandpass",2800,.7,h))),q(X+.12,h,"sine",600,900,.05,.05,.003)},drink:X=>{for(let se=0;se<3;se++)Ge(X+se*.32,h,260,520,.12,.12)},eat:X=>{for(let se=0;se<3;se++)y(s.white,X+se*.22,.12,M(X+se*.22,.003,.08,.05,S("bandpass",2e3,.9,h)))},fire:(X,se)=>{let ce=se.power??1;for(let W=0;W<4;W++){let Ae=X+i()*.6;y(s.white,Ae,.05,M(Ae,.001,(.03+i()*.05)*ce,.015,S("highpass",2200+i()*1500,.7,h)))}y(s.brown,X,.7,M(X,.2,.05*ce,.4,S("lowpass",300,.6,h)))},ui:X=>q(X,h,"sine",1180,1250,.09,.05,.004),eruption:(X,se)=>ot(X,se.power??1),creak:X=>{q(X,h,"sawtooth",95,70,.5,.05,.08),q(X+.25,h,"sawtooth",120,80,.45,.04,.06),y(s.white,X+.5,1.2,M(X+.5,.4,.07,.7,S("bandpass",2600,.4,h)))},thud:X=>{let se=n.createGain();se.gain.value=1.2,se.connect(h),se.connect(m),q(X,se,"sine",70,34,.5,.6,.004),y(s.brown,X,.7,M(X,.004,.45,.45,S("lowpass",380,.7,se))),y(s.white,X+.05,.8,M(X+.05,.05,.08,.6,S("bandpass",3e3,.4,se)))},craft:X=>{for(let[se,ce]of[[0,523],[1,659],[2,784]])q(X+se*.09,h,"triangle",ce,ce,.35,.09,.004)},built:X=>{let se=n.createGain();se.gain.value=1,se.connect(h),se.connect(m);for(let[ce,W]of[[0,392],[1,523],[2,659],[3,784],[4,1046]])q(X+ce*.11,se,"triangle",W,W,.6,.1,.004)},place:X=>{q(X,h,"triangle",220,160,.14,.2,.003),y(s.brown,X,.25,M(X,.005,.2,.15,S("lowpass",600,.7,h)))},need:X=>{q(X,h,"sine",330,300,.25,.06,.03),q(X+.22,h,"sine",262,250,.35,.05,.03)},twang:X=>{q(X,h,"triangle",196,150,.32,.22,.001),q(X,h,"sine",392,300,.18,.06,.001),y(s.white,X+.02,.35,M(X+.02,.03,.05,.2,S("bandpass",2400,.8,h)))},whoosh:X=>y(s.pink,X,.6,M(X,.08,.14,.35,S("bandpass",900,.9,h))),thunk:(X,se)=>{let ce=se.power??1;q(X,h,"triangle",240,130,.09,.3*ce,.001),y(s.brown,X,.15,M(X,.002,.25*ce,.08,S("lowpass",900,.8,h)))},slice:X=>{for(let se=0;se<3;se++)y(s.white,X+se*.2,.15,M(X+se*.2,.01,.05,.1,S("highpass",3e3,.7,h)))},sizzle:X=>{y(s.white,X,1.6,M(X,.1,.06,1.2,S("highpass",4200,.5,h)));for(let se=0;se<8;se++){let ce=X+i()*1.3;y(s.white,ce,.04,M(ce,.001,.05,.012,S("highpass",3e3,.7,h)))}}};function ot(X,se){let ce=Cr(se,0,1),W=n.createGain();W.gain.value=1,W.connect(u),W.connect(v),y(s.brown,X,10,S("lowpass",75,.9,M(X,1.6,.7*ce,7,W)),.6),y(s.brown,X+.6,6,S("lowpass",160,.7,M(X+.6,.8,.25*ce,4,W)),.6),q(X+1.2,W,"sine",62,28,1.6,.6*ce,.03),y(s.pink,X+1.2,1.5,M(X+1.2,.02,.22*ce,.9,S("lowpass",420,.6,W)));let Ae=Cr((ce-.45)/.55,0,1);if(Ae>0){for(let ve=0;ve<40;ve++){let Ue=X+1.4+i()*6;y(s.white,Ue,.06,M(Ue,.001,(.02+i()*.05)*Ae,.02+i()*.03,S("highpass",1400+i()*2500,.7,W)))}y(s.white,X+1.3,7,M(X+1.3,1.2,.035*Ae,4.5,S("bandpass",3800,.4,W)))}}let Ke=jx(t),yt=0,Ut=0,wt={music:1,sfx:1,amb:1};return{composer:Ke,get voices(){return b},setVolumes(X,se=n.currentTime){Object.assign(wt,X),T(c.gain,.55*wt.music,se,.2),T(g.gain,.55*wt.music,se,.2),T(h.gain,.75*wt.sfx,se,.2),T(u.gain,.7*wt.amb,se,.2),T(v.gain,.3*wt.amb,se,.2),T(m.gain,.35*wt.sfx,se,.2)},sfx(X,se={},ce=n.currentTime){St[X]&&St[X](ce,se)},discovery(X=n.currentTime,se={night:0}){for(let ce of Ke.motif(X+.05,se))H(ce,se)},tick(X,se,ce){let W=Zx(ce),Ae=ce.camYaw||0,ve={night:ce.night,water:ce.swimming?1:0,volcano:W.volcano};if(X+.3>Ut){for(let G of Ke.next(X,.35,ve))H(G,ve);Ut=X+.3}X-F.start>F.len&&(F.start=X,F.len=6+i()*4,F.power=.7+i()*.5);let Ue=(X-F.start)/F.len,ge=P(Ue)*F.power,je=ce.shoreDir?dh(Ae,ce.shoreDir[0],ce.shoreDir[1])*.7:0;T(w.surfLow.g.gain,W.surf*(.11+.22*ge),X,.12),T(w.surfLow.f[1].frequency,300+700*ge,X,.15),T(w.surfHiss.g.gain,W.surf*.12*Math.max(0,ge-.55)*2.2,X,.1),C(w.surfLow,je,X),C(w.surfHiss,je,X),yt=.5+.3*Math.sin(X*.21)+.2*Math.sin(X*.57+1.3)*Math.sin(X*.13),T(w.wind.g.gain,W.wind*(.12+.16*yt),X,.5),T(w.wind.f[0].frequency,300+380*yt,X,.6),T(w.leaves.g.gain,W.leaves*.035*(.3+yt*yt),X,.4),T(w.volcano.g.gain,W.volcano*.5,X,.5),ce.volcanoDir&&C(w.volcano,dh(Ae,ce.volcanoDir[0],ce.volcanoDir[1])*.5,X),T(w.waterfall.g.gain,W.waterfall*.24,X,.4),ce.cascadeDir&&C(w.waterfall,dh(Ae,ce.cascadeDir[0],ce.cascadeDir[1])*.8,X),T(w.swim.g.gain,W.swim*.07*(.4+Math.min(1,(ce.speed||0)/3)),X,.2),T(w.breath.g.gain,Cr((ce.fatigue||0)-.15,0,1)*.12*Math.max(0,Math.abs(ce.breath||0)),X,.08),w.crickets.forEach((G,z)=>{T(G.g.gain,W.crickets*.05*(.7+.3*Math.sin(X*(.05+z*.03)+z*2)),X,.8),G.p&&(G.p.pan.value=[-.6,.55,.05][z])});let Ie=()=>i()*2-1,We=(G,z,ne)=>{if(z<=0){N[G]=Math.max(N[G],1);return}N[G]-=se,N[G]<=0&&(N[G]=(.4+i()*1.2)/z,ne(X+.05+i()*.2))};We("birds",W.birds,G=>J(G,Ie(),.4+i()*.6)),We("gulls",W.gulls,G=>ie(G,je+Ie()*.4,.4+i()*.6)),We("parrots",W.parrots,G=>xe(G,Ie(),.5+i()*.5)),We("cicadas",W.cicadas,G=>ze(s.cicada,G,Ie()*.8,.05+i()*.04,.9+i()*.2,.3)),We("frogs",W.frogs,G=>{let z=Ie(),ne=.8+i()*.5,_e=1+Math.floor(i()*3);for(let me=0;me<_e;me++)ze(s.frog,G+me*.55,z,.06+i()*.04,ne)}),We("owls",W.owls,G=>Ce(G,Ie())),We("lava",W.lava*2.5,G=>{let z=$(Ie()*.6,.12*W.lava,.3);Ge(G,S("lowpass",400,.7,z),70+i()*60,140+i()*120,.12+i()*.1,.8)}),We("springs",W.springs*6,G=>Ge(G,$(Ie()*.4,.03*W.springs,.2),500+i()*600,1100+i()*900,.03+i()*.03,.8))}}}var ph=1/15;function Qx({on:n=!0,levels:e={music:1,sfx:1,amb:1}}={}){let t=null,i=null,s=0,r=!1,o=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;function a(){if(t||!o)return!!t;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}return t=new o({latencyHint:"interactive"}),i=Hf(t,t.destination),i.setVolumes(e,t.currentTime),!0}let l=()=>!!t&&t.state==="running"&&n&&!r;return{get state(){return t?t.state:"none"},get on(){return n},get voices(){return i?i.voices:0},get soundscape(){return i},unlock(){if(!n||!a())return;t.state!=="running"&&t.resume().catch(()=>{});let c=t.createBuffer(1,1,t.sampleRate),u=t.createBufferSource();u.buffer=c,u.connect(t.destination),u.start(0)},setOn(c){if(n=c,!t){c&&this.unlock();return}c?t.resume().catch(()=>{}):t.suspend().catch(()=>{})},setHidden(c){r=c,t&&(c?t.suspend().catch(()=>{}):n&&t.resume().catch(()=>{}))},setVolumes(c){Object.assign(e,c),i&&i.setVolumes(e,t.currentTime)},update(c,u){l()&&(s+=c,!(s<ph)&&(i.tick(t.currentTime,Math.min(s,.5),u),s=0))},sfx(c,u){l()&&i.sfx(c,u,t.currentTime+.01)},discovery(c){l()&&i.discovery(t.currentTime,{night:c})},surface:Kx,async renderPreview(c,u,{events:h=[],discoveries:d=[],sampleRate:f=44100,seed:p=7}={}){let v=window.OfflineAudioContext||window.webkitOfflineAudioContext,m=new v(2,Math.ceil(c*f),f),g=Hf(m,m.destination,{seed:p});g.setVolumes(e,0);for(let O of d)g.discovery(O.t,{night:O.night||0});let x=0,M=[...h].sort((O,H)=>O.t-H.t);for(let O=0;O<c;O+=ph){for(;x<M.length&&M[x].t<O+ph;)g.sfx(M[x].name,M[x].opts||{},M[x].t),x++;g.tick(O,ph,u(O))}let y=await m.startRendering(),S=y.getChannelData(0),b=y.getChannelData(1),_=0,A=0,L=new Int16Array(S.length*2);for(let O=0;O<S.length;O++){let H=S[O],D=b[O];_=Math.max(_,Math.abs(H),Math.abs(D)),A+=H*H+D*D,L[O*2]=Math.max(-1,Math.min(1,H))*32767,L[O*2+1]=Math.max(-1,Math.min(1,D))*32767}let E=new DataView(new ArrayBuffer(44)),I=(O,H)=>{for(let D=0;D<4;D++)E.setUint8(O+D,H.charCodeAt(D))};I(0,"RIFF"),E.setUint32(4,36+L.byteLength,!0),I(8,"WAVE"),I(12,"fmt "),E.setUint32(16,16,!0),E.setUint16(20,1,!0),E.setUint16(22,2,!0),E.setUint32(24,f,!0),E.setUint32(28,f*4,!0),E.setUint16(32,4,!0),E.setUint16(34,16,!0),I(36,"data"),E.setUint32(40,L.byteLength,!0);let R=new Uint8Array(44+L.byteLength);R.set(new Uint8Array(E.buffer),0),R.set(new Uint8Array(L.buffer),44);let k="";for(let O=0;O<R.length;O+=32768)k+=String.fromCharCode.apply(null,R.subarray(O,O+32768));return{wav:btoa(k),peak:_,rms:Math.sqrt(A/(S.length*2))}}}}function e1(n,e,t){let i=[5,12,24,40,64,95,130],s=1/0,r=0,o=0;if(n(e,t)<0)return{dist:0,dir:null};for(let l=0;l<16;l++){let c=l/16*Math.PI*2,u=Math.sin(c),h=Math.cos(c);for(let d of i)if(n(e+u*d,t+h*d)<0){s=Math.min(s,d),r+=u/d,o+=h/d;break}}let a=Math.hypot(r,o);return{dist:s,dir:a>1e-6?[r/a,o/a]:null}}var t1=[...Nx,{id:"carte",label:"Carte"}],KE={lieu:"Lieu",animal:"Animal",plante:"Plante",merveille:"Merveille"};function n1(n,{discoveries:e,minimap:t,getPlayer:i,onToggle:s,onUnread:r}){let o=document.createElement("div");o.id="journal",o.innerHTML=`<div class="jcard">
    <div class="jhead"><h2>Carnet de l\u2019explorateur</h2>
      <div class="jcount"><span class="jnum"></span><div class="jbar"><i></i></div></div>
      <div class="jclose" aria-label="Fermer">\u2715</div></div>
    <div class="jtabs"></div>
    <div class="jbody"><div class="jgrid"></div><div class="jdetail"></div></div>
    <div class="jmap"><canvas></canvas><div class="jmapinfo"></div></div>
  </div>`,n.appendChild(o);let a=I=>o.querySelector(I),l=a(".jtabs"),c=a(".jgrid"),u=a(".jdetail"),h=a(".jbody"),d=a(".jmap"),f=a(".jmap canvas"),p=new Set,v=!1,m="lieu",g=null,x=(I,R,k)=>{let O=document.createElement(I);return R&&(O.className=R),k!==void 0&&(O.textContent=k),O};function M(I,R){R?p.add(I):p.delete(I),r&&r(p.size>0)}function y(){l.textContent="";for(let I of t1){let R=x("div","jtab"+(I.id===m?" on":""));if(R.dataset.tab=I.id,R.appendChild(x("span","",I.label)),I.id!=="carte"){let k=Qr.filter(O=>O.cat===I.id);R.appendChild(x("small","",` ${k.filter(O=>e.has(O.id)).length}/${k.length}`)),k.some(O=>p.has(O.id))&&R.appendChild(x("i","dot"))}l.appendChild(R)}}function S(){u.textContent="";let I=eo(g);if(!I)return;let R=e.has(I.id),k=x("div","jbig"+(R?"":" unknown"),R?I.icon:"?");u.appendChild(k),u.appendChild(x("h3","",R?I.name:"???")),u.appendChild(x("p","jcat",KE[I.cat])),u.appendChild(x("p","jtext",R?I.text:`Indice : ${I.hint}`))}function b(){c.textContent="";for(let I of Qr.filter(R=>R.cat===m)){let R=e.has(I.id),k=x("div","jfiche"+(R?"":" unknown")+(I.id===g?" on":""));k.dataset.id=I.id,k.appendChild(x("span","ji",R?I.icon:"?")),k.appendChild(x("span","jn",R?I.name:"???")),p.has(I.id)&&k.appendChild(x("i","dot")),c.appendChild(k)}}function _(){f.style.width=f.style.height="10px";let I=d.clientWidth,R=d.clientHeight,k=Math.max(120,Math.floor(Math.min(R-4,I*.62)));f.style.width=f.style.height=`${k}px`,f.width=f.height=k*2,t.drawFull(f,i());let O=a(".jmapinfo");O.textContent="";let H=Qr.filter(D=>D.cat==="lieu");O.appendChild(x("p","jbigline",`\xCEle explor\xE9e : ${Math.round(t.exploredLand()*100)} %`)),O.appendChild(x("p","",`Lieux trouv\xE9s : ${H.filter(D=>e.has(D.id)).length} / ${H.length}`)),O.appendChild(x("p","jsmall","La carte se dessine au fil de tes pas."))}function A(){let I=e.count();a(".jnum").textContent=`${I} / ${e.total} d\xE9couvertes`,a(".jbar i").style.width=`${100*I/e.total}%`;let R=m==="carte";if(!R){let k=Qr.filter(O=>O.cat===m);(!g||eo(g).cat!==m)&&(g=(k.find(O=>p.has(O.id))||k.find(O=>e.has(O.id))||k[0]).id),p.has(g)&&M(g,!1)}if(y(),h.style.display=R?"none":"",d.style.display=R?"":"none",R){_();return}S(),b()}function L(I,R){R&&eo(R)?(m=eo(R).cat,g=R):t1.some(k=>k.id===R)&&(m=R,g=null),v=I,o.classList.toggle("on",I),I&&A(),s&&s(I)}let E=I=>{I.preventDefault(),I.stopPropagation();let R=I.target.closest("[data-tab], [data-id], .jclose, .jcard");if(!R||R.classList.contains("jclose"))return L(!1);R.dataset.tab?(m=R.dataset.tab,g=null,A()):R.dataset.id&&(g=R.dataset.id,A())};return o.addEventListener("touchstart",E,{passive:!1}),o.addEventListener("mousedown",E),{get isOpen(){return v},show(I){L(!0,I)},hide(){L(!1)},toggle(){L(!v)},found(I){M(I,!0),v&&A()},refresh(){v&&A()}}}var mh=99;function i1(n={}){let e={};for(let[s,r]of Object.entries(n||{}))pt[s]&&Number.isFinite(r)&&r>0&&(e[s]=Math.min(mh,Math.floor(r)));let t=[],i=()=>{for(let s of t)s()};return{count:s=>e[s]||0,add(s,r=1){if(!pt[s]||r<=0)return 0;let o=Math.min(r,mh-(e[s]||0));return o>0&&(e[s]=(e[s]||0)+o,i()),o},remove(s,r=1){return(e[s]||0)<r?!1:(e[s]-=r,e[s]||delete e[s],i(),!0)},has(s){return Object.entries(s).every(([r,o])=>(e[r]||0)>=o)},missing(s){let r={};for(let[o,a]of Object.entries(s))(e[o]||0)<a&&(r[o]=a-(e[o]||0));return r},pay(s){if(!this.has(s))return!1;for(let[r,o]of Object.entries(s))e[r]-=o,e[r]||delete e[r];return i(),!0},list(){return Object.keys(pt).filter(s=>e[s]).map(s=>[s,e[s]])},onChange(s){t.push(s)},toJSON(){return{...e}}}}var s1=["faim","soif","energie"],Vf={soif:1/ko,faim:1/(2*ko),energie:1/(1.5*ko)},JE=.2,QE=40,qi=n=>Math.min(1,Math.max(0,n));function r1(n={}){let e={faim:1,soif:1,energie:1,zeroT:0,enabled:!0};for(let t of s1)Number.isFinite(n[t])&&(e[t]=qi(n[t]));return n.enabled===!1&&(e.enabled=!1),{get faim(){return e.faim},get soif(){return e.soif},get energie(){return e.energie},get enabled(){return e.enabled},set enabled(t){e.enabled=!!t,e.zeroT=0},get lowest(){return Math.min(e.faim,e.soif,e.energie)},get emptyFor(){return e.zeroT},step(t,i={}){if(!e.enabled)return null;let s=i.running?1.6:i.swimming?1.4:1;return e.soif=qi(e.soif-Vf.soif*t*(i.running?1.4:1)),e.faim=qi(e.faim-Vf.faim*t*(i.running?1.25:1)),i.resting?e.energie=qi(e.energie+t/90):i.sitting?e.energie=qi(e.energie+t/200):e.energie=qi(e.energie-Vf.energie*t*s),e.faim<=0||e.soif<=0||e.energie<=0?e.zeroT+=t:e.zeroT=Math.max(0,e.zeroT-t*2),e.zeroT>=QE?(e.zeroT=0,"faint"):null},speedMul(){if(!e.enabled)return 1;let t=Math.min(e.faim,e.soif,e.energie);return t<=0?.62:t<JE?.88:1},canRun(){return!e.enabled||e.energie>.05&&e.faim>0&&e.soif>0},eat(t){let i=pt[t]&&pt[t].food;return i?(e.faim=qi(e.faim+i.faim),e.soif=qi(e.soif+i.soif),!0):!1},drink(t){e.soif=qi(e.soif+t)},set(t,i){s1.includes(t)&&Number.isFinite(i)&&(e[t]=qi(i))},sleep(){e.energie=1,e.faim=qi(Math.max(.1,e.faim-.12)),e.soif=qi(Math.max(.1,e.soif-.15)),e.zeroT=0},wake(){e.faim=Math.max(e.faim,.45),e.soif=Math.max(e.soif,.45),e.energie=Math.max(e.energie,.6),e.zeroT=0},toJSON(){return{faim:e.faim,soif:e.soif,energie:e.energie,enabled:e.enabled}}}}var Mt={feu:{name:"Feu de camp",icon:"\u{1F525}",cost:{branche:4,pierre:5},work:3,r:1.2,tool:null,fire:!0,seat:!0,text:"S\u2019asseoir pr\xE8s du feu redonne de l\u2019\xE9nergie. Il \xE9claire et r\xE9chauffe la nuit."},torche:{name:"Torche plant\xE9e",icon:"\u{1F56F}\uFE0F",cost:{branche:2,fibre:1,palme:1},work:1,r:.4,tool:null,fire:!0,text:"Une flamme qui veille toute la nuit sur un chemin ou une porte."},abri:{name:"Abri de palmes",icon:"\u26FA",cost:{branche:6,palme:8,fibre:4},work:9,r:2.4,tool:"marteau",shelter:!0,text:"Un toit de palmes pour dormir \xE0 l\u2019abri et passer la nuit."},etabli:{name:"\xC9tabli",icon:"\u{1F6E0}\uFE0F",cost:{buche:4,pierre:2,fibre:2},work:9,r:1.5,tool:"marteau",text:"Le premier vrai atelier : il permet les grandes constructions en bois."},banc:{name:"Banc",icon:"\u{1FA91}",cost:{buche:3},work:4,r:1.1,tool:"marteau",seat:!0,text:"S\u2019asseoir et regarder le paysage."},cloture:{name:"Cl\xF4ture",icon:"\u{1F6A7}",cost:{branche:3,fibre:1},work:2,r:2,tool:"marteau",fence:!0,text:"Quatre m\xE8tres de cl\xF4ture en branches, pour dessiner son village."},potager:{name:"Potager",icon:"\u{1F360}",cost:{branche:4,fibre:2,buche:2},work:6,r:2,tool:"marteau",needs:"etabli",garden:!0,text:"Des patates douces poussent ici : une r\xE9colte chaque jour."},puits:{name:"Puits",icon:"\u{1FAA3}",cost:{pierre:12,buche:2,fibre:2},work:15,r:1.4,tool:"marteau",needs:"etabli",water:!0,text:"De l\u2019eau douce au c\u0153ur du village, pour boire et remplir la gourde."},cabane:{name:"Cabane",icon:"\u{1F6D6}",cost:{buche:10,palme:6,fibre:6},work:18,r:3,tool:"marteau",needs:"etabli",shelter:!0,house:!0,text:"Une petite maison de rondins o\xF9 l\u2019on peut entrer et dormir."},ponton:{name:"Ponton",icon:"\u{1F6F6}",cost:{buche:8,fibre:4},work:12,r:1.4,tool:"marteau",needs:"etabli",pier:!0,text:"Une avanc\xE9e de planches au-dessus de l\u2019eau, depuis le rivage."},maison:{name:"Maison sur pilotis",icon:"\u{1F3E0}",cost:{buche:20,palme:10,fibre:10,pierre:6},work:30,r:4,tool:"marteau",needs:"etabli",shelter:!0,house:!0,stilts:!0,text:"Une grande maison perch\xE9e, avec son escalier et sa terrasse."},tour:{name:"Tour de guet",icon:"\u{1FA9C}",cost:{buche:14,fibre:6,palme:4},work:24,r:2.2,tool:"marteau",needs:"etabli",stilts:!0,text:"On y monte par une \xE9chelle-escalier : la vue porte loin sur l\u2019\xEEle."}},gh=Object.keys(Mt),yi={length:11,width:2.2,deck:.7};function o1(n,e,t){let i=Mt[n];return i.needs&&!t.some(s=>s.type===i.needs&&s.done)?`Il faut d\u2019abord un ${Mt[i.needs].name.toLowerCase()}`:i.tool&&!e.count(i.tool)?"Il faut un marteau":e.has(i.cost)?null:"Pas assez de ressources"}function eT(n,e,t,i){let s=Mt[n],r=[[e,t]];if(s.pier){let o=Math.sin(i),a=Math.cos(i);for(let l=0;l<=yi.length;l+=1.5)for(let c of[-yi.width/2,yi.width/2])r.push([e+o*l+a*c,t+a*l-o*c]);return r}if(s.fence){let o=Math.cos(i),a=-Math.sin(i);for(let l=-2;l<=2;l+=1)r.push([e+o*l,t+a*l]);return r}for(let o of[.5,1])for(let a=0;a<8;a++)r.push([e+Math.cos(a*Math.PI/4+i)*s.r*o,t+Math.sin(a*Math.PI/4+i)*s.r*o]);return r}function a1(n,e,t,i,s){let r=Mt[n],o=eT(n,e,t,i),a=o.map(([d,f])=>s.height(d,f)),l=Math.min(...a),c=Math.max(...a);if(o.some(([d,f])=>s.blocked(d,f)))return{ok:!1,reason:"Trop pr\xE8s d\u2019un lieu de l\u2019\xEEle"};if(r.pier){let d=s.height(e,t),f=a[a.length-1];if(d<-.4||d>1.2)return{ok:!1,reason:"Le ponton part du bord de l\u2019eau"};if(f>-.6)return{ok:!1,reason:"Le bout du ponton doit \xEAtre dans l\u2019eau"};if(f<-6)return{ok:!1,reason:"L\u2019eau est trop profonde ici"}}else{if(l<.35)return{ok:!1,reason:"Les pieds dans l\u2019eau\u2026"};if(c-l>(r.stilts?2.6:r.r<1.5?1.1:1.6))return{ok:!1,reason:"Le sol est trop en pente"}}let u=new Set;for(let[d,f]of o)for(let p of s.colliders.query(d,f)){if(u.has(p)||(u.add(p),p.structure))continue;if((r.pier||r.fence?Math.min(...o.map(([m,g])=>Math.hypot(m-p.x,g-p.z)))-.4:Math.hypot(p.x-e,p.z-t)-r.r)<p.r-.15)return{ok:!1,reason:p.landmark?"Un rocher g\xEAne":"Un arbre ou un rocher g\xEAne"}}for(let d of s.structures){let f=Mt[d.type],p=Math.hypot(d.x-e,d.z-t)-(r.pier?0:r.r)-(f.pier?0:f.r);if(r.fence&&f.fence?p<-1.2:p<.3)return{ok:!1,reason:"Trop pr\xE8s d\u2019une autre construction"}}return{ok:!0,reason:null,base:r.pier?0:r.stilts?c:(l+c)/2}}var h1=Math.PI*2,vh=12,l1=1.5,c1=1,tT=2,nT={jungle:[["branche",.5],["fibre",.22],["pierre",.16],["palme",.12]],foret:[["branche",.55],["pierre",.3],["fibre",.15]],savane:[["fibre",.5],["branche",.3],["pierre",.2]],plage:[["palme",.32],["coco",.22],["pierre",.2],["branche",.26]],volcan:[["pierre",1]],falaises:[["pierre",.6],["fibre",.4]]},iT={jungle:.55,foret:.5,savane:.45,plage:.5,volcan:.35,falaises:.42},sT=(n,e)=>((n*73856093^e*19349663)>>>0)+7;function rT(n,e){let t=e*n.reduce((i,[,s])=>i+s,0);for(let[i,s]of n)if(t-=s,t<=0)return i;return n[n.length-1][0]}function oT(n,e,t,i,s=()=>!1){let r=ht(sT(n,e)),o=[];for(let a=0;a<2;a++){let l=(n+r())*vh,c=(e+r())*vh,u=r(),h=r(),d=r()*h1,f=t(l,c);if(f<.4)continue;let p=i(l,c,f),v=iT[p];!v||u>v||Math.hypot(l-Ve.x,c-Ve.z)<Ve.craterRadius+3||ws(l,c).m>.3||s(l,c)||o.push({id:`${n}:${e}:${a}`,item:rT(nT[p],h),x:l,z:c,rot:d})}return o}var Ir={cocotier:{item:"coco",n:[1,2],act:"shake",label:"Secouer le cocotier",share:.75},bananier:{item:"banane",n:[2,3],act:"reach",label:"Cueillir des bananes",share:.65},buisson:{item:"baies",n:[2,4],act:"pick",label:"Cueillir des baies",share:.45},figuier:{item:"figue",n:[2,3],act:"shake",label:"Secouer le figuier",share:.5}},sr={cocotier:{hp:6,give:{buche:3,palme:3}},palmier:{hp:4,give:{buche:2,palme:3}},acacia:{hp:6,give:{buche:4,branche:2}},pin:{hp:6,give:{buche:4,branche:2}},feuillu:{hp:6,give:{buche:4,branche:2}},arbremort:{hp:3,give:{buche:2,branche:3}},bambou:{hp:6,give:{buche:4}},bananier:{hp:3,give:{palme:2,fibre:1}},fougere:{hp:3,give:{palme:2,fibre:2}},buisson:{hp:3,give:{branche:2,fibre:2}}},aT=new Set(["fromager","figuier","baobab"]),lT=n=>(Math.sin(n.x*91.7+n.z*37.3)*43758.5453%1+1)%1,u1=n=>!!Ir[n.type]&&!n.giant&&lT(n)<Ir[n.type].share,xh=n=>`${n.type}@${Math.round(n.x*10)},${Math.round(n.z*10)}`;function Gf(n){let e=new Un(1,0),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),o=t.getZ(i),a=1+.18*Math.sin(s*5+n)*Math.cos(o*4-n);t.setXYZ(i,s*a,r*a*.6,o*a)}return e.computeVertexNormals(),e}var cT={branche:()=>ft([tt(new _t(.028,.04,1.1,6).rotateZ(Math.PI/2).translate(0,.04,0),8017460),tt(new _t(.014,.022,.42,5).rotateZ(Math.PI/2-.6).translate(.18,.06,.1),8017460),tt(new _t(.012,.02,.32,5).rotateZ(-Math.PI/2-.5).rotateY(.8).translate(-.25,.05,-.07),7162668),tt(new Jt(.07,6,4).scale(1.6,.4,1).translate(.36,.09,.17),6064698)]),pierre:()=>ft([tt(Gf(1).scale(.17,.17,.14).translate(0,.05,0),9276036),tt(Gf(2).scale(.11,.11,.1).translate(.2,.035,.08),7828333),tt(Gf(3).scale(.08,.08,.09).translate(-.15,.03,.12),10130829)]),fibre:()=>{let n=[];for(let e=0;e<11;e++){let t=(e/11-.5)*.35;n.push(tt(new xt(.9,.012,.025).rotateY(t).translate(0,.03+e%3*.012,(e-5)*.012),e%2?13219422:11119957))}return n.push(tt(new Oi(.06,.014,4,10).rotateY(Math.PI/2).translate(.05,.04,0),8215604)),ft(n)},palme:()=>{let n=[tt(new _t(.012,.025,1.6,5).rotateZ(Math.PI/2).translate(0,.03,0),9210428)];for(let e=0;e<14;e++){let t=e/13*1.4-.65,i=.42*(1-Math.abs(t+.1)*.6);for(let s of[-1,1])n.push(tt(new xt(.07,.008,i).translate(0,0,s*i/2).rotateY(s*.45).translate(t,.035,0),e%2?5212725:6199868))}return ft(n)},coco:()=>tt(new Jt(.13,9,7).scale(1,.9,1.1).translate(0,.11,0),7031342)},uT={coco:()=>ft([0,1,2].map(n=>tt(new Jt(.15,8,6).translate(Math.cos(n*2.1)*.2,-.1*n,Math.sin(n*2.1)*.2),n===1?8030778:6253870))),banane:()=>{let n=[tt(new _t(.03,.03,.9,5).translate(0,.1,0),7043628)];for(let e=0;e<12;e++){let t=e*2.4,i=-.25+Math.floor(e/4)*.16;n.push(tt(new _t(.035,.028,.24,5).rotateZ(.5).rotateY(t).translate(Math.cos(t)*.1,i,Math.sin(t)*.1),e%3?14206524:12042810))}return ft(n)},baies:()=>{let n=[],e=ht(4);for(let t=0;t<16;t++){let i=e()*h1,s=.15+e()*1.1,r=.95;n.push(tt(new Jt(.055,5,4).translate(Math.cos(i)*Math.cos(s)*r,Math.sin(s)*r*.75,Math.sin(i)*Math.cos(s)*r),t%3?3887016:12729166))}return ft(n)}},hT=()=>ft([tt(new _t(.22,.3,.45,8).translate(0,.2,0),7228976),tt(new _t(.2,.2,.02,8).translate(0,.43,0),13807738)]);function d1(n,e={}){let{items:t,vegetation:i,colliders:s,height:r,biomeOf:o}=n,a=new Dt;a.name="resources";let l=On(),c=(U,w)=>s.query(U,w).some(T=>!T.structure&&Math.hypot(T.x-U,T.z-w)<T.r+.35),u=new Map(Object.entries(e.taken||{}).filter(([,U])=>Number.isFinite(U))),h=new Map(Object.entries(e.picked||{}).filter(([,U])=>Number.isFinite(U))),d=new Map,f=new Map(t.map(U=>[xh(U),U]));for(let[U,w]of Object.entries(e.cut||{})){let T=f.get(U);T&&Number.isFinite(w)&&(d.set(T,w),i.setHidden(T,!0),s.setPlant(T,!1))}let p={x:1e9,z:1e9,plants:[]},v=new Map;for(let U of t){if(!Ir[U.type]&&!sr[U.type]&&!aT.has(U.type))continue;let w=`${Math.floor(U.x/32)},${Math.floor(U.z/32)}`;v.has(w)||v.set(w,[]),v.get(w).push(U)}let m=new Map,g=(U,w)=>{let T=`${U},${w}`;return m.has(T)||m.set(T,oT(U,w,r,o,c)),m.get(T)},x=(U,w)=>{let T=new ai(U,l,w);return T.count=0,T.frustumCulled=!1,a.add(T),T},M=Object.fromEntries(Object.entries(cT).map(([U,w])=>[U,x(w(),80)])),y=Object.fromEntries(Object.entries(uT).map(([U,w])=>[U,x(w(),60)])),S=x(hT(),40),b=new ke,_=new Rt,A=new V(0,1,0),L=new V,E=new V,I=[],R=[],k=!0,O=0;function H(U,w,T){R=[];let C=Math.floor(U/vh),F=Math.floor(w/vh),P={};for(let J of Object.keys(M))P[J]=0;for(let J=F-3;J<=F+3;J++)for(let ie=C-3;ie<=C+3;ie++)for(let xe of g(ie,J)){let ze=u.get(xe.id);if(ze!==void 0&&T-ze<l1||n.covered&&n.covered(xe.x,xe.z))continue;let Ce=M[xe.item],Ge=P[xe.item];Ge>=Ce.instanceMatrix.count||(_.setFromAxisAngle(A,xe.rot),b.compose(L.set(xe.x,r(xe.x,xe.z),xe.z),_,E.set(1,1,1)),Ce.setMatrixAt(Ge,b),P[xe.item]=Ge+1,R.push(xe))}for(let[J,ie]of Object.entries(M))ie.count=P[J],ie.instanceMatrix.needsUpdate=!0;p.plants=[];let N=Math.floor(U/32),$=Math.floor(w/32);for(let J=$-1;J<=$+1;J++)for(let ie=N-1;ie<=N+1;ie++)p.plants.push(...v.get(`${ie},${J}`)||[]);let q={coco:0,banane:0,baies:0},Z=0;for(let J of p.plants){if((J.x-U)**2+(J.z-w)**2>2304)continue;if(d.has(J)){Z<S.instanceMatrix.count&&J.type!=="buisson"&&J.type!=="fougere"&&J.type!=="bananier"&&(b.compose(L.set(J.x,r(J.x,J.z)-.05,J.z),_.setFromAxisAngle(A,J.r),E.setScalar(J.s*(J.type==="palmier"||J.type==="cocotier"?.8:1.1))),S.setMatrixAt(Z++,b));continue}let xe=Ir[J.type];if(!xe||!u1(J)||!D(J,T)||!y[xe.item])continue;let ze=y[xe.item];if(q[xe.item]>=ze.instanceMatrix.count)continue;let Ce=i.crown(J.type),Ge=Math.cos(J.r),et=Math.sin(J.r),ct=ea(r,J),St=Ce.x,ot=Ce.z,Ke=Ce.top*.84;xe.item==="banane"&&(St=Ce.x*.4+.35,ot=Ce.z*.4,Ke=Ce.top*.58),xe.item==="baies"&&(St=0,ot=0,Ke=Ce.top*.42);let yt=J.x+(St*Ge+ot*et)*J.s,Ut=J.z+(-St*et+ot*Ge)*J.s,wt=xe.item==="baies"?J.s*.95:J.s;b.compose(L.set(yt,ct+Ke*J.s,Ut),_.setFromAxisAngle(A,J.r),E.setScalar(wt)),ze.setMatrixAt(q[xe.item]++,b)}for(let[J,ie]of Object.entries(y))ie.count=q[J]||0,ie.instanceMatrix.needsUpdate=!0;S.count=Z,S.instanceMatrix.needsUpdate=!0,p.x=U,p.z=w,k=!1}function D(U,w){let T=h.get(xh(U));return T===void 0||w-T>=c1}return{group:a,get pickups(){return R},get plants(){return p.plants},isCut:U=>d.has(U),refresh(){k=!0},hasFruit:(U,w)=>u1(U)&&!d.has(U)&&D(U,w),update(U,w,T,C){(k||Math.hypot(w-p.x,T-p.z)>6)&&H(w,T,C);for(let F=I.length-1;F>=0;F--){let P=I[F];P.t+=U;let N=Math.min(1,(P.t/1.7)**2)*(Math.PI/2-.12),$=Math.max(0,P.t-3.4)*.9,q=new ke().makeRotationAxis(P.axis,N),Z=new ke().makeTranslation(P.x,P.y-$,P.z),J=new ke().makeTranslation(-P.x,-P.y,-P.z);P.one.set(Z.multiply(q).multiply(J).multiply(P.one.base)),P.t>1.7&&!P.landed&&(P.landed=!0,P.onLand&&P.onLand()),P.t>5.2&&(a.remove(P.one.group),I.splice(F,1))}if(O-=U,O<=0){O=2;for(let[F,P]of d)C-P<tT||Math.hypot(F.x-w,F.z-T)<40||(d.delete(F),i.setHidden(F,!1),s.setPlant(F,!0),k=!0)}},take(U,w){let T=R.find(C=>C.id===U);return T?(u.set(U,w),k=!0,T.item):null},pickFruit(U,w,T=Math.random){let C=Ir[U.type];return!C||!this.hasFruit(U,w)?null:(h.set(xh(U),w),k=!0,{item:C.item,n:C.n[0]+Math.floor(T()*(C.n[1]-C.n[0]+1))})},fell(U,w,T,C,F){let P=sr[U.type];if(!P||d.has(U))return null;d.set(U,w),i.setHidden(U,!0),s.setPlant(U,!1);let N=i.single(U);a.add(N.group);let $=U.x-T,q=U.z-C,Z=Math.hypot($,q)||1,J=ea(r,U);return I.push({one:N,t:0,x:U.x,y:J,z:U.z,axis:new V(q/Z,0,-$/Z),onLand:F,landed:!1}),k=!0,{...P.give}},toJSON(){return{taken:Object.fromEntries(u),picked:Object.fromEntries(h),cut:Object.fromEntries([...d].map(([U,w])=>[xh(U),w]))}},prune(U){for(let[w,T]of u)U-T>l1&&u.delete(w);for(let[w,T]of h)U-T>c1&&h.delete(w)}}}var Mh=1.8,Wf=n=>n>.8||n<.22,Al=n=>n.charAt(0).toLowerCase()+n.slice(1),yh=["hache","marteau","couteau","lance","arc","torche","gourde"],dT={hache:"axe",marteau:"hammer",couteau:"knife",lance:"spear",arc:"bow",torche:"torch",gourde:"gourd"};function ra(n,e,t){let i=Mt[n.type];if(i.pier){let s=Math.sin(n.rot),r=Math.cos(n.rot),o=e-n.x,a=t-n.z,l=Math.max(0,Math.min(yi.length,o*s+a*r));return Math.hypot(o-s*l,a-r*l)-yi.width/2}if(i.fence){let s=Math.cos(n.rot),r=-Math.sin(n.rot),o=e-n.x,a=t-n.z,l=Math.max(-2,Math.min(2,o*s+a*r));return Math.hypot(o-s*l,a-r*l)-.2}return Math.hypot(e-n.x,t-n.z)-i.r}var fT=n=>Object.keys(yf).reduce((e,t)=>e+n.count(t),0);function Xf(n){let e=Math.sin(n.yaw),t=Math.cos(n.yaw),i=n.hand||null,s=i===null,r=null,o=(u,h,d,f,p)=>{let v=d-n.x,m=f-n.z,g=Math.hypot(v,m),x=g>.05?(v*e+m*t)/g:1,M=Math.max(0,h)+p+(1-x)*.35;(!r||M<r.score)&&(r={...u,score:M})};if(s)for(let u of n.pickups){let h=Math.hypot(u.x-n.x,u.z-n.z);h<Mh&&o({kind:"pickup",target:u,label:`Ramasser : ${Al(pt[u.item].name)}`,icon:pt[u.item].icon},h,u.x,u.z,0)}if(s||i==="hache")for(let u of n.plants){if(n.cut(u))continue;let h=Math.hypot(u.x-n.x,u.z-n.z)-n.plantR(u);if(!(h>Mh)){if(s&&n.fruit(u)){let d=Ir[u.type];o({kind:"fruit",target:u,label:d.label,icon:pt[d.item].icon},h,u.x,u.z,.2)}else if(i==="hache"&&sr[u.type]&&!u.giant){let d=u.type==="buisson"||u.type==="fougere";o({kind:"chop",target:u,label:d?"Couper \xE0 la hache":"Abattre l\u2019arbre",icon:"\u{1FA93}"},h,u.x,u.z,.6)}}}let a=i==="gourde"&&n.gourdLow,l=s&&n.thirsty||i==="gourde"&&(n.gourdLow||n.thirsty),c=a?"Remplir la gourde":"Boire";if(l)for(let u of n.water){let h=Math.hypot(u.x-n.x,u.z-n.z)-u.r;h<.6&&o({kind:"drink",target:u,label:c,icon:a?"\u{1F9C9}":"\u{1F4A7}"},h,u.x,u.z,.3)}for(let u of n.carcasses||[]){let h=Math.hypot(u.x-n.x,u.z-n.z)-(u.id==="gazelle"?.5:.1);h>Mh||(u.id==="crabe"&&s?o({kind:"collect",target:u,label:"Ramasser le crabe",icon:pt.crabe.icon},h,u.x,u.z,0):u.id==="gazelle"&&i==="couteau"&&o({kind:"skin",target:u,label:"D\xE9pecer la gazelle",icon:"\u{1F52A}"},h,u.x,u.z,0))}for(let u of n.structures){let h=Mt[u.type],d=ra(u,n.x,n.z);if(!(d>1.6)){if(!u.done){(i==="marteau"||s&&!h.tool)&&o({kind:"build",target:u,label:`Construire : ${Al(h.name)}`,icon:"\u{1F528}"},d,u.x,u.z,-.3);continue}h.shelter&&(Wf(n.tod)||n.tired)&&o({kind:"sleep",target:u,label:Wf(n.tod)?"Dormir jusqu\u2019au matin":"Faire une sieste",icon:"\u{1F319}"},d,u.x,u.z,.4),h.seat&&o({kind:"sit",target:u,label:h.fire?"S\u2019asseoir pr\xE8s du feu":"S\u2019asseoir sur le banc",icon:h.fire?"\u{1F525}":"\u{1FA91}"},d,u.x,u.z,.9),h.fire&&h.seat&&n.raw>0&&o({kind:"cook",target:u,label:`Faire griller (${n.raw})`,icon:"\u{1F356}"},d,u.x,u.z,.2),h.garden&&n.now-(u.harvest??0)>=1&&o({kind:"harvest",target:u,label:"R\xE9colter les patates douces",icon:"\u{1F360}"},d,u.x,u.z,.1),h.water&&l&&o({kind:"drink",target:u,label:c,icon:a?"\u{1F9C9}":"\u{1F4A7}"},d,u.x,u.z,.3)}}return r&&delete r.score,r}var f1=new Set(["sleep","sit","cook","harvest"]);function pT(n,e,t=Xf(n)){let i=n.hand||null;if(!(t&&!f1.has(t.kind)))for(let s of[null,"couteau","marteau"]){if(s===i||s&&!e.includes(s))continue;let r=Xf({...n,hand:s});if(r&&!f1.has(r.kind))return s}}function mT(n,e,t,i,s){let r=Mt[n],o=Math.sin(i),a=Math.cos(i);if(r.pier)return{x:e+o*1.4,z:t+a*1.4,rot:i+s};if(r.fence)return{x:e+o*1.6,z:t+a*1.6,rot:i+s};let l=r.r+1.2;return{x:e+o*l,z:t+a*l,rot:i+Math.PI+s}}function p1(n,e={}){let{player:t,model:i,day:s,inv:r,surv:o,res:a,structs:l,hunt:c}=n,u={work:null,pending:null,gourd:Number.isFinite(e.gourd)?Math.max(0,Math.min(Ci.sips,e.gourd)):0,shelter:e.shelter&&Number.isFinite(e.shelter.x)&&Number.isFinite(e.shelter.z)?e.shelter:null,hp:new Map,action:null,findT:0,placing:null,lockUntil:0,lowSaid:{faim:!1,soif:!1,energie:!1},sitting:null,hand:yh.includes(e.hand)&&r.count(e.hand)>0?e.hand:null,nightSaid:!1,suggest:void 0},h=()=>performance.now(),d=()=>h()<u.lockUntil,f=()=>n.now(),p=w=>r.count(w)>0,v=w=>{let T=n.colliders.circlesOf?n.colliders.circlesOf(w):null;return T&&T.length?T[0].r:(w.type==="buisson"?.8:w.type==="fougere"?.6:.4)*w.s};function m(w,T){let C=w-t.pos[0],F=T-t.pos[2];Math.hypot(C,F)>.05&&(t.yaw=Math.atan2(C,F))}function g(w,T){let C=r.add(w,T);return C>0?n.gains(`+${C} ${pt[w].name}`,pt[w].icon):n.toast("Ton sac est plein de",pt[w].icon,pt[w].name.toLowerCase()),C}function x(w,T,C){i.hold(T||null),i.act(w),u.pending=C?{action:w,run:C,t:0}:null}function M(w){if(!w||d())return;let T=w.target;switch(w.kind){case"pickup":m(T.x,T.z),x("pick",null,()=>{let C=a.take(T.id,f());C&&g(C,1)});break;case"fruit":{m(T.x,T.z);let C=Ir[T.type];x(C.act,null,()=>{let F=a.pickFruit(T,f());F&&(g(F.item,F.n),n.audio.sfx("pick"))});break}case"chop":m(T.x,T.z),u.hp.has(T)||u.hp.set(T,sr[T.type].hp),u.work={kind:"chop",target:T,stop:!1},x("chop","axe",null);break;case"build":m(T.x,T.z),u.work={kind:"build",target:T,stop:!1},x("build",u.hand==="marteau"?"hammer":null,null);break;case"drink":m(T.x,T.z),x("drink",null,()=>{o.drink(pg),u.hand==="gourde"&&u.gourd<Ci.sips?(u.gourd=Ci.sips,n.gains("Gourde remplie","\u{1F9C9}")):n.gains("Fra\xEEche !","\u{1F4A7}")});break;case"sip":_();break;case"sit":Mt[T.type].fire?(m(T.x,T.z),i.hold(null),i.act("sit")):(n.teleport(T.x+Math.sin(T.rot)*.05,T.z+Math.cos(T.rot)*.05,T.rot,!0),i.hold(null),i.act("seat")),u.sitting=T;break;case"harvest":m(T.x,T.z),x("pick",null,()=>{T.harvest=f(),g("patate",2+Math.floor(Math.random()*2)),n.save()});break;case"sleep":y(T);break;case"shoot":{let C=c.lock();if(!C)return;m(C.prey.x,C.prey.z);let F=C.weapon==="arc";x(F?"shoot":"throw",F?"bow":"spear",()=>{let P=Math.sin(t.yaw),N=Math.cos(t.yaw);i.release(),c.release(F?[t.pos[0]+P*.6,t.pos[1]+1.45,t.pos[2]+N*.6]:[t.pos[0]+P*.5-N*.15,t.pos[1]+1.7,t.pos[2]+N*.5+P*.15])});break}case"skin":m(T.x,T.z),x("skin","knife",()=>{if(T.o.state==="dead"){n.fauna.remove(T);for(let[C,F]of Object.entries(br[T.id].meat))g(C,F);n.save()}});break;case"collect":m(T.x,T.z),x("pick",null,()=>{if(T.o.state==="dead"){n.fauna.remove(T);for(let[C,F]of Object.entries(br[T.id].meat))g(C,F)}});break;case"cook":m(T.x,T.z),x("cook","skewer",()=>{for(let[C,F]of Object.entries(yf)){let P=r.count(C);P&&r.remove(C,P)&&g(F,P)}n.audio.sfx("sizzle"),n.save()});break;default:}}function y(w){let T=Wf(s.tod);i.hold(null),i.act("sleep"),u.lockUntil=h()+4200,u.shelter={x:w.x,z:w.z,type:w.type},n.veil.show(T?"Bonne nuit\u2026":"Une petite sieste\u2026",T?"\u{1F319}":"\u{1F4A4}"),setTimeout(()=>{T?s.skipTo(.27):s.tod=Math.min(.79,s.tod+.1),o.sleep(),n.save()},1700),setTimeout(()=>{n.veil.hide(),i.cancel(),n.toast(T?"Le jour se l\xE8ve :":"Petite sieste :",T?"\u2600\uFE0F":"\u{1F60A}",T?"quelle bonne nuit !":"te revoil\xE0 en forme")},3400)}function S(){let w=o.soif<=0?"de soif":o.faim<=0?"de faim":"d\u2019\xE9puisement";u.work=null,u.pending=null,u.lockUntil=h()+4600,c&&c.unlock(),i.cancel(),n.veil.show(`Tu t\u2019\xE9vanouis ${w}\u2026`,"\u{1F4AB}"),setTimeout(()=>{let T=u.shelter&&l.list.find(C=>C.done&&Mt[C.type].shelter&&Math.hypot(C.x-u.shelter.x,C.z-u.shelter.z)<.5);T?n.teleport(T.x+Math.sin(T.rot)*(Mt[T.type].r+1.2),T.z+Math.cos(T.rot)*(Mt[T.type].r+1.2),T.rot):n.teleport(n.spawn.x,n.spawn.z,n.spawn.yaw),o.wake(),s.tod=(s.tod+.08)%1,n.save()},1800),setTimeout(()=>{n.veil.hide(),n.toast("Tu te r\xE9veilles","\u{1F305}",u.shelter?"\xE0 ton abri, rien n\u2019est perdu":"sur la plage, rien n\u2019est perdu")},3800)}function b(w){return!mg(w)||!r.count(w)||i.busy||d()?!1:(x("eat",w==="coco"?"coconut":"fruit",()=>{r.remove(w,1)&&(o.eat(w),n.gains(`Miam : ${Al(pt[w].name)}`,pt[w].icon))}),!0)}function _(){return!p("gourde")||u.gourd<=0||i.busy||d()?!1:(x("drink",null,()=>{u.gourd=Math.max(0,u.gourd-1),o.drink(Ci.soif),n.gains(`Gourde : ${u.gourd}/${Ci.sips}`,"\u{1F9C9}")}),!0)}function A(w){let T=Rs[w];return T?!T.gives&&p(w)?"D\xE9j\xE0 dans ton sac":T.needs&&!p(T.needs)?`Il faut d\u2019abord : ${Al(pt[T.needs].name)}`:T.gives&&r.count(w)+T.gives>mh?"Ton sac en est plein":r.has(T.cost)?"":"Il te manque des ressources":"Inconnu"}function L(w){let T=Rs[w];return!T||A(w)||!r.pay(T.cost)?!1:(r.add(w,T.gives||1),w==="gourde"&&(u.gourd=0),i.hold(null),i.act("craft"),n.audio.sfx("craft"),n.toast("Fabriqu\xE9 :",pt[w].icon,T.gives?`${T.gives} ${Al(pt[w].name)}`:pt[w].name),(w==="arc"||w==="lance")&&!u.huntTip&&(u.huntTip=!0,setTimeout(()=>n.toast("Pour chasser :","\u{1F3AF}",`prends ${w==="arc"?"l\u2019arc":"la lance"} dans la barre du bas, puis tourne la vue vers un animal`),2700)),n.save(),!0)}function E(w){return o1(w,r,l.list)}function I(w){if(E(w))return!1;k();let T=n.makeGhost(w);return u.placing={type:w,turn:0,ghost:T,spot:null,check:null},!0}function R(){u.placing&&(u.placing.turn+=Math.PI/4)}function k(){u.placing&&(n.dropGhost(u.placing.ghost),u.placing=null)}function O(){let w=u.placing;if(!w||!w.check||!w.check.ok)return!1;if(!r.pay(Mt[w.type].cost))return n.toast("Il te manque","\u{1F392}","des ressources"),k(),!1;let T=l.add(w.type,w.spot.x,w.spot.z,w.spot.rot,w.check.base,f());return n.audio.sfx("place"),k(),n.save(),ra(T,t.pos[0],t.pos[2])<1.8&&M({kind:"build",target:T}),!0}function H(){let w=u.placing;if(!w)return;let T=mT(w.type,t.pos[0],t.pos[2],t.yaw,w.turn);(!w.spot||Math.hypot(T.x-w.spot.x,T.z-w.spot.z)>.04||Math.abs(T.rot-w.spot.rot)>.01)&&(w.spot=T,w.check=a1(w.type,T.x,T.z,T.rot,{height:n.ground,colliders:n.colliders,structures:l.list,blocked:n.blocked}),w.ghost.setOk(w.check.ok));let F=w.check.ok?w.check.base:n.ground(T.x,T.z);w.ghost.group.position.set(T.x,F,T.z),w.ghost.group.rotation.y=T.rot}function D(w){if(u.pending&&u.pending.action===w){let C=u.pending;u.pending=null,C.run();return}let T=u.work;if(T){if(T.kind==="chop"&&w==="chop"){let C=T.target;if(a.isCut(C)){u.work=null;return}let F=(u.hp.get(C)??sr[C.type].hp)-1;if(u.hp.set(C,F),F<=0){u.hp.delete(C);let P=C.type!=="buisson"&&C.type!=="fougere"&&C.type!=="bananier";P&&n.audio.sfx("creak");let N=a.fell(C,f(),t.pos[0],t.pos[2],()=>{P&&n.audio.sfx("thud")});if(N)for(let[$,q]of Object.entries(N))g($,q);u.work=null,i.cancel(),n.save()}}else if(T.kind==="build"&&w==="build"){let C=T.target;l.hammer(C)&&(u.work=null,i.cancel(),n.audio.sfx("built"),n.toast("Construction termin\xE9e :",Mt[C.type].icon,Mt[C.type].name),n.onBuilt&&n.onBuilt(C),n.save())}}}function U(w,T){if(u.pending&&(u.pending.t+=w,!i.busy&&u.pending.t>.3)){let q=u.pending;u.pending=null,q.run()}let C=u.work;if(C&&!i.busy){let q=C.kind==="chop"?a.isCut(C.target):C.target.done||!l.list.includes(C.target),Z=C.kind==="chop"?Math.hypot(C.target.x-t.pos[0],C.target.z-t.pos[2])-v(C.target)>Mh+.5:ra(C.target,t.pos[0],t.pos[2])>2.4;C.stop||q||Z?u.work=null:(m(C.target.x,C.target.z),i.act(C.kind))}u.sitting&&i.action!=="sit"&&i.action!=="seat"&&(u.sitting=null),u.sitting&&!i.busy&&(u.sitting=null);let F=!!(u.sitting&&Mt[u.sitting.type].fire)||i.action==="sleep";if(o.step(w,{running:T.running,swimming:T.swimming,resting:F,sitting:!!u.sitting&&!F})==="faint"&&!d()&&S(),o.enabled){let q={soif:["Tu as soif\u2026","\u{1F4A7}","bois \xE0 une source ou mange une noix de coco"],faim:["Tu as faim\u2026","\u{1F34C}","cueille des fruits ou fais griller du gibier"],energie:["Plus beaucoup d\u2019\xE9nergie\u2026","\u26A1","assieds-toi pr\xE8s d\u2019un feu ou dors dans un abri"]};for(let Z of["soif","faim","energie"])o[Z]<.2&&!u.lowSaid[Z]&&(u.lowSaid[Z]=!0,n.toast(q[Z][0],q[Z][1],q[Z][2]),n.audio.sfx("need")),o[Z]>.3&&(u.lowSaid[Z]=!1)}let N=!u.placing&&!d()&&t.mode==="walk"&&!u.work&&!u.sitting&&!i.busy;if(c){c.update(w,N);let q=c.locked;if(q&&(i.action==="shoot"||i.action==="throw")){let J=Math.atan2(q.prey.x-t.pos[0],q.prey.z-t.pos[2])-t.yaw;for(;J>Math.PI;)J-=Math.PI*2;for(;J<-Math.PI;)J+=Math.PI*2;t.yaw+=J*(1-Math.exp(-12*w))}else q&&!i.busy&&c.unlock()}if(u.findT-=w,u.findT<=0){u.findT=.15;let q=u.placing||d()||t.mode!=="walk"?null:{x:t.pos[0],z:t.pos[2],yaw:t.yaw,tod:s.tod,now:f(),hand:u.hand,pickups:a.pickups,plants:a.plants,plantR:v,fruit:ze=>a.hasFruit(ze,f()),cut:a.isCut,water:n.water,structures:l.list,thirsty:o.soif<.97||!o.enabled,tired:o.enabled&&o.energie<.5,gourdLow:u.gourd<Ci.sips,carcasses:n.fauna?n.fauna.carcasses():[],raw:fT(r)},Z=q?Xf(q):null,J=c&&N?c.aim:null,ie=J?{kind:"shoot",target:J,label:As[J.weapon].label,icon:As[J.weapon].icon}:null,xe=!Z&&N&&u.hand==="gourde"&&u.gourd>0?{kind:"sip",label:`Boire une gorg\xE9e (${u.gourd}/${Ci.sips})`,icon:"\u{1F9C9}"}:null;u.action=ie||Z||xe,u.suggest=q&&!ie&&!xe?pT(q,yh.filter(p),Z):void 0}if(H(),u.hand&&!r.count(u.hand)&&(u.hand=null),!i.busy&&!u.work){let q=u.hand==="lance"&&c&&c.spearOut,Z=u.hand&&!q&&t.mode!=="swim"?dT[u.hand]:null;i.held!==Z&&i.hold(Z)}let $=s.tod>.78||s.tod<.24;$&&p("torche")&&u.hand!=="torche"&&!u.nightSaid&&!d()&&(u.nightSaid=!0,n.toast("La nuit tombe :","\u{1F525}","prends ta torche dans la barre du bas")),$||(u.nightSaid=!1)}return{update:U,onImpact:D,get action(){return u.action},get work(){return u.work},get placing(){return u.placing},get locked(){return d()},get gourd(){return u.gourd},get shelter(){return u.shelter},get torchLit(){return i.held==="torch"},get hand(){return u.hand},get suggest(){return u.suggest},bar(){return[null,...yh.filter(w=>r.count(w)>0)]},select(w){if(d()||u.placing)return u.hand;let T=w===u.hand||w===null?null:r.count(w)>0&&yh.includes(w)?w:u.hand;return T===u.hand&&w!==u.hand||(u.work&&(u.work.stop=!0,u.work=null,i.cancel()),c&&c.unlock(),u.hand=T,u.findT=0,u.hand==="arc"&&!r.count("fleche")&&n.toast("Pas de fl\xE8ches :","\u{1FAB6}","fabrique-en dans ton sac")),u.hand},press(){if(u.work){u.work.stop=!0,i.cancel(),u.work=null;return}i.busy||M(u.action)},interrupt(){u.work&&(u.work.stop=!0,u.work=null)},hp:w=>u.hp.get(w),eat:b,sip:_,craft:L,craftLock:A,canBuild:E,placeStart:I,placeTurn:R,placeCancel:k,placeConfirm:O,faint:S,toJSON(){return{gourd:u.gourd,shelter:u.shelter,hand:u.hand}}}}var qf=Math.PI*2,oa=11567696,ds=9068346,sn=8017460,Yi=6242600,Yf=9276036,m1=7302246,gT=[10267474,11774298,9214533],$f=13217914,_h=new ke,bh=new Rt,g1=new mi,x1=new V,v1=new V,jf=new V,Zf=new V,xT=new V(0,1,0);function Kf(n){let e=new Un(1,0),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),o=t.getZ(i),a=1+.2*Math.sin(s*4.3+n)*Math.cos(o*3.7-n);t.setXYZ(i,s*a,r*a,o*a)}return e.computeVertexNormals(),e}var Qf=class{constructor(e){this.list=[],this.colliders=[],this.floors=[],this.fires=[],this.rand=ht(e)}add(e,t,i,s,r,o=0,a=0,l=0,c=1,u=c,h=c,d=0,f="low"){g1.set(a,o,l,"YXZ"),bh.setFromEuler(g1),_h.compose(x1.set(i,s,r),bh,v1.set(c,u,h)),this.list.push({geo:tt(e,t).applyMatrix4(_h),stage:d,layer:f})}pole(e,t,i,s,r=0,o="low",a=6){jf.set(...e),Zf.set(...t);let l=Zf.clone().sub(jf),c=l.length(),u=new _t(i*.9,i,c,a);bh.setFromUnitVectors(xT,l.normalize()),_h.compose(x1.copy(jf).add(Zf).multiplyScalar(.5),bh,v1.set(1,1,1)),this.list.push({geo:tt(u,s).applyMatrix4(_h),stage:r,layer:o})}block(e,t,i){this.colliders.push({x:e,z:t,r:i})}wall(e,t,i,s,r=.3,o=.5){let a=Math.hypot(i-e,s-t),l=Math.max(1,Math.round(a/o));for(let c=0;c<=l;c++)this.block(e+(i-e)*c/l,t+(s-t)*c/l,r)}floor(e,t,i,s,r,o=r){this.floors.push({x0:e,x1:t,z0:i,z1:s,y0:r,y1:o})}thatch(e,t,i,s,r=5){let o=e[0],a=e[1],l=e[2],c=t[0],u=t[1],h=t[2],d=Math.hypot(c-o,u-a,h-l),f=Math.atan2(u-a,Math.hypot(c-o,h-l)),p=Math.atan2(c-o,h-l);for(let v=0;v<r;v++){let m=(v+.5)/r,g=o+(c-o)*m,x=a+(u-a)*m,M=l+(h-l)*m;this.add(new xt(i,.09,d/r*1.35),gT[v%3],g,x+.03*(v%2),M,p,-f,0,1,1,1,s,"roof")}}},vT={feu(n){for(let e=0;e<9;e++){let t=e/9*qf;n.add(Kf(e),e%2?Yf:m1,Math.cos(t)*.62,.06,Math.sin(t)*.62,t,0,0,.2,.15,.17,0)}n.add(new _t(.5,.55,.05,10),3813417,0,.02,0,0,0,0,1,1,1,0);for(let e=0;e<5;e++){let t=e/5*qf+.3;n.pole([Math.cos(t)*.42,.02,Math.sin(t)*.42],[Math.cos(t)*.05,.62,Math.sin(t)*.05],.05,e%2?sn:Yi,1)}n.block(0,0,.75),n.fires.push({x:0,y:.32,z:0,s:1.25})},torche(n){n.pole([0,-.3,0],[0,1.55,0],.045,sn,0),n.add(new _t(.09,.06,.2,7),4863268,0,1.6,0,0,0,0,1,1,1,0),n.add(new Oi(.075,.02,4,8),$f,0,1.52,0,0,Math.PI/2,0,1,1,1,0),n.block(0,0,.15),n.fires.push({x:0,y:1.78,z:0,s:.5})},abri(n){for(let s of[-1.7,1.7])for(let r of[-1,1])n.pole([r*1.35*1.05,-.2,s],[r*.1,2.05+.15,s],.06,sn,0);n.pole([0,2.05,-1.7-.25],[0,2.05,1.7+.25],.06,Yi,0);for(let s of[-1,1])n.pole([s*1.35,.25,-1.7],[s*1.35,.25,1.7],.045,sn,1),n.pole([s*1.35*.5,2.05*.6,-1.7],[s*1.35*.5,2.05*.6,1.7],.04,sn,1),n.thatch([s*(1.35+.1),.05,0],[s*.05,2.05+.12,0],2*1.7+.6,2,5);n.add(new xt(1.4,.12,2.6),9083464,0,.06,-.2,0,0,0,1,1,1,2),n.wall(-1.35-.05,-1.7,-1.35-.05,1.7,.28,.55),n.wall(1.35+.05,-1.7,1.35+.05,1.7,.28,.55)},etabli(n){for(let e of[-.85,.85])for(let t of[-.3,.3])n.add(new xt(.1,.85,.1),ds,e,.42,t,0,0,0,1,1,1,0);n.add(new xt(1.95,.08,.06),ds,0,.25,.3,0,0,0,1,1,1,0),n.add(new xt(2.1,.1,.8),oa,0,.9,0,0,0,0,1,1,1,1),n.add(new xt(1.8,.05,.6),ds,0,.3,0,0,0,0,1,1,1,1),n.add(new _t(.12,.12,.6,7),sn,-.5,1.07,.05,0,0,Math.PI/2,1,1,1,2),n.add(new xt(.05,.05,.3),8221544,.4,1,.1,.4,0,0,1,1,1,2),n.add(new _t(.018,.018,.35,5),ds,.42,.99,-.05,.4,0,Math.PI/2,1,1,1,2);for(let e=0;e<3;e++)n.add(Kf(e+4),Yf,.75-e*.12,.38,.1*e-.1,0,0,0,.08,.06,.07,2);n.wall(-.8,0,.8,0,.42,.8)},banc(n){for(let e of[-.65,.65])n.add(new xt(.16,.42,.42),sn,e,.21,0,0,0,0,1,1,1,0);n.add(new xt(1.7,.09,.44),oa,0,.47,0,0,0,0,1,1,1,1),n.add(new xt(1.7,.3,.06),ds,0,.8,-.2,0,-.15,0,1,1,1,1);for(let e of[-.65,.65])n.add(new xt(.07,.42,.07),ds,e,.66,-.2,0,-.15,0,1,1,1,1);n.wall(-.6,0,.6,0,.26,.6)},cloture(n){for(let e of[-2,0,2])n.pole([e,-.3,0],[e,1.05,0],.06,sn,0);for(let e of[.45,.85])n.pole([-2.05,e,0],[2.05,e+.03,0],.035,Yi,1);n.wall(-2,0,2,0,.16,.45)},potager(n){for(let i of[-1,1])n.pole([-1.6,.12,i*1.1],[1.6,.12,i*1.1],.12,sn,0),n.pole([i*1.6,.12,-1.1],[i*1.6,.12,1.1],.12,Yi,0);n.add(new xt(2*1.6-.2,.22,2*1.1-.2),5914408,0,.1,0,0,0,0,1,1,1,0);for(let i=0;i<3;i++)for(let s=0;s<6;s++){let r=-1.1500000000000001+s*.5,o=-.6+i*.6;n.add(new li(.16,.32,5),s%2?5214010:6266945,r,.36,o,s,.15,0,1,1,1,1)}n.floor(-1.6,1.6,-1.1,1.1,.22)},puits(n){for(let e=0;e<2;e++)for(let t=0;t<12;t++){let i=t/12*qf+e*.26;n.add(Kf(t+e*12),(t+e)%2?Yf:m1,Math.cos(i)*.95,.18+e*.34,Math.sin(i)*.95,i,0,0,.3,.2,.24,e)}n.add(new _t(.8,.8,.04,16),3108742,0,.42,0,0,0,0,1,1,1,1);for(let e of[-1,1])n.pole([e*1.05,0,0],[e*1.05,1.9,0],.07,sn,2);n.pole([-1.2,1.75,0],[1.2,1.75,0],.06,Yi,2),n.thatch([0,1.85,.75],[0,2.35,0],2.7,2,2),n.thatch([0,1.85,-.75],[0,2.35,0],2.7,2,2),n.pole([0,1.75,0],[0,1.05,0],.012,$f,2),n.add(new _t(.15,.12,.25,8),ds,0,.95,0,0,0,0,1,1,1,2),n.block(0,0,1.15)},cabane(n){for(let a of[-2.2,0,2.2])for(let l of[-2.2,0,2.2])n.add(new _t(.16,.18,.7,6),Yi,a,-.2,l,0,0,0,1,1,1,0);n.add(new xt(2*2.2+.3,.14,2*2.2+.3),oa,0,.18,0,0,0,0,1,1,1,0),n.add(new xt(1.4,.1,.8),ds,0,.08,2.2+.55,0,0,0,1,1,1,0);let s=8,r=2.2/s;for(let a=0;a<s;a++){let l=.3+(a+.5)*r,c=a<s/2?1:2,u=a<3?"low":"high",h=a%2?sn:Yi;n.pole([-2.2-.15,l,-2.2],[2.2+.15,l,-2.2],r*.55,h,c,u);let d=a>=3&&a<=5;for(let f of[-2.2,2.2])d?(n.pole([f,l,-2.2-.15],[f,l,-.45],r*.55,h,c,u),n.pole([f,l,.45],[f,l,2.2+.15],r*.55,h,c,u)):n.pole([f,l,-2.2-.15],[f,l,2.2+.15],r*.55,h,c,u);a<6?(n.pole([-2.2-.15,l,2.2],[-.7,l,2.2],r*.55,h,c,u),n.pole([.7,l,2.2],[2.2+.15,l,2.2],r*.55,h,c,u)):n.pole([-2.2-.15,l,2.2],[2.2+.15,l,2.2],r*.55,h,c,u)}let o=2.2+.3;for(let a of[-1,1])n.thatch([0,o-.05,a*(2.2+.55)],[0,o+1.35,0],2*2.2+1,3,6);for(let a of[-2.2-.1,2.2+.1])n.add(yT(2.2),ds,a,o,0,0,0,0,1,1,1,3,"roof");n.pole([-2.2-.6,o+1.3,0],[2.2+.6,o+1.3,0],.09,Yi,3,"roof"),n.add(new xt(1,.16,2),9083464,-2.2+.7,.33,-2.2+1.2,0,0,0,1,1,1,3),n.wall(-2.2,-2.2,2.2,-2.2),n.wall(-2.2,-2.2,-2.2,2.2),n.wall(2.2,-2.2,2.2,2.2),n.wall(-2.2,2.2,-.7-.3,2.2),n.wall(.7+.3,2.2,2.2,2.2),n.floor(-2.2-.15,2.2+.15,-2.2-.15,2.2+.15,.25),n.floor(-.7,.7,2.2+.15,2.2+.95,.13)},ponton(n){let e=yi.length,t=yi.width/2,i=yi.deck;for(let s=0;s<=e+.01;s+=e/4)for(let r of[-t+.1,t-.1])n.pole([r,-4,s],[r,i+(s>e-.1||s<.1?.75:0),s],.11,Yi,0);for(let s=0;s<24;s++){let r=(s+.5)*(e/24);n.add(new xt(2*t,.08,e/24-.04),s%3?oa:10778954,0,i,r,0,0,0,1,1,1,1)}for(let s of[-t+.1,t-.1])n.pole([s,i+.5,0],[s,i+.5,e],.02,$f,2);n.floor(-t,t,-.4,e+.05,i+.05)},maison(n){for(let f of[-2.5,0,2.5])for(let p of[-2.5,0,2.5,2.5+1.5])n.pole([f,-1.2,p],[f,1.8,p],.14,Yi,0);n.add(new xt(2*2.5+.3,.16,2*2.5+1.5+.3),oa,0,1.8,1.5/2,0,0,0,1,1,1,1);let o=7,a=3,l=2.5+1.5+.15;for(let f=0;f<o;f++){let p=(f+.5)/o;n.add(new xt(1.3,.08,a/o+.05),ds,0,1.8-1.8*p,l+a*p,0,0,0,1,1,1,1)}for(let f of[-.7,.7])n.pole([f,1.8+.9,l],[f,.9,l+a],.035,sn,1),n.pole([f,0,l+a],[f,1,l+a],.05,sn,1);for(let f of[-2.5-.1,2.5+.1])n.pole([f,1.8+.85,2.5],[f,1.8+.85,2.5+1.5+.1],.035,sn,1);n.pole([-2.5-.1,1.8+.85,2.5+1.5+.1],[-.75,1.8+.85,2.5+1.5+.1],.035,sn,1),n.pole([.75,1.8+.85,2.5+1.5+.1],[2.5+.1,1.8+.85,2.5+1.5+.1],.035,sn,1);for(let[f,p]of[[-2.5-.1,2.5+1.5+.1],[2.5+.1,2.5+1.5+.1],[-.75,2.5+1.5+.1],[.75,2.5+1.5+.1]])n.pole([f,1.8,p],[f,1.8+.9,p],.04,sn,1);let c=9,u=2.3/c;for(let f=0;f<c;f++){let p=1.9000000000000001+(f+.5)*u,v=2,m=f<3?"low":"high",g=f%2?sn:Yi,x=f>=3&&f<=5;n.pole([-2.5-.15,p,-2.5],[2.5+.15,p,-2.5],u*.55,g,v,m);for(let M of[-2.5,2.5])x?(n.pole([M,p,-2.5-.15],[M,p,-.55],u*.55,g,v,m),n.pole([M,p,.55],[M,p,2.5+.15],u*.55,g,v,m)):n.pole([M,p,-2.5-.15],[M,p,2.5+.15],u*.55,g,v,m);f<7?(n.pole([-2.5-.15,p,2.5],[-.65,p,2.5],u*.55,g,v,m),n.pole([.65,p,2.5],[2.5+.15,p,2.5],u*.55,g,v,m)):n.pole([-2.5-.15,p,2.5],[2.5+.15,p,2.5],u*.55,g,v,m)}let h=1.8+2.3+.15,d=h+1.7;n.thatch([0,h-.1,-2.5-.7],[0,d,-.5],2*2.5+1.4,3,6),n.thatch([0,h-.25,2.5+1.5+.2],[0,d,.5],2*2.5+1.4,3,7);for(let f of[-1,1])n.thatch([f*(2.5+.7),h-.1,1.5/4],[f*.4,d,1.5/4],2*2.5+1.5+.6,3,6);for(let f of[-2.5,2.5])n.pole([f,1.8,2.5+1.5],[f,h,2.5+1.5],.07,sn,3,"high");n.add(new xt(1.2,.16,2),9083464,-2.5+.8,1.8+.16,-2.5+1.2,0,0,0,1,1,1,3),n.wall(-2.5,-2.5,2.5,-2.5),n.wall(-2.5,-2.5,-2.5,2.5),n.wall(2.5,-2.5,2.5,2.5),n.wall(-2.5,2.5,-.65-.3,2.5),n.wall(.65+.3,2.5,2.5,2.5),n.wall(-2.5,2.5,-2.5,2.5+1.5+.1,.25),n.wall(2.5,2.5,2.5,2.5+1.5+.1,.25),n.wall(-2.5,2.5+1.5+.1,-.95,2.5+1.5+.1,.25),n.wall(.95,2.5+1.5+.1,2.5,2.5+1.5+.1,.25),n.wall(-.95,l,-.95,l+a-.6,.25),n.wall(.95,l,.95,l+a-.6,.25),n.floor(-2.5-.15,2.5+.15,-2.5-.15,2.5+1.5+.15,1.8+.08),n.floor(-.65,.65,l+a,l-.05,0,1.8+.08)},tour(n){for(let r of[-1.35,1.35])for(let o of[-1.35,1.35])n.pole([r,-.8,o],[r,5.5+2.2,o],.13,Yi,0);for(let r of[1.6,3.6])for(let o of[-1,1])n.pole([-1.35,r,o*1.35],[1.35,r+1.6,o*1.35],.06,sn,1),n.pole([o*1.35,r,-1.35],[o*1.35,r+1.6,1.35],.06,sn,1);n.add(new xt(2*1.35+.6,.16,2*1.35+.6),oa,0,5.5,0,0,0,0,1,1,1,2);for(let r of[-1,1])n.pole([-1.35-.3,5.5+.9,r*(1.35+.3)],[1.35+.3,5.5+.9,r*(1.35+.3)],.04,sn,2),n.pole([r*(1.35+.3),5.5+.9,-1.35-.3],[r*(1.35+.3),5.5+.9,1.35+.3],.04,sn,2);let s=14;for(let r=0;r<s;r++){let o=(r+.5)/s;n.add(new xt(1.1,.07,7.6/s+.05),ds,0,5.5-5.5*o,1.35+.3+7.6*o,0,0,0,1,1,1,2)}for(let r of[-.6,.6])n.pole([r,5.5,1.35+.3],[r,0,1.35+.3+7.6],.06,sn,2),n.pole([r,5.5+.9,1.35+.3],[r,.9,1.35+.3+7.6],.03,sn,2);for(let r of[-1,1])n.thatch([r*(1.35+.6),5.5+2,0],[0,5.5+3.1,0],2*1.35+1,3,3);for(let r of[-1.35,1.35])for(let o of[-1.35,1.35])n.block(r,o,.3);n.wall(-1.35-.3,-1.35-.3,1.35+.3,-1.35-.3,.22),n.wall(-1.35-.3,-1.35-.3,-1.35-.3,1.35+.3,.22),n.wall(1.35+.3,-1.35-.3,1.35+.3,1.35+.3,.22),n.wall(-1.35-.3,1.35+.3,-.85,1.35+.3,.22),n.wall(.85,1.35+.3,1.35+.3,1.35+.3,.22),n.wall(-.85,1.35+.3,-.85,1.35+7.6-.8,.22),n.wall(.85,1.35+.3,.85,1.35+7.6-.8,.22),n.floor(-1.35-.3,1.35+.3,-1.35-.3,1.35+.3,5.5+.08),n.floor(-.55,.55,1.35+.3+7.6,1.35+.25,0,5.5+.08)}};function yT(n){let e=new Tt,t=[0,0,-n,0,0,n,0,1.3,0,0,0,n,0,0,-n,0,1.3,0];return e.setAttribute("position",new Xe(t,3)),e.setAttribute("uv",new Xe(new Array(12).fill(0),2)),e.computeVertexNormals(),e}var Jf={};function Rl(n){if(Jf[n])return Jf[n];let e=new Qf(n.length*7);vT[n](e);let t=1+Math.max(...e.list.map(s=>s.stage)),i=[];for(let s=0;s<t;s++)for(let r of["low","high","roof"]){let o=e.list.filter(a=>a.stage===s&&a.layer===r).map(a=>a.geo);o.length&&i.push({stage:s,layer:r,geo:qu(ft(o),.06,s*3+1)})}return Jf[n]={stages:t,meshes:i,colliders:e.colliders,floors:e.floors,fires:e.fires}}var MT={cloture:1.1,banc:.55,etabli:.95,puits:1,potager:.4,feu:.6,torche:1.3},_T=new Set(["feu","torche"]);function bT(n,e,t){let i=-1/0;for(let s of n){let r=Math.min(s.z0,s.z1),o=Math.max(s.z0,s.z1);if(e<s.x0||e>s.x1||t<r||t>o)continue;let a=s.z1===s.z0?0:(t-s.z0)/(s.z1-s.z0);i=Math.max(i,s.y0+(s.y1-s.y0)*a)}return i}var ST=`
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,wT=`
${zt}
uniform vec3 uColor;
uniform float uAlpha;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - abs(dot(normalize(vN), V)), 2.0);
  float stripes = 0.75 + 0.25 * step(0.5, fract((vWorld.y + uTime * 0.4) * 2.5));
  gl_FragColor = vec4(uColor * (0.7 + 0.6 * rim), uAlpha * (0.35 + 0.65 * rim) * stripes);
}`;function _1(n,e){return new lt({uniforms:{...Be,uColor:{value:new ut(n)},uAlpha:{value:e}},vertexShader:ST,fragmentShader:wT,transparent:!0,depthWrite:!1})}function b1(n){let e=Rl(n),t=Mt[n],i=new Dt,s=_1(8257456,.8);for(let l of e.meshes){let c=new gt(l.geo,s);c.renderOrder=7,c.frustumCulled=!1,i.add(c)}let r=t.pier?new Pn(yi.width+.3,yi.length+.3).rotateX(-Math.PI/2).translate(0,0,yi.length/2):t.fence?new Pn(4.4,.5).rotateX(-Math.PI/2):new Br(t.r*.9,t.r+.12,40).rotateX(-Math.PI/2),o=new fr({color:8257456,transparent:!0,opacity:t.pier||t.fence?.28:.55,depthWrite:!1}),a=new gt(r,o);return a.position.y=t.pier?yi.deck+.08:.08,a.renderOrder=7,i.add(a),{group:i,setOk(l){let c=l?8257456:16739162;s.uniforms.uColor.value.set(c),o.color.set(c)},dispose(){s.dispose(),o.dispose(),r.dispose()}}}function y1(n,e,t){let i=Math.cos(n.rot),s=Math.sin(n.rot);return{x:n.x+e*i+t*s,z:n.z-e*s+t*i}}function M1(n,e,t){let i=e-n.x,s=t-n.z,r=Math.cos(n.rot),o=Math.sin(n.rot);return{x:i*r-s*o,z:i*o+s*r}}function S1(n,e=[]){let t=new Dt;t.name="structures";let i=On(),s=_1(16774358,.32),r=[];function o(l){let c=Rl(l.type),u=new Dt;u.position.set(l.x,l.base,l.z),u.rotation.y=l.rot,l.meshes=c.meshes.map(d=>{let f=new gt(d.geo,i);return f.userData={stage:d.stage,layer:d.layer},u.add(f),f}),l.group=u;let h=MT[l.type];l.circles=c.colliders.map(d=>({...y1(l,d.x,d.z),r:d.r,structure:!0,...h?{h,..._T.has(l.type)?{soft:!0}:{}}:{}}));for(let d of l.circles)n.add(d);return l.pop=0,t.add(u),r.push(l),a(l),l}function a(l){let c=Rl(l.type),u=Mt[l.type].work;l.done=l.progress>=u;let h=l.done?c.stages:Math.min(c.stages-1,Math.floor(l.progress/u*c.stages));for(let d of l.meshes)d.material=d.userData.stage<=h?i:s;l.built=h}for(let l of e)!l||!Mt[l.type]||![l.x,l.z,l.rot,l.base,l.progress].every(Number.isFinite)||o({type:l.type,x:l.x,z:l.z,rot:l.rot,base:l.base,progress:l.progress,harvest:Number.isFinite(l.harvest)?l.harvest:void 0});return{group:t,list:r,add(l,c,u,h,d,f){return o({type:l,x:c,z:u,rot:h,base:d,progress:0,harvest:Mt[l].garden?f:void 0})},hammer(l){if(l.done)return!1;let c=l.built;return l.progress=Math.min(Mt[l.type].work,l.progress+1),a(l),l.built!==c&&(l.pop=.35),l.done},floor(l,c){let u=-1/0;for(let h of r){if(h.built<1&&!h.done)continue;let d=Mt[h.type].r+12;if(Math.abs(l-h.x)>d||Math.abs(c-h.z)>d)continue;let f=M1(h,l,c),p=bT(Rl(h.type).floors,f.x,f.z);p>-1/0&&(u=Math.max(u,h.base+p))}return u},inside(l,c){for(let u of r){if(!Mt[u.type].house&&u.type!=="abri")continue;let h=M1(u,l,c),d=u.type==="maison"?2.5:u.type==="cabane"?2.2:1.4,f=u.type==="abri"?1.8:d;if(Math.abs(h.x)<d&&Math.abs(h.z)<f)return u}return null},flames(){let l=[];for(let c of r)if(c.done)for(let u of Rl(c.type).fires)l.push({...y1(c,u.x,u.z),y:c.base+u.y,s:u.s,owner:c});return l},update(l,c){let u=c?this.inside(c[0],c[2]):null;for(let h of r){for(let d of h.meshes)d.visible=!(h===u&&(d.userData.layer==="roof"||d.userData.layer==="high"));if(h.pop>0){h.pop=Math.max(0,h.pop-l);let d=1+Math.sin(h.pop/.35*Math.PI)*.04;h.group.scale.set(d,2-d,d)}}return u},toJSON(){return r.map(l=>({type:l.type,x:+l.x.toFixed(2),z:+l.z.toFixed(2),rot:+l.rot.toFixed(3),base:+l.base.toFixed(2),progress:l.progress,harvest:l.harvest}))}}}var Cl=40,ET=`
${zt}
attribute vec4 aF;    // x, y, z, size
attribute float aKind; // 0 halo, 1 flame
attribute float aSeed;
varying vec2 vUv;
varying float vKind;
varying float vSeed;
varying float vDist;
void main() {
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  float s = aF.w * (aKind > 0.5 ? 1.0 : 3.2);
  // Flames stand upright and turn to face the camera; halos are plain discs.
  vec3 up = aKind > 0.5 ? vec3(0.0, 1.0, 0.0) : vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 c = aF.xyz + (aKind > 0.5 ? vec3(0.0, s * 0.45, 0.0) : vec3(0.0));
  vec3 wp = c + right * position.x * s * (aKind > 0.5 ? 0.7 : 1.0) + up * position.y * s * (aKind > 0.5 ? 1.25 : 1.0);
  vUv = uv; vKind = aKind; vSeed = aSeed;
  vDist = length(wp - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,TT=`
${zt}
varying vec2 vUv;
varying float vKind;
varying float vSeed;
varying float vDist;
void main() {
  float fog = exp(-pow(vDist * uFogDensity, 2.0));
  if (vKind < 0.5) {
    float d = length(vUv - 0.5) * 2.0;
    float a = exp(-d * d * 3.5) * (1.0 - smoothstep(0.8, 1.0, d)) * (0.25 + 0.45 * uNight);
    gl_FragColor = vec4(vec3(1.0, 0.5, 0.18) * a * fog, 1.0);
    return;
  }
  vec2 p = vUv;
  float t = uTime * 2.2 + vSeed * 17.0;
  // A teardrop that licks upward: noise pushes it sideways and nibbles its edges.
  float n = vnoise(vec2(p.x * 3.0 + vSeed * 9.0, p.y * 4.0 - t * 1.6)) * 0.6 + vnoise(vec2(p.x * 7.0, p.y * 9.0 - t * 2.4)) * 0.4;
  float x = (p.x - 0.5) * 2.0 + (n - 0.5) * 0.7 * p.y;
  float w = pow(max(0.0, 1.0 - p.y), 0.7) * (0.55 + 0.45 * smoothstep(0.0, 0.25, p.y));
  float body = 1.0 - smoothstep(w * 0.55, w, abs(x) + (n - 0.5) * 0.25 * p.y);
  body *= smoothstep(0.0, 0.08, p.y) * (1.0 - smoothstep(0.75 - 0.2 * n, 1.0, p.y));
  float core = 1.0 - smoothstep(0.0, w * 0.5, abs(x));
  core *= 1.0 - smoothstep(0.1, 0.6, p.y);
  vec3 col = mix(vec3(0.95, 0.25, 0.05), vec3(1.0, 0.62, 0.15), smoothstep(0.0, 0.6, body));
  col = mix(col, vec3(1.0, 0.93, 0.7), core);
  float a = body * (0.85 + 0.15 * sin(t * 3.0));
  if (a < 0.01) discard;
  gl_FragColor = vec4(col * a * fog * 1.15, 1.0);
}`;function w1(){let n=new Pn(1,1).translate(0,0,0),e=new Xs;e.index=n.index,e.setAttribute("position",n.attributes.position),e.setAttribute("uv",n.attributes.uv);let t=new Float32Array(Cl*2*4),i=new Float32Array(Cl*2),s=new Float32Array(Cl*2);for(let a=0;a<Cl;a++)i[a*2]=0,i[a*2+1]=1,s[a*2]=s[a*2+1]=a*.618%1;let r=new Yt(t,4);r.setUsage(rs),e.setAttribute("aF",r),e.setAttribute("aKind",new Yt(i,1)),e.setAttribute("aSeed",new Yt(s,1)),e.instanceCount=0;let o=new gt(e,new lt({uniforms:Be,vertexShader:ET,fragmentShader:TT,transparent:!0,depthWrite:!1,blending:ns}));return o.frustumCulled=!1,o.renderOrder=6,{mesh:o,update(a,l,c,u){let h=l?[...a,l]:a,d=Math.min(Cl,h.length);for(let m=0;m<d;m++){let g=h[m];for(let x=0;x<2;x++)t.set([g.x,g.y,g.z,g.s],(m*2+x)*4)}e.instanceCount=d*2,r.clearUpdateRanges(),r.addUpdateRange(0,Math.max(1,d*2)*4),r.needsUpdate=!0;let f=null,p=3600;for(let m of a){let g=(m.x-c[0])**2+(m.z-c[2])**2;g<p&&(p=g,f=m)}let v=.85+.1*Math.sin(u*13.1)+.05*Math.sin(u*29.7);f?Be.uFire.value.set(f.x,f.y+.3,f.z,f.s*2.2*v):Be.uFire.value.w=0,l?Be.uTorch.value.set(l.x,l.y,l.z,.9*v):Be.uTorch.value.w=0}}}function AT({framed:n,secure:e,hasSW:t}){return!n&&e&&t}function RT(n,e){return!!n&&n!==e}function CT(){try{return window.top!==window}catch{return!0}}function E1({say:n,version:e,storage:t}){try{let i=typeof navigator<"u"&&"serviceWorker"in navigator;AT({framed:CT(),secure:!!window.isSecureContext,hasSW:i})&&navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(s=>{let r=()=>{s.installing||s.update().catch(()=>{})};r(),document.addEventListener("visibilitychange",()=>{document.hidden||r()})}).catch(()=>{}),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{}if(t)try{let i=t.getItem("ile.version");RT(i,e)&&n("Mise \xE0 jour install\xE9e","\u2728"),i!==e&&t.setItem("ile.version",e)}catch{}}function T1(n,e){let t=n.getContext(),i=new Set,s=0,r=o=>{let a=`${o.kind}:${o.code||""}:${o.sunShadow||""}`;i.has(a)||(i.add(a),e(o))};return n.debug.onShaderError=(o,a,l,c)=>{let u=[o.getProgramInfoLog(a),o.getShaderInfoLog(l),o.getShaderInfoLog(c)].map(d=>(d||"").trim()).filter(Boolean).join(" | ");console.error("THREE.WebGLProgram: Shader Error",u);let h=(o.getShaderSource(c)||"")+(o.getShaderSource(l)||"");r({kind:"shader",detail:u.slice(0,400)||"link failed",sunShadow:h.includes("sunShadowAt(")})},{reset(){i.clear()},poll(){if(s++,s%(s>1800?600:30))return;if(t.isContextLost()){r({kind:"lost",detail:"context lost"});return}let o=t.getError();o&&r({kind:"gl",code:o,detail:`GL 0x${o.toString(16)}`})}}}var Hn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i},Di=(n,e)=>{let t=i=>{i.preventDefault(),i.stopPropagation(),e(i)};n.addEventListener("touchstart",t,{passive:!1}),n.addEventListener("mousedown",t)},A1=n=>Math.round(n*100);function R1(n,e){let t=Hn("div","needs fade");t.id="needs";let i=[["faim","\u{1F34C}","#f0a43a","Faim"],["soif","\u{1F4A7}","#4fb4f0","Soif"],["energie","\u26A1","#f2d14b","\xC9nergie"]],s={};for(let[o,a,l,c]of i){let u=Hn("div","need",`<span>${a}</span>`);u.style.setProperty("--c",l),u.setAttribute("aria-label",c),t.appendChild(u),s[o]=u}Di(t,e),n.appendChild(t);let r={};return{update(o){if(t.classList.toggle("off",!o.enabled),!!o.enabled)for(let[a]of i){let l=Math.round(o[a]*100);r[a]!==l&&(r[a]=l,s[a].style.setProperty("--v",`${l}%`),s[a].classList.toggle("low",l<20))}}}}function C1(n,e){let t=Hn("div","btn act",'<span class="ai"></span><b class="al"></b><i class="ap"></i>');t.id="bAct",Di(t,e),n.appendChild(t);let i=t.querySelector(".ai"),s=t.querySelector(".al"),r=t.querySelector(".ap"),o="";return{set(a,l=null){let c=a?a.icon+a.label:"";c!==o&&(o=c,t.classList.toggle("on",!!a),a&&(i.textContent=a.icon,s.textContent=a.label)),r.style.opacity=l===null?"0":"1",l!==null&&r.style.setProperty("--p",`${Math.round(l*100)}%`)}}}function I1(n,e){let t=Hn("div","fade");t.id="hotbar",n.appendChild(t);let i="",s=[],r=-1,o=a=>{let l=n.clientWidth||700,c=l-150-206,h=Math.max(34,Math.min(46,Math.floor((c-5*(a-1))/a)));t.style.setProperty("--slot",`${h}px`)};return{set(a,l,c={},u={},h=void 0){let d=a.map(p=>`${p}:${c[p]||""}:${u[p]?1:0}`).join("|")+"#"+l+"#"+h+"#"+(n.clientWidth||0);if(d===i)return;let f=a.length!==s.length||a.some((p,v)=>s[v].id!==p);i=d,n.classList.toggle("hasbar",a.length>1),f&&(t.innerHTML="",s=a.map(p=>{let v=Hn("div","hslot",`<span class="hi">${p?pt[p].icon:"\u270B"}</span><i class="hb"></i>`);return v.setAttribute("aria-label",p?pt[p].name:"Mains libres"),Di(v,()=>e(p)),t.appendChild(v),{id:p,d:v,b:v.querySelector(".hb")}})),(f||n.clientWidth!==r)&&(r=n.clientWidth,o(a.length));for(let p of s){p.d.classList.toggle("on",p.id===l),p.d.classList.toggle("off",!!u[p.id]),p.d.classList.toggle("hint",h!==void 0&&p.id===h&&p.id!==l);let v=c[p.id]||"";p.b.textContent!==v&&(p.b.textContent=v),p.b.style.display=v?"":"none"}t.style.display=a.length>1?"":"none"},flash(a){let l=s.find(c=>c.id===a);l&&(l.d.classList.remove("new"),l.d.offsetWidth,l.d.classList.add("new"))}}}function P1(n){let e=Hn("div","",'<i class="ar"></i><b class="ad"></b>');e.id="aim",n.appendChild(e);let t=e.querySelector(".ad"),i=!1,s="",r="";return{set(o,a,l,c,u){i||(i=!0,e.classList.add("on")),e.style.transform=`translate(${o.toFixed(1)}px, ${a.toFixed(1)}px)`;let h=l>=.7?"good":l>=.45?"mid":"far";h!==r&&(e.classList.remove(r||"x"),e.classList.add(h),r=h),e.classList.toggle("lock",!!u),c!==s&&(s=c,t.textContent=c)},hide(){i&&(i=!1,e.classList.remove("on"))}}}function L1(n,e){let t=Hn("div","btn fade",'<span class="bgi">\u{1F392}</span><i class="dot"></i>');return t.id="bBag",t.setAttribute("aria-label","Sac"),Di(t,e),n.appendChild(t),{setDot(i){t.classList.toggle("unread",!!i)}}}function D1(n){let e=Hn("div");return e.id="gains",n.appendChild(e),{push(t,i){let s=Hn("div","gain");for(s.textContent=`${i} ${t}`,e.appendChild(s),requestAnimationFrame(()=>s.classList.add("on")),setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),500)},1700);e.children.length>4;)e.firstChild.remove()}}}function z1(n){let e=Hn("div","",'<div class="vi"></div><div class="vt"></div>');return e.id="veil",n.appendChild(e),{show(t,i){e.querySelector(".vt").textContent=t,e.querySelector(".vi").textContent=i||"",e.classList.add("on")},hide(){e.classList.remove("on")},get on(){return e.classList.contains("on")}}}function N1(n,{onTurn:e,onOk:t,onCancel:i}){let s=Hn("div","",`<div class="bbinfo"><b></b><span></span></div>
    <div class="bbbtns"><div class="bbb turn">\u27F2<small>Tourner</small></div><div class="bbb ok">\u2714<small>Construire ici</small></div><div class="bbb no">\u2716<small>Annuler</small></div></div>`);s.id="buildBar",Di(s.querySelector(".turn"),e),Di(s.querySelector(".ok"),t),Di(s.querySelector(".no"),i),n.appendChild(s);let r=s.querySelector(".bbinfo b"),o=s.querySelector(".bbinfo span"),a=s.querySelector(".ok");return{show(l){r.textContent=`${Mt[l].icon} ${Mt[l].name}`,s.classList.add("on")},hide(){s.classList.remove("on")},set(l){let c=!!(l&&l.ok);a.classList.toggle("dis",!c),o.textContent=c?"Avance ou tourne pour choisir la place":l&&l.reason||"",o.classList.toggle("bad",!c)}}}function F1(n,e){let t=Hn("div");t.id="bag",t.innerHTML=`<div class="bcard">
    <div class="bhead"><div class="btabs"></div><div class="bday"></div><div class="bbal"><span>Mode balade</span><i class="sw"></i></div><div class="jclose" aria-label="Fermer">\u2715</div></div>
    <div class="bbody"><div class="bgrid"></div><div class="bdetail"></div></div></div>`,n.appendChild(t);let i=t.querySelector(".btabs"),s=t.querySelector(".bgrid"),r=t.querySelector(".bdetail"),o=t.querySelector(".bbal"),a=[["sac","\u{1F392} Sac"],["fabriquer","\u{1F527} Fabriquer"],["construire","\u{1F3D7}\uFE0F Construire"]],l="sac",c=null,u=!1;for(let[M,y]of a){let S=Hn("div","jtab",y);S.dataset.tab=M,Di(S,()=>{l=M,c=null,x()}),i.appendChild(S)}Di(t.querySelector(".jclose"),()=>e.onClose()),Di(t,M=>{M.target===t&&e.onClose()}),Di(o,()=>{e.onBalade(!e.surv.enabled),x()}),s.addEventListener("touchmove",M=>M.stopPropagation(),{passive:!0});let h=M=>Object.entries(M).map(([y,S])=>{let b=e.inv.count(y);return b>=S?`<span class="chip ok">${pt[y].icon} ${S} \u2713</span>`:`<span class="chip no">${pt[y].icon} ${b}/${S}</span>`}).join("");function d(M,y,S,b,_=""){let A=Hn("div",`btile ${_}${c===M?" on":""}`,`<span class="bi">${y}</span><span class="bn">${S}</span>${b?`<span class="bc">${b}</span>`:""}`);Di(A,()=>{c=M,x()}),s.appendChild(A)}function f(M,y,S){let b=Hn("div",`bgo${y?"":" dis"}`,M);y&&Di(b,S),r.appendChild(b)}function p(M){let y=[];return M.faim&&y.push(`\u{1F34C} +${A1(M.faim)}`),M.soif&&y.push(`\u{1F4A7} +${A1(M.soif)}`),y.join(" \xB7 ")}function v(){let M=e.inv.list();if(!M.length){s.innerHTML='<div class="bempty">Ton sac est vide.<br>Approche-toi d\u2019une branche, d\u2019une pierre ou de fibres au sol et touche \u270B pour les ramasser.</div>',r.innerHTML='<div class="bbig">\u{1F392}</div><h3>Le sac</h3><p class="btext">Tout ce que tu ramasses arrive ici. Avec, tu fabriques des outils puis tu construis ton village.</p>';return}(!c||!e.inv.count(c))&&(c=M[0][0]);for(let[b,_]of M)d(b,pt[b].icon,pt[b].name,b==="gourde"?`${e.play.gourd}/${Ci.sips}`:pt[b].kind==="tool"?"":_);let y=pt[c];r.innerHTML=`<div class="bbig">${y.icon}</div><h3>${y.name}</h3>`;let S=Hn("p","btext");y.kind==="food"?S.textContent=`Se mange : ${p(y.food)}${y.raw?". Bien meilleur grill\xE9 au feu de camp !":""}`:y.kind==="tool"||y.kind==="ammo"?S.textContent=Rs[c].text:S.textContent="Sert \xE0 fabriquer des outils et \xE0 construire.",r.appendChild(S),y.kind==="food"&&f("Manger",!0,()=>{e.play.eat(c)&&e.onClose()}),c==="gourde"&&f(`Boire une gorg\xE9e (${e.play.gourd}/${Ci.sips})`,e.play.gourd>0,()=>{e.play.sip()&&e.onClose()})}function m(){let M=Object.keys(Rs);(!c||!Rs[c])&&(c=M.find(A=>!Rs[A].gives&&!e.play.craftLock(A))||M[0]);for(let A of M){let L=Rs[A],E=e.inv.count(A),I=e.play.craftLock(A),R=!L.gives&&E>0,k=!I,O=L.gives?E?`${E}`:k?"\u2726":"":R?"\u2713":k?"\u2726":"";d(A,pt[A].icon,pt[A].name,O,R?"owned":k?"can":"locked")}let y=Rs[c],S=e.play.craftLock(c),b=!y.gives&&e.inv.count(c)>0,_=y.needs?`<span class="chip ${e.inv.count(y.needs)?"ok":"no"}">${pt[y.needs].icon} outil</span>`:"";r.innerHTML=`<div class="bbig">${pt[c].icon}</div><h3>${pt[c].name}</h3><p class="btext">${y.text}</p><div class="chips">${h(y.cost)}${_}</div>`,S&&!b&&S.startsWith("Il faut")&&r.appendChild(Hn("p","bwhy",S)),f(b?"D\xE9j\xE0 dans ton sac":y.gives?`Fabriquer \xD7${y.gives}`:"Fabriquer",!S,()=>{e.play.craft(c)&&e.onClose()})}function g(){(!c||!Mt[c])&&(c=gh.find(S=>!e.play.canBuild(S))||gh[0]);for(let S of gh){let b=e.play.canBuild(S),_=e.structures.list.filter(A=>A.type===S&&A.done).length;d(S,Mt[S].icon,Mt[S].name,_?`\xD7${_}`:b?"":"\u2726",b?b.startsWith("Il faut d")?"locked deep":"locked":"can")}let M=Mt[c],y=e.play.canBuild(c);r.innerHTML=`<div class="bbig">${M.icon}</div><h3>${M.name}</h3><p class="btext">${M.text}</p><div class="chips">${h(M.cost)}${M.tool?`<span class="chip ${e.inv.count(M.tool)?"ok":"no"}">${pt[M.tool].icon} outil</span>`:""}</div>`,y&&r.appendChild(Hn("p","bwhy",y)),f("Choisir l\u2019emplacement",!y,()=>e.onBuild(c))}function x(){if(u){s.innerHTML="";for(let M of i.children)M.classList.toggle("on",M.dataset.tab===l);o.classList.toggle("on",!e.surv.enabled),e.day&&(t.querySelector(".bday").textContent=`\u2600\uFE0F Jour ${e.day.n+1}`),l==="sac"?v():l==="fabriquer"?m():g()}}return e.inv.onChange(()=>x()),{get isOpen(){return u},show(M){M&&(l=M,c=null),u=!0,t.classList.add("on"),x()},hide(){u=!1,t.classList.remove("on")},refresh:x}}At.enabled=!1;var Kn=n=>document.getElementById(n),Sh=new URLSearchParams(location.search),Il=Sh.has("test"),U1=Kn("c"),aa=Kn("app"),e0=Kn("start"),O1=Kn("loadText"),IT=Kn("loadBar"),hL=Kn("go"),hi=Kn("hud"),PT=Kn("hint"),t0=Kn("fps"),LT=()=>new Promise(n=>setTimeout(n,20)),Pr=async(n,e)=>{O1.textContent=n,IT.style.width=`${Math.round(e*100)}%`,await LT()};async function DT(){let n=new Pu({canvas:U1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Il});n.outputColorSpace=Fr,n.setClearColor(741258);let e=new Ea,t=new ri(60,1,.3,5e3),i=zu.moyen;await Pr("Le relief de l\u2019\xEEle se dessine\u2026",.05);let s=hm();await Pr("Le sable, la roche, la terre\u2026",.3),e.add(ym(s));let r=bm();e.add(r.group);let o=wm(.3);await Pr("La mer se l\xE8ve\u2026",.45);let a=Bm(s),l=km(s,a,i.oceanRes);e.add(l.mesh),await Pr("Les for\xEAts poussent\u2026",.6);let c=Xg(1337,zu.moyen.densityMul,(Y,te)=>$t(s,Y,te)),u=qg(c,s,i),h=Bg(c);Be.uCanopy.value=h.tex;let d=Qg(c,(Y,te)=>$t(s,Y,te)),f=zm(c);e.add(u.group),await Pr("Les herbes ondulent\u2026",.85);let p=Yg(s),v=jg(s,a,p,i);e.add(v.group),await Pr("Des lieux secrets s\u2019\xE9veillent\u2026",.9);let m=Ix(s);e.add(m.group);for(let Y of m.colliders)d.add(Y);let g=Lx(Ve,ul(),(Y,te)=>$t(s,Y,te));e.add(g.group);let x={power:0,shake:0,dist:1e9},M=(Y,te)=>{let pe=$t(s,Y,te),Ee=m.floor(Y,te);return Ee>pe?Ee:pe},y=null,S={height:(Y,te)=>{let pe=M(Y,te);if(!y)return pe;let Ee=y.floor(Y,te);return Ee>pe?Ee:pe},wave:(Y,te,pe)=>Om(Y,te,pe,Math.max(0,-$t(s,Y,te))),t:0,colliders:(Y,te)=>d.query(Y,te)};await Pr("Les animaux arrivent\u2026",.93);let b=ux(e,S),_=Hx(),A=Wo(S.height);_&&_.pos&&S.height(_.pos[0],_.pos[1])>-.8&&(A.x=_.pos[0],A.z=_.pos[1]),_&&_.tod!==null&&(o.tod=_.tod),_&&(o.n=_.day);let L=i1(_?_.bag:{}),E=r1(_?_.needs:{});y=S1(d,_?_.builds:[]),e.add(y.group);let I=new Map;for(let Y of c){let te=`${Math.floor(Y.x/16)},${Math.floor(Y.z/16)}`;I.has(te)||I.set(te,[]),I.get(te).push(Y)}function R(Y){let te=Mt[Y.type].pier?14:Mt[Y.type].r+4;for(let pe=Math.floor((Y.z-te)/16);pe<=Math.floor((Y.z+te)/16);pe++)for(let Ee=Math.floor((Y.x-te)/16);Ee<=Math.floor((Y.x+te)/16);Ee++)for(let Qe of I.get(`${Ee},${pe}`)||[])ra(Y,Qe.x,Qe.z)<.4&&(u.setHidden(Qe,!0),d.setPlant(Qe,!1));Mt[Y.type].pier||$g(p,s.size,Y.x,Y.z,Mt[Y.type].r+.6)}for(let Y of y.list)R(Y);let k=d1({items:c,vegetation:u,colliders:d,height:(Y,te)=>$t(s,Y,te),biomeOf:xi,covered:(Y,te)=>y.list.some(pe=>ra(pe,Y,te)<.4)},_?_.land:{});e.add(k.group);let O=w1();e.add(O.mesh);let H=Xu(A.x,A.z,S),D=Mg();e.add(D.group,D.shadow);let U=Am(n,i.shadow);for(let Y of u.casters())U.addCaster(Y);for(let Y of[m.group,y.group,k.group,b.group,D.group])U.addCaster(Y);let w=()=>u.setShadowKeep(i.shadow?i.shadow.radius*.4:0);w();let T="moyen",C=Im(n,e,t,T),F=$x(Kn("app")),P="ile-ombres-v2",N=()=>os.shadow==="off"?null:i.shadow;function $(Y){gm(Y),U.setLevel(N(),os.shadow==="manual")}function q(Y){let te=pm(os.shadow);if(F.show(Y,te),!!te){$(te),Z.reset();try{localStorage.setItem(P,te)}catch{}}}let Z=T1(n,q);{let Y=Sh.has("sansombres")?"off":{normal:"hw",manuel:"manual",aucune:"off"}[Sh.get("ombres")],te=null;try{Y==="hw"&&localStorage.removeItem(P),te=localStorage.getItem(P)}catch{}let pe=Y||te;pe&&pe!=="hw"&&$(pe)}let J=bg(e,S,(Y,te)=>{let pe=S.height(Y,te);return pe>.05&&xi(Y,te,pe)==="plage"}),ie=Qx({on:!(_&&_.settings&&_.settings.sound===!1)});for(let Y of["touchstart","touchend","pointerdown","keydown"])window.addEventListener(Y,()=>ie.unlock(),{capture:!0,passive:!0});let xe={chop:"chop",build:"hammer",craft:"hammer",pick:"pick",reach:"pick",shake:"rustle",eat:"eat",drink:"drink",shoot:"",throw:"",skin:"slice",cook:""};function ze(Y,te){let pe=$t(s,Y,te),Ee=m.floor(Y,te),Qe=null;return Ee>pe+.05&&(Qe=Math.hypot(Y-Yn.epave.x,te-Yn.epave.z)<45?"wood":"stone"),y.floor(Y,te)>Math.max(pe,Ee)+.05&&(Qe="wood"),ie.surface({biome:xi(Y,te,pe),wading:H.wading,onFloor:Qe})}let Ce={shore:{dist:999,dir:null},biome:"plage",t:0,mode:H.mode};function Ge(Y){let te=H.pos[0],pe=H.pos[1],Ee=H.pos[2];if(Ce.t-=Y,Ce.t<=0){Ce.t=.5;let Qe=e1((Lt,It)=>$t(s,Lt,It),te,Ee);Ce.shore={dist:Math.min(999,Qe.dist),dir:Qe.dir},Ce.biome=xi(te,Ee,$t(s,te,Ee))}return{shoreDist:Ce.shore.dist,shoreDir:Ce.shore.dir,altitude:pe,biome:Ce.biome,night:Be.uNight.value,tod:o.tod,volcanoDist:Math.hypot(te-Ve.x,Ee-Ve.z),volcanoDir:[Ve.x-te,Ve.z-Ee],craterDist:Math.hypot(te-Ve.x,pe-Ve.lavaLevel,Ee-Ve.z),cascadeDist:Math.hypot(te-Ss.x,Ee-Ss.z),cascadeDir:[Ss.x-te,Ss.z-Ee],springsDist:Math.hypot(te-Ho.x,Ee-Ho.z),swimming:H.mode==="swim",wading:H.wading||0,speed:H.speed,fatigue:D.anim.fatigue,breath:D.anim.breath,camYaw:ot.yaw,gust:Fm(te,Ee,Be.uTime.value,[Be.uWind.value.x,Be.uWind.value.y],Be.uWindK.value)}}let et={ground:(Y,te)=>Xm(S,Y,te,H.pos[1]),water:(Y,te)=>S.wave(Y,te,S.t),t:0,look:null},ct=0;function St(){let Y=null,te=196,pe=Math.sin(H.yaw),Ee=Math.cos(H.yaw);for(let Qe of b.targets()){let Lt=Qe.x-H.pos[0],It=Qe.z-H.pos[2],Pt=Lt*Lt+It*It;Pt<te&&Pt>.6&&Lt*pe+It*Ee>-.2*Math.sqrt(Pt)&&(te=Pt,Y=Qe)}et.look=Y?[Y.x,Y.y!==void 0?Y.y:S.height(Y.x,Y.z)+.3,Y.z]:null}let ot=Sg(t);ot.yaw=A.yaw,H.yaw=A.yaw+Math.PI;let Ke={rotated:!1,w:1,h:1},yt=(Y,te)=>Ke.rotated?{x:te,y:window.innerWidth-Y}:{x:Y,y:te},Ut=wg(U1,Kn("joy"),Kn("knob"),yt,()=>({w:Ke.w,h:Ke.h}));Kn("bJump").addEventListener("pointerdown",Y=>{Ut.jump(),Y.preventDefault(),Y.stopPropagation()});function wt(){let Y=window.innerWidth,te=window.innerHeight;Ke.rotated=te>Y,Ke.w=Ke.rotated?te:Y,Ke.h=Ke.rotated?Y:te,aa.classList.toggle("rot",Ke.rotated),aa.style.width=`${Ke.w}px`,aa.style.height=`${Ke.h}px`,aa.style.transform=Ke.rotated?`translateX(${Y}px) rotate(90deg)`:"none",n.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pixelRatio)),n.setSize(Ke.w,Ke.h,!1),C.setSize(Ke.w,Ke.h,n.getPixelRatio()),t.aspect=Ke.w/Ke.h,t.fov=58,t.updateProjectionMatrix(),b.resize(Ke.h*n.getPixelRatio(),t.fov);let pe=Math.round(Math.max(160,Math.min(Ke.h-96,Ke.w-60)));W.style.width=W.style.height=`${pe}px`,W.width=W.height=pe*2,Ae&&X.drawFull(W,H),window.scrollTo(0,0)}let X=ex(s,_&&_.explored?Wx(_.explored,Rn*Rn):void 0),se=Kn("mini"),ce=Kn("mapFull"),W=Kn("mapCanvas"),Ae=!1,ve=Y=>{Y&&(z.isOpen||Je.isOpen)||(Ae!==Y&&ie.sfx("ui"),Ae=Y,ce.classList.toggle("on",Y),Y&&X.drawFull(W,H))},Ue=Y=>{Y.preventDefault(),Y.stopPropagation(),ve(!0)},ge=Y=>{Y.preventDefault(),Y.stopPropagation(),ve(!1)};se.addEventListener("touchstart",Ue,{passive:!1}),se.addEventListener("mousedown",Ue),ce.addEventListener("touchstart",ge,{passive:!1}),ce.addEventListener("mousedown",ge),window.addEventListener("keydown",Y=>{if(Y.code==="KeyM")ve(!Ae);else if(Y.code==="KeyC"&&Kt==="play")ve(!1),Je.hide(),z.toggle();else if(Y.code==="Escape")ve(!1),z.hide(),Je.hide(),K.placeCancel();else{if(Kt!=="play")return;if(Y.code==="KeyE")K.placing||K.press();else if(/^Digit[0-9]$/.test(Y.code)&&Kt==="play"){let te=Number(Y.code.slice(5)),pe=K.bar();te===0||te===1?K.select(null):pe[te-1]!==void 0&&K.select(pe[te-1]),ee()}else Y.code==="KeyB"||Y.code==="KeyI"?st():Y.code==="KeyR"&&K.placing?K.placeTurn():Y.code==="Enter"&&K.placing&&Fe()}});let je=Fx(_?_.found:[]),Ie=Ux(c),We=Y=>{let te=wl.find(pe=>pe.id===Y);te&&X.markers.push({x:te.x,z:te.z,label:te.name})};for(let Y of je.list())We(Y);let G=qx(hi,()=>{ve(!1),z.toggle(),ie.sfx("ui")}),z=n1(hi,{discoveries:je,minimap:X,getPlayer:()=>H,onUnread:Y=>G.setUnread(Y)}),ne=Xx(hi,Y=>{ve(!1),z.show(Y)}),_e=_&&_.settings||{};Yx(hi,ie.on,Y=>{ie.setOn(Y),_e.sound=Y,vt()});let me=D1(hi),Le=z1(aa),Re=(Y,te,pe)=>ne.push({msg:Y,icon:te,name:pe||""});E1({say:Re,version:"b88428202b",storage:(()=>{try{return window.localStorage}catch{return null}})()});let he=Y=>{let te=Mt[Y.type];!Y.done||!(te.shelter||te.water||Y.type==="feu")||X.markers.push({x:Y.x,z:Y.z,color:"#ff9b5e",label:te.house?Y.type==="maison"?"Ta maison":"Ta cabane":""})};for(let Y of y.list)he(Y);let ue=xg({scene:e,fauna:b,player:H,inv:L,ground:M,audio:ie,gains:(Y,te)=>me.push(Y,te),toast:Re,look:()=>[-Math.sin(ot.yaw),-Math.cos(ot.yaw)],rand:()=>Math.random(),hand:()=>K.hand});U.addCaster(ue.group);let K=p1({player:H,model:D,day:o,inv:L,surv:E,res:k,structs:y,colliders:d,ground:M,water:m.water,blocked:(Y,te)=>{for(let pe of Object.values(Yn))if(Math.hypot(Y-pe.x,te-pe.z)<pe.clear-3)return!0;return Math.hypot(Y-Ve.x,te-Ve.z)<Ve.craterRadius+8},audio:ie,gains:(Y,te)=>me.push(Y,te),toast:Re,veil:Le,teleport(Y,te,pe,Ee){Object.assign(H,Xu(Y,te,S)),H.yaw=pe,Ee||(ot.yaw=pe-Math.PI)},spawn:{x:A.x,z:A.z,yaw:A.yaw+Math.PI},save:()=>vt(),now:()=>o.now(),makeGhost(Y){let te=b1(Y);return e.add(te.group),Me.show(Y),hi.classList.add("placing"),te},dropGhost(Y){e.remove(Y.group),Y.dispose(),Me.hide(),hi.classList.remove("placing")},onBuilt(Y){R(Y),k.refresh(),he(Y),it()},hunt:ue,fauna:b},_?_.hands:{}),j=P1(hi),oe=I1(hi,Y=>{Kt==="play"&&(K.select(Y),ie.sfx("ui"),ee())});function ee(){let Y={},te={};L.count("arc")&&(Y.arc=String(L.count("fleche")),te.arc=!L.count("fleche")),L.count("gourde")&&(Y.gourde=`${K.gourd}/${Ci.sips}`),ue.spearOut&&(te.lance=!0),oe.set(K.bar(),K.hand,Y,te,K.suggest)}let ye=new Set(K.bar());L.onChange(()=>{let Y=K.bar();for(let te of Y)te&&!ye.has(te)&&setTimeout(()=>oe.flash(te),50);ye=new Set(Y)});let de=new V,Te=R1(hi,()=>Pe("sac")),we=C1(hi,()=>{K.placing||K.press()}),qe=L1(hi,()=>st()),Me=N1(hi,{onTurn:()=>{K.placeTurn(),ie.sfx("ui")},onOk:()=>Fe(),onCancel:()=>{K.placeCancel(),ie.sfx("ui")}});function Fe(){let Y=K.placing;if(Y&&Y.check&&!Y.check.ok){Re("Impossible ici :","\u{1F6AB}",Y.check.reason.toLowerCase());return}K.placeConfirm()&&k.refresh()}let Je=F1(aa,{inv:L,surv:E,play:K,structures:y,day:o,onClose:()=>{Je.hide(),ie.sfx("ui")},onBalade(Y){E.enabled=!Y,Re(Y?"Mode balade :":"Mode survie :",Y?"\u{1F33A}":"\u{1F34C}",Y?"faim, soif et fatigue en pause":"pense \xE0 boire et \xE0 manger"),vt()},onBuild(Y){Je.hide(),K.placeStart(Y)&&ie.sfx("ui")}});function Pe(Y){Kt!=="play"||K.locked||(ve(!1),z.hide(),K.placeCancel(),Je.show(Y),ie.sfx("ui"))}function st(){Je.isOpen?(Je.hide(),ie.sfx("ui")):Pe()}function it(){let Y=y.list.filter(te=>te.done&&!Mt[te.type].fence&&te.type!=="torche");for(let te of Y)if(Y.filter(pe=>Math.hypot(pe.x-te.x,pe.z-te.z)<25).length>=3){Vn("village");return}}function vt(){return k.prune(o.now()),Vx({found:je.list(),explored:Gx(X.explored),pos:[H.pos[0],H.pos[2]],tod:o.tod,settings:_e,day:o.n,bag:L.toJSON(),needs:E.toJSON(),builds:y.toJSON(),land:k.toJSON(),hands:K.toJSON()})}function Vn(Y){if(!je.unlock(Y))return;ie.discovery(Be.uNight.value);let te=eo(Y);ne.push(te),z.found(Y),We(Y),vt()}let di=wl.map(Y=>({id:Y.id,x:Y.x,z:Y.z,r:Y.r}));function zi(){let Y=-Math.sin(ot.yaw),te=-Math.cos(ot.yaw);for(let pe=30;pe<=330;pe+=50)if($t(s,H.pos[0]+Y*pe,H.pos[2]+te*pe)<0)return!0;return!1}function Mi(){let Y=H.pos,te=S.height(Y[0],Y[2]);for(let Ee of Of(Y,di))Vn(Ee);for(let Ee of Of(Y,b.targets()))Vn(Ee);for(let Ee of Ie.near(Y[0],Y[2],7))Vn(Ee);let pe=Ox({tod:o.tod,night:Be.uNight.value,pos:Y,biome:xi(Y[0],Y[2],te),seaAhead:zi(),rainbow:m.rainbow,erupt:x.power});for(let Ee of pe)Vn(Ee)}document.addEventListener("visibilitychange",()=>{ie.setHidden(document.hidden),document.hidden&&Kt==="play"&&vt()}),window.addEventListener("pagehide",()=>{Kt==="play"&&vt()}),window.addEventListener("resize",wt),window.addEventListener("orientationchange",()=>setTimeout(wt,250)),wt();function _i(Y){T=Y,i=zu[T],C.setLevel(T),wt(),l.setResolution(i.oceanRes),v.setQuality(i),u.setQuality(i),U.setLevel(N(),os.shadow==="manual"),Be.uLeafFx.value=i.leafFx,w()}let dn=Kg("haut",_i);_i(dn.level);let Gt=[];Kn("fpsZone").addEventListener("pointerdown",Y=>{let te=performance.now();Gt=Gt.filter(pe=>te-pe<700).concat(te),Gt.length>=3&&(t0.style.display=t0.style.display==="block"?"none":"block",Gt=[]),Y.stopPropagation()});let Kt="title",xn=0,fs=.6,rr=new V,or=new V;function Ni(){if(Kt==="title"){Kt="play",!_e.campTip&&!Il&&(_e.campTip=!0,setTimeout(()=>Re("Astuce :","\u{1F392}","ramasse ce qui tra\xEEne au sol, puis ouvre ton sac pour fabriquer et construire"),9e3)),e0.classList.add("gone"),hi.classList.remove("hidden");try{let Y=document.documentElement;Y.requestFullscreen&&Y.requestFullscreen().catch(()=>{})}catch{}window.dispatchEvent(new Event("ile:enter"))}}e0.addEventListener("pointerdown",Y=>{Y.preventDefault(),Ni()}),window.addEventListener("keydown",Y=>{(Y.code==="Enter"||Y.code==="Space")&&Ni()}),document.addEventListener("visibilitychange",()=>{document.hidden||(no=performance.now(),dn.reset())});let vn={on:!1,track:null,pos:new V,look:new V},to=0,no=performance.now(),zn=0,Pl=0,io=0,so=0,B=1,Q=1,le=0,re=0,ae=0,De=0,Ye=new V,Ne=new Set(["stretch","sit","seat","sleep","chop","build","craft"]);function Oe(Y){let te=Math.max(0,(Y-no)/1e3),pe=Math.min(.1,te);no=Y,zn+=pe,S.t=zn,Kt==="play"&&dn.sample(te),io+=te,so++,io>.5&&(t0.textContent=`${Math.round(so/io)} i/s \xB7 ${dn.level}`,io=0,so=0),o.update(pe);let Ee=_m(o.tod);Sm(Ee),C.setNight(Ee.night),Be.uTime.value=zn,Be.uWindK.value=Nm(zn);let Qe=Kt==="play"&&!Ae&&!z.isOpen&&!Je.isOpen&&!K.locked,Lt=Qe?Ut.move:{x:0,y:0};D.busy&&Math.hypot(Lt.x,Lt.y)>.2&&Ne.has(D.action)&&(D.cancel(),K.interrupt()),D.busy&&(Lt={x:0,y:0});let It=Il&&window.__ile&&window.__ile.drive;It&&!D.busy&&(Lt=It);let Pt={mx:Lt.x,mz:Lt.y,run:(Qe&&Ut.run||!!(It&&It.run))&&E.canRun(),jump:Qe&&!D.busy&&Ut.consumeJump(),speedMul:E.speedMul()},Cn=Ut.consumeLook();Qe&&ot.look(Cn.dx,Cn.dy),D.action==="seat"&&D.busy?H.vel[0]=H.vel[2]=0:qm(H,Pt,ot.yaw,pe,S),et.t=zn,ct-=pe,ct<=0&&(ct=.4,St()),D.animate(H,pe,et);for(let $e of D.events)if(J.event($e,D,H),$e.type==="step")ie.sfx("step",{surface:ze(H.pos[0],H.pos[2]),power:.55+.5*$e.run});else if($e.type==="land")ie.sfx("land",{surface:ze($e.x,$e.z),power:.5+.8*$e.impact});else if($e.type==="stroke")ie.sfx("stroke",{power:$e.style==="crawl"?.32:.22});else if($e.type==="impact"){let yn=$e.action in xe?xe[$e.action]:"rustle";yn&&ie.sfx(yn),Kt==="play"&&K.onImpact($e.action)}D.events.length=0,Ce.mode!=="air"&&H.mode==="air"&&H.vel[1]>2&&ie.sfx("jump"),Ce.mode==="air"&&H.mode==="swim"&&ie.sfx("splash",{power:1.1}),Ce.mode=H.mode,ie.update(pe,Ge(pe)),J.update(pe,H,D),Kt==="play"&&K.update(pe,{running:Pt.run&&H.speed>5,swimming:H.mode==="swim"}),k.update(pe,H.pos[0],H.pos[2],o.now()),y.update(pe,H.pos);let Ze=y.flames(),In=null;if(K.torchLit&&(D.torchTip(Ye),In={x:Ye.x,y:Ye.y,z:Ye.z,s:.32}),O.update(Ze,In,H.pos,zn),ae-=pe,ae<=0){ae=.7;let $e=1e9;for(let yn of Ze)$e=Math.min($e,Math.hypot(yn.x-H.pos[0],yn.z-H.pos[2])/(yn.s>1?1:.5));In&&($e=Math.min($e,4)),$e<16&&ie.sfx("fire",{power:1-$e/16})}if(Be.uPlayer.value.set(H.pos[0],H.pos[1],H.pos[2]),m.update(zn,o.tod),x=g.update(zn,H.pos),x.started&&ie.sfx("eruption",{power:Math.min(1,Math.max(.12,1.15-x.dist/650))}),b.update(pe,zn,H.pos,o.tod),vn.track){let $e=vn.track.id==="player"?{x:H.pos[0],y:H.pos[1],z:H.pos[2]}:null,yn=$e?-1:1/0;for(let Mn of b.targets()){if(Mn.id!==vn.track.id)continue;let ps=(Mn.x-t.position.x)**2+(Mn.z-t.position.z)**2;ps<yn&&(yn=ps,$e=Mn)}if($e){let Mn=vn.track.off;vn.pos.set($e.x+Mn[0],$e.y+Mn[1],$e.z+Mn[2]),vn.look.set($e.x,$e.y+(Mn[3]||.5),$e.z)}}if(vn.on)t.position.copy(vn.pos),t.lookAt(vn.look);else{if(ot.update(H,Pt,pe,S),fs+=pe*.025,rr.set(Math.cos(fs)*980,190,Math.sin(fs)*980),or.set(0,40,0),Kt==="play"&&(xn=Math.min(1,xn+pe/2.2)),xn<1){let $e=xn*xn*(3-2*xn),yn=t.position.clone();t.position.lerpVectors(rr,yn,$e);let Mn=new V(H.pos[0],H.pos[1]+1.4,H.pos[2]);t.lookAt(or.clone().lerp(Mn,$e))}if(x.shake>.002&&Kt==="play"){let $e=x.shake;t.position.x+=$e*(Math.sin(zn*37)+.5*Math.sin(zn*61+1)),t.position.y+=$e*.7*(Math.sin(zn*43+2)+.4*Math.sin(zn*71)),t.position.z+=$e*(Math.sin(zn*53+3)+.5*Math.sin(zn*29))}}if(Math.hypot(Lt.x,Lt.y)>.1&&(Pl+=pe,Pl>2&&(PT.style.opacity="0")),Kt==="play"){if(Q+=pe,Q>.5){Q=0;let $e=H.pos[1]-M(H.pos[0],H.pos[2])>4;X.reveal(H.pos[0],H.pos[2],$e?260:void 0)&&Ae&&X.drawFull(W,H)}if(De-=pe,De<=0){De=.12,Te.update(E),ee();let $e=K.work;if($e){let yn=$e.kind==="build"?$e.target.progress/Mt[$e.target.type].work:1-(K.hp($e.target)??sr[$e.target.type].hp)/sr[$e.target.type].hp;we.set({icon:"\u270B",label:$e.kind==="build"?"Arr\xEAter de construire":"Arr\xEAter de couper"},yn)}else we.set(K.placing||D.busy?null:K.action);K.placing&&Me.set(K.placing.check)}B+=pe,B>1/30&&(B=0,X.draw(se,H,ot.yaw,200)),le+=pe,le>.3&&(le=0,Mi()),re+=pe,re>10&&(re=0,vt())}let Ot=K.action&&K.action.kind==="shoot";if(Kt==="play"&&!Ae&&!Je.isOpen&&(Ot||ue.locked)&&ue.marker(de)){let $e=ue.locked||ue.aim||K.action.target,yn=Math.hypot(de.x-H.pos[0],de.z-H.pos[2]);de.project(t),de.z<1&&Math.abs(de.x)<1.1&&Math.abs(de.y)<1.1?j.set((de.x+1)/2*Ke.w,(1-de.y)/2*Ke.h,$e.chance,`${Math.round(yn)} m`,!!ue.locked):j.hide()}else j.hide();hi.classList.toggle("idle",Kt==="play"&&Y-Ut.lastTouch>6e3&&!Il),r.update(Ee,t.position,zn),l.update(t.position),u.update(pe,t);let Ls=Ce.biome==="jungle"?1:Ce.biome==="foret"?.55:0;to+=(Ls-to)*Math.min(1,pe*.4),Be.uHaze.value.set(Be.uFogColor.value.r*.72+.03,Be.uFogColor.value.g*.9+.05,Be.uFogColor.value.b*.62,to*.3),v.update(t.position,ot.yaw),f.update(H.pos[0],H.pos[2]),U.update(H.pos,Be.uLightDir.value.toArray(),Be.uSunColor.value.toArray(),Be.uNight.value),U.render(e),C.render(),Z.poll(),requestAnimationFrame(Oe)}await Pr("Pr\xEAt",1),e0.classList.add("ready"),requestAnimationFrame(Oe),Il&&!Sh.has("title")&&(Ni(),xn=1),window.__ile={ready:!0,hf:s,day:o,player:H,follow:ot,monitor:dn,minimap:X,colliders:d,view:Ke,setMap:ve,fauna:b,landmarks:m,disc:je,journal:z,toasts:ne,save:vt,model:D,traces:J,input:Ut,audio:ie,vegetation:u,items:c,renderer:n,canopy:h,volcanoFx:g,inv:L,surv:E,play:K,structs:y,res:k,bag:Je,fire:O,openBag:Pe,hunt:ue,groundAt:M,sunShadow:U,post:C,applyQuality:_i,gpuProblem:q,gpuNote:F,SAFE:os,setView(Y){if(vn.track=Y.track?{id:Y.track,off:Y.off||[6,2.5,6]}:null,Y.track&&(vn.on=!0),Y.player&&(vn.on=!1,D.cancel(),Object.assign(H,Xu(Y.player[0],Y.player[1],S))),Y.pos&&(vn.on=!0,vn.pos.set(...Y.pos),vn.look.set(...Y.look||[0,0,0])),Y.yaw!==void 0&&(ot.yaw=Y.yaw,H.yaw=Y.yaw+Math.PI),Y.pitch!==void 0&&(ot.pitch=Y.pitch),Y.tod!==void 0&&(o.tod=Y.tod),Y.erupt!==void 0&&g.force(Y.erupt),Y.give)for(let[te,pe]of Object.entries(Y.give))L.add(te,pe);if(Y.needs)for(let[te,pe]of Object.entries(Y.needs))te==="enabled"?E.enabled=pe:E.set(te,pe);if(Y.build){for(let te of Y.build){let pe=H.pos[0]+te.at[0],Ee=H.pos[2]+te.at[1],Qe=y.add(te.type,pe,Ee,te.rot||0,te.base??M(pe,Ee),o.now());Qe.progress=Math.max(0,(te.progress??Mt[te.type].work)-1),y.hammer(Qe),R(Qe),he(Qe)}k.refresh()}}}}DT().catch(n=>{O1.textContent="Oups, l\u2019\xEEle n\u2019a pas pu se charger sur cet appareil.",console.error(n)});})();
