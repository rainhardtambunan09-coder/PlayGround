(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Hl="180",Gf=0,Pu=1,Hf=2,x0=1,v0=2,zi=3,Gi=0,Nn=1,ze=2,cs=0,_r=1,ga=2,Lu=3,Du=4,Vf=5,Cs=100,Wf=101,Xf=102,qf=103,$f=104,Yf=200,Zf=201,Kf=202,Jf=203,Oc=204,Bc=205,jf=206,Qf=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,od=214,Gc=0,Hc=1,Vc=2,wr=3,Wc=4,Xc=5,qc=6,$c=7,Vl=0,ad=1,cd=2,ls=0,ld=1,ud=2,hd=3,_0=4,fd=5,dd=6,pd=7,y0=300,br=301,Sr=302,xa=303,Yc=304,Fa=306,Er=1e3,un=1001,Zc=1002,Wn=1003,md=1004,So=1005,ti=1006,Ka=1007,rs=1008,Ei=1009,M0=1010,w0=1011,ao=1012,Wl=1013,Fs=1014,yi=1015,xo=1016,Xl=1017,ql=1018,co=1020,b0=35902,S0=35899,E0=1021,T0=1022,li=1023,lo=1026,uo=1027,$l=1028,Yl=1029,A0=1030,Zl=1031,Kl=1033,la=33776,ua=33777,ha=33778,fa=33779,Kc=35840,Jc=35841,jc=35842,Qc=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,cl=37813,ll=37814,ul=37815,hl=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,vl=36494,_l=36495,yl=36283,Ml=36284,wl=36285,bl=36286,gd=3200,xd=3201,Jl=0,vd=1,ns="",wn="srgb",Tr="srgb-linear",va="linear",Re="srgb",Ys=7680,Iu=519,_d=512,yd=513,Md=514,C0=515,wd=516,bd=517,Sd=518,Ed=519,Sl=35044,Uu=35048,Nu="300 es",Mi=2e3,_a=2001;class Ir{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ja=Math.PI/180,El=180/Math.PI;function Oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function ja(i,t,e){return(1-e)*i+e*t}function vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*v,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const A=Math.sqrt(w),R=Math.atan2(A,p*M);m=Math.sin(m*R)/A,a=Math.sin(a*R)/A}const _=a*M;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+v*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new k,zu=new qn;class pe{constructor(t,e,n,s,r,o,a,c,l){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],w=s[4],_=s[7],A=s[2],R=s[5],P=s[8];return r[0]=o*v+a*M+c*A,r[3]=o*m+a*w+c*R,r[6]=o*p+a*_+c*P,r[1]=l*v+u*M+h*A,r[4]=l*m+u*w+h*R,r[7]=l*p+u*_+h*P,r[2]=f*v+d*M+g*A,r[5]=f*m+d*w+g*R,r[8]=f*p+d*_+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tc.makeScale(t,e)),this}rotate(t){return this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tc=new pe;function R0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){const i=ya("canvas");return i.style.display="block",i}const Fu={};function ho(i){i in Fu||(Fu[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ku=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:va,toXYZ:ku,fromXYZ:Ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:ku,fromXYZ:Ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}const we=Rd();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zs;class Pd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=ya("canvas")),Zs.width=t.width,Zs.height=t.height;const s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ya("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class jl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dd=0;const nc=new k;class En extends Ir{constructor(t=En.DEFAULT_IMAGE,e=En.DEFAULT_MAPPING,n=un,s=un,r=ti,o=rs,a=li,c=Ei,l=En.DEFAULT_ANISOTROPY,u=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Oi(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==y0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=y0;En.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,_=(d+1)/2,A=(p+1)/2,R=(u+f)/4,P=(h+v)/4,F=(g+m)/4;return w>_&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=P/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=F/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=F/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Id extends Ir{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new En(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new jl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ks extends Id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class P0 extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ud extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),To.subVectors(this.max,Gr),Ks.subVectors(t.a,Gr),Js.subVectors(t.b,Gr),js.subVectors(t.c,Gr),Zi.subVectors(Js,Ks),Ki.subVectors(js,Js),xs.subVectors(Ks,js);let e=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-xs.z,xs.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,xs.z,0,-xs.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-xs.y,xs.x,0];return!ic(e,Ks,Js,js,To)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,Ks,Js,js,To))?!1:(Ao.crossVectors(Zi,Ki),e=[Ao.x,Ao.y,Ao.z],ic(e,Ks,Js,js,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Li=[new k,new k,new k,new k,new k,new k,new k,new k],ri=new k,Eo=new Gs,Ks=new k,Js=new k,js=new k,Zi=new k,Ki=new k,xs=new k,Gr=new k,To=new k,Ao=new k,vs=new k;function ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);const a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=t.dot(vs),l=e.dot(vs),u=n.dot(vs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Nd=new Gs,Hr=new k,sc=new k;class Hs{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);const e=Hr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(sc)),this.expandByPoint(Hr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Di=new k,rc=new k,Co=new k,Ji=new k,oc=new k,Ro=new k,ac=new k;class Ql{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rc.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(rc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Ji.dot(this.direction),c=-Ji.dot(Co),l=Ji.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(rc).addScaledVector(Co,f),d}intersectSphere(t,e){Di.subVectors(t.center,this.origin);const n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){oc.subVectors(e,t),Ro.subVectors(n,t),ac.crossVectors(oc,Ro);let o=this.direction.dot(ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,t);const c=a*this.direction.dot(Ro.crossVectors(Ji,Ro));if(c<0)return null;const l=a*this.direction.dot(oc.cross(Ji));if(l<0||c+l>o)return null;const u=-a*Ji.dot(ac);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,g,v,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,v,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,Fd)}lookAt(t,e,n){const s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ji.crossVectors(n,Gn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ji.crossVectors(n,Gn)),ji.normalize(),Po.crossVectors(Gn,ji),s[0]=ji.x,s[4]=Po.x,s[8]=Gn.x,s[1]=ji.y,s[5]=Po.y,s[9]=Gn.y,s[2]=ji.z,s[6]=Po.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],w=n[7],_=n[11],A=n[15],R=s[0],P=s[4],F=s[8],S=s[12],b=s[1],O=s[5],q=s[9],tt=s[13],ct=s[2],et=s[6],j=s[10],ot=s[14],it=s[3],Lt=s[7],U=s[11],rt=s[15];return r[0]=o*R+a*b+c*ct+l*it,r[4]=o*P+a*O+c*et+l*Lt,r[8]=o*F+a*q+c*j+l*U,r[12]=o*S+a*tt+c*ot+l*rt,r[1]=u*R+h*b+f*ct+d*it,r[5]=u*P+h*O+f*et+d*Lt,r[9]=u*F+h*q+f*j+d*U,r[13]=u*S+h*tt+f*ot+d*rt,r[2]=g*R+v*b+m*ct+p*it,r[6]=g*P+v*O+m*et+p*Lt,r[10]=g*F+v*q+m*j+p*U,r[14]=g*S+v*tt+m*ot+p*rt,r[3]=M*R+w*b+_*ct+A*it,r[7]=M*P+w*O+_*et+A*Lt,r[11]=M*F+w*q+_*j+A*U,r[15]=M*S+w*tt+_*ot+A*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,w=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,A=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,R=e*M+n*w+s*_+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return t[0]=M*P,t[1]=(v*f*r-h*m*r-v*s*d+n*m*d+h*s*p-n*f*p)*P,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*P,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*P,t[4]=w*P,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*P,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*P,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*P,t[8]=_*P,t[9]=(g*h*r-u*v*r-g*n*d+e*v*d+u*n*p-e*h*p)*P,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*P,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*P,t[12]=A*P,t[13]=(u*v*s-g*h*s+g*n*f-e*v*f-u*n*m+e*h*m)*P,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*P,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,M=c*l,w=c*u,_=c*h,A=n.x,R=n.y,P=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+_)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(d-_)*R,s[5]=(1-(f+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+w)*P,s[9]=(m-M)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Qs.set(s[0],s[1],s[2]).length();const o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);const l=1/r,u=1/o,h=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,e.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Mi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_a)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Mi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===_a)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qs=new k,oi=new _e,zd=new k(0,0,0),Fd=new k(1,1,1),ji=new k,Po=new k,Gn=new k,Bu=new _e,Gu=new qn;class Cn{constructor(t=0,e=0,n=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class L0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kd=0;const Hu=new k,tr=new qn,Ii=new _e,Lo=new k,Vr=new k,Od=new k,Bd=new qn,Vu=new k(1,0,0),Wu=new k(0,1,0),Xu=new k(0,0,1),qu={type:"added"},Gd={type:"removed"},er={type:"childadded",child:null},cc={type:"childremoved",child:null};class We extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new k,e=new Cn,n=new qn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new pe}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new L0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Hu.copy(t).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Vr,Lo,this.up):Ii.lookAt(Lo,Vr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ii),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}We.DEFAULT_UP=new k(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ai=new k,Ui=new k,lc=new k,Ni=new k,nr=new k,ir=new k,$u=new k,uc=new k,hc=new k,fc=new k,dc=new Le,pc=new Le,mc=new Le;class Qn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Ui.subVectors(n,e),lc.subVectors(t,e);const o=ai.dot(ai),a=ai.dot(Ui),c=ai.dot(lc),l=Ui.dot(Ui),u=Ui.dot(lc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(pc,r.y),o.addScaledVector(mc,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Ui.subVectors(t,e),ai.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ai.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;nr.subVectors(s,n),ir.subVectors(r,n),uc.subVectors(t,n);const c=nr.dot(uc),l=ir.dot(uc);if(c<=0&&l<=0)return e.copy(n);hc.subVectors(t,s);const u=nr.dot(hc),h=ir.dot(hc);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(nr,o);fc.subVectors(t,r);const d=nr.dot(fc),g=ir.dot(fc);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ir,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return $u.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector($u,a);const p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Do={h:0,s:0,l:0};function gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Td(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gc(o,r,t+1/3),this.g=gc(o,r,t),this.b=gc(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){const n=D0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return we.workingToColorSpace(yn.copy(this),t),Math.round(ve(yn.r*255,0,255))*65536+Math.round(ve(yn.g*255,0,255))*256+Math.round(ve(yn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(yn.copy(this),e);const n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=wn){we.workingToColorSpace(yn.copy(this),t);const e=yn.r,n=yn.g,s=yn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Do);const n=ja(Qi.h,Do.h,e),s=ja(Qi.s,Do.s,e),r=ja(Qi.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Nt;Nt.NAMES=D0;let Hd=0;class Yi extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=_r,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fn extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ke=new k,Io=new zt;let Vd=0;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}}class I0 extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class U0 extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wd=0;const Kn=new _e,xc=new We,sr=new k,Hn=new Gs,Wr=new Gs,on=new k;class ke extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(R0(t)?U0:I0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Hn.min,Wr.min),Hn.expandByPoint(on),on.addVectors(Hn.max,Wr.max),Hn.expandByPoint(on)):(Hn.expandByPoint(Wr.min),Hn.expandByPoint(Wr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(t,l),on.add(sr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new k,c[F]=new k;const l=new k,u=new k,h=new k,f=new zt,d=new zt,g=new zt,v=new k,m=new k;function p(F,S,b){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const O=1/(d.x*g.y-g.x*d.y);isFinite(O)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(O),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(O),a[F].add(v),a[S].add(v),a[b].add(v),c[F].add(m),c[S].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let F=0,S=M.length;F<S;++F){const b=M[F],O=b.start,q=b.count;for(let tt=O,ct=O+q;tt<ct;tt+=3)p(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const w=new k,_=new k,A=new k,R=new k;function P(F){A.fromBufferAttribute(s,F),R.copy(A);const S=a[F];w.copy(S),w.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(R,S);const O=_.dot(c[F])<0?-1:1;o.setXYZW(F,w.x,w.y,w.z,O)}for(let F=0,S=M.length;F<S;++F){const b=M[F],O=b.start,q=b.count;for(let tt=O,ct=O+q;tt<ct;tt+=3)P(t.getX(tt+0)),P(t.getX(tt+1)),P(t.getX(tt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,h=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Be(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yu=new _e,_s=new Ql,Uo=new Hs,Zu=new k,No=new k,zo=new k,Fo=new k,vc=new k,ko=new k,Ku=new k,Oo=new k;class mt extends We{constructor(t=new ke,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(vc.fromBufferAttribute(h,t),o?ko.addScaledVector(vc,u):ko.addScaledVector(vc.sub(e),u))}e.add(ko)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Uo.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Uo,Zu)===null||_s.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),_s.copy(t.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=w;_<A;_+=3){const R=a.getX(_),P=a.getX(_+1),F=a.getX(_+2);s=Bo(this,p,t,n,l,u,h,R,P,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=Bo(this,o,t,n,l,u,h,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=w;_<A;_+=3){const R=_,P=_+1,F=_+2;s=Bo(this,p,t,n,l,u,h,R,P,F),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,w=m+1,_=m+2;s=Bo(this,o,t,n,l,u,h,M,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Xd(i,t,e,n,s,r,o,a){let c;if(t.side===Nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Gi,a),c===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Oo);return l<e.near||l>e.far?null:{distance:l,point:Oo.clone(),object:i}}function Bo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,zo),i.getVertexPosition(l,Fo);const u=Xd(i,t,e,n,No,zo,Fo,Ku);if(u){const h=new k;Qn.getBarycoord(Ku,No,zo,Fo,h),s&&(u.uv=Qn.getInterpolatedAttribute(s,a,c,l,h,new zt)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,a,c,l,h,new zt)),o&&(u.normal=Qn.getInterpolatedAttribute(o,a,c,l,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new k,materialIndex:0};Qn.getNormal(No,zo,Fo,f.normal),u.face=f,u.barycoord=h}return u}class tn extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(h,2));function g(v,m,p,M,w,_,A,R,P,F,S){const b=_/P,O=A/F,q=_/2,tt=A/2,ct=R/2,et=P+1,j=F+1;let ot=0,it=0;const Lt=new k;for(let U=0;U<j;U++){const rt=U*O-tt;for(let yt=0;yt<et;yt++){const Wt=yt*b-q;Lt[v]=Wt*M,Lt[m]=rt*w,Lt[p]=ct,l.push(Lt.x,Lt.y,Lt.z),Lt[v]=0,Lt[m]=0,Lt[p]=R>0?1:-1,u.push(Lt.x,Lt.y,Lt.z),h.push(yt/P),h.push(1-U/F),ot+=1}}for(let U=0;U<F;U++)for(let rt=0;rt<P;rt++){const yt=f+rt+et*U,Wt=f+rt+et*(U+1),Jt=f+(rt+1)+et*(U+1),Xt=f+(rt+1)+et*U;c.push(yt,Wt,Xt),c.push(Wt,Jt,Xt),it+=6}a.addGroup(d,it,S),d+=it,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ar(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){const t={};for(let e=0;e<i.length;e++){const n=Ar(i[e]);for(const s in n)t[s]=n[s]}return t}function qd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function N0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const $d={clone:Ar,merge:Ln};var Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class z0 extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ts=new k,Ju=new zt,ju=new zt;class Vn extends z0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,ju),e.subVectors(ju,Ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rr=-90,or=1;class Kd extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(rr,or,t,e);s.layers=this.layers,this.add(s);const r=new Vn(rr,or,t,e);r.layers=this.layers,this.add(r);const o=new Vn(rr,or,t,e);o.layers=this.layers,this.add(o);const a=new Vn(rr,or,t,e);a.layers=this.layers,this.add(a);const c=new Vn(rr,or,t,e);c.layers=this.layers,this.add(c);const l=new Vn(rr,or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class F0 extends En{constructor(t=[],e=br,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jd extends ks{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new F0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:cs});r.uniforms.tEquirect.value=e;const o=new mt(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=ti),new Kd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class de extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jd={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class tu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new tu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qd extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new k;class Ma{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class k0 extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ar;const Xr=new k,cr=new k,lr=new k,ur=new zt,qr=new zt,O0=new _e,Go=new k,$r=new k,Ho=new k,Qu=new zt,yc=new zt,th=new zt;class ep extends We{constructor(t=new k0){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tp(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Ma(n,3,0,!1)),ar.setAttribute("uv",new Ma(n,2,3,!1))}this.geometry=ar,this.material=t,this.center=new zt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),O0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-lr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Vo(Go.set(-.5,-.5,0),lr,o,cr,s,r),Vo($r.set(.5,-.5,0),lr,o,cr,s,r),Vo(Ho.set(.5,.5,0),lr,o,cr,s,r),Qu.set(0,0),yc.set(1,0),th.set(1,1);let a=t.ray.intersectTriangle(Go,$r,Ho,!1,Xr);if(a===null&&(Vo($r.set(-.5,.5,0),lr,o,cr,s,r),yc.set(0,1),a=t.ray.intersectTriangle(Go,Ho,$r,!1,Xr),a===null))return;const c=t.ray.origin.distanceTo(Xr);c<t.near||c>t.far||e.push({distance:c,point:Xr.clone(),uv:Qn.getInterpolation(Xr,Go,$r,Ho,Qu,yc,th,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vo(i,t,e,n,s,r){ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*ur.x-s*ur.y,qr.y=s*ur.x+r*ur.y):qr.copy(ur),i.copy(t),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(O0)}class np extends En{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Wn,u=Wn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eh extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hr=new _e,nh=new _e,Wo=[],ih=new Gs,ip=new _e,Yr=new mt,Zr=new Hs;class Xo extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ip)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),ih.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(ih)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Zr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),nh.multiplyMatrices(n,hr),Yr.matrixWorld=nh,Yr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){const c=Wo[o];c.instanceId=r,c.object=this,e.push(c)}Wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new eh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new np(new Float32Array(s*this.count),s,this.count,$l,yi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mc=new k,sp=new k,rp=new pe;class Ts{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Mc.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rp.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new Hs,op=new zt(.5,.5),qo=new k;class eu{constructor(t=new Ts,e=new Ts,n=new Ts,s=new Ts,r=new Ts,o=new Ts){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],w=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,d-u,p-g,A-M).normalize(),s[1].setComponents(l+o,d+u,p+g,A+M).normalize(),s[2].setComponents(l+a,d+h,p+v,A+w).normalize(),s[3].setComponents(l-a,d-h,p-v,A-w).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,A-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-_).normalize(),e===Mi)s[5].setComponents(l+c,d+f,p+m,A+_).normalize();else if(e===_a)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);const e=op.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class B0 extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wa=new k,ba=new k,sh=new _e,Kr=new Ql,$o=new Hs,wc=new k,rh=new k;class ap extends We{constructor(t=new ke,e=new B0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wa.fromBufferAttribute(e,s-1),ba.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wa.distanceTo(ba);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;sh.copy(s).invert(),Kr.copy(t.ray).applyMatrix4(sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){const p=u.getX(v),M=u.getX(v+1),w=Yo(this,t,Kr,c,p,M,v);w&&e.push(w)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(d),p=Yo(this,t,Kr,c,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){const p=Yo(this,t,Kr,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Yo(this,t,Kr,c,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(wa.fromBufferAttribute(a,s),ba.fromBufferAttribute(a,r),e.distanceSqToSegment(wa,ba,wc,rh)>n)return;wc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(wc);if(!(l<t.near||l>t.far))return{distance:l,point:rh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Sa extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const oh=new _e,Tl=new Ql,Zo=new Hs,Ko=new k;class Al extends We{constructor(t=new ke,e=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;oh.copy(s).invert(),Tl.copy(t.ray).applyMatrix4(oh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);Ko.fromBufferAttribute(h,m),ah(Ko,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Ko.fromBufferAttribute(h,g),ah(Ko,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ah(i,t,e,n,s,r,o){const a=Tl.distanceSqToPoint(i);if(a<e){const c=new k;Tl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class nu extends En{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class G0 extends En{constructor(t,e,n=Fs,s,r,o,a=Wn,c=Wn,l,u=lo,h=1){if(u!==lo&&u!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class H0 extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class eo extends ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,g=n*2+r,v=s+1,m=new k,p=new k;for(let M=0;M<=g;M++){let w=0,_=0,A=0,R=0;if(M<=n){const S=M/n,b=S*Math.PI/2;_=-u-t*Math.cos(b),A=t*Math.sin(b),R=-t*Math.cos(b),w=S*h}else if(M<=n+r){const S=(M-n)/r;_=-u+S*e,A=t,R=0,w=h+S*f}else{const S=(M-n-r)/n,b=S*Math.PI/2;_=u+t*Math.sin(b),A=t*Math.cos(b),R=t*Math.sin(b),w=h+f+S*h}const P=Math.max(0,Math.min(1,w/d));let F=0;M===0?F=.5/s:M===g&&(F=-.5/s);for(let S=0;S<=s;S++){const b=S/s,O=b*Math.PI*2,q=Math.sin(O),tt=Math.cos(O);p.x=-A*tt,p.y=_,p.z=A*q,a.push(p.x,p.y,p.z),m.set(-A*tt,R,A*q),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+F,P)}if(M>0){const S=(M-1)*v;for(let b=0;b<s;b++){const O=S+b,q=S+b+1,tt=M*v+b,ct=M*v+b+1;o.push(O,q,tt),o.push(q,ct,tt)}}}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Cr extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new k,u=new zt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(d,2));function M(){const _=new k,A=new k;let R=0;const P=(e-t)/n;for(let F=0;F<=r;F++){const S=[],b=F/r,O=b*(e-t)+t;for(let q=0;q<=s;q++){const tt=q/s,ct=tt*c+a,et=Math.sin(ct),j=Math.cos(ct);A.x=O*et,A.y=-b*n+m,A.z=O*j,h.push(A.x,A.y,A.z),_.set(et,P,j).normalize(),f.push(_.x,_.y,_.z),d.push(tt,1-b),S.push(g++)}v.push(S)}for(let F=0;F<s;F++)for(let S=0;S<r;S++){const b=v[S][F],O=v[S+1][F],q=v[S+1][F+1],tt=v[S][F+1];(t>0||S!==0)&&(u.push(b,O,tt),R+=3),(e>0||S!==r-1)&&(u.push(O,q,tt),R+=3)}l.addGroup(p,R,0),p+=R}function w(_){const A=g,R=new zt,P=new k;let F=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let q=1;q<=s;q++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const O=g;for(let q=0;q<=s;q++){const ct=q/s*c+a,et=Math.cos(ct),j=Math.sin(ct);P.x=S*j,P.y=m*b,P.z=S*et,h.push(P.x,P.y,P.z),f.push(0,b,0),R.x=et*.5+.5,R.y=j*.5*b+.5,d.push(R.x,R.y),g++}for(let q=0;q<s;q++){const tt=A+q,ct=O+q;_===!0?u.push(ct,ct+1,tt):u.push(ct+1,ct,tt),F+=3}l.addGroup(p,F,_===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sn extends ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Sn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class iu extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const w=new k,_=new k,A=new k;for(let R=0;R<e.length;R+=3)d(e[R+0],w),d(e[R+1],_),d(e[R+2],A),c(w,_,A,M)}function c(M,w,_,A){const R=A+1,P=[];for(let F=0;F<=R;F++){P[F]=[];const S=M.clone().lerp(_,F/R),b=w.clone().lerp(_,F/R),O=R-F;for(let q=0;q<=O;q++)q===0&&F===R?P[F][q]=S:P[F][q]=S.clone().lerp(b,q/O)}for(let F=0;F<R;F++)for(let S=0;S<2*(R-F)-1;S++){const b=Math.floor(S/2);S%2===0?(f(P[F][b+1]),f(P[F+1][b]),f(P[F][b])):(f(P[F][b+1]),f(P[F+1][b+1]),f(P[F+1][b]))}}function l(M){const w=new k;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(M),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){const M=new k;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];const _=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(_,1-A)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const w=o[M+0],_=o[M+2],A=o[M+4],R=Math.max(w,_,A),P=Math.min(w,_,A);R>.9&&P<.1&&(w<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,w){const _=M*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function g(){const M=new k,w=new k,_=new k,A=new k,R=new zt,P=new zt,F=new zt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),R.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),F.set(o[b+4],o[b+5]),A.copy(M).add(w).add(_).divideScalar(3);const O=m(A);v(R,b+0,M,O),v(P,b+2,w,O),v(F,b+4,_,O)}}function v(M,w,_,A){A<0&&M.x===1&&(o[w]=M.x-1),_.x===0&&_.z===0&&(o[w]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new iu(t.vertices,t.indices,t.radius,t.details)}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new zt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new k,s=[],r=[],o=[],a=new k,c=new _e;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class su extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new zt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cp extends su{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ru(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Jo=new k,bc=new ru,Sc=new ru,Ec=new ru;class V0 extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Jo.subVectors(s[0],s[1]).add(s[0]),l=Jo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Sc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Ec.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Sc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ec.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(bc.calc(c),Sc.calc(c),Ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ch(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function lp(i,t){const e=1-i;return e*e*t}function up(i,t){return 2*(1-i)*i*t}function hp(i,t){return i*i*t}function no(i,t,e,n){return lp(i,t)+up(i,e)+hp(i,n)}function fp(i,t){const e=1-i;return e*e*e*t}function dp(i,t){const e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function mp(i,t){return i*i*i*t}function io(i,t,e,n,s){return fp(i,t)+dp(i,e)+pp(i,n)+mp(i,s)}class W0 extends Ci{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,s.x,r.x,o.x,a.x),io(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gp extends Ci{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,s.x,r.x,o.x,a.x),io(t,s.y,r.y,o.y,a.y),io(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class X0 extends Ci{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xp extends Ci{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q0 extends Ci{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(no(t,s.x,r.x,o.x),no(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vp extends Ci{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(no(t,s.x,r.x,o.x),no(t,s.y,r.y,o.y),no(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $0 extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ch(a,c.x,l.x,u.x,h.x),ch(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new zt().fromArray(s))}return this}}var Cl=Object.freeze({__proto__:null,ArcCurve:cp,CatmullRomCurve3:V0,CubicBezierCurve:W0,CubicBezierCurve3:gp,EllipseCurve:su,LineCurve:X0,LineCurve3:xp,QuadraticBezierCurve:q0,QuadraticBezierCurve3:vp,SplineCurve:$0});class _p extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this}}class lh extends _p{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new X0(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new q0(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new W0(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new su(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ou extends lh{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new lh().fromJSON(s))}return this}}function yp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Y0(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ep(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return fo(r,o,e,a,c,l,0),o}function Y0(i,t,e,n,s){let r;if(s===zp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=uh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=uh(o/n|0,i[o],i[o+1],r);return r&&Rr(r,r.next)&&(mo(r),r=r.next),r}function Os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rr(e,e.next)||He(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Pp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?wp(i,n,s,r):Mp(i)){t.push(c.i,i.i,l.i),mo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=bp(Os(i),t),fo(i,t,e,n,s,r,2)):o===2&&Sp(i,t,e,n,s,r):fo(Os(i),t,e,n,s,r,1);break}}}function Mp(i){const t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&jr(s,a,r,c,o,l,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(He(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),v=Math.max(a,c,l),m=Math.max(u,h,f),p=Rl(d,g,t,e,n),M=Rl(v,m,t,e,n);let w=i.prevZ,_=i.nextZ;for(;w&&w.z>=p&&_&&_.z<=M;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&jr(a,u,c,h,l,f,w.x,w.y)&&He(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&jr(a,u,c,h,l,f,_.x,_.y)&&He(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&jr(a,u,c,h,l,f,w.x,w.y)&&He(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&jr(a,u,c,h,l,f,_.x,_.y)&&He(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Rr(n,s)&&K0(n,e,e.next,s)&&po(n,s)&&po(s,n)&&(t.push(n.i,e.i,s.i),mo(e),mo(e.next),e=i=s),e=e.next}while(e!==i);return Os(e)}function Sp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ip(o,a)){let c=J0(o,a);o=Os(o,o.next),c=Os(c,c.next),fo(o,t,e,n,s,r,0),fo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ep(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Y0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Dp(l))}s.sort(Tp);for(let r=0;r<s.length;r++)e=Ap(s[r],e);return e}function Tp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ap(i,t){const e=Cp(i,t);if(!e)return t;const n=J0(e,i);return Os(n,n.next),Os(e,e.next)}function Cp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Rr(i,e))return e;do{if(Rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Z0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);po(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Rp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Rp(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function Pp(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lp(s)}function Lp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Z0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Z0(i,t,e,n,s,r,o,a)}function Ip(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Up(i,t)&&(po(i,t)&&po(t,i)&&Np(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||Rr(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rr(i,t){return i.x===t.x&&i.y===t.y}function K0(i,t,e,n){const s=Qo(He(i,t,e)),r=Qo(He(i,t,n)),o=Qo(He(e,n,i)),a=Qo(He(e,n,t));return!!(s!==r&&o!==a||s===0&&jo(i,e,t)||r===0&&jo(i,n,t)||o===0&&jo(e,i,n)||a===0&&jo(e,t,n))}function jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qo(i){return i>0?1:i<0?-1:0}function Up(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&K0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function po(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function Np(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function J0(i,t){const e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uh(i,t,e,n){const s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Fp{static triangulate(t,e,n=2){return yp(t,e,n)}}class mr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];hh(t),fh(n,t);let o=t.length;e.forEach(hh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fh(n,e[c]);const a=Fp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function hh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ka extends ke{constructor(t=new ou([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:kp;let w,_=!1,A,R,P,F;p&&(w=p.getSpacedPoints(u),_=!0,f=!1,A=p.computeFrenetFrames(u,!1),R=new k,P=new k,F=new k),f||(m=0,d=0,g=0,v=0);const S=a.extractPoints(l);let b=S.shape;const O=S.holes;if(!mr.isClockWise(b)){b=b.reverse();for(let Mt=0,dt=O.length;Mt<dt;Mt++){const gt=O[Mt];mr.isClockWise(gt)&&(O[Mt]=gt.reverse())}}function tt(Mt){const gt=10000000000000001e-36;let pt=Mt[0];for(let Dt=1;Dt<=Mt.length;Dt++){const Et=Dt%Mt.length,It=Mt[Et],se=It.x-pt.x,ne=It.y-pt.y,L=se*se+ne*ne,y=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(pt.x),Math.abs(pt.y)),V=gt*y*y;if(L<=V){Mt.splice(Et,1),Dt--;continue}pt=It}}tt(b),O.forEach(tt);const ct=O.length,et=b;for(let Mt=0;Mt<ct;Mt++){const dt=O[Mt];b=b.concat(dt)}function j(Mt,dt,gt){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Mt.clone().addScaledVector(dt,gt)}const ot=b.length;function it(Mt,dt,gt){let pt,Dt,Et;const It=Mt.x-dt.x,se=Mt.y-dt.y,ne=gt.x-Mt.x,L=gt.y-Mt.y,y=It*It+se*se,V=It*L-se*ne;if(Math.abs(V)>Number.EPSILON){const st=Math.sqrt(y),vt=Math.sqrt(ne*ne+L*L),ft=dt.x-se/st,qt=dt.y+It/st,Z=gt.x-L/vt,at=gt.y+ne/vt,Y=((Z-ft)*L-(at-qt)*ne)/(It*L-se*ne);pt=ft+It*Y-Mt.x,Dt=qt+se*Y-Mt.y;const X=pt*pt+Dt*Dt;if(X<=2)return new zt(pt,Dt);Et=Math.sqrt(X/2)}else{let st=!1;It>Number.EPSILON?ne>Number.EPSILON&&(st=!0):It<-Number.EPSILON?ne<-Number.EPSILON&&(st=!0):Math.sign(se)===Math.sign(L)&&(st=!0),st?(pt=-se,Dt=It,Et=Math.sqrt(y)):(pt=It,Dt=se,Et=Math.sqrt(y/2))}return new zt(pt/Et,Dt/Et)}const Lt=[];for(let Mt=0,dt=et.length,gt=dt-1,pt=Mt+1;Mt<dt;Mt++,gt++,pt++)gt===dt&&(gt=0),pt===dt&&(pt=0),Lt[Mt]=it(et[Mt],et[gt],et[pt]);const U=[];let rt,yt=Lt.concat();for(let Mt=0,dt=ct;Mt<dt;Mt++){const gt=O[Mt];rt=[];for(let pt=0,Dt=gt.length,Et=Dt-1,It=pt+1;pt<Dt;pt++,Et++,It++)Et===Dt&&(Et=0),It===Dt&&(It=0),rt[pt]=it(gt[pt],gt[Et],gt[It]);U.push(rt),yt=yt.concat(rt)}let Wt;if(m===0)Wt=mr.triangulateShape(et,O);else{const Mt=[],dt=[];for(let gt=0;gt<m;gt++){const pt=gt/m,Dt=d*Math.cos(pt*Math.PI/2),Et=g*Math.sin(pt*Math.PI/2)+v;for(let It=0,se=et.length;It<se;It++){const ne=j(et[It],Lt[It],Et);Ft(ne.x,ne.y,-Dt),pt===0&&Mt.push(ne)}for(let It=0,se=ct;It<se;It++){const ne=O[It];rt=U[It];const L=[];for(let y=0,V=ne.length;y<V;y++){const st=j(ne[y],rt[y],Et);Ft(st.x,st.y,-Dt),pt===0&&L.push(st)}pt===0&&dt.push(L)}}Wt=mr.triangulateShape(Mt,dt)}const Jt=Wt.length,Xt=g+v;for(let Mt=0;Mt<ot;Mt++){const dt=f?j(b[Mt],yt[Mt],Xt):b[Mt];_?(P.copy(A.normals[0]).multiplyScalar(dt.x),R.copy(A.binormals[0]).multiplyScalar(dt.y),F.copy(w[0]).add(P).add(R),Ft(F.x,F.y,F.z)):Ft(dt.x,dt.y,0)}for(let Mt=1;Mt<=u;Mt++)for(let dt=0;dt<ot;dt++){const gt=f?j(b[dt],yt[dt],Xt):b[dt];_?(P.copy(A.normals[Mt]).multiplyScalar(gt.x),R.copy(A.binormals[Mt]).multiplyScalar(gt.y),F.copy(w[Mt]).add(P).add(R),Ft(F.x,F.y,F.z)):Ft(gt.x,gt.y,h/u*Mt)}for(let Mt=m-1;Mt>=0;Mt--){const dt=Mt/m,gt=d*Math.cos(dt*Math.PI/2),pt=g*Math.sin(dt*Math.PI/2)+v;for(let Dt=0,Et=et.length;Dt<Et;Dt++){const It=j(et[Dt],Lt[Dt],pt);Ft(It.x,It.y,h+gt)}for(let Dt=0,Et=O.length;Dt<Et;Dt++){const It=O[Dt];rt=U[Dt];for(let se=0,ne=It.length;se<ne;se++){const L=j(It[se],rt[se],pt);_?Ft(L.x,L.y+w[u-1].y,w[u-1].x+gt):Ft(L.x,L.y,h+gt)}}}J(),lt();function J(){const Mt=s.length/3;if(f){let dt=0,gt=ot*dt;for(let pt=0;pt<Jt;pt++){const Dt=Wt[pt];Ht(Dt[2]+gt,Dt[1]+gt,Dt[0]+gt)}dt=u+m*2,gt=ot*dt;for(let pt=0;pt<Jt;pt++){const Dt=Wt[pt];Ht(Dt[0]+gt,Dt[1]+gt,Dt[2]+gt)}}else{for(let dt=0;dt<Jt;dt++){const gt=Wt[dt];Ht(gt[2],gt[1],gt[0])}for(let dt=0;dt<Jt;dt++){const gt=Wt[dt];Ht(gt[0]+ot*u,gt[1]+ot*u,gt[2]+ot*u)}}n.addGroup(Mt,s.length/3-Mt,0)}function lt(){const Mt=s.length/3;let dt=0;At(et,dt),dt+=et.length;for(let gt=0,pt=O.length;gt<pt;gt++){const Dt=O[gt];At(Dt,dt),dt+=Dt.length}n.addGroup(Mt,s.length/3-Mt,1)}function At(Mt,dt){let gt=Mt.length;for(;--gt>=0;){const pt=gt;let Dt=gt-1;Dt<0&&(Dt=Mt.length-1);for(let Et=0,It=u+m*2;Et<It;Et++){const se=ot*Et,ne=ot*(Et+1),L=dt+pt+se,y=dt+Dt+se,V=dt+Dt+ne,st=dt+pt+ne;ae(L,y,V,st)}}}function Ft(Mt,dt,gt){c.push(Mt),c.push(dt),c.push(gt)}function Ht(Mt,dt,gt){xe(Mt),xe(dt),xe(gt);const pt=s.length/3,Dt=M.generateTopUV(n,s,pt-3,pt-2,pt-1);B(Dt[0]),B(Dt[1]),B(Dt[2])}function ae(Mt,dt,gt,pt){xe(Mt),xe(dt),xe(pt),xe(dt),xe(gt),xe(pt);const Dt=s.length/3,Et=M.generateSideWallUV(n,s,Dt-6,Dt-3,Dt-2,Dt-1);B(Et[0]),B(Et[1]),B(Et[3]),B(Et[1]),B(Et[2]),B(Et[3])}function xe(Mt){s.push(c[Mt*3+0]),s.push(c[Mt*3+1]),s.push(c[Mt*3+2])}function B(Mt){r.push(Mt.x),r.push(Mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Op(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new ka(n,t.options)}}const kp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new zt(r,o),new zt(a,c),new zt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new zt(o,1-c),new zt(l,1-h),new zt(f,1-g),new zt(v,1-p)]:[new zt(a,1-c),new zt(u,1-h),new zt(d,1-g),new zt(m,1-p)]}};function Op(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ei extends iu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ei(t.radius,t.detail)}}class bn extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*f-o;for(let w=0;w<l;w++){const _=w*h-r;g.push(_,-M,0),v.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const w=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),R=M+1+l*p;d.push(w,_,R),d.push(_,A,R)}this.setIndex(d),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class au extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new k,g=new zt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,w=M,_=M+n+1,A=M+n+2,R=M+1;a.push(w,_,R),a.push(_,A,R)}}this.setIndex(a),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $t extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new k,f=new k,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],w=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const R=A/e;h.x=-t*Math.cos(s+R*r)*Math.sin(o+w*a),h.y=t*Math.cos(o+w*a),h.z=t*Math.sin(s+R*r)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(R+_,1-w),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const w=u[p][M+1],_=u[p][M],A=u[p+1][M],R=u[p+1][M+1];(p!==0||o>0)&&d.push(w,_,R),(p!==n-1||c<Math.PI)&&d.push(_,A,R)}this.setIndex(d),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dn extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new k,h=new k,f=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Un extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ea extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bp extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gp extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Oa extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hp extends Oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tc=new _e,dh=new k,ph=new k;class j0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eu,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const mh=new _e,Jr=new k,Ac=new k;class Vp extends j0{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jr),Ac.copy(n.position),Ac.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ac),n.updateMatrixWorld(),s.makeTranslation(-Jr.x,-Jr.y,-Jr.z),mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh,n.coordinateSystem,n.reversedDepth)}}class Ta extends Oa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Q0 extends z0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wp extends j0{constructor(){super(new Q0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xp extends Oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Wp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qp extends Oa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class $p extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function gh(i,t,e,n){const s=Yp(n);switch(e){case E0:return i*t;case $l:return i*t/s.components*s.byteLength;case Yl:return i*t/s.components*s.byteLength;case A0:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case T0:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case la:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case jc:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xl:case vl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(i){switch(i){case Ei:case M0:return{byteLength:1,components:1};case ao:case w0:case xo:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Fs:case Wl:case yi:return{byteLength:4,components:1};case b0:case S0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);function tf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zp(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Ym=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,d1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,_1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,M1=`#define TOON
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
}`,w1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Kp,alphahash_pars_fragment:Jp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:cm,iridescence_fragment:lm,bumpmap_pars_fragment:um,clipping_planes_fragment:hm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:vm,common:_m,cube_uv_reflection_fragment:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:wm,displacementmap_vertex:bm,emissivemap_fragment:Sm,emissivemap_pars_fragment:Em,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Cm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Pm,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Hm,envmap_vertex:Dm,fog_vertex:Im,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:zm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:km,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:Gm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:$m,lights_physical_pars_fragment:Ym,lights_fragment_begin:Zm,lights_fragment_maps:Km,lights_fragment_end:Jm,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:cg,morphcolor_vertex:lg,morphnormal_vertex:ug,morphtarget_pars_vertex:hg,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:wg,opaque_fragment:bg,packing:Sg,premultiplied_alpha_fragment:Eg,project_vertex:Tg,dithering_fragment:Ag,dithering_pars_fragment:Cg,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Ug,skinbase_vertex:Ng,skinning_pars_vertex:zg,skinning_vertex:Fg,skinnormal_vertex:kg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:$g,worldpos_vertex:Yg,background_vert:Zg,background_frag:Kg,backgroundCube_vert:Jg,backgroundCube_frag:jg,cube_vert:Qg,cube_frag:t1,depth_vert:e1,depth_frag:n1,distanceRGBA_vert:i1,distanceRGBA_frag:s1,equirect_vert:r1,equirect_frag:o1,linedashed_vert:a1,linedashed_frag:c1,meshbasic_vert:l1,meshbasic_frag:u1,meshlambert_vert:h1,meshlambert_frag:f1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:x1,meshphong_frag:v1,meshphysical_vert:_1,meshphysical_frag:y1,meshtoon_vert:M1,meshtoon_frag:w1,points_vert:b1,points_frag:S1,shadow_vert:E1,shadow_frag:T1,sprite_vert:A1,sprite_frag:C1},Vt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},mi={basic:{uniforms:Ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Ln([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Ln([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Ln([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Ln([Vt.points,Vt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Ln([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Ln([Vt.common,Vt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Ln([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Ln([Vt.sprite,Vt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Ln([Vt.common,Vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Ln([Vt.lights,Vt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};mi.physical={uniforms:Ln([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const ta={r:0,b:0,g:0},Ms=new Cn,R1=new _e;function P1(i,t,e,n,s,r,o){const a=new Nt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?e:t).get(_)),_}function v(w){let _=!1;const A=g(w);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===Fa)?(u===void 0&&(u=new mt(new tn(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Ar(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ms.copy(_.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(Ms)),u.material.toneMapped=we.getTransfer(A.colorSpace)!==Re,(h!==A||f!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new mt(new bn(2,2),new Ti({name:"BackgroundMaterial",uniforms:Ar(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=we.getTransfer(A.colorSpace)!==Re,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,_){w.getRGB(ta,N0(i)),n.buffers.color.setClear(ta.r,ta.g,ta.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:v,addToRenderList:m,dispose:M}}function L1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,O,q,tt,ct){let et=!1;const j=h(tt,q,O);r!==j&&(r=j,l(r.object)),et=d(b,tt,q,ct),et&&g(b,tt,q,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,_(b,O,q,tt),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,O,q){const tt=q.wireframe===!0;let ct=n[b.id];ct===void 0&&(ct={},n[b.id]=ct);let et=ct[O.id];et===void 0&&(et={},ct[O.id]=et);let j=et[tt];return j===void 0&&(j=f(c()),et[tt]=j),j}function f(b){const O=[],q=[],tt=[];for(let ct=0;ct<e;ct++)O[ct]=0,q[ct]=0,tt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:tt,object:b,attributes:{},index:null}}function d(b,O,q,tt){const ct=r.attributes,et=O.attributes;let j=0;const ot=q.getAttributes();for(const it in ot)if(ot[it].location>=0){const U=ct[it];let rt=et[it];if(rt===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),U===void 0||U.attribute!==rt||rt&&U.data!==rt.data)return!0;j++}return r.attributesNum!==j||r.index!==tt}function g(b,O,q,tt){const ct={},et=O.attributes;let j=0;const ot=q.getAttributes();for(const it in ot)if(ot[it].location>=0){let U=et[it];U===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(U=b.instanceColor));const rt={};rt.attribute=U,U&&U.data&&(rt.data=U.data),ct[it]=rt,j++}r.attributes=ct,r.attributesNum=j,r.index=tt}function v(){const b=r.newAttributes;for(let O=0,q=b.length;O<q;O++)b[O]=0}function m(b){p(b,0)}function p(b,O){const q=r.newAttributes,tt=r.enabledAttributes,ct=r.attributeDivisors;q[b]=1,tt[b]===0&&(i.enableVertexAttribArray(b),tt[b]=1),ct[b]!==O&&(i.vertexAttribDivisor(b,O),ct[b]=O)}function M(){const b=r.newAttributes,O=r.enabledAttributes;for(let q=0,tt=O.length;q<tt;q++)O[q]!==b[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function w(b,O,q,tt,ct,et,j){j===!0?i.vertexAttribIPointer(b,O,q,ct,et):i.vertexAttribPointer(b,O,q,tt,ct,et)}function _(b,O,q,tt){v();const ct=tt.attributes,et=q.getAttributes(),j=O.defaultAttributeValues;for(const ot in et){const it=et[ot];if(it.location>=0){let Lt=ct[ot];if(Lt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Lt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Lt=b.instanceColor)),Lt!==void 0){const U=Lt.normalized,rt=Lt.itemSize,yt=t.get(Lt);if(yt===void 0)continue;const Wt=yt.buffer,Jt=yt.type,Xt=yt.bytesPerElement,J=Jt===i.INT||Jt===i.UNSIGNED_INT||Lt.gpuType===Wl;if(Lt.isInterleavedBufferAttribute){const lt=Lt.data,At=lt.stride,Ft=Lt.offset;if(lt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<it.locationSize;Ht++)p(it.location+Ht,lt.meshPerAttribute);b.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ht=0;Ht<it.locationSize;Ht++)m(it.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Ht=0;Ht<it.locationSize;Ht++)w(it.location+Ht,rt/it.locationSize,Jt,U,At*Xt,(Ft+rt/it.locationSize*Ht)*Xt,J)}else{if(Lt.isInstancedBufferAttribute){for(let lt=0;lt<it.locationSize;lt++)p(it.location+lt,Lt.meshPerAttribute);b.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let lt=0;lt<it.locationSize;lt++)m(it.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let lt=0;lt<it.locationSize;lt++)w(it.location+lt,rt/it.locationSize,Jt,U,rt*Xt,rt/it.locationSize*lt*Xt,J)}}else if(j!==void 0){const U=j[ot];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(it.location,U);break;case 3:i.vertexAttrib3fv(it.location,U);break;case 4:i.vertexAttrib4fv(it.location,U);break;default:i.vertexAttrib1fv(it.location,U)}}}}M()}function A(){F();for(const b in n){const O=n[b];for(const q in O){const tt=O[q];for(const ct in tt)u(tt[ct].object),delete tt[ct];delete O[q]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;const O=n[b.id];for(const q in O){const tt=O[q];for(const ct in tt)u(tt[ct].object),delete tt[ct];delete O[q]}delete n[b.id]}function P(b){for(const O in n){const q=n[O];if(q[b.id]===void 0)continue;const tt=q[b.id];for(const ct in tt)u(tt[ct].object),delete tt[ct];delete q[b.id]}}function F(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function D1(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function I1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==li&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const F=P===xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ei&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==yi&&!F)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function U1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ts,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:n,w=M*4;let _=p.clippingState||null;c.value=_,_=u(g,f,w,d);for(let A=0;A!==w;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=d;w!==v;++w,_+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function N1(i){let t=new WeakMap;function e(o,a){return a===xa?o.mapping=br:a===Yc&&(o.mapping=Sr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===xa||a===Yc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Jd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const gr=4,xh=[.125,.215,.35,.446,.526,.582],Rs=20,Cc=new Q0,vh=new Nt;let Rc=null,Pc=0,Lc=0,Dc=!1;const As=(1+Math.sqrt(5))/2,fr=1/As,_h=[new k(-As,fr,0),new k(As,fr,0),new k(-fr,0,As),new k(fr,0,As),new k(0,As,-fr),new k(0,As,fr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],z1=new k;class Ll{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=z1}=r;Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Pc,Lc),this._renderer.xr.enabled=Dc,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:xo,format:li,colorSpace:Tr,depthBuffer:!1},s=yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F1(r)),this._blurMaterial=k1(r,t,e)}return s}_compileMaterial(t){const e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,n,s,r){const c=new Vn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(vh),h.toneMapping=ls,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new fn({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),m=new mt(new tn,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(vh),p=!0);for(let w=0;w<6;w++){const _=w%3;_===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):_===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));const A=this._cubeSize;ea(s,_*A,w>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===br||t.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ea(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Cc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_h[(s-r-1)%_h.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new mt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Rs;m>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);const p=[];let M=0;for(let P=0;P<Rs;++P){const F=P/v,S=Math.exp(-F*F/2);p.push(S),P===0?M+=S:P<m&&(M+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;const _=this._sizeLods[s],A=3*_*(s>w-gr?s-w+gr:0),R=4*(this._cubeSize-_);ea(e,A,R,3*_,2*_),c.setRenderTarget(e),c.render(h,Cc)}}function F1(i){const t=[],e=[],n=[];let s=i;const r=i-gr+1+xh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gr?c=xh[o-i+gr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),w=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let R=0;R<d;R++){const P=R%3*2/3-1,F=R>2?0:-1,S=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];M.set(S,v*g*R),w.set(f,m*g*R);const b=[R,R,R,R,R,R];_.set(b,p*g*R)}const A=new ke;A.setAttribute("position",new Be(M,v)),A.setAttribute("uv",new Be(w,m)),A.setAttribute("faceIndex",new Be(_,p)),t.push(A),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yh(i,t,e){const n=new ks(i,t,e);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function k1(i,t,e){const n=new Float32Array(Rs),s=new k(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Mh(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function wh(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function O1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===xa||c===Yc,u=c===br||c===Sr;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ll(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Ll(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function B1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G1(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let w=0,_=M.length;w<_;w+=3){const A=M[w+0],R=M[w+1],P=M[w+2];f.push(A,R,R,P,P,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let w=0,_=M.length/3-1;w<_;w+=3){const A=w+0,R=w+1,P=w+2;f.push(A,R,R,P,P,A)}}else return;const m=new(R0(f)?U0:I0)(f,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function H1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function V1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W1(i,t,e){const n=new WeakMap,s=new Le;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let b=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const P=new Float32Array(A*R*4*h),F=new P0(P,A,R,h);F.type=yi,F.needsUpdate=!0;const S=_*4;for(let O=0;O<h;O++){const q=p[O],tt=M[O],ct=w[O],et=A*R*4*O;for(let j=0;j<q.count;j++){const ot=j*S;g===!0&&(s.fromBufferAttribute(q,j),P[et+ot+0]=s.x,P[et+ot+1]=s.y,P[et+ot+2]=s.z,P[et+ot+3]=0),v===!0&&(s.fromBufferAttribute(tt,j),P[et+ot+4]=s.x,P[et+ot+5]=s.y,P[et+ot+6]=s.z,P[et+ot+7]=0),m===!0&&(s.fromBufferAttribute(ct,j),P[et+ot+8]=s.x,P[et+ot+9]=s.y,P[et+ot+10]=s.z,P[et+ot+11]=ct.itemSize===4?s.w:1)}}f={count:h,texture:F,size:new zt(A,R)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function X1(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const ef=new En,bh=new G0(1,1),nf=new P0,sf=new Ud,rf=new F0,Sh=[],Eh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Ch=new Float32Array(4);function Ur(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function q1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function Y1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function K1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),sn(e,n)}}function J1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),sn(e,n)}}function j1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),sn(e,n)}}function Q1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function nx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function ix(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function ax(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=C0,r=bh):r=ef,e.setTexture2D(t||r,s)}function cx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sf,s)}function lx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rf,s)}function ux(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nf,s)}function hx(i){switch(i){case 5126:return q1;case 35664:return $1;case 35665:return Y1;case 35666:return Z1;case 35674:return K1;case 35675:return J1;case 35676:return j1;case 5124:case 35670:return Q1;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(i,t){i.uniform1fv(this.addr,t)}function dx(i,t){const e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function px(i,t){const e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function mx(i,t){const e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function gx(i,t){const e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xx(i,t){const e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vx(i,t){const e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _x(i,t){i.uniform1iv(this.addr,t)}function yx(i,t){i.uniform2iv(this.addr,t)}function Mx(i,t){i.uniform3iv(this.addr,t)}function wx(i,t){i.uniform4iv(this.addr,t)}function bx(i,t){i.uniform1uiv(this.addr,t)}function Sx(i,t){i.uniform2uiv(this.addr,t)}function Ex(i,t){i.uniform3uiv(this.addr,t)}function Tx(i,t){i.uniform4uiv(this.addr,t)}function Ax(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ef,r[o])}function Cx(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sf,r[o])}function Rx(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rf,r[o])}function Px(i,t,e){const n=this.cache,s=t.length,r=Ba(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nf,r[o])}function Lx(i){switch(i){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return wx;case 5125:return bx;case 36294:return Sx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Px}}class Dx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}}class Ix{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}}class Ux{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Rh(i,t){i.seq.push(t),i.map[t.id]=t}function Nx(i,t,e){const n=i.name,s=n.length;for(Ic.lastIndex=0;;){const r=Ic.exec(n),o=Ic.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Rh(e,l===void 0?new Dx(a,i,t):new Ix(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Ux(a),Rh(e,h)),e=h}}}class da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Nx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ph(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zx=37297;let Fx=0;function kx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Lh=new pe;function Ox(i){we._getMatrix(Lh,we.workingColorSpace,i);const t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kx(i.getShaderSource(t),a)}else return r}function Bx(i,t){const e=Ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gx(i,t){let e;switch(t){case ld:e="Linear";break;case ud:e="Reinhard";break;case hd:e="Cineon";break;case _0:e="ACESFilmic";break;case dd:e="AgX";break;case pd:e="Neutral";break;case fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const na=new k;function Hx(){we.getLuminanceCoefficients(na);const i=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Wx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qr(i){return i!==""}function Ih(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(qx,Yx)}const $x=new Map;function Yx(i,t){let e=me[t];if(e===void 0){const n=$x.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dl(e)}const Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(Zx,Kx)}function Kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===x0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===v0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function jx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Sr:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Sr&&(t="ENVMAP_MODE_REFRACTION"),t}function tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:t="ENVMAP_BLENDING_MULTIPLY";break;case ad:t="ENVMAP_BLENDING_MIX";break;case cd:t="ENVMAP_BLENDING_ADD";break}return t}function ev(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Jx(e),l=jx(e),u=Qx(e),h=tv(e),f=ev(e),d=Vx(e),g=Wx(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(m=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?me.tonemapping_pars_fragment:"",e.toneMapping!==ls?Gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Dl(o),o=Ih(o,e),o=Uh(o,e),a=Dl(a),a=Ih(a,e),a=Uh(a,e),o=Nh(o),a=Nh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=M+m+o,_=M+p+a,A=Ph(s,s.VERTEX_SHADER,w),R=Ph(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(O){if(i.debug.checkShaderErrors){const q=s.getProgramInfoLog(v)||"",tt=s.getShaderInfoLog(A)||"",ct=s.getShaderInfoLog(R)||"",et=q.trim(),j=tt.trim(),ot=ct.trim();let it=!0,Lt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,R);else{const U=Dh(s,A,"vertex"),rt=Dh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+et+`
`+U+`
`+rt)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(j===""||ot==="")&&(Lt=!1);Lt&&(O.diagnostics={runnable:it,programLog:et,vertexShader:{log:j,prefix:m},fragmentShader:{log:ot,prefix:p}})}s.deleteShader(A),s.deleteShader(R),F=new da(s,v),S=Xx(s,v)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,zx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}let iv=0;class sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rv(t),e.set(t,n)),n}}class rv{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}}function ov(i,t,e,n,s,r,o){const a=new L0,c=new sv,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,O,q,tt){const ct=q.fog,et=tt.geometry,j=S.isMeshStandardMaterial?q.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||j),it=ot&&ot.mapping===Fa?ot.image.height:null,Lt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const U=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,rt=U!==void 0?U.length:0;let yt=0;et.morphAttributes.position!==void 0&&(yt=1),et.morphAttributes.normal!==void 0&&(yt=2),et.morphAttributes.color!==void 0&&(yt=3);let Wt,Jt,Xt,J;if(Lt){const Me=mi[Lt];Wt=Me.vertexShader,Jt=Me.fragmentShader}else Wt=S.vertexShader,Jt=S.fragmentShader,c.update(S),Xt=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);const lt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Ft=tt.isInstancedMesh===!0,Ht=tt.isBatchedMesh===!0,ae=!!S.map,xe=!!S.matcap,B=!!ot,Mt=!!S.aoMap,dt=!!S.lightMap,gt=!!S.bumpMap,pt=!!S.normalMap,Dt=!!S.displacementMap,Et=!!S.emissiveMap,It=!!S.metalnessMap,se=!!S.roughnessMap,ne=S.anisotropy>0,L=S.clearcoat>0,y=S.dispersion>0,V=S.iridescence>0,st=S.sheen>0,vt=S.transmission>0,ft=ne&&!!S.anisotropyMap,qt=L&&!!S.clearcoatMap,Z=L&&!!S.clearcoatNormalMap,at=L&&!!S.clearcoatRoughnessMap,Y=V&&!!S.iridescenceMap,X=V&&!!S.iridescenceThicknessMap,$=st&&!!S.sheenColorMap,ut=st&&!!S.sheenRoughnessMap,wt=!!S.specularMap,_t=!!S.specularColorMap,Gt=!!S.specularIntensityMap,G=vt&&!!S.transmissionMap,St=vt&&!!S.thicknessMap,Tt=!!S.gradientMap,Yt=!!S.alphaMap,Rt=S.alphaTest>0,bt=!!S.alphaHash,jt=!!S.extensions;let le=ls;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(le=i.toneMapping);const Ae={shaderID:Lt,shaderType:S.type,shaderName:S.name,vertexShader:Wt,fragmentShader:Jt,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ht,batchingColor:Ht&&tt._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&tt.instanceColor!==null,instancingMorph:Ft&&tt.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Tr,alphaToCoverage:!!S.alphaToCoverage,map:ae,matcap:xe,envMap:B,envMapMode:B&&ot.mapping,envMapCubeUVHeight:it,aoMap:Mt,lightMap:dt,bumpMap:gt,normalMap:pt,displacementMap:f&&Dt,emissiveMap:Et,normalMapObjectSpace:pt&&S.normalMapType===vd,normalMapTangentSpace:pt&&S.normalMapType===Jl,metalnessMap:It,roughnessMap:se,anisotropy:ne,anisotropyMap:ft,clearcoat:L,clearcoatMap:qt,clearcoatNormalMap:Z,clearcoatRoughnessMap:at,dispersion:y,iridescence:V,iridescenceMap:Y,iridescenceThicknessMap:X,sheen:st,sheenColorMap:$,sheenRoughnessMap:ut,specularMap:wt,specularColorMap:_t,specularIntensityMap:Gt,transmission:vt,transmissionMap:G,thicknessMap:St,gradientMap:Tt,opaque:S.transparent===!1&&S.blending===_r&&S.alphaToCoverage===!1,alphaMap:Yt,alphaTest:Rt,alphaHash:bt,combine:S.combine,mapUv:ae&&v(S.map.channel),aoMapUv:Mt&&v(S.aoMap.channel),lightMapUv:dt&&v(S.lightMap.channel),bumpMapUv:gt&&v(S.bumpMap.channel),normalMapUv:pt&&v(S.normalMap.channel),displacementMapUv:Dt&&v(S.displacementMap.channel),emissiveMapUv:Et&&v(S.emissiveMap.channel),metalnessMapUv:It&&v(S.metalnessMap.channel),roughnessMapUv:se&&v(S.roughnessMap.channel),anisotropyMapUv:ft&&v(S.anisotropyMap.channel),clearcoatMapUv:qt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Z&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:X&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:$&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(S.sheenRoughnessMap.channel),specularMapUv:wt&&v(S.specularMap.channel),specularColorMapUv:_t&&v(S.specularColorMap.channel),specularIntensityMapUv:Gt&&v(S.specularIntensityMap.channel),transmissionMapUv:G&&v(S.transmissionMap.channel),thicknessMapUv:St&&v(S.thicknessMap.channel),alphaMapUv:Yt&&v(S.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(pt||ne),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!et.attributes.uv&&(ae||Yt),fog:!!ct,useFog:S.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:tt.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&we.getTransfer(S.map.colorSpace)===Re,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&we.getTransfer(S.emissiveMap.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ze,flipSided:S.side===Nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&S.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const O in S.defines)b.push(O),b.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(M(b,S),w(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function w(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=g[S.type];let O;if(b){const q=mi[b];O=$d.clone(q.uniforms)}else O=S.uniforms;return O}function A(S,b){let O;for(let q=0,tt=u.length;q<tt;q++){const ct=u[q];if(ct.cacheKey===b){O=ct,++O.usedTimes;break}}return O===void 0&&(O=new nv(i,b,S,r),u.push(O)),O}function R(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function P(S){c.remove(S)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:F}}function av(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||cv),n.length>1&&n.sort(f||Fh),s.length>1&&s.sort(f||Fh)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function lv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new kh,i.set(n,[o])):s>=r.length?(o=new kh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Nt};break;case"SpotLight":e={position:new k,direction:new k,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function hv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fv=0;function dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){const t=new uv,e=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new _e,o=new _e;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,w=0,_=0,A=0,R=0,P=0;l.sort(dv);for(let S=0,b=l.length;S<b;S++){const O=l[S],q=O.color,tt=O.intensity,ct=O.distance,et=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=q.r*tt,h+=q.g*tt,f+=q.b*tt;else if(O.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(O.sh.coefficients[j],tt);P++}else if(O.isDirectionalLight){const j=t.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const ot=O.shadow,it=e.get(O);it.shadowIntensity=ot.intensity,it.shadowBias=ot.bias,it.shadowNormalBias=ot.normalBias,it.shadowRadius=ot.radius,it.shadowMapSize=ot.mapSize,n.directionalShadow[d]=it,n.directionalShadowMap[d]=et,n.directionalShadowMatrix[d]=O.shadow.matrix,M++}n.directional[d]=j,d++}else if(O.isSpotLight){const j=t.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy(q).multiplyScalar(tt),j.distance=ct,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,n.spot[v]=j;const ot=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,ot.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[v]=ot.matrix,O.castShadow){const it=e.get(O);it.shadowIntensity=ot.intensity,it.shadowBias=ot.bias,it.shadowNormalBias=ot.normalBias,it.shadowRadius=ot.radius,it.shadowMapSize=ot.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=et,_++}v++}else if(O.isRectAreaLight){const j=t.get(O);j.color.copy(q).multiplyScalar(tt),j.halfWidth.set(O.width*.5,0,0),j.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=j,m++}else if(O.isPointLight){const j=t.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),j.distance=O.distance,j.decay=O.decay,O.castShadow){const ot=O.shadow,it=e.get(O);it.shadowIntensity=ot.intensity,it.shadowBias=ot.bias,it.shadowNormalBias=ot.normalBias,it.shadowRadius=ot.radius,it.shadowMapSize=ot.mapSize,it.shadowCameraNear=ot.camera.near,it.shadowCameraFar=ot.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=O.shadow.matrix,w++}n.point[g]=j,g++}else if(O.isHemisphereLight){const j=t.get(O);j.skyColor.copy(O.color).multiplyScalar(tt),j.groundColor.copy(O.groundColor).multiplyScalar(tt),n.hemi[p]=j,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const F=n.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==M||F.numPointShadows!==w||F.numSpotShadows!==_||F.numSpotMaps!==A||F.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,F.directionalLength=d,F.pointLength=g,F.spotLength=v,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=M,F.numPointShadows=w,F.numSpotShadows=_,F.numSpotMaps=A,F.numLightProbes=P,n.version=fv++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const w=l[p];if(w.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(w.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(w.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Oh(i){const t=new pv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function mv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Oh(i),t.set(s,[a])):r>=o.length?(a=new Oh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`;function vv(i,t,e){let n=new eu;const s=new zt,r=new zt,o=new Le,a=new Bp({depthPacking:xd}),c=new Gp,l={},u=e.maxTextureSize,h={[Gi]:Nn,[Nn]:Gi,[ze]:ze},f=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=x0;let p=this.type;this.render=function(R,P,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(cs),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const tt=p!==zi&&this.type===zi,ct=p===zi&&this.type!==zi;for(let et=0,j=R.length;et<j;et++){const ot=R[et],it=ot.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);const Lt=it.getFrameExtents();if(s.multiply(Lt),r.copy(it.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Lt.x),s.x=r.x*Lt.x,it.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Lt.y),s.y=r.y*Lt.y,it.mapSize.y=r.y)),it.map===null||tt===!0||ct===!0){const rt=this.type!==zi?{minFilter:Wn,magFilter:Wn}:{};it.map!==null&&it.map.dispose(),it.map=new ks(s.x,s.y,rt),it.map.texture.name=ot.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();const U=it.getViewportCount();for(let rt=0;rt<U;rt++){const yt=it.getViewport(rt);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),q.viewport(o),it.updateMatrices(ot,rt),n=it.getFrustum(),_(P,F,it.camera,ot,this.type)}it.isPointLightShadow!==!0&&this.type===zi&&M(it,F),it.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,O)};function M(R,P){const F=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ks(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,F,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,F,d,v,null)}function w(R,P,F,S){let b=null;const O=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)b=O;else if(b=F.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const q=b.uuid,tt=P.uuid;let ct=l[q];ct===void 0&&(ct={},l[q]=ct);let et=ct[tt];et===void 0&&(et=b.clone(),ct[tt]=et,P.addEventListener("dispose",A)),b=et}if(b.visible=P.visible,b.wireframe=P.wireframe,S===zi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:h[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const q=i.properties.get(b);q.light=F}return b}function _(R,P,F,S,b){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===zi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);const tt=t.update(R),ct=R.material;if(Array.isArray(ct)){const et=tt.groups;for(let j=0,ot=et.length;j<ot;j++){const it=et[j],Lt=ct[it.materialIndex];if(Lt&&Lt.visible){const U=w(R,Lt,S,b);R.onBeforeShadow(i,R,P,F,tt,U,it),i.renderBufferDirect(F,null,tt,U,R,it),R.onAfterShadow(i,R,P,F,tt,U,it)}}}else if(ct.visible){const et=w(R,ct,S,b);R.onBeforeShadow(i,R,P,F,tt,et,null),i.renderBufferDirect(F,null,tt,et,R,null),R.onAfterShadow(i,R,P,F,tt,et,null)}}const q=R.children;for(let tt=0,ct=q.length;tt<ct;tt++)_(q[tt],P,F,S,b)}function A(R){R.target.removeEventListener("dispose",A);for(const F in l){const S=l[F],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const _v={[Gc]:Hc,[Vc]:qc,[Wc]:$c,[wr]:Xc,[Hc]:Gc,[qc]:Vc,[$c]:Wc,[Xc]:wr};function yv(i,t){function e(){let G=!1;const St=new Le;let Tt=null;const Yt=new Le(0,0,0,0);return{setMask:function(Rt){Tt!==Rt&&!G&&(i.colorMask(Rt,Rt,Rt,Rt),Tt=Rt)},setLocked:function(Rt){G=Rt},setClear:function(Rt,bt,jt,le,Ae){Ae===!0&&(Rt*=le,bt*=le,jt*=le),St.set(Rt,bt,jt,le),Yt.equals(St)===!1&&(i.clearColor(Rt,bt,jt,le),Yt.copy(St))},reset:function(){G=!1,Tt=null,Yt.set(-1,0,0,0)}}}function n(){let G=!1,St=!1,Tt=null,Yt=null,Rt=null;return{setReversed:function(bt){if(St!==bt){const jt=t.get("EXT_clip_control");bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),St=bt;const le=Rt;Rt=null,this.setClear(le)}},getReversed:function(){return St},setTest:function(bt){bt?lt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(bt){Tt!==bt&&!G&&(i.depthMask(bt),Tt=bt)},setFunc:function(bt){if(St&&(bt=_v[bt]),Yt!==bt){switch(bt){case Gc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case qc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Yt=bt}},setLocked:function(bt){G=bt},setClear:function(bt){Rt!==bt&&(St&&(bt=1-bt),i.clearDepth(bt),Rt=bt)},reset:function(){G=!1,Tt=null,Yt=null,Rt=null,St=!1}}}function s(){let G=!1,St=null,Tt=null,Yt=null,Rt=null,bt=null,jt=null,le=null,Ae=null;return{setTest:function(Me){G||(Me?lt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Me){St!==Me&&!G&&(i.stencilMask(Me),St=Me)},setFunc:function(Me,si,Yn){(Tt!==Me||Yt!==si||Rt!==Yn)&&(i.stencilFunc(Me,si,Yn),Tt=Me,Yt=si,Rt=Yn)},setOp:function(Me,si,Yn){(bt!==Me||jt!==si||le!==Yn)&&(i.stencilOp(Me,si,Yn),bt=Me,jt=si,le=Yn)},setLocked:function(Me){G=Me},setClear:function(Me){Ae!==Me&&(i.clearStencil(Me),Ae=Me)},reset:function(){G=!1,St=null,Tt=null,Yt=null,Rt=null,bt=null,jt=null,le=null,Ae=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,w=null,_=null,A=null,R=null,P=new Nt(0,0,0),F=0,S=!1,b=null,O=null,q=null,tt=null,ct=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ot=0;const it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(it)[1]),j=ot>=1):it.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),j=ot>=2);let Lt=null,U={};const rt=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Wt=new Le().fromArray(rt),Jt=new Le().fromArray(yt);function Xt(G,St,Tt,Yt){const Rt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(G,bt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<Tt;jt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(St+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return bt}const J={};J[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(wr),gt(!1),pt(Pu),lt(i.CULL_FACE),Mt(cs);function lt(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function At(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Ft(G,St){return h[G]!==St?(i.bindFramebuffer(G,St),h[G]=St,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=St),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Ht(G,St){let Tt=d,Yt=!1;if(G){Tt=f.get(St),Tt===void 0&&(Tt=[],f.set(St,Tt));const Rt=G.textures;if(Tt.length!==Rt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,jt=Rt.length;bt<jt;bt++)Tt[bt]=i.COLOR_ATTACHMENT0+bt;Tt.length=Rt.length,Yt=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Yt=!0);Yt&&i.drawBuffers(Tt)}function ae(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const xe={[Cs]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};xe[qf]=i.MIN,xe[$f]=i.MAX;const B={[Yf]:i.ZERO,[Zf]:i.ONE,[Kf]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Qf]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(G,St,Tt,Yt,Rt,bt,jt,le,Ae,Me){if(G===cs){v===!0&&(At(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),G!==Vf){if(G!==m||Me!==S){if((p!==Cs||_!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,_=Cs),Me)switch(G){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,w=null,A=null,R=null,P.set(0,0,0),F=0,m=G,S=Me}return}Rt=Rt||St,bt=bt||Tt,jt=jt||Yt,(St!==p||Rt!==_)&&(i.blendEquationSeparate(xe[St],xe[Rt]),p=St,_=Rt),(Tt!==M||Yt!==w||bt!==A||jt!==R)&&(i.blendFuncSeparate(B[Tt],B[Yt],B[bt],B[jt]),M=Tt,w=Yt,A=bt,R=jt),(le.equals(P)===!1||Ae!==F)&&(i.blendColor(le.r,le.g,le.b,Ae),P.copy(le),F=Ae),m=G,S=!1}function dt(G,St){G.side===ze?At(i.CULL_FACE):lt(i.CULL_FACE);let Tt=G.side===Nn;St&&(Tt=!Tt),gt(Tt),G.blending===_r&&G.transparent===!1?Mt(cs):Mt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const Yt=G.stencilWrite;a.setTest(Yt),Yt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Et(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function pt(G){G!==Gf?(lt(i.CULL_FACE),G!==O&&(G===Pu?i.cullFace(i.BACK):G===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),O=G}function Dt(G){G!==q&&(j&&i.lineWidth(G),q=G)}function Et(G,St,Tt){G?(lt(i.POLYGON_OFFSET_FILL),(tt!==St||ct!==Tt)&&(i.polygonOffset(St,Tt),tt=St,ct=Tt)):At(i.POLYGON_OFFSET_FILL)}function It(G){G?lt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function se(G){G===void 0&&(G=i.TEXTURE0+et-1),Lt!==G&&(i.activeTexture(G),Lt=G)}function ne(G,St,Tt){Tt===void 0&&(Lt===null?Tt=i.TEXTURE0+et-1:Tt=Lt);let Yt=U[Tt];Yt===void 0&&(Yt={type:void 0,texture:void 0},U[Tt]=Yt),(Yt.type!==G||Yt.texture!==St)&&(Lt!==Tt&&(i.activeTexture(Tt),Lt=Tt),i.bindTexture(G,St||J[G]),Yt.type=G,Yt.texture=St)}function L(){const G=U[Lt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(G){Wt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Wt.copy(G))}function ut(G){Jt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Jt.copy(G))}function wt(G,St){let Tt=l.get(St);Tt===void 0&&(Tt=new WeakMap,l.set(St,Tt));let Yt=Tt.get(G);Yt===void 0&&(Yt=i.getUniformBlockIndex(St,G.name),Tt.set(G,Yt))}function _t(G,St){const Yt=l.get(St).get(G);c.get(St)!==Yt&&(i.uniformBlockBinding(St,Yt,G.__bindingPointIndex),c.set(St,Yt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Lt=null,U={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,w=null,_=null,A=null,R=null,P=new Nt(0,0,0),F=0,S=!1,b=null,O=null,q=null,tt=null,ct=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:At,bindFramebuffer:Ft,drawBuffers:Ht,useProgram:ae,setBlending:Mt,setMaterial:dt,setFlipSided:gt,setCullFace:pt,setLineWidth:Dt,setPolygonOffset:Et,setScissorTest:It,activeTexture:se,bindTexture:ne,unbindTexture:L,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:Y,texImage3D:X,updateUBOMapping:wt,uniformBlockBinding:_t,texStorage2D:Z,texStorage3D:at,texSubImage2D:st,texSubImage3D:vt,compressedTexSubImage2D:ft,compressedTexSubImage3D:qt,scissor:$,viewport:ut,reset:Gt}}function Mv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,y){return d?new OffscreenCanvas(L,y):ya("canvas")}function v(L,y,V){let st=1;const vt=ne(L);if((vt.width>V||vt.height>V)&&(st=V/Math.max(vt.width,vt.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ft=Math.floor(st*vt.width),qt=Math.floor(st*vt.height);h===void 0&&(h=g(ft,qt));const Z=y?g(ft,qt):h;return Z.width=ft,Z.height=qt,Z.getContext("2d").drawImage(L,0,0,ft,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ft+"x"+qt+")."),Z}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,y,V,st,vt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft=y;if(y===i.RED&&(V===i.FLOAT&&(ft=i.R32F),V===i.HALF_FLOAT&&(ft=i.R16F),V===i.UNSIGNED_BYTE&&(ft=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.R8UI),V===i.UNSIGNED_SHORT&&(ft=i.R16UI),V===i.UNSIGNED_INT&&(ft=i.R32UI),V===i.BYTE&&(ft=i.R8I),V===i.SHORT&&(ft=i.R16I),V===i.INT&&(ft=i.R32I)),y===i.RG&&(V===i.FLOAT&&(ft=i.RG32F),V===i.HALF_FLOAT&&(ft=i.RG16F),V===i.UNSIGNED_BYTE&&(ft=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.RG8UI),V===i.UNSIGNED_SHORT&&(ft=i.RG16UI),V===i.UNSIGNED_INT&&(ft=i.RG32UI),V===i.BYTE&&(ft=i.RG8I),V===i.SHORT&&(ft=i.RG16I),V===i.INT&&(ft=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),V===i.UNSIGNED_INT&&(ft=i.RGB32UI),V===i.BYTE&&(ft=i.RGB8I),V===i.SHORT&&(ft=i.RGB16I),V===i.INT&&(ft=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),V===i.UNSIGNED_INT&&(ft=i.RGBA32UI),V===i.BYTE&&(ft=i.RGBA8I),V===i.SHORT&&(ft=i.RGBA16I),V===i.INT&&(ft=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),y===i.RGBA){const qt=vt?va:we.getTransfer(st);V===i.FLOAT&&(ft=i.RGBA32F),V===i.HALF_FLOAT&&(ft=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ft=qt===Re?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(L,y){let V;return L?y===null||y===Fs||y===co?V=i.DEPTH24_STENCIL8:y===yi?V=i.DEPTH32F_STENCIL8:y===ao&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fs||y===co?V=i.DEPTH_COMPONENT24:y===yi?V=i.DEPTH_COMPONENT32F:y===ao&&(V=i.DEPTH_COMPONENT16),V}function A(L,y){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wn&&L.minFilter!==ti?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function R(L){const y=L.target;y.removeEventListener("dispose",R),F(y),y.isVideoTexture&&u.delete(y)}function P(L){const y=L.target;y.removeEventListener("dispose",P),b(y)}function F(L){const y=n.get(L);if(y.__webglInit===void 0)return;const V=L.source,st=f.get(V);if(st){const vt=st[y.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&S(L),Object.keys(st).length===0&&f.delete(V)}n.remove(L)}function S(L){const y=n.get(L);i.deleteTexture(y.__webglTexture);const V=L.source,st=f.get(V);delete st[y.__cacheKey],o.memory.textures--}function b(L){const y=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(y.__webglFramebuffer[st]))for(let vt=0;vt<y.__webglFramebuffer[st].length;vt++)i.deleteFramebuffer(y.__webglFramebuffer[st][vt]);else i.deleteFramebuffer(y.__webglFramebuffer[st]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[st])}else{if(Array.isArray(y.__webglFramebuffer))for(let st=0;st<y.__webglFramebuffer.length;st++)i.deleteFramebuffer(y.__webglFramebuffer[st]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let st=0;st<y.__webglColorRenderbuffer.length;st++)y.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[st]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=L.textures;for(let st=0,vt=V.length;st<vt;st++){const ft=n.get(V[st]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(V[st])}n.remove(L)}let O=0;function q(){O=0}function tt(){const L=O;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function ct(L){const y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function et(L,y){const V=n.get(L);if(L.isVideoTexture&&It(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const st=L.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,L,y);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function j(L,y){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){J(V,L,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function ot(L,y){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){J(V,L,y);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function it(L,y){const V=n.get(L);if(L.version>0&&V.__version!==L.version){lt(V,L,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}const Lt={[Er]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[Zc]:i.MIRRORED_REPEAT},U={[Wn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},rt={[_d]:i.NEVER,[Ed]:i.ALWAYS,[yd]:i.LESS,[C0]:i.LEQUAL,[Md]:i.EQUAL,[Sd]:i.GEQUAL,[wd]:i.GREATER,[bd]:i.NOTEQUAL};function yt(L,y){if(y.type===yi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ti||y.magFilter===Ka||y.magFilter===So||y.magFilter===rs||y.minFilter===ti||y.minFilter===Ka||y.minFilter===So||y.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Lt[y.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Lt[y.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Lt[y.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,U[y.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,U[y.minFilter]),y.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,rt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Wn||y.minFilter!==So&&y.minFilter!==rs||y.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(L,y){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",R));const st=y.source;let vt=f.get(st);vt===void 0&&(vt={},f.set(st,vt));const ft=ct(y);if(ft!==L.__cacheKey){vt[ft]===void 0&&(vt[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),vt[ft].usedTimes++;const qt=vt[L.__cacheKey];qt!==void 0&&(vt[L.__cacheKey].usedTimes--,qt.usedTimes===0&&S(y)),L.__cacheKey=ft,L.__webglTexture=vt[ft].texture}return V}function Jt(L,y,V){return Math.floor(Math.floor(L/V)/y)}function Xt(L,y,V,st){const ft=L.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,st,y.data);else{ft.sort((X,$)=>X.start-$.start);let qt=0;for(let X=1;X<ft.length;X++){const $=ft[qt],ut=ft[X],wt=$.start+$.count,_t=Jt(ut.start,y.width,4),Gt=Jt($.start,y.width,4);ut.start<=wt+1&&_t===Gt&&Jt(ut.start+ut.count-1,y.width,4)===_t?$.count=Math.max($.count,ut.start+ut.count-$.start):(++qt,ft[qt]=ut)}ft.length=qt+1;const Z=i.getParameter(i.UNPACK_ROW_LENGTH),at=i.getParameter(i.UNPACK_SKIP_PIXELS),Y=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let X=0,$=ft.length;X<$;X++){const ut=ft[X],wt=Math.floor(ut.start/4),_t=Math.ceil(ut.count/4),Gt=wt%y.width,G=Math.floor(wt/y.width),St=_t,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Gt,G,St,Tt,V,st,y.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Z),i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y)}}function J(L,y,V){let st=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(st=i.TEXTURE_3D);const vt=Wt(L,y),ft=y.source;e.bindTexture(st,L.__webglTexture,i.TEXTURE0+V);const qt=n.get(ft);if(ft.version!==qt.__version||vt===!0){e.activeTexture(i.TEXTURE0+V);const Z=we.getPrimaries(we.workingColorSpace),at=y.colorSpace===ns?null:we.getPrimaries(y.colorSpace),Y=y.colorSpace===ns||Z===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let X=v(y.image,!1,s.maxTextureSize);X=se(y,X);const $=r.convert(y.format,y.colorSpace),ut=r.convert(y.type);let wt=w(y.internalFormat,$,ut,y.colorSpace,y.isVideoTexture);yt(st,y);let _t;const Gt=y.mipmaps,G=y.isVideoTexture!==!0,St=qt.__version===void 0||vt===!0,Tt=ft.dataReady,Yt=A(y,X);if(y.isDepthTexture)wt=_(y.format===uo,y.type),St&&(G?e.texStorage2D(i.TEXTURE_2D,1,wt,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,wt,X.width,X.height,0,$,ut,null));else if(y.isDataTexture)if(Gt.length>0){G&&St&&e.texStorage2D(i.TEXTURE_2D,Yt,wt,Gt[0].width,Gt[0].height);for(let Rt=0,bt=Gt.length;Rt<bt;Rt++)_t=Gt[Rt],G?Tt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,$,ut,_t.data):e.texImage2D(i.TEXTURE_2D,Rt,wt,_t.width,_t.height,0,$,ut,_t.data);y.generateMipmaps=!1}else G?(St&&e.texStorage2D(i.TEXTURE_2D,Yt,wt,X.width,X.height),Tt&&Xt(y,X,$,ut)):e.texImage2D(i.TEXTURE_2D,0,wt,X.width,X.height,0,$,ut,X.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){G&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,wt,Gt[0].width,Gt[0].height,X.depth);for(let Rt=0,bt=Gt.length;Rt<bt;Rt++)if(_t=Gt[Rt],y.format!==li)if($!==null)if(G){if(Tt)if(y.layerUpdates.size>0){const jt=gh(_t.width,_t.height,y.format,y.type);for(const le of y.layerUpdates){const Ae=_t.data.subarray(le*jt/_t.data.BYTES_PER_ELEMENT,(le+1)*jt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,le,_t.width,_t.height,1,$,Ae)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,_t.width,_t.height,X.depth,$,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,wt,_t.width,_t.height,X.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,_t.width,_t.height,X.depth,$,ut,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,wt,_t.width,_t.height,X.depth,0,$,ut,_t.data)}else{G&&St&&e.texStorage2D(i.TEXTURE_2D,Yt,wt,Gt[0].width,Gt[0].height);for(let Rt=0,bt=Gt.length;Rt<bt;Rt++)_t=Gt[Rt],y.format!==li?$!==null?G?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,$,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,wt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Tt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,$,ut,_t.data):e.texImage2D(i.TEXTURE_2D,Rt,wt,_t.width,_t.height,0,$,ut,_t.data)}else if(y.isDataArrayTexture)if(G){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,wt,X.width,X.height,X.depth),Tt)if(y.layerUpdates.size>0){const Rt=gh(X.width,X.height,y.format,y.type);for(const bt of y.layerUpdates){const jt=X.data.subarray(bt*Rt/X.data.BYTES_PER_ELEMENT,(bt+1)*Rt/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,X.width,X.height,1,$,ut,jt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,$,ut,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,X.width,X.height,X.depth,0,$,ut,X.data);else if(y.isData3DTexture)G?(St&&e.texStorage3D(i.TEXTURE_3D,Yt,wt,X.width,X.height,X.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,$,ut,X.data)):e.texImage3D(i.TEXTURE_3D,0,wt,X.width,X.height,X.depth,0,$,ut,X.data);else if(y.isFramebufferTexture){if(St)if(G)e.texStorage2D(i.TEXTURE_2D,Yt,wt,X.width,X.height);else{let Rt=X.width,bt=X.height;for(let jt=0;jt<Yt;jt++)e.texImage2D(i.TEXTURE_2D,jt,wt,Rt,bt,0,$,ut,null),Rt>>=1,bt>>=1}}else if(Gt.length>0){if(G&&St){const Rt=ne(Gt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,wt,Rt.width,Rt.height)}for(let Rt=0,bt=Gt.length;Rt<bt;Rt++)_t=Gt[Rt],G?Tt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,$,ut,_t):e.texImage2D(i.TEXTURE_2D,Rt,wt,$,ut,_t);y.generateMipmaps=!1}else if(G){if(St){const Rt=ne(X);e.texStorage2D(i.TEXTURE_2D,Yt,wt,Rt.width,Rt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$,ut,X)}else e.texImage2D(i.TEXTURE_2D,0,wt,$,ut,X);m(y)&&p(st),qt.__version=ft.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function lt(L,y,V){if(y.image.length!==6)return;const st=Wt(L,y),vt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const ft=n.get(vt);if(vt.version!==ft.__version||st===!0){e.activeTexture(i.TEXTURE0+V);const qt=we.getPrimaries(we.workingColorSpace),Z=y.colorSpace===ns?null:we.getPrimaries(y.colorSpace),at=y.colorSpace===ns||qt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const Y=y.isCompressedTexture||y.image[0].isCompressedTexture,X=y.image[0]&&y.image[0].isDataTexture,$=[];for(let bt=0;bt<6;bt++)!Y&&!X?$[bt]=v(y.image[bt],!0,s.maxCubemapSize):$[bt]=X?y.image[bt].image:y.image[bt],$[bt]=se(y,$[bt]);const ut=$[0],wt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type),Gt=w(y.internalFormat,wt,_t,y.colorSpace),G=y.isVideoTexture!==!0,St=ft.__version===void 0||st===!0,Tt=vt.dataReady;let Yt=A(y,ut);yt(i.TEXTURE_CUBE_MAP,y);let Rt;if(Y){G&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,Gt,ut.width,ut.height);for(let bt=0;bt<6;bt++){Rt=$[bt].mipmaps;for(let jt=0;jt<Rt.length;jt++){const le=Rt[jt];y.format!==li?wt!==null?G?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,le.width,le.height,wt,le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,Gt,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,le.width,le.height,wt,_t,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,Gt,le.width,le.height,0,wt,_t,le.data)}}}else{if(Rt=y.mipmaps,G&&St){Rt.length>0&&Yt++;const bt=ne($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,Gt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(X){G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,$[bt].width,$[bt].height,wt,_t,$[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Gt,$[bt].width,$[bt].height,0,wt,_t,$[bt].data);for(let jt=0;jt<Rt.length;jt++){const Ae=Rt[jt].image[bt].image;G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,Ae.width,Ae.height,wt,_t,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,Gt,Ae.width,Ae.height,0,wt,_t,Ae.data)}}else{G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,wt,_t,$[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Gt,wt,_t,$[bt]);for(let jt=0;jt<Rt.length;jt++){const le=Rt[jt];G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,wt,_t,le.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,Gt,wt,_t,le.image[bt])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),ft.__version=vt.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function At(L,y,V,st,vt,ft){const qt=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),at=w(V.internalFormat,qt,Z,V.colorSpace),Y=n.get(y),X=n.get(V);if(X.__renderTarget=y,!Y.__hasExternalTextures){const $=Math.max(1,y.width>>ft),ut=Math.max(1,y.height>>ft);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,ft,at,$,ut,y.depth,0,qt,Z,null):e.texImage2D(vt,ft,at,$,ut,0,qt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Et(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,vt,X.__webglTexture,0,Dt(y)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,vt,X.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(L,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),y.depthBuffer){const st=y.depthTexture,vt=st&&st.isDepthTexture?st.type:null,ft=_(y.stencilBuffer,vt),qt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=Dt(y);Et(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,ft,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ft,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,L)}else{const st=y.textures;for(let vt=0;vt<st.length;vt++){const ft=st[vt],qt=r.convert(ft.format,ft.colorSpace),Z=r.convert(ft.type),at=w(ft.internalFormat,qt,Z,ft.colorSpace),Y=Dt(y);V&&Et(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,at,y.width,y.height):Et(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,at,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,at,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(L,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(y.depthTexture);st.__renderTarget=y,(!st.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),et(y.depthTexture,0);const vt=st.__webglTexture,ft=Dt(y);if(y.depthTexture.format===lo)Et(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(y.depthTexture.format===uo)Et(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function ae(L){const y=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){const st=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),st){const vt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,st.removeEventListener("dispose",vt)};st.addEventListener("dispose",vt),y.__depthDisposeCallback=vt}y.__boundDepthTexture=st}if(L.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const st=L.texture.mipmaps;st&&st.length>0?Ht(y.__webglFramebuffer[0],L):Ht(y.__webglFramebuffer,L)}else if(V){y.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[st]),y.__webglDepthbuffer[st]===void 0)y.__webglDepthbuffer[st]=i.createRenderbuffer(),Ft(y.__webglDepthbuffer[st],L,!1);else{const vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=y.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,ft)}}else{const st=L.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ft(y.__webglDepthbuffer,L,!1);else{const vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,ft)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(L,y,V){const st=n.get(L);y!==void 0&&At(st.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ae(L)}function B(L){const y=L.texture,V=n.get(L),st=n.get(y);L.addEventListener("dispose",P);const vt=L.textures,ft=L.isWebGLCubeRenderTarget===!0,qt=vt.length>1;if(qt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=y.version,o.memory.textures++),ft){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let at=0;at<y.mipmaps.length;at++)V.__webglFramebuffer[Z][at]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(qt)for(let Z=0,at=vt.length;Z<at;Z++){const Y=n.get(vt[Z]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Et(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<vt.length;Z++){const at=vt[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const Y=r.convert(at.format,at.colorSpace),X=r.convert(at.type),$=w(at.internalFormat,Y,X,at.colorSpace,L.isXRRenderTarget===!0),ut=Dt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),yt(i.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps&&y.mipmaps.length>0)for(let at=0;at<y.mipmaps.length;at++)At(V.__webglFramebuffer[Z][at],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,at);else At(V.__webglFramebuffer[Z],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let Z=0,at=vt.length;Z<at;Z++){const Y=vt[Z],X=n.get(Y);let $=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,X.__webglTexture),yt($,Y),At(V.__webglFramebuffer,L,Y,i.COLOR_ATTACHMENT0+Z,$,0),m(Y)&&p($)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),yt(Z,y),y.mipmaps&&y.mipmaps.length>0)for(let at=0;at<y.mipmaps.length;at++)At(V.__webglFramebuffer[at],L,y,i.COLOR_ATTACHMENT0,Z,at);else At(V.__webglFramebuffer,L,y,i.COLOR_ATTACHMENT0,Z,0);m(y)&&p(Z),e.unbindTexture()}L.depthBuffer&&ae(L)}function Mt(L){const y=L.textures;for(let V=0,st=y.length;V<st;V++){const vt=y[V];if(m(vt)){const ft=M(L),qt=n.get(vt).__webglTexture;e.bindTexture(ft,qt),p(ft),e.unbindTexture()}}}const dt=[],gt=[];function pt(L){if(L.samples>0){if(Et(L)===!1){const y=L.textures,V=L.width,st=L.height;let vt=i.COLOR_BUFFER_BIT;const ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(L),Z=y.length>1;if(Z)for(let Y=0;Y<y.length;Y++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const at=L.texture.mipmaps;at&&at.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Y=0;Y<y.length;Y++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Y]);const X=n.get(y[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,V,st,0,0,V,st,vt,i.NEAREST),c===!0&&(dt.length=0,gt.length=0,dt.push(i.COLOR_ATTACHMENT0+Y),L.depthBuffer&&L.resolveDepthBuffer===!1&&(dt.push(ft),gt.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,gt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let Y=0;Y<y.length;Y++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Y]);const X=n.get(y[Y]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Dt(L){return Math.min(s.maxSamples,L.samples)}function Et(L){const y=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(L){const y=o.render.frame;u.get(L)!==y&&(u.set(L,y),L.update())}function se(L,y){const V=L.colorSpace,st=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Tr&&V!==ns&&(we.getTransfer(V)===Re?(st!==li||vt!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=tt,this.resetTextureUnits=q,this.setTexture2D=et,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=it,this.rebindTextures=xe,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Et}function wv(i,t){function e(n,s=ns){let r;const o=we.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===b0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===S0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===M0)return i.BYTE;if(n===w0)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Fs)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===xo)return i.HALF_FLOAT;if(n===E0)return i.ALPHA;if(n===T0)return i.RGB;if(n===li)return i.RGBA;if(n===lo)return i.DEPTH_COMPONENT;if(n===uo)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===A0)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===la||n===ua||n===ha||n===fa)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Jc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===vl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===wl||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new H0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ti({vertexShader:bv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tv extends Ir{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Ev,p={},M=e.getContextAttributes();let w=null,_=null;const A=[],R=[],P=new zt;let F=null;const S=new Vn;S.viewport=new Le;const b=new Vn;b.viewport=new Le;const O=[S,b],q=new $p;let tt=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=A[J];return lt===void 0&&(lt=new _c,A[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=A[J];return lt===void 0&&(lt=new _c,A[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=A[J];return lt===void 0&&(lt=new _c,A[J]=lt),lt.getHandSpace()};function et(J){const lt=R.indexOf(J.inputSource);if(lt===-1)return;const At=A[lt];At!==void 0&&(At.update(J.inputSource,J.frame,l||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function j(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ot);for(let J=0;J<A.length;J++){const lt=R[J];lt!==null&&(R[J]=null,A[J].disconnect(lt))}tt=null,ct=null,m.reset();for(const J in p)delete p[J];t.setRenderTarget(w),d=null,f=null,h=null,s=null,_=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,Ht=null;M.depth&&(Ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=M.stencil?uo:lo,Ft=M.stencil?co:Fs);const ae={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ae),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ks(f.textureWidth,f.textureHeight,{format:li,type:Ei,depthTexture:new G0(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ks(d.framebufferWidth,d.framebufferHeight,{format:li,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(J){for(let lt=0;lt<J.removed.length;lt++){const At=J.removed[lt],Ft=R.indexOf(At);Ft>=0&&(R[Ft]=null,A[Ft].disconnect(At))}for(let lt=0;lt<J.added.length;lt++){const At=J.added[lt];let Ft=R.indexOf(At);if(Ft===-1){for(let ae=0;ae<A.length;ae++)if(ae>=R.length){R.push(At),Ft=ae;break}else if(R[ae]===null){R[ae]=At,Ft=ae;break}if(Ft===-1)break}const Ht=A[Ft];Ht&&Ht.connect(At)}}const it=new k,Lt=new k;function U(J,lt,At){it.setFromMatrixPosition(lt.matrixWorld),Lt.setFromMatrixPosition(At.matrixWorld);const Ft=it.distanceTo(Lt),Ht=lt.projectionMatrix.elements,ae=At.projectionMatrix.elements,xe=Ht[14]/(Ht[10]-1),B=Ht[14]/(Ht[10]+1),Mt=(Ht[9]+1)/Ht[5],dt=(Ht[9]-1)/Ht[5],gt=(Ht[8]-1)/Ht[0],pt=(ae[8]+1)/ae[0],Dt=xe*gt,Et=xe*pt,It=Ft/(-gt+pt),se=It*-gt;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(se),J.translateZ(It),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ht[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const ne=xe+It,L=B+It,y=Dt-se,V=Et+(Ft-se),st=Mt*B/L*ne,vt=dt*B/L*ne;J.projectionMatrix.makePerspective(y,V,st,vt,ne,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function rt(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,At=J.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),q.near=b.near=S.near=lt,q.far=b.far=S.far=At,(tt!==q.near||ct!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),tt=q.near,ct=q.far),q.layers.mask=J.layers.mask|6,S.layers.mask=q.layers.mask&3,b.layers.mask=q.layers.mask&5;const Ft=J.parent,Ht=q.cameras;rt(q,Ft);for(let ae=0;ae<Ht.length;ae++)rt(Ht[ae],Ft);Ht.length===2?U(q,S,b):q.projectionMatrix.copy(S.projectionMatrix),yt(J,q,Ft)};function yt(J,lt,At){At===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=El*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(J){return p[J]};let Wt=null;function Jt(J,lt){if(u=lt.getViewerPose(l||o),g=lt,u!==null){const At=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ft=!1;At.length!==q.cameras.length&&(q.cameras.length=0,Ft=!0);for(let B=0;B<At.length;B++){const Mt=At[B];let dt=null;if(d!==null)dt=d.getViewport(Mt);else{const pt=h.getViewSubImage(f,Mt);dt=pt.viewport,B===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let gt=O[B];gt===void 0&&(gt=new Vn,gt.layers.enable(B),gt.viewport=new Le,O[B]=gt),gt.matrix.fromArray(Mt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Mt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(dt.x,dt.y,dt.width,dt.height),B===0&&(q.matrix.copy(gt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ft===!0&&q.cameras.push(gt)}const Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const B=h.getDepthInformation(At[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(Ht&&Ht.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let B=0;B<At.length;B++){const Mt=At[B].camera;if(Mt){let dt=p[Mt];dt||(dt=new H0,p[Mt]=dt);const gt=h.getCameraImage(Mt);dt.sourceTexture=gt}}}}for(let At=0;At<A.length;At++){const Ft=R[At],Ht=A[At];Ft!==null&&Ht!==void 0&&Ht.update(Ft,lt,l||o)}Wt&&Wt(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Xt=new tf;Xt.setAnimationLoop(Jt),this.setAnimationLoop=function(J){Wt=J},this.dispose=function(){}}}const ws=new Cn,Av=new _e;function Cv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,N0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),w=M.envMap,_=M.envMapRotation;w&&(m.envMap.value=w,ws.copy(_),ws.x*=-1,ws.y*=-1,ws.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(ws)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){const _=w.program;n.uniformBlockBinding(M,_)}function l(M,w){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));const A=w.program;n.updateUBOMapping(M,A);const R=t.render.frame;r[M.id]!==R&&(f(M),r[M.id]=R)}function u(M){const w=h();M.__bindingPointIndex=w;const _=i.createBuffer(),A=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const w=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,P=_.length;R<P;R++){const F=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,b=F.length;S<b;S++){const O=F[S];if(d(O,R,S,A)===!0){const q=O.__offset,tt=Array.isArray(O.value)?O.value:[O.value];let ct=0;for(let et=0;et<tt.length;et++){const j=tt[et],ot=v(j);typeof j=="number"||typeof j=="boolean"?(O.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,q+ct,O.__data)):j.isMatrix3?(O.__data[0]=j.elements[0],O.__data[1]=j.elements[1],O.__data[2]=j.elements[2],O.__data[3]=0,O.__data[4]=j.elements[3],O.__data[5]=j.elements[4],O.__data[6]=j.elements[5],O.__data[7]=0,O.__data[8]=j.elements[6],O.__data[9]=j.elements[7],O.__data[10]=j.elements[8],O.__data[11]=0):(j.toArray(O.__data,ct),ct+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,w,_,A){const R=M.value,P=w+"_"+_;if(A[P]===void 0)return typeof R=="number"||typeof R=="boolean"?A[P]=R:A[P]=R.clone(),!0;{const F=A[P];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return A[P]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(M){const w=M.uniforms;let _=0;const A=16;for(let P=0,F=w.length;P<F;P++){const S=Array.isArray(w[P])?w[P]:[w[P]];for(let b=0,O=S.length;b<O;b++){const q=S[b],tt=Array.isArray(q.value)?q.value:[q.value];for(let ct=0,et=tt.length;ct<et;ct++){const j=tt[ct],ot=v(j),it=_%A,Lt=it%ot.boundary,U=it+Lt;_+=Lt,U!==0&&A-U<ot.storage&&(_+=A-U),q.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=ot.storage}}}const R=_%A;return R>0&&(_+=A-R),M.__size=_,M.__cache={},this}function v(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){const w=M.target;w.removeEventListener("dispose",m);const _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Pv{constructor(t={}){const{canvas:e=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=wn;let R=0,P=0,F=null,S=-1,b=null;const O=new Le,q=new Le;let tt=null;const ct=new Nt(0);let et=0,j=e.width,ot=e.height,it=1,Lt=null,U=null;const rt=new Le(0,0,j,ot),yt=new Le(0,0,j,ot);let Wt=!1;const Jt=new eu;let Xt=!1,J=!1;const lt=new _e,At=new k,Ft=new Le,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function xe(){return F===null?it:1}let B=n;function Mt(x,T){return e.getContext(x,T)}try{const x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hl}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),B===null){const T="webgl2";if(B=Mt(T,x),B===null)throw Mt(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let dt,gt,pt,Dt,Et,It,se,ne,L,y,V,st,vt,ft,qt,Z,at,Y,X,$,ut,wt,_t,Gt;function G(){dt=new B1(B),dt.init(),wt=new wv(B,dt),gt=new I1(B,dt,t,wt),pt=new yv(B,dt),gt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Dt=new V1(B),Et=new av,It=new Mv(B,dt,pt,Et,gt,wt,Dt),se=new N1(_),ne=new O1(_),L=new Zp(B),_t=new L1(B,L),y=new G1(B,L,Dt,_t),V=new X1(B,y,L,Dt),X=new W1(B,gt,It),Z=new U1(Et),st=new ov(_,se,ne,dt,gt,_t,Z),vt=new Cv(_,Et),ft=new lv,qt=new mv(dt),Y=new P1(_,se,ne,pt,V,d,c),at=new vv(_,V,gt),Gt=new Rv(B,Dt,gt,pt),$=new D1(B,dt,Dt),ut=new H1(B,dt,Dt),Dt.programs=st.programs,_.capabilities=gt,_.extensions=dt,_.properties=Et,_.renderLists=ft,_.shadowMap=at,_.state=pt,_.info=Dt}G();const St=new Tv(_,B);this.xr=St,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const x=dt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=dt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(x){x!==void 0&&(it=x,this.setSize(j,ot,!1))},this.getSize=function(x){return x.set(j,ot)},this.setSize=function(x,T,C=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=x,ot=T,e.width=Math.floor(x*it),e.height=Math.floor(T*it),C===!0&&(e.style.width=x+"px",e.style.height=T+"px"),this.setViewport(0,0,x,T)},this.getDrawingBufferSize=function(x){return x.set(j*it,ot*it).floor()},this.setDrawingBufferSize=function(x,T,C){j=x,ot=T,it=C,e.width=Math.floor(x*C),e.height=Math.floor(T*C),this.setViewport(0,0,x,T)},this.getCurrentViewport=function(x){return x.copy(O)},this.getViewport=function(x){return x.copy(rt)},this.setViewport=function(x,T,C,z){x.isVector4?rt.set(x.x,x.y,x.z,x.w):rt.set(x,T,C,z),pt.viewport(O.copy(rt).multiplyScalar(it).round())},this.getScissor=function(x){return x.copy(yt)},this.setScissor=function(x,T,C,z){x.isVector4?yt.set(x.x,x.y,x.z,x.w):yt.set(x,T,C,z),pt.scissor(q.copy(yt).multiplyScalar(it).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(x){pt.setScissorTest(Wt=x)},this.setOpaqueSort=function(x){Lt=x},this.setTransparentSort=function(x){U=x},this.getClearColor=function(x){return x.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(x=!0,T=!0,C=!0){let z=0;if(x){let E=!1;if(F!==null){const D=F.texture.format;E=D===Kl||D===Zl||D===Yl}if(E){const D=F.texture.type,H=D===Ei||D===Fs||D===ao||D===co||D===Xl||D===ql,nt=Y.getClearColor(),Q=Y.getClearAlpha(),xt=nt.r,ht=nt.g,Pt=nt.b;H?(g[0]=xt,g[1]=ht,g[2]=Pt,g[3]=Q,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=xt,v[1]=ht,v[2]=Pt,v[3]=Q,B.clearBufferiv(B.COLOR,0,v))}else z|=B.COLOR_BUFFER_BIT}T&&(z|=B.DEPTH_BUFFER_BIT),C&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Y.dispose(),ft.dispose(),qt.dispose(),Et.dispose(),se.dispose(),ne.dispose(),V.dispose(),_t.dispose(),Gt.dispose(),st.dispose(),St.dispose(),St.removeEventListener("sessionstart",Yn),St.removeEventListener("sessionend",wo),Zn.stop()};function Tt(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const x=Dt.autoReset,T=at.enabled,C=at.autoUpdate,z=at.needsUpdate,E=at.type;G(),Dt.autoReset=x,at.enabled=T,at.autoUpdate=C,at.needsUpdate=z,at.type=E}function Rt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function bt(x){const T=x.target;T.removeEventListener("dispose",bt),jt(T)}function jt(x){le(x),Et.remove(x)}function le(x){const T=Et.get(x).programs;T!==void 0&&(T.forEach(function(C){st.releaseProgram(C)}),x.isShaderMaterial&&st.releaseShaderCache(x))}this.renderBufferDirect=function(x,T,C,z,E,D){T===null&&(T=Ht);const H=E.isMesh&&E.matrixWorld.determinant()<0,nt=Wa(x,T,C,z,E);pt.setMaterial(z,H);let Q=C.index,xt=1;if(z.wireframe===!0){if(Q=y.getWireframeAttribute(C),Q===void 0)return;xt=2}const ht=C.drawRange,Pt=C.attributes.position;let Ot=ht.start*xt,ie=(ht.start+ht.count)*xt;D!==null&&(Ot=Math.max(Ot,D.start*xt),ie=Math.min(ie,(D.start+D.count)*xt)),Q!==null?(Ot=Math.max(Ot,0),ie=Math.min(ie,Q.count)):Pt!=null&&(Ot=Math.max(Ot,0),ie=Math.min(ie,Pt.count));const re=ie-Ot;if(re<0||re===1/0)return;_t.setup(E,z,nt,C,Q);let ue,oe=$;if(Q!==null&&(ue=L.get(Q),oe=ut,oe.setIndex(ue)),E.isMesh)z.wireframe===!0?(pt.setLineWidth(z.wireframeLinewidth*xe()),oe.setMode(B.LINES)):oe.setMode(B.TRIANGLES);else if(E.isLine){let Ct=z.linewidth;Ct===void 0&&(Ct=1),pt.setLineWidth(Ct*xe()),E.isLineSegments?oe.setMode(B.LINES):E.isLineLoop?oe.setMode(B.LINE_LOOP):oe.setMode(B.LINE_STRIP)}else E.isPoints?oe.setMode(B.POINTS):E.isSprite&&oe.setMode(B.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))oe.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{const Ct=E._multiDrawStarts,Qt=E._multiDrawCounts,ce=E._multiDrawCount,De=Q?L.get(Q).bytesPerElement:1,qe=Et.get(z).currentProgram.getUniforms();for(let Ue=0;Ue<ce;Ue++)qe.setValue(B,"_gl_DrawID",Ue),oe.render(Ct[Ue]/De,Qt[Ue])}else if(E.isInstancedMesh)oe.renderInstances(Ot,re,E.count);else if(C.isInstancedBufferGeometry){const Ct=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,Qt=Math.min(C.instanceCount,Ct);oe.renderInstances(Ot,re,Qt)}else oe.render(Ot,re)};function Ae(x,T,C){x.transparent===!0&&x.side===ze&&x.forceSinglePass===!1?(x.side=Nn,x.needsUpdate=!0,fi(x,T,C),x.side=Gi,x.needsUpdate=!0,fi(x,T,C),x.side=ze):fi(x,T,C)}this.compile=function(x,T,C=null){C===null&&(C=x),p=qt.get(C),p.init(T),w.push(p),C.traverseVisible(function(E){E.isLight&&E.layers.test(T.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),x!==C&&x.traverseVisible(function(E){E.isLight&&E.layers.test(T.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),p.setupLights();const z=new Set;return x.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;const D=E.material;if(D)if(Array.isArray(D))for(let H=0;H<D.length;H++){const nt=D[H];Ae(nt,C,E),z.add(nt)}else Ae(D,C,E),z.add(D)}),p=w.pop(),z},this.compileAsync=function(x,T,C=null){const z=this.compile(x,T,C);return new Promise(E=>{function D(){if(z.forEach(function(H){Et.get(H).currentProgram.isReady()&&z.delete(H)}),z.size===0){E(x);return}setTimeout(D,10)}dt.get("KHR_parallel_shader_compile")!==null?D():setTimeout(D,10)})};let Me=null;function si(x){Me&&Me(x)}function Yn(){Zn.stop()}function wo(){Zn.start()}const Zn=new tf;Zn.setAnimationLoop(si),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(x){Me=x,St.setAnimationLoop(x),x===null?Zn.stop():Zn.start()},St.addEventListener("sessionstart",Yn),St.addEventListener("sessionend",wo),this.render=function(x,T){if(T!==void 0&&T.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(T),T=St.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,T,F),p=qt.get(x,w.length),p.init(T),w.push(p),lt.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),Jt.setFromProjectionMatrix(lt,Mi,T.reversedDepth),J=this.localClippingEnabled,Xt=Z.init(this.clippingPlanes,J),m=ft.get(x,M.length),m.init(),M.push(m),St.enabled===!0&&St.isPresenting===!0){const D=_.xr.getDepthSensingMesh();D!==null&&kr(D,T,-1/0,_.sortObjects)}kr(x,T,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Lt,U),ae=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,ae&&Y.addToRenderList(m,x),this.info.render.frame++,Xt===!0&&Z.beginShadows();const C=p.state.shadowsArray;at.render(C,x,T),Xt===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,E=m.transmissive;if(p.setupLights(),T.isArrayCamera){const D=T.cameras;if(E.length>0)for(let H=0,nt=D.length;H<nt;H++){const Q=D[H];Br(z,E,x,Q)}ae&&Y.render(x);for(let H=0,nt=D.length;H<nt;H++){const Q=D[H];Or(m,x,Q,Q.viewport)}}else E.length>0&&Br(z,E,x,T),ae&&Y.render(x),Or(m,x,T);F!==null&&P===0&&(It.updateMultisampleRenderTarget(F),It.updateRenderTargetMipmap(F)),x.isScene===!0&&x.onAfterRender(_,x,T),_t.resetDefaultState(),S=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],Xt===!0&&Z.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function kr(x,T,C,z){if(x.visible===!1)return;if(x.layers.test(T.layers)){if(x.isGroup)C=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(T);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Jt.intersectsSprite(x)){z&&Ft.setFromMatrixPosition(x.matrixWorld).applyMatrix4(lt);const H=V.update(x),nt=x.material;nt.visible&&m.push(x,H,nt,C,Ft.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Jt.intersectsObject(x))){const H=V.update(x),nt=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ft.copy(x.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),Ft.copy(H.boundingSphere.center)),Ft.applyMatrix4(x.matrixWorld).applyMatrix4(lt)),Array.isArray(nt)){const Q=H.groups;for(let xt=0,ht=Q.length;xt<ht;xt++){const Pt=Q[xt],Ot=nt[Pt.materialIndex];Ot&&Ot.visible&&m.push(x,H,Ot,C,Ft.z,Pt)}}else nt.visible&&m.push(x,H,nt,C,Ft.z,null)}}const D=x.children;for(let H=0,nt=D.length;H<nt;H++)kr(D[H],T,C,z)}function Or(x,T,C,z){const E=x.opaque,D=x.transmissive,H=x.transparent;p.setupLightsView(C),Xt===!0&&Z.setGlobalState(_.clippingPlanes,C),z&&pt.viewport(O.copy(z)),E.length>0&&Pi(E,T,C),D.length>0&&Pi(D,T,C),H.length>0&&Pi(H,T,C),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Br(x,T,C,z){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new ks(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?xo:Ei,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const D=p.state.transmissionRenderTarget[z.id],H=z.viewport||O;D.setSize(H.z*_.transmissionResolutionScale,H.w*_.transmissionResolutionScale);const nt=_.getRenderTarget(),Q=_.getActiveCubeFace(),xt=_.getActiveMipmapLevel();_.setRenderTarget(D),_.getClearColor(ct),et=_.getClearAlpha(),et<1&&_.setClearColor(16777215,.5),_.clear(),ae&&Y.render(C);const ht=_.toneMapping;_.toneMapping=ls;const Pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),Xt===!0&&Z.setGlobalState(_.clippingPlanes,z),Pi(x,C,z),It.updateMultisampleRenderTarget(D),It.updateRenderTargetMipmap(D),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ie=0,re=T.length;ie<re;ie++){const ue=T[ie],oe=ue.object,Ct=ue.geometry,Qt=ue.material,ce=ue.group;if(Qt.side===ze&&oe.layers.test(z.layers)){const De=Qt.side;Qt.side=Nn,Qt.needsUpdate=!0,$s(oe,C,z,Ct,Qt,ce),Qt.side=De,Qt.needsUpdate=!0,Ot=!0}}Ot===!0&&(It.updateMultisampleRenderTarget(D),It.updateRenderTargetMipmap(D))}_.setRenderTarget(nt,Q,xt),_.setClearColor(ct,et),Pt!==void 0&&(z.viewport=Pt),_.toneMapping=ht}function Pi(x,T,C){const z=T.isScene===!0?T.overrideMaterial:null;for(let E=0,D=x.length;E<D;E++){const H=x[E],nt=H.object,Q=H.geometry,xt=H.group;let ht=H.material;ht.allowOverride===!0&&z!==null&&(ht=z),nt.layers.test(C.layers)&&$s(nt,T,C,Q,ht,xt)}}function $s(x,T,C,z,E,D){x.onBeforeRender(_,T,C,z,E,D),x.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),E.onBeforeRender(_,T,C,z,x,D),E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=Nn,E.needsUpdate=!0,_.renderBufferDirect(C,T,z,E,x,D),E.side=Gi,E.needsUpdate=!0,_.renderBufferDirect(C,T,z,E,x,D),E.side=ze):_.renderBufferDirect(C,T,z,E,x,D),x.onAfterRender(_,T,C,z,E,D)}function fi(x,T,C){T.isScene!==!0&&(T=Ht);const z=Et.get(x),E=p.state.lights,D=p.state.shadowsArray,H=E.state.version,nt=st.getParameters(x,E.state,D,T,C),Q=st.getProgramCacheKey(nt);let xt=z.programs;z.environment=x.isMeshStandardMaterial?T.environment:null,z.fog=T.fog,z.envMap=(x.isMeshStandardMaterial?ne:se).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?T.environmentRotation:x.envMapRotation,xt===void 0&&(x.addEventListener("dispose",bt),xt=new Map,z.programs=xt);let ht=xt.get(Q);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===H)return bo(x,nt),ht}else nt.uniforms=st.getUniforms(x),x.onBeforeCompile(nt,_),ht=st.acquireProgram(nt,Q),xt.set(Q,ht),z.uniforms=nt.uniforms;const Pt=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Pt.clippingPlanes=Z.uniform),bo(x,nt),z.needsLights=qa(x),z.lightsStateVersion=H,z.needsLights&&(Pt.ambientLightColor.value=E.state.ambient,Pt.lightProbe.value=E.state.probe,Pt.directionalLights.value=E.state.directional,Pt.directionalLightShadows.value=E.state.directionalShadow,Pt.spotLights.value=E.state.spot,Pt.spotLightShadows.value=E.state.spotShadow,Pt.rectAreaLights.value=E.state.rectArea,Pt.ltc_1.value=E.state.rectAreaLTC1,Pt.ltc_2.value=E.state.rectAreaLTC2,Pt.pointLights.value=E.state.point,Pt.pointLightShadows.value=E.state.pointShadow,Pt.hemisphereLights.value=E.state.hemi,Pt.directionalShadowMap.value=E.state.directionalShadowMap,Pt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,Pt.spotShadowMap.value=E.state.spotShadowMap,Pt.spotLightMatrix.value=E.state.spotLightMatrix,Pt.spotLightMap.value=E.state.spotLightMap,Pt.pointShadowMap.value=E.state.pointShadowMap,Pt.pointShadowMatrix.value=E.state.pointShadowMatrix),z.currentProgram=ht,z.uniformsList=null,ht}function ms(x){if(x.uniformsList===null){const T=x.currentProgram.getUniforms();x.uniformsList=da.seqWithValue(T.seq,x.uniforms)}return x.uniformsList}function bo(x,T){const C=Et.get(x);C.outputColorSpace=T.outputColorSpace,C.batching=T.batching,C.batchingColor=T.batchingColor,C.instancing=T.instancing,C.instancingColor=T.instancingColor,C.instancingMorph=T.instancingMorph,C.skinning=T.skinning,C.morphTargets=T.morphTargets,C.morphNormals=T.morphNormals,C.morphColors=T.morphColors,C.morphTargetsCount=T.morphTargetsCount,C.numClippingPlanes=T.numClippingPlanes,C.numIntersection=T.numClipIntersection,C.vertexAlphas=T.vertexAlphas,C.vertexTangents=T.vertexTangents,C.toneMapping=T.toneMapping}function Wa(x,T,C,z,E){T.isScene!==!0&&(T=Ht),It.resetTextureUnits();const D=T.fog,H=z.isMeshStandardMaterial?T.environment:null,nt=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Tr,Q=(z.isMeshStandardMaterial?ne:se).get(z.envMap||H),xt=z.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,ht=!!C.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pt=!!C.morphAttributes.position,Ot=!!C.morphAttributes.normal,ie=!!C.morphAttributes.color;let re=ls;z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(re=_.toneMapping);const ue=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,oe=ue!==void 0?ue.length:0,Ct=Et.get(z),Qt=p.state.lights;if(Xt===!0&&(J===!0||x!==b)){const Rn=x===b&&z.id===S;Z.setState(z,x,Rn)}let ce=!1;z.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Qt.state.version||Ct.outputColorSpace!==nt||E.isBatchedMesh&&Ct.batching===!1||!E.isBatchedMesh&&Ct.batching===!0||E.isBatchedMesh&&Ct.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&Ct.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&Ct.instancing===!1||!E.isInstancedMesh&&Ct.instancing===!0||E.isSkinnedMesh&&Ct.skinning===!1||!E.isSkinnedMesh&&Ct.skinning===!0||E.isInstancedMesh&&Ct.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&Ct.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&Ct.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&Ct.instancingMorph===!1&&E.morphTexture!==null||Ct.envMap!==Q||z.fog===!0&&Ct.fog!==D||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==xt||Ct.vertexTangents!==ht||Ct.morphTargets!==Pt||Ct.morphNormals!==Ot||Ct.morphColors!==ie||Ct.toneMapping!==re||Ct.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,Ct.__version=z.version);let De=Ct.currentProgram;ce===!0&&(De=fi(z,T,E));let qe=!1,Ue=!1,di=!1;const Se=De.getUniforms(),Je=Ct.uniforms;if(pt.useProgram(De.program)&&(qe=!0,Ue=!0,di=!0),z.id!==S&&(S=z.id,Ue=!0),qe||b!==x){pt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Se.setValue(B,"projectionMatrix",x.projectionMatrix),Se.setValue(B,"viewMatrix",x.matrixWorldInverse);const Fn=Se.map.cameraPosition;Fn!==void 0&&Fn.setValue(B,At.setFromMatrixPosition(x.matrixWorld)),gt.logarithmicDepthBuffer&&Se.setValue(B,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Se.setValue(B,"isOrthographic",x.isOrthographicCamera===!0),b!==x&&(b=x,Ue=!0,di=!0)}if(E.isSkinnedMesh){Se.setOptional(B,E,"bindMatrix"),Se.setOptional(B,E,"bindMatrixInverse");const Rn=E.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Se.setValue(B,"boneTexture",Rn.boneTexture,It))}E.isBatchedMesh&&(Se.setOptional(B,E,"batchingTexture"),Se.setValue(B,"batchingTexture",E._matricesTexture,It),Se.setOptional(B,E,"batchingIdTexture"),Se.setValue(B,"batchingIdTexture",E._indirectTexture,It),Se.setOptional(B,E,"batchingColorTexture"),E._colorsTexture!==null&&Se.setValue(B,"batchingColorTexture",E._colorsTexture,It));const je=C.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&X.update(E,C,De),(Ue||Ct.receiveShadow!==E.receiveShadow)&&(Ct.receiveShadow=E.receiveShadow,Se.setValue(B,"receiveShadow",E.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Je.envMap.value=Q,Je.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&T.environment!==null&&(Je.envMapIntensity.value=T.environmentIntensity),Ue&&(Se.setValue(B,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&Xa(Je,di),D&&z.fog===!0&&vt.refreshFogUniforms(Je,D),vt.refreshMaterialUniforms(Je,z,it,ot,p.state.transmissionRenderTarget[x.id]),da.upload(B,ms(Ct),Je,It)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(da.upload(B,ms(Ct),Je,It),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Se.setValue(B,"center",E.center),Se.setValue(B,"modelViewMatrix",E.modelViewMatrix),Se.setValue(B,"normalMatrix",E.normalMatrix),Se.setValue(B,"modelMatrix",E.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Rn=z.uniformsGroups;for(let Fn=0,Za=Rn.length;Fn<Za;Fn++){const gs=Rn[Fn];Gt.update(gs,De),Gt.bind(gs,De)}}return De}function Xa(x,T){x.ambientLightColor.needsUpdate=T,x.lightProbe.needsUpdate=T,x.directionalLights.needsUpdate=T,x.directionalLightShadows.needsUpdate=T,x.pointLights.needsUpdate=T,x.pointLightShadows.needsUpdate=T,x.spotLights.needsUpdate=T,x.spotLightShadows.needsUpdate=T,x.rectAreaLights.needsUpdate=T,x.hemisphereLights.needsUpdate=T}function qa(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(x,T,C){const z=Et.get(x);z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Et.get(x.texture).__webglTexture=T,Et.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:C,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,T){const C=Et.get(x);C.__webglFramebuffer=T,C.__useDefaultFramebuffer=T===void 0};const $a=B.createFramebuffer();this.setRenderTarget=function(x,T=0,C=0){F=x,R=T,P=C;let z=!0,E=null,D=!1,H=!1;if(x){const Q=Et.get(x);if(Q.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(B.FRAMEBUFFER,null),z=!1;else if(Q.__webglFramebuffer===void 0)It.setupRenderTarget(x);else if(Q.__hasExternalTextures)It.rebindTextures(x,Et.get(x.texture).__webglTexture,Et.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Pt=x.depthTexture;if(Q.__boundDepthTexture!==Pt){if(Pt!==null&&Et.has(Pt)&&(x.width!==Pt.image.width||x.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(x)}}const xt=x.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(H=!0);const ht=Et.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ht[T])?E=ht[T][C]:E=ht[T],D=!0):x.samples>0&&It.useMultisampledRTT(x)===!1?E=Et.get(x).__webglMultisampledFramebuffer:Array.isArray(ht)?E=ht[C]:E=ht,O.copy(x.viewport),q.copy(x.scissor),tt=x.scissorTest}else O.copy(rt).multiplyScalar(it).floor(),q.copy(yt).multiplyScalar(it).floor(),tt=Wt;if(C!==0&&(E=$a),pt.bindFramebuffer(B.FRAMEBUFFER,E)&&z&&pt.drawBuffers(x,E),pt.viewport(O),pt.scissor(q),pt.setScissorTest(tt),D){const Q=Et.get(x.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+T,Q.__webglTexture,C)}else if(H){const Q=T;for(let xt=0;xt<x.textures.length;xt++){const ht=Et.get(x.textures[xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xt,ht.__webglTexture,C,Q)}}else if(x!==null&&C!==0){const Q=Et.get(x.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Q.__webglTexture,C)}S=-1},this.readRenderTargetPixels=function(x,T,C,z,E,D,H,nt=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Q=Et.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&H!==void 0&&(Q=Q[H]),Q){pt.bindFramebuffer(B.FRAMEBUFFER,Q);try{const xt=x.textures[nt],ht=xt.format,Pt=xt.type;if(!gt.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=x.width-z&&C>=0&&C<=x.height-E&&(x.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+nt),B.readPixels(T,C,z,E,wt.convert(ht),wt.convert(Pt),D))}finally{const xt=F!==null?Et.get(F).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(x,T,C,z,E,D,H,nt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Q=Et.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&H!==void 0&&(Q=Q[H]),Q)if(T>=0&&T<=x.width-z&&C>=0&&C<=x.height-E){pt.bindFramebuffer(B.FRAMEBUFFER,Q);const xt=x.textures[nt],ht=xt.format,Pt=xt.type;if(!gt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.bufferData(B.PIXEL_PACK_BUFFER,D.byteLength,B.STREAM_READ),x.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+nt),B.readPixels(T,C,z,E,wt.convert(ht),wt.convert(Pt),0);const ie=F!==null?Et.get(F).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,ie);const re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cd(B,re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,D),B.deleteBuffer(Ot),B.deleteSync(re),D}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,T=null,C=0){const z=Math.pow(2,-C),E=Math.floor(x.image.width*z),D=Math.floor(x.image.height*z),H=T!==null?T.x:0,nt=T!==null?T.y:0;It.setTexture2D(x,0),B.copyTexSubImage2D(B.TEXTURE_2D,C,0,0,H,nt,E,D),pt.unbindTexture()};const Ya=B.createFramebuffer(),I=B.createFramebuffer();this.copyTextureToTexture=function(x,T,C=null,z=null,E=0,D=null){D===null&&(E!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),D=E,E=0):D=0);let H,nt,Q,xt,ht,Pt,Ot,ie,re;const ue=x.isCompressedTexture?x.mipmaps[D]:x.image;if(C!==null)H=C.max.x-C.min.x,nt=C.max.y-C.min.y,Q=C.isBox3?C.max.z-C.min.z:1,xt=C.min.x,ht=C.min.y,Pt=C.isBox3?C.min.z:0;else{const je=Math.pow(2,-E);H=Math.floor(ue.width*je),nt=Math.floor(ue.height*je),x.isDataArrayTexture?Q=ue.depth:x.isData3DTexture?Q=Math.floor(ue.depth*je):Q=1,xt=0,ht=0,Pt=0}z!==null?(Ot=z.x,ie=z.y,re=z.z):(Ot=0,ie=0,re=0);const oe=wt.convert(T.format),Ct=wt.convert(T.type);let Qt;T.isData3DTexture?(It.setTexture3D(T,0),Qt=B.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(It.setTexture2DArray(T,0),Qt=B.TEXTURE_2D_ARRAY):(It.setTexture2D(T,0),Qt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,T.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,T.unpackAlignment);const ce=B.getParameter(B.UNPACK_ROW_LENGTH),De=B.getParameter(B.UNPACK_IMAGE_HEIGHT),qe=B.getParameter(B.UNPACK_SKIP_PIXELS),Ue=B.getParameter(B.UNPACK_SKIP_ROWS),di=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,xt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ht),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Pt);const Se=x.isDataArrayTexture||x.isData3DTexture,Je=T.isDataArrayTexture||T.isData3DTexture;if(x.isDepthTexture){const je=Et.get(x),Rn=Et.get(T),Fn=Et.get(je.__renderTarget),Za=Et.get(Rn.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Fn.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let gs=0;gs<Q;gs++)Se&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.get(x).__webglTexture,E,Pt+gs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,D,re+gs)),B.blitFramebuffer(xt,ht,H,nt,Ot,ie,H,nt,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(E!==0||x.isRenderTargetTexture||Et.has(x)){const je=Et.get(x),Rn=Et.get(T);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ya),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let Fn=0;Fn<Q;Fn++)Se?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.__webglTexture,E,Pt+Fn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,je.__webglTexture,E),Je?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rn.__webglTexture,D,re+Fn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rn.__webglTexture,D),E!==0?B.blitFramebuffer(xt,ht,H,nt,Ot,ie,H,nt,B.COLOR_BUFFER_BIT,B.NEAREST):Je?B.copyTexSubImage3D(Qt,D,Ot,ie,re+Fn,xt,ht,H,nt):B.copyTexSubImage2D(Qt,D,Ot,ie,xt,ht,H,nt);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Je?x.isDataTexture||x.isData3DTexture?B.texSubImage3D(Qt,D,Ot,ie,re,H,nt,Q,oe,Ct,ue.data):T.isCompressedArrayTexture?B.compressedTexSubImage3D(Qt,D,Ot,ie,re,H,nt,Q,oe,ue.data):B.texSubImage3D(Qt,D,Ot,ie,re,H,nt,Q,oe,Ct,ue):x.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,D,Ot,ie,H,nt,oe,Ct,ue.data):x.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,D,Ot,ie,ue.width,ue.height,oe,ue.data):B.texSubImage2D(B.TEXTURE_2D,D,Ot,ie,H,nt,oe,Ct,ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,ce),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),B.pixelStorei(B.UNPACK_SKIP_IMAGES,di),D===0&&T.generateMipmaps&&B.generateMipmap(Qt),pt.unbindTexture()},this.initRenderTarget=function(x){Et.get(x).__webglFramebuffer===void 0&&It.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?It.setTextureCube(x,0):x.isData3DTexture?It.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?It.setTexture2DArray(x,0):It.setTexture2D(x,0),pt.unbindTexture()},this.resetState=function(){R=0,P=0,F=null,pt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}function Pr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ke;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Bh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const g=Bh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Bh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Be(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const Ie=Math.PI*2;function xn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function hi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function vn(i,{repeat:t=!0,aniso:e=4,wrapS:n=null,wrapT:s=null,mip:r=!0}={}){const o=new nu(i);return o.colorSpace=wn,o.wrapS=n??(t?Er:un),o.wrapT=s??(t?Er:un),o.anisotropy=e,o.generateMipmaps=r,o.minFilter=r?rs:ti,o.magFilter=ti,o.needsUpdate=!0,o}function so(i,t,e,n,s,r){for(let o=-t;o<=t;o+=t)for(let a=-t;a<=t;a+=t){const c=e+o,l=n+a;c+s<0||c-s>t||l+s<0||l-s>t||r(c,l)}}function Lv(i){const e=xn(512,512),n=e.getContext("2d"),s=hi(1337);n.fillStyle="#7ea457",n.fillRect(0,0,512,512);const r=["#6a964a","#8ab15f","#96ba67","#5f8c46","#a6c273","#759d4d","#b0bd74"];for(let a=0;a<95;a++){const c=s()*512,l=s()*512,u=24+s()*70,h=r[Math.floor(s()*r.length)];n.globalAlpha=.12+s()*.12,n.fillStyle=h,so(n,512,c,l,u,(f,d)=>{n.beginPath(),n.ellipse(f,d,u,u*(.55+s()*.4),s()*Ie,0,Ie),n.fill()})}n.globalAlpha=1;const o=["#5b8644","#6f9a4e","#9bbd6c","#86ab5d","#4f7b3c","#c3cb82"];for(let a=0;a<2600;a++){const c=s()*512,l=s()*512,u=4+s()*9,h=-Math.PI/2+(s()-.5)*1.5,f=o[Math.floor(s()*o.length)];n.strokeStyle=f,n.globalAlpha=.32+s()*.34,n.lineWidth=1+s()*1.5,n.lineCap="round",so(n,512,c,l,16,(d,g)=>{n.beginPath(),n.moveTo(d,g),n.quadraticCurveTo(d+Math.cos(h)*u*.4+(s()-.5)*3,g+Math.sin(h)*u*.6,d+Math.cos(h)*u,g+Math.sin(h)*u),n.stroke()})}for(let a=0;a<180;a++){const c=s()*512,l=s()*512,u=1+s()*2.2;n.globalAlpha=.25+s()*.25,n.fillStyle=s()<.6?"#d5cf8b":"#e7e2ae",n.beginPath(),n.arc(c,l,u,0,Ie),n.fill()}return n.globalAlpha=1,vn(e,{aniso:i})}function Dv(i){const e=xn(256,256),n=e.getContext("2d"),s=hi(4242),r=n.createLinearGradient(0,0,256,0);r.addColorStop(0,"#b8976d"),r.addColorStop(.5,"#c4a37a"),r.addColorStop(1,"#b8976d"),n.fillStyle=r,n.fillRect(0,0,256,256);const o=["#a6855c","#cdae86","#b18f65","#d3b68e","#9f805b"];for(let c=0;c<80;c++){const l=s()*256,u=s()*256,h=8+s()*26;n.globalAlpha=.16+s()*.15,n.fillStyle=o[Math.floor(s()*o.length)],so(n,256,l,u,h,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*(.4+s()*.4),s()*.8,0,Ie),n.fill()})}for(let c=0;c<70;c++){const l=30+s()*196,u=s()*256,h=14+s()*40;n.globalAlpha=.12+s()*.15,n.strokeStyle=s()<.5?"#866844":"#e2c9a3",n.lineWidth=1+s()*2.4,n.lineCap="round",so(n,256,l,u,60,(f,d)=>{n.beginPath(),n.moveTo(f,d),n.lineTo(f+(s()-.5)*6,d+h),n.stroke()})}for(let c=0;c<55;c++){const l=18+s()*220,u=s()*256,h=1.5+s()*3.6;n.globalAlpha=.72,n.fillStyle=["#dfd2ba","#a49a86","#efe4cf","#8e836f"][Math.floor(s()*4)],so(n,256,l,u,8,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*.72,s()*3,0,Ie),n.fill()}),n.globalAlpha=.3,n.fillStyle="#5e5242",n.beginPath(),n.ellipse(l+1,u+h*.55,h,h*.35,0,0,Ie),n.fill()}n.globalAlpha=1,n.globalCompositeOperation="destination-in";const a=n.createLinearGradient(0,0,256,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.16,"rgba(0,0,0,0.82)"),a.addColorStop(.3,"rgba(0,0,0,1)"),a.addColorStop(.7,"rgba(0,0,0,1)"),a.addColorStop(.84,"rgba(0,0,0,0.82)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.globalCompositeOperation="source-over",vn(e,{aniso:i,wrapS:un,wrapT:Er})}function Iv(i){const e=xn(256,256),n=e.getContext("2d"),s=hi(7171);n.fillStyle="#705038",n.fillRect(0,0,256,256);for(let o=0;o<70;o++){const a=s()*256,c=s()*256,l=8+s()*22;n.globalAlpha=.22,n.fillStyle=["#5e402c","#7d5a3f","#8a6547","#634631"][Math.floor(s()*4)],n.beginPath(),n.ellipse(a,c,l,l*.55,s()*.5-.25,0,Ie),n.fill()}n.globalAlpha=1;const r=4;for(let o=0;o<r;o++){const a=(o+.5)*(256/r),c=n.createLinearGradient(0,a-32,0,a+32);c.addColorStop(0,"rgba(53,34,22,0)"),c.addColorStop(.42,"rgba(53,34,22,0.52)"),c.addColorStop(.5,"rgba(40,25,16,0.72)"),c.addColorStop(.58,"rgba(53,34,22,0.42)"),c.addColorStop(1,"rgba(53,34,22,0)"),n.fillStyle=c,n.fillRect(0,a-32,256,64);const l=n.createLinearGradient(0,a-28,0,a+28);l.addColorStop(0,"rgba(178,134,94,0)"),l.addColorStop(.5,"rgba(178,134,94,0.3)"),l.addColorStop(1,"rgba(178,134,94,0)"),n.fillStyle=l,n.fillRect(0,a-28,256,56),n.strokeStyle="rgba(48,30,19,0.55)",n.lineWidth=4,n.beginPath();for(let u=0;u<=256;u+=8){const h=a+Math.sin(u*.07+o*1.9)*3.5;u===0?n.moveTo(u,h):n.lineTo(u,h)}n.stroke()}for(let o=0;o<420;o++){const a=s()*256,c=s()*256,l=.8+s()*2.8;n.globalAlpha=.3+s()*.45,n.fillStyle=s()<.5?"#3f2a1b":s()<.8?"#9a7352":"#b08a66",n.beginPath(),n.ellipse(a,c,l,l*(.5+s()*.5),s()*3,0,Ie),n.fill()}return n.globalAlpha=1,vn(e,{aniso:i,repeat:!1,wrapS:un,wrapT:un})}function Uv(i){const e=xn(256,256),n=e.getContext("2d"),s=hi(9001);n.fillStyle="#e1cfaf",n.fillRect(0,0,256,256);for(let r=0;r<4;r++){const o=r*64;n.fillStyle=["rgba(255,246,222,0.22)","rgba(142,104,60,0.10)","rgba(255,246,222,0.1)","rgba(110,80,45,0.12)"][r],n.fillRect(o,0,64,256);for(let a=0;a<16;a++){const c=o+6+s()*52;n.strokeStyle=s()<.55?"rgba(107,76,42,0.26)":"rgba(255,247,226,0.24)",n.lineWidth=.8+s()*1.6,n.beginPath(),n.moveTo(c,0);for(let l=0;l<=256;l+=16)n.lineTo(c+Math.sin(l*.045+s()*4)*2.2,l);n.stroke()}if(s()<.6){const a=o+18+s()*28,c=30+s()*196;n.strokeStyle="rgba(96,66,36,0.35)",n.lineWidth=1.3,n.beginPath(),n.ellipse(a,c,4.5,7.5,.2,0,Ie),n.stroke(),n.beginPath(),n.ellipse(a,c,2,3.6,.2,0,Ie),n.stroke()}n.fillStyle="rgba(82,56,30,0.34)",n.fillRect(o,0,2,256),n.fillStyle="rgba(255,247,228,0.3)",n.fillRect(o+2,0,1.5,256)}return vn(e,{aniso:i})}function Nv(i){const e=xn(256,256),n=e.getContext("2d"),s=hi(2211);n.fillStyle="#b96746",n.fillRect(0,0,256,256);const r=8,o=256/r,a=42;for(let c=0;c<r;c++){const l=c*o,u=c%2===0?0:-a/2;for(let h=u;h<256+a;h+=a){const f=["#c97450","#bd6545","#d2835c","#b25a3f","#c66f4d","#cf7c55"][Math.floor(s()*6)];n.fillStyle=f,n.beginPath(),n.roundRect(h+1.5,l+1,a-3,o-3,[1,1,7,7]),n.fill(),n.fillStyle="rgba(80,44,28,0.16)",n.fillRect(h+4,l+o-8,a-8,3),n.fillStyle="rgba(255,220,180,0.2)",n.fillRect(h+5,l+4,a-10,2.5)}n.fillStyle="rgba(70,35,22,0.36)",n.fillRect(0,l+o-2.5,256,3)}return vn(e,{aniso:i})}function zv(i){const e=xn(256,256),n=e.getContext("2d"),s=hi(5555);n.fillStyle="#8d897e",n.fillRect(0,0,256,256);const r=5,o=256/r;for(let a=0;a<r;a++){const c=a*o,l=a%2===0?-10:-35;for(let u=l;u<306;u+=52+s()*10){const h=44+s()*8,f=o-8;n.fillStyle=["#b4ad9c","#a39d90","#c2b9a5","#98948a","#b9b09c","#a8a08f"][Math.floor(s()*6)],n.beginPath(),n.roundRect(u+3,c+4,h,f,9+s()*6),n.fill(),n.fillStyle="rgba(255,250,235,0.2)",n.beginPath(),n.roundRect(u+8,c+7,h-12,f*.3,6),n.fill()}}for(let a=0;a<350;a++)n.fillStyle=s()<.5?"rgba(70,68,62,0.16)":"rgba(255,250,238,0.18)",n.fillRect(s()*256,s()*256,1.5+s()*2.5,1.5+s()*2);return vn(e,{aniso:i})}function Fv(i){const e=xn(256,256),n=e.getContext("2d"),s=hi(8123);n.fillStyle="#d8c6ab",n.fillRect(0,0,256,256);const r=21,o=52,a=5;let c=0;for(let l=0;l<256+r;l+=r+a,c++){const u=c%2===0?0:-28.5;for(let h=u;h<256+o;h+=o+a)n.fillStyle=["#b86a52","#a85c47","#c47a5f","#b1614a","#cf8a6e","#9e5541"][Math.floor(s()*6)],n.beginPath(),n.roundRect(h,l,o,r,3),n.fill(),n.fillStyle="rgba(255,220,190,0.16)",n.fillRect(h+3,l+3,o-6,3)}return vn(e,{aniso:i})}function kv(i){const e=xn(256,256),n=e.getContext("2d"),s=hi(3311);n.fillStyle="#f2e6d1",n.fillRect(0,0,256,256);for(let r=0;r<55;r++){const o=s()*256,a=s()*256,c=15+s()*45;n.fillStyle=s()<.5?"rgba(212,190,155,0.16)":"rgba(255,250,238,0.3)",n.beginPath(),n.ellipse(o,a,c,c*.6,s()*3,0,Ie),n.fill()}for(let r=0;r<850;r++)n.fillStyle=s()<.5?"rgba(150,125,90,0.13)":"rgba(255,255,250,0.3)",n.fillRect(s()*256,s()*256,1+s()*2.4,1+s()*2.4);return vn(e,{aniso:i})}function Ov(i){const e=xn(128,128),n=e.getContext("2d"),s=hi(6060);n.fillStyle="#8d6b4e",n.fillRect(0,0,128,128);for(let r=0;r<46;r++){const o=s()*128,a=1.5+s()*4;n.strokeStyle=s()<.55?"rgba(68,47,32,0.45)":"rgba(190,156,116,0.36)",n.lineWidth=a,n.beginPath(),n.moveTo(o,-5);for(let c=0;c<=136;c+=12)n.lineTo(o+Math.sin(c*.08+r)*4,c);n.stroke()}return vn(e,{aniso:i})}function Bv(i){const e=xn(128,128),n=e.getContext("2d"),s=hi(6161);n.fillStyle="#e9e1d1",n.fillRect(0,0,128,128);for(let r=0;r<34;r++){const o=s()*128,a=s()*128,c=5+s()*14,l=2+s()*4;n.fillStyle="rgba(55,48,40,0.72)",n.beginPath(),n.ellipse(o,a,c,l,0,0,Ie),n.fill()}for(let r=0;r<14;r++)n.fillStyle="rgba(170,154,128,0.35)",n.fillRect(s()*128,s()*128,2+s()*3,20+s()*40);return vn(e,{aniso:i})}function Gv(i){const e=xn(64,64),n=e.getContext("2d");for(let s=0;s<4;s++)n.fillStyle=s%2===0?"#f6ecd7":"#5d8a64",n.fillRect(s*16,0,16,64);n.fillStyle="rgba(60,70,50,0.05)";for(let s=0;s<64;s+=3)n.fillRect(0,s,64,1);return vn(e,{aniso:i})}function Hv(i){const n=xn(128,128),s=n.getContext("2d"),r=hi(3030),o=["#5c8a3e","#6f9c49","#84ad56","#98bd64","#4f7c38","#a8c873"];s.lineCap="round";for(let a=0;a<13;a++){const c=64+(r()-.5)*42,l=c+(r()-.5)*78,u=8+r()*44,h=c+(l-c)*.2+(r()-.5)*16,f=128-(128-u)*.62;s.strokeStyle=o[Math.floor(r()*o.length)],s.lineWidth=3.5+r()*3.5,s.beginPath(),s.moveTo(c,132),s.quadraticCurveTo(h,f,l,u),s.stroke(),s.strokeStyle="rgba(210,230,150,0.35)",s.lineWidth=1.2,s.beginPath(),s.moveTo(c+1,124),s.quadraticCurveTo(h+1,f,l,u+3),s.stroke()}return vn(n,{aniso:i,repeat:!1,wrapS:un,wrapT:un})}function ia(i,t,e,n){const o=xn(64,96),a=o.getContext("2d");a.lineCap="round",a.strokeStyle="#5f8a48",a.lineWidth=3.2,a.beginPath(),a.moveTo(32,96),a.quadraticCurveTo(28,72,32,46),a.stroke(),a.fillStyle="#6d9850";for(const c of[-1,1])a.beginPath(),a.ellipse(32+c*10,72-(c>0?8:0),10,4.4,c*.6,0,Ie),a.fill();a.fillStyle=i;for(let c=0;c<6;c++){const l=c/6*Ie+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*11,36+Math.sin(l)*11,10,7,l,0,Ie),a.fill()}a.fillStyle=t,a.globalAlpha=.35;for(let c=0;c<6;c++){const l=c/6*Ie+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*15,36+Math.sin(l)*15,4,3,l,0,Ie),a.fill()}return a.globalAlpha=1,a.fillStyle=e,a.beginPath(),a.arc(32,36,6.5,0,Ie),a.fill(),a.fillStyle="rgba(255,255,255,0.45)",a.beginPath(),a.arc(30,34,2.4,0,Ie),a.fill(),vn(o,{aniso:n,repeat:!1,wrapS:un,wrapT:un})}function Vv(i){const e=xn(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,240,200,0.9)"),s.addColorStop(.6,"rgba(255,220,140,0.3)"),s.addColorStop(1,"rgba(255,220,140,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),vn(e,{aniso:i,repeat:!1,wrapS:un,wrapT:un})}function Uc(i){const e=xn(128,128),n=e.getContext("2d");if(n.fillStyle="rgba(20,35,24,0.24)",n.beginPath(),n.ellipse(64,118,28,6,0,0,Ie),n.fill(),n.fillStyle="#fff8e8",n.strokeStyle="#2f5135",n.lineWidth=7,n.beginPath(),n.arc(64,56,44,0,Ie),n.fill(),n.stroke(),n.strokeStyle="rgba(233,181,84,0.8)",n.lineWidth=3,n.beginPath(),n.arc(64,56,35,0,Ie),n.stroke(),i==="wheat")for(const[s,r]of[[-13,-.32],[0,0],[13,.32]]){n.save(),n.translate(64+s*.45,86),n.rotate(r),n.strokeStyle="#b38032",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-36),n.stroke();for(let o=0;o<4;o++)n.fillStyle=o%2?"#f1c45e":"#e7b247",n.strokeStyle="#b38032",n.lineWidth=2,n.beginPath(),n.ellipse(-6,-38-o*8,6,9,-.5,0,Ie),n.fill(),n.stroke(),n.beginPath(),n.ellipse(6,-41-o*8,6,9,.5,0,Ie),n.fill(),n.stroke();n.restore()}else if(i==="carrot"){n.save(),n.translate(64,62),n.strokeStyle="#5e9245",n.lineWidth=5,n.lineCap="round";for(const[s,r]of[[-.5,24],[0,30],[.5,24]])n.beginPath(),n.moveTo(0,4),n.quadraticCurveTo(Math.sin(s)*r*.5,-r*.55,Math.sin(s)*r,-r),n.stroke();n.fillStyle="#ef8b3a",n.strokeStyle="#b05a22",n.lineWidth=3.5,n.beginPath(),n.moveTo(-15,2),n.quadraticCurveTo(-14,16,0,36),n.quadraticCurveTo(14,16,15,2),n.quadraticCurveTo(0,-5,-15,2),n.fill(),n.stroke(),n.strokeStyle="rgba(160,75,25,0.6)",n.lineWidth=2.4;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(-8+s*1.2,8+s*7),n.lineTo(3+s*.8,7+s*7),n.stroke();n.restore()}else{n.fillStyle="#eb8b3c",n.strokeStyle="#a9541e",n.lineWidth=3.5;for(const[s,r,o]of[[-17,14,21],[17,14,21],[0,15,24]])n.beginPath(),n.ellipse(64+s,62,r,o,0,0,Ie),n.fill(),n.stroke();n.fillStyle="#f5a553",n.beginPath(),n.ellipse(64,60,8,21,0,0,Ie),n.fill(),n.strokeStyle="#4e7a3d",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(64,42),n.quadraticCurveTo(65,31,73,29),n.stroke()}return vn(e,{repeat:!1,mip:!1})}function Wv(i,t={}){const{width:e=512,height:n=144,bg:s="#2d4a33",fg:r="#f8efdc",accent:o="#e9b554",border:a="#e9b554"}=t,c=xn(e,n),l=c.getContext("2d");return l.fillStyle=s,l.beginPath(),l.roundRect(3,3,e-6,n-6,22),l.fill(),l.strokeStyle=a,l.lineWidth=5,l.beginPath(),l.roundRect(12,12,e-24,n-24,15),l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle=r,l.font=`600 ${n*.46}px "Fraunces Variable", Georgia, serif`,l.fillText(i[0],e/2,i[1]?n*.42:n*.52),i[1]&&(l.fillStyle=o,l.font=`800 ${n*.17}px "Nunito Variable", system-ui, sans-serif`,l.fillText(i[1].toUpperCase(),e/2,n*.74)),vn(c,{repeat:!1,mip:!1})}function Xv(){const e=xn(640,190),n=e.getContext("2d");n.fillStyle="#f6ecd8",n.beginPath(),n.roundRect(6,6,628,178,34),n.fill(),n.strokeStyle="#2f5135",n.lineWidth=8,n.beginPath(),n.roundRect(14,14,612,162,28),n.stroke(),n.textAlign="center",n.fillStyle="#2f5135",n.font='600 92px "Fraunces Variable", Georgia, serif',n.fillText("ReFarm",640/2,100),n.fillStyle="#b18036",n.font='800 24px "Nunito Variable", system-ui, sans-serif',n.fillText("GROWN WITH CARE",640/2,154),n.fillStyle="#6f9852";for(const s of[-1,1])n.save(),n.translate(640/2+s*185,72),n.rotate(s*.55),n.beginPath(),n.ellipse(0,0,24,11,0,0,Ie),n.fill(),n.restore();return vn(e,{repeat:!1,mip:!1})}function qv(i){const t=Math.min(4,i.capabilities.getMaxAnisotropy?.()||1);return{grass:Lv(t),path:Dv(t),soil:Iv(t),wood:Uv(t),roof:Nv(t),stone:zv(t),brick:Fv(t),plaster:kv(t),bark:Ov(t),barkWhite:Bv(t),awning:Gv(t),tuft:Hv(t),glow:Vv(t),flowerWhite:ia("#fffdf4","#e8e1cf","#f0bf3f",t),flowerYellow:ia("#f5cd4f","#dba73c","#b87a2a",t),flowerPink:ia("#f3a6b8","#da7f98","#f2c84a",t),flowerLilac:ia("#b9a4e3","#927cc5","#f2cc58",t)}}const ee={START:{x:.8,z:10.4},BOUNDARY_RADIUS:32.5,FIELD:{xs:[-9.3,-6.2,-3.1],zs:[1.2,4.25,7.3],frameSize:2.62},POND:{x:13.5,z:-1.2,r:4.35},INTERIOR:{x:0,z:72,floorY:.17,minX:-4.45,maxX:4.45,minZ:68.55,maxZ:75.28,entry:{x:0,z:73.7,yaw:0},exit:{x:5.5,z:-4.95,yaw:Math.PI},colliders:[{minX:-3.95,maxX:-1.62,minZ:68.5,maxZ:71.02},{minX:3.38,maxX:4.6,minZ:68.5,maxZ:72.32},{minX:-4.6,maxX:-3.98,minZ:71.32,maxZ:73.65},{minX:-3.55,maxX:-2.05,minZ:72.32,maxZ:73.5},{minX:0,maxX:1.82,minZ:70.38,maxZ:72.95},{minX:3.9,maxX:4.6,minZ:72.82,maxZ:74.28},{minX:-4.5,maxX:-3.58,minZ:74.15,maxZ:75.1}],spots:[{id:"bed",name:"Patchwork Bed",x:-2,z:70.95,radius:1.02,pos:[-3,1.02,69.85]},{id:"fire",name:"Stone Hearth",x:-2.4,z:72.25,radius:.95,pos:[-4,1.28,72.5]},{id:"radio",name:"Little Radio",x:-3.2,z:74.32,radius:.95,pos:[-3.92,1.3,74.52]},{id:"door",name:"Cottage Door",x:0,z:75.08,radius:1.02,pos:[0,1.62,75.46]},{id:"kettle",name:"Kitchen Kettle",x:2.92,z:70.35,radius:1.06,pos:[3.9,1.62,69.5]},{id:"shelf",name:"Farm Bookshelf",x:3.38,z:73.52,radius:1.06,pos:[4,1.7,73.55]}]},STAND:{x:5.4},WELL:{x:1.2,z:-2.8},BARN:{x:-10.6,z:-11.2},WINDMILL:{x:15.5,z:-18.5},GARDEN:{minX:1.2,maxX:4,minZ:-6.65,maxZ:-4.25},PATHS:[{name:"lane",width:2.3,surface:"gravel",pts:[[.95,16.2],[.8,11.4],[1.25,7.7],[2.3,4.7],[3.6,2.4],[4.75,1.45]]},{name:"cottage",width:1.9,surface:"dirt",pts:[[3.55,2.45],[4.45,.1],[5.25,-2.6],[5.55,-4.75]]},{name:"field",width:1.55,surface:"dirt",pts:[[2,5],[.4,5.05],[-1.3,4.9],[-2.2,4.3]]},{name:"pond",width:1.5,surface:"gravel",pts:[[4.75,1.45],[6.2,.85],[8,.25],[8.95,-.45]]}],STATIONS:[{id:"home",name:"Rosewood Cottage",x:5.5,z:-4.55,radius:2.35},{id:"stand",name:"Farm Stand",x:5.4,z:2.95,radius:2.55},{id:"well",name:"Old Stone Well",x:1.2,z:-2.8,radius:2.2},{id:"pond",name:"Willow Pond",x:13.5,z:-1.2,radius:6.6}]},Tn={wheat:{name:"Wheat",seedCost:4,sell:12,growTime:26,seedPack:3,color:"#e9b554",xp:8},carrot:{name:"Carrot",seedCost:6,sell:20,growTime:34,seedPack:3,color:"#ef8c3c",xp:12},pumpkin:{name:"Pumpkin",seedCost:11,sell:44,growTime:48,seedPack:2,color:"#ea8738",xp:20}},Hi={egg:{name:"Fresh Egg",sell:10,icon:"egg",tone:"egg"},wool:{name:"Fluffy Wool",sell:28,icon:"wool",tone:"wool"},feather:{name:"Soft Feather",sell:7,icon:"feather",tone:"feather"}},zn=[{id:"clucky",type:"chicken",kind:"Hen",name:"Clucky",product:"egg",color:16050127,accent:14254922,zone:{x:9.3,z:6.9,r:1.85}},{id:"nugget",type:"chicken",kind:"Hen",name:"Nugget",product:"egg",color:15185243,accent:12151615,zone:{x:9.2,z:6.8,r:1.9}},{id:"pip",type:"chicken",kind:"Hen",name:"Pip",product:"egg",color:13466448,accent:10112820,zone:{x:9.4,z:7,r:1.8}},{id:"clover",type:"sheep",kind:"Ewe",name:"Clover",product:"wool",color:15985368,accent:4931640,zone:{x:-6.1,z:11.7,r:2}},{id:"biscuit",type:"sheep",kind:"Ram",name:"Biscuit",product:"wool",color:15721421,accent:5325626,zone:{x:-4.3,z:13.2,r:1.75}},{id:"puddles",type:"duck",kind:"Duck",name:"Puddles",product:"feather",color:16249314,accent:15040826,zone:{x:11,z:-.8,r:.85}},{id:"daisy",type:"duck",kind:"Duck",name:"Daisy",product:"feather",color:15918792,accent:14513460,zone:{x:11.3,z:-1.7,r:.8}}],Vi=[{id:"bluegill",name:"Bluegill",rarity:"Common",weight:46,sell:16,xp:4,size:"Palm-sized",color:"#6fa7b8",desc:"A sunny little panfish that nibbles all afternoon."},{id:"carp",name:"Pond Carp",rarity:"Common",weight:27,sell:26,xp:6,size:"Hearty",color:"#b98a56",desc:"A golden-brown pond regular with a stubborn pull."},{id:"perch",name:"Sunny Perch",rarity:"Uncommon",weight:15,sell:44,xp:9,size:"Bright",color:"#e3ad4f",desc:"Striped in gold and quick as a wink."},{id:"koi",name:"Moon Koi",rarity:"Rare",weight:9,sell:82,xp:14,size:"Graceful",color:"#f2d7c4",desc:"A luminous koi said to bring luck to the garden."},{id:"whiskers",name:"Old Whiskers",rarity:"Legendary",weight:3,sell:190,xp:30,size:"Whiskered",color:"#7b6a5b",desc:"The pond’s legendary old catfish. Few ever see him."}],Ds=["hoe","water","wheat","carrot","pumpkin","fishing"],Bn=Math.PI*2;function Ri(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Il(i,t,e){const n=i.attributes.uv;if(!n)return i;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}class Ul{constructor(){this.buckets=new Map}add(t,e,n){let s=this.buckets.get(t);s||(s=[],this.buckets.set(t,s));let r=e.index?e.toNonIndexed():e;if(r.attributes.normal||r.computeVertexNormals(),!r.attributes.uv){const o=r.attributes.position.count;r.setAttribute("uv",new Be(new Float32Array(o*2),2))}for(const o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.morphAttributes={},r.clearGroups(),r.applyMatrix4(n),s.push(r)}build(t){let e=0;for(const[n,s]of this.buckets){if(!n||!n.isMaterial){console.warn("ReFarm: skipped a batch with a missing material");continue}const r=Pr(s,!1);if(!r){console.warn("ReFarm: could not merge a batch for",n.name||n.uuid);continue}const o=new mt(r,n);o.castShadow=!n.userData.noCast,o.receiveShadow=!n.userData.noReceive,o.matrixAutoUpdate=!1,o.updateMatrix(),t.add(o),s.forEach(a=>a.dispose()),e++}return this.buckets.clear(),e}}function $v(i,t,e,n=0,s=0,r=0,o=1,a=1,c=1){const l=new Cn(n,s,r,"YXZ");return new _e().compose(new k(i,t,e),new qn().setFromEuler(l),new k(o,a,c))}function ui(i,t,e,n,s,r,o={}){const{rx:a=0,ry:c=0,rz:l=0,sx:u=1,sy:h=1,sz:f=1,uv:d=null}=o;d&&(Array.isArray(d)?Il(e,d[0],d[1]):Il(e,d,d)),i.add(t,e,$v(n,s,r,a,c,l,u,h,f))}function W(i,t,e,n,s,r,o,a,c={}){ui(i,t,new tn(e,n,s),r,o,a,c)}function he(i,t,e,n,s,r,o,a,c={}){const l=c.seg??10;ui(i,t,new ge(e,n,s,l,1,!!c.open),r,o,a,c)}function ln(i,t,e,n,s,r,o,a={}){const c=a.seg??10;ui(i,t,new Sn(e,n,c,1,!!a.open),s,r,o,a)}function kn(i,t,e,n,s,r,o={}){ui(i,t,new $t(e,o.ws??10,o.hs??7),n,s,r,o)}function pn(i,t,e,n,s,r,o={}){ui(i,t,new ei(e,o.detail??1),n,s,r,o)}function of(i,t,e,n,s,r,o,a={}){const c=new bn(e,n),l=new Un({map:t,roughness:.62,metalness:0,transparent:!!a.transparent,side:a.doubleSide?ze:Gi}),u=new mt(c,l);return u.position.set(s,r,o),u.rotation.set(a.rx??0,a.ry??0,a.rz??0),u.receiveShadow=!0,i.add(u),u}function Gh(i,t,e,n,s,r,o={}){const{batch:a,mats:c}=i,{shutters:l=!0,flowerBox:u=!0}=o;if(W(a,c.woodCream,s+.34,.14,.18,t,e+r/2+.07,n,{uv:[1,.2]}),W(a,c.woodCream,s+.34,.14,.18,t,e-r/2-.07,n,{uv:[1,.2]}),W(a,c.woodCream,.14,r,.18,t-s/2-.07,e,n,{uv:[.2,1]}),W(a,c.woodCream,.14,r,.18,t+s/2+.07,e,n,{uv:[.2,1]}),W(a,c.glass,s,r,.06,t,e,n+.035),W(a,c.woodCream,.055,r,.08,t,e,n+.07),W(a,c.woodCream,s,.055,.08,t,e,n+.07),W(a,c.woodCream,s+.16,.07,.24,t,e-r/2-.15,n+.07),l)for(const h of[-1,1]){W(a,c.matShutter,.36,r+.14,.07,t+h*(s/2+.36),e,n+.05,{uv:[.5,1]});for(let f=-1;f<=1;f++)W(a,c.matShutterDark,.28,.045,.03,t+h*(s/2+.36),e+f*r*.28,n+.095)}if(u){W(a,c.woodDark,s+.2,.22,.28,t,e-r/2-.29,n+.2,{uv:[1,.3]}),W(a,c.soilBase,s+.12,.06,.2,t,e-r/2-.17,n+.2,{uv:[1,.25]});const h=Ri(Math.floor(t*37+e*11)),f=[c.blossomPink,c.blossomYellow,c.blossomWhite,c.blossomLilac,c.blossomRed];for(let d=0;d<6;d++){const g=t-s/2+.1+d/5*(s-.2)+(h()-.5)*.06;pn(a,c.foliageC,.11,g,e-r/2-.1+h()*.04,n+.22+(h()-.5)*.08,{detail:0,sx:1.15,sy:.8,sz:1}),pn(a,f[Math.floor(h()*f.length)],.075,g+(h()-.5)*.1,e-r/2-0+h()*.08,n+.27+(h()-.5)*.07,{detail:0})}}}function Hh(i,t,e,n,s,r,o){const{batch:a,mats:c}=i,l=e+t*.05;W(a,c.woodCream,.18,.14,r+.34,l,n+o/2+.07,s,{uv:[.2,1]}),W(a,c.woodCream,.18,.14,r+.34,l,n-o/2-.07,s,{uv:[.2,1]}),W(a,c.woodCream,.18,o,.14,l,n,s-r/2-.07,{uv:[1,.2]}),W(a,c.woodCream,.18,o,.14,l,n,s+r/2+.07,{uv:[1,.2]}),W(a,c.glass,.06,o,r,e+t*.035,n,s),W(a,c.woodCream,.08,o,.055,e+t*.07,n,s),W(a,c.woodCream,.08,.055,r,e+t*.07,n,s);for(const u of[-1,1])W(a,c.matShutter,.07,o+.14,.36,e+t*.06,n,s+u*(r/2+.36),{uv:[.5,1]});W(a,c.woodCream,.26,.08,r+.16,e+t*.1,n-o/2-.15,s)}function Yv(i){const{batch:t,mats:e,scene:n}=i,s=5.5,r=-7.2,o=-11.4,a=-9.3,c=6.4,l=3.45;W(t,e.stone,c+.34,.35,4.6,s,.175,a,{uv:[5,.8]}),W(t,e.plaster,c,3.1,4.2,s,.35+1.55,a,{uv:[3.2,1.6]});for(const _ of[-1,1]){for(const A of[-1,1])W(t,e.woodDark,.17,3.16,.17,s+_*(c/2-.02),1.9,a+A*2.08,{uv:[.25,2.6]});W(t,e.woodDark,.14,.18,4.28,s+_*(c/2+.03),l-.03,a,{uv:[.25,2.8]}),W(t,e.woodDark,.14,.16,4.28,s+_*(c/2+.03),.43,a,{uv:[.25,2.8]})}W(t,e.woodDark,c+.12,.17,.14,s,l-.03,r+.03,{uv:[3.6,.25]}),W(t,e.woodDark,c+.12,.15,.14,s,.43,r+.03,{uv:[3.6,.25]}),W(t,e.woodDark,c+.12,.17,.14,s,l-.03,o-.03,{uv:[3.6,.25]});const u=new ou;u.moveTo(-c/2,0),u.lineTo(c/2,0),u.lineTo(0,2.42),u.closePath();const h=new ka(u,{depth:.16,bevelEnabled:!1});ui(t,e.plaster,h,s,l,r-.1,{uv:[.28,.28]}),W(t,e.woodDark,.13,2.45,.1,s,l+1.18,r+.08),W(t,e.woodDark,2.9,.13,.1,s,l+.95,r+.08);for(const _ of[-1,1])W(t,e.woodDark,2.25,.11,.09,s+_*1.45,l+.42,r+.07,{rz:_*-.56});W(t,e.woodCream,.86,.08,.14,s,l+1.26,r+.1),W(t,e.woodCream,.86,.08,.14,s,l+.6,r+.1),W(t,e.woodCream,.08,.74,.14,s-.39,l+.93,r+.1),W(t,e.woodCream,.08,.74,.14,s+.39,l+.93,r+.1),W(t,e.glass,.72,.6,.06,s,l+.93,r+.11),W(t,e.woodCream,.045,.62,.08,s,l+.93,r+.15),W(t,e.woodCream,.72,.045,.08,s,l+.93,r+.15);const f=Math.atan2(2.4,3.2),d=3.95,g=d/Math.cos(f);for(const _ of[-1,1]){const A=s+_*d*.5,R=l+(3.2-d*.5)*Math.tan(f)+.11;W(t,e.roof,g,.2,5.35,A,R,a-.12,{rz:-_*f,uv:[4.2,4.4]})}W(t,e.roofRidge,.34,.16,5.42,s,l+2.42,a-.12,{uv:[.4,4]});for(const _ of[-1,1])W(t,e.woodCream,.1,.2,5.4,s+_*3.92,l-.53,a-.12);W(t,e.brick,.74,3.3,.74,7.55,5.35,-9.95,{uv:[1.1,4.2]}),W(t,e.stone,.9,.16,.9,7.55,7.04,-9.95,{uv:[1.5,.3]}),W(t,e.stone,.54,.22,.54,7.55,7.2,-9.95,{uv:[.9,.4]}),Gh(i,3.65,2,r+.06,1.08,1.02),Gh(i,7.42,2,r+.06,1.02,1.02),Hh(i,-1,s-c/2,1.95,-9.15,.95,.95),Hh(i,1,s+c/2,1.95,-9.15,.95,.95),W(t,e.woodCream,.14,2.1,.16,s-.55,1.42,r+.06,{uv:[.2,1.8]}),W(t,e.woodCream,.14,2.1,.16,s+.55,1.42,r+.06,{uv:[.2,1.8]});const v=new dn(.5,.07,6,22,Math.PI);ui(t,e.woodCream,v,s,2.33,r+.06,{uv:[2.4,.3]});const m=new de;m.name="cottage-door",m.position.set(s-.48,0,r+.03);const p=(_,A,R,P,F,S=null)=>{S&&Il(A,S[0],S[1]);const b=new mt(A,_);b.position.set(R,P,F),b.castShadow=!0,b.receiveShadow=!0,m.add(b)};p(e.matDoor,new tn(.96,1.98,.09),.48,1.34,0,[.8,1.7]),p(e.matDoor,new Cr(.48,22,0,Math.PI),.48,2.33,.05);for(const _ of[-.26,0,.26])p(e.matDoorDark,new tn(.035,1.95,.03),.48+_,1.34,.055);p(e.brass,new dn(.155,.038,6,16),.48,2.03,.07),p(e.glass,new Cr(.135,16),.48,2.03,.065),p(e.brass,new $t(.06,8,6),.82,1.38,.09),n.add(m),W(t,e.stone,1.36,.09,.55,s,.4,r+.3,{uv:[1.6,.5]}),W(t,e.wood,3.62,.2,1.55,s,.31,-6.43,{uv:[3.2,1.4]}),W(t,e.woodDark,3.7,.16,.16,s,.22,-5.68,{uv:[3.2,.2]}),W(t,e.wood,2.3,.14,.5,s,.25,-5.5,{uv:[2.2,.5]}),W(t,e.stone,2.5,.12,.5,s,.1,-5.08,{uv:[2.2,.5]});for(const _ of[-1,1]){const A=s+_*1.64;W(t,e.woodCream,.15,2.46,.15,A,1.63,-5.86,{uv:[.25,2]}),W(t,e.woodCream,.2,.12,.2,A,2.86,-5.86),W(t,e.stone,.26,.22,.26,A,.31,-5.86,{uv:[.4,.4]}),W(t,e.woodCream,.07,.08,1.35,A,1.18,-6.5),W(t,e.woodCream,.06,.06,1.35,A,.66,-6.5);for(let P=0;P<4;P++)W(t,e.woodCream,.055,.5,.055,A,.92,-6-P*.34);const R=s+_*1.2;W(t,e.woodCream,.74,.08,.07,R,1.18,-5.86),W(t,e.woodCream,.74,.06,.06,R,.66,-5.86);for(let P=0;P<3;P++)W(t,e.woodCream,.055,.5,.055,s+_*(.86+P*.3),.92,-5.86)}W(t,e.woodCream,3.62,.16,.16,s,2.84,-5.86,{uv:[3.2,.25]});for(const _ of[-1,1])W(t,e.woodCream,.14,.14,1.4,s+_*1.64,2.86,-6.52);W(t,e.roof,3.9,.13,1.9,s,3.03,-6.52,{rx:.14,uv:[3.2,1.5]}),W(t,e.woodCream,3.9,.1,.1,s,2.915,-5.59),W(t,e.woodDark,1.64,.54,.08,s,2.2,-5.86,{uv:[1.5,.5]});for(const _ of[-1,1])he(t,e.metalDark,.018,.018,.42,s+_*.62,2.7,-5.86,{seg:5});of(n,Xv(),1.56,.464,s,2.2,-5.81),W(t,e.metalDark,.06,.06,.3,6.86,2.9,r+.17),he(t,e.metalDark,.018,.018,.28,6.86,2.75,r+.3,{seg:5}),W(t,e.lantern,.2,.28,.2,6.86,2.5,r+.3),W(t,e.metalDark,.27,.06,.27,6.86,2.67,r+.3),W(t,e.metalDark,.24,.05,.24,6.86,2.34,r+.3),he(t,e.metalDark,.018,.018,.32,s-1.64,2.62,-5.62,{seg:5}),W(t,e.lantern,.2,.27,.2,s-1.64,2.36,-5.62),W(t,e.metalDark,.27,.06,.27,s-1.64,2.52,-5.62),W(t,e.metalDark,.23,.05,.23,s-1.64,2.2,-5.62);const M=Ri(1414),w=[e.foliageA,e.foliageB,e.foliageC];for(const[_,A,R,P]of[[8.95,.48,-6.85,.55],[8.45,.36,-6.55,.4],[2.05,.42,-6.9,.45]]){for(let F=0;F<4;F++)pn(t,w[F%3],P*(.7+M()*.4),_+(M()-.5)*P*1.2,A+(M()-.5)*P*.5,R+(M()-.5)*P*.9,{detail:1,sy:.85});for(let F=0;F<7;F++)pn(t,[e.blossomPink,e.blossomWhite,e.blossomLilac][F%3],.075+M()*.035,_+(M()-.5)*P*1.6,A+.15+M()*P*.7,R+.2+M()*P*.7,{detail:0})}return{smokeOrigin:new k(7.55,7.36,-9.95),porchLight:new k(5.5-1.64,2.36,-5.42),catSpot:new k(4.38,.41,-6.4),door:m}}function Zv(i){const{batch:t,mats:e}=i,n=ee.BARN.x,s=ee.BARN.z,r=6.2;W(t,e.stone,r+.34,.34,5.3,n,.17,s,{uv:[5,.8]}),W(t,e.barnRed,r,3.65,5,n,.3+1.825,s,{uv:[5.2,3.2]});for(const f of[-1,1])for(const d of[-1,1])W(t,e.woodCream,.17,3.7,.17,n+f*(r/2-.01),2.12,s+d*2.5,{uv:[.25,3]});for(const f of[s-2.53,s+2.53])W(t,e.woodCream,r+.2,.18,.12,n,3.94,f,{uv:[5,.25]});const o=new ou;o.moveTo(-r/2,0),o.lineTo(r/2,0),o.lineTo(2.55,.95),o.lineTo(1.55,1.9),o.lineTo(0,2.45),o.lineTo(-1.55,1.9),o.lineTo(-2.55,.95),o.closePath();for(const f of[s+2.43,s-2.56])ui(t,e.barnRed,new ka(o,{depth:.14,bevelEnabled:!1}),n,3.6,f,{uv:[.3,.3]});const a=[[0,2.52],[1.55,1.95],[2.8,1],[3.48,-.12]];for(const f of[-1,1])for(let d=0;d<a.length-1;d++){const[g,v]=a[d],[m,p]=a[d+1],M=(g+m)/2,w=(v+p)/2,_=m-g,A=p-v,R=Math.hypot(_,A)+(d===a.length-2?.18:.04),P=Math.atan2(A,_);W(t,e.barnRoof,R,.2,5.72,n+f*M,3.6+w+.07,s-.06,{rz:f*P,uv:[R/1.2,4.6]})}W(t,e.roofRidgeBarn,.34,.15,5.74,n,6.2,s-.06,{uv:[.4,4.6]});const c=s+2.53;W(t,e.barnDoor,1.22,2.8,.1,n-.64,1.52,c,{uv:[1.1,2.5]}),W(t,e.barnDoor,1.22,2.8,.1,n+.64,1.52,c,{uv:[1.1,2.5]});for(const f of[-1,1]){W(t,e.woodCream,.18,3.02,.16,n+f*1.36,1.62,c+.02,{uv:[.25,2.4]});const d=n+f*.64;W(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:.41}),W(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:-.41}),W(t,e.woodCream,1.22,.13,.09,d,1.52,c+.085),W(t,e.woodCream,1.22,.13,.09,d,.2,c+.085),W(t,e.woodCream,1.22,.13,.09,d,2.86,c+.085)}W(t,e.woodCream,3.02,.18,.16,n,3.12,c+.02,{uv:[3,.25]}),W(t,e.woodCream,1.12,.1,.14,n,5.75,s+2.63),W(t,e.woodCream,1.12,.1,.14,n,4.75,s+2.63),W(t,e.woodCream,.1,1,.14,n-.51,5.25,s+2.63),W(t,e.woodCream,.1,1,.14,n+.51,5.25,s+2.63),W(t,e.barnDoor,.92,.9,.08,n,5.25,s+2.64,{uv:[.8,.8]}),W(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:.79}),W(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:-.79}),W(t,e.woodDark,.16,.15,1.2,n,6.02,s+3.02),he(t,e.woodDark,.07,.07,.12,n,5.9,s+3.52,{rx:Math.PI/2,seg:8}),he(t,e.rope,.022,.022,.72,n,5.55,s+3.56,{seg:5});for(const f of[-1,1])W(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),2.26,s+.2),W(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),1.62,s+.2),W(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s-.14),W(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s+.54),W(t,e.glass,.06,.6,.62,n+f*(r/2+.04),1.94,s+.2),W(t,e.woodCream,.08,.62,.045,n+f*(r/2+.07),1.94,s+.2),W(t,e.woodCream,.08,.045,.62,n+f*(r/2+.07),1.94,s+.2);const l=n-4.15,u=s-1.1;he(t,e.stone,1.35,1.42,1.3,l,.65,u,{seg:14,uv:[4,1]}),he(t,e.silo,1.22,1.34,4.6,l,3.6,u,{seg:14,uv:[4,2]});for(let f=0;f<4;f++){const d=.95+f*1.15,g=1.34-f*.03,v=new dn(g,.055,5,18);ui(t,e.metalDark,v,l,d,u,{rx:Math.PI/2})}kn(t,e.silo,1.3,l,5.9,u,{ws:14,hs:8,sy:.72}),he(t,e.metalDark,.08,.08,.4,l,6.85,u,{seg:6});const h=[[-6.15,.3,-8.05,.15],[-5.35,.3,-8.25,-.1],[-5.8,.84,-8.15,.05]];for(const[f,d,g,v]of h){W(t,e.straw,.95,.52,.6,f,d,g,{ry:v,uv:[.9,.5]});for(const m of[-.25,.25])W(t,e.rope,.045,.54,.62,f+m,d,g,{ry:v})}}function Kv(i){const{batch:t,mats:e}=i,{x:n,z:s}=ee.WINDMILL;he(t,e.stone,1.55,1.75,2,n,1,s,{seg:12,uv:[5,.9]}),he(t,e.plaster,.86,1.44,4.35,n,4.15,s,{seg:12,uv:[5,2.4]}),he(t,e.woodDark,.94,.94,.2,n,6.38,s,{seg:12,uv:[3,.2]}),ln(t,e.roof,1.18,1.3,n,7.1,s,{seg:12,uv:[3,1.3]}),kn(t,e.brass,.12,n,7.82,s,{ws:8,hs:6}),W(t,e.matDoor,.72,1.55,.12,n,1.1,s+1.52,{uv:[.6,1.4]}),W(t,e.woodCream,.9,.12,.16,n,1.95,s+1.47),W(t,e.woodCream,.62,.7,.1,n,4.4,s+1.13,{rx:-.14}),W(t,e.glass,.5,.58,.08,n,4.4,s+1.16,{rx:-.14}),W(t,e.woodCream,.05,.6,.1,n,4.4,s+1.2,{rx:-.14}),W(t,e.woodCream,.52,.05,.1,n,4.4,s+1.2,{rx:-.14})}function Jv(i){const{batch:t,mats:e,scene:n}=i,s=ee.STAND.x,r=1.68,o=2.48;W(t,e.wood,3.1,.16,.55,s,.42,r-.45,{uv:[3,.5]}),W(t,e.wood,3.1,2.1,.12,s,1.35,r-.72,{uv:[3,2]});for(const l of[s-1.5,s+1.5])W(t,e.woodDark,.12,2.1,1.05,l,1.35,r-.25,{uv:[.2,2]});for(const l of[1.22,1.85])W(t,e.woodCream,2.86,.09,.5,s,l,r-.4,{uv:[3,.5]});W(t,e.woodCream,3.32,.9,.16,s,.55,o-.12,{uv:[3.2,.9]}),W(t,e.woodDark,3.46,.11,.68,s,1.04,o-.2,{uv:[3.2,.6]});for(const l of[-1,1])W(t,e.woodCream,.16,.9,.75,s+l*1.58,.55,o-.55,{uv:[.9,.8]});for(let l=0;l<5;l++)W(t,e.wood,.05,.78,.05,s-1.3+l*.65,.55,o-.03,{uv:[.1,.8]});for(const l of[-1,1])W(t,e.woodDark,.14,2.72,.14,s+l*1.64,1.36,o-.02,{uv:[.2,2.4]}),W(t,e.woodDark,.14,3.05,.14,s+l*1.64,1.52,r-.72,{uv:[.2,2.6]});W(t,e.woodDark,3.48,.13,.13,s,2.63,o-.02),W(t,e.woodDark,3.48,.13,.13,s,3.02,r-.72),W(t,e.awning,3.88,.075,2.12,s,2.86,r+.22,{rx:.13,uv:[3.4,1.7]}),W(t,e.woodDark,3.92,.07,.08,s,2.7,o+.34);for(let l=0;l<10;l++){const u=s-1.78+l*.395;W(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.38,.26,.045,u,2.58,o+.265),he(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.19,.19,.045,u,2.45,o+.265,{rx:Math.PI/2,seg:10,open:!1})}W(t,e.woodDark,1.86,.48,.07,s,2.16,o+.19,{uv:[1.8,.4]});for(const l of[-1,1])he(t,e.metalDark,.018,.018,.25,s+l*.68,2.5,o+.19,{seg:5});of(n,Wv(["FARM STAND","fresh from the field"],{width:560,height:150,bg:"#2f5135",fg:"#f8efdc",accent:"#e9b554",border:"#e9b554"}),1.78,.477,s,2.16,o+.23);const a=1.16,c=o-.2;for(const[l,u]of[[s-1.08,"pumpkin"],[s-.32,"carrot"],[s+.46,"greens"],[s+1.16,"pumpkin"]]){W(t,e.wood,.62,.16,.48,l,a,c,{uv:[.6,.4]}),W(t,e.woodDark,.62,.1,.045,l,a+.04,c+.225),W(t,e.woodDark,.62,.1,.045,l,a+.04,c-.225);const h=Ri(Math.floor(l*100)+7);if(u==="pumpkin")for(const f of[-.14,.15])kn(t,e.producePumpkin,.14,l+f,a+.2,c+(h()-.5)*.1,{ws:8,hs:6,sy:.82}),he(t,e.stemGreen,.02,.028,.08,l+f+.01,a+.32,c,{seg:5,rz:.2});else if(u==="carrot")for(let f=0;f<6;f++)ln(t,e.produceCarrot,.055,.34,l-.2+f*.08,a+.24,c+(f%2?.07:-.05),{rx:.25+(h()-.5)*.2,rz:.2+(h()-.5)*.3,seg:6}),ln(t,e.stemGreen,.05,.16,l-.2+f*.08,a+.44,c+(f%2?.04:-.08),{rx:.25,rz:.2,seg:5});else for(let f=0;f<6;f++)pn(t,f%2?e.produceApple:e.produceGreen,.105,l-.18+f%3*.18,a+.19+Math.floor(f/3)*.11,c+(h()-.5)*.14,{detail:1})}for(let l=0;l<4;l++){const u=s-1.05+l*.7;he(t,e.jarGlass,.1,.11,.22,u,1.36,r-.38,{seg:9}),he(t,e.woodDark,.11,.11,.04,u,1.49,r-.38,{seg:9}),he(t,e.producePumpkin,.085,.085,.12,u,1.33,r-.38,{seg:8})}W(t,e.wood,.8,.55,.7,7.55,.3,1.85,{ry:.2,uv:[.8,.5]}),W(t,e.wood,.7,.5,.62,7.52,.84,1.83,{ry:-.1,uv:[.7,.5]}),kn(t,e.producePumpkin,.27,7.5,1.28,1.83,{ws:9,hs:7,sy:.8}),he(t,e.stemGreen,.035,.045,.14,7.52,1.52,1.83,{rz:.2,seg:5});for(const l of[-1,1])W(t,e.lantern,.17,.23,.17,s+l*1.64,2.3,o+.12),W(t,e.metalDark,.23,.05,.23,s+l*1.64,2.44,o+.12),W(t,e.metalDark,.2,.05,.2,s+l*1.64,2.17,o+.12);return{lightPos:new k(s,2.28,o+.35)}}function jv(i){const{batch:t,mats:e}=i,{x:n,z:s}=ee.WELL;he(t,e.stone,1,1.08,.9,n,.45,s,{seg:12,uv:[4,.8]}),he(t,e.woodDark,1.08,1.12,.12,n,.92,s,{seg:12,uv:[4,.2]}),he(t,e.wellWater,.76,.76,.05,n,.94,s,{seg:14});for(let a=0;a<8;a++){const c=a/8*Bn+.2;W(t,e.stone,.34,.16,.3,n+Math.cos(c)*.87,1.03,s+Math.sin(c)*.87,{ry:-c+Math.PI/4,uv:[.5,.25]})}for(const a of[-1,1])W(t,e.woodDark,.14,2.15,.14,n+a*.98,1.08,s,{uv:[.2,2]});W(t,e.wood,2.1,.13,.13,n,2.14,s,{uv:[2,.2]}),he(t,e.woodDark,.09,.09,1.72,n,1.62,s,{rz:Math.PI/2,seg:8}),he(t,e.rope,.48,.48,.1,n,1.62,s,{rz:Math.PI/2,seg:10,open:!1}),he(t,e.rope,.02,.02,.62,n+.14,1.28,s,{seg:5}),he(t,e.wood,.19,.15,.29,n+.14,.83,s,{seg:9}),he(t,e.metalDark,.2,.2,.045,n+.14,.93,s,{seg:9});for(const a of[-1,1])W(t,e.roof,1.26,.12,1.72,n+a*.43,2.46,s,{rz:-a*.72,uv:[1.3,1.5]});W(t,e.roofRidge,.16,.13,1.75,n,2.87,s,{uv:[.2,1.5]});const r=new dn(.19,.022,5,12,Math.PI);ui(t,e.metalDark,r,n+.14,.98,s,{uv:[1,.2]});const o=Ri(8282);for(let a=0;a<8;a++){const c=o()*Bn,l=1.2+o()*.28;he(t,e.stemGreen,.016,.02,.22,n+Math.cos(c)*l,.11,s+Math.sin(c)*l,{seg:4}),pn(t,a%2?e.blossomWhite:e.blossomYellow,.065,n+Math.cos(c)*l,.25,s+Math.sin(c)*l,{detail:0})}}function Qv(i){const{batch:t,mats:e}=i,{minX:n,maxX:s,minZ:r,maxZ:o}=ee.GARDEN,a=Ri(2626);W(t,e.gardenSoil,2.26,.14,1.95,(n+s)/2,.09,(r+o)/2,{uv:[1,1]}),W(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,r+.24,{uv:[2.2,.15]}),W(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,o-.24,{uv:[2.2,.15]}),W(t,e.woodDark,.09,.13,1.85,n+.25,.1,(r+o)/2,{uv:[.15,1.8]}),W(t,e.woodDark,.09,.13,1.85,s-.25,.1,(r+o)/2,{uv:[.15,1.8]});const c=(d,g,v)=>{W(t,e.fence,v?.065:.04,.62,v?.04:.065,d,.42,g,{uv:[.08,.6]}),W(t,e.fence,v?.075:.04,.075,v?.04:.075,d,.76,g,{rz:Math.PI/4})},l=d=>{for(let g=n+.16;g<=s-.14;g+=.235)c(g,d,!0);W(t,e.fence,s-n,.065,.045,(n+s)/2,.26,d),W(t,e.fence,s-n,.065,.045,(n+s)/2,.58,d)},u=d=>{for(let g=r+.16;g<=o-.14;g+=.235)c(d,g,!1);W(t,e.fence,.045,.065,o-r,d,.26,(r+o)/2),W(t,e.fence,.045,.065,o-r,d,.58,(r+o)/2)};l(r),l(o),u(n),u(s);for(const d of[n,s])for(const g of[r,o])W(t,e.fence,.12,.88,.12,d,.44,g,{uv:[.15,.9]}),kn(t,e.fence,.09,d,.92,g,{ws:8,hs:6});W(t,e.stone,.55,.06,.42,3.62,.06,o+.35,{uv:[.8,.6]});const h=(d,g,v,m,p)=>{he(t,e.stemGreen,.038,.055,v,d,v/2+.1,g,{rz:m,seg:6});const M=d+Math.sin(m)*v*-.96,w=.1+v*.97;for(const[P,F,S]of[[-1,.42,1],[1,.62,-1],[-1,.78,1]])kn(t,e.foliageC,.2*S,M+P*.28,.1+v*F-.1,g+.06,{ws:8,hs:5,rz:P*.45,sy:.22,sz:.8});const _=M,A=w,R=g+.03;kn(t,e.sunflowerCenter,.23,_,A,R,{ws:12,hs:8,sz:.28});for(let P=0;P<14;P++){const F=P/14*Bn,S=_+Math.cos(F)*.38,b=A+Math.sin(F)*.38;kn(t,e.sunflowerPetal,.16,S,b,R-.02,{ws:8,hs:5,rz:F,sx:.52,sy:1,sz:.16})}for(let P=0;P<9;P++){const F=P/9*Bn+.2;kn(t,e.sunflowerPetalDark,.13,_+Math.cos(F)*.27,A+Math.sin(F)*.27,R+.03,{ws:7,hs:4,rz:F,sx:.5,sy:.86,sz:.14})}};h(3.35,-6.12,1.72,-.07),h(3.56,-5.62,1.4,.08),h(1.72,-6.02,1.32,-.06);const f=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac,e.blossomRed];for(let d=0;d<34;d++){const g=n+.55+a()*(s-n-1.1),v=r+.5+a()*(o-r-1);if(Math.hypot(g-3.4,v+5.9)<.35)continue;const m=.24+a()*.3;he(t,e.stemGreen,.018,.024,m,g,.14+m/2,v,{seg:4,rz:(a()-.5)*.25}),pn(t,e.foliageB,.13+a()*.07,g+(a()-.5)*.1,.22,v,{detail:1,sy:.75}),pn(t,f[Math.floor(a()*f.length)],.075+a()*.045,g+(a()-.5)*.08,.14+m,v+(a()-.5)*.08,{detail:0})}}function t2(i){const{batch:t,mats:e}=i,n=Ri(3131);for(let o=0;o<6;o++){const a=-11.85+o*2.02;W(t,e.fenceRustic,.16,1.08,.16,a,.52,-.64,{rz:(o%2?1:-1)*.025,uv:[.2,1]}),ln(t,e.fenceRustic,.11,.16,a,1.12,-.64,{rz:(o%2?-1:1)*.04,seg:4})}W(t,e.fenceRustic,10.25,.11,.09,-6.85,.44,-.59,{rz:.012,uv:[6,.12]}),W(t,e.fenceRustic,10.25,.11,.09,-6.85,.86,-.6,{rz:-.014,uv:[6,.12]});for(let o=0;o<6;o++){const a=-.64+o*1.92;W(t,e.fenceRustic,.16,1.1,.16,-11.86,.53,a,{rz:(o%2?-1:1)*.028,uv:[.2,1]}),ln(t,e.fenceRustic,.11,.16,-11.86,1.14,a,{seg:4})}for(const[o,a]of[[.44,.01],[.88,-.012]])W(t,e.fenceRustic,10.2,.11,.09,-11.8,o,4.25,{ry:Math.PI/2,rz:a,uv:[6,.12]});const s=-11.65,r=.35;W(t,e.woodDark,.12,2.55,.12,s,1.27,r,{uv:[.2,2.4]}),W(t,e.woodDark,1.95,.1,.09,s,1.84,r+.08,{rz:.04}),W(t,e.scarecrowShirt,.72,.74,.34,s,1.62,r+.04,{rz:.02,uv:[.7,.7]});for(const o of[-1,1])W(t,e.scarecrowShirt,.56,.24,.24,s+o*.56,1.8,r+.08,{rz:o*.08,uv:[.5,.25]}),ln(t,e.straw,.11,.34,s+o*.98,1.82,r+.08,{rz:-o*Math.PI/2,seg:6});W(t,e.scarecrowDenim,.44,.36,.36,s,1.36,r+.04,{uv:[.5,.4]}),W(t,e.straw,.2,.2,.03,s+.16,1.66,r+.22,{rz:.2}),W(t,e.straw,.16,.16,.03,s-.18,1.52,r+.22,{rz:-.2}),kn(t,e.burlap,.32,s,2.25,r+.08,{ws:12,hs:9,sy:1.05}),kn(t,e.ink,.045,s-.11,2.31,r+.36,{ws:6,hs:5}),kn(t,e.ink,.045,s+.11,2.31,r+.36,{ws:6,hs:5}),W(t,e.strawDark,.22,.045,.04,s,2.13,r+.37,{rz:.08}),W(t,e.ink,.06,.03,.03,s-.07,2.15,r+.38,{rz:.5}),W(t,e.ink,.06,.03,.03,s+.07,2.15,r+.38,{rz:-.5}),he(t,e.straw,.52,.56,.055,s,2.5,r+.08,{seg:14,rx:.06,rz:-.05}),ln(t,e.straw,.3,.42,s,2.73,r+.08,{seg:12,rx:.06,rz:-.06}),he(t,e.scarecrowDenim,.31,.31,.07,s,2.58,r+.08,{seg:12,rx:.06,rz:-.05});for(let o=0;o<5;o++)ln(t,e.straw,.06,.26,s-.24+o*.12,1.25,r+.1,{rx:Math.PI+(n()-.5)*.5,seg:5})}function Nc(i,t,e,n,s,r,o={}){const{batch:a,mats:c,heightAt:l}=i,u=(l?l(t,e):0)+(o.yOffset??0),h=Ri(r*131+7),f=s==="pine"?2.5:s==="birch"?3.1:2.9;if(s==="pine"){he(a,c.bark,.17*n,.32*n,f*n,t,u+f*n*.5,e,{seg:7,uv:[1,2]});const d=4;for(let g=0;g<d;g++){const v=(1.75-g*.34)*n,m=(2.3-g*.18)*n,p=u+(2.25+g*1.02)*n;ln(a,g%2?c.foliagePine:c.foliagePine2,v,m,t,p,e,{seg:8,ry:h()*Bn})}}else{const d=s==="birch"?c.barkBirch:c.bark;he(a,d,.2*n,.42*n,f*n,t,u+f*n*.5,e,{seg:8,uv:s==="birch"?[1,2.2]:[1.5,2]}),ln(a,d,.55*n,.5*n,t,u+.2*n,e,{seg:8,ry:h()*3}),s==="oak"&&(he(a,c.bark,.1*n,.2*n,1.7*n,t+.52*n,u+3.2*n,e+.1*n,{rz:-.8,seg:6}),he(a,c.bark,.08*n,.17*n,1.5*n,t-.45*n,u+3.5*n,e-.18*n,{rz:.72,seg:6}));const g=s==="birch"?[c.foliageLight,c.foliageWarm,c.foliageC]:[c.foliageA,c.foliageB,c.foliageC,c.foliageB,c.foliageWarm],v=s==="birch"?6:8,m=s==="birch"?3.5:3.7,p=s==="birch"?.95:1.45;for(let M=0;M<v;M++){const w=M/v*Bn+h()*.9,_=(M===0?0:(.45+h()*.65)*p)*n,A=(M===0?1.9:1.1+h()*.62)*n*(s==="birch"?.88:1),R=u+(M===0?m+1.75:m+h()*1.85)*n;pn(a,g[Math.floor(h()*g.length)],A,t+Math.cos(w)*_,R,e+Math.sin(w)*_,{detail:1,ry:h()*Bn,sx:1.06+h()*.14,sy:.8+h()*.2,sz:1+h()*.14})}}}function e2(i){const t=[[-15.9,3.4,1.28,"oak",11],[-14.7,-4.6,1.08,"birch",17],[-2.6,-15.6,1.32,"oak",23],[11.3,8.6,1.16,"oak",31],[18.4,6.6,1.24,"birch",37],[.7,-18.2,1.1,"oak",41],[-18.2,11.4,1.24,"oak",53],[9.9,13.8,1.05,"oak",59],[-13.2,14.5,1.12,"birch",61],[17,14.6,1.18,"oak",67],[22.4,-9.6,1.3,"oak",71],[-6,17.8,1.2,"oak",73],[-4.8,-21.5,1.38,"pine",79],[7.6,-22.8,1.4,"pine",83],[22,-18.3,1.25,"pine",89],[-21.5,-12.5,1.42,"oak",97]];for(const[n,s,r,o,a]of t)Nc(i,n,s,r,o,a);i.heroTrees=t;const e=Ri(424242);for(let n=0;n<54;n++){const s=n/54*Bn+e()*.08,r=35.5+e()*12,o=Math.cos(s)*r,a=Math.sin(s)*r,c=e()<.42?"pine":e()<.85?"oak":"birch";Nc(i,o,a,(c==="pine"?1.35:1.25)+e()*.55,c,500+n)}for(let n=0;n<36;n++){const s=n/36*Bn+e()*.15+.05,r=52+e()*14;Nc(i,Math.cos(s)*r,Math.sin(s)*r,1.5+e()*.6,e()<.55?"pine":"oak",900+n)}}function n2(i){const{batch:t,mats:e}=i,n=Ri(717171),s=[e.foliageA,e.foliageB,e.foliageC,e.foliageDark],r=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac],o=[[-13,.7,.8],[-13.2,8.6,.75],[-7.6,-7.5,.8],[-14.9,-8.2,1],[10.6,-7.2,.8],[9.9,3.9,.6],[3.3,-4,.55],[-1.5,-.8,.55],[17.8,2,.85],[9.5,-4.9,.6],[-12.7,12.3,.8],[5,13,.7],[-1.9,12.4,.65],[14.4,11.5,.85],[-18.6,-1.2,.9],[20.8,2.8,.9],[1.4,-13.6,.7],[-7,-16.2,.9],[9.8,-13.2,.7],[-2.9,-8.4,.6]];for(const[c,l,u]of o){const h=i.heightAt(c,l),f=3+Math.floor(n()*3);for(let d=0;d<f;d++){const g=(.42+n()*.32)*u*1.25;pn(t,s[Math.floor(n()*s.length)],g,c+(n()-.5)*u*1.3,h+g*.6,l+(n()-.5)*u*1.1,{detail:1,sy:.85+n()*.15,ry:n()*3})}if(n()<.65)for(let d=0;d<5;d++)pn(t,r[Math.floor(n()*r.length)],.075+n()*.03,c+(n()-.5)*u*1.5,h+.45*u+n()*.35,l+u*.35+n()*.3*u,{detail:0})}const a=[e.rock,e.rockLight,e.rockDark];for(let c=0;c<46;c++){let l=0,u=0,h=!1;for(let g=0;g<20&&!h;g++){const v=n()*Bn,m=6+Math.sqrt(n())*32;l=Math.cos(v)*m,u=Math.sin(v)*m,h=i.isFreeGround(l,u,1)}if(!h)continue;const f=i.heightAt(l,u),d=.22+n()*.5;pn(t,a[Math.floor(n()*a.length)],d,l,f+d*.42,u,{detail:0,sy:.6+n()*.3,sx:.85+n()*.5,ry:n()*Bn,rz:(n()-.5)*.4})}}function i2(i){const{batch:t,mats:e,heightAt:n}=i,s=Ri(999111);[[-115,-110,34,38,30],[-62,-150,42,48,36],[-12,-128,26,30,26],[48,-155,48,54,40],[96,-118,36,42,32],[135,-50,32,36,30],[-150,-40,30,34,28],[-88,-190,50,62,42],[12,-200,44,50,38],[112,-190,52,58,44],[160,20,34,38,32],[-170,40,38,40,34],[-90,140,34,38,32],[135,100,30,34,30]].forEach(([o,a,c,l,u],h)=>{const f=n(o,a)-4;ln(t,h%2?e.mountainFar:e.mountain,c,l,o,f+l/2,a,{seg:6+h%3,ry:s()*Bn,sz:u/c}),(h===1||h===3||h===7)&&ln(t,e.snow,c*.3,l*.26,o,f+l*.9,a,{seg:6,ry:s()*Bn,sz:u/c})})}function s2(i){const{batch:t,mats:e}=i;W(t,e.woodDark,.12,1.15,.12,2.08,.57,5.62,{rz:-.04}),W(t,e.mailbox,.34,.28,.58,2.08,1.22,5.62,{uv:[.4,.3]}),he(t,e.mailbox,.17,.17,.58,2.08,1.36,5.62,{rx:Math.PI/2,seg:10,open:!1}),W(t,e.terracotta,.06,.25,.06,2.28,1.46,5.5),W(t,e.terracotta,.16,.1,.05,2.36,1.55,5.5);for(const[r,o,a]of[[4.18,-5.15,1],[6.95,-5.2,.85]]){ln(t,e.terracotta,.28*a,.46*a,r,.23*a+.06,o,{seg:9}),he(t,e.terracotta,.31*a,.31*a,.08,r,.46*a+.06,o,{seg:9});for(let c=0;c<4;c++){const l=c/4*Bn+.4;pn(t,c%2?e.foliageB:e.foliageC,.17*a,r+Math.cos(l)*.14*a,.66*a+.06,o+Math.sin(l)*.14*a,{detail:1,sy:.9}),pn(t,c%2?e.blossomPink:e.blossomYellow,.08*a,r+Math.cos(l)*.2*a,.82*a+.06,o+Math.sin(l)*.2*a,{detail:0})}}const n=-1.25,s=9.15;W(t,e.wood,.85,.3,.56,n,.55,s,{rx:.16,uv:[.8,.5]}),W(t,e.metalDark,.95,.07,.66,n,.42,s,{rx:.14}),he(t,e.metalDark,.27,.27,.1,n+.15,.27,s+.5,{rz:Math.PI/2,seg:12}),W(t,e.woodDark,.08,.08,1.15,n-.55,.66,s-.42,{rx:-.42}),W(t,e.woodDark,.08,.08,.05,n-.55,.88,s-.95,{rx:0});for(let r=0;r<4;r++)ln(t,e.produceCarrot,.075,.34,n-.22+r*.15,.72,s+(r%2?.08:-.07),{rx:.5,rz:1.1+r*.15,seg:6});W(t,e.wood,1.6,.1,.45,9.8,.48,-1.35,{ry:.35,uv:[1.5,.4]}),W(t,e.wood,1.6,.42,.09,10.05,.8,-1.62,{ry:.35,rx:-.16,uv:[1.5,.4]});for(const r of[-1,1])W(t,e.woodDark,.11,.46,.42,9.8+r*.62,.25,-1.35-r*.22,{ry:.35,uv:[.2,.5]}),W(t,e.woodDark,.1,1,.1,10.05+r*.62,.5,-1.62-r*.22,{ry:.35,rx:-.16,uv:[.2,.9]});he(t,e.woodDark,.075,.1,2.65,2.82,1.32,4.15,{seg:8,uv:[.2,2.4]}),W(t,e.woodDark,.62,.08,.08,2.56,2.56,4.15),he(t,e.metalDark,.014,.014,.22,2.32,2.42,4.15,{seg:5}),W(t,e.lantern,.19,.26,.19,2.32,2.22,4.15),W(t,e.metalDark,.27,.055,.27,2.32,2.38,4.15),W(t,e.metalDark,.23,.05,.23,2.32,2.06,4.15),W(t,e.wood,.9,.16,.5,-1.38,.08,4.35,{uv:[.9,.5]}),W(t,e.woodCream,.7,.2,.7,.75,.68,-5.55,{uv:[.8,.25]}),W(t,e.wood,.58,.42,.58,.75,.95,-5.55,{uv:[.7,.5]}),W(t,e.woodCream,.66,.14,.66,.75,1.21,-5.55,{uv:[.8,.2]}),ln(t,e.beehiveRoof,.52,.32,.75,1.43,-5.55,{seg:4,ry:Math.PI/4});for(const r of[-1,1])W(t,e.woodDark,.08,.55,.08,.75+r*.28,.3,-5.55);W(t,e.ink,.16,.05,.03,.75,.86,-5.25)}const zc={wheat:1.5,carrot:1.12,pumpkin:1.08};function wi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Vh=new k,Wh=new qn,Xh=new Cn,qh=new k;function Dn(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,c=1,l=1){return Xh.set(s,r,o,"YXZ"),Wh.setFromEuler(Xh),Vh.set(t,e,n),qh.set(a,c,l),i.applyMatrix4(new _e().compose(Vh,Wh,qh)),i}function In(i,t){const e=i.index?i.toNonIndexed():i,n=new Nt(t),s=e.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=n.r,r[o*3+1]=n.g,r[o*3+2]=n.b;return e.setAttribute("color",new Be(r,3)),e}function bi(i){const t=i.filter(Boolean),e=Pr(t,!1);return e?(t.forEach(n=>n.dispose()),e):(console.warn("ReFarm: crop geometry merge failed"),t[0])}function hn(i,t,e,n,s,r,o=0,a=0,c=.06,l=0){const u=new bn(t,i,1,3),h=u.attributes.position;for(let f=0;f<h.count;f++){const g=(h.getY(f)+i/2)/i;h.setX(f,h.getX(f)*(1-.86*g)+c*g*g)}return u.translate(0,i/2,0),Dn(u,n,s,r,l,o,a),In(u,e)}function r2(){const i=[];{const t=wi(101),e=[],n=["#7ba94c","#90bd5b","#6d9d44","#a2c96b"];for(let s=0;s<4;s++)for(let r=0;r<4;r++){const o=-.82+r*.55+(t()-.5)*.18,a=-.78+s*.52+(t()-.5)*.18,c=.15+t()*.11,l=n[Math.floor(t()*n.length)];e.push(hn(c,.07,l,o,0,a,t()*6.28,.45+t()*.35,.03+t()*.04)),e.push(hn(c*.85,.06,l,o,0,a,t()*6.28,-(.4+t()*.4),-(.02+t()*.04))),t()<.55&&e.push(hn(c*.65,.055,"#a8cd70",o+.05,0,a-.03,t()*6.28,.15,.03))}i.push(bi(e))}{const t=wi(202),e=[],n=["#7fa54a","#8fb658","#6f9942","#9bc15f"],s=["#8ab556","#77a449","#9dc565"];for(let r=0;r<4;r++)for(let o=0;o<5;o++){const a=-.84+o*.42+(t()-.5)*.14,c=-.78+r*.52+(t()-.5)*.14,l=.52+t()*.2,u=(t()-.5)*.22;e.push(hn(l,.06,n[Math.floor(t()*n.length)],a,0,c,t()*6.28,u,(t()-.5)*.08)),e.push(hn(.34+t()*.1,.07,s[Math.floor(t()*s.length)],a,l*.18,c,t()*6.28,.55+t()*.35,.08)),e.push(hn(.3+t()*.1,.065,s[Math.floor(t()*s.length)],a,l*.34,c,t()*6.28,-(.55+t()*.35),-.08))}i.push(bi(e))}{const t=wi(303),e=[],n=["#c9a04b","#d4b05a","#bd9442"],s=["#edbf58","#f4cd6d","#e7b34b","#f0c45f"],r=["#d8b762","#c9a34e","#e3c06b"];for(let o=0;o<4;o++)for(let a=0;a<5;a++){const c=-.85+a*.425+(t()-.5)*.15,l=-.8+o*.53+(t()-.5)*.15,u=.74+t()*.16,h=(t()-.5)*.28,f=t()*6.28;e.push(hn(u,.06,n[Math.floor(t()*n.length)],c,0,l,f,h,(t()-.5)*.08)),e.push(hn(.32+t()*.1,.07,r[Math.floor(t()*r.length)],c,u*.26,l,t()*6.28,.5+t()*.4,.09)),e.push(hn(.28+t()*.08,.065,r[Math.floor(t()*r.length)],c,u*.46,l,t()*6.28,-(.5+t()*.4),-.08));const d=c+Math.sin(h)*u*.86,g=u*.97,v=new $t(1,6,5);v.scale(.082,.215,.082),Dn(v,d,g,l,0,f,h*1.35),e.push(In(v,s[Math.floor(t()*s.length)]));for(let m=0;m<2;m++){const p=new $t(1,5,4);p.scale(.055,.11,.055),Dn(p,d+Math.cos(f+m*1.5)*.055,g-.11-m*.08,l+Math.sin(f+m*1.5)*.055,0,f,h*1.35+(m?.25:-.25)),e.push(In(p,s[Math.floor(t()*s.length)]))}}i.push(bi(e))}return i}function o2(){const i=[],n=(s,r,o)=>[-.68+o*.68+(s()-.5)*.2,-.68+r*.46+(s()-.5)*.16];{const s=wi(404),r=[],o=["#73a047","#88b558","#63903e","#9bc466"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=3;for(let f=0;f<h;f++){const d=.16+s()*.12;r.push(hn(d,.06,o[Math.floor(s()*o.length)],l+(s()-.5)*.08,0,u+(s()-.5)*.08,f/h*6.28+s(),.35+s()*.4,.04+s()*.03))}}i.push(bi(r))}{const s=wi(505),r=[],o=["#5f9845","#75aa52","#8dbb61","#538a3b"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new $t(1,7,5);h.scale(.115,.085,.115),Dn(h,l,.09,u,0,s()*6.28,0),r.push(In(h,s()<.5?"#eb8a3b":"#f09440"));for(let f=0;f<4;f++){const d=.28+s()*.14;r.push(hn(d,.095,o[Math.floor(s()*o.length)],l,.04,u,f/4*6.28+s()*.5,.4+s()*.4,.07))}}i.push(bi(r))}{const s=wi(606),r=[],o=["#4f8a3c","#639c47","#79ae54","#8bc063","#477e36"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new $t(1,8,6);h.scale(.155,.12,.155),Dn(h,l,.12,u,(s()-.5)*.25,s()*6.28,(s()-.5)*.25),r.push(In(h,s()<.45?"#ee8a38":s()<.8?"#f39845":"#e67e31"));const f=new ge(.17,.2,.035,8);Dn(f,l,.04,u),r.push(In(f,"#5a3f2b"));for(let d=0;d<6;d++){const g=.38+s()*.2;r.push(hn(g,.105,o[Math.floor(s()*o.length)],l+(s()-.5)*.06,.07,u+(s()-.5)*.06,d/6*6.28+s()*.5,.38+s()*.42,.07+s()*.04))}}i.push(bi(r))}return i}function a2(){const i=[],t=[[-.55,.45],[.5,.38],[.05,-.5],[-.58,-.45],[.62,-.35]],e=(n,s,r,o,a,c=.07)=>{const l=new $t(1,7,4);l.scale(o,.032,o*.82),Dn(l,s,c,r,0,0,0),n.push(In(l,a))};{const n=wi(707),s=[],r=["#5b8d45","#6b9b4f","#7eaa5c"];for(const[o,a]of t){e(s,o+.1,a,.25+n()*.08,r[Math.floor(n()*r.length)]),e(s,o-.16,a+.08,.2+n()*.06,r[Math.floor(n()*r.length)],.085);for(let c=0;c<2;c++)s.push(hn(.12+n()*.08,.075,"#96bf63",o+(n()-.5)*.2,.05,a+(n()-.5)*.2,n()*6.28,(n()-.5)*.7,.04))}i.push(bi(s))}{const n=wi(808),s=[],r=["#568942","#67984d","#7aa75a","#4d7e3b"];for(let o=0;o<4;o++){const a=new dn(.42+n()*.28,.028,5,10,Math.PI*(.65+n()*.35));Dn(a,-.55+o*.38,.085,o%2?.2:-.18,Math.PI/2,n()*3+o,0),s.push(In(a,"#5d8f45"))}for(const[o,a]of t)if(e(s,o,a,.34+n()*.08,r[Math.floor(n()*r.length)],.09),e(s,o+.25*(n()-.3),a-.22,.27+n()*.07,r[Math.floor(n()*r.length)],.11),n()<.72){const c=new $t(1,6,4);c.scale(.095,.07,.095),Dn(c,o-.15+n()*.3,.2,a+(n()-.5)*.25),s.push(In(c,n()<.5?"#f4cc4f":"#f7d66d")),s.push(hn(.16,.05,"#7ba257",o-.15,.04,a+.1,n()*3,.1,.02))}i.push(bi(s))}{const n=wi(909),s=[],r=["#4f833d","#629349","#76a356","#467638"],o=[[-.72,.05],[.72,.02],[0,.78],[-.38,-.7],[.42,-.72],[-.68,.72],[.7,.68]];for(const[l,u]of o)e(s,l+(n()-.5)*.1,u+(n()-.5)*.1,.3+n()*.1,r[Math.floor(n()*r.length)],.1+n()*.09);const a=[[-.42,.22,.36,"#eb8838"],[.4,.26,.33,"#f09242"],[-.02,-.42,.4,"#e98034"],[.58,-.4,.24,"#f39a47"]];for(const[l,u,h,f]of a){for(let p=0;p<6;p++){const M=p/6*Math.PI*2,w=new $t(1,7,6);w.scale(h*.5,h*.76,h*.34);const _=l+Math.cos(M)*h*.42,A=u+Math.sin(M)*h*.42;Dn(w,_,h*.62,A,0,-M-Math.PI/2,0),s.push(In(w,f))}const g=new $t(1,8,6);g.scale(h*.62,h*.8,h*.62),Dn(g,l,h*.63,u),s.push(In(g,f));const v=new ge(h*.11,h*.16,h*.42,6);Dn(v,l,h*1.38,u,.22,0,.16),s.push(In(v,"#5e7b3f"));const m=new dn(h*.24,.022,4,8,Math.PI*1.3);Dn(m,l+h*.5,h*.95,u+h*.2,.5,n()*3,.4),s.push(In(m,"#6f984e"))}const c=new $t(1,6,4);c.scale(.1,.075,.1),Dn(c,.08,.27,.58),s.push(In(c,"#f6ce52")),i.push(bi(s))}return i}function Fc(i=1){const t=wi(i*977+13),e=[],n=["#6e9c4a","#81ac57","#5e8c41","#93bb66","#78a550"];for(let r=0;r<14;r++){const o=t()*Math.PI*2,a=Math.sqrt(t())*.86,c=Math.cos(o)*a,l=Math.sin(o)*a,u=.18+t()*.22,h=n[Math.floor(t()*n.length)];e.push(hn(u,.075,h,c,0,l,t()*6.28,.3+t()*.5,.04,0)),e.push(hn(u*.8,.07,h,c,0,l,t()*6.28,-(.3+t()*.5),-.04,0))}const s=["#f7efdc","#f6d45c","#f2b1c2"];for(let r=0;r<4;r++){const o=t()*6.28,a=.25+t()*.55,c=Math.cos(o)*a,l=Math.sin(o)*a;e.push(hn(.26,.03,"#6c9847",c,0,l,0,(t()-.5)*.3,.02,0));const u=new $t(1,5,4);u.scale(.065,.05,.065),Dn(u,c,.27,l),e.push(In(u,s[Math.floor(t()*s.length)]))}return bi(e)}function c2(){const i=r2(),t=o2(),e=a2();return{wheat:i,carrot:t,pumpkin:e}}const $h=Math.PI*2;function l2(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function u2(i,t,e){const n=e.x,s=e.z,r=e.floorY,o=new de;o.name="rosewood-interior",o.visible=!1;const a=new Ul,c=(Z,at={})=>new Un({color:Z,roughness:.86,metalness:0,...at}),l=new Un({map:t.wood,color:14200444,roughness:.8}),u=new Un({map:t.wood,color:10976082,roughness:.86}),h=c(11950659),f=c(15785920),d=c(8231794),g=c(6259081),v=c(16049866),m=c(9283960),p=c(13732982),M=c(14988380),w=c(16511711),_=c(13404770),A=c(16049352),R=c(5210247,{roughness:.55,metalness:.15}),P=c(15919058,{roughness:.55}),F=c(13207637,{roughness:.35,metalness:.55}),S=c(15984851,{roughness:.45}),b=c(9152648,{roughness:.5}),O=c(6589076,{roughness:.5}),q=c(15918280,{roughness:.9}),tt=c(3945001,{roughness:.85}),ct=c(7769966,{roughness:.96}),et=c(12942697,{roughness:.96}),j=c(15852488,{roughness:.96}),ot=[c(11096893),c(4812403),c(14528860),c(6520922),c(8805195),c(9075368)].map(Z=>Z),it=c(13195330,{roughness:.6}),Lt=c(8562008,{roughness:.7}),U=(Z,at,Y,X,$,ut,wt,_t={})=>W(a,Z,at,Y,X,n+$,ut,s+wt,_t),rt=(Z,at,Y,X,$,ut,wt,_t={})=>he(a,Z,at,Y,X,n+$,ut,s+wt,_t),yt=(Z,at,Y,X,$,ut={})=>kn(a,Z,at,n+Y,X,s+$,ut),Wt=(Z,at,Y,X,$,ut={})=>pn(a,Z,at,n+Y,X,s+$,ut),Jt=(Z,at,Y,X,$,ut,wt={})=>ln(a,Z,at,Y,n+X,$,s+ut,wt),Xt=(Z,at,Y,X,$,ut={})=>ui(a,Z,at,n+Y,X,s+$,ut),J=r+2.95,lt=9.46,At=7.44;U(l,lt,.18,At,0,r-.09,0,{uv:[9,7]});for(let Z=-4;Z<=4;Z++)U(u,.028,.012,At-.2,Z*.92,r+.004,0);U(i.plaster,.24,3.12,At+.2,-4.7,r+1.5,0,{uv:[1,3.4]}),U(i.plaster,.24,3.12,At+.2,4.7,r+1.5,0,{uv:[1,3.4]}),U(i.plaster,lt+.24,3.12,.24,0,r+1.5,-3.66,{uv:[7,3.4]}),U(i.plaster,lt+.24,3.12,.24,0,r+1.5,3.66,{uv:[7,3.4]}),U(i.woodDark,lt+.2,.18,At+.2,0,J+.09,0,{uv:[8,7]}),U(i.woodCream,lt-.3,.035,At-.3,0,J-.012,0,{uv:[8,7]}),U(i.woodCream,lt-.2,.12,.12,0,J-.06,-3.48,{uv:[8,.2]}),U(i.woodCream,lt-.2,.12,.12,0,J-.06,3.48,{uv:[8,.2]}),U(i.woodCream,.12,.12,At-.3,-4.54,J-.06,0,{uv:[.2,7]}),U(i.woodCream,.12,.12,At-.3,4.54,J-.06,0,{uv:[.2,7]});for(const Z of[-3.3,-1.2,.9,3])U(i.woodDark,lt-.1,.16,.2,0,J-.09,Z,{uv:[8,.25]});U(i.woodDark,.2,.14,At-.2,.1,J-.07,0,{uv:[.25,7]}),U(i.woodCream,8.9,.78,.06,0,r+.41,-3.51,{uv:[8,.8]}),U(i.woodCream,.06,.78,7,-4.56,r+.41,0,{uv:[.8,7]}),U(i.woodCream,.06,.78,7,4.56,r+.41,0,{uv:[.8,7]}),U(i.woodCream,8.9,.78,.06,0,r+.41,3.51,{uv:[8,.8]}),U(i.woodDark,8.94,.08,.11,0,r+.83,-3.49,{uv:[8,.2]}),U(i.woodDark,.11,.08,7.04,-4.54,r+.83,0,{uv:[.2,7]}),U(i.woodDark,.11,.08,7.04,4.54,r+.83,0,{uv:[.2,7]}),U(i.woodDark,8.94,.08,.11,0,r+.83,3.49,{uv:[8,.2]}),U(i.woodDark,8.9,.16,.09,0,r+.08,-3.49,{uv:[8,.2]}),U(i.woodDark,.09,.16,7,-4.53,r+.08,0,{uv:[.2,7]}),U(i.woodDark,.09,.16,7,4.53,r+.08,0,{uv:[.2,7]}),U(i.woodDark,3.5,.16,.09,-2.65,r+.08,3.49,{uv:[4,.2]}),U(i.woodDark,3.5,.16,.09,2.65,r+.08,3.49,{uv:[4,.2]});const Ft=new fn({color:13625588});function Ht(Z,at,Y,X,$){U(i.woodCream,Y+.26,.12,.16,Z,$+X/2+.06,at+.06),U(i.woodCream,Y+.26,.12,.16,Z,$-X/2-.06,at+.06),U(i.woodCream,.12,X,.16,Z-Y/2-.06,$,at+.06),U(i.woodCream,.12,X,.16,Z+Y/2+.06,$,at+.06),U(i.woodCream,.055,X,.09,Z,$,at+.1),U(i.woodCream,Y,.055,.09,Z,$,at+.1),U(i.woodCream,Y+.34,.08,.26,Z,$-X/2-.17,at+.15);const ut=new mt(new bn(Y,X),Ft);ut.position.set(n+Z,$,s+at+.02),o.add(ut),rt(i.metalDark,.025,.025,Y+.85,Z,$+X/2+.28,at+.24,{rz:Math.PI/2,seg:6});for(const wt of[-1,1]){const _t=Z+wt*(Y/2+.26);U(_,.3,X+.56,.07,_t,$+.02,at+.2,{uv:[.3,2]}),U(_,.36,.13,.1,_t,$-X/2+.16,at+.22,{uv:[.4,.2]});for(let Gt=0;Gt<3;Gt++)U(i.woodDark,.018,X+.42,.075,_t-.1+Gt*.1,$+.04,at+.205)}}Ht(.35,-3.53,1.55,1.05,r+1.98);for(const[Z,at,Y]of[[-.08,.86,b],[.55,.72,O]]){rt(Y,.1*at,.075*at,.16*at,Z,r+1.31,-3.36,{seg:8});for(let X=0;X<4;X++)Wt(i.foliageC,.085*at,Z+Math.cos(X*1.57)*.055,r+1.44+X%2*.03,-3.36+Math.sin(X*1.57)*.055,{detail:0})}{const Z=r+2.02,at=-.65,Y=4.53,X=.95,$=.9;U(i.woodCream,.14,.11,X+.24,Y-.05,Z+$/2+.055,at),U(i.woodCream,.14,.11,X+.24,Y-.05,Z-$/2-.055,at),U(i.woodCream,.14,$,.11,Y-.05,Z,at-X/2-.055),U(i.woodCream,.14,$,.11,Y-.05,Z,at+X/2+.055),U(i.woodCream,.09,$,.05,Y-.09,Z,at),U(i.woodCream,.09,.05,X,Y-.09,Z,at),U(i.woodCream,.24,.08,X+.3,Y-.12,Z-$/2-.16,at);const ut=new mt(new bn(X,$),Ft);ut.position.set(n+Y-.02,Z,s+at),ut.rotation.y=-Math.PI/2,o.add(ut),rt(i.metalDark,.023,.023,X+.8,Y-.2,Z+$/2+.25,at,{rx:Math.PI/2,seg:6});for(const wt of[-1,1])U(_,.06,$+.46,.27,Y-.18,Z+.01,at+wt*(X/2+.24),{uv:[.3,2]}),U(_,.08,.12,.33,Y-.19,Z-$/2+.14,at+wt*(X/2+.24))}{const $=r+1.06;U(i.woodCream,.16,2.12+.2,.18,0-1.02/2-.07,$+.02,3.5-.02,{uv:[.2,2]}),U(i.woodCream,.16,2.12+.2,.18,0+1.02/2+.07,$+.02,3.5-.02,{uv:[.2,2]}),U(i.woodCream,1.02+.36,.18,.2,0,$+2.12/2+.08,3.5-.02,{uv:[1.2,.2]}),U(i.matDoor,1.02,2.12,.12,0,$,3.5-.01,{uv:[.9,2]});for(const ut of[-.22,.22])for(const[wt,_t]of[[r+.58,.72],[r+1.52,.92]])U(i.matDoorDark,.3,_t,.035,0+ut,wt,3.5-.075,{uv:[.35,1]}),U(i.matDoor,.24,_t-.08,.04,0+ut,wt,3.5-.085,{uv:[.3,.9]});yt(i.brass,.055,0+.37,r+1.06,3.5-.13,{ws:8,hs:6}),U(i.brass,.04,.16,.04,0+.37,r+.98,3.5-.13),U(i.brass,.52,.07,.02,0,r+1.98,3.5-.085),U(i.brass,.22,.15,.02,0,r+1.98,3.5-.086),U(i.wood,1.3,.05,.42,-1.15,r+.025,3.12,{uv:[1.2,.4]}),U(i.woodDark,1.2,.13,.07,1.62,r+1.62,3.51,{uv:[1,.2]});for(let ut=0;ut<3;ut++)rt(i.wood,.035,.045,.12,1.25+ut*.34,r+1.56,3.44,{rx:Math.PI/2,seg:6});rt(i.straw,.26,.3,.045,1.59,r+1.5,3.42,{rx:Math.PI/2,seg:12}),rt(i.straw,.14,.17,.15,1.59,r+1.5,3.35,{rx:Math.PI/2,seg:10}),U(et,.16,.72,.06,1.25,r+1.15,3.42,{rz:.04,uv:[.2,.8]}),U(A,.17,.09,.07,1.25,r+.87,3.42),U(i.strawDark,1.15,.018,.55,0,r+.012,3.06,{uv:[1.1,.5]}),U(i.straw,1.02,.02,.43,0,r+.017,3.06,{uv:[1,.4]})}const ae=new de;{U(i.stone,.52,2.6,2.3,-4.44,r+1.38,.5,{uv:[.8,3.4]}),U(i.stone,.74,.16,2.42,-4.32,r+.08,.5,{uv:[1,.4]}),U(i.brick,.56,.14,2.38,-4.3,r+.17,.5,{uv:[1,.3]}),U(i.ink,.06,1.08,1.3,-4.165,r+.73,.5),U(i.stone,.56,1.08,.42,-4.27,r+.73,.5-.84,{uv:[.9,1.2]}),U(i.stone,.56,1.08,.42,-4.27,r+.73,.5+.84,{uv:[.9,1.2]}),U(i.woodDark,.64,.2,2.5,-4.25,r+1.4,.5,{uv:[.6,1.6]}),U(i.woodCream,.76,.12,2.68,-4.2,r+1.56,.5,{uv:[.8,2.4]}),U(i.stone,.46,1.3,2.14,-4.42,r+2.26,.5,{uv:[.8,2]});for(const ut of[-1,1])U(i.metalDark,.5,.06,.06,-4.02,r+.26,.5+ut*.34);rt(i.woodDark,.08,.09,.74,-4.04,r+.3,.5-.05,{rx:Math.PI/2,seg:7}),rt(i.woodDark,.075,.09,.68,-4,r+.38,.5+.06,{rx:Math.PI/2,rz:.25,seg:7}),rt(i.woodDark,.07,.085,.6,-4.08,r+.31,.5+.16,{rx:Math.PI/2,rz:-.35,seg:7});for(const[ut,wt,_t]of[[.5-.85,.24,1],[.5-.66,.17,.85]])rt(S,.045*_t,.055*_t,wt,-4.18,r+1.62+wt/2,ut,{seg:8}),Wt(new fn({color:16765562,toneMapped:!1}),.035,-4.18,r+1.65+wt,ut,{detail:0});U(i.woodDark,.07,.62,.86,-4.175,r+2.18,.5,{uv:[.1,.7]}),U(q,.035,.5,.72,-4.13,r+2.18,.5),U(O,.02,.18,.72,-4.105,r+2.08,.5),U(i.foliageC,.02,.16,.3,-4.095,r+2.26,.5-.16,{rz:.5}),U(i.blossomPink,.022,.07,.07,-4.085,r+2.32,.5+.18,{rz:.6}),yt(b,.13,-4.15,r+1.76,.5+.92,{sy:1.2});for(let ut=0;ut<4;ut++)rt(i.cattail,.014,.018,.42,-4.13,r+2.02,.5+.86+ut*.045,{rz:(ut-1.5)*.1,seg:5}),Wt(i.blossomYellow,.055,-4.08+ut%2*.04,r+2.2+ut*.025,.5+.84+ut*.06,{detail:0});U(i.terracotta,.03,.3,.6,-4.13,r+.5,.5);const at=new fn({color:16744765,transparent:!0,opacity:.92,toneMapped:!1}),Y=new fn({color:16768902,transparent:!0,opacity:.96,toneMapped:!1}),X=[[0,.3,0,.17,.62,at],[-.01,.25,-.15,.13,.46,at],[-.01,.25,.14,.12,.5,at],[.02,.22,0,.1,.4,Y],[.02,.2,.1,.075,.32,Y]],$=[];for(const[ut,wt,_t,Gt,G,St]of X){const Tt=new mt(new Sn(Gt,G,6),St);Tt.position.set(ut,wt,_t),Tt.userData={baseX:ut,baseZ:_t,baseH:G,baseR:Gt,phase:Math.random()*$h},ae.add(Tt),$.push(Tt)}ae.position.set(n-4.03,r+.17,s+.5),o.add(ae);var xe=$}const B=new Ta(16751182,22,8.5,1.8);B.position.set(n-3.5,r+.95,s+.5),o.add(B);{for(const $ of[-1,1])for(const ut of[-1,1])U(i.woodDark,.13,.3,.13,-3+$*.72,r+.15,-2.2+ut*1,{uv:[.2,.3]});U(i.wood,1.72,.24,2.24,-3,r+.3,-2.2,{uv:[1.8,2.2]}),U(i.woodDark,1.8,1.05,.12,-3,r+.7,-2.2-1.12,{uv:[1.8,1]}),U(i.wood,1.74,.2,.1,-3,r+1.2,-2.2-1.12,{uv:[1.8,.2]}),U(i.woodDark,1.8,.56,.11,-3,r+.44,-2.2+1.1,{uv:[1.8,.6]}),U(i.wood,1.74,.1,.15,-3,r+.73,-2.2+1.1,{uv:[1.8,.15]}),U(w,1.55,.26,2.08,-3,r+.55,-2.2,{uv:[1.6,2]});const Y=-2.2+.36,X=r+.7;U(m,1.58,.09,1.36,-3,X,Y,{uv:[1.6,1.4]});for(let $=0;$<3;$++)for(let ut=0;ut<4;ut++){const wt=[p,v,M,m][($*3+ut*2+($===1?1:0))%4];U(wt,.35,.025,.39,-3-.58+ut*.387,X+.052,Y-.44+$*.44)}U(p,1.62,.09,.3,-3,r+.77,-2.2+.86,{uv:[1.6,.35]}),U(v,1.63,.04,.08,-3,r+.81,-2.2+.78),yt(w,.48,-3-.36,r+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),yt(w,.48,-3+.36,r+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),yt(et,.3,-3,r+.9,-2.2-.5,{sx:1.15,sy:.42,sz:.72,ws:10,hs:7}),U(i.wood,1,.38,.44,-3+.1,r+.2,-2.2+1.42,{uv:[1,.5]}),U(i.woodCream,1.06,.07,.5,-3+.1,r+.42,-2.2+1.42),U(A,.7,.12,.36,-3+.1,r+.52,-2.2+1.42),U(_,.68,.04,.34,-3+.1,r+.6,-2.2+1.42),U(i.wood,.5,.5,.46,-1.78,r+.3,-3,{uv:[.5,.6]}),U(i.woodCream,.56,.06,.52,-1.78,r+.58,-3),U(i.woodDark,.4,.19,.035,-1.78,r+.42,-2.76),yt(i.brass,.032,-1.78,r+.42,-2.73,{ws:7,hs:5});for(const $ of[-1,1])for(const ut of[-1,1])U(i.woodDark,.055,.1,.055,-1.78+$*.2,r+.05,-3+ut*.18);rt(O,.1,.13,.06,-1.78,r+.64,-3,{seg:10}),rt(i.brass,.025,.035,.22,-1.78,r+.77,-3,{seg:6}),Jt(A,.18,.24,-1.78,r+.98,-3,{seg:12});for(const $ of[-1,1])yt(et,.13,-1.95+$*.17,r+.06,-1.38+$*.07,{sx:.8,sy:.55,sz:1.55,ws:9,hs:6});U(i.woodDark,.72,.58,.06,-3,r+2.2,-3.5),U(q,.6,.46,.03,-3,r+2.2,-3.46),U(i.stemGreen,.03,.3,.015,-3,r+2.2,-3.435,{rz:.2});for(let $=0;$<4;$++)Wt(i.foliageC,.07,-3.1+$*.07,r+2.24+$%2*.08,-3.425,{detail:0,sy:.7})}{const Y=r+.84;U(i.wood,.96,.8,3.3,4.02,r+.42,-1.65,{uv:[1,3.3]}),U(i.woodDark,.08,.18,3.3,3.66,r+.09,-1.65,{uv:[.1,3.3]}),U(i.stone,1.06,.09,3.44,4.02,Y+.045,-1.65,{uv:[1,3.4]}),U(i.woodDark,.09,.16,3.44,3.51,Y-.03,-1.65,{uv:[.1,3.4]});for(const G of[-2.88,-2.2,-1.52,-.84,-.16])U(i.woodCream,.04,.6,.56,3.535,r+.46,G,{uv:[.05,.65]}),U(i.wood,.045,.08,.36,3.525,r+.76,G,{uv:[.1,.4]}),yt(i.brass,.03,3.5,r+.6,G+(G<-1?.18:-.18),{ws:6,hs:5});U(i.woodCream,.035,.62,3.36,4.545,Y+.4,-1.65,{uv:[.1,1]});for(let G=0;G<9;G++)U(i.stone,.038,.015,3.36,4.54,Y+.16+G*.065,-1.65);for(let G=0;G<8;G++)U(i.stone,.038,.62,.018,4.54,Y+.4,-3.24+G*.45);U(i.metalDark,.86,.045,.86,3.95,Y+.115,-2.5,{uv:[.9,.9]});for(const[G,St]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])rt(i.ink,.15,.16,.025,3.95+G,Y+.15,-2.5+St,{seg:12}),rt(i.brass,.07,.07,.03,3.95+G,Y+.158,-2.5+St,{seg:10});const X=3.9,$=-2.5,ut=Y+.16;yt(R,.23,X,ut+.26,$,{sx:1,sy:.82,sz:1,ws:14,hs:10}),rt(R,.14,.17,.08,X,ut+.05,$,{seg:12}),rt(P,.11,.13,.05,X,ut+.47,$,{seg:12}),yt(i.woodDark,.045,X,ut+.52,$,{ws:8,hs:6}),rt(R,.035,.065,.28,X-.18,ut+.35,$-.19,{rz:.9,rx:-.35,seg:8});const wt=new dn(.17,.025,6,12,Math.PI);Xt(i.woodDark,wt,X,ut+.36,$,{rz:.25,rx:0,uv:[1,1]}),U(i.metalDark,.62,.05,.56,3.95,Y+.1,-.65),U(i.ink,.5,.035,.44,3.95,Y+.115,-.65),rt(i.metalDark,.035,.045,.34,4.27,Y+.27,-.65,{seg:8});const _t=new dn(.16,.03,6,12,Math.PI/2);Xt(i.metalDark,_t,4.11,Y+.44,-.65,{rz:0,ry:0,rx:0}),rt(i.metalDark,.032,.032,.16,4.27,Y+.5,-.65,{rz:Math.PI/2,seg:8}),U(i.metalDark,.045,.045,.1,4.01,Y+.44,-.65),U(i.wood,.34,.04,.62,3.7,Y+.11,-.1,{uv:[.4,.6]});for(let G=0;G<3;G++)rt(S,.14,.14,.025,3.62,Y+.16+G*.035,-.25,{rx:.28,seg:14});for(const[G,St]of[[-.02,O],[.14,b]]){rt(St,.065,.055,.13,3.7,Y+.19,G,{seg:9});const Tt=new dn(.05,.016,5,9,Math.PI);Xt(St,Tt,3.7,Y+.19,G+.075,{ry:0})}U(i.woodDark,.06,.5,.68,4.05,Y+.32,-1.45,{rx:-.18,uv:[.7,.5]}),U(i.wood,.34,.06,2.35,4.36,r+2,-1.55,{uv:[.4,2.3]});for(const G of[-1,1])U(i.woodDark,.26,.16,.06,4.3,r+1.9,-1.55+G*.9);const Gt=[S,b,R,F,O];for(let G=0;G<7;G++){const St=-2.48+G*.29,Tt=.2+G%3*.055,Yt=Gt[G%Gt.length];rt(Yt,.085,.095,Tt,4.32,r+2.03+Tt/2,St,{seg:9}),rt(i.woodDark,.075,.085,.04,4.32,r+2.03+Tt+.02,St,{seg:9})}U(i.wood,.36,.62,.88,4.4,r+2.48,-2.78,{uv:[.4,.7]}),U(i.woodCream,.04,.5,.74,4.21,r+2.48,-2.78),yt(i.brass,.028,4.18,r+2.3,-2.78,{ws:6,hs:5}),rt(O,.24,.16,.13,3.82,Y+.16,-1.25,{seg:12}),yt(it,.095,3.76,Y+.25,-1.3,{ws:9,hs:7}),yt(it,.085,3.89,Y+.24,-1.2,{ws:9,hs:7}),yt(Lt,.09,3.82,Y+.25,-1.11,{ws:9,hs:7}),rt(i.woodDark,.18,.18,.045,3.65,Y+.12,-1.75,{seg:12})}const Mt=new de,dt=new fn({color:16775144,transparent:!0,opacity:.26,depthWrite:!1}),gt=[];for(let Z=0;Z<4;Z++){const at=new mt(new ei(.075,1),dt.clone());at.userData={phase:Z/4,drift:.05+Z*.012},Mt.add(at),gt.push(at)}Mt.position.set(n+3.66,r+1.35,s-2.32),o.add(Mt);{const Y=r+.014;U(h,3.15,.028,2.35,-.45,Y,.3,{uv:[3.2,2.4]}),U(f,2.86,.012,2.06,-.45,Y+.02,.3,{uv:[2.9,2.1]}),U(d,2.62,.012,1.82,-.45,Y+.026,.3,{uv:[2.6,1.8]}),U(h,2.36,.012,1.56,-.45,Y+.032,.3,{uv:[2.4,1.6]}),U(g,1.9,.012,1.1,-.45,Y+.038,.3,{uv:[2,1.2]});for(const[wt,_t,Gt]of[[0,0,.46],[-.72,0,.3],[.72,0,.3],[0,-.5,.26],[0,.5,.26]])U(f,Gt,.014,Gt,-.45+wt,Y+.046,.3+_t,{ry:Math.PI/4});const X=.9,$=-.55,ut=r+.8;for(const wt of[-1,1])for(const _t of[-1,1])U(i.woodDark,.1,.76,.1,X+wt*.58,r+.38,$+_t*.4,{uv:[.2,.8]});U(i.wood,1.48,.1,1.08,X,ut,$,{uv:[1.5,1.1]}),U(i.woodCream,.54,.02,1.1,X,ut+.06,$,{uv:[.6,1.1]}),U(p,.58,.016,.08,X,ut+.07,$-.38),U(p,.58,.016,.08,X,ut+.07,$+.38);for(const wt of[-1,1]){rt(S,.17,.15,.025,X-.36,ut+.075,$+wt*.32,{seg:14}),rt(b,.11,.1,.018,X-.36,ut+.096,$+wt*.32,{seg:12}),rt(wt>0?O:b,.06,.052,.12,X+.26,ut+.125,$+wt*.32,{seg:9});const _t=new dn(.045,.014,5,8,Math.PI);Xt(wt>0?O:b,_t,X+.26,ut+.125,$+wt*.32+.06,{ry:0})}rt(b,.075,.1,.22,X,ut+.16,$,{seg:10});for(const[wt,_t,Gt]of[[-.09,.03,i.blossomPink],[.08,.06,i.blossomYellow],[.02,-.08,i.blossomWhite],[-.03,.1,i.blossomLilac]])rt(i.stemGreen,.012,.014,.25,X+wt*.5,ut+.34,$+_t*.5,{rz:wt*1.6,rx:_t*1.4,seg:5}),Wt(Gt,.075,X+wt,ut+.48,$+_t,{detail:0});U(i.wood,.44,.035,.3,X+.24,ut+.07,$-.18,{ry:.22,uv:[.5,.3]}),yt(i.straw,.14,X+.24,ut+.15,$-.18,{sx:1.25,sy:.62,sz:.82,ws:10,hs:7});for(const wt of[-1,1]){const _t=$+wt*.79,Gt=_t+wt*.2;U(i.wood,.5,.07,.44,X,r+.52,_t,{uv:[.5,.5]}),U(et,.44,.055,.38,X,r+.575,_t);for(const G of[-1,1])U(i.woodDark,.07,.53,.07,X+G*.2,r+.265,_t-wt*.16),U(i.woodDark,.07,1.12,.07,X+G*.2,r+.56,Gt),U(i.woodDark,.06,.05,.38,X+G*.2,r+.68,_t);U(i.wood,.48,.12,.07,X,r+1.03,Gt,{uv:[.5,.2]}),U(i.wood,.48,.09,.06,X,r+.84,Gt,{uv:[.5,.15]})}}{for(const Y of[-1,1])for(const X of[-1,1])U(i.woodDark,.09,.22,.09,-2.8+Y*.34,r+.11,.9+X*.32);U(ct,.86,.36,.82,-2.8,r+.34,.9,{uv:[.9,.9]}),U(ct,.78,.15,.66,-2.8-.03,r+.56,.9,{uv:[.8,.7]}),U(ct,.24,.9,.88,-2.8+.35,r+.7,.9,{uv:[.3,1]}),U(ct,.82,.3,.17,-2.8-.01,r+.62,.9-.43,{uv:[.8,.3]}),U(ct,.82,.3,.17,-2.8-.01,r+.62,.9+.43,{uv:[.8,.3]}),U(j,.1,.2,.86,-2.8-.01,r+.79,.9-.43,{uv:[.1,.8]}),U(j,.1,.2,.86,-2.8-.01,r+.79,.9+.43,{uv:[.1,.8]}),yt(et,.27,-2.8+.2,r+.78,.9-.1,{sx:.6,sy:1,sz:1,ws:10,hs:7}),U(j,.5,.06,.62,-2.8-.08,r+.65,.9+.43,{rz:.12,uv:[.5,.6]});for(let Y=0;Y<3;Y++)U(ot[Y%ot.length],.34,.065,.26,-2.8-.15+Y*.02,r+.035+Y*.067,.9+.72,{ry:.2-Y*.12,uv:[.35,.28]})}{U(i.wood,.46,.08,1.42+.08,4.3,r+.05,1.55,{uv:[.5,1.5]}),U(i.wood,.46,.08,1.42+.08,4.3,r+2.28,1.55,{uv:[.5,1.5]}),U(i.wood,.06,2.24,1.42+.04,4.51,r+1.16,1.55,{uv:[.1,2.4]});for(const $ of[-1,1])U(i.wood,.46,2.24,.08,4.3,r+1.16,1.55+$*(1.42/2+.02),{uv:[.5,2.3]});for(let $=0;$<4;$++)U(i.wood,.4,.055,1.42,4.32,r+.47+$*.46,1.55,{uv:[.4,1.4]});const X=l2(8181);for(let $=0;$<4;$++){const ut=r+.5+$*.46;let wt=1.55-1.42/2+.09;for(let _t=0;_t<12;_t++){const Gt=.045+X()*.055;if(wt+Gt>1.55+1.42/2-.07)break;if($===2&&_t===6){wt+=.15;continue}const G=.26+X()*.14,St=X()<.12?(X()-.5)*.14:0,Tt=.26+X()*.07;U(ot[Math.floor(X()*ot.length)],Tt,G,Gt,4.1-(.3-Tt)*.2,ut+G/2,wt+Gt/2,{rz:St,uv:[.3,.4]}),wt+=Gt+.008}}U(i.wood,.34,.28,.46,4.28,r+2.45,1.55-.36,{uv:[.4,.5]}),U(i.rope,.36,.06,.48,4.28,r+2.59,1.55-.36),Wt(O,.15,4.27,r+2.51,1.55+.28,{sy:1.05,detail:1});for(let $=0;$<4;$++)Wt(i.foliageB,.1,4.2-$*.03,r+2.68+$%2*.05,1.55+.26+($-1.5)*.06,{detail:0});U(i.woodCream,.28,.08,.52,4.12,r+2.37,1.55+.42,{uv:[.3,.5]})}const pt=new Un({color:16765562,emissive:16754237,emissiveIntensity:1.8,roughness:.4});{const Y=r+.78;for(const $ of[-1,1])for(const ut of[-1,1])U(i.woodDark,.07,.76,.07,-4.02+$*.3,r+.38,2.55+ut*.29);U(i.wood,.76,.08,.72,-4.02,Y,2.55,{uv:[.8,.75]}),U(i.wood,.62,.05,.58,-4.02,r+.3,2.55,{uv:[.65,.6]}),U(A,.68,.012,.64,-4.02,Y+.05,2.55),U(i.woodDark,.22,.34,.52,-4.02+.06,Y+.22,2.55,{uv:[.25,.4]}),U(i.wood,.23,.05,.54,-4.02+.06,Y+.4,2.55),U(S,.04,.28,.44,-4.02-.065,Y+.22,2.55),rt(i.ink,.115,.115,.025,-4.02-.09,Y+.22,2.55-.11,{rz:Math.PI/2,seg:16}),rt(i.wood,.075,.075,.03,-4.02-.1,Y+.22,2.55-.11,{rz:Math.PI/2,seg:14}),rt(i.brass,.04,.045,.04,-4.02-.095,Y+.22,2.55+.12,{rz:Math.PI/2,seg:10});const X=new mt(new bn(.13,.035),pt);X.position.set(n+-4.02-.09,Y+.34,s+2.55+.06),X.rotation.y=-Math.PI/2,o.add(X),rt(i.metalDark,.012,.012,.48,-4.02+.02,Y+.62,2.55+.2,{rz:-.28,rx:.18,seg:5}),rt(O,.055,.05,.11,-4.02-.13,Y+.12,2.55+.27,{seg:9}),U(q,.24,.02,.17,-4.02-.12,Y+.07,2.55-.28,{ry:.2}),U(i.straw,.46,.26,.46,-4.02,r+.17,2.55,{uv:[.5,.3]}),U(i.strawDark,.48,.06,.48,-4.02,r+.31,2.55)}const Dt=new Ta(16767392,30,10.5,1.7);{const Y=J-.55;rt(i.woodDark,.018,.018,.62,.45,J-.31,-.45,{seg:6});const X=new fn({color:16773314,toneMapped:!1}),$=new Un({color:16115138,roughness:.8,side:ze}),ut=new mt(new Sn(.38,.28,16,1,!0),$);ut.position.set(n+.45,Y,s+-.45),o.add(ut);const wt=new mt(new $t(.09,10,8),X);wt.position.set(n+.45,Y-.12,s+-.45),o.add(wt),Dt.position.set(n+.45,Y-.16,s+-.45),o.add(Dt)}{rt(i.terracotta,.2,.16,.3,2,r+.15,-3.15,{seg:10}),rt(i.terracotta,.23,.23,.07,2,r+.32,-3.15,{seg:10});for(let Z=0;Z<7;Z++){const at=Z/7*$h,Y=Z%2?i.foliageB:i.foliageC;U(Y,.16,.04,.55,2+Math.cos(at)*.19,r+.53+Z%3*.07,-3.15+Math.sin(at)*.16,{rx:-Math.sin(at)*.65,rz:Math.cos(at)*.6,uv:[.2,.6]})}rt(i.woodDark,.26,.26,.06,0,r+2.56,3.52,{rx:Math.PI/2,seg:18}),rt(q,.21,.21,.07,0,r+2.56,3.505,{rx:Math.PI/2,seg:18}),U(tt,.025,.15,.02,0,r+2.6,3.46),U(tt,.11,.025,.02,.04,r+2.55,3.46,{rz:.15}),U(i.woodDark,.62,.76,.06,2.25,r+1.9,3.52),U(q,.52,.66,.035,2.25,r+1.9,3.485),Wt(g,.17,2.25,r+1.94,3.465,{sy:.8,detail:1}),U(i.foliageC,.3,.05,.015,2.12,r+1.7,3.46,{rz:.4}),rt(i.woodDark,.03,.035,1.05,.83,r+.55,3.34,{rz:-.08,seg:7});for(const Z of[-1,1])U(i.bootMat||i.woodDark,.14,.34,.18,.83+Z*.09,r+.17,3.32),U(i.woodDark,.14,.12,.28,.83+Z*.09,r+.06,3.24)}a.build(o);const Et=new Nt("#d4edf8"),It=new Nt("#f4b17e"),se=new Nt("#16294c"),ne=30,L=20;let y=!0,V=0;function st(Z){V=vt(Z),V<.35?Ft.color.copy(Et).lerp(It,V/.35):Ft.color.copy(It).lerp(se,(V-.35)/.65),Dt.intensity=ne*(.82+V*.55),B.intensity=L*(.8+V*.7),pt.emissiveIntensity=y?1.8:.08}function vt(Z){return Math.max(0,Math.min(1,Z))}function ft(Z){y=!!Z,pt.emissiveIntensity=y?1.8:.08}function qt(Z){B.intensity=L*(.8+V*.7)+Math.sin(Z*11.3)*2.6+Math.sin(Z*23.7)*1.4+Math.sin(Z*5.1)*1.2;for(let at=0;at<xe.length;at++){const Y=xe[at],X=Y.userData,$=.84+.2*Math.sin(Z*(7.4+at*1.6)+X.phase)+.1*Math.sin(Z*(15.2+at*.7)+X.phase*2);Y.scale.set(.86+.16*Math.sin(Z*9.1+X.phase),$,.86+.16*Math.cos(Z*8.3+X.phase)),Y.position.x=X.baseX+.02*Math.sin(Z*6.3+X.phase),Y.position.z=X.baseZ+.025*Math.sin(Z*7.7+X.phase*1.3)}Dt.intensity=ne*(.82+V*.55)+Math.sin(Z*1.8)*.7;for(const at of gt){const Y=(Z*.24+at.userData.phase)%1,X=Y*.55;at.position.set(Math.sin(Z*1.3+Y*6)*.05+Y*.08,X,-Y*.08+Math.cos(Z*1.1+Y*5)*.03);const $=.45+Y*1.35;at.scale.setScalar($),at.material.opacity=Math.sin(Math.min(1,Y*5)*Math.PI*.5)*(1-Y)*.3}}return st(0),qt(0),{group:o,fireGroup:ae,lampLight:Dt,fireLight:B,windowMat:Ft,radioLightMat:pt,setAmbient:st,setRadio:ft,update:qt}}const Qe=Math.PI*2,Jn=(i,t,e)=>Math.max(t,Math.min(e,i)),Yh=(i,t,e)=>i+(t-i)*e,h2=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),xr=(i,t,e)=>{const n=Jn((e-i)/(t-i),0,1);return n*n*(3-2*n)},Zh=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function es(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bs(i,t){const e=Math.hypot(i,t);if(e<=25)return 0;const n=e-25,s=Math.atan2(t,i),r=1+.2*Math.sin(s*3+.8+n*.11)+.11*Math.sin(s*5-1.7+n*.07),o=n*n*.0185/(1+n*.056),a=Math.sin(i*.27+.3)*Math.cos(t*.23-.5)*.3*xr(0,9,n);return o*r+a}function sa(i){return 1+.075*Math.sin(3*i+.8)+.045*Math.cos(5*i-1.2)+.028*Math.sin(7*i+.3)}function f2(i,t,e,n,s,r){const o=s-e,a=r-n,c=i-e,l=t-n,u=o*o+a*a;let h=u>1e-9?(c*o+l*a)/u:0;h=Jn(h,0,1);const f=c-o*h,d=l-a*h;return{d2:f*f+d*d,t:h}}function d2(i){const t=s=>new Un({roughness:.86,metalness:0,...s}),e=s=>t({flatShading:!0,...s}),n={grassGround:t({map:i.grass,vertexColors:!0,roughness:1,envMapIntensity:.1}),path:t({map:i.path,transparent:!0,depthWrite:!1,roughness:1,alphaTest:.01,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ze,envMapIntensity:.1}),soilBase:t({map:i.soil,roughness:.95,envMapIntensity:.08}),wildGround:t({map:i.grass,color:12900002,roughness:1,envMapIntensity:.08}),wildPlant:e({vertexColors:!0,roughness:.9,side:ze,envMapIntensity:.08}),crop:e({vertexColors:!0,roughness:.82,side:ze,envMapIntensity:.1}),tuft:new Ea({map:i.tuft,alphaTest:.42,side:ze,transparent:!1}),flower:new Ea({alphaTest:.4,side:ze,transparent:!1}),wood:t({map:i.wood,color:14200962}),woodDark:t({map:i.wood,color:9398088}),woodCream:t({map:i.wood,color:16181971}),fence:t({map:i.wood,color:16511455,roughness:.8}),fenceRustic:t({map:i.wood,color:10779221,roughness:.92}),barnRed:t({map:i.wood,color:11881530,roughness:.9}),barnDoor:t({map:i.wood,color:10043695,roughness:.9}),matDoor:t({map:i.wood,color:5210245,roughness:.7}),matDoorDark:t({map:i.wood,color:3892072,roughness:.75}),matShutter:t({map:i.wood,color:6129765,roughness:.8}),matShutterDark:t({map:i.wood,color:4353100,roughness:.85}),awningValanceCream:t({color:16182487,roughness:.9}),awningValanceGreen:t({color:6130276,roughness:.9}),awning:t({map:i.awning,roughness:.92,side:ze}),plaster:t({map:i.plaster,roughness:.95}),stone:t({map:i.stone,roughness:.96}),brick:t({map:i.brick,roughness:.95}),roof:t({map:i.roof,roughness:.86}),roofRidge:t({color:10247235,roughness:.88}),roofRidgeBarn:t({color:7760742,roughness:.9}),barnRoof:t({map:i.roof,color:10260618,roughness:.9}),silo:t({map:i.plaster,color:14865080,roughness:.88}),terracotta:t({color:13004615,roughness:.85}),wellWater:t({color:3037291,roughness:.18,metalness:.25}),gardenSoil:t({map:i.soil,color:11047551,roughness:1}),bark:t({map:i.bark,color:13480599,roughness:1}),barkBirch:t({map:i.barkWhite,roughness:.95}),foliageA:e({color:5012794}),foliageB:e({color:6263365}),foliageC:e({color:7972437}),foliageDark:e({color:3893308}),foliageLight:e({color:9878116}),foliageWarm:e({color:11452521}),foliagePine:e({color:3499078}),foliagePine2:e({color:4486997}),rock:e({color:9670533,roughness:.96}),rockLight:e({color:11841184,roughness:.96}),rockDark:e({color:7894382,roughness:.96}),mountain:e({color:7311230,roughness:1}),mountainFar:e({color:8494743,roughness:1}),snow:e({color:15397098,roughness:1}),blossomPink:e({color:15836856,roughness:.8}),blossomYellow:e({color:15911768,roughness:.8}),blossomWhite:e({color:16512487,roughness:.8}),blossomLilac:e({color:11969503,roughness:.8}),blossomRed:e({color:14446170,roughness:.8}),sunflowerPetal:e({color:15976780,roughness:.8}),sunflowerPetalDark:e({color:15051068,roughness:.8}),sunflowerCenter:e({color:6176807,roughness:.95}),stemGreen:t({color:6262598,roughness:.9}),reed:e({color:7904076,roughness:.9}),cattail:t({color:7030574,roughness:.95}),lilyPad:t({color:6066514,roughness:.7}),lotusPink:e({color:15968701,roughness:.75}),lotusWhite:e({color:16511970,roughness:.75}),straw:t({map:i.wood,color:14793571,roughness:1}),strawDark:t({color:11964744,roughness:1}),burlap:t({map:i.wood,color:14204044,roughness:1}),scarecrowShirt:t({map:i.wood,color:12210493,roughness:.95}),scarecrowDenim:t({map:i.wood,color:5470093,roughness:.95}),rope:t({color:12624241,roughness:1}),burlapSack:t({color:12820590,roughness:1}),whiteCloth:t({color:16183261,roughness:.96,side:ze}),ink:t({color:2763560,roughness:.9}),producePumpkin:t({color:15371067,roughness:.72}),produceCarrot:t({color:15699002,roughness:.75}),produceApple:t({color:13587776,roughness:.6}),produceGreen:t({color:8169043,roughness:.72}),jarGlass:t({color:13097938,roughness:.2,metalness:.05}),beehiveRoof:t({color:9067071,roughness:.9}),mailbox:t({color:7246480,roughness:.55,metalness:.25}),boat:t({map:i.wood,color:7183003,roughness:.75}),boatTrim:t({map:i.wood,color:15984333,roughness:.8}),pondShore:t({color:13218178,roughness:1}),metalDark:t({color:5002836,roughness:.5,metalness:.55}),brass:t({color:13803852,roughness:.32,metalness:.7}),glass:t({color:10403780,roughness:.12,metalness:.25,emissive:16760678,emissiveIntensity:0}),lantern:t({color:16771504,emissive:16757327,emissiveIntensity:.2,roughness:.4})};for(const s of["glass","lantern","path","grassGround","soilBase","wildGround","wildPlant","crop","tuft","flower","mountain","mountainFar","snow","sunflowerPetal","blossomPink"])n[s]&&(n[s].userData.noCast=!0);return n.path.userData.noReceive=!1,n.grassGround.userData.noCast=!0,n.tuft.userData.noCast=!0,n.flower.userData.noCast=!0,n.glass.name="glass",n.lantern.name="lantern",n.wood.name="wood",n}function p2(){const i={top:"#0b1a33",horizon:"#233653",bottom:"#08111c",sun:"#a9bce4",sunI:.4,hemiSky:"#3b5077",hemiGround:"#1b2820",hemiI:.62,amb:"#1b2a40",ambI:.25,exposure:.96,night:1,glow:.15,fog:"#1d2c41"},t=[{hour:0,...i},{hour:5,...i},{hour:6,top:"#456a9f",horizon:"#f6b27e",bottom:"#827771",sun:"#ffb277",sunI:1.5,hemiSky:"#9ba5c5",hemiGround:"#5a4d3f",hemiI:.85,amb:"#b58c76",ambI:.2,exposure:1,night:.42,glow:1.15,fog:"#e4b391"},{hour:7.6,top:"#5d9ade",horizon:"#fbe2ba",bottom:"#ccd4b7",sun:"#ffdfae",sunI:2.5,hemiSky:"#c5e2ff",hemiGround:"#7d8d61",hemiI:1.05,amb:"#ffe4c2",ambI:.18,exposure:1.02,night:0,glow:.95,fog:"#eadfc8"},{hour:12.5,top:"#4a8fdf",horizon:"#c8e4fa",bottom:"#c6d5bf",sun:"#fff6e4",sunI:3.05,hemiSky:"#d3ebff",hemiGround:"#85936b",hemiI:1.12,amb:"#fff0dc",ambI:.16,exposure:1,night:0,glow:.85,fog:"#d6e6ed"},{hour:16.5,top:"#5b97d6",horizon:"#f7dfb6",bottom:"#cfd3b3",sun:"#ffe2b2",sunI:2.75,hemiSky:"#c9e0f8",hemiGround:"#8b8c66",hemiI:1.02,amb:"#ffe2c0",ambI:.16,exposure:1,night:0,glow:.95,fog:"#eee1c7"},{hour:18.2,top:"#587fbd",horizon:"#ffc27f",bottom:"#b7a68c",sun:"#ffb568",sunI:2.35,hemiSky:"#c9cada",hemiGround:"#8a7658",hemiI:.9,amb:"#ffc99c",ambI:.15,exposure:1.02,night:.06,glow:1.25,fog:"#f5c596"},{hour:19.3,top:"#3d5489",horizon:"#f58a5e",bottom:"#6e5c63",sun:"#ff9058",sunI:1.35,hemiSky:"#9d99b8",hemiGround:"#5f4b45",hemiI:.76,amb:"#e29a80",ambI:.14,exposure:1,night:.36,glow:1.38,fog:"#e99b7a"},{hour:20.4,top:"#1f3159",horizon:"#6e5274",bottom:"#272e42",sun:"#d18b79",sunI:.5,hemiSky:"#5c6892",hemiGround:"#33322f",hemiI:.66,amb:"#6c6488",ambI:.15,exposure:.96,night:.82,glow:.7,fog:"#584f6c"},{hour:21.4,...i},{hour:24,...i}],e=["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"];return t.map(n=>{const s={...n};for(const r of e)s[r]=new Nt(n[r]);return s})}const af=new k(-.42,.58,-.72).normalize();function m2(i){const e=Jn((i-5.6)/14.4,0,1)*Math.PI,n=Math.sin(e);return n<=.035?af.clone():new k(Math.cos(e)*.82,Math.max(n,.07),.34+.22*n).normalize()}function g2(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"#5d9de4"),n.addColorStop(.46,"#d4e8f7"),n.addColorStop(.54,"#f3e4c8"),n.addColorStop(.58,"#8ea26e"),n.addColorStop(1,"#5e6f49"),e.fillStyle=n,e.fillRect(0,0,256,128);const s=e.createRadialGradient(74,34,0,74,34,30);s.addColorStop(0,"rgba(255,250,230,1)"),s.addColorStop(.25,"rgba(255,235,190,0.8)"),s.addColorStop(1,"rgba(255,235,190,0)"),e.fillStyle=s,e.fillRect(30,0,90,80);const r=new nu(t);r.mapping=xa,r.colorSpace=wn;const o=new Ll(i),a=o.fromEquirectangular(r);return r.dispose(),o.dispose(),a.texture}function x2(i){const t={topColor:{value:new Nt("#4a8fdf")},horizonColor:{value:new Nt("#c8e4fa")},bottomColor:{value:new Nt("#c6d5bf")},sunColor:{value:new Nt("#fff6e4")},sunDir:{value:new k(.5,.6,.5)},glow:{value:1}},e=new Ti({uniforms:t,side:Nn,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      uniform float glow;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.5));
        col = mix(col, bottomColor, smoothstep(0.02, -0.22, h));
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * (pow(sd, 720.0) * 3.2 + pow(sd, 42.0) * 0.42 + pow(sd, 6.0) * 0.13) * glow;
        col += horizonColor * 0.07 * exp(-abs(h) * 9.0);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `}),n=new mt(new $t(320,32,20),e);return n.renderOrder=-100,n.frustumCulled=!1,i.add(n),{uniforms:t,mesh:n}}function v2(i){const t=es(8181),e=420,n=new Float32Array(e*3);for(let l=0;l<e;l++){const u=t()*Qe,h=.08+t()*.92,f=Math.sqrt(Math.max(0,1-h*h)),d=300;n[l*3]=Math.cos(u)*f*d,n[l*3+1]=h*d,n[l*3+2]=Math.sin(u)*f*d}const s=new ke;s.setAttribute("position",new Be(n,3));const r=new Sa({color:16774367,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),o=new Al(s,r);o.renderOrder=-95,o.frustumCulled=!1,i.add(o);const a=new fn({color:16313032,transparent:!0,opacity:0,fog:!1,toneMapped:!1,depthWrite:!1}),c=new mt(new $t(8.5,20,14),a);return c.position.copy(af).multiplyScalar(280),c.renderOrder=-94,i.add(c),{stars:o,starMat:r,moon:c,moonMat:a}}function _2(i){const e=[[0,0,0,2.3,1.35,1.3],[-2.3,-.28,.1,1.55,1.05,1.2],[2.4,-.35,.15,1.75,1.15,1.3],[.9,.7,-.35,1.45,1,1.05],[-1.15,.8,.3,1.25,.95,1.05],[3.7,-.5,0,1.05,.7,.95]].map(([g,v,m,p,M,w])=>{const _=new ei(1,1);return _.index&&_.toNonIndexed(),_.applyMatrix4(new _e().compose(new k(g,v,m),new qn,new k(p,M,w))),_}),n=Pr(e,!1),s=n.attributes.position;let r=1/0,o=-1/0;for(let g=0;g<s.count;g++)r=Math.min(r,s.getY(g)),o=Math.max(o,s.getY(g));const a=new Nt("#c6d3e2"),c=new Nt("#fffbf2"),l=new Float32Array(s.count*3),u=new Nt;for(let g=0;g<s.count;g++){const v=xr(-.35,.7,(s.getY(g)-r)/(o-r)*2.2-.6);u.copy(a).lerp(c,v),l[g*3]=u.r,l[g*3+1]=u.g,l[g*3+2]=u.b}n.setAttribute("color",new Be(l,3)),n.computeVertexNormals();const h=new fn({vertexColors:!0,transparent:!0,opacity:.96,depthWrite:!1,fog:!1,toneMapped:!1});return{clouds:[[-52,37,-98,6.4,.9],[22,45,-126,8.2,.65],[78,35,-86,5.4,.8],[-10,51,-148,7.2,.55],[-96,39,-58,6.2,.75],[104,43,-132,7,.6],[6,32,-68,4.2,1],[146,38,-40,5.2,.7]].map(([g,v,m,p,M],w)=>{const _=new mt(n,h);return _.position.set(g,v,m),_.scale.set(p,p*.8,p),_.rotation.y=w*.7,_.renderOrder=-50,i.add(_),{mesh:_,speed:M}}),mat:h}}function y2(i,t,e){return ee.PATHS.map((s,r)=>{const o=new V0(s.pts.map(([p,M])=>new k(p,0,M)),!1,"centripetal",.5),a=o.getLength(),c=Math.max(18,Math.round(a*2.4)),l=o.getSpacedPoints(c),u=l.map(p=>[p.x,p.z]),h=new Float32Array((c+1)*2*3),f=new Float32Array((c+1)*2*2),d=[];let g=0;for(let p=0;p<=c;p++){const M=l[p],w=l[Math.min(p+1,c)],_=l[Math.max(p-1,0)];let A=w.x-_.x,R=w.z-_.z;const P=Math.hypot(A,R)||1;A/=P,R/=P;const F=-R,S=A;p>0&&(g+=Math.hypot(M.x-l[p-1].x,M.z-l[p-1].z));const b=1+.07*Math.sin(p*1.3+r*2.1)+.04*Math.sin(p*.57+r),O=s.width*.5*b,q=.032+.006*Math.sin(p*.8+r),tt=M.x+F*O,ct=M.z+S*O,et=M.x-F*O,j=M.z-S*O;if(h.set([tt,q,ct,et,q,j],p*6),f.set([0,g/2.6,1,g/2.6],p*4),p<c){const ot=p*2;d.push(ot,ot+2,ot+1,ot+1,ot+2,ot+3)}}const v=new ke;v.setAttribute("position",new Be(h,3)),v.setAttribute("uv",new Be(f,2)),v.setIndex(d),v.computeVertexNormals();const m=new mt(v,t.path);return m.receiveShadow=!0,m.renderOrder=1,i.add(m),{...s,curve:o,samples:u,len:a,mesh:m}})}function M2(i){const t=[],e=(a,c,l,u,h,f={})=>{const{rx:d=0,ry:g=0,rz:v=0,sx:m=1,sy:p=1,sz:M=1}=f,w=a.index?a.toNonIndexed():a;w!==a&&a.dispose();const _=c&&c.isColor?c:new Nt(c),A=w.attributes.position,R=new Float32Array(A.count*3);for(let P=0;P<A.count;P++)R[P*3]=_.r,R[P*3+1]=_.g,R[P*3+2]=_.b;w.setAttribute("color",new Be(R,3)),w.applyMatrix4(new _e().compose(new k(l,u,h),new qn().setFromEuler(new Cn(d,g,v,"YXZ")),new k(m,p,M))),t.push(w)},n=new Nt(i.color||16050127),s=new Nt(i.accent||14254922),r=new Nt(3155230);if(i.type==="chicken"){const a=n.clone().multiplyScalar(.82),c=new Nt(16774369),l=new Nt(13916734),u=new Nt(15245627);for(const h of[-1,1])e(new ge(.018,.023,.17,6),s,h*.085,.085,.01),e(new tn(.075,.022,.125),s,h*.085,.018,.055),e(new $t(.026,6,5),r,h*.083,.65,.285),e(new $t(.055,6,5),l,h*.05,.555,.33,{sy:1.15});e(new $t(.26,10,8),n,0,.35,-.03,{sx:.92,sy:.88,sz:1.16}),e(new $t(.155,8,6),c,0,.35,.15,{sy:.95,sz:.72});for(const h of[-1,1])e(new $t(.13,8,6),a,h*.225,.35,-.03,{sx:.34,sy:.75,sz:1.05});e(new Sn(.115,.34,7),s,0,.48,-.34,{rx:-1.05,sx:.9,sz:.6});for(const h of[-1,1])e(new Sn(.075,.25,6),s,h*.085,.49,-.32,{rx:-1,rz:-h*.28,sz:.6});e(new $t(.145,10,8),n,0,.62,.18,{sx:.92,sy:.95}),e(new Sn(.048,.13,6),u,0,.62,.365,{rx:Math.PI/2,sx:.82}),e(new $t(.04,6,5),l,0,.555,.315,{sx:.85,sy:1.1});for(const h of[.13,.2,.27])e(new $t(.045,6,5),l,0,.75+(h===.2?.025:0),h,{sy:1.35,sz:.9})}else if(i.type==="sheep"){const a=n,c=n.clone().multiplyScalar(.94),l=n.clone().lerp(new Nt(16777215),.16),u=s.clone().multiplyScalar(.72);for(const f of[-1,1])for(const d of[-1,1])e(new ge(.05,.056,.34,7),s,f*.22,.17,d*.25),e(new ge(.06,.062,.07,7),u,f*.22,.035,d*.25+.008);e(new ei(.41,1),a,0,.64,0,{sx:.95,sy:.86,sz:1.2});const h=[[0,.83,-.06,.25,l],[.24,.72,.17,.23,c],[-.24,.72,.17,.23,l],[.22,.7,-.28,.23,c],[-.22,.7,-.28,.23,a],[0,.67,.38,.22,l],[0,.7,-.44,.22,c]];for(const[f,d,g,v,m]of h)e(new ei(v,1),m,f,d,g,{sy:.9});e(new $t(.19,10,8),s,0,.73,.5,{sx:.88,sy:.92,sz:1.08}),e(new ei(.17,1),l,0,.87,.42,{sx:1.15,sy:.72,sz:1});for(const f of[-1,1])e(new $t(.09,7,5),s,f*.205,.77,.46,{rx:.1,ry:f*.3,rz:-f*.55,sx:.52,sy:1,sz:.8}),e(new $t(.026,6,5),r,f*.09,.765,.66);if(e(new $t(.045,6,5),r,0,.675,.675,{sx:1.15,sy:.72,sz:.7}),e(new ei(.1,1),l,0,.66,-.5),i.kind==="Ram"){const f=new Nt(13151618);for(const d of[-1,1])e(new dn(.085,.028,5,9),f,d*.19,.85,.48,{rx:.3,ry:d*.35,rz:d*.25})}}else{const a=n.clone().multiplyScalar(.84),c=new Nt(16774108);e(new $t(.2,12,9),n,0,.15,-.03,{sx:.95,sy:.76,sz:1.28}),e(new $t(.13,8,6),c,0,.16,.13,{sy:.9,sz:.76});for(const l of[-1,1])e(new $t(.13,8,6),a,l*.185,.17,-.04,{sx:.32,sy:.65,sz:.95});e(new Sn(.09,.22,7),a,0,.24,-.31,{rx:-1.15,sx:.9,sz:.55}),e(new $t(.095,8,6),n,0,.32,.17,{sy:1.1}),e(new $t(.12,10,8),n,0,.44,.23,{sy:.95,sz:1.05}),e(new $t(.04,6,5),c,0,.47,.215,{sx:.9,sy:.8,sz:1.15}),e(new Sn(.07,.17,7),s,0,.41,.385,{rx:Math.PI/2,sz:.5});for(const l of[-1,1])e(new $t(.021,6,5),r,l*.08,.475,.315)}const o=Pr(t,!1);return t.forEach(a=>a.dispose()),o.computeBoundingSphere(),o}function w2(i,t,e){const n=qv(t),s=d2(n),r=new Ul,o={boxes:[],circles:[]},a=new Hp(14085375,8819564,1.05);i.add(a);const c=new qp(16773340,.16);i.add(c);const l=new Xp(16773850,2.9);l.castShadow=!!e.shadows;const u=e.shadowSize||2048;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-25,l.shadow.camera.right=25,l.shadow.camera.top=25,l.shadow.camera.bottom=-25,l.shadow.camera.near=1,l.shadow.camera.far=120,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.target.position.set(0,0,0),i.add(l),i.add(l.target);const h=new Ta(16758629,0,10,2);h.position.set(3.86,2.36,-5.42),i.add(h);const f=new Ta(16760436,0,9,2);f.position.set(5.4,2.25,2.85),i.add(f),i.fog=new tu(14083821,.0052),i.environment=g2(t),i.environmentIntensity=.55;const d=x2(i),g=v2(i),v=_2(i),m=p2(),p={};for(const I of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[I]=new Nt;const M=new Nt;{const T=new bn(240,240,104,104);T.rotateX(-Math.PI/2);const C=T.attributes.position,z=new Float32Array(C.count*3),E=new Nt("#ffffff"),D=new Nt("#e3edcc"),H=new Nt("#f1e7c9"),nt=new Nt("#d6e3b8"),Q=new Nt;for(let ht=0;ht<C.count;ht++){const Pt=C.getX(ht),Ot=C.getZ(ht);C.setY(ht,bs(Pt,Ot));const ie=.5+.5*Math.sin(Pt*.085+1.3)*Math.cos(Ot*.072-.6),re=.5+.5*Math.sin(Pt*.17-Ot*.13+.9),ue=.5+.5*Math.cos(Pt*.055+Ot*.09+2.2);Q.copy(E).lerp(D,Jn(ie*.7,0,1)),Q.lerp(H,Jn(ue*.3,0,.35)),Q.lerp(nt,Jn((re-.45)*.6,0,.35)),z[ht*3]=Q.r,z[ht*3+1]=Q.g,z[ht*3+2]=Q.b}T.setAttribute("color",new Be(z,3)),T.computeVertexNormals(),n.grass.repeat.set(44,44),s.grassGround.map=n.grass;const xt=new mt(T,s.grassGround);xt.receiveShadow=!0,xt.matrixAutoUpdate=!1,i.add(xt)}const w=y2(i,s);function _(I,x){let T={dist:1/0,halfWidth:1,surface:"grass",name:""};for(const C of w){const z=C.width*.5,E=C.samples;for(let D=0;D<E.length-1;D++){const{d2:H,t:nt}=f2(I,x,E[D][0],E[D][1],E[D+1][0],E[D+1][1]),Q=Math.sqrt(H)-z*(1-.06*nt);Q<T.dist&&(T={dist:Q,halfWidth:z,surface:C.surface,name:C.name})}}return T}const A={scene:i,batch:r,mats:s,tex:n,heightAt:bs,isFreeGround:(I,x,T=.6)=>!(Math.hypot(I,x)>33.5||I>-11.2-T&&I<-1.3+T&&x>-.5-T&&x<8.9+T||Math.hypot(I-ee.POND.x,x-ee.POND.z)<5.5+T||_(I,x).dist<.1+T||I>1.9-T&&I<9.1+T&&x>-11.8-T&&x<-5.2+T||I>3.4-T&&I<7.4+T&&x>.5-T&&x<3.2+T||I>-14.2-T&&I<-7.1+T&&x>-14.2-T&&x<-8.2+T)},R=Yv(A);Zv(A),Kv(A),Jv(A),jv(A),Qv(A),t2(A),e2(A),n2(A),i2(A),s2(A);const P=ee.FIELD;for(let I=0;I<3;I++)for(let x=0;x<3;x++){const T=P.xs[x],C=P.zs[I],z=P.frameSize/2;for(const[E,D,H,nt]of[[P.frameSize+.16,.2,0,z],[P.frameSize+.16,.2,0,-z],[.2,P.frameSize+.16,z,0],[.2,P.frameSize+.16,-z,0]])W(r,s.wood,E,.28,D,T+H,.14,C+nt,{uv:[2.4,.3]});for(const E of[-1,1])for(const D of[-1,1])W(r,s.woodDark,.22,.42,.22,T+E*z,.21,C+D*z,{uv:[.25,.45]})}r.build(i);const F=u2(s,n,ee.INTERIOR);i.add(F.group);let S=!1,b=!0,O=0,q=0;const tt=1.95;function ct(I,x=!1){O=I?1:0,x&&(q=O,R.door&&(R.door.rotation.y=q*tt))}function et(I){R.door&&(q=Zh(q,O,10,I),R.door.rotation.y=q*tt)}const j={x:ee.POND.x,z:ee.POND.z,r:ee.POND.r},ot=new Ul;let it,Lt;{const I=j,x=56,T=[],C=[];for(let Ct=0;Ct<=x;Ct++){const Qt=Ct/x*Qe,ce=I.r*sa(Qt),De=ce+.03,qe=ce+1.05+.22*Math.sin(Qt*9+.6)+.12*Math.sin(Qt*4);if(T.push(Math.cos(Qt)*De,.028,Math.sin(Qt)*De,Math.cos(Qt)*qe,.036,Math.sin(Qt)*qe),Ct<x){const Ue=Ct*2;C.push(Ue,Ue+1,Ue+2,Ue+1,Ue+3,Ue+2)}}const z=new ke;z.setAttribute("position",new be(T,3)),z.setIndex(C),z.computeVertexNormals();const E=new mt(z,s.pondShore);E.receiveShadow=!0,E.renderOrder=0,i.add(E);const D=new Cr(I.r,64).toNonIndexed(),H=D.attributes.position;for(let Ct=0;Ct<H.count;Ct++){const Qt=H.getX(Ct),ce=H.getY(Ct),De=Math.atan2(ce,Qt),qe=sa(De);H.setXY(Ct,Qt*qe,ce*qe)}D.computeVertexNormals(),Lt={uTime:{value:0},uDeep:{value:new Nt("#2f6b7a")},uShallow:{value:new Nt("#74aaa4")},uSkyColor:{value:new Nt("#4a8fdf").lerp(new Nt("#c8e4fa"),.55)},uHorizon:{value:new Nt("#c8e4fa")},uSunColor:{value:new Nt("#fff6e4")},uSunDir:{value:new k(.4,.7,.5).normalize()},uNight:{value:0}};const nt=new Ti({uniforms:Lt,transparent:!0,depthWrite:!1,vertexShader:`
        uniform float uTime;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vec3 p = position;
          float w = sin(p.x * 1.7 + uTime * 1.15) * 0.032 + sin(p.y * 2.3 - uTime * 0.85) * 0.026 + sin((p.x + p.y) * 3.4 + uTime * 1.8) * 0.011;
          p.z += w;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorld = wp.xyz;
          vUv = uv;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        uniform vec3 uSkyColor;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uNight;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vec2 p = vWorld.xz;
          float c1 = cos(p.x * 2.3 + uTime * 1.25) * cos(p.y * 2.7 - uTime * 0.95);
          float r1 = sin(p.x * 2.3 + uTime * 1.25) * cos(p.y * 2.7 - uTime * 0.95);
          vec3 n = normalize(vec3(-0.12 * c1 + 0.045 * sin(p.y * 4.4 + uTime * 1.7), 1.0, 0.11 * sin(p.y * 2.7 - uTime * 0.95) * sin(p.x * 2.3 + uTime * 1.25) + 0.05 * sin(p.x * 3.9 - uTime * 1.3)));
          vec3 V = normalize(cameraPosition - vWorld);
          float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.6);
          vec3 col = mix(uDeep, uShallow, 0.42 + 0.22 * r1);
          col = mix(col, uSkyColor, clamp(fres * 0.85 + 0.1, 0.0, 0.9));
          col = mix(col, uHorizon, fres * 0.3);
          vec3 H = normalize(normalize(uSunDir) + V);
          float spec = pow(max(dot(n, H), 0.0), 150.0) * 1.9 + pow(max(dot(n, H), 0.0), 20.0) * 0.15;
          col += uSunColor * spec * (1.0 - uNight * 0.65);
          float edge = smoothstep(0.36, 0.51, length(vUv - 0.5));
          col = mix(col, uShallow + vec3(0.06), edge * 0.28 + 0.04 * sin(p.x * 5.0 + p.y * 4.0 + uTime * 2.2));
          float alpha = mix(0.9, 0.96, edge);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});it=new mt(D,nt),it.rotation.x=-Math.PI/2,it.position.set(I.x,.075,I.z),it.renderOrder=2,i.add(it);const Q=es(60606);for(let Ct=0;Ct<22;Ct++){const Qt=Q()*Qe;if(Math.abs(Math.atan2(Math.sin(Qt-2.98),Math.cos(Qt-2.98)))<.4)continue;const De=I.r*sa(Qt)+(Q()*1.1-.1),qe=.2+Q()*.42;pn(ot,[s.rock,s.rockLight,s.rockDark][Math.floor(Q()*3)],qe,I.x+Math.cos(Qt)*De,.08+qe*.25,I.z+Math.sin(Qt)*De,{detail:0,sy:.55+Q()*.25,sx:.9+Q()*.4,ry:Q()*6,sz:.9})}for(const Ct of[.35,1.55,2.45,-2.55,-1.9,-.75]){const Qt=I.r*sa(Ct)-.25,ce=I.x+Math.cos(Ct)*Qt,De=I.z+Math.sin(Ct)*Qt;for(let qe=0;qe<8;qe++){const Ue=Q()*Qe,di=Q()*.42,Se=.9+Q()*.75,Je=ce+Math.cos(Ue)*di,je=De+Math.sin(Ue)*di;he(ot,s.reed,.022,.038,Se,Je,.05+Se/2,je,{rz:(Q()-.5)*.2,rx:(Q()-.5)*.16,seg:5}),ln(ot,s.reed,.075,.6,Je+(Q()-.5)*.15,.38,je+(Q()-.5)*.15,{rz:(Q()-.5)*.75,rx:(Q()-.5)*.5,seg:4}),qe<3&&(he(ot,s.cattail,.065,.065,.3,Je,.08+Se+.02,je,{rz:(Q()-.5)*.1,seg:6}),he(ot,s.cattail,.012,.012,.18,Je,.08+Se+.26,je,{seg:4}))}}const xt=[[-1.1,.9,.36],[.5,1.6,.3],[-1.9,-.3,.32],[1.2,.2,.27],[.2,-1.7,.34],[-.2,2.2,.25],[2.35,-.65,.28],[-2.1,1.3,.24]];for(const[Ct,Qt,ce]of xt)he(ot,s.lilyPad,ce,ce,.028,I.x+Ct,.105,I.z+Qt,{seg:12}),ce>.27&&(pn(ot,Q()<.5?s.lotusPink:s.lotusWhite,.1,I.x+Ct+.06,.15,I.z+Qt-.04,{detail:1,sy:.75}),kn(ot,s.blossomYellow,.045,I.x+Ct+.06,.21,I.z+Qt-.04,{ws:6,hs:4}));const ht=15.45,Pt=1.65,Ot=-.62,ie=Math.cos(Ot),re=Math.sin(Ot),ue=(Ct,Qt)=>[ht+Ct*ie+Qt*re,Pt-Ct*re+Qt*ie],oe=(Ct,Qt,ce,De,qe,Ue,di,Se={})=>{const[Je,je]=ue(qe,di);W(ot,Ct,Qt,ce,De,Je,Ue,je,{ry:Ot,...Se})};oe(s.boat,2.7,.13,.72,0,.11,0,{uv:[2.4,.7]});for(const Ct of[-1,1])oe(s.boat,2.85,.42,.09,0,.29,Ct*.47,{rx:-Ct*.28,uv:[2.5,.4]}),oe(s.boatTrim,2.88,.075,.1,0,.49,Ct*.55,{rx:-Ct*.28});oe(s.boat,.12,.42,1.02,-1.38,.29,0);{const[Ct,Qt]=ue(1.48,0);ln(ot,s.boat,.5,.72,Ct,.3,Qt,{rz:-Math.PI/2,ry:Ot,sx:.5,sy:1,sz:1.08,uv:[1,1]});const[ce,De]=ue(1.48,0);W(ot,s.boatTrim,.07,.07,.9,ce,.48,De,{ry:Ot})}for(const Ct of[-.55,.35])oe(s.boatTrim,.26,.06,.92,Ct,.39,0,{uv:[.3,.9]});oe(s.wood,2.15,.055,.055,.05,.51,.22,{ry:0,rz:.02});{const[Ct,Qt]=ue(1.02,.34);W(ot,s.wood,.58,.035,.2,Ct,.5,Qt,{ry:Ot+.18,uv:[.5,.2]})}oe(s.blossomWhite,.42,.08,.48,-.3,.37,0,{ry:0,uv:[.4,.4]})}ot.build(i);const U={x:ee.WINDMILL.x,z:ee.WINDMILL.z,rotor:null,speed:.42};{const I=new de;I.position.set(U.x,6.32,U.z+1.02);const x=s.woodDark,T=s.woodCream;s.whiteCloth||s.woodCream;const C=new mt(new ge(.3,.34,.42,12),x);C.rotation.x=Math.PI/2,C.castShadow=!0,I.add(C);const z=new mt(new $t(.19,10,7),s.brass);z.position.z=.24,I.add(z);const E=new Un({color:15984592,roughness:.95,side:ze});for(let D=0;D<4;D++){const H=new de;H.rotation.z=D*Math.PI/2;const nt=new mt(new tn(.13,4.5,.11),T);nt.position.y=2.2,nt.castShadow=!0,H.add(nt);const Q=new mt(new tn(.95,2.95,.045),E);Q.position.set(.56,2.88,.02),Q.castShadow=!0,H.add(Q);for(const xt of[1.45,2.45,3.45,4.3]){const ht=new mt(new tn(1.1,.07,.07),s.wood);ht.position.set(.52,xt,.05),H.add(ht)}I.add(H)}i.add(I),U.rotor=I}const rt=[];{const I=es(4747);for(let x=0;x<7;x++){const T=new fn({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),C=new mt(new ei(.3,1),T);C.userData={age:x/7*6.2,life:6.2,phase:I()*6.28,drift:.22+I()*.2,baseScale:.7+I()*.5},C.frustumCulled=!1,i.add(C),rt.push(C)}}const yt=new de;let Wt=null;{yt.position.copy(R.catSpot);const I=new Un({color:14257994,roughness:.85}),x=new Un({color:16115405,roughness:.9}),T=new Un({color:3943973,roughness:.8}),C=new mt(new $t(1,12,9),I);C.scale.set(.25,.23,.38),C.position.set(0,.22,0),yt.add(C);const z=new mt(new $t(1,10,7),x);z.scale.set(.17,.19,.2),z.position.set(0,.25,.22),yt.add(z);const E=new mt(new $t(.19,12,9),I);E.position.set(0,.47,.27),yt.add(E);const D=new mt(new $t(1,9,7),x);D.scale.set(.1,.075,.085),D.position.set(0,.42,.42),yt.add(D);const H=new mt(new $t(.032,6,5),T);H.position.set(0,.44,.495),yt.add(H);for(const xt of[-1,1]){const ht=new mt(new Sn(.07,.13,5),I);ht.position.set(xt*.105,.64,.25),ht.rotation.z=-xt*.18,yt.add(ht);const Pt=new mt(new $t(.027,6,5),T);Pt.position.set(xt*.075,.5,.43),yt.add(Pt);const Ot=new mt(new $t(1,8,6),x);Ot.scale.set(.07,.055,.1),Ot.position.set(xt*.12,.06,.3),yt.add(Ot)}Wt=new de,Wt.position.set(.08,.13,-.32);const nt=new mt(new ge(.045,.06,.62,7),I);nt.position.set(.2,.17,-.14),nt.rotation.set(.9,0,-.85),Wt.add(nt);const Q=new mt(new $t(.07,7,6),x);Q.position.set(.43,.34,-.38),Wt.add(Q),yt.add(Wt),yt.traverse(xt=>{xt.isMesh&&(xt.castShadow=!0,xt.receiveShadow=!0)}),yt.rotation.y=.45,i.add(yt)}const Jt=[];{const I=[[2.6,-5.2],[-1.4,9.6],[8.4,-3.6],[-12.8,5.4],[10.7,.1],[4,10.2]],x=[15971149,16183519,14711381,15846485,10405864,15971149];for(let T=0;T<I.length;T++){const C=new de,z=new fn({color:x[T],side:ze,toneMapped:!1}),E=new Cr(.12,5),D=new de,H=new de,nt=new mt(E,z);nt.rotation.x=-Math.PI/2,nt.position.z=0,nt.scale.set(1,1.45,1);const Q=new mt(E,z);Q.rotation.x=-Math.PI/2,Q.scale.set(1,1.45,1),D.add(nt),H.add(Q),C.add(D,H),C.userData={wl:D,wr:H,ax:I[T][0],az:I[T][1],phase:T*1.71,i:T},C.visible=!1,i.add(C),Jt.push(C)}}const Xt=[];{const I=new fn({color:3753795,side:ze,toneMapped:!0}),x=new bn(.42,.14);for(let T=0;T<6;T++){const C=new de,z=new mt(x,I);z.position.x=-.2;const E=new mt(x,I);E.position.x=.2,z.rotation.x=-Math.PI/2,E.rotation.x=-Math.PI/2,C.add(z,E),C.userData={wl:z,wr:E,radius:20+T*4.5,height:17+T%3*3.2,speed:.1+T%4*.025,phase:T*1.3,cx:-4+T%3*8,cz:-8-T%2*10},i.add(C),Xt.push(C)}}const J={points:null,bases:[],mat:null};{const x=es(1212),T=new Float32Array(330);for(let z=0;z<110;z++){const E=x()*Qe,D=2+Math.sqrt(x())*20,H=Math.cos(E)*D,nt=Math.sin(E)*D,Q=.5+x()*3.4;J.bases.push([H,Q,nt,x()*Qe,.5+x()*.8]),T.set([H,Q,nt],z*3)}const C=new ke;C.setAttribute("position",new Be(T,3)),J.mat=new Sa({map:n.glow,size:.11,sizeAttenuation:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:ga,color:16773316,fog:!1,toneMapped:!1}),J.points=new Al(C,J.mat),J.points.frustumCulled=!1,i.add(J.points)}const lt={points:null,bases:[],mat:null};{const x=es(3434),T=new Float32Array(126);for(let z=0;z<42;z++){const E=x()*Qe,D=4+Math.sqrt(x())*24;let H=Math.cos(E)*D,nt=Math.sin(E)*D;if(x()<.35){const xt=x()*Qe,ht=4.6+x()*4.5;H=ee.POND.x+Math.cos(xt)*ht,nt=ee.POND.z+Math.sin(xt)*ht}const Q=.5+x()*2.6;lt.bases.push([H,Q,nt,x()*Qe,.7+x()*1.1,.2+x()*.35]),T.set([H,Q,nt],z*3)}const C=new ke;C.setAttribute("position",new Be(T,3)),lt.mat=new Sa({map:n.glow,size:.5,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:ga,color:16769162,fog:!1,toneMapped:!1}),lt.points=new Al(C,lt.mat),lt.points.frustumCulled=!1,i.add(lt.points)}const At=[],Ft=(()=>{const I=new ei(.09,0),x=new fn({color:16777215,toneMapped:!1}),T=new Xo(I,x,72);T.instanceMatrix.setUsage(Uu),T.frustumCulled=!1;const C=new _e().makeScale(0,0,0),z=new Nt(1,1,1);for(let E=0;E<72;E++)T.setMatrixAt(E,C),T.setColorAt(E,z),At.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:.1,gravity:9});return T.instanceColor.needsUpdate=!0,i.add(T),T})(),Ht=new _e,ae=new qn,xe=new k,B=new k,Mt=new Nt;let dt=0;function gt(I,x,T,C,z,E,D,H,nt,Q){let xt=0;for(;At[dt].active&&xt++<72;)dt=(dt+1)%72;const ht=At[dt];ht.active=!0,ht.x=I,ht.y=x,ht.z=T,ht.vx=C,ht.vy=z,ht.vz=E,ht.life=nt,ht.maxLife=nt,ht.size=H,ht.gravity=Q,Ft.setColorAt(dt,Mt.set(D)),Ft.instanceColor.needsUpdate=!0,dt=(dt+1)%72}const pt={soil:["#6e4d35","#87613f","#553a27","#9a7450"],water:["#8fc6d8","#6db0cb","#c3e6ef","#5a9fbe"],harvest:["#f5cf72","#f7e2a1","#eab458","#fff2c9"],leaf:["#7ca653","#98bd68","#5f9147"],dust:["#d9c9ab","#c5b696","#e8dcc4"],magic:["#f3cf76","#fff2c0","#efb35a"]};function Dt(I,x,T,C,z={}){const E=pt[I]||pt.soil,D={soil:{n:10,speed:1.5,up:2.1,size:.095,life:.55,gravity:10},water:{n:14,speed:1.15,up:2.3,size:.075,life:.68,gravity:8},harvest:{n:16,speed:1.9,up:2.9,size:.085,life:.9,gravity:4.2},leaf:{n:9,speed:1.2,up:1.7,size:.1,life:1,gravity:2.4},dust:{n:3,speed:.5,up:.5,size:.085,life:.55,gravity:.6},magic:{n:12,speed:1.3,up:2.2,size:.07,life:1.1,gravity:1.2}}[I]||{},H=z.n??D.n??8;for(let nt=0;nt<H;nt++){const Q=Math.random()*Qe,xt=(D.speed||1)*(.35+Math.random()*.8);gt(x+(Math.random()-.5)*(z.spread??.5),T+Math.random()*.1,C+(Math.random()-.5)*(z.spread??.5),Math.cos(Q)*xt,(D.up||2)*(.5+Math.random()*.75),Math.sin(Q)*xt,E[Math.floor(Math.random()*E.length)],(D.size||.08)*(.65+Math.random()*.8),(D.life||.6)*(.7+Math.random()*.55),D.gravity??8)}}const Et={value:0},It={boxes:[{minX:-11,maxX:-1.4,minZ:-.35,maxZ:8.95,pad:.12},{minX:1.9,maxX:9.2,minZ:-11.9,maxZ:-4.9,pad:.25},{minX:3.3,maxX:7.4,minZ:.5,maxZ:3.1,pad:.3},{minX:-14.3,maxX:-6.9,minZ:-14.3,maxZ:-8,pad:.3},{minX:.35,maxX:1.15,minZ:-5.95,maxZ:-5.15,pad:.2}],circles:[[ee.WELL.x,ee.WELL.z,1.45],[ee.WINDMILL.x,ee.WINDMILL.z,2.1],[2.08,5.62,.35],[2.82,4.15,.3],[7.5,1.85,.8],[9.8,-1.35,1],[-1.25,9.15,.85],[-5.8,-8.15,1.5],[4.18,-5.15,.4],[6.95,-5.2,.4],[-11.65,.35,.45]]};for(const[I,x,T]of A.heroTrees)It.circles.push([I,x,.7+T*.45]);function se(I,x,T=0){if(Math.hypot(I,x)>33.2||Math.hypot(I-j.x,x-j.z)<5.6+T)return!1;for(const z of It.boxes)if(I>z.minX-T&&I<z.maxX+T&&x>z.minZ-T&&x<z.maxZ+T)return!1;for(const[z,E,D]of It.circles)if((I-z)**2+(x-E)**2<(D+.15+T)**2)return!1;return!(_(I,x).dist<.12+T)}function ne(I){return I.onBeforeCompile=x=>{x.uniforms.uWindTime=Et,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float windPhase = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.8;
            float windAmt = sin(uWindTime * 1.55 + windPhase) + 0.45 * sin(uWindTime * 3.25 + windPhase * 1.6);
            float windBend = uv.y * uv.y;
            transformed.x += windAmt * 0.07 * windBend;
            transformed.z += windAmt * 0.035 * windBend;
          #endif
        `)},I.customProgramCacheKey=()=>"refarm-wind",I}{const I=es(5150);{const T=new bn(.68,.56);T.translate(0,.28,0);const C=T.clone();C.rotateY(Math.PI/2);const z=Pr([T,C],!1),E=ne(new Ea({map:n.tuft,alphaTest:.42,side:ze})),D=e.tufts??820,H=new Xo(z,E,D),nt=new We,Q=new Nt;let xt=0,ht=0;for(;xt<D&&ht++<D*14;){const Pt=I()*Qe,Ot=Math.sqrt(I())*33,ie=Math.cos(Pt)*Ot,re=Math.sin(Pt)*Ot;if(!se(ie,re,.02))continue;const ue=bs(ie,re);nt.position.set(ie,ue+.01,re),nt.rotation.set(0,I()*Qe,0);const oe=.62+I()*.72;nt.scale.set(oe,oe*(.8+I()*.35),oe),nt.updateMatrix(),H.setMatrixAt(xt,nt.matrix);const Ct=.78+I()*.28;Q.setRGB(Ct*(.94+I()*.08),Ct,Ct*(.86+I()*.1)),H.setColorAt(xt,Q),xt++}H.count=xt,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),H.frustumCulled=!1,H.receiveShadow=!1,H.castShadow=!1,i.add(H)}const x=[["flowerWhite",n.flowerWhite,e.flowers??64],["flowerYellow",n.flowerYellow,e.flowers??64],["flowerPink",n.flowerPink,e.flowers??52],["flowerLilac",n.flowerLilac,e.flowers??44]];for(const[T,C,z]of x){const E=new bn(.5,.64);E.translate(0,.32,0);const D=E.clone();D.rotateY(Math.PI/2);const H=Pr([E,D],!1),nt=ne(new Ea({map:C,alphaTest:.4,side:ze})),Q=new Xo(H,nt,z),xt=new We,ht=new Nt;let Pt=0,Ot=0;for(;Pt<z&&Ot++<z*24;){const ie=I()*Qe,re=Math.sqrt(I())*32,ue=Math.cos(ie)*re,oe=Math.sin(ie)*re;if(!se(ue,oe,.15))continue;xt.position.set(ue,bs(ue,oe)+.015,oe),xt.rotation.set(0,I()*Qe,0);const Ct=.7+I()*.5;xt.scale.set(Ct,Ct,Ct),xt.updateMatrix(),Q.setMatrixAt(Pt,xt.matrix);const Qt=.9+I()*.15;ht.setRGB(Qt,Qt,Qt),Q.setColorAt(Pt,ht),Pt++}Q.count=Pt,Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),Q.frustumCulled=!1,i.add(Q)}}const L=c2(),y={wheat:Uc("wheat"),carrot:Uc("carrot"),pumpkin:Uc("pumpkin")},V={};for(const I of Object.keys(y))V[I]=new k0({map:y[I],transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const st=[Fc(1),Fc(2),Fc(3)],vt=new bn(2.14,2.14).rotateX(-Math.PI/2),ft=(()=>{const I=new bn(2.16,2.16,10,10);I.rotateX(-Math.PI/2);const x=I.attributes.position;for(let T=0;T<x.count;T++){const C=x.getX(T),z=x.getZ(T),D=.028*Math.abs(Math.sin((z+1.08)/2.16*Math.PI*4))+.012*Math.sin(C*3.1+z*2.3)*Math.cos(z*2.7);x.setY(T,D-.02)}return I.computeVertexNormals(),I})(),qt=new Nt("#ffffff"),Z=new Nt("#82766c"),at=[],Y=es(8080);for(let I=0;I<3;I++)for(let x=0;x<3;x++){const T=I*3+x,C=P.xs[x],z=P.zs[I],E=new de;E.position.set(C,0,z);const D=new de,H=new mt(vt,s.wildGround);H.position.y=.105,H.receiveShadow=!0,D.add(H);const nt=new mt(st[T%3],s.wildPlant);nt.position.y=.1,nt.rotation.y=Y()*Qe,nt.castShadow=!1,nt.receiveShadow=!0,D.add(nt),E.add(D);const Q=s.soilBase.clone(),xt=new mt(ft,Q);xt.position.y=.105,xt.receiveShadow=!0,xt.castShadow=!1,xt.visible=!1,E.add(xt);const ht=new de;ht.position.y=.1;const Pt={};for(const ie of["wheat","carrot","pumpkin"])Pt[ie]=L[ie].map((re,ue)=>{const oe=new mt(re,s.crop);return oe.position.y=.04,oe.visible=!1,oe.castShadow=!0,oe.receiveShadow=!1,oe.frustumCulled=!0,ht.add(oe),oe});ht.visible=!1,E.add(ht),i.add(E);const Ot=new ep(V.wheat);Ot.position.set(C,zc.wheat+.5,z),Ot.scale.set(.62,.62,1),Ot.visible=!1,Ot.renderOrder=8,i.add(Ot),at.push({id:T,col:x,row:I,x:C,z,group:E,wildGroup:D,soilMesh:xt,soilMat:Q,cropGroup:ht,cropMeshes:Pt,sprite:Ot,state:"wild",crop:null,progress:0,moisture:0,popT:0,wet:0,visibleStage:-1,visibleCrop:null,readyPulse:0})}const X=(()=>{const I=document.createElement("canvas");I.width=256,I.height=256;const x=I.getContext("2d");x.clearRect(0,0,256,256),x.strokeStyle="rgba(255,244,214,0.98)",x.lineWidth=10,x.shadowColor="rgba(255,206,110,0.95)",x.shadowBlur=20,x.beginPath(),x.roundRect(16,16,224,224,42),x.stroke(),x.strokeStyle="#f3c766",x.lineWidth=4,x.beginPath(),x.roundRect(28,28,200,200,32),x.stroke(),x.fillStyle="#fff6dc";for(const[C,z]of[[28,28],[228,28],[28,228],[228,228]])x.beginPath(),x.arc(C,z,7,0,Qe),x.fill();const T=new nu(I);return T.colorSpace=wn,T})(),$=new fn({map:X,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}),ut=new mt(new bn(3.12,3.12),$);ut.rotation.x=-Math.PI/2,ut.position.y=.06,ut.visible=!1,ut.renderOrder=4,i.add(ut);function wt(I,x=!1){const T=I.state==="wild";I.wildGroup.visible=T,I.soilMesh.visible=!T;const C=!T&&!!I.crop;I.cropGroup.visible=C;let z=0;C&&(z=I.progress>=1?2:I.progress>=.34?1:0);for(const E of["wheat","carrot","pumpkin"])I.cropMeshes[E].forEach((D,H)=>{D.visible=C&&I.crop===E&&H===z});C?(I.sprite.material=V[I.crop],I.sprite.visible=I.progress>=1,I.sprite.position.set(I.x,zc[I.crop]+.48,I.z)):I.sprite.visible=!1,I.visibleStage=z,I.visibleCrop=I.crop,x&&(I.popT=1)}o.boxes.push({minX:2,maxX:9,minZ:-11.85,maxZ:-5.58},{minX:1.12,maxX:4.08,minZ:-6.75,maxZ:-4.15},{minX:-14.05,maxX:-7.22,minZ:-14.05,maxZ:-8.42},{minX:-16.35,maxX:-13.15,minZ:-13.8,maxZ:-10.8},{minX:3.62,maxX:7.22,minZ:.82,maxZ:2.62},{minX:-12.08,maxX:-11.68,minZ:-.82,maxZ:9.45},{minX:-12.08,maxX:-1.6,minZ:-.82,maxZ:-.46}),o.circles.push({x:ee.WELL.x,z:ee.WELL.z,r:1.22},{x:ee.WINDMILL.x,z:ee.WINDMILL.z,r:1.95},{x:j.x,z:j.z,r:j.r*1.085+.05},{x:2.08,z:5.62,r:.28},{x:2.82,z:4.15,r:.22},{x:7.5,z:1.85,r:.72},{x:9.8,z:-1.35,r:.85},{x:-1.25,z:9.15,r:.65},{x:.75,z:-5.55,r:.58},{x:-5.8,z:-8.15,r:1.3},{x:4.18,z:-5.15,r:.32},{x:6.95,z:-5.2,r:.3},{x:-11.65,z:.35,r:.36});for(const[I,x,T]of A.heroTrees)o.circles.push({x:I,z:x,r:.5+T*.3});const _t=new Un({vertexColors:!0,roughness:.84,metalness:0}),Gt=es(77221),G=[];for(let I=0;I<zn.length;I++){const x=zn[I],T=new mt(M2(x),_t);T.castShadow=!0,T.receiveShadow=!1;const C=new de;C.add(T);const z=I/zn.length*Qe+.6,E=Math.min(x.zone.r*.5,.85)*(.4+Gt()*.5),D=x.type==="duck",H={def:x,group:C,mesh:T,x:x.zone.x+Math.cos(z)*E,z:x.zone.z+Math.sin(z)*E,y:0,yaw:z+1.2,targetYaw:0,tx:0,tz:0,wait:.3+Gt()*2.2,moving:!1,walkT:Gt()*6,speed:x.type==="chicken"?.58:x.type==="sheep"?.4:.3,phase:Gt()*Qe,peck:0,hop:0,ready:!1,markerH:x.type==="sheep"?1.45:D?.98:1.16};if(D)H.x=x.zone.x+Math.cos(z)*E*.6,H.z=x.zone.z+Math.sin(z)*E*.6,H.y=.075;else{const nt={x:H.x,z:H.z};Zn(nt,.32),H.x=nt.x,H.z=nt.z,H.y=bs(H.x,H.z)}H.tx=H.x,H.tz=H.z,C.position.set(H.x,H.y,H.z),C.rotation.y=H.yaw,i.add(C),G.push(H)}function St(I){const x=I.def.zone,T=I.def.type==="duck";for(let C=0;C<10;C++){const z=Gt()*Qe,E=Math.sqrt(Gt())*x.r,D=x.x+Math.cos(z)*E,H=x.z+Math.sin(z)*E;if(T){const Q=Math.atan2(x.z-j.z,x.x-j.x)+(Gt()-.5)*1.15,xt=j.r*(.59+Gt()*.18);I.tx=j.x+Math.cos(Q)*xt,I.tz=j.z+Math.sin(Q)*xt;return}else{if(Math.hypot(D-j.x,H-j.z)<j.r+.5)continue;const nt={x:D,z:H};if(Zn(nt,.34),Math.hypot(nt.x-D,nt.z-H)<.22){I.tx=nt.x,I.tz=nt.z;return}}}I.tx=I.def.zone.x,I.tz=I.def.zone.z}for(const I of G)I.tx=I.x,I.tz=I.z,St(I);const Tt=new Xo(new ei(.095,0),new fn({color:16777215,toneMapped:!1,transparent:!0,opacity:.95}),G.length);Tt.instanceMatrix.setUsage(Uu),Tt.frustumCulled=!1;const Yt={egg:16770723,wool:14479359,feather:14286816};for(let I=0;I<G.length;I++)Tt.setColorAt(I,Mt.set(Yt[G[I].def.product]||16777215));Tt.instanceColor&&(Tt.instanceColor.needsUpdate=!0),i.add(Tt);const Rt=new _e,bt=new qn,jt=new Cn,le=new k,Ae=new k;function Me(I,x){for(const T of G)if(T.def.id===I){T.ready=!!x;return}}function si(I){for(const x of G)if(x.def.id===I){x.hop=.52,x.wait=Math.min(x.wait,.45),x.moving=!1;return}}function Yn(I,x){for(let T=0;T<G.length;T++){const C=G[T],z=C.def.type==="duck";if(I>0){if(C.hop>0&&(C.hop=Math.max(0,C.hop-I)),C.peck>0&&(C.peck=Math.max(0,C.peck-I)),C.wait>0)C.wait=Math.max(0,C.wait-I),C.moving=!1;else{const ht=C.tx-C.x,Pt=C.tz-C.z,Ot=Math.hypot(ht,Pt);if(Ot<.1)C.moving=!1,C.wait=1.2+Gt()*3.2,Gt()<.64&&(C.peck=.65+Gt()*.55),St(C);else{const ie=C.speed*(z?.86+.18*Math.sin(x*.7+C.phase):1),re=Math.min(Ot,ie*I);C.x+=ht/Ot*re,C.z+=Pt/Ot*re,C.targetYaw=Math.atan2(ht,Pt),C.moving=!0,C.walkT+=I*(z?3.2:6.2+ie*3)}}for(let ht=0;ht<G.length;ht++){if(T===ht)continue;const Pt=G[ht],Ot=C.x-Pt.x,ie=C.z-Pt.z,re=Math.hypot(Ot,ie);if(re>1e-4&&re<.58){const ue=(.58-re)*(z?.25:.55)*Math.min(1,I*9);C.x+=Ot/re*ue,C.z+=ie/re*ue}}if(z){const ht=C.x-j.x,Pt=C.z-j.z,Ot=Math.hypot(ht,Pt)||1e-4,ie=j.r*.56,re=j.r*.82,ue=Jn(Ot,ie,re);ue!==Ot&&(C.x=j.x+ht/Ot*ue,C.z=j.z+Pt/Ot*ue),C.y=.075}else{const ht={x:C.x,z:C.z};Zn(ht,.3),C.x=ht.x,C.z=ht.z,C.y=bs(C.x,C.z)}C.moving&&(C.yaw+=h2(C.yaw,C.targetYaw)*(1-Math.exp(-6*I)))}const E=C.hop>0?1-C.hop/.52:1,D=C.hop>0?Math.sin(E*Math.PI)*.24:0,H=C.hop>0?Math.sin(E*Math.PI*2)*.055:0;let nt=0,Q=0,xt=0;if(z)nt=Math.sin(x*1.9+C.phase)*.014,Q=Math.sin(x*1.25+C.phase)*.035,xt=Math.sin(x*1.55+C.phase*1.3)*.05,C.moving&&(xt+=Math.sin(C.walkT)*.035,nt+=Math.abs(Math.sin(C.walkT*1.2))*.012);else if(nt=Math.abs(Math.sin(x*1.8+C.phase))*.006,C.moving)nt+=Math.abs(Math.sin(C.walkT))*.035,xt+=Math.sin(C.walkT)*(C.def.type==="sheep"?.035:.075),Q+=Math.sin(C.walkT)*.02;else if(C.peck>0){const ht=Math.abs(Math.sin(C.peck*12))*.36;Q+=ht,nt-=ht*.05}if(C.group.position.set(C.x,C.y+D,C.z),C.group.rotation.y=C.yaw,C.mesh.position.y=nt,C.mesh.rotation.x=Q+H,C.mesh.rotation.z=xt,C.ready){const ht=1+Math.sin(x*3.1+C.phase)*.13;le.set(C.x,C.y+C.markerH+Math.sin(x*2.2+C.phase)*.055+D*.35,C.z),Ae.setScalar(ht),bt.setFromEuler(jt.set(0,x*1.2+C.phase,0)),Rt.compose(le,bt,Ae),Tt.setMatrixAt(T,Rt)}else Rt.makeScale(0,0,0),Tt.setMatrixAt(T,Rt)}Tt.instanceMatrix.needsUpdate=!0}function wo(I,x,T){const C=Jn(I.x,T.minX,T.maxX),z=Jn(I.z,T.minZ,T.maxZ),E=I.x-C,D=I.z-z,H=E*E+D*D;if(H>=x*x)return!1;if(H>1e-8){const nt=Math.sqrt(H),Q=x-nt;I.x+=E/nt*Q,I.z+=D/nt*Q}else{const nt=I.x-T.minX,Q=T.maxX-I.x,xt=I.z-T.minZ,ht=T.maxZ-I.z,Pt=Math.min(nt,Q,xt,ht);Pt===nt?I.x=T.minX-x:Pt===Q?I.x=T.maxX+x:Pt===xt?I.z=T.minZ-x:I.z=T.maxZ+x}return!0}function Zn(I,x){if(S){const E=ee.INTERIOR;let D=!1;I.x<E.minX+x&&(I.x=E.minX+x,D=!0),I.x>E.maxX-x&&(I.x=E.maxX-x,D=!0),I.z<E.minZ+x&&(I.z=E.minZ+x,D=!0),I.z>E.maxZ-x&&(I.z=E.maxZ-x,D=!0);for(const H of E.colliders)wo(I,x,H)&&(D=!0);return D}const T=ee.BOUNDARY_RADIUS,C=Math.hypot(I.x,I.z);if(C>T){const E=T/C;return I.x*=E,I.z*=E,!0}let z=!1;for(const E of o.boxes){const D=Jn(I.x,E.minX,E.maxX),H=Jn(I.z,E.minZ,E.maxZ);let nt=I.x-D,Q=I.z-H;const xt=nt*nt+Q*Q;if(xt<x*x)if(z=!0,xt>1e-8){const ht=Math.sqrt(xt),Pt=x-ht;I.x+=nt/ht*Pt,I.z+=Q/ht*Pt}else{const ht=I.x-E.minX,Pt=E.maxX-I.x,Ot=I.z-E.minZ,ie=E.maxZ-I.z,re=Math.min(ht,Pt,Ot,ie);re===ht?I.x=E.minX-x:re===Pt?I.x=E.maxX+x:re===Ot?I.z=E.minZ-x:I.z=E.maxZ+x}}for(const E of o.circles){const D=I.x-E.x,H=I.z-E.z,nt=E.r+x,Q=D*D+H*H;if(Q<nt*nt){z=!0;const xt=Math.sqrt(Q)||1e-4,ht=nt-xt;I.x+=D/xt*ht,I.z+=H/xt*ht}}return z}function kr(I,x){if(S||I>3.6&&I<7.4&&x>-6.5&&x<-4.75)return"wood";for(const C of at)if(Math.abs(I-C.x)<P.frameSize/2+.05&&Math.abs(x-C.z)<P.frameSize/2+.05)return"soil";const T=_(I,x);return T.dist<.08?T.surface:Math.hypot(I-j.x,x-j.z)<j.r+1.15?"sand":"grass"}function Or(I){const x=(I%24+24)%24;let T=0;for(;T<m.length-2&&x>=m[T+1].hour;)T++;const C=m[T],z=m[T+1],E=Jn((x-C.hour)/(z.hour-C.hour),0,1);for(const ht of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[ht].copy(C[ht]).lerp(z[ht],E);const D={};for(const ht of["sunI","hemiI","ambI","exposure","night","glow"])D[ht]=Yh(C[ht],z[ht],E);const H=m2(x);d.uniforms.topColor.value.copy(p.top),d.uniforms.horizonColor.value.copy(p.horizon),d.uniforms.bottomColor.value.copy(p.bottom),d.uniforms.sunColor.value.copy(p.sun),d.uniforms.sunDir.value.copy(H),d.uniforms.glow.value=D.glow,l.position.copy(H).multiplyScalar(56),l.color.copy(p.sun);const nt=S?.12:1;l.intensity=D.sunI*nt,a.color.copy(p.hemiSky),a.groundColor.copy(p.hemiGround),a.intensity=D.hemiI*(S?.42:1),c.color.copy(p.amb),c.intensity=D.ambI*(S?.35:1),i.fog.color.copy(p.fog),i.fog.density=S?.001:.0052+D.night*.0013,t.toneMappingExposure=D.exposure+(S?.08:0),s.glass.emissiveIntensity=D.night*1.9,s.lantern.emissiveIntensity=.2+D.night*2.6,h.intensity=D.night*24,f.intensity=D.night*16,i.environmentIntensity=.55*(1-D.night*.62)*(S?.3:1),v.mat.color.setRGB(1,1,1).lerp(new Nt("#5f7097"),D.night*.9),g.starMat.opacity=xr(.45,.95,D.night)*.95,g.moonMat.opacity=xr(.35,.85,D.night);const Q=it.material.uniforms;Q.uTime.value=Br,Q.uDeep.value.copy(new Nt("#2f6b7a")).lerp(new Nt("#12283a"),D.night*.85),Q.uShallow.value.copy(new Nt("#74aaa4")).lerp(new Nt("#27445a"),D.night*.85),M.copy(p.top).lerp(p.horizon,.55),Q.uSkyColor.value.copy(M),Q.uHorizon.value.copy(p.horizon),Q.uSunColor.value.copy(p.sun),Q.uSunDir.value.copy(H),Q.uNight.value=D.night,it.material.needsUpdate=!1;const xt=xr(.35,.95,D.night);return lt.mat.opacity=xt*.95,J.mat.opacity=.55*(1-D.night*.75),F.setAmbient(D.night),F.setRadio(b),fi=D.night,Pi=D.night,$s=x,{night:D.night,hour:x,sunDir:H}}let Br=0,Pi=0,$s=9,fi=0,ms=-1;new Nt;function bo(I,x,T){Br=x,S&&F.update(x),Et.value=x,U.rotor&&(U.rotor.rotation.z=-x*U.speed);for(const E of v.clouds)E.mesh.position.x+=E.speed*I,E.mesh.position.x>150&&(E.mesh.position.x=-150);for(const E of at){if(E.state!=="wild"){const H=xr(.06,.55,E.moisture);E.wet=Zh(E.wet,H,5,I),E.soilMat.color.copy(qt).lerp(Z,E.wet),E.soilMat.roughness=Yh(.96,.54,E.wet)}else E.wet=0;if(E.crop){E.popT>0&&(E.popT=Math.max(0,E.popT-I*3.1));const H=E.popT>0?1+Math.sin((1-E.popT)*Math.PI)*.15:1;if(E.cropGroup.scale.setScalar(H),E.cropGroup.rotation.z=Math.sin(x*1.25+E.id*1.7)*.011,E.cropGroup.rotation.x=Math.cos(x*1.05+E.id*.9)*.007,E.progress>=1){E.sprite.position.y=zc[E.crop]+.48+Math.sin(x*2.1+E.id)*.065;const nt=.62+Math.sin(x*2.6+E.id)*.025;E.sprite.scale.set(nt,nt,1)}}((E.crop?E.progress>=1?2:E.progress>=.34?1:0:0)!==E.visibleStage||E.crop!==E.visibleCrop)&&wt(E,!0)}if(ms>=0&&at[ms]){const E=at[ms];ut.visible=!0,ut.position.set(E.x,.065,E.z),$.opacity=.72+Math.sin(x*4.2)*.18}else ut.visible=!1;if(it.material.uniforms.uTime.value=x,T)for(const E of rt){const D=E.userData;D.age+=I,D.age>D.life&&(D.age-=D.life);const H=D.age/D.life,nt=R.smokeOrigin.y+H*4.2,Q=R.smokeOrigin.x+H*1.5+Math.sin(H*5+D.phase)*.28*H,xt=R.smokeOrigin.z-H*.8+Math.cos(H*4+D.phase)*.22*H;E.position.set(Q,nt,xt);const ht=(.35+H*1.7)*D.baseScale;E.scale.setScalar(ht),E.material.opacity=Math.sin(Math.min(1,H*6)*Math.PI*.5)*(1-H)*.34*(1-fi*.35),E.material.color.setRGB(1-fi*.35,1-fi*.32,1-fi*.24),E.rotation.y=H*1.5+D.phase}Wt&&(Wt.rotation.z=Math.sin(x*1.7)*.18+Math.sin(x*.5)*.06),yt.position.y=R.catSpot.y+Math.sin(x*1.5)*.004,Yn(I,x);const C=Pi<.5;for(const E of Jt){if(E.visible=C,!C)continue;const D=E.userData,H=x*.42+D.phase,nt=D.ax+Math.sin(H*1.15)*2.3+Math.sin(H*2.7)*.45,Q=D.az+Math.cos(H*.93+1.2)*1.9+Math.sin(H*2.2)*.4,xt=.9+Math.sin(H*2.5+D.i)*.32+.15;E.position.set(nt,xt,Q),E.rotation.y=Math.sin(H*2.1)*.8;const ht=.25+Math.sin(x*18+D.i*1.7)*.9;D.wl.rotation.z=ht,D.wr.rotation.z=-ht}const z=Pi<.6;for(const E of Xt){if(E.visible=z,!z)continue;const D=E.userData,H=x*D.speed+D.phase;E.position.set(D.cx+Math.cos(H)*D.radius,D.height+Math.sin(H*2.3)*1.4,D.cz+Math.sin(H)*D.radius*.75),E.rotation.y=-H;const nt=Math.sin(x*6.5+D.phase*2)*.45;D.wl.rotation.z=nt,D.wr.rotation.z=-nt}if(J.points){const E=J.points.geometry.attributes.position;for(let D=0;D<J.bases.length;D++){const H=J.bases[D];E.array[D*3]=H[0]+Math.sin(x*.25*H[4]+H[3])*.9+Math.sin(x*.7+D)*.1,E.array[D*3+1]=H[1]+Math.sin(x*.5*H[4]+H[3]*2)*.45,E.array[D*3+2]=H[2]+Math.cos(x*.22*H[4]+H[3])*.9}E.needsUpdate=!0}if(lt.points){const E=lt.points.geometry.attributes.position;for(let D=0;D<lt.bases.length;D++){const H=lt.bases[D];E.array[D*3]=H[0]+Math.sin(x*.35*H[4]+H[3])*.95,E.array[D*3+1]=H[1]+Math.sin(x*.62*H[4]+H[3]*1.7)*.42,E.array[D*3+2]=H[2]+Math.cos(x*.31*H[4]+H[3]*.8)*.95}E.needsUpdate=!0}for(let E=0;E<At.length;E++){const D=At[E];if(!D.active){Ht.makeScale(0,0,0),Ft.setMatrixAt(E,Ht);continue}if(D.life-=I,D.life<=0){D.active=!1,Ht.makeScale(0,0,0),Ft.setMatrixAt(E,Ht);continue}D.vy-=D.gravity*I,D.x+=D.vx*I,D.y+=D.vy*I,D.z+=D.vz*I,D.y<.04&&(D.y=.04,D.vy*=-.28,D.vx*=.55,D.vz*=.55);const H=D.life/D.maxLife,nt=D.size*(.35+.65*Math.sqrt(H))*(10/7);xe.set(D.x,D.y,D.z),B.setScalar(nt),Ht.compose(xe,ae,B),Ft.setMatrixAt(E,Ht)}Ft.instanceMatrix.needsUpdate=!0}function Wa(I,x=null){let T=null;if(S){for(const C of ee.INTERIOR.spots){const z=Math.hypot(I.x-C.x,I.z-C.z);z<=C.radius&&(!T||z<T.score)&&(T={type:"interior",spot:C,dist:z,score:z})}return T}for(const C of at){const z=Math.hypot(I.x-C.x,I.z-C.z);if(z<=3){const E=z;(!T||E<T.score)&&(T={type:"plot",plot:C,dist:z,score:E})}}for(const C of ee.STATIONS){const z=Math.hypot(I.x-C.x,I.z-C.z);if(z<=C.radius){const E=z-.35-(x===C.id?10:0);(!T||E<T.score)&&(T={type:"station",station:C,dist:z,score:E})}}for(const C of G){const z=Math.hypot(I.x-C.x,I.z-C.z),E=C.def.type==="duck"?3:2.25;if(z<=E){const D=z-.5;(!T||D<T.score)&&(T={type:"animal",animal:C,dist:z,score:D})}}return T}function Xa(I){ms=I}function qa(I){S=!!I,F.group.visible=S,!S&&ut&&(ut.visible=!1),F.setRadio(b),Or($s)}function $a(I){b=!!I,F.setRadio(b)}function Ya(I,x){return S?ee.INTERIOR.floorY:bs(I,x)}return{tex:n,mats:s,paths:w,plots:at,colliders:o,stations:ee.STATIONS,pond:j,sun:l,hemi:a,sky:d,water:it,pitcher:null,heightAt:Ya,nearestPath:_,surfaceAt:kr,resolve:Zn,isFreeScatter:se,applyTime:Or,update:bo,refreshPlot:wt,findFocus:Wa,setHoveredPlot:Xa,burst:Dt,selector:ut,setInterior:qa,setRadio:$a,interior:F,setDoorOpen:ct,updateDoor:et,get inside(){return S},get doorOpen(){return O>0},windmill:U,cottage:R,get nightFactor(){return Pi},get hourState(){return $s},get smoke(){return rt},animals:G,setAnimalReady:Me,hopAnimal:si}}const ra=(i,t,e)=>Math.max(t,Math.min(e,i)),Bt=(i,t)=>i+Math.random()*(t-i),pi=i=>440*Math.pow(2,(i-69)/12),Kh=[[48,52,55,60,64,67],[45,48,52,57,60,64],[41,48,53,57,60,64],[43,47,50,55,59,62]],b2=[1,3,2,4,3,2,5,4],Jh=[72,74,76,79,81,84,86];class S2{constructor(){this.ctx=null,this.started=!1,this.enabled=!0,this.musicEnabled=!0,this.master=null,this.sfxBus=null,this.musicBus=null,this.ambientBus=null,this.noiseBuffer=null,this.brownBuffer=null,this.pluckCache=new Map,this.musicTimer=null,this.nextNoteTime=0,this.beat=0,this.windGain=null,this.pondGain=null,this.pondSearch=0,this.ambientState={hour:9,pondDist:30},this.birdTimer=3,this.cricketTimer=1,this.frogTimer=4,this.stepSide=1}async start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch(r){console.warn("ReFarm: Web Audio unavailable",r);return}const e=this.ctx;this.started=!0;const n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=24,n.ratio.value=3,n.attack.value=.004,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=this.enabled?.86:1e-4,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicEnabled?.4:1e-4;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3400,s.Q.value=.4,this.musicBus.connect(s),s.connect(this.master),this.ambientBus=e.createGain(),this.ambientBus.gain.value=.7,this.ambientBus.connect(this.master),this.noiseBuffer=this.makeNoise(2.2,"white"),this.brownBuffer=this.makeNoise(3.5,"brown"),this.buildAmbience(),this.nextNoteTime=e.currentTime+.35,this.musicTimer=setInterval(()=>this.scheduleMusic(),90),e.state==="suspended"&&await e.resume().catch(()=>{})}resume(){this.ctx&&this.ctx.state==="suspended"&&this.enabled&&this.ctx.resume().catch(()=>{})}setEnabled(t){if(this.enabled=!!t,!this.master)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.enabled?.86:1e-4,e,.04),this.enabled&&this.resume()}setMusicEnabled(t){if(this.musicEnabled=!!t,!this.musicBus)return;const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(this.musicEnabled?.4:1e-4,e,.12),this.musicEnabled&&this.nextNoteTime<e&&(this.nextNoteTime=e+.2)}makeNoise(t,e="white"){const n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0);if(e==="brown"){let a=0;for(let c=0;c<s;c++){const l=Math.random()*2-1;a=(a+.02*l)/1.02,o[c]=a*3.2}}else for(let a=0;a<s;a++)o[a]=Math.random()*2-1;return r}panner(t=0){const e=this.ctx;if(e.createStereoPanner){const n=e.createStereoPanner();return n.pan.value=ra(t,-1,1),n}return e.createGain()}tone({type:t="sine",f0:e=440,f1:n=null,dur:s=.2,gain:r=.1,attack:o=.005,pan:a=0,when:c=0,bus:l=null,curve:u="exp"}){if(!this.started)return;const h=this.ctx,f=h.currentTime+c,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(20,e),f),n!==null&&(u==="exp"?d.frequency.exponentialRampToValueAtTime(Math.max(20,n),f+s):d.frequency.linearRampToValueAtTime(Math.max(20,n),f+s));const g=h.createGain();g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),f+Math.max(.002,o)),g.gain.exponentialRampToValueAtTime(1e-4,f+s);const v=this.panner(a);d.connect(g),g.connect(v),v.connect(l||this.sfxBus),d.start(f),d.stop(f+s+.03),d.onended=()=>{try{d.disconnect(),g.disconnect(),v.disconnect()}catch{}}}noise({dur:t=.15,gain:e=.1,attack:n=.005,type:s="bandpass",freq:r=900,q:o=.9,freqEnd:a=null,pan:c=0,when:l=0,offset:u=null,rate:h=1,bus:f=null,buffer:d=null}){if(!this.started)return;const g=this.ctx,v=g.currentTime+l,m=g.createBufferSource(),p=d||this.noiseBuffer;m.buffer=p,m.playbackRate.value=h;const M=u!==null?u:Math.random()*Math.max(.01,p.duration-t*h-.05),w=g.createBiquadFilter();w.type=s,w.frequency.setValueAtTime(r,v),a!==null&&w.frequency.exponentialRampToValueAtTime(Math.max(30,a),v+t),w.Q.value=o;const _=g.createGain();_.gain.setValueAtTime(1e-4,v),_.gain.exponentialRampToValueAtTime(Math.max(3e-4,e),v+Math.max(.002,n)),_.gain.exponentialRampToValueAtTime(1e-4,v+t);const A=this.panner(c);m.connect(w),w.connect(_),_.connect(A),A.connect(f||this.sfxBus),m.start(v,M,t*h+.08),m.stop(v+t+.05),m.onended=()=>{try{m.disconnect(),w.disconnect(),_.disconnect(),A.disconnect()}catch{}}}footstep(t="grass",e=!1){if(!this.started||!this.enabled)return;const n=e?1:0,s=Bt(.88,1.12)*(e?1.22:.92);this.stepSide*=-1;const r=this.stepSide*.18,o=.004,a=r,c={grass:.11,dirt:.17,soil:.16,gravel:.1,wood:.15,stone:.1,sand:.1}[t]??.12;switch(this.tone({type:"sine",f0:Bt(74,92)+n*6,f1:Bt(38,48),dur:.12,gain:c*s,attack:.006,pan:a*.4,when:o}),t){case"grass":{this.noise({dur:.2,gain:.1*s,attack:.012,type:"bandpass",freq:Bt(950,1350),freqEnd:Bt(600,850),q:.55,pan:a,when:o}),this.noise({dur:.12,gain:.038*s,attack:.008,type:"highpass",freq:Bt(2800,3800),q:.4,pan:a*.8,when:o+.012}),e&&this.noise({dur:.1,gain:.05*s,attack:.01,type:"bandpass",freq:Bt(1700,2300),q:.7,pan:-a*.5,when:o+.045});break}case"dirt":case"soil":{const l=t==="soil"?520:760;this.noise({dur:t==="soil"?.2:.17,gain:.135*s,attack:.006,type:"lowpass",freq:Bt(l,l+230),freqEnd:l*.55,q:1.1,pan:a,when:o}),this.noise({dur:.09,gain:.062*s,attack:.004,type:"bandpass",freq:Bt(1900,2600),freqEnd:Bt(1100,1500),q:.9,pan:a*.7,when:o+.008});for(let u=0;u<(e?3:2);u++)this.noise({dur:Bt(.022,.04),gain:Bt(.028,.052)*s,attack:.002,type:"bandpass",freq:Bt(2400,4600),q:1.6,pan:Bt(-.35,.35),when:o+Bt(.025,.085)});t==="soil"&&this.noise({dur:.16,gain:.035*s,attack:.03,type:"bandpass",freq:320,q:.8,pan:a,when:o+.03});break}case"gravel":{this.noise({dur:.09,gain:.08*s,attack:.005,type:"bandpass",freq:Bt(1e3,1400),freqEnd:550,q:.7,pan:a,when:o});const l=e?4:3;for(let u=0;u<l;u++)this.noise({dur:Bt(.018,.035),gain:Bt(.04,.075)*s,attack:.0015,type:"bandpass",freq:Bt(2200,4400),q:2.4,pan:Bt(-.4,.4),when:o+Bt(0,.075)});break}case"wood":{this.tone({type:"triangle",f0:Bt(150,185),f1:Bt(112,130),dur:.1,gain:.12*s,attack:.004,pan:a*.5,when:o}),this.tone({type:"sine",f0:Bt(320,390),f1:300,dur:.07,gain:.035*s,attack:.003,pan:a*.5,when:o}),this.noise({dur:.055,gain:.085*s,attack:.002,type:"bandpass",freq:Bt(620,900),q:1.4,pan:a,when:o}),this.noise({dur:.14,gain:.022*s,attack:.02,type:"bandpass",freq:Bt(1300,1900),q:1.2,pan:-a*.4,when:o+.02});break}case"stone":{this.noise({dur:.045,gain:.09*s,attack:.002,type:"bandpass",freq:Bt(1500,2300),q:1.8,pan:a,when:o}),this.noise({dur:.11,gain:.05*s,attack:.004,type:"lowpass",freq:700,q:.8,pan:a*.5,when:o});break}default:this.noise({dur:.16,gain:.1*s,attack:.01,type:"bandpass",freq:Bt(700,1e3),q:.6,pan:a,when:o})}}hoe(){if(!(!this.started||!this.enabled)){this.tone({type:"sine",f0:96,f1:42,dur:.17,gain:.3,attack:.004}),this.noise({dur:.15,gain:.21,attack:.004,type:"lowpass",freq:1100,freqEnd:380,q:.9,when:.008}),this.noise({dur:.075,gain:.09,attack:.004,type:"bandpass",freq:2500,freqEnd:1200,q:.8,when:.02});for(let t=0;t<3;t++)this.noise({dur:Bt(.025,.045),gain:Bt(.035,.065),attack:.002,type:"bandpass",freq:Bt(1800,3800),q:1.8,pan:Bt(-.3,.3),when:Bt(.07,.17)});this.tone({type:"triangle",f0:520,f1:300,dur:.06,gain:.03,when:.005,pan:-.15})}}plant(){!this.started||!this.enabled||(this.noise({dur:.12,gain:.075,attack:.01,type:"bandpass",freq:700,freqEnd:1500,q:.8}),this.tone({type:"sine",f0:330,f1:560,dur:.1,gain:.075,attack:.006,when:.045}),this.tone({type:"sine",f0:720,f1:900,dur:.07,gain:.028,attack:.005,when:.08}))}water(){if(!(!this.started||!this.enabled)){this.noise({dur:.62,gain:.145,attack:.07,type:"bandpass",freq:1450,freqEnd:900,q:.75}),this.noise({dur:.58,gain:.06,attack:.08,type:"highpass",freq:3600,q:.5,when:.02});for(let t=0;t<7;t++){const e=Bt(.06,.58);this.tone({type:"sine",f0:Bt(600,1e3),f1:Bt(1200,1900),dur:Bt(.035,.07),gain:Bt(.022,.05),attack:.005,when:e,pan:Bt(-.35,.35)})}}}refill(){if(!(!this.started||!this.enabled)){this.noise({dur:.55,gain:.12,attack:.08,type:"bandpass",freq:520,freqEnd:820,q:1.2});for(let t=0;t<6;t++)this.tone({type:"sine",f0:Bt(280,420),f1:Bt(620,900),dur:Bt(.06,.12),gain:Bt(.035,.065),attack:.01,when:Bt(.05,.5),pan:Bt(-.25,.25)})}}fishingCast(){!this.started||!this.enabled||(this.noise({dur:.34,gain:.09,attack:.03,type:"bandpass",freq:480,freqEnd:2200,q:1.1}),this.tone({type:"sine",f0:520,f1:900,dur:.12,gain:.025,attack:.01,pan:.2}))}splash(t=1){if(!this.started||!this.enabled)return;const e=ra(t,.4,2.2);this.noise({dur:.34*e,gain:.14*e,attack:.006,type:"bandpass",freq:1500,freqEnd:420,q:.7}),this.noise({dur:.22*e,gain:.06*e,attack:.015,type:"highpass",freq:2800,q:.5,when:.025}),this.tone({type:"sine",f0:330,f1:110,dur:.2*e,gain:.12*e,attack:.004});for(let n=0;n<4;n++)this.tone({type:"sine",f0:Bt(500,900),f1:Bt(1100,1600),dur:Bt(.03,.065),gain:Bt(.02,.045),attack:.004,when:Bt(.03,.3*e),pan:Bt(-.35,.35)})}fishBite(){!this.started||!this.enabled||(this.splash(.55),this.tone({type:"triangle",f0:880,f1:1320,dur:.1,gain:.085,attack:.004,when:.02,pan:.15}),this.tone({type:"triangle",f0:1175,f1:1568,dur:.12,gain:.07,attack:.004,when:.13,pan:.15}))}fishCatch(t="Common"){if(!this.started||!this.enabled)return;this.splash(1.25);const e=t==="Rare"||t==="Legendary";(t==="Legendary"?[60,64,67,72,76,79,84]:e?[64,67,72,76,79]:[67,72,76]).forEach((s,r)=>{const o=pi(s),a=.12+r*.085;this.tone({type:"triangle",f0:o,dur:.55,gain:e?.095:.08,attack:.006,when:a,pan:r%2?.18:-.18}),this.tone({type:"sine",f0:o*2,dur:.36,gain:e?.035:.024,attack:.005,when:a,pan:r%2?.18:-.18})})}fishMiss(){!this.started||!this.enabled||(this.tone({type:"sine",f0:330,f1:196,dur:.22,gain:.065,attack:.01}),this.noise({dur:.2,gain:.04,attack:.02,type:"bandpass",freq:700,freqEnd:380,q:.8}))}door(){!this.started||!this.enabled||(this.noise({dur:.28,gain:.09,attack:.03,type:"bandpass",freq:340,freqEnd:210,q:2.2}),this.tone({type:"triangle",f0:150,f1:96,dur:.24,gain:.075,attack:.02}),this.tone({type:"sine",f0:640,f1:430,dur:.08,gain:.03,attack:.01,when:.24}))}radio(t=!0){!this.started||!this.enabled||(this.tone({type:"triangle",f0:520,f1:360,dur:.05,gain:.055,attack:.003}),t&&(this.noise({dur:.18,gain:.035,attack:.02,type:"bandpass",freq:2100,q:.9,when:.04}),[67,72,76,79].forEach((e,n)=>{this.tone({type:"sine",f0:pi(e),dur:.46,gain:.05,attack:.02,when:.12+n*.11,pan:-.15+n*.1})})))}hearth(){if(!(!this.started||!this.enabled)){for(let t=0;t<5;t++)this.noise({dur:Bt(.03,.07),gain:Bt(.035,.07),attack:.003,type:"bandpass",freq:Bt(900,2800),q:1.6,when:Bt(0,.35),pan:Bt(-.3,.3)});this.tone({type:"sine",f0:180,f1:110,dur:.34,gain:.04,attack:.08,when:.04})}}tea(){!this.started||!this.enabled||(this.noise({dur:.42,gain:.075,attack:.06,type:"bandpass",freq:620,freqEnd:980,q:1.4}),this.tone({type:"sine",f0:660,f1:560,dur:.32,gain:.045,attack:.03,when:.18}),this.tone({type:"sine",f0:990,dur:.36,gain:.03,attack:.02,when:.28}))}harvest(t="wheat"){if(!this.started||!this.enabled)return;this.noise({dur:.18,gain:.115,attack:.015,type:"bandpass",freq:1500,freqEnd:900,q:.7}),this.noise({dur:.11,gain:.05,attack:.01,type:"highpass",freq:3200,q:.5,when:.03}),(t==="pumpkin"?[67,71,74,79]:t==="carrot"?[72,76,79]:[69,72,76]).forEach((n,s)=>{const r=pi(n),o=.08+s*.075;this.tone({type:"sine",f0:r,dur:.42,gain:.11,attack:.006,when:o,pan:(s-1)*.22}),this.tone({type:"triangle",f0:r*2,dur:.22,gain:.035,attack:.004,when:o,pan:(s-1)*.22})})}coins(t=1){if(!this.started||!this.enabled)return;const e=Math.min(8,Math.max(1,t));for(let n=0;n<e;n++){const s=n*.055+Bt(0,.012),r=n%2===0?1318.5:1568;this.tone({type:"triangle",f0:r,f1:r*1.003,dur:.2,gain:.075,attack:.003,when:s,pan:Bt(-.35,.35)}),this.tone({type:"sine",f0:r*1.5,dur:.12,gain:.03,attack:.002,when:s,pan:Bt(-.3,.3)})}}purchase(){!this.started||!this.enabled||(this.noise({dur:.13,gain:.055,attack:.02,type:"bandpass",freq:1300,q:.8}),this.tone({type:"sine",f0:784,dur:.22,gain:.085,attack:.005,when:.02}),this.tone({type:"sine",f0:1046.5,dur:.3,gain:.075,attack:.005,when:.1}))}uiClick(){!this.started||!this.enabled||this.tone({type:"sine",f0:660,f1:780,dur:.055,gain:.055,attack:.003})}uiOpen(){!this.started||!this.enabled||(this.tone({type:"sine",f0:420,f1:640,dur:.14,gain:.055,attack:.01}),this.tone({type:"sine",f0:640,f1:840,dur:.16,gain:.04,attack:.01,when:.07}))}nope(){!this.started||!this.enabled||this.tone({type:"triangle",f0:220,f1:170,dur:.14,gain:.07,attack:.008})}step(){!this.started||!this.enabled||(this.noise({dur:.07,gain:.06,attack:.004,type:"bandpass",freq:500,freqEnd:340,q:.8}),this.tone({type:"sine",f0:120,f1:70,dur:.08,gain:.055,attack:.004}))}questDone(){!this.started||!this.enabled||[72,76,79].forEach((t,e)=>{this.tone({type:"sine",f0:pi(t),dur:.5,gain:.09,attack:.006,when:e*.1}),this.tone({type:"triangle",f0:pi(t+12),dur:.3,gain:.025,attack:.004,when:e*.1})})}levelUp(){!this.started||!this.enabled||[60,64,67,72,76].forEach((t,e)=>{const n=pi(t),s=e*.11;this.tone({type:"triangle",f0:n,dur:.7,gain:.1,attack:.008,when:s,pan:(e-2)*.16}),this.tone({type:"sine",f0:n*2,dur:.5,gain:.04,attack:.006,when:s,pan:(e-2)*.16})})}buildAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.brownBuffer,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.5,this.windGain=t.createGain(),this.windGain.gain.value=.11,e.connect(n),n.connect(this.windGain),this.windGain.connect(this.ambientBus);const s=t.createOscillator();s.frequency.value=.09;const r=t.createGain();r.gain.value=.045,s.connect(r),r.connect(this.windGain.gain),s.start(),e.start();const o=t.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1600,a.Q.value=.55;const c=t.createGain();c.gain.value=.014,o.connect(a),a.connect(c),c.connect(this.ambientBus);const l=t.createOscillator();l.frequency.value=.13;const u=t.createGain();u.gain.value=.009,l.connect(u),u.connect(c.gain),l.start(),o.start();const h=t.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=620,f.Q.value=.7,this.pondGain=t.createGain(),this.pondGain.gain.value=0,h.connect(f),f.connect(this.pondGain),this.pondGain.connect(this.ambientBus);const d=t.createOscillator();d.frequency.value=.24;const g=t.createGain();g.gain.value=.03,d.connect(g),g.connect(this.pondGain.gain),d.start(),h.start()}chirpBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.05,n=2+Math.floor(Math.random()*4),s=Bt(2100,3400),r=Bt(-.75,.75),o=this.panner(r);o.connect(this.ambientBus);for(let a=0;a<n;a++){const c=e+a*Bt(.085,.14),l=t.createOscillator();l.type="sine";const u=s*Bt(.9,1.25);l.frequency.setValueAtTime(u,c),l.frequency.exponentialRampToValueAtTime(u*Bt(1.18,1.55),c+.035),l.frequency.exponentialRampToValueAtTime(u*Bt(.9,1.05),c+.08);const h=t.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Bt(.016,.036),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+Bt(.07,.11)),l.connect(h),h.connect(o),l.start(c),l.stop(c+.14)}setTimeout(()=>{try{o.disconnect()}catch{}},1400)}cricketBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.03,n=Bt(-.15,.15)+(Math.random()<.4?Bt(-.5,.5):0),s=this.panner(n);s.connect(this.ambientBus);const r=Bt(4050,4550),o=4+Math.floor(Math.random()*4);for(let a=0;a<o;a++){const c=e+a*.052,l=t.createOscillator();l.type="triangle",l.frequency.value=r;const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(.018,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+.036),l.connect(u),u.connect(s),l.start(c),l.stop(c+.06)}setTimeout(()=>{try{s.disconnect()}catch{}},900)}frogCall(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=Bt(.15,.65),n=this.panner(e);n.connect(this.ambientBus);const s=t.currentTime+.04;for(let r=0;r<2;r++){const o=t.createOscillator();o.type="sawtooth";const a=s+r*.24;o.frequency.setValueAtTime(Bt(105,130),a),o.frequency.linearRampToValueAtTime(Bt(150,178),a+.1);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=3;const l=t.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.035,a+.03),l.gain.exponentialRampToValueAtTime(1e-4,a+.16),o.connect(c),c.connect(l),l.connect(n),o.start(a),o.stop(a+.2)}setTimeout(()=>{try{n.disconnect()}catch{}},1e3)}update(t,e={}){if(!this.started)return;e.hour!==void 0&&(this.ambientState.hour=e.hour),e.pondDist!==void 0&&(this.ambientState.pondDist=e.pondDist);const{hour:n,pondDist:s}=this.ambientState,r=n>=20.5||n<5.2,o=n>=18.5&&n<20.5;if(this.pondGain){const a=ra(1-(s-5)/15,0,1);this.pondGain.gain.setTargetAtTime(a*.17,this.ctx.currentTime,.4)}this.windGain&&this.windGain.gain.setTargetAtTime(r?.075:.105,this.ctx.currentTime,.8),!r&&!o?(this.birdTimer-=t,this.birdTimer<=0&&(this.birdTimer=Bt(2.4,6.5),this.chirpBurst(),Math.random()<.28&&setTimeout(()=>this.chirpBurst(),Bt(350,800)))):this.birdTimer=Math.max(this.birdTimer,1.5),(r||o)&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=Bt(.55,1.5),this.cricketBurst(),Math.random()<.3&&setTimeout(()=>this.cricketBurst(),Bt(160,380))),this.frogTimer-=t,this.frogTimer<=0&&(this.frogTimer=Bt(4,10),s<19&&this.frogCall()))}makePluck(t){const e=t;if(this.pluckCache.has(e))return this.pluckCache.get(e);const n=this.ctx,s=n.sampleRate,r=pi(t),a=Math.floor(s*2.4),c=Math.max(2,Math.round(s/r)),l=n.createBuffer(1,a,s),u=l.getChannelData(0);let h=0;for(let v=0;v<c;v++){const m=Math.random()*2-1;h=h*.55+m*.45,u[v]=h*.9}const f=.9945-ra((t-48)/48,0,1)*.003,d=Math.pow(f,1/c);for(let v=c+1;v<a;v++)u[v]=d*.5*(u[v-c]+u[v-c-1]);const g=Math.floor(s*.08);for(let v=0;v<g;v++)u[a-1-v]*=v/g;return this.pluckCache.set(e,l),l}playPluck(t,e,n=.2,s=0){const r=this.ctx,o=e,a=r.createBufferSource();a.buffer=this.makePluck(t);const c=r.createGain();c.gain.setValueAtTime(n,o);const l=this.panner(s);a.connect(c),c.connect(l),l.connect(this.musicBus),a.start(o),a.stop(o+2.45),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect()}catch{}}}playPad(t,e){const n=this.ctx,s=n.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.055,e+1.3),s.gain.linearRampToValueAtTime(.04,e+2.6),s.gain.linearRampToValueAtTime(1e-4,e+4.4);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=780,r.Q.value=.4,s.connect(r),r.connect(this.musicBus),[t[1],t[2],t[3]].forEach((a,c)=>{for(const l of[-5,6]){const u=n.createOscillator();u.type="triangle",u.frequency.value=pi(a),u.detune.value=l+c*1.5;const h=n.createGain();h.gain.value=.28,u.connect(h),h.connect(s),u.start(e),u.stop(e+4.6)}});const o=setTimeout(()=>{try{s.disconnect(),r.disconnect()}catch{}},(e-n.currentTime+5)*1e3);o.unref&&o.unref()}goodie(t="egg"){if(!this.started||!this.enabled)return;const e=t==="wool"?60:t==="feather"?76:72;this.noise({dur:.13,gain:.06,attack:.01,type:"bandpass",freq:1250,freqEnd:760,q:.9}),[e,e+4,e+7].forEach((n,s)=>{const r=pi(n);this.tone({type:"sine",f0:r,dur:.36,gain:.085,attack:.006,when:.03+s*.075,pan:(s-1)*.2}),this.tone({type:"triangle",f0:r*2,dur:.16,gain:.024,attack:.006,when:.04+s*.075,pan:(s-1)*.2})})}pet(t="chicken"){!this.started||!this.enabled||(t==="duck"?(this.tone({type:"triangle",f0:520,f1:370,dur:.11,gain:.075,attack:.012}),this.tone({type:"triangle",f0:480,f1:335,dur:.1,gain:.058,attack:.012,when:.13}),this.tone({type:"sine",f0:760,f1:880,dur:.16,gain:.022,attack:.02,when:.27})):t==="sheep"?(this.noise({dur:.3,gain:.045,attack:.04,type:"bandpass",freq:760,freqEnd:520,q:2.2}),this.tone({type:"triangle",f0:270,f1:235,dur:.36,gain:.068,attack:.05,pan:0}),this.tone({type:"sine",f0:540,f1:470,dur:.32,gain:.038,attack:.05,when:.01}),this.tone({type:"sine",f0:790,f1:880,dur:.18,gain:.024,attack:.02,when:.3})):(this.tone({type:"triangle",f0:690,f1:520,dur:.07,gain:.07,attack:.004}),this.tone({type:"triangle",f0:630,f1:500,dur:.08,gain:.056,attack:.004,when:.12}),this.tone({type:"sine",f0:880,f1:1040,dur:.18,gain:.024,attack:.02,when:.24})))}playBass(t,e){const n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.value=pi(t);const r=n.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.17,e+.04),r.gain.exponentialRampToValueAtTime(1e-4,e+1.5),s.connect(r),r.connect(this.musicBus),s.start(e),s.stop(e+1.6),s.onended=()=>{try{s.disconnect(),r.disconnect()}catch{}}}scheduleMusic(){if(!this.ctx||!this.musicEnabled||!this.enabled)return;const t=this.ctx;if(t.state!=="running")return;const e=60/70/2,n=t.currentTime+.3;this.nextNoteTime<t.currentTime-.2&&(this.nextNoteTime=t.currentTime+.08);let s=0;for(;this.nextNoteTime<n&&s++<8;){const r=this.beat,o=Math.floor(r/8)%Kh.length,a=r%8,c=Kh[o],l=this.nextNoteTime;if(a===0&&(this.playPad(c,l),this.playBass(c[0]-12,l),o%2===0&&Math.random()<.85&&(o===0?[76,79,76,72]:o===2?[76,74,72,69]:[72,76,79,81]).forEach((h,f)=>this.playPluck(h,l+(f+1.5)*e,.075,.18+f*.04))),a===4&&this.playBass(c[0],l+.012),a!==7){const u=c[b2[a]%c.length]+12,h=(Math.random()-.5)*.014;if(this.playPluck(u,l+h,a===0||a===4?.16:.12,-.28+a%2*.56),(a===3||a===6)&&Math.random()<.35){const f=Jh[Math.floor(Math.random()*Jh.length)];this.playPluck(f,l+e*.5,.06,Bt(-.4,.4))}}this.nextNoteTime+=e,this.beat++}}}const cf=new k(0,1,0),$e=(i,t={})=>new Un({color:i,roughness:.58,metalness:.04,flatShading:!0,...t});function Ss(i,t,e,n,s,r=7){const o=new k(...i),a=new k(...t),c=o.distanceTo(a),l=new mt(new ge(n,e,c,r,1),s);return l.position.copy(o).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(cf,a.clone().sub(o).normalize()),l}function jh(i){const t=new de,e=$e(11960396,{roughness:.55}),n=$e(8279603,{roughness:.7}),s=$e(14266492,{roughness:.92}),r=$e(12107965,{metalness:.55,roughness:.4}),o=$e(12144444,{roughness:.5}),a=Ss([0,0,.26],[0,0,.04],.035,.033,s,9);t.add(a),t.add(Ss([0,0,.28],[0,0,.24],.04,.04,n,9));const c=new mt(new $t(.036,8,6),n);c.position.set(0,0,.285),t.add(c),t.add(Ss([0,0,.05],[0,.014,-.56],.026,.017,e,8)),t.add(Ss([0,.014,-.56],[0,.06,-1.08],.017,.011,e,7)),t.add(Ss([0,.06,-1.08],[0,.15,-1.5],.011,.0055,n,6)),t.add(Ss([0,.14,-1.455],[0,.15,-1.5],.008,.006,o,6));const l=new mt(new ge(.062,.062,.036,12),r);l.rotation.x=Math.PI/2,l.position.set(0,-.075,-.06),t.add(l);const u=new mt(new ge(.045,.045,.042,12),n);u.rotation.x=Math.PI/2,u.position.copy(l.position),t.add(u);const h=Ss([.04,-.075,-.06],[.11,-.12,.02],.012,.012,r,6);t.add(h);const f=new mt(new $t(.026,7,5),s);f.position.set(.115,-.125,.03),t.add(f);for(const[_,A,R,P]of[[0,.015,-.56,.035],[0,.06,-1.08,.026],[0,.148,-1.47,.018]]){const F=new mt(new dn(P,.007,5,10),r);F.position.set(_,A,R),F.rotation.y=Math.PI/2,t.add(F)}const d=$e(15777170,{roughness:.85}),g=$e(15984332,{roughness:.9}),v=$e(4419710,{roughness:.9}),m=new mt(new $t(.078,9,7),d);m.scale.set(.92,.88,1.18),m.position.set(.005,-.025,.12),t.add(m);const p=new mt(new $t(.036,7,5),d);p.scale.set(.9,.8,1.5),p.position.set(-.055,.022,.08),t.add(p);const M=new mt(new ge(.082,.096,.36,9),g);M.rotation.x=Math.PI/2-.08,M.position.set(.02,-.07,.38),t.add(M);const w=new mt(new ge(.088,.09,.07,9),v);if(w.rotation.x=Math.PI/2-.08,w.position.set(.014,-.045,.235),t.add(w),i){const _=new We;_.position.set(0,.155,-1.51),t.add(_),i.ref=_}return t.traverse(_=>{_.isMesh&&(_.castShadow=!1,_.receiveShadow=!1)}),t}function an(i,t,e,n,s,r,o=1,a=1,c=1,l=12,u=9){const h=new mt(new $t(e,l,u),t);return h.position.set(n,s,r),h.scale.set(o,a,c),i.add(h),h}function E2(i){const t=new de,e=$e(i.color,{roughness:.42,flatShading:!1}),n=$e(new Nt(i.color).lerp(new Nt("#fff5dc"),.52),{roughness:.5,flatShading:!1}),s=$e(new Nt(i.color).multiplyScalar(.58),{roughness:.6,flatShading:!1}),r=$e(new Nt(i.color).lerp(new Nt("#fff0cf"),.3),{roughness:.55,side:ze,flatShading:!1}),o=$e(16513004,{roughness:.3}),a=$e(2039066,{roughness:.3}),c=$e(15906468,{roughness:.6,flatShading:!1});$e(16511455,{roughness:.5,flatShading:!1});const l=$e(14181951,{roughness:.5,flatShading:!1});let u=.86,h=.34,f=.16;i.id==="bluegill"?(u=.62,h=.4,f=.12):i.id==="carp"?(u=1,h=.34,f=.18):i.id==="perch"?(u=.78,h=.3,f=.14):i.id==="koi"?(u=.98,h=.3,f=.16):i.id==="whiskers"&&(u=1.28,h=.36,f=.24),an(t,e,.5,0,0,0,u,h,f,16,12).geometry.scale(1,1,1),an(t,n,.5,-.02,-h*.16,.015,u*.88,h*.6,f*.88,14,9),an(t,e,.5,u*.25,.02,0,u*.38,h*.86,f*.86,12,8);const g=new mt(new Sn(h*.62,u*.42,4,1,!0),r);g.rotation.z=Math.PI/2,g.rotation.x=Math.PI/4,g.scale.set(.42,1,1),g.position.set(-u*.62,0,0),t.add(g);const v=g.clone();v.rotation.x=-Math.PI/4,v.position.y=.015,t.add(v);const m=new mt(new Sn(h*.42,h*.8,3),r);if(m.rotation.z=.2,m.scale.set(1.3,1,.14),m.position.set(i.id==="whiskers"?u*.08:-u*.04,h*.68,0),t.add(m),i.id==="whiskers"){const p=m.clone();p.scale.set(.8,.72,.13),p.position.set(-u*.26,h*.58,0),t.add(p)}for(const p of[-1,1]){const M=new mt(new Sn(h*.26,h*.62,3),r);M.scale.set(.38,1,1),M.position.set(u*.13,-h*.18,p*f*.42),M.rotation.set(p*.65,0,p*.35),t.add(M)}for(const p of[-1,1])an(t,o,1,u*.22,h*.13,p*f*.41,.055,.06,.035,8,6),an(t,a,1,u*.225,h*.13,p*f*.445,.032,.036,.025,8,6);if(i.id==="bluegill"){an(t,s,1,u*.15,.07,f*.36,.09,.1,.03,8,6);for(let p=0;p<3;p++){const M=an(t,s,1,u*(.17-p*.08),-.03,f*.42,.022,.22,.02,8,6);M.rotation.z=-.25}}else if(i.id==="perch"){for(let p=0;p<5;p++){const M=u*(.24-p*.13),w=an(t,s,1,M,.02,0,.035,h*.92,f*.94,9,7);w.rotation.z=-.32}an(t,l,1,u*.14,-h*.12,f*.34,.13,.12,.03,8,6)}else if(i.id==="carp"){for(let p=0;p<6;p++){const M=u*(.1-p*.11);for(let w=-1;w<=1;w++)an(t,n,1,M,w*h*.15,w===0?f*.46:f*.3,.08,.08,.02,7,5)}for(const p of[-1,1]){const M=new mt(new ge(.008,.014,.17,5),s);M.position.set(u*.44,-h*.18,p*.06),M.rotation.z=-.85,M.rotation.x=p*.35,t.add(M)}}else if(i.id==="koi")an(t,l,1,u*.12,h*.16,f*.18,.26,.2,.2,9,7),an(t,l,1,-u*.16,.02,f*.3,.2,.18,.16,9,7),an(t,c,1,-u*.34,h*.1,-f*.22,.14,.15,.14,8,6),an(t,l,1,u*.24,-.03,-f*.22,.11,.12,.1,8,6),g.scale.x=.58,g.position.x=-u*.68,v.scale.x=.58,v.position.x=-u*.68;else if(i.id==="whiskers"){an(t,e,.5,u*.28,-.01,0,u*.4,h*.9,f*1.18,12,9);const p=an(t,s,1,u*.47,-h*.2,0,.055,.028,.12,8,5);p.rotation.z=.1;for(const M of[-1,1])for(let w=0;w<2;w++){const _=new mt(new ge(.006,.014,.42-w*.1,5),s);_.position.set(u*.48,-h*.2-w*.04,M*.12),_.rotation.z=-1.15+w*.15,_.rotation.x=M*(.5+w*.25),t.add(_)}for(let M=0;M<7;M++)an(t,n,1,u*(.16-M*.13),h*(M%2?.14:-.12),f*(M%2?.4:-.4),.06,.05,.025,6,5);an(t,s,1,-u*.2,.08,f*.36,.2,.15,.02,7,5)}return t.traverse(p=>{p.isMesh&&(p.castShadow=!1,p.receiveShadow=!1)}),t.userData.baseScale=i.id==="whiskers"?1.12:i.id==="bluegill"?.9:1,t}function T2(i,t,e){i.add(t);const n={},s=jh(n);s.position.set(.36,-.36,-.36),s.rotation.set(.26,-.16,.08),s.visible=!1,t.add(s);const r={},o=jh(r);o.scale.setScalar(.72),o.position.set(-.02,-.34,.24),o.rotation.set(-1,.18,-.16),o.visible=!1,e.add(o);const a=new de,c=new mt(new $t(.05,10,7),$e(14046015,{roughness:.45}));c.scale.set(1,.75,1);const l=new mt(new ge(.046,.032,.055,10),$e(16314847,{roughness:.5}));l.position.y=-.038;const u=new mt(new ge(.008,.011,.12,6),$e(3485739,{roughness:.6}));u.position.y=.085;const h=new mt(new $t(.016,6,5),$e(15978342,{roughness:.4}));h.position.y=.15,a.add(c,l,u,h),a.visible=!1,a.traverse(rt=>{rt.isMesh&&(rt.castShadow=!1)}),i.add(a);const f=18,d=new ke;d.setAttribute("position",new Be(new Float32Array(f*3),3));const g=new B0({color:16511965,transparent:!0,opacity:.82,depthWrite:!1}),v=new ap(d,g);v.frustumCulled=!1,v.visible=!1,v.renderOrder=5,i.add(v);const m=[],p=new de;i.add(p);for(let rt=0;rt<8;rt++){const yt=new mt(new au(.78,1,26),new fn({color:15989759,transparent:!0,opacity:0,depthWrite:!1,side:ze}));yt.rotation.x=-Math.PI/2,yt.visible=!1,yt.renderOrder=3,p.add(yt),m.push({mesh:yt,age:0,life:1,radius:1,active:!1})}function M(rt,yt,Wt=.8,Jt=1.25,Xt=15989759){let J=m.find(lt=>!lt.active);J||(J=m.reduce((lt,At)=>lt.age/lt.life>At.age/At.life?lt:At)),J.active=!0,J.age=0,J.life=Jt,J.radius=Wt,J.mesh.position.set(rt,.105,yt),J.mesh.material.color.set(Xt),J.mesh.scale.setScalar(.15),J.mesh.visible=!0}const w=new de;i.add(w);const _=new Map,A={active:!1,mesh:null,t:0,from:new k,baseScale:1,hold:new k},R=new k,P=new k,F=new k,S=new qn,b=new qn,O=new Cn;function q(rt,yt){s.visible=!!(rt&&yt),o.visible=!!(rt&&!yt)}function tt(rt,yt){const Wt=rt?n.ref:r.ref;return Wt?Wt.getWorldPosition(yt):yt.set(0,0,0)}function ct(rt,yt,Wt,Jt){a.visible=!!Jt,Jt&&a.position.set(rt,yt,Wt)}function et(rt,yt,Wt,Jt){const Xt=d.attributes.position;for(let J=0;J<f;J++){const lt=J/(f-1);R.lerpVectors(rt,yt,lt),R.y-=Math.sin(Math.PI*lt)*Wt,R.z+=Math.sin(Jt*1.7+lt*5)*.008*Math.sin(Math.PI*lt),Xt.setXYZ(J,R.x,R.y,R.z)}Xt.needsUpdate=!0,v.visible=!0}function j(){v.visible=!1}function ot(rt,yt){const Wt=rt.id;let Jt=_.get(Wt);Jt||(Jt=E2(rt),Jt.visible=!1,w.add(Jt),_.set(Wt,Jt)),_.forEach(Xt=>{Xt!==Jt&&(Xt.visible=!1)}),Jt.visible=!0,Jt.scale.setScalar(.001),Jt.quaternion.identity(),A.active=!0,A.mesh=Jt,A.t=0,A.from.copy(yt),A.baseScale=Jt.userData.baseScale||1,Jt.position.copy(yt)}function it(){A.active=!1,A.mesh&&(A.mesh.visible=!1)}function Lt(rt,yt,Wt,Jt=0){s.position.y=-.36+Math.sin(yt*1.4)*.006,s.position.x=.36+Math.cos(yt*1.1)*.005,s.rotation.x=.26+Math.sin(yt*1.2)*.012-Jt*.55,o.visible&&(o.rotation.x=-1-Jt*.35),a.visible&&(a.rotation.z=Math.sin(yt*2.2)*.06);for(const Xt of m){if(!Xt.active)continue;Xt.age+=rt;const J=Xt.age/Xt.life;if(J>=1){Xt.active=!1,Xt.mesh.visible=!1;continue}const lt=.12+J*Xt.radius;Xt.mesh.scale.set(lt,lt,lt),Xt.mesh.material.opacity=(1-J)*.55}if(A.active&&A.mesh){A.t+=rt;const Xt=A.t,J=A.mesh;Wt.getWorldDirection(R),P.crossVectors(R,cf).normalize(),F.copy(Wt.position).addScaledVector(R,1.35).addScaledVector(P,.26),F.y-=.24,A.hold.copy(F);const lt=S.copy(Wt.quaternion);if(Xt<.55){const At=Math.min(1,Xt/.55),Ft=1-Math.pow(1-At,3),Ht=(A.from.x+A.hold.x)*.5,ae=(A.from.z+A.hold.z)*.5,xe=Math.max(A.from.y,A.hold.y)+1.15,B=(1-Ft)*(1-Ft),Mt=2*(1-Ft)*Ft,dt=Ft*Ft;J.position.set(B*A.from.x+Mt*Ht+dt*A.hold.x,B*A.from.y+Mt*xe+dt*A.hold.y,B*A.from.z+Mt*ae+dt*A.hold.z),O.set(Math.sin(Xt*9)*.5,Xt*5.5,Math.sin(Xt*11)*.7),b.setFromEuler(O),J.quaternion.slerpQuaternions(b,lt,Ft*Ft);const gt=A.baseScale*(.35+.65*Ft);J.scale.setScalar(gt)}else if(Xt<1.45){const At=(Xt-.55)/.9;J.position.copy(A.hold),J.position.y+=Math.sin(At*Math.PI*2)*.045+Math.sin(yt*2.3)*.012,J.position.x+=Math.sin(yt*2.1)*.008,O.set(.08+Math.sin(yt*5.2)*.07,Math.sin(yt*3.4)*.16,Math.sin(yt*7.5)*.16),b.setFromEuler(O),J.quaternion.copy(lt).multiply(b);const Ft=1+.14*Math.sin(Math.min(1,At*2.2)*Math.PI*.5);J.scale.setScalar(A.baseScale*Ft)}else{const At=Math.min(1,(Xt-1.45)/.55);J.position.copy(A.hold),J.position.y-=At*.55,J.quaternion.copy(lt),J.scale.setScalar(A.baseScale*Math.max(.001,1-At*At)),At>=1&&(J.visible=!1,A.active=!1)}Jt>0&&A.mesh&&a.visible&&(a.position.x+=Math.sin(yt*16)*.004)}}function U(){q(!1,!0),a.visible=!1,v.visible=!1,it();for(const rt of m)rt.active=!1,rt.mesh.visible=!1}return{fpRod:s,tpRod:o,bobber:a,line:v,ripples:m,setRodVisible:q,getRodTip:tt,setBobber:ct,updateLine:et,hideLine:j,spawnRipple:M,playCatch:ot,hideCatch:it,update:Lt,reset:U,get catching(){return A.active}}}const Kt=(i,t=document)=>t.querySelector(i),Ai=(i,t=document)=>Array.from(t.querySelectorAll(i)),Te=(i,t,e)=>Math.max(t,Math.min(e,i)),A2=(i,t,e)=>i+(t-i)*e,Aa=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Qh=i=>String(i).padStart(2,"0"),us=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ce=(i,t="")=>`<svg${t?` class="${t}"`:""}><use href="#i-${i}"/></svg>`,Xe=(i,t)=>{i&&i.textContent!==String(t)&&(i.textContent=String(t))},t0=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),Mn=(i,t,e=-1/0,n=1/0)=>{const s=typeof i=="number"&&Number.isFinite(i)?i:t;return Te(s,e,n)},lu="refarm.save.v1",C2=1/30,lf=.46,e0=["Spring","Late Spring","Early Summer","High Summer","Late Summer","Harvest Time"],n0={hoe:"hoe",water:"water",wheat:"wheat",carrot:"carrot",pumpkin:"pumpkin",fishing:"rod"};Object.fromEntries(Vi.map(i=>[i.id,i]));const R2={hoe:"Hoe in hand — till wild soil into soft beds",water:"Watering can — keep thirsty sprouts happy",wheat:"Wheat seeds — golden stalks in no time",carrot:"Carrot seeds — sweet, crunchy and quick to sell",pumpkin:"Pumpkin seeds — slow growers, big rewards",fishing:"Bamboo rod — cast at Willow Pond and watch the bobber"},uf=[{id:"can",name:"Copper Watering Can",desc:"Holds 4 more splashes of water.",icon:"water",maxLevel:2,cost:i=>70+i*50},{id:"boots",name:"Springy Garden Boots",desc:"Walk 15% faster around the farm.",icon:"sparkle",maxLevel:1,cost:()=>55},{id:"basket",name:"Woven Harvest Basket",desc:"Every harvest gives +1 extra crop.",icon:"bag",maxLevel:1,cost:()=>95},{id:"satchel",name:"Forager Satchel",desc:"Animal goodies sell for 30% more coins.",icon:"egg",maxLevel:1,cost:()=>115},{id:"lure",name:"Carved Lucky Lure",desc:"Rare and legendary pond fish are twice as likely to bite.",icon:"fish",maxLevel:1,cost:()=>120}],hf=[{id:"treats",name:"Bag of Farm Treats",icon:"treat",tone:"treat",cost:16,desc:"A crunchy snack that makes every resting friend ready to share right now."},{id:"cozy",name:"Deep Straw Nest",icon:"home",tone:"compost",cost:70,maxLevel:1,upgrade:!0,desc:"Cozy naps help friends share eggs, wool & feathers 30% sooner."}],uu={egg:24,wool:52,feather:32},P2={egg:3,wool:7,feather:2},Ca=["wheat","carrot","pumpkin"],hu=Object.keys(Hi),i0=["Sprouting Farmer","Seed Keeper","Field Tender","Harvest Hand","Meadow Steward","Homestead Heart","Golden Harvester"];function L2(i){return i<=i0.length?i0[Math.max(0,i-1)]:"Country Legend"}function fu(){const i={};return zn.forEach((t,e)=>{i[t.id]=e<3?{ready:!0,t:0}:{ready:!1,t:10+e*4}}),i}function ps(i){return N.animals||(N.animals=fu()),N.animals[i]||(N.animals[i]={ready:!1,t:uu[(zn.find(t=>t.id===i)||{}).product]||24}),N.animals[i]}function D2(i){return(uu[i]||24)*(N.upgrades.cozy?.7:1)}function du(i){const t=Hi[i]?Hi[i].sell:0;return Math.round(t*(N.upgrades.satchel?1.3:1))}function ff(){for(const i of kt.animals){const t=ps(i.def.id);kt.setAnimalReady(i.def.id,!!t.ready)}}const s0=[{type:"till",targets:[2,3],rewards:[12,16],text:i=>`Till ${i} wild beds`},{type:"sow",targets:[3,4],rewards:[16,20],text:i=>`Sow ${i} seeds`},{type:"water",targets:[2,3],rewards:[10,14],text:i=>`Water ${i} beds`},{type:"harvest",targets:[2,3],rewards:[20,26],text:i=>`Harvest ${i} crops`}];function pu(i=N.day){return e0[Math.floor((i-1)/4)%e0.length]}function I2(i){return i<5?"Night":i<8?"Morning":i<12?"Late morning":i<15?"Afternoon":i<18?"Golden afternoon":i<20?"Dusk":"Night"}function Ra(i){if(i<=1)return[{id:"d1-till",type:"till",target:2,reward:12,label:"Till 2 wild beds",claimed:!1},{id:"d1-sow",type:"sow",target:3,reward:16,label:"Sow 3 seeds",claimed:!1},{id:"d1-harvest",type:"harvest",target:1,reward:20,label:"Harvest your first crop",claimed:!1}];let t=i*2654435761>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=s0.slice(),s=[];for(;s.length<3&&n.length;)s.push(n.splice(Math.floor(e()*n.length),1)[0]);s.some(o=>o.type==="harvest")||(s[2]=s0.find(o=>o.type==="harvest"));const r=i>3?Math.min(8,Math.floor(i/2)):0;return s.map((o,a)=>{const c=Math.floor(e()*o.targets.length),l=o.targets[c];return{id:`d${i}-${o.type}-${a}`,type:o.type,target:l,reward:o.rewards[c]+r,label:o.text(l),claimed:!1}})}function Pa(i){return 36+(i-1)*28}function hs(){return 8+4*(N.upgrades.can||0)}function U2(){return 1+(N.upgrades.boots?.15:0)}function mu(){let i=Ca.reduce((t,e)=>t+(N.inventory[e]||0)*Tn[e].sell,0);for(const t of hu)i+=(N.inventory[t]||0)*du(t);if(N.fish)for(const t of Vi)i+=(N.fish[t.id]||0)*t.sell;return i}function df(){let i=0;if(N.fish)for(const t of Vi)i+=N.fish[t.id]||0;return i}function gu(){const i={day:1,time:8.25,coins:60,xp:0,level:1,seeds:{wheat:6,carrot:4,pumpkin:2},inventory:{wheat:0,carrot:0,pumpkin:0,egg:0,wool:0,feather:0},fish:Object.fromEntries(Vi.map(t=>[t.id,0])),water:8,upgrades:{can:0,boots:0,basket:0,satchel:0,cozy:0,lure:0},tool:"hoe",animals:fu(),daily:{till:0,sow:0,water:0,harvest:0},quests:Ra(1),stats:{harvested:0,sold:0,earned:0,tilled:0,planted:0,watered:0,goodies:0,fishCaught:0},settings:{sound:!0,music:!0,quality:"auto",view:"body"},player:{x:ee.START.x,z:ee.START.z},inside:!1,radio:!0,enteredCottage:!1};return i.water=Nl(i),i}function Nl(i){return 8+4*(i.upgrades&&i.upgrades.can||0)}function N2(){try{const i=localStorage.getItem(lu);if(!i)return null;const t=JSON.parse(i);return!t||typeof t!="object"||!t.state?null:t}catch{return null}}function z2(){try{const i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"",s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}const r0=z2();function pf(i){const t=window.devicePixelRatio||1,e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),n=navigator.hardwareConcurrency||4,s=navigator.deviceMemory||4,r=e||n<=4||s<=4||r0;return i==="high"?{shadows:!0,shadowSize:2048,tufts:960,flowers:76,pixelRatio:Math.min(t,2),antialias:!0,label:"High"}:i==="low"||r0&&i!=="high"?{shadows:!1,shadowSize:512,tufts:330,flowers:28,pixelRatio:Math.min(t,1),antialias:!1,label:"Lite"}:r?{shadows:!1,shadowSize:1024,tufts:460,flowers:38,pixelRatio:Math.min(t,1.45),antialias:!0,label:"Auto · Lite"}:{shadows:!0,shadowSize:2048,tufts:820,flowers:64,pixelRatio:Math.min(t,1.75),antialias:!0,label:"Auto · Balanced"}}const dr=Kt("#loader"),xu=Kt("#title-screen"),mf=Kt("#hud"),Xn=Kt("#game-canvas"),F2=Kt("#start-sub"),k2=Kt("#day-label"),O2=Kt("#time-label"),B2=Kt("#day-progress-fill"),o0=Kt("#weather-icon"),a0=Kt("#coins-label"),gf=Kt("#shop-coins"),G2=Kt("#level-badge"),c0=Kt("#xp-fill"),zl=Kt("#btn-sound"),H2=Kt("#sound-icon"),V2=Kt("#btn-menu"),Ps=Kt("#btn-view");Kt("#view-icon");const os=Kt("#scene-fade"),xf=Kt("#quest-card"),Fl=Kt("#quest-toggle"),W2=Kt("#quest-list"),X2=Kt("#hint-text"),oa=Kt("#toast-stack"),Is=Kt("#world-label"),q2=Kt("#wl-name"),$2=Kt("#wl-status"),Y2=Kt("#wl-action");Kt("#hotbar");const Z2=Kt("#hotbar-caption"),K2=Kt("#water-count"),l0=Kt("#water-fill"),La=Kt("#joystick"),Us=Kt(".joystick-ring",La),kl=Kt("#joystick-knob"),pa=Kt("#action-btn"),J2=Kt("#action-icon"),j2=Kt("#action-name"),rn=Kt("#modal-shop"),gn=Kt("#modal-menu"),Q2=Kt("#crate-list"),t_=Kt("#crate-total"),vf=Kt("#btn-sell"),e_=Kt("#seed-list"),n_=Kt("#upgrade-list"),_f=Kt("#toggle-sound"),yf=Kt("#toggle-music"),Mf=Kt("#quality-seg"),i_=Kt("#menu-stats"),u0=Kt("#menu-chips"),s_=Kt("#menu-level-badge"),r_=Kt("#menu-level-title"),o_=Kt("#menu-level-sub"),h0=Kt("#menu-xp-fill"),f0=Kt("#menu-friends"),a_=Kt("#menu-friends-note"),d0=Kt("#care-list"),c_=Kt("#btn-to-title"),_i=Kt("#btn-reset"),l_=Kt("#btn-resume"),gi=Kt("#sleep-overlay"),u_=Kt("#sleep-text"),ro=N2(),Da=ro&&ro.state&&ro.state.settings||{};let N=gu();Da.sound===!1&&(N.settings.sound=!1);Da.music===!1&&(N.settings.music=!1);["auto","high","low"].includes(Da.quality)&&(N.settings.quality=Da.quality);let ni=pf(N.settings.quality),mn;try{mn=new Pv({canvas:Xn,antialias:ni.antialias,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(i){const t=Kt("#loader p");throw t&&(t.textContent="ReFarm needs WebGL to run — please enable hardware acceleration or try another browser."),i}mn.setPixelRatio(Math.min(window.devicePixelRatio||1,ni.pixelRatio));mn.setSize(window.innerWidth,window.innerHeight,!1);mn.outputColorSpace=wn;mn.toneMapping=_0;mn.toneMappingExposure=1;mn.shadowMap.enabled=!0;mn.shadowMap.type=v0;const Lr=new Qd,en=new Vn(50,window.innerWidth/window.innerHeight,.12,260);en.position.set(14.5,7.2,13.5);en.lookAt(-1.8,1.6,-2.6);const kt=w2(Lr,mn,ni),te=new S2;function h_(){const i=new de,t=new de;i.add(t);const e=(y,V={})=>new Un({color:y,roughness:.88,metalness:0,flatShading:!0,...V}),n=e(15777170),s=e(16181970),r=e(4419710),o=e(3364448),a=e(7030320),c=e(15254396),l=e(12950098),u=e(11095859),h=e(5913126),f=e(2892059),d=e(15246732),g=e(11451329,{metalness:.35,roughness:.55}),v=e(11566925),m=e(7316389,{metalness:.25,roughness:.5}),p=e(5078915,{metalness:.25,roughness:.55}),M=e(14203012),w=e(15316308),_=e(7181906),A=y=>(y.traverse(V=>{V.isMesh&&(V.castShadow=!0,V.receiveShadow=!1)}),y),R=[];for(const y of[-1,1]){const V=new de;V.position.set(y*.15,.72,0);const st=new mt(new eo(.105,.32,3,8),r);st.position.y=-.3;const vt=new mt(new ge(.115,.112,.08,8),o);vt.position.y=-.55;const ft=new mt(new tn(.2,.19,.31),a);ft.position.set(0,-.625,.045);const qt=new mt(new $t(.1,8,6),a);qt.scale.set(1,.72,1.15),qt.position.set(0,-.67,.2),V.add(st,vt,ft,qt),A(V),t.add(V),R.push(V)}const P=new de;P.position.y=1.02,t.add(P);const F=new mt(new eo(.26,.24,4,10),r);F.position.y=.05;const S=new mt(new $t(.25,10,8),s);S.scale.set(1.06,.82,.86),S.position.y=.32;const b=new mt(new tn(.3,.3,.08),r);b.position.set(0,.2,.225);const O=new mt(new tn(.16,.1,.03),o);O.position.set(0,.1,.27),P.add(F,S,b,O);for(const y of[-1,1]){const V=new mt(new tn(.065,.3,.05),o);V.position.set(y*.12,.4,.205),V.rotation.x=-.15;const st=new mt(new $t(.032,6,5),c);st.position.set(y*.11,.31,.27),P.add(V,st)}A(P);const q=new mt(new ge(.09,.1,.14,8),n);q.position.y=1.41;const tt=new mt(new dn(.14,.055,6,12),e(13597253));tt.rotation.x=Math.PI/2,tt.position.set(0,1.42,.01),t.add(q,tt),A(q),A(tt);const ct=new de;ct.position.set(0,1.62,0),t.add(ct);const et=new mt(new $t(.23,14,11),n);et.scale.set(1,1.03,.98);const j=new mt(new $t(.236,12,9,0,Math.PI*2,0,Math.PI*.58),h);j.position.set(0,.035,-.018),j.rotation.x=-.22;const ot=new mt(new $t(.09,8,6),h);ot.scale.set(1.6,.6,.7),ot.position.set(0,.15,.145),ct.add(et,j,ot);for(const y of[-1,1]){const V=new mt(new $t(.027,7,6),f);V.position.set(y*.085,.02,.205);const st=new mt(new $t(.009,5,4),e(16777215));st.position.set(y*.085+.012,.033,.228);const vt=new mt(new $t(.042,7,5),d);vt.scale.set(1,.62,.32),vt.position.set(y*.135,-.05,.17),ct.add(V,st,vt)}const it=new mt(new $t(.03,6,5),e(15115900));it.position.set(0,-.015,.235);const Lt=new mt(new $t(.028,7,5),e(11101005));Lt.scale.set(1.5,.48,.4),Lt.position.set(0,-.095,.205),ct.add(it,Lt);const U=new de;U.position.set(0,.21,0),U.rotation.z=-.05;const rt=new mt(new ge(.42,.45,.05,16),c),yt=new mt(new ge(.2,.27,.2,12),c);yt.position.y=.11;const Wt=new mt(new ge(.235,.275,.065,12),u);Wt.position.y=.045;const Jt=new mt(new ge(.21,.2,.03,12),l);Jt.position.y=.22,U.add(rt,yt,Wt,Jt),ct.add(U),A(ct);const Xt=y=>{const V=new de;V.position.set(y*.34,1.36,0);const st=new mt(new $t(.125,8,7),s);st.scale.set(1,.9,1);const vt=new mt(new eo(.085,.28,3,8),s);vt.position.y=-.21;const ft=new mt(new $t(.085,8,7),n);return ft.position.y=-.46,V.add(st,vt,ft),A(V),t.add(V),V},J=Xt(1),lt=Xt(-1),At=new de;At.position.set(0,-.48,.07),lt.add(At);const Ft=new de,Ht=new mt(new ge(.024,.028,1.25,7),v);Ht.position.set(0,.26,.3),Ht.rotation.x=.7;const ae=new mt(new tn(.07,.16,.07),g);ae.position.set(0,.79,.76),ae.rotation.x=.7;const xe=new mt(new tn(.32,.05,.26),g);xe.position.set(0,.66,.86),xe.rotation.x=.22,Ft.add(Ht,ae,xe),A(Ft),At.add(Ft);const B=new de;B.position.set(0,-.26,.18);const Mt=new mt(new ge(.14,.165,.28,10),m),dt=new mt(new ge(.152,.152,.035,10),p);dt.position.y=.14;const gt=new mt(new ge(.028,.055,.36,7),m);gt.position.set(0,.06,.22),gt.rotation.x=1.05;const pt=new mt(new ge(.075,.035,.06,8),p);pt.position.set(0,.17,.36),pt.rotation.x=1.05;const Dt=new mt(new dn(.12,.026,6,12,Math.PI),p);Dt.position.set(0,.14,-.06),B.add(Mt,dt,gt,pt,Dt),A(B),At.add(B);const Et=new de;Et.position.set(0,-.28,.18);const It=new mt(new $t(.17,9,7),M);It.scale.set(.95,1.05,.78);const se=new mt(new ge(.07,.1,.09,8),p);se.position.y=.17;const ne=new mt(new ge(.172,.168,.1,10),w);ne.position.y=0,ne.scale.set(.95,1,.78);const L=new mt(new Sn(.06,.14,5),_);return L.position.set(.04,.26,0),L.rotation.z=-.35,Et.add(It,se,ne,L),A(Et),At.add(Et),i.scale.setScalar(.9),i.traverse(y=>{y.isMesh&&(y.frustumCulled=!0)}),{root:i,visual:t,torso:P,legs:R,armL:J,armR:lt,head:ct,toolRoot:At,tools:{hoe:Ft,can:B,pouch:Et},seedBandMat:w}}const Ye=h_();Lr.add(Ye.root);Ye.root.visible=!1;function f_(i){const t=new de;t.name="body-cam-rig",t.visible=!1,i.add(t);const e=(et,j={})=>new Un({color:et,roughness:.84,metalness:0,flatShading:!0,...j}),n=e(15777170,{roughness:.9}),s=e(16181970,{roughness:.94}),r=e(4419710,{roughness:.92}),o=e(11566925,{roughness:.8}),a=e(11451329,{roughness:.48,metalness:.42}),c=e(7316389,{roughness:.5,metalness:.22}),l=e(5078915,{roughness:.55,metalness:.22}),u=e(14203012,{roughness:.96}),h=e(15316308,{roughness:.86}),f=e(7181906,{roughness:.9}),d=(et,j,ot)=>new k(et,j,ot);function g(et,j,ot,it,Lt,U=8){const rt=d(...et),yt=d(...j),Wt=rt.distanceTo(yt),Jt=new mt(new ge(it,ot,Wt,U),Lt);return Jt.position.copy(rt).add(yt).multiplyScalar(.5),Jt.quaternion.setFromUnitVectors(new k(0,1,0),yt.clone().sub(rt).normalize()),Jt}function v(et,j,ot,it=[1,1,1],Lt=10,U=8){const rt=new mt(new $t(et,Lt,U),j);return rt.position.set(...ot),rt.scale.set(...it),rt}const m=new de;m.add(g([.5,-.62,-.12],[.34,-.31,-.47],.09,.075,s,9)),m.add(g([.37,-.37,-.42],[.33,-.29,-.52],.082,.072,r,9)),m.add(v(.078,n,[.31,-.255,-.58],[1.05,.9,1.2],10,8)),m.add(v(.038,n,[.245,-.23,-.62],[.85,.8,1.5])),t.add(m);const p=new de;p.add(g([-.5,-.62,-.12],[-.31,-.35,-.47],.09,.075,s,9)),p.add(g([-.34,-.41,-.42],[-.27,-.32,-.53],.082,.072,r,9)),p.add(v(.076,n,[-.24,-.285,-.6],[1.05,.9,1.2],10,8)),p.add(v(.036,n,[-.175,-.26,-.64],[.85,.8,1.5])),t.add(p);const M=new de;M.add(g([.41,-.5,-.28],[.12,.25,-1.13],.024,.021,o,8)),M.add(g([.15,.18,-1.04],[.12,.25,-1.13],.036,.034,a,8));const w=new mt(new tn(.3,.045,.24),a);w.position.set(.085,.17,-1.16),w.rotation.set(.38,.1,-.28),M.add(w),t.add(M);const _=new de;_.position.set(.26,-.34,-.64),_.rotation.set(.16,-.22,.1);const A=new mt(new ge(.125,.145,.24,12),c),R=new mt(new ge(.135,.135,.03,12),l);R.position.y=.12;const P=g([.08,.02,-.04],[.32,.16,-.16],.035,.055,c,8),F=new mt(new ge(.075,.04,.055,10),l);F.position.set(.345,.175,-.175),F.rotation.z=-.95,F.rotation.y=.5;const S=new mt(new dn(.115,.025,6,12,Math.PI),l);S.position.set(-.03,.15,.02),S.rotation.y=.3,_.add(A,R,P,F,S),t.add(_);const b=new de;b.position.set(.015,-.38,-.68);const O=new mt(new $t(.17,11,9),u);O.scale.set(.98,1.06,.8);const q=new mt(new ge(.068,.1,.09,9),l);q.position.y=.173;const tt=new mt(new ge(.171,.166,.095,12),h);tt.scale.set(.98,1,.8);const ct=new mt(new Sn(.055,.14,5),f);return ct.position.set(.045,.265,0),ct.rotation.z=-.35,b.add(O,q,tt,ct),t.add(b),t.traverse(et=>{et.isMesh&&(et.castShadow=!1,et.receiveShadow=!1)}),{root:t,hoe:M,can:_,pouch:b,armL:p,armR:m,seedBandMat:h}}const Fi=f_(en),Ee=T2(Lr,en,Ye.toolRoot),K={x:ee.START.x,z:ee.START.z,y:0,heading:Math.PI,speed:0,vx:0,vz:0,faceYaw:0,faceTimer:0};let is=0,jn=0,Si=0,as=0,Ze="body";function Nr(){const i=ye==="playing",t=Ze==="body",e=N.tool==="fishing"&&!kt.inside;Ye.root.visible=i&&!t,Fi&&(Fi.root.visible=i&&t&&!Ve&&!e&&!kt.inside),Ee&&Ee.setRodVisible(i&&!Ve&&e,t),Ps&&(Ps.classList.toggle("cam-body",t),Ps.classList.toggle("cam-third",!t),Ps.setAttribute("aria-label",t?"Body cam active — switch to classic view":"Classic view active — switch to body cam"),Ps.title=t?"Body cam (V) — click for classic view":"Classic view (V) — click for body cam")}function Ga(){const i=N.tool;Ye.tools.hoe.visible=i==="hoe",Ye.tools.can.visible=i==="water";const t=i==="wheat"||i==="carrot"||i==="pumpkin";Ye.tools.pouch.visible=t,t&&Ye.seedBandMat.color.set(Tn[i].color),Fi&&(Fi.hoe.visible=i==="hoe",Fi.can.visible=i==="water",Fi.pouch.visible=t,Fi.armL.visible=t,Fi.armR.visible=i==="hoe"||i==="water"||t,t&&Fi.seedBandMat.color.set(Tn[i].color)),Nr()}function d_(i,t=!1){const e=i==="third"?"third":"body";Ze!==e&&(Ze=e,N.settings.view=e,e==="body"?Zt.pitch=Te(Zt.pitch,-1.05,1.05):Zt.pitch=Te(Zt.pitch,.08,.92),Nr(),Mo(),ii(),t||(te.uiClick(),fe(e==="body"?"Body-cam on":"Classic camera on",{sub:e==="body"?"First-person view — drag to look around and tap V to swap back.":"Third-person view — drag to orbit and tap V to return to body-cam.",icon:"cam"})),Oe())}function vu(){ye!=="playing"||Ve||An||d_(Ze==="body"?"third":"body")}let Ns=!1;function wf(){for(const i of kt.plots)i.state="wild",i.crop=null,i.progress=0,i.moisture=0,i.popT=0,i.visibleStage=-1,i.visibleCrop=null,kt.refreshPlot(i,!1)}function p_(i){for(let t=0;t<kt.plots.length;t++){const e=kt.plots[t],n=Array.isArray(i)?i[t]:null;n&&n.state==="tilled"?(e.state="tilled",e.crop=Tn[n.crop]?n.crop:null,e.progress=e.crop?Mn(n.progress,0,0,1):0,e.moisture=e.crop?Mn(n.moisture,0,0,1):0):(e.state="wild",e.crop=null,e.progress=0,e.moisture=0),e.popT=0,e.visibleStage=-1,e.visibleCrop=null,kt.refreshPlot(e,!1)}}function m_(i){const t=gu();if(!i||typeof i!="object"){N=t,Ns=!1;return}const e=t.seeds,n=t.inventory,s=t.upgrades,r=t.stats,o=t.daily;t.day=Math.floor(Mn(i.day,1,1,9999)),t.time=Mn(i.time,8.25,5.5,23.99),t.coins=Math.floor(Mn(i.coins,60,0,9999999)),t.level=Math.floor(Mn(i.level,1,1,999)),t.xp=Math.max(0,Math.floor(Mn(i.xp,0,0,999999)));for(const c of Object.keys(e))t.seeds[c]=Math.floor(Mn(i.seeds&&i.seeds[c],e[c],0,9999));for(const c of Object.keys(n))t.inventory[c]=Math.floor(Mn(i.inventory&&i.inventory[c],n[c],0,99999));for(const c of Vi)t.fish[c.id]=Math.floor(Mn(i.fish&&i.fish[c.id],0,0,9999));for(const c of Object.keys(s))t.upgrades[c]=Math.floor(Mn(i.upgrades&&i.upgrades[c],s[c],0,2));t.upgrades.can=Math.min(2,t.upgrades.can),t.upgrades.boots=Math.min(1,t.upgrades.boots),t.upgrades.basket=Math.min(1,t.upgrades.basket),t.upgrades.satchel=Math.min(1,t.upgrades.satchel),t.upgrades.cozy=Math.min(1,t.upgrades.cozy),t.upgrades.lure=Math.min(1,t.upgrades.lure);for(const c of Object.keys(r))t.stats[c]=Math.floor(Mn(i.stats&&i.stats[c],r[c],0,99999999));for(const c of Object.keys(o))t.daily[c]=Math.floor(Mn(i.daily&&i.daily[c],0,0,99999));t.animals=fu();const a=i.animalCare&&typeof i.animalCare=="object"?i.animalCare:i.animals&&typeof i.animals=="object"?i.animals:null;if(a&&zn.forEach((c,l)=>{const u=a[c.id];if(u&&typeof u=="object"){const h=u.ready!==!1,f=h?0:Math.max(0,Mn(u.t,uu[c.product]||24,0,9999));t.animals[c.id]=h||f<=0?{ready:!0,t:0}:{ready:!1,t:f}}else t.animals[c.id]=l<3?{ready:!0,t:0}:{ready:!1,t:10+l*4}}),t.tool=Ds.includes(i.tool)?i.tool:"hoe",t.settings={sound:i.settings?i.settings.sound!==!1:!0,music:i.settings?i.settings.music!==!1:!0,quality:i.settings&&["auto","high","low"].includes(i.settings.quality)?i.settings.quality:"auto",view:i.settings&&i.settings.view==="third"?"third":"body"},t.inside=!!i.inside,t.radio=i.radio!==!1,t.enteredCottage=!!i.enteredCottage||t.inside,t.inside&&(t.player.x=ee.INTERIOR.entry.x,t.player.z=ee.INTERIOR.entry.z),t.water=Math.floor(Mn(i.water,Nl(t),0,Nl(t))),Array.isArray(i.quests)&&i.quests.length){const c=i.quests.filter(l=>l&&typeof l=="object"&&typeof l.type=="string"&&typeof l.label=="string"&&typeof l.target=="number").slice(0,4).map((l,u)=>({id:String(l.id||`q${u}`),type:l.type,target:Math.max(1,Math.floor(l.target)),reward:Math.max(0,Math.floor(Mn(l.reward,10,0))),label:l.label,claimed:!!l.claimed}));t.quests=c.length?c:Ra(t.day)}else t.quests=Ra(t.day);if(i.player&&Number.isFinite(i.player.x)&&Number.isFinite(i.player.z))if(t.inside){const c=ee.INTERIOR;t.player.x=Te(i.player.x,c.minX+.45,c.maxX-.45),t.player.z=Te(i.player.z,c.minZ+.45,c.maxZ-.45)}else t.player.x=Te(i.player.x,-31,31),t.player.z=Te(i.player.z,-31,31);N=t,i.plots?(p_(i.plots),Ns=!0):(wf(),Ns=!1)}let ye="loading",Ve=!1,An=!1,oo=[],vo=!1,_u=!1,ma=0,kc=0,Mr=0,xi={key:"",pct:-1,weather:""},Ia="",Ua="",vr="",Dr="",p0="",$n="",m0="",bf="seeds";function Sf(i){const t=["seeds","care","upgrades"].includes(i)?i:"seeds";bf=t,Ai(".shop-tab",rn).forEach(e=>{const n=e.dataset.shopTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Ai(".shop-panel",rn).forEach(e=>e.classList.toggle("hidden",e.dataset.shopPanel!==t))}function yu(i){const t=["settings","journal","guide"].includes(i)?i:"settings";Ai(".menu-tab",gn).forEach(e=>{const n=e.dataset.menuTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Ai(".menu-panel",gn).forEach(e=>e.classList.toggle("hidden",e.dataset.menuPanel!==t))}function Vs(){return ye!=="playing"||Ve||An||!rn.classList.contains("hidden")||!gn.classList.contains("hidden")}function Mu(){for(const i of oo)clearTimeout(i);oo=[],clearTimeout(Ol),An=!1,os&&os.classList.remove("show"),kt.setDoorOpen(!1,!0)}let Ol=0;function Ef(i,t){An||(An=!0,clearTimeout(Ol),kt.setDoorOpen(!0),K.vx=0,K.vz=0,K.speed=0,Fr(),cn.clear(),qs(),Xi(!1,!0),os&&os.classList.add("show"),oo.push(setTimeout(()=>{i(),oo.push(setTimeout(()=>{os&&os.classList.remove("show"),An=!1,oo=[],t(),Ol=setTimeout(()=>{kt.setDoorOpen(!1)},420)},430))},360)))}function g_(){if(kt.inside||An||ye!=="playing"||Ve)return;const i=ee.INTERIOR;Ef(()=>{N.inside=!0,N.enteredCottage=!0,vo=!0,kt.setInterior(!0),kt.setRadio(N.radio),K.x=i.entry.x,K.z=i.entry.z,K.vx=0,K.vz=0,K.speed=0,K.faceTimer=0,K.y=kt.heightAt(K.x,K.z),K.heading=i.entry.yaw+Math.PI,Zt.yaw=i.entry.yaw,Zt.pitch=Ze==="body"?.06:.34,Ze!=="body"&&(Zt.dist=Math.min(Zt.dist,4.2)),Ye.root.position.set(K.x,K.y,K.z),Ye.root.rotation.y=K.heading,Nr(),Mo(),ds=-999,$i(!0),te.door(),zr(),Oe()},()=>{ii(),Fe(),fe("Welcome home",{sub:"The hearth is crackling. Rest, make tea, tune the radio, or sleep until morning.",icon:"home",tone:"gold"})})}function x_(){if(!kt.inside||An||ye!=="playing"||Ve)return;const i=ee.INTERIOR;Ef(()=>{N.inside=!1,kt.setInterior(!1),K.x=i.exit.x,K.z=i.exit.z,K.vx=0,K.vz=0,K.speed=0,K.faceTimer=0,kt.resolve(K,.42),K.y=kt.heightAt(K.x,K.z),K.heading=i.exit.yaw+Math.PI,Zt.yaw=i.exit.yaw,Zt.pitch=Ze==="body"?.06:.32,Ye.root.position.set(K.x,K.y,K.z),Ye.root.rotation.y=K.heading,Nr(),Mo(),ds=-999,$i(!0),te.door(),zr(),Oe()},()=>{ii(),Fe(),fe("Back on the farm",{sub:"Fresh air, open fields, and plenty to grow.",icon:"leaf"})})}function fe(i,{sub:t="",icon:e="leaf",tone:n=""}={}){if(!oa)return;const s=document.createElement("div");for(s.className="toast"+(n?" "+n:""),s.innerHTML=`<span class="toast-icon">${Ce(e)}</span><div class="toast-copy"><span>${us(i)}</span>${t?`<small>${us(t)}</small>`:""}</div>`,oa.appendChild(s);oa.children.length>3;)oa.firstElementChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),360)},2900)}function _o(){const i=N.settings;_f.setAttribute("aria-checked",String(!!i.sound)),yf.setAttribute("aria-checked",String(!!i.music)),Ai("button",Mf).forEach(e=>e.classList.toggle("active",e.dataset.quality===i.quality)),zl.classList.toggle("muted",!i.sound),zl.setAttribute("aria-label",i.sound?"Mute sound":"Unmute sound"),H2.innerHTML=`<use href="#i-${i.sound?"sound":"mute"}"/>`;const t=Kt("#quality-note");t&&Xe(t,ni.label.startsWith("Auto")?`${ni.label} · chosen for this device`:`${ni.label} quality`),te.setEnabled(!!i.sound),te.setMusicEnabled(!!i.music)}function Ha(){const i=Ns?`Continue your farm · Day ${N.day}`:"Begin a fresh farm";m0!==i&&(m0=i,Xe(F2,i))}function Bs(i=!1){if(Xe(a0,N.coins),Xe(gf,N.coins),i){const t=a0.closest(".coin-pill");t&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"),setTimeout(()=>t.classList.remove("pop"),450))}}function Na(){const i=hs();N.water=Te(N.water,0,i),Xe(K2,`${N.water}/${i}`),l0&&(l0.style.width=`${N.water/i*100}%`)}function yo(){for(const t of["wheat","carrot","pumpkin"]){const e=Kt("#count-"+t);e&&(Xe(e,N.seeds[t]||0),e.classList.toggle("empty",(N.seeds[t]||0)<=0))}const i=Kt("#count-fish");if(i){const t=df();Xe(i,t),i.classList.toggle("empty",t<=0)}}function Tf(){Ai("#hotbar .slot").forEach(i=>{const t=i.dataset.slot===N.tool;i.classList.toggle("selected",t),i.setAttribute("aria-pressed",String(t))}),Xe(Z2,R2[N.tool]||""),Ga(),Dr=""}function Af(){Xe(G2,N.level);const i=Pa(N.level);c0&&(c0.style.width=`${Te(N.xp/i,0,1)*100}%`)}function Bl(i=!1){const t=(N.time%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60),s=`Day ${N.day} · ${pu()}`,r=`${Qh(e)}:${Qh(n)} · ${I2(t)}`,o=s+"|"+r;(i||o!==xi.key)&&(xi.key=o,Xe(k2,s),Xe(O2,r));const a=Math.round(Te((t-6)/18,0,1)*1e3)/10;(i||a!==xi.pct)&&(xi.pct=a,B2.style.width=`${a}%`);let c="sun",l="";t>=20||t<5.2?(c="moon",l=" night"):t>=18&&(c="moon",l=" dusk");const u=c+l;(i||u!==xi.weather)&&(xi.weather=u,o0.className="weather-icon"+l,o0.innerHTML=Ce(c))}function Cf(){let i="";for(const t of N.quests){const e=Math.min(t.target,N.daily[t.type]||0),n=e>=t.target,s=Math.round(e/t.target*100);i+=`<div class="quest-item${n?" done":""}"><span class="quest-check">${Ce("check")}</span><div class="quest-info"><span class="quest-name">${us(t.label)}</span><div class="quest-meta">${n?"Complete!":`${e} / ${t.target}`}</div><div class="quest-bar"><i style="width:${s}%"></i></div></div><span class="quest-reward">${Ce("coin")}${t.reward}</span></div>`}Ia!==i&&(Ia=i,W2.innerHTML=i)}function v_(){return document.body.classList.contains("touch-ui")}function Ge(i,t){return v_()?t:i}function Fe(){const i=kt.plots;let t=0,e=0,n=0,s=0,r=0;for(const a of i)a.state==="wild"?t++:a.crop?(n++,a.progress>=1?s++:a.moisture<.08&&r++):e++;let o;kt.inside?o=Ge("Rosewood Cottage — warm up by the hearth, tune the radio, or sleep in the bed to start a new morning.","Rosewood Cottage — walk to the hearth, radio, kettle or bed and tap the action button."):N.tool==="fishing"&&Ut.phase!=="idle"?o=Ut.phase==="bite"?Ge("A fish is biting! Press E to reel it in before it slips away.","A fish is biting! Tap the action button to reel it in!"):Ut.phase==="waiting"?Ge("Watch the bobber… wait for a sharp dip, then press E to reel it in.","Watch the bobber… wait for a sharp dip, then tap the action button to reel it in."):Ge("Fishing line out — hold steady and watch the bobber.","Fishing line out — hold steady and watch the bobber."):N.tool==="fishing"?o=Math.hypot(K.x-ee.POND.x,K.z-ee.POND.z)<=ee.POND.r+2.35?Ge("Bamboo rod ready — press E to cast your line into Willow Pond.","Bamboo rod ready — tap the action button to cast into Willow Pond."):Ge("Bamboo rod in hand — head to Willow Pond east of the farm stand and press E to fish.","Bamboo rod in hand — walk to Willow Pond and tap the action button to fish."):t>0&&N.stats.tilled===0?o=Ge("Press 1 for the hoe, walk up to a wild bed and press E to till it.","Tap the hoe in the hotbar, walk up to a wild bed and tap the action button to till it."):e>0&&n===0&&N.stats.planted===0?o=Ge("Lovely soil! Pick a seed (3–5) and press E on your tilled bed to sow it.","Lovely soil! Pick a seed in the hotbar and tap the action button on your tilled bed to sow it."):s>0?o=Ge("Something is ripe! Stand beside it and press E to harvest.","Something is ripe! Stand beside it and tap the action button to harvest."):n>0&&r>0&&N.water>0?o=Ge("Select the watering can (2) and press E on your thirsty sprouts.","Pick the watering can in the hotbar and tap the action button on your thirsty sprouts."):n>0&&r>0&&N.water<=0?o="Your watering can is empty — refill it at the old well or the pond.":e>0&&n===0?o=(N.seeds.wheat||0)+(N.seeds.carrot||0)+(N.seeds.pumpkin||0)>0?Ge("Choose a seed (3–5) and press E on the soft tilled soil to sow it.","Choose a seed in the hotbar and tap the action button on the soft tilled soil to sow it."):"Out of seeds! Visit the farm stand to buy a few seed packs.":mu()>0&&t===0&&n===0?o="Your crate is full of produce — sell it at the farm stand for coins and upgrades.":n>0?o="Crops grow while their soil is damp. Come back when the sparkle appears.":t>0?o=Ge("There are still wild beds to till — grab the hoe (1) and get your hands in the soil.","There are still wild beds to till — grab the hoe and get your hands in the soil."):zn.some(a=>N.animals[a.id]&&N.animals[a.id].ready)?o=Ge("A farm friend has a fresh goodie to share — walk over and press E to collect it.","A farm friend has a fresh goodie to share — walk over and tap the action button to collect it."):vo?o="Take a slow stroll, say hello to the porch cat, and enjoy the morning.":o=Ge("The blue door of Rosewood Cottage is open — step inside to rest, make tea or sleep until morning.","Step inside Rosewood Cottage to rest by the fire or sleep until morning."),Ua!==o&&(Ua=o,Xe(X2,o))}function Wi(){const i=N.inventory;let t="",e=0;for(const a of Ca){const c=i[a]||0;if(!c)continue;const l=Tn[a].sell,u=c*l;e+=u,t+=`<div class="crate-row"><span class="crate-icon ${a}">${Ce(a)}</span><div class="crate-info"><strong>${Tn[a].name} × ${c}</strong><small>${l} coins each</small></div><span class="crate-value">${Ce("coin","coin-icon")}${u}</span></div>`}for(const a of hu){const c=i[a]||0;if(!c)continue;const l=Hi[a],u=du(a),h=c*u;e+=h,t+=`<div class="crate-row"><span class="crate-icon ${l.tone}">${Ce(l.icon)}</span><div class="crate-info"><strong>${l.name} × ${c}</strong><small>${u} coins each${N.upgrades.satchel?" · satchel bonus":""}</small></div><span class="crate-value">${Ce("coin","coin-icon")}${h}</span></div>`}if(N.fish)for(const a of Vi){const c=N.fish[a.id]||0;if(!c)continue;const l=c*a.sell;e+=l,t+=`<div class="crate-row"><span class="crate-icon fish">${Ce("fish")}</span><div class="crate-info"><strong>${us(a.name)} × ${c}</strong><small>${a.rarity} pond fish · ${a.sell} coins each</small></div><span class="crate-value">${Ce("coin","coin-icon")}${l}</span></div>`}t||(t=`<div class="crate-empty">${Ce("seed")}<strong>Your crate is empty</strong><span>Harvest ripe crops, collect goodies from farm friends or catch fish at Willow Pond — they'll appear here, ready for market.</span></div>`);let n="";for(const a of Ca){const c=Tn[a],l=N.coins<c.seedCost;n+=`<div class="seed-row"><span class="seed-icon ${a}">${Ce(a)}</span><div class="seed-info"><strong>${c.name} <span class="seed-tag">pack of ${c.seedPack}</span></strong><small>Sells for ${c.sell}c · ripens in ${c.growTime}s · you have ${N.seeds[a]||0}</small></div><button class="buy-btn${l?" cant":""}" data-buy-seed="${a}" type="button" aria-label="Buy ${c.name} seeds for ${c.seedCost} coins">${Ce("coin","coin-icon")}${c.seedCost}</button></div>`}let s="";for(const a of hf)if(a.upgrade){const l=(N.upgrades[a.id]||0)>=a.maxLevel,u=N.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ce(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${l?"All tucked in — friends share goodies sooner every day.":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${u?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Ce("coin","coin-icon")}${a.cost}</button>`}</div>`}else{const c=zn.filter(l=>!(N.animals[l.id]&&N.animals[l.id].ready)).length;if(c===0)s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ce(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${a.desc}</small></div><button class="buy-btn owned" type="button" disabled>All ready</button></div>`;else{const l=N.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ce(a.icon)}</span><div class="crate-info"><strong>${a.name} <span class="seed-tag">wakes ${c}</span></strong><small>${a.desc}</small></div><button class="buy-btn${l?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Ce("coin","coin-icon")}${a.cost}</button></div>`}}let r="";for(const a of uf){const c=N.upgrades[a.id]||0,l=c>=a.maxLevel,u=a.cost(c),h=N.coins<u,f=a.maxLevel>1?` · Lv ${c}/${a.maxLevel}`:"";r+=`<div class="upgrade-row"><span class="upgrade-icon">${Ce(a.icon)}</span><div class="crate-info"><strong>${a.name}${f}</strong><small>${l?"All upgraded — enjoy!":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${h?" cant":""}" data-buy-upgrade="${a.id}" type="button" aria-label="Buy ${a.name} for ${u} coins">${Ce("coin","coin-icon")}${u}</button>`}</div>`}const o=t+"||"+e+"||"+n+"||"+s+"||"+r+"||"+N.coins;$n!==o&&($n=o,Q2.innerHTML=t,Xe(t_,e),vf.disabled=e<=0,e_.innerHTML=n,d0&&(d0.innerHTML=s),n_.innerHTML=r,Xe(gf,N.coins))}function Rf(){_o(),u0&&(u0.innerHTML=`<span class="menu-chip">${Ce("sun")} Day ${N.day} · ${pu()}</span><span class="menu-chip">${Ce("coin")} ${N.coins}</span><span class="menu-chip">${Ce("star")} Level ${N.level}</span>`);const i=Pa(N.level);Xe(s_,N.level),Xe(r_,L2(N.level)),Xe(o_,`${N.xp} / ${i} XP to next level`),h0&&(h0.style.width=`${Te(N.xp/i,0,1)*100}%`);const t=[["Harvested",N.stats.harvested],["Goodies gathered",N.stats.goodies||0],["Fish caught",N.stats.fishCaught||0],["Coins earned",N.stats.earned],["Plots tilled",N.stats.tilled],["Seeds sown",N.stats.planted],["Crops watered",N.stats.watered],["Items sold",N.stats.sold||0]];i_.innerHTML=t.map(([s,r])=>`<div class="menu-stat"><span>${s}</span><strong>${r}</strong></div>`).join("");let e="",n=0;for(const s of zn){const r=Hi[s.product],o=ps(s.id);o.ready&&n++;const a=o.ready?"Goodie ready":`${Math.max(1,Math.ceil(o.t))}s`;e+=`<div class="friend-row"><span class="friend-avatar ${r.tone}">${Ce(r.icon)}</span><div class="friend-info"><strong>${us(s.name)} <span class="friend-kind">the ${us(s.kind)}</span></strong><small>${us(r.name)} · ${du(s.product)} coins${N.upgrades.satchel?" · satchel":""}</small></div><span class="friend-status${o.ready?" ready":""}">${a}</span></div>`}f0&&(f0.innerHTML=e),Xe(a_,`${zn.length} companions · ${n} ready`),clearTimeout(Mr),_i.classList.remove("armed"),_i.innerHTML=`${Ce("reset")} Reset farm`}function zr(i=!1){Bs(i),Na(),yo(),Tf(),Af(),Bl(!0),Cf(),Fe(),_o(),Ha()}function __(i){let t,e,n=!1;i?(t=i.icon||n0[N.tool],i.action?(e=i.action,n=!0):e=i.status):(t=n0[N.tool],e="Nothing nearby");const s=`${t}|${e}|${n}|${N.tool}`;s!==Dr&&(Dr=s,p0!==t&&(p0=t,J2.innerHTML=Ce(t)),Xe(j2,e),pa.classList.toggle("inactive",!n),pa.classList.toggle("pulse",n),pa.setAttribute("aria-label",n?e:"Interact"))}function Ws(i){if(!i){vr!==""&&(vr="",Is.classList.remove("visible"));return}const t=i.action?`<kbd>E</kbd> ${us(i.action)}`:"",e=`${i.name}|${i.status}|${t}`;e!==vr&&(vr=e,Xe(q2,i.name),Xe($2,i.status),Y2.innerHTML=t,Is.classList.toggle("no-action",!i.action)),Is.classList.add("visible")}const Es=new k;function y_(i){if(!i||!i.pos)return;if(Es.set(i.pos[0],i.pos[1],i.pos[2]).project(en),Es.z>1||Es.z<-1||Math.abs(Es.x)>1.08||Math.abs(Es.y)>1.12){Is.classList.remove("visible");return}Is.classList.add("visible");const t=window.innerWidth,e=window.innerHeight,n=t<=760,s=(Es.x*.5+.5)*t,r=(-Es.y*.5+.5)*e,o=n?Te(s,t*.48,t*.52):Te(s,118,t-118),a=n&&e>t,c=a?110:150,l=a?252:150,u=Te(r,Math.min(c,e*.3),Math.max(c,e-l));Is.style.left=`${Math.round(o)}px`,Is.style.top=`${Math.round(u)}px`}function Pf(){const i=!kt.inside&&N.tool==="fishing"?"pond":null;return kt.findFocus(K,i)}function ii(){const i=Pf();kt.setHoveredPlot(i&&i.type==="plot"?i.plot.id:-1);const t=Lf(i);Ws(t),y_(t),__(t)}function Fr(){kt.setHoveredPlot(-1),Ws(null)}function M_(){return{v:1,state:{day:N.day,time:N.time,coins:N.coins,xp:N.xp,level:N.level,seeds:{...N.seeds},inventory:{...N.inventory},fish:{...N.fish},water:N.water,upgrades:{...N.upgrades},animalCare:Object.fromEntries(zn.map(i=>{const t=ps(i.id);return[i.id,{ready:!!t.ready,t:Math.round((t.t||0)*10)/10}]})),tool:N.tool,daily:{...N.daily},quests:N.quests.map(i=>({...i})),stats:{...N.stats},settings:{...N.settings},player:{x:K.x,z:K.z},inside:!!N.inside,radio:N.radio!==!1,enteredCottage:!!N.enteredCottage,plots:kt.plots.map(i=>({state:i.state,crop:i.crop,progress:i.progress,moisture:i.moisture}))}}}function Xs(){try{localStorage.setItem(lu,JSON.stringify(M_())),Ns=!0,_u=!1,ma=0}catch{}}function Oe(){_u=!0}const ki={x:0,y:0,run:!1};let Ls=0;const Ut={phase:"idle",t:0,dur:0,biteDur:2.2,target:new k,from:new k,reelFrom:new k,fish:null,rippleT:0};let zs=0;const wu=new k,w_=new k,b_=new k;function S_(){const i=N.upgrades.lure?2:1,t=Vi.map(s=>({f:s,w:s.weight*(s.rarity==="Rare"||s.rarity==="Legendary"?i:1)})),e=t.reduce((s,r)=>s+r.w,0);let n=Math.random()*e;for(const s of t)if(n-=s.w,n<=0)return s.f;return Vi[0]}function Xi(i=!1,t=!0){Ut.phase!=="idle"&&(Ut.phase="idle",Ut.t=0,Ut.fish=null,Ee.setBobber(0,0,0,!1),Ee.hideLine(),i&&(te.fishMiss(),t||fe("It got away…",{sub:"Wait for the bobber to dip sharply, then reel in quickly.",icon:"fish"})),t||Fe())}function E_(){if(Ut.phase!=="idle"||N.tool!=="fishing"||kt.inside)return;const i=ee.POND,t=i.x-K.x,e=i.z-K.z,n=Math.hypot(t,e)||1,s=(K.x-i.x)/n,r=(K.z-i.z)/n,o=Te(n-(2.15+Math.random()*1.25),1,i.r*.72),a=(Math.random()-.5)*.95;let c=i.x+s*o-r*a,l=i.z+r*o+s*a;const u=Math.hypot(c-i.x,l-i.z);u>i.r*.8&&(c=i.x+(c-i.x)/u*i.r*.8,l=i.z+(l-i.z)/u*i.r*.8),Ut.target.set(c,.105,l),Ut.fish=null,Ut.phase="casting",Ut.t=0,Ut.dur=.62,Ut.rippleT=0,zs=1,K.faceYaw=Math.atan2(t,e),K.faceTimer=.9;const h=Ee.getRodTip(Ze==="body",wu);Ut.from.copy(h),Ee.setBobber(Ut.from.x,Ut.from.y,Ut.from.z,!0),te.fishingCast(),Fe()}function T_(){Ut.phase==="bite"&&(Ut.fish=S_(),Ut.phase="reeling",Ut.t=0,Ut.dur=.82,Ut.reelFrom.copy(Ut.target),zs=1,te.splash(.75),Fe())}function A_(){const i=Ut.fish;if(Ee.setBobber(0,0,0,!1),Ee.hideLine(),i){N.fish[i.id]=(N.fish[i.id]||0)+1,N.stats.fishCaught=(N.stats.fishCaught||0)+1,Ee.playCatch(i,wu.copy(Ut.target).setY(.28)),te.fishCatch(i.rarity);const t=i.rarity==="Rare"||i.rarity==="Legendary";kt.burst(t?"magic":"water",Ut.target.x,.3,Ut.target.z,{n:t?16:12,spread:.9}),ss(i.xp),yo(),rn.classList.contains("hidden")||($n="",Wi()),fe(`${i.name} caught!`,{sub:`${i.rarity} · ${i.size} · +${i.xp} XP · sells for ${i.sell} coins`,icon:"fish",tone:t?"gold":""}),Oe()}Ut.phase="idle",Ut.t=0,Ut.fish=null,zs=1,Fe(),ii()}function C_(i,t){if(zs=Aa(zs,0,6,i),Ut.phase==="idle"){Ee.hideLine(),Ee.bobber.visible&&Ee.setBobber(0,0,0,!1);return}if(kt.inside||N.tool!=="fishing"||Math.hypot(K.x-ee.POND.x,K.z-ee.POND.z)>ee.POND.r+2.35){Xi(!1,!0);return}const e=Ut.phase;Ut.t+=i;const n=Ee.getRodTip(Ze==="body",wu),s=w_;if(e==="casting"){const r=Te(Ut.t/Ut.dur,0,1);s.lerpVectors(Ut.from,Ut.target,r),s.y=A2(Ut.from.y,.105,r)+Math.sin(r*Math.PI)*1.05,Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.02,t),r>=1&&(Ut.phase="waiting",Ut.t=0,Ut.dur=1.8+Math.random()*2.6,Ut.rippleT=0,te.splash(.55),Ee.spawnRipple(Ut.target.x,Ut.target.z,.95,1.45),Ee.setBobber(Ut.target.x,.105,Ut.target.z,!0),Fe());return}if(e==="waiting"){Ut.rippleT-=i;const r=Math.max(0,(Ut.t-(Ut.dur-.7))/.7),o=r>0?Math.sin(t*22)*.014*r:0;s.set(Ut.target.x+Math.sin(t*1.7)*.015,.105+Math.sin(t*2.5)*.014+o,Ut.target.z+Math.cos(t*1.3)*.015),Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.4,t),Ut.rippleT<=0&&(Ut.rippleT=.9+Math.random()*.7,Ee.spawnRipple(Ut.target.x,Ut.target.z,.42,1)),Ut.t>=Ut.dur&&(Ut.phase="bite",Ut.t=0,Ut.dur=Ut.biteDur,zs=1,te.fishBite(),Ee.spawnRipple(Ut.target.x,Ut.target.z,1.25,1),fe("A fish is biting!",{sub:Ge("Press E now to reel it in!","Tap the action button to reel it in!"),icon:"fish",tone:"gold"}),Fe());return}if(e==="bite"){s.set(Ut.target.x+Math.sin(t*24)*.045,.09-Math.abs(Math.sin(t*16))*.075,Ut.target.z+Math.cos(t*21)*.045),Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.12,t),Ut.rippleT-=i,Ut.rippleT<=0&&(Ut.rippleT=.22,Ee.spawnRipple(Ut.target.x,Ut.target.z,.9+Math.random()*.35,.9)),Ut.t>=Ut.dur&&(Xi(!0,!1),ii());return}if(e==="reeling"){const r=Te(Ut.t/Ut.dur,0,1),o=Ut.target.x-K.x,a=Ut.target.z-K.z,c=Math.hypot(o,a)||1,l=K.x+o/c*.85,u=K.z+a/c*.85,h=K.y+.75;s.lerpVectors(Ut.reelFrom,b_.set(l,h,u),r),s.y+=Math.sin(r*Math.PI)*.35,Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.05*(1-r),t),r>=1&&A_()}}function Lf(i){if(!i)return null;const t=N.tool;if(i.type==="interior"){const n=i.spot,s=n.pos||[n.x,1.3,n.z];switch(n.id){case"bed":return{name:n.name,status:N.time>=20||N.time<5?"Soft and warm · lamps glowing":"Fresh sheets & a patchwork quilt",action:"Sleep until morning",icon:"moon",pos:s,usable:!0};case"fire":return{name:n.name,status:"A cozy crackling fire",action:"Warm up by the hearth",icon:"flame",pos:s,usable:!0};case"radio":return{name:n.name,status:N.radio?"Playing a gentle tune":"Switched off",action:N.radio?"Switch off the radio":"Switch on the radio",icon:"radio",pos:s,usable:!0};case"door":return{name:n.name,status:"Back to the farmyard",action:"Step outside",icon:"home",pos:s,usable:!0};case"kettle":return{name:n.name,status:"Steaming gently on the stove",action:"Pour a warm cup",icon:"cup",pos:s,usable:!0};case"shelf":return{name:n.name,status:"Journals, almanacs & pond notes",action:"Open farm journal",icon:"book",pos:s,usable:!0};default:return{name:n.name,status:"A cozy corner of home",action:"Take a look",icon:"home",pos:s,usable:!0}}}if(i.type==="animal"){const n=i.animal,s=n.def,r=Hi[s.product],o=ps(s.id),a=s.type==="sheep"?1.52:s.type==="duck"?1.02:1.24,c=[n.x,n.y+a,n.z],l=`${s.name} the ${s.kind}`;return o.ready?{name:l,status:`Ready to share ${r.name.toLowerCase()}`,action:`Collect ${r.name.toLowerCase()}`,icon:r.icon,pos:c,usable:!0}:{name:l,status:`Resting · ${Math.max(1,Math.ceil(o.t))}s until ${r.name.toLowerCase()}`,action:"Give a cuddle",icon:"paw",pos:c,usable:!0}}if(i.type==="plot"){const n=i.plot,s=[n.x,1.15,n.z];if(n.state==="wild")return t==="hoe"?{name:"Wild meadow bed",status:"Overgrown",action:"Till soil",icon:"hoe",pos:s,usable:!0}:{name:"Wild meadow bed",status:"Needs tilling",action:"",icon:"hoe",pos:s,blocked:"needHoe"};if(!n.crop){if(t==="hoe")return{name:"Soft tilled soil",status:"Ready to sow",action:"",icon:"hoe",pos:s,blocked:"readyToSow"};if(t==="water")return{name:"Soft tilled soil",status:"Nothing planted yet",action:"",icon:"water",pos:s,blocked:"nothingPlanted"};const l=Tn[t],u=N.seeds[t]||0;return u>0?{name:"Soft tilled soil",status:`${l.name} · ${u} seeds left`,action:`Sow ${l.name}`,icon:t,pos:s,usable:!0}:{name:"Soft tilled soil",status:`Out of ${l.name} seeds`,action:"",icon:t,pos:s,blocked:"noSeeds",seed:t}}const r=Tn[n.crop];if(n.progress>=1)return{name:`${r.name} · ripe`,status:"Ready to harvest",action:"Harvest",icon:n.crop,pos:[n.x,1.5,n.z],usable:!0};const o=Math.floor(n.progress*100),a=n.moisture>.45?"Watered":n.moisture>.08?"Damp":"Thirsty",c=[n.x,1.25,n.z];return t==="water"?N.water<=0?{name:r.name,status:`${a} · can empty`,action:"",icon:"water",pos:c,blocked:"canEmpty"}:n.moisture>.82?{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:"water",pos:c,blocked:"alreadyWet"}:{name:r.name,status:`${a} · ${o}% grown`,action:"Water",icon:"water",pos:c,usable:!0}:{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:n.crop,pos:c,blocked:a==="Thirsty"?"thirsty":"growing",pct:o}}const e=i.station;if(e.id==="home")return{name:e.name,status:N.time>=18.5||N.time<5?"Lights are on · door is open":"Blue door · warm & cozy inside",action:"Step inside",icon:"home",pos:[e.x,1.9,e.z],usable:!0};if(e.id==="stand"){const n=mu(),s=n>0?`Your crate: ${n} coins`:"Open for trade";return{name:e.name,status:s,action:"Browse the farm stand",icon:"bag",pos:[e.x,2.1,e.z],usable:!0}}if(e.id==="pond"&&t==="fishing"){const n=[e.x,1.15,e.z];if(Ut.phase==="idle"){const s=df();return{name:"Willow Pond",status:`Quiet water · five fish species${s?` · ${s} in crate`:""}`,action:"Cast fishing line",icon:"rod",pos:n,usable:!0}}if(Ut.phase==="casting")return{name:"Willow Pond",status:"Casting the line…",action:"",icon:"rod",pos:n};if(Ut.phase==="waiting")return{name:"Willow Pond",status:"Watching the bobber…",action:"Reel in line",icon:"rod",pos:n,usable:!0};if(Ut.phase==="bite")return{name:"Willow Pond",status:"A fish is biting!",action:"Reel it in!",icon:"fish",pos:n,usable:!0};if(Ut.phase==="reeling")return{name:"Willow Pond",status:"Reeling it in…",action:"",icon:"fish",pos:n}}if(e.id==="well"||e.id==="pond"){const n=N.water>=hs(),s=e.id==="well"?"Old Stone Well":"Willow Pond",r=[e.x,e.id==="well"?1.95:1.1,e.z],o=e.id==="pond"&&t!=="fishing"?" · hold rod (6) to fish":"";return n?{name:s,status:`Can is full · ${N.water}/${hs()}${o}`,action:"",icon:"water",pos:r,blocked:"canFull"}:{name:s,status:`Refill can · ${N.water}/${hs()}${o}`,action:e.id==="well"?"Refill watering can":"Fill at the pond",icon:"water",pos:r,usable:!0}}return null}function R_(i){if(i)switch(te.nope(),i.blocked){case"needHoe":fe("Use the hoe to till",{sub:Ge("Press 1 to hold the hoe, then press E on a wild bed.","Tap the hoe in the hotbar, then tap the action button on a wild bed."),icon:"hoe"});break;case"readyToSow":fe("Pick a seed first",{sub:Ge("Press 3, 4 or 5 to hold seeds, then press E on this bed.","Pick a seed in the hotbar, then tap the action button on this bed."),icon:"seed"});break;case"nothingPlanted":fe("Nothing planted yet",{sub:Ge("Pick a seed (3–5) and press E on this soft soil.","Pick a seed in the hotbar and tap the action button on this soft soil."),icon:"seed"});break;case"noSeeds":{const t=Tn[i.seed];fe(`No ${t.name} seeds left`,{sub:"Buy a seed pack at the farm stand.",icon:i.seed});break}case"canEmpty":fe("Watering can is empty",{sub:"Refill it at the old well or the pond.",icon:"water"});break;case"alreadyWet":fe("Already nicely watered",{sub:"It will keep growing — come back when it is ripe.",icon:"water"});break;case"thirsty":fe("This crop is thirsty",{sub:Ge("Press 2 for the watering can, then press E to water it.","Pick the watering can, then tap the action button to water it."),icon:"water"});break;case"growing":fe("Still growing…",{sub:`It is ${i.pct||0}% grown. Keep it watered and be patient.`,icon:"leaf"});break;case"canFull":fe("Your watering can is full",{sub:"Plenty of water for the garden.",icon:"water"});break}}function P_(i,t){if(!i||!t||!i.usable)return;Si=lf;const e=(n,s)=>{K.faceYaw=Math.atan2(n-K.x,s-K.z),K.faceTimer=.6};if(t.type==="interior"){const n=t.spot.id;if(n==="bed"){Xi(!1,!0),Nf();return}if(n==="fire"){te.hearth(),kt.burst("magic",-3.4,.95,ee.INTERIOR.z+.4,{n:6,spread:.5});const s=["The hearth crackles and fills the room with golden warmth.","A log shifts in the grate — the cottage feels like a hug.","Toasty toes, warm hands, and nowhere else to be."];fe("Warmed by the hearth",{sub:s[Math.floor(Math.random()*s.length)],icon:"flame",tone:"gold"});return}if(n==="radio"){N.radio=!N.radio,kt.setRadio(N.radio),te.radio(N.radio),Oe(),fe(N.radio?"Radio switched on":"Radio switched off",{sub:N.radio?"A soft little tune floats around the cottage.":"Quiet again — just the fire and the kettle.",icon:"radio"}),ii();return}if(n==="door"){x_();return}if(n==="kettle"){te.tea();const s=["Chamomile and honey — the perfect cup for a farm morning.","A warm cup curls steam into the air. Take a slow sip.","Kettle tea tastes better when the fire is crackling."];fe("A warm cup of tea",{sub:s[Math.floor(Math.random()*s.length)],icon:"cup"});return}if(n==="shelf"){go(),yu("journal");return}return}if(t.type==="animal"){const n=t.animal,s=n.def,r=Hi[s.product],o=ps(s.id);if(o.ready)o.ready=!1,o.t=D2(s.product),N.inventory[s.product]=(N.inventory[s.product]||0)+1,N.stats.goodies=(N.stats.goodies||0)+1,kt.setAnimalReady(s.id,!1),kt.hopAnimal(s.id),kt.burst("magic",n.x,n.y+.85,n.z,{n:11,spread:.55}),te.goodie(s.product),e(n.x,n.z),ss(P2[s.product]||2),Fe(),Oe(),rn.classList.contains("hidden")||($n="",Wi()),fe(`+1 ${r.name}`,{sub:`From ${s.name} the ${s.kind.toLowerCase()} · tucked into your crate`,icon:r.icon,tone:"gold"});else{kt.hopAnimal(s.id),kt.burst("magic",n.x,n.y+.7,n.z,{n:5,spread:.35}),te.pet(s.type),e(n.x,n.z);const a={chicken:[`${s.name} fluffs up with a happy little cluck.`,"A soft warm featherball."],sheep:[`${s.name} leans right into the cuddle.`,"Woolly, warm and content."],duck:[`${s.name} gives a cheerful little quack.`,"A splash of joy from the pond."]}[s.type]||[`${s.name} enjoys the company.`,"A gentle moment on the farm."];fe(`${s.name} says hello`,{sub:a[0],icon:"paw"})}return}if(t.type==="plot"){const n=t.plot;if(n.state==="wild"&&N.tool==="hoe"){n.state="tilled",n.crop=null,n.progress=0,n.moisture=0,n.popT=0,kt.refreshPlot(n,!0),te.hoe(),kt.burst("soil",n.x,.22,n.z,{n:13,spread:1.5}),N.stats.tilled+=1,e(n.x,n.z),aa("till",1),ss(2),Fe(),Oe(),fe("Bed tilled",{sub:Ge("Pick a seed (3–5) and press E to sow it.","Pick a seed in the hotbar, then tap the action button to sow it."),icon:"hoe"});return}if(n.state==="tilled"&&!n.crop&&Tn[N.tool]&&(N.seeds[N.tool]||0)>0){const s=N.tool,r=Tn[s];N.seeds[s]-=1,n.crop=s,n.progress=0,n.moisture=.12,kt.refreshPlot(n,!0),te.plant(),kt.burst("leaf",n.x,.32,n.z,{n:8,spread:1.1}),N.stats.planted+=1,e(n.x,n.z),yo(),aa("sow",1),ss(3),Fe(),Oe(),fe(`${r.name} sown`,{sub:Ge("Select the watering can (2) and press E to water it.","Pick the watering can and tap the action button to water it."),icon:s});return}if(n.crop&&n.progress>=1){const s=n.crop,r=Tn[s],o=1+(N.upgrades.basket?1:0);N.inventory[s]=(N.inventory[s]||0)+o,N.stats.harvested+=o,n.crop=null,n.progress=0,n.moisture=0,n.state="tilled",kt.refreshPlot(n,!0),te.harvest(s),kt.burst("harvest",n.x,1,n.z,{n:18,spread:1.4}),e(n.x,n.z),aa("harvest",o),ss(r.xp),Fe(),Oe(),rn.classList.contains("hidden")||($n="",Wi()),fe(`+${o} ${r.name}`,{sub:`+${r.xp} XP · tucked into your crate`,icon:s,tone:"gold"});return}if(n.crop&&n.progress<1&&N.tool==="water"&&N.water>0&&n.moisture<=.82){N.water-=1,n.moisture=1,te.water(),kt.burst("water",n.x,.9,n.z,{n:16,spread:1.3}),N.stats.watered+=1,e(n.x,n.z),aa("water",1),ss(1),Na(),Fe(),Oe();return}}else if(t.type==="station"){const n=t.station;if(n.id==="home"){g_();return}if(n.id==="stand"){N_();return}if(n.id==="pond"&&N.tool==="fishing"){if(Ut.phase==="idle"){E_();return}if(Ut.phase==="bite"){T_();return}if(Ut.phase==="waiting"){Xi(!1,!0),te.splash(.32),fe("Line reeled in",{sub:"Cast again whenever the water calls.",icon:"rod"}),Fe();return}return}if(n.id==="well"||n.id==="pond"){N.water=hs(),te.refill();const s=n.id==="pond"?K.x+Math.sin(K.heading)*.5:n.x,r=n.id==="pond"?K.z+Math.cos(K.heading)*.5:n.z;kt.burst("water",s,1,r,{n:14,spread:1.1}),Na(),Fe(),Oe(),fe("Watering can refilled",{sub:`${N.water}/${hs()} splashes ready${n.id==="pond"?" from Willow Pond":""}`,icon:"water"});return}}}function bu(){if(ye!=="playing"||Vs()||as>.001)return;const i=Pf(),t=Lf(i);t&&t.usable?P_(t,i):t&&t.blocked&&(as=.55,R_(t)),ii()}function aa(i,t){if(!t)return;N.daily[i]=(N.daily[i]||0)+t;let e=!1;for(const n of N.quests)n.claimed||(N.daily[n.type]||0)>=n.target&&(n.claimed=!0,e=!0,N.coins+=n.reward,N.stats.earned+=n.reward,te.questDone(),fe("Little list complete!",{sub:`${n.label} · +${n.reward} coins`,icon:"check",tone:"gold"}),ss(5));Cf(),e&&(Bs(!0),Fe(),Oe())}function ss(i){N.xp+=i;let t=!1;for(;N.xp>=Pa(N.level)&&(N.xp-=Pa(N.level),N.level+=1,t=!0,!(N.level>999)););t&&(te.levelUp(),fe(`Farm level ${N.level}!`,{sub:"Your little homestead is flourishing.",icon:"sparkle",tone:"gold"}),kt.burst("magic",K.x,1.2,K.z,{n:18,spread:1.2})),Af(),Oe()}function Su(i){!Ds.includes(i)||N.tool===i||(N.tool==="fishing"&&i!=="fishing"&&Xi(!1,!0),N.tool=i,Tf(),te.uiClick(),Fe(),Dr="",Oe(),ye==="playing"&&!Vs()&&ii())}function Gl(i){const t=Ds.indexOf(N.tool);Su(Ds[(t+i+Ds.length)%Ds.length])}function L_(i){const t=Tn[i];if(t){if(N.coins<t.seedCost){te.nope(),fe("Not enough coins yet",{sub:`${t.name} seeds cost ${t.seedCost} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=t.seedCost,N.seeds[i]=(N.seeds[i]||0)+t.seedPack,te.purchase(),$n="",Bs(!0),yo(),Wi(),Fe(),Oe(),fe(`+${t.seedPack} ${t.name} seeds`,{sub:`-${t.seedCost} coins · ready to sow`,icon:i})}}function D_(i){const t=uf.find(s=>s.id===i);if(!t)return;const e=N.upgrades[i]||0;if(e>=t.maxLevel)return;const n=t.cost(e);if(N.coins<n){te.nope(),fe("Not enough coins yet",{sub:`${t.name} costs ${n} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=n,N.upgrades[i]=e+1,te.purchase(),i==="can"&&(N.water=hs()),$n="",Bs(!0),Na(),Wi(),Fe(),Oe(),fe(`${t.name} acquired`,{sub:t.desc,icon:t.icon,tone:"gold"})}function I_(i){const t=hf.find(n=>n.id===i);if(!t)return;if(t.upgrade){const n=N.upgrades[t.id]||0;if(n>=t.maxLevel)return;if(N.coins<t.cost){te.nope(),fe("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=t.cost,N.upgrades[t.id]=n+1,te.purchase(),$n="",Bs(!0),Wi(),Oe(),fe(`${t.name} ready`,{sub:t.desc,icon:t.icon,tone:"gold"});return}const e=zn.filter(n=>!(N.animals[n.id]&&N.animals[n.id].ready));if(!e.length){te.nope(),fe("Everyone is already ready",{sub:"Save your coins — your friends still have goodies to share.",icon:"paw"});return}if(N.coins<t.cost){te.nope(),fe("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=t.cost,te.purchase();for(const n of zn){const s=ps(n.id);if(s.ready)continue;s.ready=!0,s.t=0,kt.setAnimalReady(n.id,!0);const r=kt.animals.find(o=>o.def.id===n.id);r&&(kt.hopAnimal(n.id),kt.burst("magic",r.x,r.y+.9,r.z,{n:8,spread:.5}))}$n="",Bs(!0),Wi(),Fe(),Oe(),fe("Treats shared!",{sub:`${e.length} friend${e.length===1?"":"s"} now have goodies ready.`,icon:t.icon,tone:"gold"})}function U_(){const i=mu();if(i<=0){te.nope();return}let t=0;for(const e of Ca)t+=N.inventory[e]||0,N.inventory[e]=0;for(const e of hu)t+=N.inventory[e]||0,N.inventory[e]=0;for(const e of Vi)t+=N.fish&&N.fish[e.id]||0,N.fish&&(N.fish[e.id]=0);N.coins+=i,N.stats.earned+=i,N.stats.sold+=t,te.coins(Math.min(8,Math.max(2,Math.round(t/2)))),$n="",Bs(!0),yo(),Wi(),ss(4),Fe(),Oe(),fe("Market day!",{sub:`+${i} coins from ${t} item${t===1?"":"s"}`,icon:"coin",tone:"gold"})}function qi(i,t=!1){!i||i.classList.contains("hidden")||(i.classList.add("hidden"),i===gn&&(clearTimeout(Mr),_i.classList.remove("armed"),_i.innerHTML=`${Ce("reset")} Reset farm`),t&&te.uiClick(),Oe())}function Df(){rn.classList.contains("hidden")?gn.classList.contains("hidden")||qi(gn,!0):qi(rn,!0)}function go(){ye!=="playing"||Ve||An||(rn.classList.contains("hidden")||qi(rn,!1),Rf(),yu("settings"),gn.classList.remove("hidden"),te.uiOpen(),Fr(),Ws(null),cn.clear(),qs())}function N_(){ye!=="playing"||Ve||An||($n="",Wi(),Sf(bf),rn.classList.remove("hidden"),te.uiOpen(),Fr(),Ws(null),cn.clear(),qs())}function If(i){ni=pf(i),mn.setPixelRatio(Math.min(window.devicePixelRatio||1,ni.pixelRatio)),mn.setSize(window.innerWidth,window.innerHeight,!1);const t=kt.sun;t.castShadow=!!ni.shadows;const e=ni.shadowSize||2048;t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),mn.shadowMap.needsUpdate=!0}function Uf(){const i=window.innerWidth,t=window.innerHeight;en.aspect=i/t,en.updateProjectionMatrix(),mn.setPixelRatio(Math.min(window.devicePixelRatio||1,ni.pixelRatio)),mn.setSize(i,t,!1)}let ds=-999;function $i(i=!1){const t=ye==="title"?8.2:N.time;!i&&Math.abs(t-ds)<.004||(ds=t,kt.applyTime(t))}function z_(){clearTimeout(Mr),Mu();for(const t of za)clearTimeout(t);za.length=0;const i={...N.settings};try{localStorage.removeItem(lu)}catch{}N=gu(),N.settings=i,Ze=N.settings.view==="third"?"third":"body",vo=!1,wf(),ff(),kt.setInterior(!1),kt.setRadio(!0),Xi(!1,!0),Ee.reset(),K.x=ee.START.x,K.z=ee.START.z,K.vx=0,K.vz=0,K.speed=0,K.faceTimer=0,K.heading=Math.PI,kt.resolve(K,.42),K.y=kt.heightAt(K.x,K.z),Zt.yaw=0,Zt.pitch=Ze==="body"?.06:.32,Zt.dist=8.4,Zt.tx=K.x,Zt.tz=K.z,Zt.ty=K.y+(Ze==="body"?Va:1.35),Ye.root.position.set(K.x,K.y,K.z),Ye.root.rotation.y=K.heading,Si=0,as=0,Ls=0,jn=0,is=0,Ve=!1,gi.classList.remove("show"),gi.setAttribute("aria-hidden","true"),xi={key:"",pct:-1,weather:""},Ia="",Ua="",$n="",vr="",Dr="",Ga(),zr(),ye==="playing"&&(Mo(),ii()),ds=-999,$i(!0),Xs(),Ns=!0,Ha(),fe("A fresh farm awaits",{sub:"Day 1 · clear skies and a pocketful of seeds.",icon:"leaf",tone:"gold"})}const za=[];function Nf(){if(Ve||An||ye!=="playing")return;Ve=!0,Xi(!1,!0),K.vx=0,K.vz=0,K.speed=0,Fr(),Ws(null);const i=N.time%24;Xe(u_,i>=19||i<5?"Sweet dreams…":"A cozy nap until morning…"),gi.classList.add("show"),gi.setAttribute("aria-hidden","false"),te.uiOpen(),za.push(setTimeout(()=>{if(ye!=="playing"){Ve=!1,gi.classList.remove("show"),gi.setAttribute("aria-hidden","true");return}F_()},1150)),za.push(setTimeout(()=>{gi.classList.remove("show"),gi.setAttribute("aria-hidden","true"),Ve=!1,ye==="playing"&&(fe(`Day ${N.day} · ${pu()}`,{sub:"A fresh morning. The farm is waking up.",icon:"sun",tone:"gold"}),ii())},2350))}function F_(){N.day+=1,N.time=6.5,N.water=hs();for(const i of kt.plots)if(i.crop&&i.progress<1){i.moisture=Math.min(1,Math.max(i.moisture,.35)+.45);const t=i.progress;i.progress=Math.min(1,i.progress+.12),t<1&&i.progress>=1&&Ff(i,!0)}for(const i of zn){const t=ps(i.id);t.ready=!0,t.t=0,kt.setAnimalReady(i.id,!0)}N.daily={till:0,sow:0,water:0,harvest:0},N.quests=Ra(N.day),xi={key:"",pct:-1,weather:""},$i(!0),zr(),Xs(),te.uiOpen()}const Zt={yaw:0,pitch:.3,dist:8.4,tx:K.x,ty:1.35,tz:K.z},g0={t:0},Va=1.57;function zf(i,t=!1){const e=t?1:1-Math.exp(-14*i);if(Zt.tx+=(K.x-Zt.tx)*e,Zt.tz+=(K.z-Zt.tz)*e,Ze==="body"){const l=Math.sin(is*2)*.018*Math.min(1,jn),u=K.y+Va+l;Zt.ty+=(u-Zt.ty)*(t?1:1-Math.exp(-20*i));const h=Math.cos(Zt.pitch),f=Math.sin(Zt.pitch);en.position.set(Zt.tx,Zt.ty,Zt.tz),en.lookAt(Zt.tx-Math.sin(Zt.yaw)*h,Zt.ty-f,Zt.tz-Math.cos(Zt.yaw)*h),en.updateMatrixWorld(!0);return}Zt.ty+=(K.y+1.35-Zt.ty)*e;const n=Math.cos(Zt.pitch),s=Math.sin(Zt.pitch),r=kt.inside?Math.min(Zt.dist,4.2):Zt.dist;let o=Zt.tx+Math.sin(Zt.yaw)*n*r,a=Zt.tz+Math.cos(Zt.yaw)*n*r,c=Zt.ty+s*r;if(kt.inside){const l=ee.INTERIOR;o=Te(o,l.minX+.26,l.maxX-.26),a=Te(a,l.minZ+.26,l.maxZ-.26),c=Te(c,l.floorY+.42,l.floorY+2.82)}else{const l=kt.heightAt(o,a)+.5;c<l&&(c=l)}en.position.set(o,c,a),en.lookAt(Zt.tx,Zt.ty,Zt.tz),en.updateMatrixWorld(!0)}function Mo(){Zt.tx=K.x,Zt.tz=K.z,Zt.ty=K.y+(Ze==="body"?Va:1.35),zf(0,!0)}function Eu(i){g0.t+=i;const t=g0.t,e=-3.1+Math.sin(t*.07)*.45,n=-2.2+Math.cos(t*.06)*.35;en.position.set(1.7+Math.sin(t*.11)*.9,6.7+Math.sin(t*.19)*.2,21.6+Math.cos(t*.09)*.7),en.lookAt(e,1.55,n)}function k_(i){if(N.time+=i*C2,N.time>=24){N.time=24,Bl(),Nf();return}Bl()}function Ff(i,t=!1){t||(kt.burst("magic",i.x,1.25,i.z,{n:10,spread:1}),fe(`${Tn[i.crop].name} is ready!`,{sub:Ge("Head over and press E to harvest it.","Head over and tap the action button to harvest it."),icon:i.crop,tone:"gold"}),Fe())}function O_(i){for(const t of kt.plots)if(t.moisture>0&&(t.moisture=Math.max(0,t.moisture-i/78)),t.crop&&t.progress<1&&t.moisture>.05){const e=t.progress;t.progress=Math.min(1,t.progress+i/Tn[t.crop].growTime),e<1&&t.progress>=1&&Ff(t)}}function B_(i){const t=N.upgrades.cozy?1.3:1;for(const e of zn){const n=ps(e.id);if(n.ready||(n.t-=i*t,n.t>0))continue;n.t=0,n.ready=!0,kt.setAnimalReady(e.id,!0);const s=kt.animals.find(r=>r.def.id===e.id);s&&(kt.hopAnimal(e.id),kt.burst("magic",s.x,s.y+.9,s.z,{n:8,spread:.5}),Math.hypot(K.x-s.x,K.z-s.z)<12&&fe(`${e.name} has something for you`,{sub:`Fresh ${Hi[e.product].name.toLowerCase()} is ready to collect.`,icon:Hi[e.product].icon,tone:"gold"})),Fe()}}function G_(){let i=0,t=0;(cn.has("KeyD")||cn.has("ArrowRight"))&&(i+=1),(cn.has("KeyA")||cn.has("ArrowLeft"))&&(i-=1),(cn.has("KeyW")||cn.has("ArrowUp"))&&(t+=1),(cn.has("KeyS")||cn.has("ArrowDown"))&&(t-=1),Ne.active&&(i+=Ne.x,t-=Ne.y),i+=ki.x,t-=ki.y;const e=Math.hypot(i,t);return e>1&&(i/=e,t/=e),{ix:i,iz:t,mag:Math.min(1,e)}}function H_(i,t,e){const n=Ye,s=K.speed||0,r=s>.25,o=r?Te(s/4,0,1.12)*(.78+e*.32):0;jn=Aa(jn,o,11,i),r&&(is+=i*(7.8+e*3.3));const a=Math.sin(is)*jn;n.legs[0].rotation.x=a*.72,n.legs[1].rotation.x=-a*.72;const c=Si>0?Math.sin((1-Si/lf)*Math.PI):0;n.armL.rotation.x=.05-a*.58+c*.5,n.armL.rotation.z=.09;const l=N.tool==="water"?.85:2.1;n.armR.rotation.x=-.24+a*.5-c*l,n.armR.rotation.z=-.07-(N.tool==="water"?c*.22:0),n.visual.position.y=Math.abs(Math.sin(is))*.055*jn+Math.sin(t*1.5)*.008*(1-Math.min(1,jn*2)),n.visual.rotation.x=.085*e*Math.min(1,jn)+c*.07,n.visual.rotation.z=Math.sin(is)*.028*jn;const u=1-Math.min(1,jn*2.2);n.head.rotation.y=Math.sin(t*.55)*.13*u+Math.sin(t*.27)*.05,n.head.rotation.x=c*.14-.02,n.torso.rotation.y=a*.1,n.torso.rotation.z=Math.sin(is)*.02*jn}function V_(i){as=Math.max(0,as-i),as<.001&&(as=0),Si=Math.max(0,Si-i),K.faceTimer=Math.max(0,K.faceTimer-i);const{ix:t,iz:e,mag:n}=G_(),s=n>.55&&(cn.has("ShiftLeft")||cn.has("ShiftRight")||ki.run),r=(s?6.5:4)*U2(),o=Math.sin(Zt.yaw),a=Math.cos(Zt.yaw),c=-o*e+a*t,l=-a*e-o*t;K.vx=Aa(K.vx,c*r,n>.04?13:16,i),K.vz=Aa(K.vz,l*r,n>.04?13:16,i),Math.abs(K.vx)<.01&&Math.abs(K.vz)<.01&&(K.vx=0,K.vz=0);const u=K.x,h=K.z;K.x+=K.vx*i,K.z+=K.vz*i,kt.resolve(K,.42);const f=K.x-u,d=K.z-h,g=i>0?Math.hypot(f,d)/i:0;K.y=kt.heightAt(K.x,K.z),K.speed=g,n>.08&&g>.25?(K.faceTimer=0,K.heading+=t0(K.heading,Math.atan2(c,l))*(1-Math.exp(-13*i))):K.faceTimer>0&&(K.heading+=t0(K.heading,K.faceYaw)*(1-Math.exp(-11*i)));const v=s?1.8:1.32;if(g>.6){if(Ls+=g*i,Ls>=v){Ls-=v;const p=kt.surfaceAt(K.x,K.z);te.footstep(p,s),s&&p!=="wood"&&p!=="sand"&&kt.burst("dust",K.x,.08,K.z,{n:1,spread:.28})}}else Ls=Math.min(Ls,v*.45);Ye.root.position.set(K.x,K.y,K.z),Ye.root.rotation.y=K.heading;const m=Te((g-4)/2.5,0,1);H_(i,performance.now()/1e3,m)}function Tu(){if(ye!=="title")return;Mu(),ye="playing";try{te.setEnabled(!!N.settings.sound),te.setMusicEnabled(!!N.settings.music),te.start().catch(()=>{})}catch{}te.resume(),te.uiOpen(),xu.classList.add("hidden"),mf.classList.remove("hidden"),gn.classList.add("hidden"),rn.classList.add("hidden");const i=Of||window.innerWidth<=760||window.innerHeight<=560;xf.classList.toggle("collapsed",i),Fl.setAttribute("aria-expanded",String(!i)),gi.classList.remove("show"),gi.setAttribute("aria-hidden","true"),os&&os.classList.remove("show"),Ve=!1,Ze=N.settings.view==="third"?"third":"body",vo=!!N.enteredCottage,kt.setInterior(!!N.inside),kt.setRadio(N.radio!==!1),Ut.phase="idle",Ut.t=0,Ut.fish=null,Ee.reset();const t=ee.INTERIOR;N.inside?(K.x=Te(N.player.x,t.minX+.45,t.maxX-.45),K.z=Te(N.player.z,t.minZ+.45,t.maxZ-.45)):(K.x=N.player.x,K.z=N.player.z),kt.resolve(K,.42),K.vx=0,K.vz=0,K.speed=0,K.faceTimer=0,K.y=kt.heightAt(K.x,K.z),Zt.yaw=N.inside?t.entry.yaw:0,K.heading=Zt.yaw+Math.PI,Zt.pitch=Ze==="body"?.06:.32,Zt.dist=N.inside?Math.min(8.4,4.2):8.4,Zt.tx=K.x,Zt.tz=K.z,Zt.ty=K.y+(Ze==="body"?Va:1.35),Ye.root.position.set(K.x,K.y,K.z),Ye.root.rotation.y=K.heading,Si=0,as=0,Ls=0,jn=0,is=0,xi={key:"",pct:-1,weather:""},$n="",Ia="",Ua="",vr="",Dr="",Ga(),Nr(),Mo(),ds=-999,$i(!0),zr(),ii();const e=Ns;Xs(),fe(e?"Welcome back to ReFarm":"Welcome to ReFarm",{sub:e?N.inside?`Day ${N.day} · home at Rosewood Cottage`:`Day ${N.day} · ${N.coins} coins in your pocket`:"Start by tilling a wild bed with your hoe.",icon:"leaf",tone:"gold"})}function W_(){ye!=="playing"||An||(Xi(!1,!0),Ee.hideCatch(),N.player.x=K.x,N.player.z=K.z,qi(rn,!1),qi(gn,!1),Xs(),Mu(),ye="title",kt.setInterior(!1),kt.setRadio(N.radio!==!1),mf.classList.add("hidden"),xu.classList.remove("hidden"),Fr(),Ws(null),Nr(),cn.clear(),qs(),te.uiClick(),Ha(),xi={key:"",pct:-1,weather:""},ds=-999,$i(!0),Eu(0))}const cn=new Set;window.addEventListener("keydown",i=>{const t=i.target&&i.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;if(i.code==="Escape"){ye==="playing"&&!Ve&&!An&&(!rn.classList.contains("hidden")||!gn.classList.contains("hidden")?Df():go(),i.preventDefault());return}if(ye==="title"){(i.code==="Enter"||i.code==="Space")&&(i.preventDefault(),Tu());return}if(ye!=="playing"||Ve||An||!rn.classList.contains("hidden")||!gn.classList.contains("hidden"))return;(i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="Space"||i.code==="Tab")&&i.preventDefault();const e=/^(?:Digit|Numpad)([1-6])$/.exec(i.code);if(e){Su(Ds[Number(e[1])-1]),i.preventDefault();return}if(i.code==="KeyE"||i.code==="Enter"){i.repeat||bu(),i.preventDefault();return}if(i.code==="KeyQ"||i.code==="Tab"){i.repeat||Gl(i.shiftKey?-1:1),i.preventDefault();return}if(i.code==="KeyV"){i.repeat||vu(),i.preventDefault();return}if(i.code==="KeyP"||i.code==="KeyM"){i.repeat||go(),i.preventDefault();return}cn.add(i.code)});window.addEventListener("keyup",i=>{cn.delete(i.code)});const Ne={active:!1,id:null,x:0,y:0,cx:0,cy:0,max:32};function kf(i){let t=i.clientX-Ne.cx,e=i.clientY-Ne.cy;const n=Math.hypot(t,e);n>Ne.max&&(t*=Ne.max/n,e*=Ne.max/n),kl.style.transform=`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px)`,Ne.x=t/Ne.max,Ne.y=e/Ne.max}function qs(){Ne.active=!1,Ne.id=null,Ne.x=0,Ne.y=0,kl&&(kl.style.transform="translate(0px, 0px)"),La&&La.classList.remove("active")}Us.addEventListener("pointerdown",i=>{if(ye!=="playing"||Vs())return;i.preventDefault(),i.stopPropagation();try{Us.setPointerCapture(i.pointerId)}catch{}const t=Us.getBoundingClientRect();Ne.active=!0,Ne.id=i.pointerId,Ne.cx=t.left+t.width/2,Ne.cy=t.top+t.height/2,Ne.max=Math.max(20,t.width*.31),La.classList.add("active"),kf(i)});Us.addEventListener("pointermove",i=>{!Ne.active||i.pointerId!==Ne.id||(i.preventDefault(),kf(i))});function Au(i){Ne.active&&i.pointerId===Ne.id&&qs()}Us.addEventListener("pointerup",Au);Us.addEventListener("pointercancel",Au);Us.addEventListener("lostpointercapture",Au);const On=new Map;let ci=null,fs=null;function Cu(){const i=Array.from(On.values());return i.length<2?1:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1}function Ru(i){if(On.has(i.pointerId))if(On.delete(i.pointerId),On.size===1){const t=On.entries().next().value;ci={id:t[0],x:t[1].x,y:t[1].y},fs=null}else On.size===0?(ci=null,fs=null,Xn.classList.remove("dragging")):fs=Cu()}Xn.addEventListener("pointerdown",i=>{if(!(ye!=="playing"||Vs())&&!(i.pointerType==="mouse"&&i.button!==0)){try{Xn.setPointerCapture(i.pointerId)}catch{}On.set(i.pointerId,{x:i.clientX,y:i.clientY}),On.size===1?(ci={id:i.pointerId,x:i.clientX,y:i.clientY},Xn.classList.add("dragging")):On.size===2&&(ci=null,fs=Cu())}});Xn.addEventListener("pointermove",i=>{const t=On.get(i.pointerId);if(t){if(t.x=i.clientX,t.y=i.clientY,On.size===1&&ci&&ci.id===i.pointerId){const e=i.clientX-ci.x,n=i.clientY-ci.y;ci.x=i.clientX,ci.y=i.clientY,Zt.yaw-=e*.0048,Ze==="body"?Zt.pitch=Te(Zt.pitch+n*.0038,-1,1.12):Zt.pitch=Te(Zt.pitch+n*.0036,.06,.92)}else if(On.size===2&&fs){const e=Cu();Ze!=="body"&&(Zt.dist=Te(Zt.dist*(fs/e),4.6,13)),fs=e}}});Xn.addEventListener("pointerup",Ru);Xn.addEventListener("pointercancel",Ru);Xn.addEventListener("lostpointercapture",i=>{On.has(i.pointerId)&&Ru(i)});Xn.addEventListener("wheel",i=>{ye!=="playing"||Vs()||(i.preventDefault(),Ze!=="body"&&(Zt.dist=Te(Zt.dist+i.deltaY*.0045,4.6,13)))},{passive:!1});Xn.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("blur",()=>{cn.clear(),qs(),On.clear(),ci=null,fs=null,Xn.classList.remove("dragging")});const ca={};function X_(){ki.x=0,ki.y=0,ki.run=!1;const i=navigator.getGamepads?navigator.getGamepads():null;let t=null;if(i){for(let M=0;M<i.length;M++)if(i[M]&&i[M].connected){t=i[M];break}}if(!t){for(const M in ca)ca[M]=!1;return}const e=M=>!!(t.buttons[M]&&t.buttons[M].pressed),n=M=>{const w=e(M),_=!!ca[M];return ca[M]=w,w&&!_},s=M=>{const w=Math.abs(M||0);return w<.2?0:Math.sign(M)*((w-.2)/.8)},r=n(0),o=n(1),a=n(3),c=n(4),l=n(5),u=n(9),h=n(12),f=n(13),d=n(14),g=n(15);if(ye==="title"){(r||u)&&Tu();return}if(ye!=="playing"||Ve)return;const v=gn.classList.contains("hidden")?rn.classList.contains("hidden")?null:rn:gn;if(v){if(o||u){Df();return}const M=Ai("button:not([disabled])",v).filter(P=>P.getClientRects().length>0),w=M.filter(P=>!P.classList.contains("modal-close")),_=w.length?w:M;if(!_.length)return;let A=_.indexOf(document.activeElement);const R=(f||g?1:0)-(h||d?1:0);if(R){const P=A<0?R>0?0:_.length-1:(A+R+_.length)%_.length;_[P].focus(),te.uiClick();return}if(r){const P=_[A>=0?A:0];P&&(P.click(),requestAnimationFrame(()=>{if(!v.classList.contains("hidden")&&!v.contains(document.activeElement)){const F=Ai("button:not([disabled])",v).filter(S=>S.getClientRects().length>0&&!S.classList.contains("modal-close"));F[0]&&F[0].focus()}}))}return}if(An)return;r&&bu(),a&&vu(),(o||u)&&go(),c&&Gl(-1),l&&Gl(1);let m=t.axes[0]||0,p=t.axes[1]||0;e(14)?m=-1:e(15)&&(m=1),e(12)?p=-1:e(13)&&(p=1),ki.x=s(m),ki.y=s(p),ki.run=e(7)||e(6)||e(10)||e(11)}const Of=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),q_=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);(Of||navigator.maxTouchPoints>0&&!q_)&&document.body.classList.add("touch-ui");window.addEventListener("touchstart",()=>{document.body.classList.contains("touch-ui")||document.body.classList.add("touch-ui")},{passive:!0,once:!0});function $_(){ye!=="playing"||Ve||(_i.classList.contains("armed")?(clearTimeout(Mr),qi(gn,!1),z_()):(_i.classList.add("armed"),_i.innerHTML=`${Ce("reset")} ${Ge("Click again to reset","Tap again to reset")}`,clearTimeout(Mr),Mr=setTimeout(()=>{_i.classList.remove("armed"),_i.innerHTML=`${Ce("reset")} Reset farm`},3e3),te.uiClick()))}function Y_(i){if(!["auto","high","low"].includes(i))return;N.settings.quality=i,If(i),Rf(),te.uiClick(),Oe();const t={auto:`Graphics: ${ni.label}`,high:"Graphics: High",low:"Graphics: Lite"},e={auto:"Balanced automatically for this device.",high:"Shadows and crisp pixels enabled.",low:"Lighter effects for smoother play."};fe(t[i],{sub:e[i],icon:"sparkle"})}Kt("#btn-start").addEventListener("click",()=>Tu());Ai("#hotbar .slot").forEach(i=>i.addEventListener("click",()=>{ye==="playing"&&!Vs()&&Su(i.dataset.slot)}));pa.addEventListener("click",()=>bu());zl.addEventListener("click",()=>{N.settings.sound=!N.settings.sound,_o(),N.settings.sound&&te.uiClick(),Oe()});V2.addEventListener("click",()=>{ye==="playing"&&!Ve&&!An&&go()});Ps&&Ps.addEventListener("click",()=>vu());Fl.addEventListener("click",()=>{const i=xf.classList.toggle("collapsed");Fl.setAttribute("aria-expanded",String(!i)),te.uiClick()});Ai("[data-close]").forEach(i=>i.addEventListener("click",()=>qi(document.getElementById(i.dataset.close),!0)));[rn,gn].forEach(i=>i.addEventListener("pointerdown",t=>{t.target===i&&qi(i,!0)}));l_.addEventListener("click",()=>qi(gn,!0));c_.addEventListener("click",()=>W_());_i.addEventListener("click",$_);_f.addEventListener("click",()=>{N.settings.sound=!N.settings.sound,_o(),N.settings.sound&&te.uiClick(),Oe()});yf.addEventListener("click",()=>{N.settings.music=!N.settings.music,_o(),te.uiClick(),Oe()});Mf.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("button[data-quality]"):null;t&&Y_(t.dataset.quality)});vf.addEventListener("click",()=>{ye==="playing"&&!Ve&&U_()});rn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-shop-tab]");if(e){Sf(e.dataset.shopTab),te.uiClick();return}const n=t.closest("[data-buy-seed]");if(n){L_(n.dataset.buySeed);return}const s=t.closest("[data-buy-care]");if(s){I_(s.dataset.buyCare);return}const r=t.closest("[data-buy-upgrade]");r&&D_(r.dataset.buyUpgrade)});gn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-menu-tab]");e&&(yu(e.dataset.menuTab),te.uiClick())});window.addEventListener("resize",Uf);window.addEventListener("orientationchange",()=>setTimeout(Uf,120));window.addEventListener("pagehide",()=>{ye==="playing"&&Xs()});document.addEventListener("visibilitychange",()=>{document.hidden&&(cn.clear(),qs(),ye==="playing"&&Xs())});Xn.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("ReFarm: WebGL context lost")},!1);let to=0,pr=0;function Bf(i){requestAnimationFrame(Bf),to||(to=i);const t=(i-to)/1e3;if(to=i,document.hidden)return;const e=Math.min(.05,Math.max(1e-4,t));if(X_(),ye==="title"||ye==="loading"){pr+=e,Eu(e),$i(),kt.update(e,pr,{}),mn.render(Lr,en);return}const n=Vs(),s=n?0:e;n?(K.vx=0,K.vz=0,K.speed=0,Si>0&&(Si=Math.max(0,Si-e))):(pr+=e,k_(e),Ve||(O_(e),B_(e),V_(e))),zf(e),kt.updateDoor(e),!n&&!Ve&&C_(e,pr),Ee.update(s,pr,en,zs),!n&&!Ve?(ii(),kc+=e,kc>.8&&(kc=0,Fe()),ma+=e,_u&&ma>.8&&(ma=0,Xs())):(Fr(),Ws(null)),$i(),kt.update(s,pr,{x:K.x,z:K.z}),te.update(n?0:e,{hour:(N.time%24+24)%24,pondDist:Math.hypot(K.x-ee.POND.x,K.z-ee.POND.z)}),mn.render(Lr,en)}m_(ro?ro.state:null);ff();If(N.settings.quality);Ze=N.settings.view==="third"?"third":"body";vo=!!N.enteredCottage;kt.setInterior(!1);kt.setRadio(N.radio!==!1);K.x=N.player.x;K.z=N.player.z;if(N.inside){const i=ee.INTERIOR;K.x=Te(K.x,i.minX+.45,i.maxX-.45),K.z=Te(K.z,i.minZ+.45,i.maxZ-.45),K.y=i.floorY}else kt.resolve(K,.42),K.y=kt.heightAt(K.x,K.z);K.heading=Math.PI;Ye.root.position.set(K.x,K.y,K.z);Ye.root.rotation.y=K.heading;Ga();zr();Ha();ds=-999;$i(!0);Eu(0);mn.render(Lr,en);ye="title";to=0;requestAnimationFrame(Bf);requestAnimationFrame(()=>{requestAnimationFrame(()=>{dr&&dr.classList.add("done"),xu.classList.remove("hidden"),setTimeout(()=>{dr&&dr.parentNode&&dr.parentNode.removeChild(dr)},900)})});
