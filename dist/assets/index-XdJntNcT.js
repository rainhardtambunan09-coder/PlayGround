(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const du="180",gf=0,Qu=1,xf=2,H0=1,V0=2,Wi=3,Zi=0,Fn=1,Oe=2,xs=0,Uo=1,za=2,th=3,eh=4,vf=5,Os=100,_f=101,yf=102,Mf=103,wf=104,bf=200,Sf=201,Ef=202,Tf=203,rl=204,al=205,Af=206,Cf=207,Rf=208,Pf=209,Lf=210,Df=211,If=212,Uf=213,zf=214,cl=0,ll=1,ul=2,Fo=3,hl=4,dl=5,fl=6,pl=7,fu=0,Nf=1,kf=2,vs=0,Ff=1,Of=2,Bf=3,W0=4,Gf=5,Hf=6,Vf=7,X0=300,Oo=301,Bo=302,Na=303,ml=304,tc=306,Go=1e3,gn=1001,gl=1002,Yn=1003,Wf=1004,Xr=1005,ii=1006,gc=1007,ds=1008,Pi=1009,q0=1010,$0=1011,Er=1012,pu=1013,Zs=1014,Ei=1015,kr=1016,mu=1017,gu=1018,Tr=1020,Y0=35902,Z0=35899,K0=1021,J0=1022,mi=1023,Ar=1026,Cr=1027,xu=1028,vu=1029,j0=1030,_u=1031,yu=1033,Ca=33776,Ra=33777,Pa=33778,La=33779,xl=35840,vl=35841,_l=35842,yl=35843,Ml=36196,wl=37492,bl=37496,Sl=37808,El=37809,Tl=37810,Al=37811,Cl=37812,Rl=37813,Pl=37814,Ll=37815,Dl=37816,Il=37817,Ul=37818,zl=37819,Nl=37820,kl=37821,Fl=36492,Ol=36494,Bl=36495,Gl=36283,Hl=36284,Vl=36285,Wl=36286,Xf=3200,qf=3201,Mu=0,$f=1,us="",Cn="srgb",Ho="srgb-linear",ka="linear",Le="srgb",co=7680,nh=519,Yf=512,Zf=513,Kf=514,Q0=515,Jf=516,jf=517,Qf=518,tp=519,Xl=35044,ih=35048,sh="300 es",Ti=2e3,Fa=2001;class Yo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xc=Math.PI/180,ql=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function ep(i,t){return(i%t+t)%t}function vc(i,t,e){return(1-e)*i+e*t}function bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const A=Math.sqrt(w),P=Math.atan2(A,p*y);m=Math.sin(m*P)/A,a=Math.sin(a*P)/A}const v=a*y;if(c=c*m+d*v,l=l*m+f*v,u=u*m+g*v,h=h*m+x*v,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(o/2),d=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=o*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _c=new O,oh=new Kn;class ve{constructor(t,e,n,s,o,r,a,c,l){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],w=s[4],v=s[7],A=s[2],P=s[5],L=s[8];return o[0]=r*x+a*y+c*A,o[3]=r*m+a*w+c*P,o[6]=r*p+a*v+c*L,o[1]=l*x+u*y+h*A,o[4]=l*m+u*w+h*P,o[7]=l*p+u*v+h*L,o[2]=d*x+f*y+g*A,o[5]=d*m+f*w+g*P,o[8]=d*p+f*v+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,d=a*c-u*o,f=l*o-r*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new ve;function td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){const i=Oa("canvas");return i.style.display="block",i}const rh={};function Rr(i){i in rh||(rh[i]=!0,console.warn(i))}function ip(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const ah=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){const i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Le&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Le&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}const Ee=sp();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let lo;class op{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lo===void 0&&(lo=Oa("canvas")),lo.width=t.width,lo.height=t.height;const s=lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Oa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Yi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rp=0;class wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Mc(s[r].image)):o.push(Mc(s[r]))}else o=Mc(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?op.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ap=0;const wc=new O;class Pn extends Yo{constructor(t=Pn.DEFAULT_IMAGE,e=Pn.DEFAULT_MAPPING,n=gn,s=gn,o=ii,r=ds,a=mi,c=Pi,l=Pn.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=$i(),this.name="",this.source=new wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==X0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=X0;Pn.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,n=0,s=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,v=(f+1)/2,A=(p+1)/2,P=(u+d)/4,L=(h+x)/4,N=(g+m)/4;return w>v&&w>A?w<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(w),s=P/n,o=L/n):v>A?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=P/s,o=N/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=L/o,s=N/o),this.set(n,s,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cp extends Yo{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const s={width:t,height:e,depth:n.depth},o=new Pn(s);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new wu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ks extends cp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ed extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lp extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class no{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,li):li.fromBufferAttribute(o,r),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),$r.subVectors(this.max,er),uo.subVectors(t.a,er),ho.subVectors(t.b,er),fo.subVectors(t.c,er),ns.subVectors(ho,uo),is.subVectors(fo,ho),As.subVectors(uo,fo);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-As.z,As.y,ns.z,0,-ns.x,is.z,0,-is.x,As.z,0,-As.x,-ns.y,ns.x,0,-is.y,is.x,0,-As.y,As.x,0];return!bc(e,uo,ho,fo,$r)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,uo,ho,fo,$r))?!1:(Yr.crossVectors(ns,is),e=[Yr.x,Yr.y,Yr.z],bc(e,uo,ho,fo,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Fi=[new O,new O,new O,new O,new O,new O,new O,new O],li=new O,qr=new no,uo=new O,ho=new O,fo=new O,ns=new O,is=new O,As=new O,er=new O,$r=new O,Yr=new O,Cs=new O;function bc(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Cs.fromArray(i,o);const a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),u=n.dot(Cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const up=new no,nr=new O,Sc=new O;class io{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Sc)),this.expandByPoint(nr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Oi=new O,Ec=new O,Zr=new O,ss=new O,Tc=new O,Kr=new O,Ac=new O;class bu{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ec.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(Ec);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Zr),a=ss.dot(this.direction),c=-ss.dot(Zr),l=ss.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*c-a,d=r*a-c,g=o*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+r*d+2*a)+d*(r*h+d+2*c)+l}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ec).addScaledVector(Zr,d),f}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);const n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(o=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(o=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,o){Tc.subVectors(e,t),Kr.subVectors(n,t),Ac.crossVectors(Tc,Kr);let r=this.direction.dot(Ac),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ss.subVectors(this.origin,t);const c=a*this.direction.dot(Kr.crossVectors(ss,Kr));if(c<0)return null;const l=a*this.direction.dot(Tc.cross(ss));if(l<0||c+l>r)return null;const u=-a*ss.dot(Ac);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,n,s,o,r,a,c,l,u,h,d,f,g,x,m){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,u,h,d,f,g,x,m)}set(t,e,n,s,o,r,a,c,l,u,h,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/po.setFromMatrixColumn(t,0).length(),o=1/po.setFromMatrixColumn(t,1).length(),r=1/po.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*u,f=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,x=l*h;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,x=l*h;e[0]=d-x*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*u,f=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*h,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-d*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-x*h}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+x,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,dp)}lookAt(t,e,n){const s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),os.crossVectors(n,Vn),os.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),os.crossVectors(n,Vn)),os.normalize(),Jr.crossVectors(Vn,os),s[0]=os.x,s[4]=Jr.x,s[8]=Vn.x,s[1]=os.y,s[5]=Jr.y,s[9]=Vn.y,s[2]=os.z,s[6]=Jr.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],w=n[7],v=n[11],A=n[15],P=s[0],L=s[4],N=s[8],M=s[12],b=s[1],F=s[5],Y=s[9],et=s[13],ot=s[2],st=s[6],Q=s[10],rt=s[14],it=s[3],It=s[7],z=s[11],ct=s[15];return o[0]=r*P+a*b+c*ot+l*it,o[4]=r*L+a*F+c*st+l*It,o[8]=r*N+a*Y+c*Q+l*z,o[12]=r*M+a*et+c*rt+l*ct,o[1]=u*P+h*b+d*ot+f*it,o[5]=u*L+h*F+d*st+f*It,o[9]=u*N+h*Y+d*Q+f*z,o[13]=u*M+h*et+d*rt+f*ct,o[2]=g*P+x*b+m*ot+p*it,o[6]=g*L+x*F+m*st+p*It,o[10]=g*N+x*Y+m*Q+p*z,o[14]=g*M+x*et+m*rt+p*ct,o[3]=y*P+w*b+v*ot+A*it,o[7]=y*L+w*F+v*st+A*It,o[11]=y*N+w*Y+v*Q+A*z,o[15]=y*M+w*et+v*rt+A*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*c*h-s*l*h-o*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*u-o*c*u)+m*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*d+s*r*h-n*r*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,w=g*d*l-u*m*l-g*c*f+r*m*f+u*c*p-r*d*p,v=u*x*l-g*h*l+g*a*f-r*x*f-u*a*p+r*h*p,A=g*h*c-u*x*c-g*a*d+r*x*d+u*a*m-r*h*m,P=e*y+n*w+s*v+o*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=y*L,t[1]=(x*d*o-h*m*o-x*s*f+n*m*f+h*s*p-n*d*p)*L,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*p+n*c*p)*L,t[3]=(h*c*o-a*d*o-h*s*l+n*d*l+a*s*f-n*c*f)*L,t[4]=w*L,t[5]=(u*m*o-g*d*o+g*s*f-e*m*f-u*s*p+e*d*p)*L,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*p-e*c*p)*L,t[7]=(r*d*o-u*c*o+u*s*l-e*d*l-r*s*f+e*c*f)*L,t[8]=v*L,t[9]=(g*h*o-u*x*o-g*n*f+e*x*f+u*n*p-e*h*p)*L,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*p+e*a*p)*L,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*f-e*a*f)*L,t[12]=A*L,t[13]=(u*x*s-g*h*s+g*n*d-e*x*d-u*n*m+e*h*m)*L,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*L,t[15]=(r*h*s-u*a*s+u*n*c-e*h*c-r*n*d+e*a*d)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,d=o*l,f=o*u,g=o*h,x=r*u,m=r*h,p=a*h,y=c*l,w=c*u,v=c*h,A=n.x,P=n.y,L=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+v)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-v)*P,s[5]=(1-(d+p))*P,s[6]=(m+y)*P,s[7]=0,s[8]=(g+w)*L,s[9]=(m-y)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=po.set(s[0],s[1],s[2]).length();const r=po.set(s[4],s[5],s[6]).length(),a=po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const l=1/o,u=1/r,h=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,e.setFromRotationMatrix(ui),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Ti,c=!1){const l=this.elements,u=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,x;if(c)g=o/(r-o),x=r*o/(r-o);else if(a===Ti)g=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Fa)g=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Ti,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,x;if(c)g=1/(r-o),x=r/(r-o);else if(a===Ti)g=-2/(r-o),x=-(r+o)/(r-o);else if(a===Fa)g=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const po=new O,ui=new we,hp=new O(0,0,0),dp=new O(1,1,1),os=new O,Jr=new O,Vn=new O,lh=new we,uh=new Kn;class Dn{constructor(t=0,e=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Me(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class nd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fp=0;const hh=new O,mo=new Kn,Bi=new we,jr=new O,ir=new O,pp=new O,mp=new Kn,dh=new O(1,0,0),fh=new O(0,1,0),ph=new O(0,0,1),mh={type:"added"},gp={type:"removed"},go={type:"childadded",child:null},Cc={type:"childremoved",child:null};class Ye extends Yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new O,e=new Dn,n=new Kn,s=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ve}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ir,jr,this.up):Bi.lookAt(jr,ir,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(Bi),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mh),go.child=t,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mh),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new O(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new O,Gi=new O,Rc=new O,Hi=new O,xo=new O,vo=new O,gh=new O,Pc=new O,Lc=new O,Dc=new O,Ic=new ze,Uc=new ze,zc=new ze;class ni{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){hi.subVectors(s,e),Gi.subVectors(n,e),Rc.subVectors(t,e);const r=hi.dot(hi),a=hi.dot(Gi),c=hi.dot(Rc),l=Gi.dot(Gi),u=Gi.dot(Rc),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(r*u-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Hi.x),c.addScaledVector(r,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ic.setScalar(0),Uc.setScalar(0),zc.setScalar(0),Ic.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ic,o.x),r.addScaledVector(Uc,o.y),r.addScaledVector(zc,o.z),r}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Gi.subVectors(t,e),hi.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),hi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ni.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;xo.subVectors(s,n),vo.subVectors(o,n),Pc.subVectors(t,n);const c=xo.dot(Pc),l=vo.dot(Pc);if(c<=0&&l<=0)return e.copy(n);Lc.subVectors(t,s);const u=xo.dot(Lc),h=vo.dot(Lc);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(xo,r);Dc.subVectors(t,o);const f=xo.dot(Dc),g=vo.dot(Dc);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(vo,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return gh.subVectors(o,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(gh,a);const p=1/(m+x+d);return r=x*p,a=d*p,e.copy(n).addScaledVector(xo,r).addScaledVector(vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=ep(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Nc(r,o,t+1/3),this.g=Nc(r,o,t),this.b=Nc(r,o,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){const n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Ee.workingToColorSpace(En.copy(this),t),Math.round(Me(En.r*255,0,255))*65536+Math.round(Me(En.g*255,0,255))*256+Math.round(Me(En.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(En.copy(this),e);const n=En.r,s=En.g,o=En.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Cn){Ee.workingToColorSpace(En.copy(this),t);const e=En.r,n=En.g,s=En.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Qr);const n=vc(rs.h,Qr.h,e),s=vc(rs.s,Qr.s,e),o=vc(rs.l,Qr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Ut;Ut.NAMES=id;let xp=0;class ts extends Yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Uo,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Uo&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==co&&(n.stencilFail=this.stencilFail),this.stencilZFail!==co&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==co&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fn extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new O,ta=new Ft;let vp=0;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),o=Ie(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}}class sd extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class od extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _p=0;const ti=new we,kc=new Ye,_o=new O,Wn=new no,sr=new no,hn=new O;class We extends Yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?od:sd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ve().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Wn.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Wn.min,sr.min),Wn.expandByPoint(hn),hn.addVectors(Wn.max,sr.max),Wn.expandByPoint(hn)):(Wn.expandByPoint(sr.min),Wn.expandByPoint(sr.max))}Wn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)hn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)hn.fromBufferAttribute(a,l),c&&(_o.fromBufferAttribute(t,l),hn.add(_o)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new O,c[N]=new O;const l=new O,u=new O,h=new O,d=new Ft,f=new Ft,g=new Ft,x=new O,m=new O;function p(N,M,b){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),d.fromBufferAttribute(o,N),f.fromBufferAttribute(o,M),g.fromBufferAttribute(o,b),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(F),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(F),a[N].add(x),a[M].add(x),a[b].add(x),c[N].add(m),c[M].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,M=y.length;N<M;++N){const b=y[N],F=b.start,Y=b.count;for(let et=F,ot=F+Y;et<ot;et+=3)p(t.getX(et+0),t.getX(et+1),t.getX(et+2))}const w=new O,v=new O,A=new O,P=new O;function L(N){A.fromBufferAttribute(s,N),P.copy(A);const M=a[N];w.copy(M),w.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(P,M);const F=v.dot(c[N])<0?-1:1;r.setXYZW(N,w.x,w.y,w.z,F)}for(let N=0,M=y.length;N<M;++N){const b=y[N],F=b.start,Y=b.count;for(let et=F,ot=F+Y;et<ot;et+=3)L(t.getX(et+0)),L(t.getX(et+1)),L(t.getX(et+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new O,o=new O,r=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new qe(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new We,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xh=new we,Rs=new bu,ea=new io,vh=new O,na=new O,ia=new O,sa=new O,Fc=new O,oa=new O,_h=new O,ra=new O;class dt extends Ye{constructor(t=new We,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){oa.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(Fc.fromBufferAttribute(h,t),r?oa.addScaledVector(Fc,u):oa.addScaledVector(Fc.sub(e),u))}e.add(oa)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(o),Rs.copy(t.ray).recast(t.near),!(ea.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(ea,vh)===null||Rs.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(xh.copy(o).invert(),Rs.copy(t.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=w;v<A;v+=3){const P=a.getX(v),L=a.getX(v+1),N=a.getX(v+2);s=aa(this,p,t,n,l,u,h,P,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);s=aa(this,r,t,n,l,u,h,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=w;v<A;v+=3){const P=v,L=v+1,N=v+2;s=aa(this,p,t,n,l,u,h,P,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,w=m+1,v=m+2;s=aa(this,r,t,n,l,u,h,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function yp(i,t,e,n,s,o,r,a){let c;if(t.side===Fn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Zi,a),c===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ra);return l<e.near||l>e.far?null:{distance:l,point:ra.clone(),object:i}}function aa(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,na),i.getVertexPosition(c,ia),i.getVertexPosition(l,sa);const u=yp(i,t,e,n,na,ia,sa,_h);if(u){const h=new O;ni.getBarycoord(_h,na,ia,sa,h),s&&(u.uv=ni.getInterpolatedAttribute(s,a,c,l,h,new Ft)),o&&(u.uv1=ni.getInterpolatedAttribute(o,a,c,l,h,new Ft)),r&&(u.normal=ni.getInterpolatedAttribute(r,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new O,materialIndex:0};ni.getNormal(na,ia,sa,d.normal),u.face=d,u.barycoord=h}return u}class on extends We{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(h,2));function g(x,m,p,y,w,v,A,P,L,N,M){const b=v/L,F=A/N,Y=v/2,et=A/2,ot=P/2,st=L+1,Q=N+1;let rt=0,it=0;const It=new O;for(let z=0;z<Q;z++){const ct=z*F-et;for(let Mt=0;Mt<st;Mt++){const Wt=Mt*b-Y;It[x]=Wt*y,It[m]=ct*w,It[p]=ot,l.push(It.x,It.y,It.z),It[x]=0,It[m]=0,It[p]=P>0?1:-1,u.push(It.x,It.y,It.z),h.push(Mt/L),h.push(1-z/N),rt+=1}}for(let z=0;z<N;z++)for(let ct=0;ct<L;ct++){const Mt=d+ct+st*z,Wt=d+ct+st*(z+1),Bt=d+(ct+1)+st*(z+1),Ot=d+(ct+1)+st*z;c.push(Mt,Wt,Ot),c.push(Wt,Bt,Ot),it+=6}a.addGroup(f,it,M),f+=it,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Un(i){const t={};for(let e=0;e<i.length;e++){const n=Vo(i[e]);for(const s in n)t[s]=n[s]}return t}function Mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const wp={clone:Vo,merge:Un};var bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vo(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ad extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const as=new O,yh=new Ft,Mh=new Ft;class qn extends ad{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ql*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,yh,Mh),e.subVectors(Mh,yh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yo=-90,Mo=1;class Ep extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(yo,Mo,t,e);s.layers=this.layers,this.add(s);const o=new qn(yo,Mo,t,e);o.layers=this.layers,this.add(o);const r=new qn(yo,Mo,t,e);r.layers=this.layers,this.add(r);const a=new qn(yo,Mo,t,e);a.layers=this.layers,this.add(a);const c=new qn(yo,Mo,t,e);c.layers=this.layers,this.add(c);const l=new qn(yo,Mo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cd extends Pn{constructor(t=[],e=Oo,n,s,o,r,a,c,l,u){super(t,e,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tp extends Ks{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),o=new Li({name:"CubemapFromEquirect",uniforms:Vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:xs});o.uniforms.tEquirect.value=e;const r=new dt(s,o),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=ii),new Ep(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class fe extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ap={type:"move"};class Oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Su{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Su(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cp extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new O;class Ba{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),o=Ie(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ba(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ld extends ts{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wo;const or=new O,bo=new O,So=new O,Eo=new Ft,rr=new Ft,ud=new we,ca=new O,ar=new O,la=new O,wh=new Ft,Bc=new Ft,bh=new Ft;class Pp extends Ye{constructor(t=new ld){if(super(),this.isSprite=!0,this.type="Sprite",wo===void 0){wo=new We;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rp(e,5);wo.setIndex([0,1,2,0,2,3]),wo.setAttribute("position",new Ba(n,3,0,!1)),wo.setAttribute("uv",new Ba(n,2,3,!1))}this.geometry=wo,this.material=t,this.center=new Ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bo.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),So.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bo.multiplyScalar(-So.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ua(ca.set(-.5,-.5,0),So,r,bo,s,o),ua(ar.set(.5,-.5,0),So,r,bo,s,o),ua(la.set(.5,.5,0),So,r,bo,s,o),wh.set(0,0),Bc.set(1,0),bh.set(1,1);let a=t.ray.intersectTriangle(ca,ar,la,!1,or);if(a===null&&(ua(ar.set(-.5,.5,0),So,r,bo,s,o),Bc.set(0,1),a=t.ray.intersectTriangle(ca,la,ar,!1,or),a===null))return;const c=t.ray.origin.distanceTo(or);c<t.near||c>t.far||e.push({distance:c,point:or.clone(),uv:ni.getInterpolation(or,ca,ar,la,wh,Bc,bh,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ua(i,t,e,n,s,o){Eo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(rr.x=o*Eo.x-s*Eo.y,rr.y=s*Eo.x+o*Eo.y):rr.copy(Eo),i.copy(t),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(ud)}class Lp extends Pn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Yn,u=Yn,h,d){super(null,r,a,c,l,u,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sh extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const To=new we,Eh=new we,ha=[],Th=new no,Dp=new we,cr=new dt,lr=new io;class da extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new no),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,To),Th.copy(t.boundingBox).applyMatrix4(To),this.boundingBox.union(Th)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,To),lr.copy(t.boundingSphere).applyMatrix4(To),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,To),Eh.multiplyMatrices(n,To),cr.matrixWorld=Eh,cr.raycast(t,ha);for(let r=0,a=ha.length;r<a;r++){const c=ha[r];c.instanceId=o,c.object=this,e.push(c)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lp(new Float32Array(s*this.count),s,this.count,xu,Ei));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gc=new O,Ip=new O,Up=new ve;class ks{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Gc.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(Gc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new io,zp=new Ft(.5,.5),fa=new O;class Eu{constructor(t=new ks,e=new ks,n=new ks,s=new ks,o=new ks,r=new ks){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],u=o[4],h=o[5],d=o[6],f=o[7],g=o[8],x=o[9],m=o[10],p=o[11],y=o[12],w=o[13],v=o[14],A=o[15];if(s[0].setComponents(l-r,f-u,p-g,A-y).normalize(),s[1].setComponents(l+r,f+u,p+g,A+y).normalize(),s[2].setComponents(l+a,f+h,p+x,A+w).normalize(),s[3].setComponents(l-a,f-h,p-x,A-w).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,p-m,A-v).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-v).normalize(),e===Ti)s[5].setComponents(l+c,f+d,p+m,A+v).normalize();else if(e===Fa)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);const e=zp.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hd extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ga=new O,Ha=new O,Ah=new we,ur=new bu,pa=new io,Hc=new O,Ch=new O;class Np extends Ye{constructor(t=new We,e=new hd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Ga.fromBufferAttribute(e,s-1),Ha.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Ha);t.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=o,t.ray.intersectsSphere(pa)===!1)return;Ah.copy(s).invert(),ur.copy(t.ray).applyMatrix4(Ah);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=l){const p=u.getX(x),y=u.getX(x+1),w=ma(this,t,ur,c,p,y,x);w&&e.push(w)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),p=ma(this,t,ur,c,x,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=l){const p=ma(this,t,ur,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=ma(this,t,ur,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ma(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Ha.fromBufferAttribute(a,o),e.distanceSqToSegment(Ga,Ha,Hc,Ch)>n)return;Hc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Hc);if(!(l<t.near||l>t.far))return{distance:l,point:Ch.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Va extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rh=new we,$l=new bu,ga=new io,xa=new O;class Yl extends Ye{constructor(t=new We,e=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=o,t.ray.intersectsSphere(ga)===!1)return;Rh.copy(s).invert(),$l.copy(t.ray).applyMatrix4(Rh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const m=l.getX(g);xa.fromBufferAttribute(h,m),Ph(xa,m,c,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,x=f;g<x;g++)xa.fromBufferAttribute(h,g),Ph(xa,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ph(i,t,e,n,s,o,r){const a=$l.distanceSqToPoint(i);if(a<e){const c=new O;$l.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Tu extends Pn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dd extends Pn{constructor(t,e,n=Zs,s,o,r,a=Yn,c=Yn,l,u=Ar,h=1){if(u!==Ar&&u!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class fd extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vr extends We{constructor(t=1,e=1,n=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,g=n*2+o,x=s+1,m=new O,p=new O;for(let y=0;y<=g;y++){let w=0,v=0,A=0,P=0;if(y<=n){const M=y/n,b=M*Math.PI/2;v=-u-t*Math.cos(b),A=t*Math.sin(b),P=-t*Math.cos(b),w=M*h}else if(y<=n+o){const M=(y-n)/o;v=-u+M*e,A=t,P=0,w=h+M*d}else{const M=(y-n-o)/n,b=M*Math.PI/2;v=u+t*Math.sin(b),A=t*Math.cos(b),P=t*Math.sin(b),w=h+d+M*h}const L=Math.max(0,Math.min(1,w/f));let N=0;y===0?N=.5/s:y===g&&(N=-.5/s);for(let M=0;M<=s;M++){const b=M/s,F=b*Math.PI*2,Y=Math.sin(F),et=Math.cos(F);p.x=-A*et,p.y=v,p.z=A*Y,a.push(p.x,p.y,p.z),m.set(-A*et,P,A*Y),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+N,L)}if(y>0){const M=(y-1)*x;for(let b=0;b<s;b++){const F=M+b,Y=M+b+1,et=y*x+b,ot=y*x+b+1;r.push(F,Y,et),r.push(Y,ot,et)}}}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Wo extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new O,u=new Ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends We{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(f,2));function y(){const v=new O,A=new O;let P=0;const L=(e-t)/n;for(let N=0;N<=o;N++){const M=[],b=N/o,F=b*(e-t)+t;for(let Y=0;Y<=s;Y++){const et=Y/s,ot=et*c+a,st=Math.sin(ot),Q=Math.cos(ot);A.x=F*st,A.y=-b*n+m,A.z=F*Q,h.push(A.x,A.y,A.z),v.set(st,L,Q).normalize(),d.push(v.x,v.y,v.z),f.push(et,1-b),M.push(g++)}x.push(M)}for(let N=0;N<s;N++)for(let M=0;M<o;M++){const b=x[M][N],F=x[M+1][N],Y=x[M+1][N+1],et=x[M][N+1];(t>0||M!==0)&&(u.push(b,F,et),P+=3),(e>0||M!==o-1)&&(u.push(F,Y,et),P+=3)}l.addGroup(p,P,0),p+=P}function w(v){const A=g,P=new Ft,L=new O;let N=0;const M=v===!0?t:e,b=v===!0?1:-1;for(let Y=1;Y<=s;Y++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const F=g;for(let Y=0;Y<=s;Y++){const ot=Y/s*c+a,st=Math.cos(ot),Q=Math.sin(ot);L.x=M*Q,L.y=m*b,L.z=M*st,h.push(L.x,L.y,L.z),d.push(0,b,0),P.x=st*.5+.5,P.y=Q*.5*b+.5,f.push(P.x,P.y),g++}for(let Y=0;Y<s;Y++){const et=A+Y,ot=F+Y;v===!0?u.push(ot,ot+1,et):u.push(ot+1,ot,et),N+=3}l.addGroup(p,N,v===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pn extends pe{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Au extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(o.slice(),3)),this.setAttribute("uv",new Ae(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const w=new O,v=new O,A=new O;for(let P=0;P<e.length;P+=3)f(e[P+0],w),f(e[P+1],v),f(e[P+2],A),c(w,v,A,y)}function c(y,w,v,A){const P=A+1,L=[];for(let N=0;N<=P;N++){L[N]=[];const M=y.clone().lerp(v,N/P),b=w.clone().lerp(v,N/P),F=P-N;for(let Y=0;Y<=F;Y++)Y===0&&N===P?L[N][Y]=M:L[N][Y]=M.clone().lerp(b,Y/F)}for(let N=0;N<P;N++)for(let M=0;M<2*(P-N)-1;M++){const b=Math.floor(M/2);M%2===0?(d(L[N][b+1]),d(L[N+1][b]),d(L[N][b])):(d(L[N][b+1]),d(L[N+1][b+1]),d(L[N+1][b]))}}function l(y){const w=new O;for(let v=0;v<o.length;v+=3)w.x=o[v+0],w.y=o[v+1],w.z=o[v+2],w.normalize().multiplyScalar(y),o[v+0]=w.x,o[v+1]=w.y,o[v+2]=w.z}function u(){const y=new O;for(let w=0;w<o.length;w+=3){y.x=o[w+0],y.y=o[w+1],y.z=o[w+2];const v=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;r.push(v,1-A)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const w=r[y+0],v=r[y+2],A=r[y+4],P=Math.max(w,v,A),L=Math.min(w,v,A);P>.9&&L<.1&&(w<.2&&(r[y+0]+=1),v<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function f(y,w){const v=y*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function g(){const y=new O,w=new O,v=new O,A=new O,P=new Ft,L=new Ft,N=new Ft;for(let M=0,b=0;M<o.length;M+=9,b+=6){y.set(o[M+0],o[M+1],o[M+2]),w.set(o[M+3],o[M+4],o[M+5]),v.set(o[M+6],o[M+7],o[M+8]),P.set(r[b+0],r[b+1]),L.set(r[b+2],r[b+3]),N.set(r[b+4],r[b+5]),A.copy(y).add(w).add(v).divideScalar(3);const F=m(A);x(P,b+0,y,F),x(L,b+2,w,F),x(N,b+4,v,F)}}function x(y,w,v,A){A<0&&y.x===1&&(r[w]=y.x-1),v.x===0&&v.z===0&&(r[w]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Au(t.vertices,t.indices,t.radius,t.details)}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const u=n[s],d=n[s+1]-u,f=(r-u)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ft:new O);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],o=[],r=[],a=new O,c=new we;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new O)}o[0]=new O,r[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Me(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Me(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cu extends Ui{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kp extends Cu{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ru(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let d=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;d*=u,f*=u,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const va=new O,Vc=new Ru,Wc=new Ru,Xc=new Ru;class pd extends Ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);const h=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(va.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=va),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),Wc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),Xc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Wc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Xc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Vc.calc(c),Wc.calc(c),Xc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Fp(i,t){const e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function Bp(i,t){return i*i*t}function _r(i,t,e,n){return Fp(i,t)+Op(i,e)+Bp(i,n)}function Gp(i,t){const e=1-i;return e*e*e*t}function Hp(i,t){const e=1-i;return 3*e*e*i*t}function Vp(i,t){return 3*(1-i)*i*i*t}function Wp(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Gp(i,t)+Hp(i,e)+Vp(i,n)+Wp(i,s)}class md extends Ui{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(yr(t,s.x,o.x,r.x,a.x),yr(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xp extends Ui{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(yr(t,s.x,o.x,r.x,a.x),yr(t,s.y,o.y,r.y,a.y),yr(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gd extends Ui{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qp extends Ui{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xd extends Ui{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(_r(t,s.x,o.x,r.x),_r(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $p extends Ui{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(_r(t,s.x,o.x,r.x),_r(t,s.y,o.y,r.y),_r(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vd extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Lh(a,c.x,l.x,u.x,h.x),Lh(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Zl=Object.freeze({__proto__:null,ArcCurve:kp,CatmullRomCurve3:pd,CubicBezierCurve:md,CubicBezierCurve3:Xp,EllipseCurve:Cu,LineCurve:gd,LineCurve3:qp,QuadraticBezierCurve:xd,QuadraticBezierCurve3:$p,SplineCurve:vd});class Yp extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this}}class Dh extends Yp{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gd(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new xd(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new md(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new vd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Cu(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pu extends Dh{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Dh().fromJSON(s))}return this}}function Zp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=_d(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=tm(i,t,o,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Pr(o,r,e,a,c,l,0),r}function _d(i,t,e,n,s){let o;if(s===hm(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=Ih(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=Ih(r/n|0,i[r],i[r+1],o);return o&&Xo(o,o.next)&&(Dr(o),o=o.next),o}function Js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xo(e,e.next)||$e(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pr(i,t,e,n,s,o,r){if(!i)return;!r&&o&&om(i,n,s,o);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(o?Jp(i,n,s,o):Kp(i)){t.push(c.i,i.i,l.i),Dr(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=jp(Js(i),t),Pr(i,t,e,n,s,o,2)):r===2&&Qp(i,t,e,n,s,o):Pr(Js(i),t,e,n,s,o,1);break}}}function Kp(i){const t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,o,r),h=Math.min(a,c,l),d=Math.max(s,o,r),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&dr(s,a,o,c,r,l,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jp(i,t,e,n){const s=i.prev,o=i,r=i.next;if($e(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,d=r.y,f=Math.min(a,c,l),g=Math.min(u,h,d),x=Math.max(a,c,l),m=Math.max(u,h,d),p=Kl(f,g,t,e,n),y=Kl(x,m,t,e,n);let w=i.prevZ,v=i.nextZ;for(;w&&w.z>=p&&v&&v.z<=y;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==r&&dr(a,u,c,h,l,d,w.x,w.y)&&$e(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&dr(a,u,c,h,l,d,v.x,v.y)&&$e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==r&&dr(a,u,c,h,l,d,w.x,w.y)&&$e(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&dr(a,u,c,h,l,d,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Xo(n,s)&&Md(n,e,e.next,s)&&Lr(n,s)&&Lr(s,n)&&(t.push(n.i,e.i,s.i),Dr(e),Dr(e.next),e=i=s),e=e.next}while(e!==i);return Js(e)}function Qp(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&cm(r,a)){let c=wd(r,a);r=Js(r,r.next),c=Js(c,c.next),Pr(r,t,e,n,s,o,0),Pr(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function tm(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=_d(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(am(l))}s.sort(em);for(let o=0;o<s.length;o++)e=nm(s[o],e);return e}function em(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function nm(i,t){const e=im(i,t);if(!e)return t;const n=wd(e,i);return Js(n,n.next),Js(e,e.next)}function im(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(Xo(i,e))return e;do{if(Xo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>o&&(o=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&yd(s<l?n:o,s,c,l,s<l?o:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Lr(e,i)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&sm(r,e)))&&(r=e,u=h)}e=e.next}while(e!==a);return r}function sm(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function om(i,t,e,n){let s=i;do s.z===0&&(s.z=Kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rm(s)}function rm(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function Kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function am(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yd(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function dr(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&yd(i,t,e,n,s,o,r,a)}function cm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lm(i,t)&&(Lr(i,t)&&Lr(t,i)&&um(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Xo(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xo(i,t){return i.x===t.x&&i.y===t.y}function Md(i,t,e,n){const s=ya($e(i,t,e)),o=ya($e(i,t,n)),r=ya($e(e,n,i)),a=ya($e(e,n,t));return!!(s!==o&&r!==a||s===0&&_a(i,e,t)||o===0&&_a(i,n,t)||r===0&&_a(e,i,n)||a===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ya(i){return i>0?1:i<0?-1:0}function lm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function um(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wd(i,t){const e=Jl(i.i,i.x,i.y),n=Jl(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ih(i,t,e,n){const s=Jl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class dm{static triangulate(t,e,n=2){return Zp(t,e,n)}}class Po{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Po.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Uh(t),zh(n,t);let r=t.length;e.forEach(Uh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,zh(n,e[c]);const a=dm.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Uh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ec extends We{constructor(t=new Pu([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:fm;let w,v=!1,A,P,L,N;p&&(w=p.getSpacedPoints(u),v=!0,d=!1,A=p.computeFrenetFrames(u,!1),P=new O,L=new O,N=new O),d||(m=0,f=0,g=0,x=0);const M=a.extractPoints(l);let b=M.shape;const F=M.holes;if(!Po.isClockWise(b)){b=b.reverse();for(let bt=0,_t=F.length;bt<_t;bt++){const xt=F[bt];Po.isClockWise(xt)&&(F[bt]=xt.reverse())}}function et(bt){const xt=10000000000000001e-36;let mt=bt[0];for(let zt=1;zt<=bt.length;zt++){const Pt=zt%bt.length,kt=bt[Pt],ae=kt.x-mt.x,re=kt.y-mt.y,I=ae*ae+re*re,S=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(mt.x),Math.abs(mt.y)),J=xt*S*S;if(I<=J){bt.splice(Pt,1),zt--;continue}mt=kt}}et(b),F.forEach(et);const ot=F.length,st=b;for(let bt=0;bt<ot;bt++){const _t=F[bt];b=b.concat(_t)}function Q(bt,_t,xt){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(_t,xt)}const rt=b.length;function it(bt,_t,xt){let mt,zt,Pt;const kt=bt.x-_t.x,ae=bt.y-_t.y,re=xt.x-bt.x,I=xt.y-bt.y,S=kt*kt+ae*ae,J=kt*I-ae*re;if(Math.abs(J)>Number.EPSILON){const lt=Math.sqrt(S),Tt=Math.sqrt(re*re+I*I),ft=_t.x-ae/lt,jt=_t.y+kt/lt,q=xt.x-I/Tt,tt=xt.y+re/Tt,Z=((q-ft)*I-(tt-jt)*re)/(kt*I-ae*re);mt=ft+kt*Z-bt.x,zt=jt+ae*Z-bt.y;const X=mt*mt+zt*zt;if(X<=2)return new Ft(mt,zt);Pt=Math.sqrt(X/2)}else{let lt=!1;kt>Number.EPSILON?re>Number.EPSILON&&(lt=!0):kt<-Number.EPSILON?re<-Number.EPSILON&&(lt=!0):Math.sign(ae)===Math.sign(I)&&(lt=!0),lt?(mt=-ae,zt=kt,Pt=Math.sqrt(S)):(mt=kt,zt=ae,Pt=Math.sqrt(S/2))}return new Ft(mt/Pt,zt/Pt)}const It=[];for(let bt=0,_t=st.length,xt=_t-1,mt=bt+1;bt<_t;bt++,xt++,mt++)xt===_t&&(xt=0),mt===_t&&(mt=0),It[bt]=it(st[bt],st[xt],st[mt]);const z=[];let ct,Mt=It.concat();for(let bt=0,_t=ot;bt<_t;bt++){const xt=F[bt];ct=[];for(let mt=0,zt=xt.length,Pt=zt-1,kt=mt+1;mt<zt;mt++,Pt++,kt++)Pt===zt&&(Pt=0),kt===zt&&(kt=0),ct[mt]=it(xt[mt],xt[Pt],xt[kt]);z.push(ct),Mt=Mt.concat(ct)}let Wt;if(m===0)Wt=Po.triangulateShape(st,F);else{const bt=[],_t=[];for(let xt=0;xt<m;xt++){const mt=xt/m,zt=f*Math.cos(mt*Math.PI/2),Pt=g*Math.sin(mt*Math.PI/2)+x;for(let kt=0,ae=st.length;kt<ae;kt++){const re=Q(st[kt],It[kt],Pt);Dt(re.x,re.y,-zt),mt===0&&bt.push(re)}for(let kt=0,ae=ot;kt<ae;kt++){const re=F[kt];ct=z[kt];const I=[];for(let S=0,J=re.length;S<J;S++){const lt=Q(re[S],ct[S],Pt);Dt(lt.x,lt.y,-zt),mt===0&&I.push(lt)}mt===0&&_t.push(I)}}Wt=Po.triangulateShape(bt,_t)}const Bt=Wt.length,Ot=g+x;for(let bt=0;bt<rt;bt++){const _t=d?Q(b[bt],Mt[bt],Ot):b[bt];v?(L.copy(A.normals[0]).multiplyScalar(_t.x),P.copy(A.binormals[0]).multiplyScalar(_t.y),N.copy(w[0]).add(L).add(P),Dt(N.x,N.y,N.z)):Dt(_t.x,_t.y,0)}for(let bt=1;bt<=u;bt++)for(let _t=0;_t<rt;_t++){const xt=d?Q(b[_t],Mt[_t],Ot):b[_t];v?(L.copy(A.normals[bt]).multiplyScalar(xt.x),P.copy(A.binormals[bt]).multiplyScalar(xt.y),N.copy(w[bt]).add(L).add(P),Dt(N.x,N.y,N.z)):Dt(xt.x,xt.y,h/u*bt)}for(let bt=m-1;bt>=0;bt--){const _t=bt/m,xt=f*Math.cos(_t*Math.PI/2),mt=g*Math.sin(_t*Math.PI/2)+x;for(let zt=0,Pt=st.length;zt<Pt;zt++){const kt=Q(st[zt],It[zt],mt);Dt(kt.x,kt.y,h+xt)}for(let zt=0,Pt=F.length;zt<Pt;zt++){const kt=F[zt];ct=z[zt];for(let ae=0,re=kt.length;ae<re;ae++){const I=Q(kt[ae],ct[ae],mt);v?Dt(I.x,I.y+w[u-1].y,w[u-1].x+xt):Dt(I.x,I.y,h+xt)}}}j(),ht();function j(){const bt=s.length/3;if(d){let _t=0,xt=rt*_t;for(let mt=0;mt<Bt;mt++){const zt=Wt[mt];Gt(zt[2]+xt,zt[1]+xt,zt[0]+xt)}_t=u+m*2,xt=rt*_t;for(let mt=0;mt<Bt;mt++){const zt=Wt[mt];Gt(zt[0]+xt,zt[1]+xt,zt[2]+xt)}}else{for(let _t=0;_t<Bt;_t++){const xt=Wt[_t];Gt(xt[2],xt[1],xt[0])}for(let _t=0;_t<Bt;_t++){const xt=Wt[_t];Gt(xt[0]+rt*u,xt[1]+rt*u,xt[2]+rt*u)}}n.addGroup(bt,s.length/3-bt,0)}function ht(){const bt=s.length/3;let _t=0;yt(st,_t),_t+=st.length;for(let xt=0,mt=F.length;xt<mt;xt++){const zt=F[xt];yt(zt,_t),_t+=zt.length}n.addGroup(bt,s.length/3-bt,1)}function yt(bt,_t){let xt=bt.length;for(;--xt>=0;){const mt=xt;let zt=xt-1;zt<0&&(zt=bt.length-1);for(let Pt=0,kt=u+m*2;Pt<kt;Pt++){const ae=rt*Pt,re=rt*(Pt+1),I=_t+mt+ae,S=_t+zt+ae,J=_t+zt+re,lt=_t+mt+re;ie(I,S,J,lt)}}}function Dt(bt,_t,xt){c.push(bt),c.push(_t),c.push(xt)}function Gt(bt,_t,xt){me(bt),me(_t),me(xt);const mt=s.length/3,zt=y.generateTopUV(n,s,mt-3,mt-2,mt-1);G(zt[0]),G(zt[1]),G(zt[2])}function ie(bt,_t,xt,mt){me(bt),me(_t),me(mt),me(_t),me(xt),me(mt);const zt=s.length/3,Pt=y.generateSideWallUV(n,s,zt-6,zt-3,zt-2,zt-1);G(Pt[0]),G(Pt[1]),G(Pt[3]),G(Pt[1]),G(Pt[2]),G(Pt[3])}function me(bt){s.push(c[bt*3+0]),s.push(c[bt*3+1]),s.push(c[bt*3+2])}function G(bt){o.push(bt.x),o.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pm(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new ec(n,t.options)}}const fm={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ft(o,r),new Ft(a,c),new Ft(l,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Ft(r,1-c),new Ft(l,1-h),new Ft(d,1-g),new Ft(x,1-p)]:[new Ft(a,1-c),new Ft(u,1-h),new Ft(f,1-g),new Ft(m,1-p)]}};function pm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class si extends Au{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new si(t.radius,t.detail)}}class Rn extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const y=p*d-r;for(let w=0;w<l;w++){const v=w*h-o;g.push(v,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const w=y+l*p,v=y+l*(p+1),A=y+1+l*(p+1),P=y+1+l*p;f.push(w,v,P),f.push(v,A,P)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}class nc extends We{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/s,f=new O,g=new Ft;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=o+m/n*r;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,w=y,v=y+n+1,A=y+n+2,P=y+1;a.push(w,v,P),a.push(v,A,P)}}this.setIndex(a),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Kt extends We{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new O,d=new O,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],w=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const P=A/e;h.x=-t*Math.cos(s+P*o)*Math.sin(r+w*a),h.y=t*Math.cos(r+w*a),h.z=t*Math.sin(s+P*o)*Math.sin(r+w*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(P+v,1-w),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const w=u[p][y+1],v=u[p][y],A=u[p+1][y],P=u[p+1][y+1];(p!==0||r>0)&&f.push(w,v,P),(p!==n-1||c<Math.PI)&&f.push(v,A,P)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class an extends We{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new O,h=new O,d=new O;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(x,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _n extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wa extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mm extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gm extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ic extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xm extends ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qc=new we,Nh=new O,kh=new O;class bd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eu,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fh=new we,hr=new O,$c=new O;class vm extends bd{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),$c.copy(n.position),$c.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($c),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),Fh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh,n.coordinateSystem,n.reversedDepth)}}class Ir extends ic{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sd extends ad{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _m extends bd{constructor(){super(new Sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ym extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new _m}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mm extends ic{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class wm extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Oh(i,t,e,n){const s=bm(n);switch(e){case K0:return i*t;case xu:return i*t/s.components*s.byteLength;case vu:return i*t/s.components*s.byteLength;case j0:return i*t*2/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case J0:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case yu:return i*t*4/s.components*s.byteLength;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case Pi:case q0:return{byteLength:1,components:1};case Er:case $0:case kr:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case Zs:case pu:case Ei:return{byteLength:4,components:1};case Y0:case Z0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=du);function Ed(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Sm(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,bg=`struct PhysicalMaterial {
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
}`,Sg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,d1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E1=`uniform sampler2D t2D;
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`#include <common>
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
}`,L1=`#if DEPTH_PACKING == 3200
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
}`,D1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,k1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,G1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,W1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,q1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define STANDARD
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
}`,K1=`#define TOON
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
}`,J1=`#define TOON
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
}`,j1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Im,batching_vertex:Um,begin_vertex:zm,beginnormal_vertex:Nm,bsdfs:km,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:$m,common:Ym,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:og,envmap_pars_vertex:rg,envmap_physical_pars_fragment:xg,envmap_vertex:ag,fog_vertex:cg,fog_pars_vertex:lg,fog_fragment:ug,fog_pars_fragment:hg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:fg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:vg,lights_toon_pars_fragment:_g,lights_phong_fragment:yg,lights_phong_pars_fragment:Mg,lights_physical_fragment:wg,lights_physical_pars_fragment:bg,lights_fragment_begin:Sg,lights_fragment_maps:Eg,lights_fragment_end:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ig,map_particle_pars_fragment:Ug,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:kg,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:Gg,normal_fragment_begin:Hg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Jg,opaque_fragment:jg,packing:Qg,premultiplied_alpha_fragment:t1,project_vertex:e1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:o1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:a1,shadowmap_vertex:c1,shadowmask_pars_fragment:l1,skinbase_vertex:u1,skinning_pars_vertex:h1,skinning_vertex:d1,skinnormal_vertex:f1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:x1,transmission_fragment:v1,transmission_pars_fragment:_1,uv_pars_fragment:y1,uv_pars_vertex:M1,uv_vertex:w1,worldpos_vertex:b1,background_vert:S1,background_frag:E1,backgroundCube_vert:T1,backgroundCube_frag:A1,cube_vert:C1,cube_frag:R1,depth_vert:P1,depth_frag:L1,distanceRGBA_vert:D1,distanceRGBA_frag:I1,equirect_vert:U1,equirect_frag:z1,linedashed_vert:N1,linedashed_frag:k1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:B1,meshlambert_frag:G1,meshmatcap_vert:H1,meshmatcap_frag:V1,meshnormal_vert:W1,meshnormal_frag:X1,meshphong_vert:q1,meshphong_frag:$1,meshphysical_vert:Y1,meshphysical_frag:Z1,meshtoon_vert:K1,meshtoon_frag:J1,points_vert:j1,points_frag:Q1,shadow_vert:tx,shadow_frag:ex,sprite_vert:nx,sprite_frag:ix},Vt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},yi={basic:{uniforms:Un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Un([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Un([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Un([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Un([Vt.points,Vt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Un([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Un([Vt.common,Vt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Un([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Un([Vt.sprite,Vt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Un([Vt.common,Vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Un([Vt.lights,Vt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};yi.physical={uniforms:Un([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Ma={r:0,b:0,g:0},Ls=new Dn,sx=new we;function ox(i,t,e,n,s,o,r){const a=new Ut(0);let c=o===!0?0:1,l,u,h=null,d=0,f=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function x(w){let v=!1;const A=g(w);A===null?p(a,c):A&&A.isColor&&(p(A,1),v=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===tc)?(u===void 0&&(u=new dt(new on(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Vo(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ls.copy(v.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Ls)),u.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Le,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new dt(new Rn(2,2),new Li({name:"BackgroundMaterial",uniforms:Vo(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Le,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,v){w.getRGB(Ma,rd(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,v,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:x,addToRenderList:m,dispose:y}}function rx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(b,F,Y,et,ot){let st=!1;const Q=h(et,Y,F);o!==Q&&(o=Q,l(o.object)),st=f(b,et,Y,ot),st&&g(b,et,Y,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(st||r)&&(r=!1,v(b,F,Y,et),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,F,Y){const et=Y.wireframe===!0;let ot=n[b.id];ot===void 0&&(ot={},n[b.id]=ot);let st=ot[F.id];st===void 0&&(st={},ot[F.id]=st);let Q=st[et];return Q===void 0&&(Q=d(c()),st[et]=Q),Q}function d(b){const F=[],Y=[],et=[];for(let ot=0;ot<e;ot++)F[ot]=0,Y[ot]=0,et[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:et,object:b,attributes:{},index:null}}function f(b,F,Y,et){const ot=o.attributes,st=F.attributes;let Q=0;const rt=Y.getAttributes();for(const it in rt)if(rt[it].location>=0){const z=ot[it];let ct=st[it];if(ct===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),z===void 0||z.attribute!==ct||ct&&z.data!==ct.data)return!0;Q++}return o.attributesNum!==Q||o.index!==et}function g(b,F,Y,et){const ot={},st=F.attributes;let Q=0;const rt=Y.getAttributes();for(const it in rt)if(rt[it].location>=0){let z=st[it];z===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(z=b.instanceColor));const ct={};ct.attribute=z,z&&z.data&&(ct.data=z.data),ot[it]=ct,Q++}o.attributes=ot,o.attributesNum=Q,o.index=et}function x(){const b=o.newAttributes;for(let F=0,Y=b.length;F<Y;F++)b[F]=0}function m(b){p(b,0)}function p(b,F){const Y=o.newAttributes,et=o.enabledAttributes,ot=o.attributeDivisors;Y[b]=1,et[b]===0&&(i.enableVertexAttribArray(b),et[b]=1),ot[b]!==F&&(i.vertexAttribDivisor(b,F),ot[b]=F)}function y(){const b=o.newAttributes,F=o.enabledAttributes;for(let Y=0,et=F.length;Y<et;Y++)F[Y]!==b[Y]&&(i.disableVertexAttribArray(Y),F[Y]=0)}function w(b,F,Y,et,ot,st,Q){Q===!0?i.vertexAttribIPointer(b,F,Y,ot,st):i.vertexAttribPointer(b,F,Y,et,ot,st)}function v(b,F,Y,et){x();const ot=et.attributes,st=Y.getAttributes(),Q=F.defaultAttributeValues;for(const rt in st){const it=st[rt];if(it.location>=0){let It=ot[rt];if(It===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(It=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(It=b.instanceColor)),It!==void 0){const z=It.normalized,ct=It.itemSize,Mt=t.get(It);if(Mt===void 0)continue;const Wt=Mt.buffer,Bt=Mt.type,Ot=Mt.bytesPerElement,j=Bt===i.INT||Bt===i.UNSIGNED_INT||It.gpuType===pu;if(It.isInterleavedBufferAttribute){const ht=It.data,yt=ht.stride,Dt=It.offset;if(ht.isInstancedInterleavedBuffer){for(let Gt=0;Gt<it.locationSize;Gt++)p(it.location+Gt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Gt=0;Gt<it.locationSize;Gt++)m(it.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Gt=0;Gt<it.locationSize;Gt++)w(it.location+Gt,ct/it.locationSize,Bt,z,yt*Ot,(Dt+ct/it.locationSize*Gt)*Ot,j)}else{if(It.isInstancedBufferAttribute){for(let ht=0;ht<it.locationSize;ht++)p(it.location+ht,It.meshPerAttribute);b.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let ht=0;ht<it.locationSize;ht++)m(it.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ht=0;ht<it.locationSize;ht++)w(it.location+ht,ct/it.locationSize,Bt,z,ct*Ot,ct/it.locationSize*ht*Ot,j)}}else if(Q!==void 0){const z=Q[rt];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(it.location,z);break;case 3:i.vertexAttrib3fv(it.location,z);break;case 4:i.vertexAttrib4fv(it.location,z);break;default:i.vertexAttrib1fv(it.location,z)}}}}y()}function A(){N();for(const b in n){const F=n[b];for(const Y in F){const et=F[Y];for(const ot in et)u(et[ot].object),delete et[ot];delete F[Y]}delete n[b]}}function P(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const Y in F){const et=F[Y];for(const ot in et)u(et[ot].object),delete et[ot];delete F[Y]}delete n[b.id]}function L(b){for(const F in n){const Y=n[F];if(Y[b.id]===void 0)continue;const et=Y[b.id];for(const ot in et)u(et[ot].object),delete et[ot];delete Y[b.id]}}function N(){M(),r=!0,o!==s&&(o=s,l(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ax(i,t,e){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function cx(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==mi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const N=L===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Pi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ei&&!N)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:A,maxSamples:P}}function lx(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ks,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||o&&!m)o?u(null):l();else{const y=o?0:n,w=y*4;let v=p.clippingState||null;c.value=v,v=u(g,d,w,f);for(let A=0;A!==w;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=f;w!==x;++w,v+=4)r.copy(h[w]).applyMatrix4(y,a),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ux(i){let t=new WeakMap;function e(r,a){return a===Na?r.mapping=Oo:a===ml&&(r.mapping=Bo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Na||a===ml)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Tp(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Lo=4,Bh=[.125,.215,.35,.446,.526,.582],Bs=20,Yc=new Sd,Gh=new Ut;let Zc=null,Kc=0,Jc=0,jc=!1;const Fs=(1+Math.sqrt(5))/2,Ao=1/Fs,Hh=[new O(-Fs,Ao,0),new O(Fs,Ao,0),new O(-Ao,0,Fs),new O(Ao,0,Fs),new O(0,Fs,-Ao),new O(0,Fs,Ao),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],hx=new O;class jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=hx}=o;Zc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,Kc,Jc),this._renderer.xr.enabled=jc,t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oo||t.mapping===Bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:kr,format:mi,colorSpace:Ho,depthBuffer:!1},s=Vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dx(o)),this._blurMaterial=fx(o,t,e)}return s}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,s,o){const c=new qn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Gh),h.toneMapping=vs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const x=new fn({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new dt(new on,x);let p=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Gh),p=!0);for(let w=0;w<6;w++){const v=w%3;v===0?(c.up.set(0,l[w],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[w],o.y,o.z)):v===1?(c.up.set(0,0,l[w]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[w],o.z)):(c.up.set(0,l[w],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[w]));const A=this._cubeSize;wa(s,v*A,w>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Oo||t.mapping===Bo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new dt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;wa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Yc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Hh[(s-o-1)%Hh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new dt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Bs-1),x=o/g,m=isFinite(o)?1+Math.floor(u*x):Bs;m>Bs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);const p=[];let y=0;for(let L=0;L<Bs;++L){const N=L/x,M=Math.exp(-N*N/2);p.push(M),L===0?y+=M:L<m&&(y+=2*M)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const v=this._sizeLods[s],A=3*v*(s>w-Lo?s-w+Lo:0),P=4*(this._cubeSize-v);wa(e,A,P,3*v,2*v),c.setRenderTarget(e),c.render(h,Yc)}}function dx(i){const t=[],e=[],n=[];let s=i;const o=i-Lo+1+Bh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Lo?c=Bh[r-i+Lo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),w=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let P=0;P<f;P++){const L=P%3*2/3-1,N=P>2?0:-1,M=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];y.set(M,x*g*P),w.set(d,m*g*P);const b=[P,P,P,P,P,P];v.set(b,p*g*P)}const A=new We;A.setAttribute("position",new qe(y,x)),A.setAttribute("uv",new qe(w,m)),A.setAttribute("faceIndex",new qe(v,p)),t.push(A),s>Lo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vh(i,t,e){const n=new Ks(i,t,e);return n.texture.mapping=tc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fx(i,t,e){const n=new Float32Array(Bs),s=new O(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Wh(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Xh(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function px(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Na||c===ml,u=c===Oo||c===Bo;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new jl(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new jl(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function mx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,t,e,n){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let w=0,v=y.length;w<v;w+=3){const A=y[w+0],P=y[w+1],L=y[w+2];d.push(A,P,P,L,L,A)}}else if(g!==void 0){const y=g.array;x=g.version;for(let w=0,v=y.length/3-1;w<v;w+=3){const A=w+0,P=w+1,L=w+2;d.push(A,P,P,L,L,A)}}else return;const m=new(td(d)?od:sd)(d,1);m.version=x;const p=o.get(h);p&&t.remove(p),o.set(h,m)}function u(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function xx(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function vx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,t,e){const n=new WeakMap,s=new ze;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let b=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const L=new Float32Array(A*P*4*h),N=new ed(L,A,P,h);N.type=Ei,N.needsUpdate=!0;const M=v*4;for(let F=0;F<h;F++){const Y=p[F],et=y[F],ot=w[F],st=A*P*4*F;for(let Q=0;Q<Y.count;Q++){const rt=Q*M;g===!0&&(s.fromBufferAttribute(Y,Q),L[st+rt+0]=s.x,L[st+rt+1]=s.y,L[st+rt+2]=s.z,L[st+rt+3]=0),x===!0&&(s.fromBufferAttribute(et,Q),L[st+rt+4]=s.x,L[st+rt+5]=s.y,L[st+rt+6]=s.z,L[st+rt+7]=0),m===!0&&(s.fromBufferAttribute(ot,Q),L[st+rt+8]=s.x,L[st+rt+9]=s.y,L[st+rt+10]=s.z,L[st+rt+11]=ot.itemSize===4?s.w:1)}}d={count:h,texture:N,size:new Ft(A,P)},n.set(a,d),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function yx(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Td=new Pn,qh=new dd(1,1),Ad=new ed,Cd=new lp,Rd=new cd,$h=[],Yh=[],Zh=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function Zo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=$h[s];if(o===void 0&&(o=new Float32Array(s),$h[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Ex(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),ln(e,n)}}function Tx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),ln(e,n)}}function Ax(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),ln(e,n)}}function Cx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function Dx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(qh.compareFunction=Q0,o=qh):o=Td,e.setTexture2D(t||o,s)}function kx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cd,s)}function Fx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rd,s)}function Ox(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function Bx(i){switch(i){case 5126:return Mx;case 35664:return wx;case 35665:return bx;case 35666:return Sx;case 35674:return Ex;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Ix;case 36295:return Ux;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function Gx(i,t){i.uniform1fv(this.addr,t)}function Hx(i,t){const e=Zo(t,this.size,2);i.uniform2fv(this.addr,e)}function Vx(i,t){const e=Zo(t,this.size,3);i.uniform3fv(this.addr,e)}function Wx(i,t){const e=Zo(t,this.size,4);i.uniform4fv(this.addr,e)}function Xx(i,t){const e=Zo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qx(i,t){const e=Zo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $x(i,t){const e=Zo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yx(i,t){i.uniform1iv(this.addr,t)}function Zx(i,t){i.uniform2iv(this.addr,t)}function Kx(i,t){i.uniform3iv(this.addr,t)}function Jx(i,t){i.uniform4iv(this.addr,t)}function jx(i,t){i.uniform1uiv(this.addr,t)}function Qx(i,t){i.uniform2uiv(this.addr,t)}function tv(i,t){i.uniform3uiv(this.addr,t)}function ev(i,t){i.uniform4uiv(this.addr,t)}function nv(i,t,e){const n=this.cache,s=t.length,o=sc(e,s);cn(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Td,o[r])}function iv(i,t,e){const n=this.cache,s=t.length,o=sc(e,s);cn(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Cd,o[r])}function sv(i,t,e){const n=this.cache,s=t.length,o=sc(e,s);cn(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Rd,o[r])}function ov(i,t,e){const n=this.cache,s=t.length,o=sc(e,s);cn(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ad,o[r])}function rv(i){switch(i){case 5126:return Gx;case 35664:return Hx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return $x;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Kx;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Qx;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return ov}}class av{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}}class cv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rv(e.type)}}class lv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Qc=/(\w+)(\])?(\[|\.)?/g;function jh(i,t){i.seq.push(t),i.map[t.id]=t}function uv(i,t,e){const n=i.name,s=n.length;for(Qc.lastIndex=0;;){const o=Qc.exec(n),r=Qc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){jh(e,l===void 0?new av(a,i,t):new cv(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new lv(a),jh(e,h)),e=h}}}class Da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);uv(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Qh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const hv=37297;let dv=0;function fv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const t0=new ve;function pv(i){Ee._getMatrix(t0,Ee.workingColorSpace,i);const t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function e0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+fv(i.getShaderSource(t),a)}else return o}function mv(i,t){const e=pv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gv(i,t){let e;switch(t){case Ff:e="Linear";break;case Of:e="Reinhard";break;case Bf:e="Cineon";break;case W0:e="ACESFilmic";break;case Hf:e="AgX";break;case Vf:e="Neutral";break;case Gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ba=new O;function xv(){Ee.getLuminanceCoefficients(ba);const i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function _v(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function fr(i){return i!==""}function n0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function i0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(Mv,bv)}const wv=new Map;function bv(i,t){let e=_e[t];if(e===void 0){const n=wv.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(i){return i.replace(Sv,Ev)}function Ev(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function o0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Tv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===H0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===V0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Av(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oo:case Bo:t="ENVMAP_TYPE_CUBE";break;case tc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bo&&(t="ENVMAP_MODE_REFRACTION"),t}function Rv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fu:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case kf:t="ENVMAP_BLENDING_ADD";break}return t}function Pv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Tv(e),l=Av(e),u=Cv(e),h=Rv(e),d=Pv(e),f=vv(e),g=_v(o),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(m=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vs?"#define TONE_MAPPING":"",e.toneMapping!==vs?_e.tonemapping_pars_fragment:"",e.toneMapping!==vs?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,mv("linearToOutputTexel",e.outputColorSpace),xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),r=Ql(r),r=n0(r,e),r=i0(r,e),a=Ql(a),a=n0(a,e),a=i0(a,e),r=s0(r),a=s0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=y+m+r,v=y+p+a,A=Qh(s,s.VERTEX_SHADER,w),P=Qh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(F){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(x)||"",et=s.getShaderInfoLog(A)||"",ot=s.getShaderInfoLog(P)||"",st=Y.trim(),Q=et.trim(),rt=ot.trim();let it=!0,It=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,P);else{const z=e0(s,A,"vertex"),ct=e0(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+z+`
`+ct)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(Q===""||rt==="")&&(It=!1);It&&(F.diagnostics={runnable:it,programLog:st,vertexShader:{log:Q,prefix:m},fragmentShader:{log:rt,prefix:p}})}s.deleteShader(A),s.deleteShader(P),N=new Da(s,x),M=yv(s,x)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,hv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=P,this}let Dv=0;class Iv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Uv(t),e.set(t,n)),n}}class Uv{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}}function zv(i,t,e,n,s,o,r){const a=new nd,c=new Iv,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,F,Y,et){const ot=Y.fog,st=et.geometry,Q=M.isMeshStandardMaterial?Y.environment:null,rt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Q),it=rt&&rt.mapping===tc?rt.image.height:null,It=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const z=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ct=z!==void 0?z.length:0;let Mt=0;st.morphAttributes.position!==void 0&&(Mt=1),st.morphAttributes.normal!==void 0&&(Mt=2),st.morphAttributes.color!==void 0&&(Mt=3);let Wt,Bt,Ot,j;if(It){const be=yi[It];Wt=be.vertexShader,Bt=be.fragmentShader}else Wt=M.vertexShader,Bt=M.fragmentShader,c.update(M),Ot=c.getVertexShaderID(M),j=c.getFragmentShaderID(M);const ht=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Dt=et.isInstancedMesh===!0,Gt=et.isBatchedMesh===!0,ie=!!M.map,me=!!M.matcap,G=!!rt,bt=!!M.aoMap,_t=!!M.lightMap,xt=!!M.bumpMap,mt=!!M.normalMap,zt=!!M.displacementMap,Pt=!!M.emissiveMap,kt=!!M.metalnessMap,ae=!!M.roughnessMap,re=M.anisotropy>0,I=M.clearcoat>0,S=M.dispersion>0,J=M.iridescence>0,lt=M.sheen>0,Tt=M.transmission>0,ft=re&&!!M.anisotropyMap,jt=I&&!!M.clearcoatMap,q=I&&!!M.clearcoatNormalMap,tt=I&&!!M.clearcoatRoughnessMap,Z=J&&!!M.iridescenceMap,X=J&&!!M.iridescenceThicknessMap,K=lt&&!!M.sheenColorMap,pt=lt&&!!M.sheenRoughnessMap,Et=!!M.specularMap,vt=!!M.specularColorMap,Yt=!!M.specularIntensityMap,H=Tt&&!!M.transmissionMap,St=Tt&&!!M.thicknessMap,Rt=!!M.gradientMap,Zt=!!M.alphaMap,Lt=M.alphaTest>0,At=!!M.alphaHash,Qt=!!M.extensions;let ue=vs;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ue=i.toneMapping);const Pe={shaderID:It,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:Bt,defines:M.defines,customVertexShaderID:Ot,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&et._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&et.instanceColor!==null,instancingMorph:Dt&&et.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ho,alphaToCoverage:!!M.alphaToCoverage,map:ie,matcap:me,envMap:G,envMapMode:G&&rt.mapping,envMapCubeUVHeight:it,aoMap:bt,lightMap:_t,bumpMap:xt,normalMap:mt,displacementMap:d&&zt,emissiveMap:Pt,normalMapObjectSpace:mt&&M.normalMapType===$f,normalMapTangentSpace:mt&&M.normalMapType===Mu,metalnessMap:kt,roughnessMap:ae,anisotropy:re,anisotropyMap:ft,clearcoat:I,clearcoatMap:jt,clearcoatNormalMap:q,clearcoatRoughnessMap:tt,dispersion:S,iridescence:J,iridescenceMap:Z,iridescenceThicknessMap:X,sheen:lt,sheenColorMap:K,sheenRoughnessMap:pt,specularMap:Et,specularColorMap:vt,specularIntensityMap:Yt,transmission:Tt,transmissionMap:H,thicknessMap:St,gradientMap:Rt,opaque:M.transparent===!1&&M.blending===Uo&&M.alphaToCoverage===!1,alphaMap:Zt,alphaTest:Lt,alphaHash:At,combine:M.combine,mapUv:ie&&x(M.map.channel),aoMapUv:bt&&x(M.aoMap.channel),lightMapUv:_t&&x(M.lightMap.channel),bumpMapUv:xt&&x(M.bumpMap.channel),normalMapUv:mt&&x(M.normalMap.channel),displacementMapUv:zt&&x(M.displacementMap.channel),emissiveMapUv:Pt&&x(M.emissiveMap.channel),metalnessMapUv:kt&&x(M.metalnessMap.channel),roughnessMapUv:ae&&x(M.roughnessMap.channel),anisotropyMapUv:ft&&x(M.anisotropyMap.channel),clearcoatMapUv:jt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:q&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:K&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(M.sheenRoughnessMap.channel),specularMapUv:Et&&x(M.specularMap.channel),specularColorMapUv:vt&&x(M.specularColorMap.channel),specularIntensityMapUv:Yt&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:St&&x(M.thicknessMap.channel),alphaMapUv:Zt&&x(M.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(mt||re),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!st.attributes.uv&&(ie||Zt),fog:!!ot,useFog:M.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:et.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ie&&M.map.isVideoTexture===!0&&Ee.getTransfer(M.map.colorSpace)===Le,decodeVideoTextureEmissive:Pt&&M.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(M.emissiveMap.colorSpace)===Le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Oe,flipSided:M.side===Fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&M.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const F in M.defines)b.push(F),b.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(y(b,M),w(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function w(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const b=g[M.type];let F;if(b){const Y=yi[b];F=wp.clone(Y.uniforms)}else F=M.uniforms;return F}function A(M,b){let F;for(let Y=0,et=u.length;Y<et;Y++){const ot=u[Y];if(ot.cacheKey===b){F=ot,++F.usedTimes;break}}return F===void 0&&(F=new Lv(i,b,M,o),u.push(F)),F}function P(M){if(--M.usedTimes===0){const b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function L(M){c.remove(M)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:P,releaseShaderCache:L,programs:u,dispose:N}}function Nv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function r0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function a0(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,d,f,g,x,m){const p=r(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,g,x,m){const p=r(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||kv),n.length>1&&n.sort(d||r0),s.length>1&&s.sort(d||r0)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function Fv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new a0,i.set(n,[r])):s>=o.length?(r=new a0,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ov(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ut};break;case"SpotLight":e={position:new O,direction:new O,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Bv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gv=0;function Hv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vv(i){const t=new Ov,e=Bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const s=new O,o=new we,r=new we;function a(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,w=0,v=0,A=0,P=0,L=0;l.sort(Hv);for(let M=0,b=l.length;M<b;M++){const F=l[M],Y=F.color,et=F.intensity,ot=F.distance,st=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=Y.r*et,h+=Y.g*et,d+=Y.b*et;else if(F.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(F.sh.coefficients[Q],et);L++}else if(F.isDirectionalLight){const Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const rt=F.shadow,it=e.get(F);it.shadowIntensity=rt.intensity,it.shadowBias=rt.bias,it.shadowNormalBias=rt.normalBias,it.shadowRadius=rt.radius,it.shadowMapSize=rt.mapSize,n.directionalShadow[f]=it,n.directionalShadowMap[f]=st,n.directionalShadowMatrix[f]=F.shadow.matrix,y++}n.directional[f]=Q,f++}else if(F.isSpotLight){const Q=t.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(Y).multiplyScalar(et),Q.distance=ot,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,n.spot[x]=Q;const rt=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,rt.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[x]=rt.matrix,F.castShadow){const it=e.get(F);it.shadowIntensity=rt.intensity,it.shadowBias=rt.bias,it.shadowNormalBias=rt.normalBias,it.shadowRadius=rt.radius,it.shadowMapSize=rt.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=st,v++}x++}else if(F.isRectAreaLight){const Q=t.get(F);Q.color.copy(Y).multiplyScalar(et),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=Q,m++}else if(F.isPointLight){const Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){const rt=F.shadow,it=e.get(F);it.shadowIntensity=rt.intensity,it.shadowBias=rt.bias,it.shadowNormalBias=rt.normalBias,it.shadowRadius=rt.radius,it.shadowMapSize=rt.mapSize,it.shadowCameraNear=rt.camera.near,it.shadowCameraFar=rt.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=F.shadow.matrix,w++}n.point[g]=Q,g++}else if(F.isHemisphereLight){const Q=t.get(F);Q.skyColor.copy(F.color).multiplyScalar(et),Q.groundColor.copy(F.groundColor).multiplyScalar(et),n.hemi[p]=Q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==y||N.numPointShadows!==w||N.numSpotShadows!==v||N.numSpotMaps!==A||N.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,N.directionalLength=f,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=y,N.numPointShadows=w,N.numSpotShadows=v,N.numSpotMaps=A,N.numLightProbes=L,n.version=Gv++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const w=l[p];if(w.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(w.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(w.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(w.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function c0(i){const t=new Vv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Wv(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new c0(i),t.set(s,[a])):o>=r.length?(a=new c0(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function $v(i,t,e){let n=new Eu;const s=new Ft,o=new Ft,r=new ze,a=new mm({depthPacking:qf}),c=new gm,l={},u=e.maxTextureSize,h={[Zi]:Fn,[Fn]:Zi,[Oe]:Oe},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new We;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=H0;let p=this.type;this.render=function(P,L,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(xs),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const et=p!==Wi&&this.type===Wi,ot=p===Wi&&this.type!==Wi;for(let st=0,Q=P.length;st<Q;st++){const rt=P[st],it=rt.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);const It=it.getFrameExtents();if(s.multiply(It),o.copy(it.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/It.x),s.x=o.x*It.x,it.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/It.y),s.y=o.y*It.y,it.mapSize.y=o.y)),it.map===null||et===!0||ot===!0){const ct=this.type!==Wi?{minFilter:Yn,magFilter:Yn}:{};it.map!==null&&it.map.dispose(),it.map=new Ks(s.x,s.y,ct),it.map.texture.name=rt.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();const z=it.getViewportCount();for(let ct=0;ct<z;ct++){const Mt=it.getViewport(ct);r.set(o.x*Mt.x,o.y*Mt.y,o.x*Mt.z,o.y*Mt.w),Y.viewport(r),it.updateMatrices(rt,ct),n=it.getFrustum(),v(L,N,it.camera,rt,this.type)}it.isPointLightShadow!==!0&&this.type===Wi&&y(it,N),it.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,F)};function y(P,L){const N=t.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ks(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,N,d,x,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,N,f,x,null)}function w(P,L,N,M){let b=null;const F=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(F!==void 0)b=F;else if(b=N.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const Y=b.uuid,et=L.uuid;let ot=l[Y];ot===void 0&&(ot={},l[Y]=ot);let st=ot[et];st===void 0&&(st=b.clone(),ot[et]=st,L.addEventListener("dispose",A)),b=st}if(b.visible=L.visible,b.wireframe=L.wireframe,M===Wi?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:h[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const Y=i.properties.get(b);Y.light=N}return b}function v(P,L,N,M,b){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Wi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const et=t.update(P),ot=P.material;if(Array.isArray(ot)){const st=et.groups;for(let Q=0,rt=st.length;Q<rt;Q++){const it=st[Q],It=ot[it.materialIndex];if(It&&It.visible){const z=w(P,It,M,b);P.onBeforeShadow(i,P,L,N,et,z,it),i.renderBufferDirect(N,null,et,z,P,it),P.onAfterShadow(i,P,L,N,et,z,it)}}}else if(ot.visible){const st=w(P,ot,M,b);P.onBeforeShadow(i,P,L,N,et,st,null),i.renderBufferDirect(N,null,et,st,P,null),P.onAfterShadow(i,P,L,N,et,st,null)}}const Y=P.children;for(let et=0,ot=Y.length;et<ot;et++)v(Y[et],L,N,M,b)}function A(P){P.target.removeEventListener("dispose",A);for(const N in l){const M=l[N],b=P.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const Yv={[cl]:ll,[ul]:fl,[hl]:pl,[Fo]:dl,[ll]:cl,[fl]:ul,[pl]:hl,[dl]:Fo};function Zv(i,t){function e(){let H=!1;const St=new ze;let Rt=null;const Zt=new ze(0,0,0,0);return{setMask:function(Lt){Rt!==Lt&&!H&&(i.colorMask(Lt,Lt,Lt,Lt),Rt=Lt)},setLocked:function(Lt){H=Lt},setClear:function(Lt,At,Qt,ue,Pe){Pe===!0&&(Lt*=ue,At*=ue,Qt*=ue),St.set(Lt,At,Qt,ue),Zt.equals(St)===!1&&(i.clearColor(Lt,At,Qt,ue),Zt.copy(St))},reset:function(){H=!1,Rt=null,Zt.set(-1,0,0,0)}}}function n(){let H=!1,St=!1,Rt=null,Zt=null,Lt=null;return{setReversed:function(At){if(St!==At){const Qt=t.get("EXT_clip_control");At?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),St=At;const ue=Lt;Lt=null,this.setClear(ue)}},getReversed:function(){return St},setTest:function(At){At?ht(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(At){Rt!==At&&!H&&(i.depthMask(At),Rt=At)},setFunc:function(At){if(St&&(At=Yv[At]),Zt!==At){switch(At){case cl:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Fo:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Zt=At}},setLocked:function(At){H=At},setClear:function(At){Lt!==At&&(St&&(At=1-At),i.clearDepth(At),Lt=At)},reset:function(){H=!1,Rt=null,Zt=null,Lt=null,St=!1}}}function s(){let H=!1,St=null,Rt=null,Zt=null,Lt=null,At=null,Qt=null,ue=null,Pe=null;return{setTest:function(be){H||(be?ht(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(be){St!==be&&!H&&(i.stencilMask(be),St=be)},setFunc:function(be,jn,Qn){(Rt!==be||Zt!==jn||Lt!==Qn)&&(i.stencilFunc(be,jn,Qn),Rt=be,Zt=jn,Lt=Qn)},setOp:function(be,jn,Qn){(At!==be||Qt!==jn||ue!==Qn)&&(i.stencilOp(be,jn,Qn),At=be,Qt=jn,ue=Qn)},setLocked:function(be){H=be},setClear:function(be){Pe!==be&&(i.clearStencil(be),Pe=be)},reset:function(){H=!1,St=null,Rt=null,Zt=null,Lt=null,At=null,Qt=null,ue=null,Pe=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,w=null,v=null,A=null,P=null,L=new Ut(0,0,0),N=0,M=!1,b=null,F=null,Y=null,et=null,ot=null;const st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,rt=0;const it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(it)[1]),Q=rt>=1):it.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Q=rt>=2);let It=null,z={};const ct=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),Wt=new ze().fromArray(ct),Bt=new ze().fromArray(Mt);function Ot(H,St,Rt,Zt){const Lt=new Uint8Array(4),At=i.createTexture();i.bindTexture(H,At),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<Rt;Qt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Zt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(St+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return At}const j={};j[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),r.setFunc(Fo),xt(!1),mt(Qu),ht(i.CULL_FACE),bt(xs);function ht(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function yt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Dt(H,St){return h[H]!==St?(i.bindFramebuffer(H,St),h[H]=St,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=St),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Gt(H,St){let Rt=f,Zt=!1;if(H){Rt=d.get(St),Rt===void 0&&(Rt=[],d.set(St,Rt));const Lt=H.textures;if(Rt.length!==Lt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Qt=Lt.length;At<Qt;At++)Rt[At]=i.COLOR_ATTACHMENT0+At;Rt.length=Lt.length,Zt=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Zt=!0);Zt&&i.drawBuffers(Rt)}function ie(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const me={[Os]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};me[Mf]=i.MIN,me[wf]=i.MAX;const G={[bf]:i.ZERO,[Sf]:i.ONE,[Ef]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Uf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(H,St,Rt,Zt,Lt,At,Qt,ue,Pe,be){if(H===xs){x===!0&&(yt(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),H!==vf){if(H!==m||be!==M){if((p!==Os||v!==Os)&&(i.blendEquation(i.FUNC_ADD),p=Os,v=Os),be)switch(H){case Uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case za:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,w=null,A=null,P=null,L.set(0,0,0),N=0,m=H,M=be}return}Lt=Lt||St,At=At||Rt,Qt=Qt||Zt,(St!==p||Lt!==v)&&(i.blendEquationSeparate(me[St],me[Lt]),p=St,v=Lt),(Rt!==y||Zt!==w||At!==A||Qt!==P)&&(i.blendFuncSeparate(G[Rt],G[Zt],G[At],G[Qt]),y=Rt,w=Zt,A=At,P=Qt),(ue.equals(L)===!1||Pe!==N)&&(i.blendColor(ue.r,ue.g,ue.b,Pe),L.copy(ue),N=Pe),m=H,M=!1}function _t(H,St){H.side===Oe?yt(i.CULL_FACE):ht(i.CULL_FACE);let Rt=H.side===Fn;St&&(Rt=!Rt),xt(Rt),H.blending===Uo&&H.transparent===!1?bt(xs):bt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);const Zt=H.stencilWrite;a.setTest(Zt),Zt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Pt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function mt(H){H!==gf?(ht(i.CULL_FACE),H!==F&&(H===Qu?i.cullFace(i.BACK):H===xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),F=H}function zt(H){H!==Y&&(Q&&i.lineWidth(H),Y=H)}function Pt(H,St,Rt){H?(ht(i.POLYGON_OFFSET_FILL),(et!==St||ot!==Rt)&&(i.polygonOffset(St,Rt),et=St,ot=Rt)):yt(i.POLYGON_OFFSET_FILL)}function kt(H){H?ht(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function ae(H){H===void 0&&(H=i.TEXTURE0+st-1),It!==H&&(i.activeTexture(H),It=H)}function re(H,St,Rt){Rt===void 0&&(It===null?Rt=i.TEXTURE0+st-1:Rt=It);let Zt=z[Rt];Zt===void 0&&(Zt={type:void 0,texture:void 0},z[Rt]=Zt),(Zt.type!==H||Zt.texture!==St)&&(It!==Rt&&(i.activeTexture(Rt),It=Rt),i.bindTexture(H,St||j[H]),Zt.type=H,Zt.texture=St)}function I(){const H=z[It];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(H){Wt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Wt.copy(H))}function pt(H){Bt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Bt.copy(H))}function Et(H,St){let Rt=l.get(St);Rt===void 0&&(Rt=new WeakMap,l.set(St,Rt));let Zt=Rt.get(H);Zt===void 0&&(Zt=i.getUniformBlockIndex(St,H.name),Rt.set(H,Zt))}function vt(H,St){const Zt=l.get(St).get(H);c.get(St)!==Zt&&(i.uniformBlockBinding(St,Zt,H.__bindingPointIndex),c.set(St,Zt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},It=null,z={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,w=null,v=null,A=null,P=null,L=new Ut(0,0,0),N=0,M=!1,b=null,F=null,Y=null,et=null,ot=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ht,disable:yt,bindFramebuffer:Dt,drawBuffers:Gt,useProgram:ie,setBlending:bt,setMaterial:_t,setFlipSided:xt,setCullFace:mt,setLineWidth:zt,setPolygonOffset:Pt,setScissorTest:kt,activeTexture:ae,bindTexture:re,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:J,texImage2D:Z,texImage3D:X,updateUBOMapping:Et,uniformBlockBinding:vt,texStorage2D:q,texStorage3D:tt,texSubImage2D:lt,texSubImage3D:Tt,compressedTexSubImage2D:ft,compressedTexSubImage3D:jt,scissor:K,viewport:pt,reset:Yt}}function Kv(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):Oa("canvas")}function x(I,S,J){let lt=1;const Tt=re(I);if((Tt.width>J||Tt.height>J)&&(lt=J/Math.max(Tt.width,Tt.height)),lt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ft=Math.floor(lt*Tt.width),jt=Math.floor(lt*Tt.height);h===void 0&&(h=g(ft,jt));const q=S?g(ft,jt):h;return q.width=ft,q.height=jt,q.getContext("2d").drawImage(I,0,0,ft,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+ft+"x"+jt+")."),q}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,S,J,lt,Tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ft=S;if(S===i.RED&&(J===i.FLOAT&&(ft=i.R32F),J===i.HALF_FLOAT&&(ft=i.R16F),J===i.UNSIGNED_BYTE&&(ft=i.R8)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.R8UI),J===i.UNSIGNED_SHORT&&(ft=i.R16UI),J===i.UNSIGNED_INT&&(ft=i.R32UI),J===i.BYTE&&(ft=i.R8I),J===i.SHORT&&(ft=i.R16I),J===i.INT&&(ft=i.R32I)),S===i.RG&&(J===i.FLOAT&&(ft=i.RG32F),J===i.HALF_FLOAT&&(ft=i.RG16F),J===i.UNSIGNED_BYTE&&(ft=i.RG8)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.RG8UI),J===i.UNSIGNED_SHORT&&(ft=i.RG16UI),J===i.UNSIGNED_INT&&(ft=i.RG32UI),J===i.BYTE&&(ft=i.RG8I),J===i.SHORT&&(ft=i.RG16I),J===i.INT&&(ft=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),J===i.UNSIGNED_INT&&(ft=i.RGB32UI),J===i.BYTE&&(ft=i.RGB8I),J===i.SHORT&&(ft=i.RGB16I),J===i.INT&&(ft=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),J===i.UNSIGNED_INT&&(ft=i.RGBA32UI),J===i.BYTE&&(ft=i.RGBA8I),J===i.SHORT&&(ft=i.RGBA16I),J===i.INT&&(ft=i.RGBA32I)),S===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),S===i.RGBA){const jt=Tt?ka:Ee.getTransfer(lt);J===i.FLOAT&&(ft=i.RGBA32F),J===i.HALF_FLOAT&&(ft=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ft=jt===Le?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(I,S){let J;return I?S===null||S===Zs||S===Tr?J=i.DEPTH24_STENCIL8:S===Ei?J=i.DEPTH32F_STENCIL8:S===Er&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zs||S===Tr?J=i.DEPTH_COMPONENT24:S===Ei?J=i.DEPTH_COMPONENT32F:S===Er&&(J=i.DEPTH_COMPONENT16),J}function A(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yn&&I.minFilter!==ii?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function P(I){const S=I.target;S.removeEventListener("dispose",P),N(S),S.isVideoTexture&&u.delete(S)}function L(I){const S=I.target;S.removeEventListener("dispose",L),b(S)}function N(I){const S=n.get(I);if(S.__webglInit===void 0)return;const J=I.source,lt=d.get(J);if(lt){const Tt=lt[S.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&M(I),Object.keys(lt).length===0&&d.delete(J)}n.remove(I)}function M(I){const S=n.get(I);i.deleteTexture(S.__webglTexture);const J=I.source,lt=d.get(J);delete lt[S.__cacheKey],r.memory.textures--}function b(I){const S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let Tt=0;Tt<S.__webglFramebuffer[lt].length;Tt++)i.deleteFramebuffer(S.__webglFramebuffer[lt][Tt]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const J=I.textures;for(let lt=0,Tt=J.length;lt<Tt;lt++){const ft=n.get(J[lt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),r.memory.textures--),n.remove(J[lt])}n.remove(I)}let F=0;function Y(){F=0}function et(){const I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function ot(I){const S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function st(I,S){const J=n.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){const lt=I.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(J,I,S);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function Q(I,S){const J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){j(J,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function rt(I,S){const J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){j(J,I,S);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function it(I,S){const J=n.get(I);if(I.version>0&&J.__version!==I.version){ht(J,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}const It={[Go]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},z={[Yn]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[gc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},ct={[Yf]:i.NEVER,[tp]:i.ALWAYS,[Zf]:i.LESS,[Q0]:i.LEQUAL,[Kf]:i.EQUAL,[Qf]:i.GEQUAL,[Jf]:i.GREATER,[jf]:i.NOTEQUAL};function Mt(I,S){if(S.type===Ei&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ii||S.magFilter===gc||S.magFilter===Xr||S.magFilter===ds||S.minFilter===ii||S.minFilter===gc||S.minFilter===Xr||S.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,It[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,It[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,It[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,z[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,z[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Yn||S.minFilter!==Xr&&S.minFilter!==ds||S.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(I,S){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",P));const lt=S.source;let Tt=d.get(lt);Tt===void 0&&(Tt={},d.set(lt,Tt));const ft=ot(S);if(ft!==I.__cacheKey){Tt[ft]===void 0&&(Tt[ft]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),Tt[ft].usedTimes++;const jt=Tt[I.__cacheKey];jt!==void 0&&(Tt[I.__cacheKey].usedTimes--,jt.usedTimes===0&&M(S)),I.__cacheKey=ft,I.__webglTexture=Tt[ft].texture}return J}function Bt(I,S,J){return Math.floor(Math.floor(I/J)/S)}function Ot(I,S,J,lt){const ft=I.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,J,lt,S.data);else{ft.sort((X,K)=>X.start-K.start);let jt=0;for(let X=1;X<ft.length;X++){const K=ft[jt],pt=ft[X],Et=K.start+K.count,vt=Bt(pt.start,S.width,4),Yt=Bt(K.start,S.width,4);pt.start<=Et+1&&vt===Yt&&Bt(pt.start+pt.count-1,S.width,4)===vt?K.count=Math.max(K.count,pt.start+pt.count-K.start):(++jt,ft[jt]=pt)}ft.length=jt+1;const q=i.getParameter(i.UNPACK_ROW_LENGTH),tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let X=0,K=ft.length;X<K;X++){const pt=ft[X],Et=Math.floor(pt.start/4),vt=Math.ceil(pt.count/4),Yt=Et%S.width,H=Math.floor(Et/S.width),St=vt,Rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,Yt,H,St,Rt,J,lt,S.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function j(I,S,J){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);const Tt=Wt(I,S),ft=S.source;e.bindTexture(lt,I.__webglTexture,i.TEXTURE0+J);const jt=n.get(ft);if(ft.version!==jt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+J);const q=Ee.getPrimaries(Ee.workingColorSpace),tt=S.colorSpace===us?null:Ee.getPrimaries(S.colorSpace),Z=S.colorSpace===us||q===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let X=x(S.image,!1,s.maxTextureSize);X=ae(S,X);const K=o.convert(S.format,S.colorSpace),pt=o.convert(S.type);let Et=w(S.internalFormat,K,pt,S.colorSpace,S.isVideoTexture);Mt(lt,S);let vt;const Yt=S.mipmaps,H=S.isVideoTexture!==!0,St=jt.__version===void 0||Tt===!0,Rt=ft.dataReady,Zt=A(S,X);if(S.isDepthTexture)Et=v(S.format===Cr,S.type),St&&(H?e.texStorage2D(i.TEXTURE_2D,1,Et,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,Et,X.width,X.height,0,K,pt,null));else if(S.isDataTexture)if(Yt.length>0){H&&St&&e.texStorage2D(i.TEXTURE_2D,Zt,Et,Yt[0].width,Yt[0].height);for(let Lt=0,At=Yt.length;Lt<At;Lt++)vt=Yt[Lt],H?Rt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,vt.width,vt.height,K,pt,vt.data):e.texImage2D(i.TEXTURE_2D,Lt,Et,vt.width,vt.height,0,K,pt,vt.data);S.generateMipmaps=!1}else H?(St&&e.texStorage2D(i.TEXTURE_2D,Zt,Et,X.width,X.height),Rt&&Ot(S,X,K,pt)):e.texImage2D(i.TEXTURE_2D,0,Et,X.width,X.height,0,K,pt,X.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){H&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Et,Yt[0].width,Yt[0].height,X.depth);for(let Lt=0,At=Yt.length;Lt<At;Lt++)if(vt=Yt[Lt],S.format!==mi)if(K!==null)if(H){if(Rt)if(S.layerUpdates.size>0){const Qt=Oh(vt.width,vt.height,S.format,S.type);for(const ue of S.layerUpdates){const Pe=vt.data.subarray(ue*Qt/vt.data.BYTES_PER_ELEMENT,(ue+1)*Qt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,ue,vt.width,vt.height,1,K,Pe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,vt.width,vt.height,X.depth,K,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,Et,vt.width,vt.height,X.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,vt.width,vt.height,X.depth,K,pt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,Et,vt.width,vt.height,X.depth,0,K,pt,vt.data)}else{H&&St&&e.texStorage2D(i.TEXTURE_2D,Zt,Et,Yt[0].width,Yt[0].height);for(let Lt=0,At=Yt.length;Lt<At;Lt++)vt=Yt[Lt],S.format!==mi?K!==null?H?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,vt.width,vt.height,K,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,Et,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Rt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,vt.width,vt.height,K,pt,vt.data):e.texImage2D(i.TEXTURE_2D,Lt,Et,vt.width,vt.height,0,K,pt,vt.data)}else if(S.isDataArrayTexture)if(H){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Et,X.width,X.height,X.depth),Rt)if(S.layerUpdates.size>0){const Lt=Oh(X.width,X.height,S.format,S.type);for(const At of S.layerUpdates){const Qt=X.data.subarray(At*Lt/X.data.BYTES_PER_ELEMENT,(At+1)*Lt/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,X.width,X.height,1,K,pt,Qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,K,pt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,X.width,X.height,X.depth,0,K,pt,X.data);else if(S.isData3DTexture)H?(St&&e.texStorage3D(i.TEXTURE_3D,Zt,Et,X.width,X.height,X.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,K,pt,X.data)):e.texImage3D(i.TEXTURE_3D,0,Et,X.width,X.height,X.depth,0,K,pt,X.data);else if(S.isFramebufferTexture){if(St)if(H)e.texStorage2D(i.TEXTURE_2D,Zt,Et,X.width,X.height);else{let Lt=X.width,At=X.height;for(let Qt=0;Qt<Zt;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,Et,Lt,At,0,K,pt,null),Lt>>=1,At>>=1}}else if(Yt.length>0){if(H&&St){const Lt=re(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,Et,Lt.width,Lt.height)}for(let Lt=0,At=Yt.length;Lt<At;Lt++)vt=Yt[Lt],H?Rt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,K,pt,vt):e.texImage2D(i.TEXTURE_2D,Lt,Et,K,pt,vt);S.generateMipmaps=!1}else if(H){if(St){const Lt=re(X);e.texStorage2D(i.TEXTURE_2D,Zt,Et,Lt.width,Lt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,pt,X)}else e.texImage2D(i.TEXTURE_2D,0,Et,K,pt,X);m(S)&&p(lt),jt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ht(I,S,J){if(S.image.length!==6)return;const lt=Wt(I,S),Tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);const ft=n.get(Tt);if(Tt.version!==ft.__version||lt===!0){e.activeTexture(i.TEXTURE0+J);const jt=Ee.getPrimaries(Ee.workingColorSpace),q=S.colorSpace===us?null:Ee.getPrimaries(S.colorSpace),tt=S.colorSpace===us||jt===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const Z=S.isCompressedTexture||S.image[0].isCompressedTexture,X=S.image[0]&&S.image[0].isDataTexture,K=[];for(let At=0;At<6;At++)!Z&&!X?K[At]=x(S.image[At],!0,s.maxCubemapSize):K[At]=X?S.image[At].image:S.image[At],K[At]=ae(S,K[At]);const pt=K[0],Et=o.convert(S.format,S.colorSpace),vt=o.convert(S.type),Yt=w(S.internalFormat,Et,vt,S.colorSpace),H=S.isVideoTexture!==!0,St=ft.__version===void 0||lt===!0,Rt=Tt.dataReady;let Zt=A(S,pt);Mt(i.TEXTURE_CUBE_MAP,S);let Lt;if(Z){H&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Yt,pt.width,pt.height);for(let At=0;At<6;At++){Lt=K[At].mipmaps;for(let Qt=0;Qt<Lt.length;Qt++){const ue=Lt[Qt];S.format!==mi?Et!==null?H?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt,0,0,ue.width,ue.height,Et,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt,Yt,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt,0,0,ue.width,ue.height,Et,vt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt,Yt,ue.width,ue.height,0,Et,vt,ue.data)}}}else{if(Lt=S.mipmaps,H&&St){Lt.length>0&&Zt++;const At=re(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Yt,At.width,At.height)}for(let At=0;At<6;At++)if(X){H?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,K[At].width,K[At].height,Et,vt,K[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Yt,K[At].width,K[At].height,0,Et,vt,K[At].data);for(let Qt=0;Qt<Lt.length;Qt++){const Pe=Lt[Qt].image[At].image;H?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt+1,0,0,Pe.width,Pe.height,Et,vt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt+1,Yt,Pe.width,Pe.height,0,Et,vt,Pe.data)}}else{H?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Et,vt,K[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Yt,Et,vt,K[At]);for(let Qt=0;Qt<Lt.length;Qt++){const ue=Lt[Qt];H?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt+1,0,0,Et,vt,ue.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt+1,Yt,Et,vt,ue.image[At])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),ft.__version=Tt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function yt(I,S,J,lt,Tt,ft){const jt=o.convert(J.format,J.colorSpace),q=o.convert(J.type),tt=w(J.internalFormat,jt,q,J.colorSpace),Z=n.get(S),X=n.get(J);if(X.__renderTarget=S,!Z.__hasExternalTextures){const K=Math.max(1,S.width>>ft),pt=Math.max(1,S.height>>ft);Tt===i.TEXTURE_3D||Tt===i.TEXTURE_2D_ARRAY?e.texImage3D(Tt,ft,tt,K,pt,S.depth,0,jt,q,null):e.texImage2D(Tt,ft,tt,K,pt,0,jt,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Tt,X.__webglTexture,0,zt(S)):(Tt===i.TEXTURE_2D||Tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,Tt,X.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(I,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){const lt=S.depthTexture,Tt=lt&&lt.isDepthTexture?lt.type:null,ft=v(S.stencilBuffer,Tt),jt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=zt(S);Pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,ft,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,I)}else{const lt=S.textures;for(let Tt=0;Tt<lt.length;Tt++){const ft=lt[Tt],jt=o.convert(ft.format,ft.colorSpace),q=o.convert(ft.type),tt=w(ft.internalFormat,jt,q,ft.colorSpace),Z=zt(S);J&&Pt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,tt,S.width,S.height):Pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(S.depthTexture);lt.__renderTarget=S,(!lt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),st(S.depthTexture,0);const Tt=lt.__webglTexture,ft=zt(S);if(S.depthTexture.format===Ar)Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Tt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Tt,0);else if(S.depthTexture.format===Cr)Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Tt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function ie(I){const S=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){const lt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){const Tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",Tt)};lt.addEventListener("dispose",Tt),S.__depthDisposeCallback=Tt}S.__boundDepthTexture=lt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const lt=I.texture.mipmaps;lt&&lt.length>0?Gt(S.__webglFramebuffer[0],I):Gt(S.__webglFramebuffer,I)}else if(J){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),Dt(S.__webglDepthbuffer[lt],I,!1);else{const Tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,ft)}}else{const lt=I.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Dt(S.__webglDepthbuffer,I,!1);else{const Tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,ft)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(I,S,J){const lt=n.get(I);S!==void 0&&yt(lt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ie(I)}function G(I){const S=I.texture,J=n.get(I),lt=n.get(S);I.addEventListener("dispose",L);const Tt=I.textures,ft=I.isWebGLCubeRenderTarget===!0,jt=Tt.length>1;if(jt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,r.memory.textures++),ft){J.__webglFramebuffer=[];for(let q=0;q<6;q++)if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer[q]=[];for(let tt=0;tt<S.mipmaps.length;tt++)J.__webglFramebuffer[q][tt]=i.createFramebuffer()}else J.__webglFramebuffer[q]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer=[];for(let q=0;q<S.mipmaps.length;q++)J.__webglFramebuffer[q]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(jt)for(let q=0,tt=Tt.length;q<tt;q++){const Z=n.get(Tt[q]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Pt(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let q=0;q<Tt.length;q++){const tt=Tt[q];J.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[q]);const Z=o.convert(tt.format,tt.colorSpace),X=o.convert(tt.type),K=w(tt.internalFormat,Z,X,tt.colorSpace,I.isXRRenderTarget===!0),pt=zt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,K,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,J.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,S);for(let q=0;q<6;q++)if(S.mipmaps&&S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)yt(J.__webglFramebuffer[q][tt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt);else yt(J.__webglFramebuffer[q],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let q=0,tt=Tt.length;q<tt;q++){const Z=Tt[q],X=n.get(Z);let K=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,X.__webglTexture),Mt(K,Z),yt(J.__webglFramebuffer,I,Z,i.COLOR_ATTACHMENT0+q,K,0),m(Z)&&p(K)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,lt.__webglTexture),Mt(q,S),S.mipmaps&&S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)yt(J.__webglFramebuffer[tt],I,S,i.COLOR_ATTACHMENT0,q,tt);else yt(J.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,q,0);m(S)&&p(q),e.unbindTexture()}I.depthBuffer&&ie(I)}function bt(I){const S=I.textures;for(let J=0,lt=S.length;J<lt;J++){const Tt=S[J];if(m(Tt)){const ft=y(I),jt=n.get(Tt).__webglTexture;e.bindTexture(ft,jt),p(ft),e.unbindTexture()}}}const _t=[],xt=[];function mt(I){if(I.samples>0){if(Pt(I)===!1){const S=I.textures,J=I.width,lt=I.height;let Tt=i.COLOR_BUFFER_BIT;const ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,jt=n.get(I),q=S.length>1;if(q)for(let Z=0;Z<S.length;Z++)e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const tt=I.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Z=0;Z<S.length;Z++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Tt|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,jt.__webglColorRenderbuffer[Z]);const X=n.get(S[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,J,lt,0,0,J,lt,Tt,i.NEAREST),c===!0&&(_t.length=0,xt.length=0,_t.push(i.COLOR_ATTACHMENT0+Z),I.depthBuffer&&I.resolveDepthBuffer===!1&&(_t.push(ft),xt.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let Z=0;Z<S.length;Z++){e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,jt.__webglColorRenderbuffer[Z]);const X=n.get(S[Z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(I){return Math.min(s.maxSamples,I.samples)}function Pt(I){const S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function kt(I){const S=r.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function ae(I,S){const J=I.colorSpace,lt=I.format,Tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Ho&&J!==us&&(Ee.getTransfer(J)===Le?(lt!==mi||Tt!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),S}function re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=Y,this.setTexture2D=st,this.setTexture2DArray=Q,this.setTexture3D=rt,this.setTextureCube=it,this.rebindTextures=me,this.setupRenderTarget=G,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Pt}function Jv(i,t){function e(n,s=us){let o;const r=Ee.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===mu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Y0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Z0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===q0)return i.BYTE;if(n===$0)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===pu)return i.INT;if(n===Zs)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===K0)return i.ALPHA;if(n===J0)return i.RGB;if(n===mi)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===xu)return i.RED;if(n===vu)return i.RED_INTEGER;if(n===j0)return i.RG;if(n===_u)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===Ca||n===Ra||n===Pa||n===La)if(r===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===_l||n===yl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===xl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===wl||n===bl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ml||n===wl)return r===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===bl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Dl||n===Il||n===Ul||n===zl||n===Nl||n===kl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Sl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Fl)return r===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Hl||n===Vl||n===Wl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Gl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`;class t2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new fd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Li({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e2 extends Yo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new t2,p={},y=e.getContextAttributes();let w=null,v=null;const A=[],P=[],L=new Ft;let N=null;const M=new qn;M.viewport=new ze;const b=new qn;b.viewport=new ze;const F=[M,b],Y=new wm;let et=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=A[j];return ht===void 0&&(ht=new Oc,A[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=A[j];return ht===void 0&&(ht=new Oc,A[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=A[j];return ht===void 0&&(ht=new Oc,A[j]=ht),ht.getHandSpace()};function st(j){const ht=P.indexOf(j.inputSource);if(ht===-1)return;const yt=A[ht];yt!==void 0&&(yt.update(j.inputSource,j.frame,l||r),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function Q(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",rt);for(let j=0;j<A.length;j++){const ht=P[j];ht!==null&&(P[j]=null,A[j].disconnect(ht))}et=null,ot=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(w),f=null,d=null,h=null,s=null,v=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Dt=null,Gt=null;y.depth&&(Gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?Cr:Ar,Dt=y.stencil?Tr:Zs);const ie={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ks(d.textureWidth,d.textureHeight,{format:mi,type:Pi,depthTexture:new dd(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ks(f.framebufferWidth,f.framebufferHeight,{format:mi,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(j){for(let ht=0;ht<j.removed.length;ht++){const yt=j.removed[ht],Dt=P.indexOf(yt);Dt>=0&&(P[Dt]=null,A[Dt].disconnect(yt))}for(let ht=0;ht<j.added.length;ht++){const yt=j.added[ht];let Dt=P.indexOf(yt);if(Dt===-1){for(let ie=0;ie<A.length;ie++)if(ie>=P.length){P.push(yt),Dt=ie;break}else if(P[ie]===null){P[ie]=yt,Dt=ie;break}if(Dt===-1)break}const Gt=A[Dt];Gt&&Gt.connect(yt)}}const it=new O,It=new O;function z(j,ht,yt){it.setFromMatrixPosition(ht.matrixWorld),It.setFromMatrixPosition(yt.matrixWorld);const Dt=it.distanceTo(It),Gt=ht.projectionMatrix.elements,ie=yt.projectionMatrix.elements,me=Gt[14]/(Gt[10]-1),G=Gt[14]/(Gt[10]+1),bt=(Gt[9]+1)/Gt[5],_t=(Gt[9]-1)/Gt[5],xt=(Gt[8]-1)/Gt[0],mt=(ie[8]+1)/ie[0],zt=me*xt,Pt=me*mt,kt=Dt/(-xt+mt),ae=kt*-xt;if(ht.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ae),j.translateZ(kt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Gt[10]===-1)j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const re=me+kt,I=G+kt,S=zt-ae,J=Pt+(Dt-ae),lt=bt*G/I*re,Tt=_t*G/I*re;j.projectionMatrix.makePerspective(S,J,lt,Tt,re,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ct(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,yt=j.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),Y.near=b.near=M.near=ht,Y.far=b.far=M.far=yt,(et!==Y.near||ot!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),et=Y.near,ot=Y.far),Y.layers.mask=j.layers.mask|6,M.layers.mask=Y.layers.mask&3,b.layers.mask=Y.layers.mask&5;const Dt=j.parent,Gt=Y.cameras;ct(Y,Dt);for(let ie=0;ie<Gt.length;ie++)ct(Gt[ie],Dt);Gt.length===2?z(Y,M,b):Y.projectionMatrix.copy(M.projectionMatrix),Mt(j,Y,Dt)};function Mt(j,ht,yt){yt===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ql*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(j){return p[j]};let Wt=null;function Bt(j,ht){if(u=ht.getViewerPose(l||r),g=ht,u!==null){const yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Dt=!1;yt.length!==Y.cameras.length&&(Y.cameras.length=0,Dt=!0);for(let G=0;G<yt.length;G++){const bt=yt[G];let _t=null;if(f!==null)_t=f.getViewport(bt);else{const mt=h.getViewSubImage(d,bt);_t=mt.viewport,G===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let xt=F[G];xt===void 0&&(xt=new qn,xt.layers.enable(G),xt.viewport=new ze,F[G]=xt),xt.matrix.fromArray(bt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(bt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(_t.x,_t.y,_t.width,_t.height),G===0&&(Y.matrix.copy(xt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Dt===!0&&Y.cameras.push(xt)}const Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const G=h.getDepthInformation(yt[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(Gt&&Gt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let G=0;G<yt.length;G++){const bt=yt[G].camera;if(bt){let _t=p[bt];_t||(_t=new fd,p[bt]=_t);const xt=h.getCameraImage(bt);_t.sourceTexture=xt}}}}for(let yt=0;yt<A.length;yt++){const Dt=P[yt],Gt=A[yt];Dt!==null&&Gt!==void 0&&Gt.update(Dt,ht,l||r)}Wt&&Wt(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const Ot=new Ed;Ot.setAnimationLoop(Bt),this.setAnimationLoop=function(j){Wt=j},this.dispose=function(){}}}const Ds=new Dn,n2=new we;function i2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,rd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),h(m,p)):p.isMeshPhongMaterial?(o(m,p),u(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(Ds)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s2(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){const v=w.program;n.uniformBlockBinding(y,v)}function l(y,w){let v=s[y.id];v===void 0&&(g(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",m));const A=w.program;n.updateUBOMapping(y,A);const P=t.render.frame;o[y.id]!==P&&(d(y),o[y.id]=P)}function u(y){const w=h();y.__bindingPointIndex=w;const v=i.createBuffer(),A=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const w=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let P=0,L=v.length;P<L;P++){const N=Array.isArray(v[P])?v[P]:[v[P]];for(let M=0,b=N.length;M<b;M++){const F=N[M];if(f(F,P,M,A)===!0){const Y=F.__offset,et=Array.isArray(F.value)?F.value:[F.value];let ot=0;for(let st=0;st<et.length;st++){const Q=et[st],rt=x(Q);typeof Q=="number"||typeof Q=="boolean"?(F.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,Y+ot,F.__data)):Q.isMatrix3?(F.__data[0]=Q.elements[0],F.__data[1]=Q.elements[1],F.__data[2]=Q.elements[2],F.__data[3]=0,F.__data[4]=Q.elements[3],F.__data[5]=Q.elements[4],F.__data[6]=Q.elements[5],F.__data[7]=0,F.__data[8]=Q.elements[6],F.__data[9]=Q.elements[7],F.__data[10]=Q.elements[8],F.__data[11]=0):(Q.toArray(F.__data,ot),ot+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,w,v,A){const P=y.value,L=w+"_"+v;if(A[L]===void 0)return typeof P=="number"||typeof P=="boolean"?A[L]=P:A[L]=P.clone(),!0;{const N=A[L];if(typeof P=="number"||typeof P=="boolean"){if(N!==P)return A[L]=P,!0}else if(N.equals(P)===!1)return N.copy(P),!0}return!1}function g(y){const w=y.uniforms;let v=0;const A=16;for(let L=0,N=w.length;L<N;L++){const M=Array.isArray(w[L])?w[L]:[w[L]];for(let b=0,F=M.length;b<F;b++){const Y=M[b],et=Array.isArray(Y.value)?Y.value:[Y.value];for(let ot=0,st=et.length;ot<st;ot++){const Q=et[ot],rt=x(Q),it=v%A,It=it%rt.boundary,z=it+It;v+=It,z!==0&&A-z<rt.storage&&(v+=A-z),Y.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=rt.storage}}}const P=v%A;return P>0&&(v+=A-P),y.__size=v,y.__cache={},this}function x(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){const w=y.target;w.removeEventListener("dispose",m);const v=r.indexOf(w.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class o2{constructor(t={}){const{canvas:e=np(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Cn;let P=0,L=0,N=null,M=-1,b=null;const F=new ze,Y=new ze;let et=null;const ot=new Ut(0);let st=0,Q=e.width,rt=e.height,it=1,It=null,z=null;const ct=new ze(0,0,Q,rt),Mt=new ze(0,0,Q,rt);let Wt=!1;const Bt=new Eu;let Ot=!1,j=!1;const ht=new we,yt=new O,Dt=new ze,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function me(){return N===null?it:1}let G=n;function bt(C,_){return e.getContext(C,_)}try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${du}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),G===null){const _="webgl2";if(G=bt(_,C),G===null)throw bt(_)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let _t,xt,mt,zt,Pt,kt,ae,re,I,S,J,lt,Tt,ft,jt,q,tt,Z,X,K,pt,Et,vt,Yt;function H(){_t=new mx(G),_t.init(),Et=new Jv(G,_t),xt=new cx(G,_t,t,Et),mt=new Zv(G,_t),xt.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),zt=new vx(G),Pt=new Nv,kt=new Kv(G,_t,mt,Pt,xt,Et,zt),ae=new ux(v),re=new px(v),I=new Sm(G),vt=new rx(G,I),S=new gx(G,I,zt,vt),J=new yx(G,S,I,zt),X=new _x(G,xt,kt),q=new lx(Pt),lt=new zv(v,ae,re,_t,xt,vt,q),Tt=new i2(v,Pt),ft=new Fv,jt=new Wv(_t),Z=new ox(v,ae,re,mt,J,f,c),tt=new $v(v,J,xt),Yt=new s2(G,zt,xt,mt),K=new ax(G,_t,zt),pt=new xx(G,_t,zt),zt.programs=lt.programs,v.capabilities=xt,v.extensions=_t,v.properties=Pt,v.renderLists=ft,v.shadowMap=tt,v.state=mt,v.info=zt}H();const St=new e2(v,G);this.xr=St,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=_t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=_t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(C){C!==void 0&&(it=C,this.setSize(Q,rt,!1))},this.getSize=function(C){return C.set(Q,rt)},this.setSize=function(C,_,T=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,rt=_,e.width=Math.floor(C*it),e.height=Math.floor(_*it),T===!0&&(e.style.width=C+"px",e.style.height=_+"px"),this.setViewport(0,0,C,_)},this.getDrawingBufferSize=function(C){return C.set(Q*it,rt*it).floor()},this.setDrawingBufferSize=function(C,_,T){Q=C,rt=_,it=T,e.width=Math.floor(C*T),e.height=Math.floor(_*T),this.setViewport(0,0,C,_)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(ct)},this.setViewport=function(C,_,T,R){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,_,T,R),mt.viewport(F.copy(ct).multiplyScalar(it).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,_,T,R){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,_,T,R),mt.scissor(Y.copy(Mt).multiplyScalar(it).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){mt.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){It=C},this.setTransparentSort=function(C){z=C},this.getClearColor=function(C){return C.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(C=!0,_=!0,T=!0){let R=0;if(C){let E=!1;if(N!==null){const W=N.texture.format;E=W===yu||W===_u||W===vu}if(E){const W=N.texture.type,U=W===Pi||W===Zs||W===Er||W===Tr||W===mu||W===gu,k=Z.getClearColor(),V=Z.getClearAlpha(),nt=k.r,ut=k.g,at=k.b;U?(g[0]=nt,g[1]=ut,g[2]=at,g[3]=V,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=nt,x[1]=ut,x[2]=at,x[3]=V,G.clearBufferiv(G.COLOR,0,x))}else R|=G.COLOR_BUFFER_BIT}_&&(R|=G.DEPTH_BUFFER_BIT),T&&(R|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Z.dispose(),ft.dispose(),jt.dispose(),Pt.dispose(),ae.dispose(),re.dispose(),J.dispose(),vt.dispose(),Yt.dispose(),lt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Qn),St.removeEventListener("sessionend",Vr),Ni.stop()};function Rt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Zt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=zt.autoReset,_=tt.enabled,T=tt.autoUpdate,R=tt.needsUpdate,E=tt.type;H(),zt.autoReset=C,tt.enabled=_,tt.autoUpdate=T,tt.needsUpdate=R,tt.type=E}function Lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function At(C){const _=C.target;_.removeEventListener("dispose",At),Qt(_)}function Qt(C){ue(C),Pt.remove(C)}function ue(C){const _=Pt.get(C).programs;_!==void 0&&(_.forEach(function(T){lt.releaseProgram(T)}),C.isShaderMaterial&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,_,T,R,E,W){_===null&&(_=Gt);const U=E.isMesh&&E.matrixWorld.determinant()<0,k=ao(C,_,T,R,E);mt.setMaterial(R,U);let V=T.index,nt=1;if(R.wireframe===!0){if(V=S.getWireframeAttribute(T),V===void 0)return;nt=2}const ut=T.drawRange,at=T.attributes.position;let gt=ut.start*nt,$t=(ut.start+ut.count)*nt;W!==null&&(gt=Math.max(gt,W.start*nt),$t=Math.min($t,(W.start+W.count)*nt)),V!==null?(gt=Math.max(gt,0),$t=Math.min($t,V.count)):at!=null&&(gt=Math.max(gt,0),$t=Math.min($t,at.count));const te=$t-gt;if(te<0||te===1/0)return;vt.setup(E,R,k,T,V);let se,ne=K;if(V!==null&&(se=I.get(V),ne=pt,ne.setIndex(se)),E.isMesh)R.wireframe===!0?(mt.setLineWidth(R.wireframeLinewidth*me()),ne.setMode(G.LINES)):ne.setMode(G.TRIANGLES);else if(E.isLine){let qt=R.linewidth;qt===void 0&&(qt=1),mt.setLineWidth(qt*me()),E.isLineSegments?ne.setMode(G.LINES):E.isLineLoop?ne.setMode(G.LINE_LOOP):ne.setMode(G.LINE_STRIP)}else E.isPoints?ne.setMode(G.POINTS):E.isSprite&&ne.setMode(G.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))ne.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{const qt=E._multiDrawStarts,he=E._multiDrawCounts,ce=E._multiDrawCount,ee=V?I.get(V).bytesPerElement:1,ge=Pt.get(R).currentProgram.getUniforms();for(let Se=0;Se<ce;Se++)ge.setValue(G,"_gl_DrawID",Se),ne.render(qt[Se]/ee,he[Se])}else if(E.isInstancedMesh)ne.renderInstances(gt,te,E.count);else if(T.isInstancedBufferGeometry){const qt=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,he=Math.min(T.instanceCount,qt);ne.renderInstances(gt,te,he)}else ne.render(gt,te)};function Pe(C,_,T){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,ki(C,_,T),C.side=Zi,C.needsUpdate=!0,ki(C,_,T),C.side=Oe):ki(C,_,T)}this.compile=function(C,_,T=null){T===null&&(T=C),p=jt.get(T),p.init(_),w.push(p),T.traverseVisible(function(E){E.isLight&&E.layers.test(_.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),C!==T&&C.traverseVisible(function(E){E.isLight&&E.layers.test(_.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),p.setupLights();const R=new Set;return C.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;const W=E.material;if(W)if(Array.isArray(W))for(let U=0;U<W.length;U++){const k=W[U];Pe(k,T,E),R.add(k)}else Pe(W,T,E),R.add(W)}),p=w.pop(),R},this.compileAsync=function(C,_,T=null){const R=this.compile(C,_,T);return new Promise(E=>{function W(){if(R.forEach(function(U){Pt.get(U).currentProgram.isReady()&&R.delete(U)}),R.size===0){E(C);return}setTimeout(W,10)}_t.get("KHR_parallel_shader_compile")!==null?W():setTimeout(W,10)})};let be=null;function jn(C){be&&be(C)}function Qn(){Ni.stop()}function Vr(){Ni.start()}const Ni=new Ed;Ni.setAnimationLoop(jn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(C){be=C,St.setAnimationLoop(C),C===null?Ni.stop():Ni.start()},St.addEventListener("sessionstart",Qn),St.addEventListener("sessionend",Vr),this.render=function(C,_){if(_!==void 0&&_.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(_),_=St.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,_,N),p=jt.get(C,w.length),p.init(_),w.push(p),ht.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),Bt.setFromProjectionMatrix(ht,Ti,_.reversedDepth),j=this.localClippingEnabled,Ot=q.init(this.clippingPlanes,j),m=ft.get(C,y.length),m.init(),y.push(m),St.enabled===!0&&St.isPresenting===!0){const W=v.xr.getDepthSensingMesh();W!==null&&Qo(W,_,-1/0,v.sortObjects)}Qo(C,_,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(It,z),ie=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,ie&&Z.addToRenderList(m,C),this.info.render.frame++,Ot===!0&&q.beginShadows();const T=p.state.shadowsArray;tt.render(T,C,_),Ot===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();const R=m.opaque,E=m.transmissive;if(p.setupLights(),_.isArrayCamera){const W=_.cameras;if(E.length>0)for(let U=0,k=W.length;U<k;U++){const V=W[U];Wr(R,E,C,V)}ie&&Z.render(C);for(let U=0,k=W.length;U<k;U++){const V=W[U];Ss(m,C,V,V.viewport)}}else E.length>0&&Wr(R,E,C,_),ie&&Z.render(C),Ss(m,C,_);N!==null&&L===0&&(kt.updateMultisampleRenderTarget(N),kt.updateRenderTargetMipmap(N)),C.isScene===!0&&C.onAfterRender(v,C,_),vt.resetDefaultState(),M=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],Ot===!0&&q.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Qo(C,_,T,R){if(C.visible===!1)return;if(C.layers.test(_.layers)){if(C.isGroup)T=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(_);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Bt.intersectsSprite(C)){R&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ht);const U=J.update(C),k=C.material;k.visible&&m.push(C,U,k,T,Dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Bt.intersectsObject(C))){const U=J.update(C),k=C.material;if(R&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(U.boundingSphere===null&&U.computeBoundingSphere(),Dt.copy(U.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(ht)),Array.isArray(k)){const V=U.groups;for(let nt=0,ut=V.length;nt<ut;nt++){const at=V[nt],gt=k[at.materialIndex];gt&&gt.visible&&m.push(C,U,gt,T,Dt.z,at)}}else k.visible&&m.push(C,U,k,T,Dt.z,null)}}const W=C.children;for(let U=0,k=W.length;U<k;U++)Qo(W[U],_,T,R)}function Ss(C,_,T,R){const E=C.opaque,W=C.transmissive,U=C.transparent;p.setupLightsView(T),Ot===!0&&q.setGlobalState(v.clippingPlanes,T),R&&mt.viewport(F.copy(R)),E.length>0&&Es(E,_,T),W.length>0&&Es(W,_,T),U.length>0&&Es(U,_,T),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Wr(C,_,T,R){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[R.id]===void 0&&(p.state.transmissionRenderTarget[R.id]=new Ks(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?kr:Pi,minFilter:ds,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const W=p.state.transmissionRenderTarget[R.id],U=R.viewport||F;W.setSize(U.z*v.transmissionResolutionScale,U.w*v.transmissionResolutionScale);const k=v.getRenderTarget(),V=v.getActiveCubeFace(),nt=v.getActiveMipmapLevel();v.setRenderTarget(W),v.getClearColor(ot),st=v.getClearAlpha(),st<1&&v.setClearColor(16777215,.5),v.clear(),ie&&Z.render(T);const ut=v.toneMapping;v.toneMapping=vs;const at=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),p.setupLightsView(R),Ot===!0&&q.setGlobalState(v.clippingPlanes,R),Es(C,T,R),kt.updateMultisampleRenderTarget(W),kt.updateRenderTargetMipmap(W),_t.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let $t=0,te=_.length;$t<te;$t++){const se=_[$t],ne=se.object,qt=se.geometry,he=se.material,ce=se.group;if(he.side===Oe&&ne.layers.test(R.layers)){const ee=he.side;he.side=Fn,he.needsUpdate=!0,tr(ne,T,R,qt,he,ce),he.side=ee,he.needsUpdate=!0,gt=!0}}gt===!0&&(kt.updateMultisampleRenderTarget(W),kt.updateRenderTargetMipmap(W))}v.setRenderTarget(k,V,nt),v.setClearColor(ot,st),at!==void 0&&(R.viewport=at),v.toneMapping=ut}function Es(C,_,T){const R=_.isScene===!0?_.overrideMaterial:null;for(let E=0,W=C.length;E<W;E++){const U=C[E],k=U.object,V=U.geometry,nt=U.group;let ut=U.material;ut.allowOverride===!0&&R!==null&&(ut=R),k.layers.test(T.layers)&&tr(k,_,T,V,ut,nt)}}function tr(C,_,T,R,E,W){C.onBeforeRender(v,_,T,R,E,W),C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),E.onBeforeRender(v,_,T,R,C,W),E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=Fn,E.needsUpdate=!0,v.renderBufferDirect(T,_,R,E,C,W),E.side=Zi,E.needsUpdate=!0,v.renderBufferDirect(T,_,R,E,C,W),E.side=Oe):v.renderBufferDirect(T,_,R,E,C,W),C.onAfterRender(v,_,T,R,E,W)}function ki(C,_,T){_.isScene!==!0&&(_=Gt);const R=Pt.get(C),E=p.state.lights,W=p.state.shadowsArray,U=E.state.version,k=lt.getParameters(C,E.state,W,_,T),V=lt.getProgramCacheKey(k);let nt=R.programs;R.environment=C.isMeshStandardMaterial?_.environment:null,R.fog=_.fog,R.envMap=(C.isMeshStandardMaterial?re:ae).get(C.envMap||R.environment),R.envMapRotation=R.environment!==null&&C.envMap===null?_.environmentRotation:C.envMapRotation,nt===void 0&&(C.addEventListener("dispose",At),nt=new Map,R.programs=nt);let ut=nt.get(V);if(ut!==void 0){if(R.currentProgram===ut&&R.lightsStateVersion===U)return es(C,k),ut}else k.uniforms=lt.getUniforms(C),C.onBeforeCompile(k,v),ut=lt.acquireProgram(k,V),nt.set(V,ut),R.uniforms=k.uniforms;const at=R.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(at.clippingPlanes=q.uniform),es(C,k),R.needsLights=dc(C),R.lightsStateVersion=U,R.needsLights&&(at.ambientLightColor.value=E.state.ambient,at.lightProbe.value=E.state.probe,at.directionalLights.value=E.state.directional,at.directionalLightShadows.value=E.state.directionalShadow,at.spotLights.value=E.state.spot,at.spotLightShadows.value=E.state.spotShadow,at.rectAreaLights.value=E.state.rectArea,at.ltc_1.value=E.state.rectAreaLTC1,at.ltc_2.value=E.state.rectAreaLTC2,at.pointLights.value=E.state.point,at.pointLightShadows.value=E.state.pointShadow,at.hemisphereLights.value=E.state.hemi,at.directionalShadowMap.value=E.state.directionalShadowMap,at.directionalShadowMatrix.value=E.state.directionalShadowMatrix,at.spotShadowMap.value=E.state.spotShadowMap,at.spotLightMatrix.value=E.state.spotLightMatrix,at.spotLightMap.value=E.state.spotLightMap,at.pointShadowMap.value=E.state.pointShadowMap,at.pointShadowMatrix.value=E.state.pointShadowMatrix),R.currentProgram=ut,R.uniformsList=null,ut}function ro(C){if(C.uniformsList===null){const _=C.currentProgram.getUniforms();C.uniformsList=Da.seqWithValue(_.seq,C.uniforms)}return C.uniformsList}function es(C,_){const T=Pt.get(C);T.outputColorSpace=_.outputColorSpace,T.batching=_.batching,T.batchingColor=_.batchingColor,T.instancing=_.instancing,T.instancingColor=_.instancingColor,T.instancingMorph=_.instancingMorph,T.skinning=_.skinning,T.morphTargets=_.morphTargets,T.morphNormals=_.morphNormals,T.morphColors=_.morphColors,T.morphTargetsCount=_.morphTargetsCount,T.numClippingPlanes=_.numClippingPlanes,T.numIntersection=_.numClipIntersection,T.vertexAlphas=_.vertexAlphas,T.vertexTangents=_.vertexTangents,T.toneMapping=_.toneMapping}function ao(C,_,T,R,E){_.isScene!==!0&&(_=Gt),kt.resetTextureUnits();const W=_.fog,U=R.isMeshStandardMaterial?_.environment:null,k=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ho,V=(R.isMeshStandardMaterial?re:ae).get(R.envMap||U),nt=R.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,ut=!!T.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),at=!!T.morphAttributes.position,gt=!!T.morphAttributes.normal,$t=!!T.morphAttributes.color;let te=vs;R.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(te=v.toneMapping);const se=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ne=se!==void 0?se.length:0,qt=Pt.get(R),he=p.state.lights;if(Ot===!0&&(j===!0||C!==b)){const Ke=C===b&&R.id===M;q.setState(R,C,Ke)}let ce=!1;R.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==he.state.version||qt.outputColorSpace!==k||E.isBatchedMesh&&qt.batching===!1||!E.isBatchedMesh&&qt.batching===!0||E.isBatchedMesh&&qt.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&qt.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&qt.instancing===!1||!E.isInstancedMesh&&qt.instancing===!0||E.isSkinnedMesh&&qt.skinning===!1||!E.isSkinnedMesh&&qt.skinning===!0||E.isInstancedMesh&&qt.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&qt.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&qt.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&qt.instancingMorph===!1&&E.morphTexture!==null||qt.envMap!==V||R.fog===!0&&qt.fog!==W||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==q.numPlanes||qt.numIntersection!==q.numIntersection)||qt.vertexAlphas!==nt||qt.vertexTangents!==ut||qt.morphTargets!==at||qt.morphNormals!==gt||qt.morphColors!==$t||qt.toneMapping!==te||qt.morphTargetsCount!==ne)&&(ce=!0):(ce=!0,qt.__version=R.version);let ee=qt.currentProgram;ce===!0&&(ee=ki(R,_,E));let ge=!1,Se=!1,Ze=!1;const xe=ee.getUniforms(),Fe=qt.uniforms;if(mt.useProgram(ee.program)&&(ge=!0,Se=!0,Ze=!0),R.id!==M&&(M=R.id,Se=!0),ge||b!==C){mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xe.setValue(G,"projectionMatrix",C.projectionMatrix),xe.setValue(G,"viewMatrix",C.matrixWorldInverse);const Qe=xe.map.cameraPosition;Qe!==void 0&&Qe.setValue(G,yt.setFromMatrixPosition(C.matrixWorld)),xt.logarithmicDepthBuffer&&xe.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&xe.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Se=!0,Ze=!0)}if(E.isSkinnedMesh){xe.setOptional(G,E,"bindMatrix"),xe.setOptional(G,E,"bindMatrixInverse");const Ke=E.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),xe.setValue(G,"boneTexture",Ke.boneTexture,kt))}E.isBatchedMesh&&(xe.setOptional(G,E,"batchingTexture"),xe.setValue(G,"batchingTexture",E._matricesTexture,kt),xe.setOptional(G,E,"batchingIdTexture"),xe.setValue(G,"batchingIdTexture",E._indirectTexture,kt),xe.setOptional(G,E,"batchingColorTexture"),E._colorsTexture!==null&&xe.setValue(G,"batchingColorTexture",E._colorsTexture,kt));const en=T.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&X.update(E,T,ee),(Se||qt.receiveShadow!==E.receiveShadow)&&(qt.receiveShadow=E.receiveShadow,xe.setValue(G,"receiveShadow",E.receiveShadow)),R.isMeshGouraudMaterial&&R.envMap!==null&&(Fe.envMap.value=V,Fe.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1),R.isMeshStandardMaterial&&R.envMap===null&&_.environment!==null&&(Fe.envMapIntensity.value=_.environmentIntensity),Se&&(xe.setValue(G,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&hc(Fe,Ze),W&&R.fog===!0&&Tt.refreshFogUniforms(Fe,W),Tt.refreshMaterialUniforms(Fe,R,it,rt,p.state.transmissionRenderTarget[C.id]),Da.upload(G,ro(qt),Fe,kt)),R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(Da.upload(G,ro(qt),Fe,kt),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&xe.setValue(G,"center",E.center),xe.setValue(G,"modelViewMatrix",E.modelViewMatrix),xe.setValue(G,"normalMatrix",E.normalMatrix),xe.setValue(G,"modelMatrix",E.matrixWorld),R.isShaderMaterial||R.isRawShaderMaterial){const Ke=R.uniformsGroups;for(let Qe=0,vi=Ke.length;Qe<vi;Qe++){const Ts=Ke[Qe];Yt.update(Ts,ee),Yt.bind(Ts,ee)}}return ee}function hc(C,_){C.ambientLightColor.needsUpdate=_,C.lightProbe.needsUpdate=_,C.directionalLights.needsUpdate=_,C.directionalLightShadows.needsUpdate=_,C.pointLights.needsUpdate=_,C.pointLightShadows.needsUpdate=_,C.spotLights.needsUpdate=_,C.spotLightShadows.needsUpdate=_,C.rectAreaLights.needsUpdate=_,C.hemisphereLights.needsUpdate=_}function dc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(C,_,T){const R=Pt.get(C);R.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),Pt.get(C.texture).__webglTexture=_,Pt.get(C.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:T,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,_){const T=Pt.get(C);T.__webglFramebuffer=_,T.__useDefaultFramebuffer=_===void 0};const fc=G.createFramebuffer();this.setRenderTarget=function(C,_=0,T=0){N=C,P=_,L=T;let R=!0,E=null,W=!1,U=!1;if(C){const V=Pt.get(C);if(V.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(G.FRAMEBUFFER,null),R=!1;else if(V.__webglFramebuffer===void 0)kt.setupRenderTarget(C);else if(V.__hasExternalTextures)kt.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const at=C.depthTexture;if(V.__boundDepthTexture!==at){if(at!==null&&Pt.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(C)}}const nt=C.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(U=!0);const ut=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ut[_])?E=ut[_][T]:E=ut[_],W=!0):C.samples>0&&kt.useMultisampledRTT(C)===!1?E=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(ut)?E=ut[T]:E=ut,F.copy(C.viewport),Y.copy(C.scissor),et=C.scissorTest}else F.copy(ct).multiplyScalar(it).floor(),Y.copy(Mt).multiplyScalar(it).floor(),et=Wt;if(T!==0&&(E=fc),mt.bindFramebuffer(G.FRAMEBUFFER,E)&&R&&mt.drawBuffers(C,E),mt.viewport(F),mt.scissor(Y),mt.setScissorTest(et),W){const V=Pt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+_,V.__webglTexture,T)}else if(U){const V=_;for(let nt=0;nt<C.textures.length;nt++){const ut=Pt.get(C.textures[nt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+nt,ut.__webglTexture,T,V)}}else if(C!==null&&T!==0){const V=Pt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,V.__webglTexture,T)}M=-1},this.readRenderTargetPixels=function(C,_,T,R,E,W,U,k=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let V=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&U!==void 0&&(V=V[U]),V){mt.bindFramebuffer(G.FRAMEBUFFER,V);try{const nt=C.textures[k],ut=nt.format,at=nt.type;if(!xt.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=C.width-R&&T>=0&&T<=C.height-E&&(C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+k),G.readPixels(_,T,R,E,Et.convert(ut),Et.convert(at),W))}finally{const nt=N!==null?Pt.get(N).__webglFramebuffer:null;mt.bindFramebuffer(G.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(C,_,T,R,E,W,U,k=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let V=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&U!==void 0&&(V=V[U]),V)if(_>=0&&_<=C.width-R&&T>=0&&T<=C.height-E){mt.bindFramebuffer(G.FRAMEBUFFER,V);const nt=C.textures[k],ut=nt.format,at=nt.type;if(!xt.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,gt),G.bufferData(G.PIXEL_PACK_BUFFER,W.byteLength,G.STREAM_READ),C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+k),G.readPixels(_,T,R,E,Et.convert(ut),Et.convert(at),0);const $t=N!==null?Pt.get(N).__webglFramebuffer:null;mt.bindFramebuffer(G.FRAMEBUFFER,$t);const te=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ip(G,te,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,gt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,W),G.deleteBuffer(gt),G.deleteSync(te),W}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,_=null,T=0){const R=Math.pow(2,-T),E=Math.floor(C.image.width*R),W=Math.floor(C.image.height*R),U=_!==null?_.x:0,k=_!==null?_.y:0;kt.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,T,0,0,U,k,E,W),mt.unbindTexture()};const pc=G.createFramebuffer(),mc=G.createFramebuffer();this.copyTextureToTexture=function(C,_,T=null,R=null,E=0,W=null){W===null&&(E!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),W=E,E=0):W=0);let U,k,V,nt,ut,at,gt,$t,te;const se=C.isCompressedTexture?C.mipmaps[W]:C.image;if(T!==null)U=T.max.x-T.min.x,k=T.max.y-T.min.y,V=T.isBox3?T.max.z-T.min.z:1,nt=T.min.x,ut=T.min.y,at=T.isBox3?T.min.z:0;else{const en=Math.pow(2,-E);U=Math.floor(se.width*en),k=Math.floor(se.height*en),C.isDataArrayTexture?V=se.depth:C.isData3DTexture?V=Math.floor(se.depth*en):V=1,nt=0,ut=0,at=0}R!==null?(gt=R.x,$t=R.y,te=R.z):(gt=0,$t=0,te=0);const ne=Et.convert(_.format),qt=Et.convert(_.type);let he;_.isData3DTexture?(kt.setTexture3D(_,0),he=G.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(kt.setTexture2DArray(_,0),he=G.TEXTURE_2D_ARRAY):(kt.setTexture2D(_,0),he=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,_.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,_.unpackAlignment);const ce=G.getParameter(G.UNPACK_ROW_LENGTH),ee=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ge=G.getParameter(G.UNPACK_SKIP_PIXELS),Se=G.getParameter(G.UNPACK_SKIP_ROWS),Ze=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,se.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,se.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,nt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ut),G.pixelStorei(G.UNPACK_SKIP_IMAGES,at);const xe=C.isDataArrayTexture||C.isData3DTexture,Fe=_.isDataArrayTexture||_.isData3DTexture;if(C.isDepthTexture){const en=Pt.get(C),Ke=Pt.get(_),Qe=Pt.get(en.__renderTarget),vi=Pt.get(Ke.__renderTarget);mt.bindFramebuffer(G.READ_FRAMEBUFFER,Qe.__webglFramebuffer),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let Ts=0;Ts<V;Ts++)xe&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,E,at+Ts),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.get(_).__webglTexture,W,te+Ts)),G.blitFramebuffer(nt,ut,U,k,gt,$t,U,k,G.DEPTH_BUFFER_BIT,G.NEAREST);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(E!==0||C.isRenderTargetTexture||Pt.has(C)){const en=Pt.get(C),Ke=Pt.get(_);mt.bindFramebuffer(G.READ_FRAMEBUFFER,pc),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,mc);for(let Qe=0;Qe<V;Qe++)xe?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,en.__webglTexture,E,at+Qe):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,en.__webglTexture,E),Fe?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.__webglTexture,W,te+Qe):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ke.__webglTexture,W),E!==0?G.blitFramebuffer(nt,ut,U,k,gt,$t,U,k,G.COLOR_BUFFER_BIT,G.NEAREST):Fe?G.copyTexSubImage3D(he,W,gt,$t,te+Qe,nt,ut,U,k):G.copyTexSubImage2D(he,W,gt,$t,nt,ut,U,k);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Fe?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(he,W,gt,$t,te,U,k,V,ne,qt,se.data):_.isCompressedArrayTexture?G.compressedTexSubImage3D(he,W,gt,$t,te,U,k,V,ne,se.data):G.texSubImage3D(he,W,gt,$t,te,U,k,V,ne,qt,se):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,W,gt,$t,U,k,ne,qt,se.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,W,gt,$t,se.width,se.height,ne,se.data):G.texSubImage2D(G.TEXTURE_2D,W,gt,$t,U,k,ne,qt,se);G.pixelStorei(G.UNPACK_ROW_LENGTH,ce),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ee),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ge),G.pixelStorei(G.UNPACK_SKIP_ROWS,Se),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ze),W===0&&_.generateMipmaps&&G.generateMipmap(he),mt.unbindTexture()},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&kt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?kt.setTextureCube(C,0):C.isData3DTexture?kt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?kt.setTexture2DArray(C,0):kt.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){P=0,L=0,N=null,mt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}function qo(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new We;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in o){const h=l0(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let x=0;x<r[u].length;++x)f.push(r[u][x][d]);const g=l0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function l0(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const r=new t(o),a=new qe(r,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const x=u.getComponent(d,g);a.setComponent(d+h,g,x)}}else r.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const Ne=Math.PI*2;function wn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function xi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bn(i,{repeat:t=!0,aniso:e=4,wrapS:n=null,wrapT:s=null,mip:o=!0}={}){const r=new Tu(i);return r.colorSpace=Cn,r.wrapS=n??(t?Go:gn),r.wrapT=s??(t?Go:gn),r.anisotropy=e,r.generateMipmaps=o,r.minFilter=o?ds:ii,r.magFilter=ii,r.needsUpdate=!0,r}function Mr(i,t,e,n,s,o){for(let r=-t;r<=t;r+=t)for(let a=-t;a<=t;a+=t){const c=e+r,l=n+a;c+s<0||c-s>t||l+s<0||l-s>t||o(c,l)}}function r2(i){const e=wn(512,512),n=e.getContext("2d"),s=xi(1337);n.fillStyle="#7ea457",n.fillRect(0,0,512,512);const o=["#6a964a","#8ab15f","#96ba67","#5f8c46","#a6c273","#759d4d","#b0bd74"];for(let a=0;a<95;a++){const c=s()*512,l=s()*512,u=24+s()*70,h=o[Math.floor(s()*o.length)];n.globalAlpha=.12+s()*.12,n.fillStyle=h,Mr(n,512,c,l,u,(d,f)=>{n.beginPath(),n.ellipse(d,f,u,u*(.55+s()*.4),s()*Ne,0,Ne),n.fill()})}n.globalAlpha=1;const r=["#5b8644","#6f9a4e","#9bbd6c","#86ab5d","#4f7b3c","#c3cb82"];for(let a=0;a<2600;a++){const c=s()*512,l=s()*512,u=4+s()*9,h=-Math.PI/2+(s()-.5)*1.5,d=r[Math.floor(s()*r.length)];n.strokeStyle=d,n.globalAlpha=.32+s()*.34,n.lineWidth=1+s()*1.5,n.lineCap="round",Mr(n,512,c,l,16,(f,g)=>{n.beginPath(),n.moveTo(f,g),n.quadraticCurveTo(f+Math.cos(h)*u*.4+(s()-.5)*3,g+Math.sin(h)*u*.6,f+Math.cos(h)*u,g+Math.sin(h)*u),n.stroke()})}for(let a=0;a<180;a++){const c=s()*512,l=s()*512,u=1+s()*2.2;n.globalAlpha=.25+s()*.25,n.fillStyle=s()<.6?"#d5cf8b":"#e7e2ae",n.beginPath(),n.arc(c,l,u,0,Ne),n.fill()}return n.globalAlpha=1,bn(e,{aniso:i})}function a2(i){const e=wn(256,256),n=e.getContext("2d"),s=xi(4242),o=n.createLinearGradient(0,0,256,0);o.addColorStop(0,"#b8976d"),o.addColorStop(.5,"#c4a37a"),o.addColorStop(1,"#b8976d"),n.fillStyle=o,n.fillRect(0,0,256,256);const r=["#a6855c","#cdae86","#b18f65","#d3b68e","#9f805b"];for(let c=0;c<80;c++){const l=s()*256,u=s()*256,h=8+s()*26;n.globalAlpha=.16+s()*.15,n.fillStyle=r[Math.floor(s()*r.length)],Mr(n,256,l,u,h,(d,f)=>{n.beginPath(),n.ellipse(d,f,h,h*(.4+s()*.4),s()*.8,0,Ne),n.fill()})}for(let c=0;c<70;c++){const l=30+s()*196,u=s()*256,h=14+s()*40;n.globalAlpha=.12+s()*.15,n.strokeStyle=s()<.5?"#866844":"#e2c9a3",n.lineWidth=1+s()*2.4,n.lineCap="round",Mr(n,256,l,u,60,(d,f)=>{n.beginPath(),n.moveTo(d,f),n.lineTo(d+(s()-.5)*6,f+h),n.stroke()})}for(let c=0;c<55;c++){const l=18+s()*220,u=s()*256,h=1.5+s()*3.6;n.globalAlpha=.72,n.fillStyle=["#dfd2ba","#a49a86","#efe4cf","#8e836f"][Math.floor(s()*4)],Mr(n,256,l,u,8,(d,f)=>{n.beginPath(),n.ellipse(d,f,h,h*.72,s()*3,0,Ne),n.fill()}),n.globalAlpha=.3,n.fillStyle="#5e5242",n.beginPath(),n.ellipse(l+1,u+h*.55,h,h*.35,0,0,Ne),n.fill()}n.globalAlpha=1,n.globalCompositeOperation="destination-in";const a=n.createLinearGradient(0,0,256,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.16,"rgba(0,0,0,0.82)"),a.addColorStop(.3,"rgba(0,0,0,1)"),a.addColorStop(.7,"rgba(0,0,0,1)"),a.addColorStop(.84,"rgba(0,0,0,0.82)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.globalCompositeOperation="source-over",bn(e,{aniso:i,wrapS:gn,wrapT:Go})}function c2(i){const e=wn(256,256),n=e.getContext("2d"),s=xi(7171);n.fillStyle="#705038",n.fillRect(0,0,256,256);for(let r=0;r<70;r++){const a=s()*256,c=s()*256,l=8+s()*22;n.globalAlpha=.22,n.fillStyle=["#5e402c","#7d5a3f","#8a6547","#634631"][Math.floor(s()*4)],n.beginPath(),n.ellipse(a,c,l,l*.55,s()*.5-.25,0,Ne),n.fill()}n.globalAlpha=1;const o=4;for(let r=0;r<o;r++){const a=(r+.5)*(256/o),c=n.createLinearGradient(0,a-32,0,a+32);c.addColorStop(0,"rgba(53,34,22,0)"),c.addColorStop(.42,"rgba(53,34,22,0.52)"),c.addColorStop(.5,"rgba(40,25,16,0.72)"),c.addColorStop(.58,"rgba(53,34,22,0.42)"),c.addColorStop(1,"rgba(53,34,22,0)"),n.fillStyle=c,n.fillRect(0,a-32,256,64);const l=n.createLinearGradient(0,a-28,0,a+28);l.addColorStop(0,"rgba(178,134,94,0)"),l.addColorStop(.5,"rgba(178,134,94,0.3)"),l.addColorStop(1,"rgba(178,134,94,0)"),n.fillStyle=l,n.fillRect(0,a-28,256,56),n.strokeStyle="rgba(48,30,19,0.55)",n.lineWidth=4,n.beginPath();for(let u=0;u<=256;u+=8){const h=a+Math.sin(u*.07+r*1.9)*3.5;u===0?n.moveTo(u,h):n.lineTo(u,h)}n.stroke()}for(let r=0;r<420;r++){const a=s()*256,c=s()*256,l=.8+s()*2.8;n.globalAlpha=.3+s()*.45,n.fillStyle=s()<.5?"#3f2a1b":s()<.8?"#9a7352":"#b08a66",n.beginPath(),n.ellipse(a,c,l,l*(.5+s()*.5),s()*3,0,Ne),n.fill()}return n.globalAlpha=1,bn(e,{aniso:i,repeat:!1,wrapS:gn,wrapT:gn})}function l2(i){const e=wn(256,256),n=e.getContext("2d"),s=xi(9001);n.fillStyle="#e1cfaf",n.fillRect(0,0,256,256);for(let o=0;o<4;o++){const r=o*64;n.fillStyle=["rgba(255,246,222,0.22)","rgba(142,104,60,0.10)","rgba(255,246,222,0.1)","rgba(110,80,45,0.12)"][o],n.fillRect(r,0,64,256);for(let a=0;a<16;a++){const c=r+6+s()*52;n.strokeStyle=s()<.55?"rgba(107,76,42,0.26)":"rgba(255,247,226,0.24)",n.lineWidth=.8+s()*1.6,n.beginPath(),n.moveTo(c,0);for(let l=0;l<=256;l+=16)n.lineTo(c+Math.sin(l*.045+s()*4)*2.2,l);n.stroke()}if(s()<.6){const a=r+18+s()*28,c=30+s()*196;n.strokeStyle="rgba(96,66,36,0.35)",n.lineWidth=1.3,n.beginPath(),n.ellipse(a,c,4.5,7.5,.2,0,Ne),n.stroke(),n.beginPath(),n.ellipse(a,c,2,3.6,.2,0,Ne),n.stroke()}n.fillStyle="rgba(82,56,30,0.34)",n.fillRect(r,0,2,256),n.fillStyle="rgba(255,247,228,0.3)",n.fillRect(r+2,0,1.5,256)}return bn(e,{aniso:i})}function u2(i){const e=wn(256,256),n=e.getContext("2d"),s=xi(2211);n.fillStyle="#b96746",n.fillRect(0,0,256,256);const o=8,r=256/o,a=42;for(let c=0;c<o;c++){const l=c*r,u=c%2===0?0:-a/2;for(let h=u;h<256+a;h+=a){const d=["#c97450","#bd6545","#d2835c","#b25a3f","#c66f4d","#cf7c55"][Math.floor(s()*6)];n.fillStyle=d,n.beginPath(),n.roundRect(h+1.5,l+1,a-3,r-3,[1,1,7,7]),n.fill(),n.fillStyle="rgba(80,44,28,0.16)",n.fillRect(h+4,l+r-8,a-8,3),n.fillStyle="rgba(255,220,180,0.2)",n.fillRect(h+5,l+4,a-10,2.5)}n.fillStyle="rgba(70,35,22,0.36)",n.fillRect(0,l+r-2.5,256,3)}return bn(e,{aniso:i})}function h2(i){const e=wn(256,256),n=e.getContext("2d"),s=xi(5555);n.fillStyle="#8d897e",n.fillRect(0,0,256,256);const o=5,r=256/o;for(let a=0;a<o;a++){const c=a*r,l=a%2===0?-10:-35;for(let u=l;u<306;u+=52+s()*10){const h=44+s()*8,d=r-8;n.fillStyle=["#b4ad9c","#a39d90","#c2b9a5","#98948a","#b9b09c","#a8a08f"][Math.floor(s()*6)],n.beginPath(),n.roundRect(u+3,c+4,h,d,9+s()*6),n.fill(),n.fillStyle="rgba(255,250,235,0.2)",n.beginPath(),n.roundRect(u+8,c+7,h-12,d*.3,6),n.fill()}}for(let a=0;a<350;a++)n.fillStyle=s()<.5?"rgba(70,68,62,0.16)":"rgba(255,250,238,0.18)",n.fillRect(s()*256,s()*256,1.5+s()*2.5,1.5+s()*2);return bn(e,{aniso:i})}function d2(i){const e=wn(256,256),n=e.getContext("2d"),s=xi(8123);n.fillStyle="#d8c6ab",n.fillRect(0,0,256,256);const o=21,r=52,a=5;let c=0;for(let l=0;l<256+o;l+=o+a,c++){const u=c%2===0?0:-28.5;for(let h=u;h<256+r;h+=r+a)n.fillStyle=["#b86a52","#a85c47","#c47a5f","#b1614a","#cf8a6e","#9e5541"][Math.floor(s()*6)],n.beginPath(),n.roundRect(h,l,r,o,3),n.fill(),n.fillStyle="rgba(255,220,190,0.16)",n.fillRect(h+3,l+3,r-6,3)}return bn(e,{aniso:i})}function f2(i){const e=wn(256,256),n=e.getContext("2d"),s=xi(3311);n.fillStyle="#f2e6d1",n.fillRect(0,0,256,256);for(let o=0;o<55;o++){const r=s()*256,a=s()*256,c=15+s()*45;n.fillStyle=s()<.5?"rgba(212,190,155,0.16)":"rgba(255,250,238,0.3)",n.beginPath(),n.ellipse(r,a,c,c*.6,s()*3,0,Ne),n.fill()}for(let o=0;o<850;o++)n.fillStyle=s()<.5?"rgba(150,125,90,0.13)":"rgba(255,255,250,0.3)",n.fillRect(s()*256,s()*256,1+s()*2.4,1+s()*2.4);return bn(e,{aniso:i})}function p2(i){const e=wn(128,128),n=e.getContext("2d"),s=xi(6060);n.fillStyle="#8d6b4e",n.fillRect(0,0,128,128);for(let o=0;o<46;o++){const r=s()*128,a=1.5+s()*4;n.strokeStyle=s()<.55?"rgba(68,47,32,0.45)":"rgba(190,156,116,0.36)",n.lineWidth=a,n.beginPath(),n.moveTo(r,-5);for(let c=0;c<=136;c+=12)n.lineTo(r+Math.sin(c*.08+o)*4,c);n.stroke()}return bn(e,{aniso:i})}function m2(i){const e=wn(128,128),n=e.getContext("2d"),s=xi(6161);n.fillStyle="#e9e1d1",n.fillRect(0,0,128,128);for(let o=0;o<34;o++){const r=s()*128,a=s()*128,c=5+s()*14,l=2+s()*4;n.fillStyle="rgba(55,48,40,0.72)",n.beginPath(),n.ellipse(r,a,c,l,0,0,Ne),n.fill()}for(let o=0;o<14;o++)n.fillStyle="rgba(170,154,128,0.35)",n.fillRect(s()*128,s()*128,2+s()*3,20+s()*40);return bn(e,{aniso:i})}function g2(i){const e=wn(64,64),n=e.getContext("2d");for(let s=0;s<4;s++)n.fillStyle=s%2===0?"#f6ecd7":"#5d8a64",n.fillRect(s*16,0,16,64);n.fillStyle="rgba(60,70,50,0.05)";for(let s=0;s<64;s+=3)n.fillRect(0,s,64,1);return bn(e,{aniso:i})}function x2(i){const n=wn(128,128),s=n.getContext("2d"),o=xi(3030),r=["#5c8a3e","#6f9c49","#84ad56","#98bd64","#4f7c38","#a8c873"];s.lineCap="round";for(let a=0;a<13;a++){const c=64+(o()-.5)*42,l=c+(o()-.5)*78,u=8+o()*44,h=c+(l-c)*.2+(o()-.5)*16,d=128-(128-u)*.62;s.strokeStyle=r[Math.floor(o()*r.length)],s.lineWidth=3.5+o()*3.5,s.beginPath(),s.moveTo(c,132),s.quadraticCurveTo(h,d,l,u),s.stroke(),s.strokeStyle="rgba(210,230,150,0.35)",s.lineWidth=1.2,s.beginPath(),s.moveTo(c+1,124),s.quadraticCurveTo(h+1,d,l,u+3),s.stroke()}return bn(n,{aniso:i,repeat:!1,wrapS:gn,wrapT:gn})}function Sa(i,t,e,n){const r=wn(64,96),a=r.getContext("2d");a.lineCap="round",a.strokeStyle="#5f8a48",a.lineWidth=3.2,a.beginPath(),a.moveTo(32,96),a.quadraticCurveTo(28,72,32,46),a.stroke(),a.fillStyle="#6d9850";for(const c of[-1,1])a.beginPath(),a.ellipse(32+c*10,72-(c>0?8:0),10,4.4,c*.6,0,Ne),a.fill();a.fillStyle=i;for(let c=0;c<6;c++){const l=c/6*Ne+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*11,36+Math.sin(l)*11,10,7,l,0,Ne),a.fill()}a.fillStyle=t,a.globalAlpha=.35;for(let c=0;c<6;c++){const l=c/6*Ne+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*15,36+Math.sin(l)*15,4,3,l,0,Ne),a.fill()}return a.globalAlpha=1,a.fillStyle=e,a.beginPath(),a.arc(32,36,6.5,0,Ne),a.fill(),a.fillStyle="rgba(255,255,255,0.45)",a.beginPath(),a.arc(30,34,2.4,0,Ne),a.fill(),bn(r,{aniso:n,repeat:!1,wrapS:gn,wrapT:gn})}function v2(i){const e=wn(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,240,200,0.9)"),s.addColorStop(.6,"rgba(255,220,140,0.3)"),s.addColorStop(1,"rgba(255,220,140,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),bn(e,{aniso:i,repeat:!1,wrapS:gn,wrapT:gn})}function tl(i){const e=wn(128,128),n=e.getContext("2d");if(n.fillStyle="rgba(20,35,24,0.24)",n.beginPath(),n.ellipse(64,118,28,6,0,0,Ne),n.fill(),n.fillStyle="#fff8e8",n.strokeStyle="#2f5135",n.lineWidth=7,n.beginPath(),n.arc(64,56,44,0,Ne),n.fill(),n.stroke(),n.strokeStyle="rgba(233,181,84,0.8)",n.lineWidth=3,n.beginPath(),n.arc(64,56,35,0,Ne),n.stroke(),i==="wheat")for(const[s,o]of[[-13,-.32],[0,0],[13,.32]]){n.save(),n.translate(64+s*.45,86),n.rotate(o),n.strokeStyle="#b38032",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-36),n.stroke();for(let r=0;r<4;r++)n.fillStyle=r%2?"#f1c45e":"#e7b247",n.strokeStyle="#b38032",n.lineWidth=2,n.beginPath(),n.ellipse(-6,-38-r*8,6,9,-.5,0,Ne),n.fill(),n.stroke(),n.beginPath(),n.ellipse(6,-41-r*8,6,9,.5,0,Ne),n.fill(),n.stroke();n.restore()}else if(i==="carrot"){n.save(),n.translate(64,62),n.strokeStyle="#5e9245",n.lineWidth=5,n.lineCap="round";for(const[s,o]of[[-.5,24],[0,30],[.5,24]])n.beginPath(),n.moveTo(0,4),n.quadraticCurveTo(Math.sin(s)*o*.5,-o*.55,Math.sin(s)*o,-o),n.stroke();n.fillStyle="#ef8b3a",n.strokeStyle="#b05a22",n.lineWidth=3.5,n.beginPath(),n.moveTo(-15,2),n.quadraticCurveTo(-14,16,0,36),n.quadraticCurveTo(14,16,15,2),n.quadraticCurveTo(0,-5,-15,2),n.fill(),n.stroke(),n.strokeStyle="rgba(160,75,25,0.6)",n.lineWidth=2.4;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(-8+s*1.2,8+s*7),n.lineTo(3+s*.8,7+s*7),n.stroke();n.restore()}else{n.fillStyle="#eb8b3c",n.strokeStyle="#a9541e",n.lineWidth=3.5;for(const[s,o,r]of[[-17,14,21],[17,14,21],[0,15,24]])n.beginPath(),n.ellipse(64+s,62,o,r,0,0,Ne),n.fill(),n.stroke();n.fillStyle="#f5a553",n.beginPath(),n.ellipse(64,60,8,21,0,0,Ne),n.fill(),n.strokeStyle="#4e7a3d",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(64,42),n.quadraticCurveTo(65,31,73,29),n.stroke()}return bn(e,{repeat:!1,mip:!1})}function _2(i,t={}){const{width:e=512,height:n=144,bg:s="#2d4a33",fg:o="#f8efdc",accent:r="#e9b554",border:a="#e9b554"}=t,c=wn(e,n),l=c.getContext("2d");return l.fillStyle=s,l.beginPath(),l.roundRect(3,3,e-6,n-6,22),l.fill(),l.strokeStyle=a,l.lineWidth=5,l.beginPath(),l.roundRect(12,12,e-24,n-24,15),l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle=o,l.font=`600 ${n*.46}px "Fraunces Variable", Georgia, serif`,l.fillText(i[0],e/2,i[1]?n*.42:n*.52),i[1]&&(l.fillStyle=r,l.font=`800 ${n*.17}px "Nunito Variable", system-ui, sans-serif`,l.fillText(i[1].toUpperCase(),e/2,n*.74)),bn(c,{repeat:!1,mip:!1})}function y2(){const e=wn(640,190),n=e.getContext("2d");n.fillStyle="#f6ecd8",n.beginPath(),n.roundRect(6,6,628,178,34),n.fill(),n.strokeStyle="#2f5135",n.lineWidth=8,n.beginPath(),n.roundRect(14,14,612,162,28),n.stroke(),n.textAlign="center",n.fillStyle="#2f5135",n.font='600 92px "Fraunces Variable", Georgia, serif',n.fillText("ReFarm",640/2,100),n.fillStyle="#b18036",n.font='800 24px "Nunito Variable", system-ui, sans-serif',n.fillText("GROWN WITH CARE",640/2,154),n.fillStyle="#6f9852";for(const s of[-1,1])n.save(),n.translate(640/2+s*185,72),n.rotate(s*.55),n.beginPath(),n.ellipse(0,0,24,11,0,0,Ne),n.fill(),n.restore();return bn(e,{repeat:!1,mip:!1})}function M2(i){const t=Math.min(4,i.capabilities.getMaxAnisotropy?.()||1);return{grass:r2(t),path:a2(t),soil:c2(t),wood:l2(t),roof:u2(t),stone:h2(t),brick:d2(t),plaster:f2(t),bark:p2(t),barkWhite:m2(t),awning:g2(t),tuft:x2(t),glow:v2(t),flowerWhite:Sa("#fffdf4","#e8e1cf","#f0bf3f",t),flowerYellow:Sa("#f5cd4f","#dba73c","#b87a2a",t),flowerPink:Sa("#f3a6b8","#da7f98","#f2c84a",t),flowerLilac:Sa("#b9a4e3","#927cc5","#f2cc58",t)}}const oe={START:{x:.8,z:10.4},BOUNDARY_RADIUS:32.5,FIELD:{xs:[-9.3,-6.2,-3.1],zs:[1.2,4.25,7.3],frameSize:2.62},POND:{x:13.5,z:-1.2,r:4.35,depth:2.65},INTERIOR:{x:0,z:72,floorY:.17,minX:-4.45,maxX:4.45,minZ:68.55,maxZ:75.28,entry:{x:0,z:73.7,yaw:0},exit:{x:5.5,z:-4.95,yaw:Math.PI},colliders:[{minX:-3.95,maxX:-1.62,minZ:68.5,maxZ:71.02},{minX:3.38,maxX:4.6,minZ:68.5,maxZ:72.32},{minX:-4.6,maxX:-3.98,minZ:71.32,maxZ:73.65},{minX:-3.55,maxX:-2.05,minZ:72.32,maxZ:73.5},{minX:0,maxX:1.82,minZ:70.38,maxZ:72.95},{minX:3.9,maxX:4.6,minZ:72.82,maxZ:74.28},{minX:-4.5,maxX:-3.58,minZ:74.15,maxZ:75.1}],spots:[{id:"bed",name:"Patchwork Bed",x:-2,z:70.95,radius:1.02,pos:[-3,1.02,69.85]},{id:"fire",name:"Stone Hearth",x:-2.4,z:72.25,radius:.95,pos:[-4,1.28,72.5]},{id:"radio",name:"Little Radio",x:-3.2,z:74.32,radius:.95,pos:[-3.92,1.3,74.52]},{id:"door",name:"Cottage Door",x:0,z:75.08,radius:1.02,pos:[0,1.62,75.46]},{id:"kettle",name:"Kitchen Kettle",x:2.92,z:70.35,radius:1.06,pos:[3.9,1.62,69.5]},{id:"shelf",name:"Farm Bookshelf",x:3.38,z:73.52,radius:1.06,pos:[4,1.7,73.55]}]},STAND:{x:5.4},WELL:{x:1.2,z:-2.8},BARN:{x:-10.6,z:-11.2},WINDMILL:{x:15.5,z:-18.5},GARDEN:{minX:1.2,maxX:4,minZ:-6.65,maxZ:-4.25},PATHS:[{name:"lane",width:2.3,surface:"gravel",pts:[[.95,16.2],[.8,11.4],[1.25,7.7],[2.3,4.7],[3.6,2.4],[4.75,1.45]]},{name:"cottage",width:1.9,surface:"dirt",pts:[[3.55,2.45],[4.45,.1],[5.25,-2.6],[5.55,-4.75]]},{name:"field",width:1.55,surface:"dirt",pts:[[2,5],[.4,5.05],[-1.3,4.9],[-2.2,4.3]]},{name:"pond",width:1.5,surface:"gravel",pts:[[4.75,1.45],[6.2,.85],[8,.25],[8.95,-.45]]}],STATIONS:[{id:"home",name:"Rosewood Cottage",x:5.5,z:-4.55,radius:2.35},{id:"stand",name:"Farm Stand",x:5.4,z:2.95,radius:2.55},{id:"well",name:"Old Stone Well",x:1.2,z:-2.8,radius:2.2},{id:"pond",name:"Willow Pond",x:13.5,z:-1.2,radius:6.6}]},Ue={wheat:{name:"Wheat",seedCost:4,sell:12,growTime:26,seedPack:3,color:"#e9b554",xp:8},carrot:{name:"Carrot",seedCost:6,sell:20,growTime:34,seedPack:3,color:"#ef8c3c",xp:12},pumpkin:{name:"Pumpkin",seedCost:11,sell:44,growTime:48,seedPack:2,color:"#ea8738",xp:20}},ri={egg:{name:"Fresh Egg",sell:10,icon:"egg",tone:"egg"},wool:{name:"Fluffy Wool",sell:28,icon:"wool",tone:"wool"},feather:{name:"Soft Feather",sell:7,icon:"feather",tone:"feather"}},On=[{id:"clucky",type:"chicken",kind:"Hen",name:"Clucky",product:"egg",color:16050127,accent:14254922,zone:{x:9.3,z:6.9,r:1.85}},{id:"nugget",type:"chicken",kind:"Hen",name:"Nugget",product:"egg",color:15185243,accent:12151615,zone:{x:9.2,z:6.8,r:1.9}},{id:"pip",type:"chicken",kind:"Hen",name:"Pip",product:"egg",color:13466448,accent:10112820,zone:{x:9.4,z:7,r:1.8}},{id:"clover",type:"sheep",kind:"Ewe",name:"Clover",product:"wool",color:15985368,accent:4931640,zone:{x:-6.1,z:11.7,r:2}},{id:"biscuit",type:"sheep",kind:"Ram",name:"Biscuit",product:"wool",color:15721421,accent:5325626,zone:{x:-4.3,z:13.2,r:1.75}},{id:"puddles",type:"duck",kind:"Duck",name:"Puddles",product:"feather",color:16249314,accent:15040826,zone:{x:11,z:-.8,r:.85}},{id:"daisy",type:"duck",kind:"Duck",name:"Daisy",product:"feather",color:15918792,accent:14513460,zone:{x:11.3,z:-1.7,r:.8}}],Di=[{id:"bluegill",name:"Bluegill",rarity:"Common",weight:46,sell:16,xp:4,size:"Palm-sized",color:"#6fa7b8",desc:"A sunny little panfish that nibbles all afternoon."},{id:"carp",name:"Pond Carp",rarity:"Common",weight:27,sell:26,xp:6,size:"Hearty",color:"#b98a56",desc:"A golden-brown pond regular with a stubborn pull."},{id:"perch",name:"Sunny Perch",rarity:"Uncommon",weight:15,sell:44,xp:9,size:"Bright",color:"#e3ad4f",desc:"Striped in gold and quick as a wink."},{id:"koi",name:"Moon Koi",rarity:"Rare",weight:9,sell:82,xp:14,size:"Graceful",color:"#f2d7c4",desc:"A luminous koi said to bring luck to the garden."},{id:"whiskers",name:"Old Whiskers",rarity:"Legendary",weight:3,sell:190,xp:30,size:"Whiskered",color:"#7b6a5b",desc:"The pond’s legendary old catfish. Few ever see him."}],fs=["hoe","water","wheat","carrot","pumpkin","fishing","lantern","hand"],Hn=Math.PI*2;function zi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function tu(i,t,e){const n=i.attributes.uv;if(!n)return i;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}class eu{constructor(){this.buckets=new Map}add(t,e,n){let s=this.buckets.get(t);s||(s=[],this.buckets.set(t,s));let o=e.index?e.toNonIndexed():e;if(o.attributes.normal||o.computeVertexNormals(),!o.attributes.uv){const r=o.attributes.position.count;o.setAttribute("uv",new qe(new Float32Array(r*2),2))}for(const r of Object.keys(o.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&o.deleteAttribute(r);o.morphAttributes={},o.clearGroups(),o.applyMatrix4(n),s.push(o)}build(t){let e=0;for(const[n,s]of this.buckets){if(!n||!n.isMaterial){console.warn("ReFarm: skipped a batch with a missing material");continue}const o=qo(s,!1);if(!o){console.warn("ReFarm: could not merge a batch for",n.name||n.uuid);continue}const r=new dt(o,n);r.castShadow=!n.userData.noCast,r.receiveShadow=!n.userData.noReceive,r.matrixAutoUpdate=!1,r.updateMatrix(),t.add(r),s.forEach(a=>a.dispose()),e++}return this.buckets.clear(),e}}function w2(i,t,e,n=0,s=0,o=0,r=1,a=1,c=1){const l=new Dn(n,s,o,"YXZ");return new we().compose(new O(i,t,e),new Kn().setFromEuler(l),new O(r,a,c))}function gi(i,t,e,n,s,o,r={}){const{rx:a=0,ry:c=0,rz:l=0,sx:u=1,sy:h=1,sz:d=1,uv:f=null}=r;f&&(Array.isArray(f)?tu(e,f[0],f[1]):tu(e,f,f)),i.add(t,e,w2(n,s,o,a,c,l,u,h,d))}function $(i,t,e,n,s,o,r,a,c={}){gi(i,t,new on(e,n,s),o,r,a,c)}function de(i,t,e,n,s,o,r,a,c={}){const l=c.seg??10;gi(i,t,new pe(e,n,s,l,1,!!c.open),o,r,a,c)}function mn(i,t,e,n,s,o,r,a={}){const c=a.seg??10;gi(i,t,new pn(e,n,c,1,!!a.open),s,o,r,a)}function Bn(i,t,e,n,s,o,r={}){gi(i,t,new Kt(e,r.ws??10,r.hs??7),n,s,o,r)}function xn(i,t,e,n,s,o,r={}){gi(i,t,new si(e,r.detail??1),n,s,o,r)}function Pd(i,t,e,n,s,o,r,a={}){const c=new Rn(e,n),l=new _n({map:t,roughness:.62,metalness:0,transparent:!!a.transparent,side:a.doubleSide?Oe:Zi}),u=new dt(c,l);return u.position.set(s,o,r),u.rotation.set(a.rx??0,a.ry??0,a.rz??0),u.receiveShadow=!0,i.add(u),u}function u0(i,t,e,n,s,o,r={}){const{batch:a,mats:c}=i,{shutters:l=!0,flowerBox:u=!0}=r;if($(a,c.woodCream,s+.34,.14,.18,t,e+o/2+.07,n,{uv:[1,.2]}),$(a,c.woodCream,s+.34,.14,.18,t,e-o/2-.07,n,{uv:[1,.2]}),$(a,c.woodCream,.14,o,.18,t-s/2-.07,e,n,{uv:[.2,1]}),$(a,c.woodCream,.14,o,.18,t+s/2+.07,e,n,{uv:[.2,1]}),$(a,c.glass,s,o,.06,t,e,n+.035),$(a,c.woodCream,.055,o,.08,t,e,n+.07),$(a,c.woodCream,s,.055,.08,t,e,n+.07),$(a,c.woodCream,s+.16,.07,.24,t,e-o/2-.15,n+.07),l)for(const h of[-1,1]){$(a,c.matShutter,.36,o+.14,.07,t+h*(s/2+.36),e,n+.05,{uv:[.5,1]});for(let d=-1;d<=1;d++)$(a,c.matShutterDark,.28,.045,.03,t+h*(s/2+.36),e+d*o*.28,n+.095)}if(u){$(a,c.woodDark,s+.2,.22,.28,t,e-o/2-.29,n+.2,{uv:[1,.3]}),$(a,c.soilBase,s+.12,.06,.2,t,e-o/2-.17,n+.2,{uv:[1,.25]});const h=zi(Math.floor(t*37+e*11)),d=[c.blossomPink,c.blossomYellow,c.blossomWhite,c.blossomLilac,c.blossomRed];for(let f=0;f<6;f++){const g=t-s/2+.1+f/5*(s-.2)+(h()-.5)*.06;xn(a,c.foliageC,.11,g,e-o/2-.1+h()*.04,n+.22+(h()-.5)*.08,{detail:0,sx:1.15,sy:.8,sz:1}),xn(a,d[Math.floor(h()*d.length)],.075,g+(h()-.5)*.1,e-o/2-0+h()*.08,n+.27+(h()-.5)*.07,{detail:0})}}}function h0(i,t,e,n,s,o,r){const{batch:a,mats:c}=i,l=e+t*.05;$(a,c.woodCream,.18,.14,o+.34,l,n+r/2+.07,s,{uv:[.2,1]}),$(a,c.woodCream,.18,.14,o+.34,l,n-r/2-.07,s,{uv:[.2,1]}),$(a,c.woodCream,.18,r,.14,l,n,s-o/2-.07,{uv:[1,.2]}),$(a,c.woodCream,.18,r,.14,l,n,s+o/2+.07,{uv:[1,.2]}),$(a,c.glass,.06,r,o,e+t*.035,n,s),$(a,c.woodCream,.08,r,.055,e+t*.07,n,s),$(a,c.woodCream,.08,.055,o,e+t*.07,n,s);for(const u of[-1,1])$(a,c.matShutter,.07,r+.14,.36,e+t*.06,n,s+u*(o/2+.36),{uv:[.5,1]});$(a,c.woodCream,.26,.08,o+.16,e+t*.1,n-r/2-.15,s)}function b2(i){const{batch:t,mats:e,scene:n}=i,s=5.5,o=-7.2,r=-11.4,a=-9.3,c=6.4,l=3.45;$(t,e.stone,c+.34,.35,4.6,s,.175,a,{uv:[5,.8]}),$(t,e.plaster,c,3.1,4.2,s,.35+1.55,a,{uv:[3.2,1.6]});for(const v of[-1,1]){for(const A of[-1,1])$(t,e.woodDark,.17,3.16,.17,s+v*(c/2-.02),1.9,a+A*2.08,{uv:[.25,2.6]});$(t,e.woodDark,.14,.18,4.28,s+v*(c/2+.03),l-.03,a,{uv:[.25,2.8]}),$(t,e.woodDark,.14,.16,4.28,s+v*(c/2+.03),.43,a,{uv:[.25,2.8]})}$(t,e.woodDark,c+.12,.17,.14,s,l-.03,o+.03,{uv:[3.6,.25]}),$(t,e.woodDark,c+.12,.15,.14,s,.43,o+.03,{uv:[3.6,.25]}),$(t,e.woodDark,c+.12,.17,.14,s,l-.03,r-.03,{uv:[3.6,.25]});const u=new Pu;u.moveTo(-c/2,0),u.lineTo(c/2,0),u.lineTo(0,2.42),u.closePath();const h=new ec(u,{depth:.16,bevelEnabled:!1});gi(t,e.plaster,h,s,l,o-.1,{uv:[.28,.28]}),$(t,e.woodDark,.13,2.45,.1,s,l+1.18,o+.08),$(t,e.woodDark,2.9,.13,.1,s,l+.95,o+.08);for(const v of[-1,1])$(t,e.woodDark,2.25,.11,.09,s+v*1.45,l+.42,o+.07,{rz:v*-.56});$(t,e.woodCream,.86,.08,.14,s,l+1.26,o+.1),$(t,e.woodCream,.86,.08,.14,s,l+.6,o+.1),$(t,e.woodCream,.08,.74,.14,s-.39,l+.93,o+.1),$(t,e.woodCream,.08,.74,.14,s+.39,l+.93,o+.1),$(t,e.glass,.72,.6,.06,s,l+.93,o+.11),$(t,e.woodCream,.045,.62,.08,s,l+.93,o+.15),$(t,e.woodCream,.72,.045,.08,s,l+.93,o+.15);const d=Math.atan2(2.4,3.2),f=3.95,g=f/Math.cos(d);for(const v of[-1,1]){const A=s+v*f*.5,P=l+(3.2-f*.5)*Math.tan(d)+.11;$(t,e.roof,g,.2,5.35,A,P,a-.12,{rz:-v*d,uv:[4.2,4.4]})}$(t,e.roofRidge,.34,.16,5.42,s,l+2.42,a-.12,{uv:[.4,4]});for(const v of[-1,1])$(t,e.woodCream,.1,.2,5.4,s+v*3.92,l-.53,a-.12);$(t,e.brick,.74,3.3,.74,7.55,5.35,-9.95,{uv:[1.1,4.2]}),$(t,e.stone,.9,.16,.9,7.55,7.04,-9.95,{uv:[1.5,.3]}),$(t,e.stone,.54,.22,.54,7.55,7.2,-9.95,{uv:[.9,.4]}),u0(i,3.65,2,o+.06,1.08,1.02),u0(i,7.42,2,o+.06,1.02,1.02),h0(i,-1,s-c/2,1.95,-9.15,.95,.95),h0(i,1,s+c/2,1.95,-9.15,.95,.95),$(t,e.woodCream,.14,2.1,.16,s-.55,1.42,o+.06,{uv:[.2,1.8]}),$(t,e.woodCream,.14,2.1,.16,s+.55,1.42,o+.06,{uv:[.2,1.8]});const x=new an(.5,.07,6,22,Math.PI);gi(t,e.woodCream,x,s,2.33,o+.06,{uv:[2.4,.3]});const m=new fe;m.name="cottage-door",m.position.set(s-.48,0,o+.03);const p=(v,A,P,L,N,M=null)=>{M&&tu(A,M[0],M[1]);const b=new dt(A,v);b.position.set(P,L,N),b.castShadow=!0,b.receiveShadow=!0,m.add(b)};p(e.matDoor,new on(.96,1.98,.09),.48,1.34,0,[.8,1.7]),p(e.matDoor,new Wo(.48,22,0,Math.PI),.48,2.33,.05);for(const v of[-.26,0,.26])p(e.matDoorDark,new on(.035,1.95,.03),.48+v,1.34,.055);p(e.brass,new an(.155,.038,6,16),.48,2.03,.07),p(e.glass,new Wo(.135,16),.48,2.03,.065),p(e.brass,new Kt(.06,8,6),.82,1.38,.09),n.add(m),$(t,e.stone,1.36,.09,.55,s,.4,o+.3,{uv:[1.6,.5]}),$(t,e.wood,3.62,.2,1.55,s,.31,-6.43,{uv:[3.2,1.4]}),$(t,e.woodDark,3.7,.16,.16,s,.22,-5.68,{uv:[3.2,.2]}),$(t,e.wood,2.3,.14,.5,s,.25,-5.5,{uv:[2.2,.5]}),$(t,e.stone,2.5,.12,.5,s,.1,-5.08,{uv:[2.2,.5]});for(const v of[-1,1]){const A=s+v*1.64;$(t,e.woodCream,.15,2.46,.15,A,1.63,-5.86,{uv:[.25,2]}),$(t,e.woodCream,.2,.12,.2,A,2.86,-5.86),$(t,e.stone,.26,.22,.26,A,.31,-5.86,{uv:[.4,.4]}),$(t,e.woodCream,.07,.08,1.35,A,1.18,-6.5),$(t,e.woodCream,.06,.06,1.35,A,.66,-6.5);for(let L=0;L<4;L++)$(t,e.woodCream,.055,.5,.055,A,.92,-6-L*.34);const P=s+v*1.2;$(t,e.woodCream,.74,.08,.07,P,1.18,-5.86),$(t,e.woodCream,.74,.06,.06,P,.66,-5.86);for(let L=0;L<3;L++)$(t,e.woodCream,.055,.5,.055,s+v*(.86+L*.3),.92,-5.86)}$(t,e.woodCream,3.62,.16,.16,s,2.84,-5.86,{uv:[3.2,.25]});for(const v of[-1,1])$(t,e.woodCream,.14,.14,1.4,s+v*1.64,2.86,-6.52);$(t,e.roof,3.9,.13,1.9,s,3.03,-6.52,{rx:.14,uv:[3.2,1.5]}),$(t,e.woodCream,3.9,.1,.1,s,2.915,-5.59),$(t,e.woodDark,1.64,.54,.08,s,2.2,-5.86,{uv:[1.5,.5]});for(const v of[-1,1])de(t,e.metalDark,.018,.018,.42,s+v*.62,2.7,-5.86,{seg:5});Pd(n,y2(),1.56,.464,s,2.2,-5.81),$(t,e.metalDark,.06,.06,.3,6.86,2.9,o+.17),de(t,e.metalDark,.018,.018,.28,6.86,2.75,o+.3,{seg:5}),$(t,e.lantern,.2,.28,.2,6.86,2.5,o+.3),$(t,e.metalDark,.27,.06,.27,6.86,2.67,o+.3),$(t,e.metalDark,.24,.05,.24,6.86,2.34,o+.3),de(t,e.metalDark,.018,.018,.32,s-1.64,2.62,-5.62,{seg:5}),$(t,e.lantern,.2,.27,.2,s-1.64,2.36,-5.62),$(t,e.metalDark,.27,.06,.27,s-1.64,2.52,-5.62),$(t,e.metalDark,.23,.05,.23,s-1.64,2.2,-5.62);const y=zi(1414),w=[e.foliageA,e.foliageB,e.foliageC];for(const[v,A,P,L]of[[8.95,.48,-6.85,.55],[8.45,.36,-6.55,.4],[2.05,.42,-6.9,.45]]){for(let N=0;N<4;N++)xn(t,w[N%3],L*(.7+y()*.4),v+(y()-.5)*L*1.2,A+(y()-.5)*L*.5,P+(y()-.5)*L*.9,{detail:1,sy:.85});for(let N=0;N<7;N++)xn(t,[e.blossomPink,e.blossomWhite,e.blossomLilac][N%3],.075+y()*.035,v+(y()-.5)*L*1.6,A+.15+y()*L*.7,P+.2+y()*L*.7,{detail:0})}return{smokeOrigin:new O(7.55,7.36,-9.95),porchLight:new O(5.5-1.64,2.36,-5.42),catSpot:new O(4.38,.41,-6.4),door:m}}function S2(i){const{batch:t,mats:e}=i,n=oe.BARN.x,s=oe.BARN.z,o=6.2;$(t,e.stone,o+.34,.34,5.3,n,.17,s,{uv:[5,.8]}),$(t,e.barnRed,o,3.65,5,n,.3+1.825,s,{uv:[5.2,3.2]});for(const d of[-1,1])for(const f of[-1,1])$(t,e.woodCream,.17,3.7,.17,n+d*(o/2-.01),2.12,s+f*2.5,{uv:[.25,3]});for(const d of[s-2.53,s+2.53])$(t,e.woodCream,o+.2,.18,.12,n,3.94,d,{uv:[5,.25]});const r=new Pu;r.moveTo(-o/2,0),r.lineTo(o/2,0),r.lineTo(2.55,.95),r.lineTo(1.55,1.9),r.lineTo(0,2.45),r.lineTo(-1.55,1.9),r.lineTo(-2.55,.95),r.closePath();for(const d of[s+2.43,s-2.56])gi(t,e.barnRed,new ec(r,{depth:.14,bevelEnabled:!1}),n,3.6,d,{uv:[.3,.3]});const a=[[0,2.52],[1.55,1.95],[2.8,1],[3.48,-.12]];for(const d of[-1,1])for(let f=0;f<a.length-1;f++){const[g,x]=a[f],[m,p]=a[f+1],y=(g+m)/2,w=(x+p)/2,v=m-g,A=p-x,P=Math.hypot(v,A)+(f===a.length-2?.18:.04),L=Math.atan2(A,v);$(t,e.barnRoof,P,.2,5.72,n+d*y,3.6+w+.07,s-.06,{rz:d*L,uv:[P/1.2,4.6]})}$(t,e.roofRidgeBarn,.34,.15,5.74,n,6.2,s-.06,{uv:[.4,4.6]});const c=s+2.53;$(t,e.barnDoor,1.22,2.8,.1,n-.64,1.52,c,{uv:[1.1,2.5]}),$(t,e.barnDoor,1.22,2.8,.1,n+.64,1.52,c,{uv:[1.1,2.5]});for(const d of[-1,1]){$(t,e.woodCream,.18,3.02,.16,n+d*1.36,1.62,c+.02,{uv:[.25,2.4]});const f=n+d*.64;$(t,e.woodCream,.1,2.86,.09,f,1.52,c+.09,{rz:.41}),$(t,e.woodCream,.1,2.86,.09,f,1.52,c+.09,{rz:-.41}),$(t,e.woodCream,1.22,.13,.09,f,1.52,c+.085),$(t,e.woodCream,1.22,.13,.09,f,.2,c+.085),$(t,e.woodCream,1.22,.13,.09,f,2.86,c+.085)}$(t,e.woodCream,3.02,.18,.16,n,3.12,c+.02,{uv:[3,.25]}),$(t,e.woodCream,1.12,.1,.14,n,5.75,s+2.63),$(t,e.woodCream,1.12,.1,.14,n,4.75,s+2.63),$(t,e.woodCream,.1,1,.14,n-.51,5.25,s+2.63),$(t,e.woodCream,.1,1,.14,n+.51,5.25,s+2.63),$(t,e.barnDoor,.92,.9,.08,n,5.25,s+2.64,{uv:[.8,.8]}),$(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:.79}),$(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:-.79}),$(t,e.woodDark,.16,.15,1.2,n,6.02,s+3.02),de(t,e.woodDark,.07,.07,.12,n,5.9,s+3.52,{rx:Math.PI/2,seg:8}),de(t,e.rope,.022,.022,.72,n,5.55,s+3.56,{seg:5});for(const d of[-1,1])$(t,e.woodCream,.72,.08,.12,n+d*(o/2+.04),2.26,s+.2),$(t,e.woodCream,.72,.08,.12,n+d*(o/2+.04),1.62,s+.2),$(t,e.woodCream,.08,.76,.12,n+d*(o/2+.04),1.94,s-.14),$(t,e.woodCream,.08,.76,.12,n+d*(o/2+.04),1.94,s+.54),$(t,e.glass,.06,.6,.62,n+d*(o/2+.04),1.94,s+.2),$(t,e.woodCream,.08,.62,.045,n+d*(o/2+.07),1.94,s+.2),$(t,e.woodCream,.08,.045,.62,n+d*(o/2+.07),1.94,s+.2);const l=n-4.15,u=s-1.1;de(t,e.stone,1.35,1.42,1.3,l,.65,u,{seg:14,uv:[4,1]}),de(t,e.silo,1.22,1.34,4.6,l,3.6,u,{seg:14,uv:[4,2]});for(let d=0;d<4;d++){const f=.95+d*1.15,g=1.34-d*.03,x=new an(g,.055,5,18);gi(t,e.metalDark,x,l,f,u,{rx:Math.PI/2})}Bn(t,e.silo,1.3,l,5.9,u,{ws:14,hs:8,sy:.72}),de(t,e.metalDark,.08,.08,.4,l,6.85,u,{seg:6});const h=[[-6.15,.3,-8.05,.15],[-5.35,.3,-8.25,-.1],[-5.8,.84,-8.15,.05]];for(const[d,f,g,x]of h){$(t,e.straw,.95,.52,.6,d,f,g,{ry:x,uv:[.9,.5]});for(const m of[-.25,.25])$(t,e.rope,.045,.54,.62,d+m,f,g,{ry:x})}}function E2(i){const{batch:t,mats:e}=i,{x:n,z:s}=oe.WINDMILL;de(t,e.stone,1.55,1.75,2,n,1,s,{seg:12,uv:[5,.9]}),de(t,e.plaster,.86,1.44,4.35,n,4.15,s,{seg:12,uv:[5,2.4]}),de(t,e.woodDark,.94,.94,.2,n,6.38,s,{seg:12,uv:[3,.2]}),mn(t,e.roof,1.18,1.3,n,7.1,s,{seg:12,uv:[3,1.3]}),Bn(t,e.brass,.12,n,7.82,s,{ws:8,hs:6}),$(t,e.matDoor,.72,1.55,.12,n,1.1,s+1.52,{uv:[.6,1.4]}),$(t,e.woodCream,.9,.12,.16,n,1.95,s+1.47),$(t,e.woodCream,.62,.7,.1,n,4.4,s+1.13,{rx:-.14}),$(t,e.glass,.5,.58,.08,n,4.4,s+1.16,{rx:-.14}),$(t,e.woodCream,.05,.6,.1,n,4.4,s+1.2,{rx:-.14}),$(t,e.woodCream,.52,.05,.1,n,4.4,s+1.2,{rx:-.14})}function T2(i){const{batch:t,mats:e,scene:n}=i,s=oe.STAND.x,o=1.68,r=2.48;$(t,e.wood,3.1,.16,.55,s,.42,o-.45,{uv:[3,.5]}),$(t,e.wood,3.1,2.1,.12,s,1.35,o-.72,{uv:[3,2]});for(const l of[s-1.5,s+1.5])$(t,e.woodDark,.12,2.1,1.05,l,1.35,o-.25,{uv:[.2,2]});for(const l of[1.22,1.85])$(t,e.woodCream,2.86,.09,.5,s,l,o-.4,{uv:[3,.5]});$(t,e.woodCream,3.32,.9,.16,s,.55,r-.12,{uv:[3.2,.9]}),$(t,e.woodDark,3.46,.11,.68,s,1.04,r-.2,{uv:[3.2,.6]});for(const l of[-1,1])$(t,e.woodCream,.16,.9,.75,s+l*1.58,.55,r-.55,{uv:[.9,.8]});for(let l=0;l<5;l++)$(t,e.wood,.05,.78,.05,s-1.3+l*.65,.55,r-.03,{uv:[.1,.8]});for(const l of[-1,1])$(t,e.woodDark,.14,2.72,.14,s+l*1.64,1.36,r-.02,{uv:[.2,2.4]}),$(t,e.woodDark,.14,3.05,.14,s+l*1.64,1.52,o-.72,{uv:[.2,2.6]});$(t,e.woodDark,3.48,.13,.13,s,2.63,r-.02),$(t,e.woodDark,3.48,.13,.13,s,3.02,o-.72),$(t,e.awning,3.88,.075,2.12,s,2.86,o+.22,{rx:.13,uv:[3.4,1.7]}),$(t,e.woodDark,3.92,.07,.08,s,2.7,r+.34);for(let l=0;l<10;l++){const u=s-1.78+l*.395;$(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.38,.26,.045,u,2.58,r+.265),de(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.19,.19,.045,u,2.45,r+.265,{rx:Math.PI/2,seg:10,open:!1})}$(t,e.woodDark,1.86,.48,.07,s,2.16,r+.19,{uv:[1.8,.4]});for(const l of[-1,1])de(t,e.metalDark,.018,.018,.25,s+l*.68,2.5,r+.19,{seg:5});Pd(n,_2(["FARM STAND","fresh from the field"],{width:560,height:150,bg:"#2f5135",fg:"#f8efdc",accent:"#e9b554",border:"#e9b554"}),1.78,.477,s,2.16,r+.23);const a=1.16,c=r-.2;for(const[l,u]of[[s-1.08,"pumpkin"],[s-.32,"carrot"],[s+.46,"greens"],[s+1.16,"pumpkin"]]){$(t,e.wood,.62,.16,.48,l,a,c,{uv:[.6,.4]}),$(t,e.woodDark,.62,.1,.045,l,a+.04,c+.225),$(t,e.woodDark,.62,.1,.045,l,a+.04,c-.225);const h=zi(Math.floor(l*100)+7);if(u==="pumpkin")for(const d of[-.14,.15])Bn(t,e.producePumpkin,.14,l+d,a+.2,c+(h()-.5)*.1,{ws:8,hs:6,sy:.82}),de(t,e.stemGreen,.02,.028,.08,l+d+.01,a+.32,c,{seg:5,rz:.2});else if(u==="carrot")for(let d=0;d<6;d++)mn(t,e.produceCarrot,.055,.34,l-.2+d*.08,a+.24,c+(d%2?.07:-.05),{rx:.25+(h()-.5)*.2,rz:.2+(h()-.5)*.3,seg:6}),mn(t,e.stemGreen,.05,.16,l-.2+d*.08,a+.44,c+(d%2?.04:-.08),{rx:.25,rz:.2,seg:5});else for(let d=0;d<6;d++)xn(t,d%2?e.produceApple:e.produceGreen,.105,l-.18+d%3*.18,a+.19+Math.floor(d/3)*.11,c+(h()-.5)*.14,{detail:1})}for(let l=0;l<4;l++){const u=s-1.05+l*.7;de(t,e.jarGlass,.1,.11,.22,u,1.36,o-.38,{seg:9}),de(t,e.woodDark,.11,.11,.04,u,1.49,o-.38,{seg:9}),de(t,e.producePumpkin,.085,.085,.12,u,1.33,o-.38,{seg:8})}$(t,e.wood,.8,.55,.7,7.55,.3,1.85,{ry:.2,uv:[.8,.5]}),$(t,e.wood,.7,.5,.62,7.52,.84,1.83,{ry:-.1,uv:[.7,.5]}),Bn(t,e.producePumpkin,.27,7.5,1.28,1.83,{ws:9,hs:7,sy:.8}),de(t,e.stemGreen,.035,.045,.14,7.52,1.52,1.83,{rz:.2,seg:5});for(const l of[-1,1])$(t,e.lantern,.17,.23,.17,s+l*1.64,2.3,r+.12),$(t,e.metalDark,.23,.05,.23,s+l*1.64,2.44,r+.12),$(t,e.metalDark,.2,.05,.2,s+l*1.64,2.17,r+.12);return{lightPos:new O(s,2.28,r+.35)}}function A2(i){const{batch:t,mats:e}=i,{x:n,z:s}=oe.WELL;de(t,e.stone,1,1.08,.9,n,.45,s,{seg:12,uv:[4,.8]}),de(t,e.woodDark,1.08,1.12,.12,n,.92,s,{seg:12,uv:[4,.2]}),de(t,e.wellWater,.76,.76,.05,n,.94,s,{seg:14});for(let a=0;a<8;a++){const c=a/8*Hn+.2;$(t,e.stone,.34,.16,.3,n+Math.cos(c)*.87,1.03,s+Math.sin(c)*.87,{ry:-c+Math.PI/4,uv:[.5,.25]})}for(const a of[-1,1])$(t,e.woodDark,.14,2.15,.14,n+a*.98,1.08,s,{uv:[.2,2]});$(t,e.wood,2.1,.13,.13,n,2.14,s,{uv:[2,.2]}),de(t,e.woodDark,.09,.09,1.72,n,1.62,s,{rz:Math.PI/2,seg:8}),de(t,e.rope,.48,.48,.1,n,1.62,s,{rz:Math.PI/2,seg:10,open:!1}),de(t,e.rope,.02,.02,.62,n+.14,1.28,s,{seg:5}),de(t,e.wood,.19,.15,.29,n+.14,.83,s,{seg:9}),de(t,e.metalDark,.2,.2,.045,n+.14,.93,s,{seg:9});for(const a of[-1,1])$(t,e.roof,1.26,.12,1.72,n+a*.43,2.46,s,{rz:-a*.72,uv:[1.3,1.5]});$(t,e.roofRidge,.16,.13,1.75,n,2.87,s,{uv:[.2,1.5]});const o=new an(.19,.022,5,12,Math.PI);gi(t,e.metalDark,o,n+.14,.98,s,{uv:[1,.2]});const r=zi(8282);for(let a=0;a<8;a++){const c=r()*Hn,l=1.2+r()*.28;de(t,e.stemGreen,.016,.02,.22,n+Math.cos(c)*l,.11,s+Math.sin(c)*l,{seg:4}),xn(t,a%2?e.blossomWhite:e.blossomYellow,.065,n+Math.cos(c)*l,.25,s+Math.sin(c)*l,{detail:0})}}function C2(i){const{batch:t,mats:e}=i,{minX:n,maxX:s,minZ:o,maxZ:r}=oe.GARDEN,a=zi(2626);$(t,e.gardenSoil,2.26,.14,1.95,(n+s)/2,.09,(o+r)/2,{uv:[1,1]}),$(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,o+.24,{uv:[2.2,.15]}),$(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,r-.24,{uv:[2.2,.15]}),$(t,e.woodDark,.09,.13,1.85,n+.25,.1,(o+r)/2,{uv:[.15,1.8]}),$(t,e.woodDark,.09,.13,1.85,s-.25,.1,(o+r)/2,{uv:[.15,1.8]});const c=(f,g,x)=>{$(t,e.fence,x?.065:.04,.62,x?.04:.065,f,.42,g,{uv:[.08,.6]}),$(t,e.fence,x?.075:.04,.075,x?.04:.075,f,.76,g,{rz:Math.PI/4})},l=f=>{for(let g=n+.16;g<=s-.14;g+=.235)c(g,f,!0);$(t,e.fence,s-n,.065,.045,(n+s)/2,.26,f),$(t,e.fence,s-n,.065,.045,(n+s)/2,.58,f)},u=f=>{for(let g=o+.16;g<=r-.14;g+=.235)c(f,g,!1);$(t,e.fence,.045,.065,r-o,f,.26,(o+r)/2),$(t,e.fence,.045,.065,r-o,f,.58,(o+r)/2)};l(o),l(r),u(n),u(s);for(const f of[n,s])for(const g of[o,r])$(t,e.fence,.12,.88,.12,f,.44,g,{uv:[.15,.9]}),Bn(t,e.fence,.09,f,.92,g,{ws:8,hs:6});$(t,e.stone,.55,.06,.42,3.62,.06,r+.35,{uv:[.8,.6]});const h=(f,g,x,m,p)=>{de(t,e.stemGreen,.038,.055,x,f,x/2+.1,g,{rz:m,seg:6});const y=f+Math.sin(m)*x*-.96,w=.1+x*.97;for(const[L,N,M]of[[-1,.42,1],[1,.62,-1],[-1,.78,1]])Bn(t,e.foliageC,.2*M,y+L*.28,.1+x*N-.1,g+.06,{ws:8,hs:5,rz:L*.45,sy:.22,sz:.8});const v=y,A=w,P=g+.03;Bn(t,e.sunflowerCenter,.23,v,A,P,{ws:12,hs:8,sz:.28});for(let L=0;L<14;L++){const N=L/14*Hn,M=v+Math.cos(N)*.38,b=A+Math.sin(N)*.38;Bn(t,e.sunflowerPetal,.16,M,b,P-.02,{ws:8,hs:5,rz:N,sx:.52,sy:1,sz:.16})}for(let L=0;L<9;L++){const N=L/9*Hn+.2;Bn(t,e.sunflowerPetalDark,.13,v+Math.cos(N)*.27,A+Math.sin(N)*.27,P+.03,{ws:7,hs:4,rz:N,sx:.5,sy:.86,sz:.14})}};h(3.35,-6.12,1.72,-.07),h(3.56,-5.62,1.4,.08),h(1.72,-6.02,1.32,-.06);const d=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac,e.blossomRed];for(let f=0;f<34;f++){const g=n+.55+a()*(s-n-1.1),x=o+.5+a()*(r-o-1);if(Math.hypot(g-3.4,x+5.9)<.35)continue;const m=.24+a()*.3;de(t,e.stemGreen,.018,.024,m,g,.14+m/2,x,{seg:4,rz:(a()-.5)*.25}),xn(t,e.foliageB,.13+a()*.07,g+(a()-.5)*.1,.22,x,{detail:1,sy:.75}),xn(t,d[Math.floor(a()*d.length)],.075+a()*.045,g+(a()-.5)*.08,.14+m,x+(a()-.5)*.08,{detail:0})}}function R2(i){const{batch:t,mats:e}=i,n=zi(3131);for(let r=0;r<6;r++){const a=-11.85+r*2.02;$(t,e.fenceRustic,.16,1.08,.16,a,.52,-.64,{rz:(r%2?1:-1)*.025,uv:[.2,1]}),mn(t,e.fenceRustic,.11,.16,a,1.12,-.64,{rz:(r%2?-1:1)*.04,seg:4})}$(t,e.fenceRustic,10.25,.11,.09,-6.85,.44,-.59,{rz:.012,uv:[6,.12]}),$(t,e.fenceRustic,10.25,.11,.09,-6.85,.86,-.6,{rz:-.014,uv:[6,.12]});for(let r=0;r<6;r++){const a=-.64+r*1.92;$(t,e.fenceRustic,.16,1.1,.16,-11.86,.53,a,{rz:(r%2?-1:1)*.028,uv:[.2,1]}),mn(t,e.fenceRustic,.11,.16,-11.86,1.14,a,{seg:4})}for(const[r,a]of[[.44,.01],[.88,-.012]])$(t,e.fenceRustic,10.2,.11,.09,-11.8,r,4.25,{ry:Math.PI/2,rz:a,uv:[6,.12]});const s=-11.65,o=.35;$(t,e.woodDark,.12,2.55,.12,s,1.27,o,{uv:[.2,2.4]}),$(t,e.woodDark,1.95,.1,.09,s,1.84,o+.08,{rz:.04}),$(t,e.scarecrowShirt,.72,.74,.34,s,1.62,o+.04,{rz:.02,uv:[.7,.7]});for(const r of[-1,1])$(t,e.scarecrowShirt,.56,.24,.24,s+r*.56,1.8,o+.08,{rz:r*.08,uv:[.5,.25]}),mn(t,e.straw,.11,.34,s+r*.98,1.82,o+.08,{rz:-r*Math.PI/2,seg:6});$(t,e.scarecrowDenim,.44,.36,.36,s,1.36,o+.04,{uv:[.5,.4]}),$(t,e.straw,.2,.2,.03,s+.16,1.66,o+.22,{rz:.2}),$(t,e.straw,.16,.16,.03,s-.18,1.52,o+.22,{rz:-.2}),Bn(t,e.burlap,.32,s,2.25,o+.08,{ws:12,hs:9,sy:1.05}),Bn(t,e.ink,.045,s-.11,2.31,o+.36,{ws:6,hs:5}),Bn(t,e.ink,.045,s+.11,2.31,o+.36,{ws:6,hs:5}),$(t,e.strawDark,.22,.045,.04,s,2.13,o+.37,{rz:.08}),$(t,e.ink,.06,.03,.03,s-.07,2.15,o+.38,{rz:.5}),$(t,e.ink,.06,.03,.03,s+.07,2.15,o+.38,{rz:-.5}),de(t,e.straw,.52,.56,.055,s,2.5,o+.08,{seg:14,rx:.06,rz:-.05}),mn(t,e.straw,.3,.42,s,2.73,o+.08,{seg:12,rx:.06,rz:-.06}),de(t,e.scarecrowDenim,.31,.31,.07,s,2.58,o+.08,{seg:12,rx:.06,rz:-.05});for(let r=0;r<5;r++)mn(t,e.straw,.06,.26,s-.24+r*.12,1.25,o+.1,{rx:Math.PI+(n()-.5)*.5,seg:5})}function el(i,t,e,n,s,o,r={}){const{batch:a,mats:c,heightAt:l}=i,u=(l?l(t,e):0)+(r.yOffset??0),h=zi(o*131+7),d=s==="pine"?2.5:s==="birch"?3.1:2.9;if(s==="pine"){de(a,c.bark,.17*n,.32*n,d*n,t,u+d*n*.5,e,{seg:7,uv:[1,2]});const f=4;for(let g=0;g<f;g++){const x=(1.75-g*.34)*n,m=(2.3-g*.18)*n,p=u+(2.25+g*1.02)*n;mn(a,g%2?c.foliagePine:c.foliagePine2,x,m,t,p,e,{seg:8,ry:h()*Hn})}}else{const f=s==="birch"?c.barkBirch:c.bark;de(a,f,.2*n,.42*n,d*n,t,u+d*n*.5,e,{seg:8,uv:s==="birch"?[1,2.2]:[1.5,2]}),mn(a,f,.55*n,.5*n,t,u+.2*n,e,{seg:8,ry:h()*3}),s==="oak"&&(de(a,c.bark,.1*n,.2*n,1.7*n,t+.52*n,u+3.2*n,e+.1*n,{rz:-.8,seg:6}),de(a,c.bark,.08*n,.17*n,1.5*n,t-.45*n,u+3.5*n,e-.18*n,{rz:.72,seg:6}));const g=s==="birch"?[c.foliageLight,c.foliageWarm,c.foliageC]:[c.foliageA,c.foliageB,c.foliageC,c.foliageB,c.foliageWarm],x=s==="birch"?6:8,m=s==="birch"?3.5:3.7,p=s==="birch"?.95:1.45;for(let y=0;y<x;y++){const w=y/x*Hn+h()*.9,v=(y===0?0:(.45+h()*.65)*p)*n,A=(y===0?1.9:1.1+h()*.62)*n*(s==="birch"?.88:1),P=u+(y===0?m+1.75:m+h()*1.85)*n;xn(a,g[Math.floor(h()*g.length)],A,t+Math.cos(w)*v,P,e+Math.sin(w)*v,{detail:1,ry:h()*Hn,sx:1.06+h()*.14,sy:.8+h()*.2,sz:1+h()*.14})}}}function P2(i){const t=[[-15.9,3.4,1.28,"oak",11],[-14.7,-4.6,1.08,"birch",17],[-2.6,-15.6,1.32,"oak",23],[11.3,8.6,1.16,"oak",31],[18.4,6.6,1.24,"birch",37],[.7,-18.2,1.1,"oak",41],[-18.2,11.4,1.24,"oak",53],[9.9,13.8,1.05,"oak",59],[-13.2,14.5,1.12,"birch",61],[17,14.6,1.18,"oak",67],[22.4,-9.6,1.3,"oak",71],[-6,17.8,1.2,"oak",73],[-4.8,-21.5,1.38,"pine",79],[7.6,-22.8,1.4,"pine",83],[22,-18.3,1.25,"pine",89],[-21.5,-12.5,1.42,"oak",97]];for(const[n,s,o,r,a]of t)el(i,n,s,o,r,a);i.heroTrees=t;const e=zi(424242);for(let n=0;n<54;n++){const s=n/54*Hn+e()*.08,o=35.5+e()*12,r=Math.cos(s)*o,a=Math.sin(s)*o,c=e()<.42?"pine":e()<.85?"oak":"birch";el(i,r,a,(c==="pine"?1.35:1.25)+e()*.55,c,500+n)}for(let n=0;n<36;n++){const s=n/36*Hn+e()*.15+.05,o=52+e()*14;el(i,Math.cos(s)*o,Math.sin(s)*o,1.5+e()*.6,e()<.55?"pine":"oak",900+n)}}function L2(i){const{batch:t,mats:e}=i,n=zi(717171),s=[e.foliageA,e.foliageB,e.foliageC,e.foliageDark],o=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac],r=[[-13,.7,.8],[-13.2,8.6,.75],[-7.6,-7.5,.8],[-14.9,-8.2,1],[10.6,-7.2,.8],[9.9,3.9,.6],[3.3,-4,.55],[-1.5,-.8,.55],[17.8,2,.85],[9.5,-4.9,.6],[-12.7,12.3,.8],[5,13,.7],[-1.9,12.4,.65],[14.4,11.5,.85],[-18.6,-1.2,.9],[20.8,2.8,.9],[1.4,-13.6,.7],[-7,-16.2,.9],[9.8,-13.2,.7],[-2.9,-8.4,.6]];for(const[c,l,u]of r){const h=i.heightAt(c,l),d=3+Math.floor(n()*3);for(let f=0;f<d;f++){const g=(.42+n()*.32)*u*1.25;xn(t,s[Math.floor(n()*s.length)],g,c+(n()-.5)*u*1.3,h+g*.6,l+(n()-.5)*u*1.1,{detail:1,sy:.85+n()*.15,ry:n()*3})}if(n()<.65)for(let f=0;f<5;f++)xn(t,o[Math.floor(n()*o.length)],.075+n()*.03,c+(n()-.5)*u*1.5,h+.45*u+n()*.35,l+u*.35+n()*.3*u,{detail:0})}const a=[e.rock,e.rockLight,e.rockDark];for(let c=0;c<46;c++){let l=0,u=0,h=!1;for(let g=0;g<20&&!h;g++){const x=n()*Hn,m=6+Math.sqrt(n())*32;l=Math.cos(x)*m,u=Math.sin(x)*m,h=i.isFreeGround(l,u,1)}if(!h)continue;const d=i.heightAt(l,u),f=.22+n()*.5;xn(t,a[Math.floor(n()*a.length)],f,l,d+f*.42,u,{detail:0,sy:.6+n()*.3,sx:.85+n()*.5,ry:n()*Hn,rz:(n()-.5)*.4})}}function D2(i){const{batch:t,mats:e,heightAt:n}=i,s=zi(999111);[[-115,-110,34,38,30],[-62,-150,42,48,36],[-12,-128,26,30,26],[48,-155,48,54,40],[96,-118,36,42,32],[135,-50,32,36,30],[-150,-40,30,34,28],[-88,-190,50,62,42],[12,-200,44,50,38],[112,-190,52,58,44],[160,20,34,38,32],[-170,40,38,40,34],[-90,140,34,38,32],[135,100,30,34,30]].forEach(([r,a,c,l,u],h)=>{const d=n(r,a)-4;mn(t,h%2?e.mountainFar:e.mountain,c,l,r,d+l/2,a,{seg:6+h%3,ry:s()*Hn,sz:u/c}),(h===1||h===3||h===7)&&mn(t,e.snow,c*.3,l*.26,r,d+l*.9,a,{seg:6,ry:s()*Hn,sz:u/c})})}function I2(i){const{batch:t,mats:e}=i;$(t,e.woodDark,.12,1.15,.12,2.08,.57,5.62,{rz:-.04}),$(t,e.mailbox,.34,.28,.58,2.08,1.22,5.62,{uv:[.4,.3]}),de(t,e.mailbox,.17,.17,.58,2.08,1.36,5.62,{rx:Math.PI/2,seg:10,open:!1}),$(t,e.terracotta,.06,.25,.06,2.28,1.46,5.5),$(t,e.terracotta,.16,.1,.05,2.36,1.55,5.5);for(const[o,r,a]of[[4.18,-5.15,1],[6.95,-5.2,.85]]){mn(t,e.terracotta,.28*a,.46*a,o,.23*a+.06,r,{seg:9}),de(t,e.terracotta,.31*a,.31*a,.08,o,.46*a+.06,r,{seg:9});for(let c=0;c<4;c++){const l=c/4*Hn+.4;xn(t,c%2?e.foliageB:e.foliageC,.17*a,o+Math.cos(l)*.14*a,.66*a+.06,r+Math.sin(l)*.14*a,{detail:1,sy:.9}),xn(t,c%2?e.blossomPink:e.blossomYellow,.08*a,o+Math.cos(l)*.2*a,.82*a+.06,r+Math.sin(l)*.2*a,{detail:0})}}const n=-1.25,s=9.15;$(t,e.wood,.85,.3,.56,n,.55,s,{rx:.16,uv:[.8,.5]}),$(t,e.metalDark,.95,.07,.66,n,.42,s,{rx:.14}),de(t,e.metalDark,.27,.27,.1,n+.15,.27,s+.5,{rz:Math.PI/2,seg:12}),$(t,e.woodDark,.08,.08,1.15,n-.55,.66,s-.42,{rx:-.42}),$(t,e.woodDark,.08,.08,.05,n-.55,.88,s-.95,{rx:0});for(let o=0;o<4;o++)mn(t,e.produceCarrot,.075,.34,n-.22+o*.15,.72,s+(o%2?.08:-.07),{rx:.5,rz:1.1+o*.15,seg:6});$(t,e.wood,1.6,.1,.45,9.8,.48,-1.35,{ry:.35,uv:[1.5,.4]}),$(t,e.wood,1.6,.42,.09,10.05,.8,-1.62,{ry:.35,rx:-.16,uv:[1.5,.4]});for(const o of[-1,1])$(t,e.woodDark,.11,.46,.42,9.8+o*.62,.25,-1.35-o*.22,{ry:.35,uv:[.2,.5]}),$(t,e.woodDark,.1,1,.1,10.05+o*.62,.5,-1.62-o*.22,{ry:.35,rx:-.16,uv:[.2,.9]});de(t,e.woodDark,.075,.1,2.65,2.82,1.32,4.15,{seg:8,uv:[.2,2.4]}),$(t,e.woodDark,.62,.08,.08,2.56,2.56,4.15),de(t,e.metalDark,.014,.014,.22,2.32,2.42,4.15,{seg:5}),$(t,e.lantern,.19,.26,.19,2.32,2.22,4.15),$(t,e.metalDark,.27,.055,.27,2.32,2.38,4.15),$(t,e.metalDark,.23,.05,.23,2.32,2.06,4.15),$(t,e.wood,.9,.16,.5,-1.38,.08,4.35,{uv:[.9,.5]}),$(t,e.woodCream,.7,.2,.7,.75,.68,-5.55,{uv:[.8,.25]}),$(t,e.wood,.58,.42,.58,.75,.95,-5.55,{uv:[.7,.5]}),$(t,e.woodCream,.66,.14,.66,.75,1.21,-5.55,{uv:[.8,.2]}),mn(t,e.beehiveRoof,.52,.32,.75,1.43,-5.55,{seg:4,ry:Math.PI/4});for(const o of[-1,1])$(t,e.woodDark,.08,.55,.08,.75+o*.28,.3,-5.55);$(t,e.ink,.16,.05,.03,.75,.86,-5.25)}const nl={wheat:1.5,carrot:1.12,pumpkin:1.08};function Ai(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const d0=new O,f0=new Kn,p0=new Dn,m0=new O;function Nn(i,t=0,e=0,n=0,s=0,o=0,r=0,a=1,c=1,l=1){return p0.set(s,o,r,"YXZ"),f0.setFromEuler(p0),d0.set(t,e,n),m0.set(a,c,l),i.applyMatrix4(new we().compose(d0,f0,m0)),i}function kn(i,t){const e=i.index?i.toNonIndexed():i,n=new Ut(t),s=e.attributes.position.count,o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=n.r,o[r*3+1]=n.g,o[r*3+2]=n.b;return e.setAttribute("color",new qe(o,3)),e}function Ci(i){const t=i.filter(Boolean),e=qo(t,!1);return e?(t.forEach(n=>n.dispose()),e):(console.warn("ReFarm: crop geometry merge failed"),t[0])}function vn(i,t,e,n,s,o,r=0,a=0,c=.06,l=0){const u=new Rn(t,i,1,3),h=u.attributes.position;for(let d=0;d<h.count;d++){const g=(h.getY(d)+i/2)/i;h.setX(d,h.getX(d)*(1-.86*g)+c*g*g)}return u.translate(0,i/2,0),Nn(u,n,s,o,l,r,a),kn(u,e)}function U2(){const i=[];{const t=Ai(101),e=[],n=["#7ba94c","#90bd5b","#6d9d44","#a2c96b"];for(let s=0;s<4;s++)for(let o=0;o<4;o++){const r=-.82+o*.55+(t()-.5)*.18,a=-.78+s*.52+(t()-.5)*.18,c=.15+t()*.11,l=n[Math.floor(t()*n.length)];e.push(vn(c,.07,l,r,0,a,t()*6.28,.45+t()*.35,.03+t()*.04)),e.push(vn(c*.85,.06,l,r,0,a,t()*6.28,-(.4+t()*.4),-(.02+t()*.04))),t()<.55&&e.push(vn(c*.65,.055,"#a8cd70",r+.05,0,a-.03,t()*6.28,.15,.03))}i.push(Ci(e))}{const t=Ai(202),e=[],n=["#7fa54a","#8fb658","#6f9942","#9bc15f"],s=["#8ab556","#77a449","#9dc565"];for(let o=0;o<4;o++)for(let r=0;r<5;r++){const a=-.84+r*.42+(t()-.5)*.14,c=-.78+o*.52+(t()-.5)*.14,l=.52+t()*.2,u=(t()-.5)*.22;e.push(vn(l,.06,n[Math.floor(t()*n.length)],a,0,c,t()*6.28,u,(t()-.5)*.08)),e.push(vn(.34+t()*.1,.07,s[Math.floor(t()*s.length)],a,l*.18,c,t()*6.28,.55+t()*.35,.08)),e.push(vn(.3+t()*.1,.065,s[Math.floor(t()*s.length)],a,l*.34,c,t()*6.28,-(.55+t()*.35),-.08))}i.push(Ci(e))}{const t=Ai(303),e=[],n=["#c9a04b","#d4b05a","#bd9442"],s=["#edbf58","#f4cd6d","#e7b34b","#f0c45f"],o=["#d8b762","#c9a34e","#e3c06b"];for(let r=0;r<4;r++)for(let a=0;a<5;a++){const c=-.85+a*.425+(t()-.5)*.15,l=-.8+r*.53+(t()-.5)*.15,u=.74+t()*.16,h=(t()-.5)*.28,d=t()*6.28;e.push(vn(u,.06,n[Math.floor(t()*n.length)],c,0,l,d,h,(t()-.5)*.08)),e.push(vn(.32+t()*.1,.07,o[Math.floor(t()*o.length)],c,u*.26,l,t()*6.28,.5+t()*.4,.09)),e.push(vn(.28+t()*.08,.065,o[Math.floor(t()*o.length)],c,u*.46,l,t()*6.28,-(.5+t()*.4),-.08));const f=c+Math.sin(h)*u*.86,g=u*.97,x=new Kt(1,6,5);x.scale(.082,.215,.082),Nn(x,f,g,l,0,d,h*1.35),e.push(kn(x,s[Math.floor(t()*s.length)]));for(let m=0;m<2;m++){const p=new Kt(1,5,4);p.scale(.055,.11,.055),Nn(p,f+Math.cos(d+m*1.5)*.055,g-.11-m*.08,l+Math.sin(d+m*1.5)*.055,0,d,h*1.35+(m?.25:-.25)),e.push(kn(p,s[Math.floor(t()*s.length)]))}}i.push(Ci(e))}return i}function z2(){const i=[],n=(s,o,r)=>[-.68+r*.68+(s()-.5)*.2,-.68+o*.46+(s()-.5)*.16];{const s=Ai(404),o=[],r=["#73a047","#88b558","#63903e","#9bc466"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=3;for(let d=0;d<h;d++){const f=.16+s()*.12;o.push(vn(f,.06,r[Math.floor(s()*r.length)],l+(s()-.5)*.08,0,u+(s()-.5)*.08,d/h*6.28+s(),.35+s()*.4,.04+s()*.03))}}i.push(Ci(o))}{const s=Ai(505),o=[],r=["#5f9845","#75aa52","#8dbb61","#538a3b"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new Kt(1,7,5);h.scale(.115,.085,.115),Nn(h,l,.09,u,0,s()*6.28,0),o.push(kn(h,s()<.5?"#eb8a3b":"#f09440"));for(let d=0;d<4;d++){const f=.28+s()*.14;o.push(vn(f,.095,r[Math.floor(s()*r.length)],l,.04,u,d/4*6.28+s()*.5,.4+s()*.4,.07))}}i.push(Ci(o))}{const s=Ai(606),o=[],r=["#4f8a3c","#639c47","#79ae54","#8bc063","#477e36"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new Kt(1,8,6);h.scale(.155,.12,.155),Nn(h,l,.12,u,(s()-.5)*.25,s()*6.28,(s()-.5)*.25),o.push(kn(h,s()<.45?"#ee8a38":s()<.8?"#f39845":"#e67e31"));const d=new pe(.17,.2,.035,8);Nn(d,l,.04,u),o.push(kn(d,"#5a3f2b"));for(let f=0;f<6;f++){const g=.38+s()*.2;o.push(vn(g,.105,r[Math.floor(s()*r.length)],l+(s()-.5)*.06,.07,u+(s()-.5)*.06,f/6*6.28+s()*.5,.38+s()*.42,.07+s()*.04))}}i.push(Ci(o))}return i}function N2(){const i=[],t=[[-.55,.45],[.5,.38],[.05,-.5],[-.58,-.45],[.62,-.35]],e=(n,s,o,r,a,c=.07)=>{const l=new Kt(1,7,4);l.scale(r,.032,r*.82),Nn(l,s,c,o,0,0,0),n.push(kn(l,a))};{const n=Ai(707),s=[],o=["#5b8d45","#6b9b4f","#7eaa5c"];for(const[r,a]of t){e(s,r+.1,a,.25+n()*.08,o[Math.floor(n()*o.length)]),e(s,r-.16,a+.08,.2+n()*.06,o[Math.floor(n()*o.length)],.085);for(let c=0;c<2;c++)s.push(vn(.12+n()*.08,.075,"#96bf63",r+(n()-.5)*.2,.05,a+(n()-.5)*.2,n()*6.28,(n()-.5)*.7,.04))}i.push(Ci(s))}{const n=Ai(808),s=[],o=["#568942","#67984d","#7aa75a","#4d7e3b"];for(let r=0;r<4;r++){const a=new an(.42+n()*.28,.028,5,10,Math.PI*(.65+n()*.35));Nn(a,-.55+r*.38,.085,r%2?.2:-.18,Math.PI/2,n()*3+r,0),s.push(kn(a,"#5d8f45"))}for(const[r,a]of t)if(e(s,r,a,.34+n()*.08,o[Math.floor(n()*o.length)],.09),e(s,r+.25*(n()-.3),a-.22,.27+n()*.07,o[Math.floor(n()*o.length)],.11),n()<.72){const c=new Kt(1,6,4);c.scale(.095,.07,.095),Nn(c,r-.15+n()*.3,.2,a+(n()-.5)*.25),s.push(kn(c,n()<.5?"#f4cc4f":"#f7d66d")),s.push(vn(.16,.05,"#7ba257",r-.15,.04,a+.1,n()*3,.1,.02))}i.push(Ci(s))}{const n=Ai(909),s=[],o=["#4f833d","#629349","#76a356","#467638"],r=[[-.72,.05],[.72,.02],[0,.78],[-.38,-.7],[.42,-.72],[-.68,.72],[.7,.68]];for(const[l,u]of r)e(s,l+(n()-.5)*.1,u+(n()-.5)*.1,.3+n()*.1,o[Math.floor(n()*o.length)],.1+n()*.09);const a=[[-.42,.22,.36,"#eb8838"],[.4,.26,.33,"#f09242"],[-.02,-.42,.4,"#e98034"],[.58,-.4,.24,"#f39a47"]];for(const[l,u,h,d]of a){for(let p=0;p<6;p++){const y=p/6*Math.PI*2,w=new Kt(1,7,6);w.scale(h*.5,h*.76,h*.34);const v=l+Math.cos(y)*h*.42,A=u+Math.sin(y)*h*.42;Nn(w,v,h*.62,A,0,-y-Math.PI/2,0),s.push(kn(w,d))}const g=new Kt(1,8,6);g.scale(h*.62,h*.8,h*.62),Nn(g,l,h*.63,u),s.push(kn(g,d));const x=new pe(h*.11,h*.16,h*.42,6);Nn(x,l,h*1.38,u,.22,0,.16),s.push(kn(x,"#5e7b3f"));const m=new an(h*.24,.022,4,8,Math.PI*1.3);Nn(m,l+h*.5,h*.95,u+h*.2,.5,n()*3,.4),s.push(kn(m,"#6f984e"))}const c=new Kt(1,6,4);c.scale(.1,.075,.1),Nn(c,.08,.27,.58),s.push(kn(c,"#f6ce52")),i.push(Ci(s))}return i}function il(i=1){const t=Ai(i*977+13),e=[],n=["#6e9c4a","#81ac57","#5e8c41","#93bb66","#78a550"];for(let o=0;o<14;o++){const r=t()*Math.PI*2,a=Math.sqrt(t())*.86,c=Math.cos(r)*a,l=Math.sin(r)*a,u=.18+t()*.22,h=n[Math.floor(t()*n.length)];e.push(vn(u,.075,h,c,0,l,t()*6.28,.3+t()*.5,.04,0)),e.push(vn(u*.8,.07,h,c,0,l,t()*6.28,-(.3+t()*.5),-.04,0))}const s=["#f7efdc","#f6d45c","#f2b1c2"];for(let o=0;o<4;o++){const r=t()*6.28,a=.25+t()*.55,c=Math.cos(r)*a,l=Math.sin(r)*a;e.push(vn(.26,.03,"#6c9847",c,0,l,0,(t()-.5)*.3,.02,0));const u=new Kt(1,5,4);u.scale(.065,.05,.065),Nn(u,c,.27,l),e.push(kn(u,s[Math.floor(t()*s.length)]))}return Ci(e)}function k2(){const i=U2(),t=z2(),e=N2();return{wheat:i,carrot:t,pumpkin:e}}const g0=Math.PI*2;function F2(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function O2(i,t,e){const n=e.x,s=e.z,o=e.floorY,r=new fe;r.name="rosewood-interior",r.visible=!1;const a=new eu,c=(q,tt={})=>new _n({color:q,roughness:.86,metalness:0,...tt}),l=new _n({map:t.wood,color:14200444,roughness:.8}),u=new _n({map:t.wood,color:10976082,roughness:.86}),h=c(11950659),d=c(15785920),f=c(8231794),g=c(6259081),x=c(16049866),m=c(9283960),p=c(13732982),y=c(14988380),w=c(16511711),v=c(13404770),A=c(16049352),P=c(5210247,{roughness:.55,metalness:.15}),L=c(15919058,{roughness:.55}),N=c(13207637,{roughness:.35,metalness:.55}),M=c(15984851,{roughness:.45}),b=c(9152648,{roughness:.5}),F=c(6589076,{roughness:.5}),Y=c(15918280,{roughness:.9}),et=c(3945001,{roughness:.85}),ot=c(7769966,{roughness:.96}),st=c(12942697,{roughness:.96}),Q=c(15852488,{roughness:.96}),rt=[c(11096893),c(4812403),c(14528860),c(6520922),c(8805195),c(9075368)].map(q=>q),it=c(13195330,{roughness:.6}),It=c(8562008,{roughness:.7}),z=(q,tt,Z,X,K,pt,Et,vt={})=>$(a,q,tt,Z,X,n+K,pt,s+Et,vt),ct=(q,tt,Z,X,K,pt,Et,vt={})=>de(a,q,tt,Z,X,n+K,pt,s+Et,vt),Mt=(q,tt,Z,X,K,pt={})=>Bn(a,q,tt,n+Z,X,s+K,pt),Wt=(q,tt,Z,X,K,pt={})=>xn(a,q,tt,n+Z,X,s+K,pt),Bt=(q,tt,Z,X,K,pt,Et={})=>mn(a,q,tt,Z,n+X,K,s+pt,Et),Ot=(q,tt,Z,X,K,pt={})=>gi(a,q,tt,n+Z,X,s+K,pt),j=o+2.95,ht=9.46,yt=7.44;z(l,ht,.18,yt,0,o-.09,0,{uv:[9,7]});for(let q=-4;q<=4;q++)z(u,.028,.012,yt-.2,q*.92,o+.004,0);z(i.plaster,.24,3.12,yt+.2,-4.7,o+1.5,0,{uv:[1,3.4]}),z(i.plaster,.24,3.12,yt+.2,4.7,o+1.5,0,{uv:[1,3.4]}),z(i.plaster,ht+.24,3.12,.24,0,o+1.5,-3.66,{uv:[7,3.4]}),z(i.plaster,ht+.24,3.12,.24,0,o+1.5,3.66,{uv:[7,3.4]}),z(i.woodDark,ht+.2,.18,yt+.2,0,j+.09,0,{uv:[8,7]}),z(i.woodCream,ht-.3,.035,yt-.3,0,j-.012,0,{uv:[8,7]}),z(i.woodCream,ht-.2,.12,.12,0,j-.06,-3.48,{uv:[8,.2]}),z(i.woodCream,ht-.2,.12,.12,0,j-.06,3.48,{uv:[8,.2]}),z(i.woodCream,.12,.12,yt-.3,-4.54,j-.06,0,{uv:[.2,7]}),z(i.woodCream,.12,.12,yt-.3,4.54,j-.06,0,{uv:[.2,7]});for(const q of[-3.3,-1.2,.9,3])z(i.woodDark,ht-.1,.16,.2,0,j-.09,q,{uv:[8,.25]});z(i.woodDark,.2,.14,yt-.2,.1,j-.07,0,{uv:[.25,7]}),z(i.woodCream,8.9,.78,.06,0,o+.41,-3.51,{uv:[8,.8]}),z(i.woodCream,.06,.78,7,-4.56,o+.41,0,{uv:[.8,7]}),z(i.woodCream,.06,.78,7,4.56,o+.41,0,{uv:[.8,7]}),z(i.woodCream,8.9,.78,.06,0,o+.41,3.51,{uv:[8,.8]}),z(i.woodDark,8.94,.08,.11,0,o+.83,-3.49,{uv:[8,.2]}),z(i.woodDark,.11,.08,7.04,-4.54,o+.83,0,{uv:[.2,7]}),z(i.woodDark,.11,.08,7.04,4.54,o+.83,0,{uv:[.2,7]}),z(i.woodDark,8.94,.08,.11,0,o+.83,3.49,{uv:[8,.2]}),z(i.woodDark,8.9,.16,.09,0,o+.08,-3.49,{uv:[8,.2]}),z(i.woodDark,.09,.16,7,-4.53,o+.08,0,{uv:[.2,7]}),z(i.woodDark,.09,.16,7,4.53,o+.08,0,{uv:[.2,7]}),z(i.woodDark,3.5,.16,.09,-2.65,o+.08,3.49,{uv:[4,.2]}),z(i.woodDark,3.5,.16,.09,2.65,o+.08,3.49,{uv:[4,.2]});const Dt=new fn({color:13625588});function Gt(q,tt,Z,X,K){z(i.woodCream,Z+.26,.12,.16,q,K+X/2+.06,tt+.06),z(i.woodCream,Z+.26,.12,.16,q,K-X/2-.06,tt+.06),z(i.woodCream,.12,X,.16,q-Z/2-.06,K,tt+.06),z(i.woodCream,.12,X,.16,q+Z/2+.06,K,tt+.06),z(i.woodCream,.055,X,.09,q,K,tt+.1),z(i.woodCream,Z,.055,.09,q,K,tt+.1),z(i.woodCream,Z+.34,.08,.26,q,K-X/2-.17,tt+.15);const pt=new dt(new Rn(Z,X),Dt);pt.position.set(n+q,K,s+tt+.02),r.add(pt),ct(i.metalDark,.025,.025,Z+.85,q,K+X/2+.28,tt+.24,{rz:Math.PI/2,seg:6});for(const Et of[-1,1]){const vt=q+Et*(Z/2+.26);z(v,.3,X+.56,.07,vt,K+.02,tt+.2,{uv:[.3,2]}),z(v,.36,.13,.1,vt,K-X/2+.16,tt+.22,{uv:[.4,.2]});for(let Yt=0;Yt<3;Yt++)z(i.woodDark,.018,X+.42,.075,vt-.1+Yt*.1,K+.04,tt+.205)}}Gt(.35,-3.53,1.55,1.05,o+1.98);for(const[q,tt,Z]of[[-.08,.86,b],[.55,.72,F]]){ct(Z,.1*tt,.075*tt,.16*tt,q,o+1.31,-3.36,{seg:8});for(let X=0;X<4;X++)Wt(i.foliageC,.085*tt,q+Math.cos(X*1.57)*.055,o+1.44+X%2*.03,-3.36+Math.sin(X*1.57)*.055,{detail:0})}{const q=o+2.02,tt=-.65,Z=4.53,X=.95,K=.9;z(i.woodCream,.14,.11,X+.24,Z-.05,q+K/2+.055,tt),z(i.woodCream,.14,.11,X+.24,Z-.05,q-K/2-.055,tt),z(i.woodCream,.14,K,.11,Z-.05,q,tt-X/2-.055),z(i.woodCream,.14,K,.11,Z-.05,q,tt+X/2+.055),z(i.woodCream,.09,K,.05,Z-.09,q,tt),z(i.woodCream,.09,.05,X,Z-.09,q,tt),z(i.woodCream,.24,.08,X+.3,Z-.12,q-K/2-.16,tt);const pt=new dt(new Rn(X,K),Dt);pt.position.set(n+Z-.02,q,s+tt),pt.rotation.y=-Math.PI/2,r.add(pt),ct(i.metalDark,.023,.023,X+.8,Z-.2,q+K/2+.25,tt,{rx:Math.PI/2,seg:6});for(const Et of[-1,1])z(v,.06,K+.46,.27,Z-.18,q+.01,tt+Et*(X/2+.24),{uv:[.3,2]}),z(v,.08,.12,.33,Z-.19,q-K/2+.14,tt+Et*(X/2+.24))}{const K=o+1.06;z(i.woodCream,.16,2.12+.2,.18,0-1.02/2-.07,K+.02,3.5-.02,{uv:[.2,2]}),z(i.woodCream,.16,2.12+.2,.18,0+1.02/2+.07,K+.02,3.5-.02,{uv:[.2,2]}),z(i.woodCream,1.02+.36,.18,.2,0,K+2.12/2+.08,3.5-.02,{uv:[1.2,.2]}),z(i.matDoor,1.02,2.12,.12,0,K,3.5-.01,{uv:[.9,2]});for(const pt of[-.22,.22])for(const[Et,vt]of[[o+.58,.72],[o+1.52,.92]])z(i.matDoorDark,.3,vt,.035,0+pt,Et,3.5-.075,{uv:[.35,1]}),z(i.matDoor,.24,vt-.08,.04,0+pt,Et,3.5-.085,{uv:[.3,.9]});Mt(i.brass,.055,0+.37,o+1.06,3.5-.13,{ws:8,hs:6}),z(i.brass,.04,.16,.04,0+.37,o+.98,3.5-.13),z(i.brass,.52,.07,.02,0,o+1.98,3.5-.085),z(i.brass,.22,.15,.02,0,o+1.98,3.5-.086),z(i.wood,1.3,.05,.42,-1.15,o+.025,3.12,{uv:[1.2,.4]}),z(i.woodDark,1.2,.13,.07,1.62,o+1.62,3.51,{uv:[1,.2]});for(let pt=0;pt<3;pt++)ct(i.wood,.035,.045,.12,1.25+pt*.34,o+1.56,3.44,{rx:Math.PI/2,seg:6});ct(i.straw,.26,.3,.045,1.59,o+1.5,3.42,{rx:Math.PI/2,seg:12}),ct(i.straw,.14,.17,.15,1.59,o+1.5,3.35,{rx:Math.PI/2,seg:10}),z(st,.16,.72,.06,1.25,o+1.15,3.42,{rz:.04,uv:[.2,.8]}),z(A,.17,.09,.07,1.25,o+.87,3.42),z(i.strawDark,1.15,.018,.55,0,o+.012,3.06,{uv:[1.1,.5]}),z(i.straw,1.02,.02,.43,0,o+.017,3.06,{uv:[1,.4]})}const ie=new fe;{z(i.stone,.52,2.6,2.3,-4.44,o+1.38,.5,{uv:[.8,3.4]}),z(i.stone,.74,.16,2.42,-4.32,o+.08,.5,{uv:[1,.4]}),z(i.brick,.56,.14,2.38,-4.3,o+.17,.5,{uv:[1,.3]}),z(i.ink,.06,1.08,1.3,-4.165,o+.73,.5),z(i.stone,.56,1.08,.42,-4.27,o+.73,.5-.84,{uv:[.9,1.2]}),z(i.stone,.56,1.08,.42,-4.27,o+.73,.5+.84,{uv:[.9,1.2]}),z(i.woodDark,.64,.2,2.5,-4.25,o+1.4,.5,{uv:[.6,1.6]}),z(i.woodCream,.76,.12,2.68,-4.2,o+1.56,.5,{uv:[.8,2.4]}),z(i.stone,.46,1.3,2.14,-4.42,o+2.26,.5,{uv:[.8,2]});for(const pt of[-1,1])z(i.metalDark,.5,.06,.06,-4.02,o+.26,.5+pt*.34);ct(i.woodDark,.08,.09,.74,-4.04,o+.3,.5-.05,{rx:Math.PI/2,seg:7}),ct(i.woodDark,.075,.09,.68,-4,o+.38,.5+.06,{rx:Math.PI/2,rz:.25,seg:7}),ct(i.woodDark,.07,.085,.6,-4.08,o+.31,.5+.16,{rx:Math.PI/2,rz:-.35,seg:7});for(const[pt,Et,vt]of[[.5-.85,.24,1],[.5-.66,.17,.85]])ct(M,.045*vt,.055*vt,Et,-4.18,o+1.62+Et/2,pt,{seg:8}),Wt(new fn({color:16765562,toneMapped:!1}),.035,-4.18,o+1.65+Et,pt,{detail:0});z(i.woodDark,.07,.62,.86,-4.175,o+2.18,.5,{uv:[.1,.7]}),z(Y,.035,.5,.72,-4.13,o+2.18,.5),z(F,.02,.18,.72,-4.105,o+2.08,.5),z(i.foliageC,.02,.16,.3,-4.095,o+2.26,.5-.16,{rz:.5}),z(i.blossomPink,.022,.07,.07,-4.085,o+2.32,.5+.18,{rz:.6}),Mt(b,.13,-4.15,o+1.76,.5+.92,{sy:1.2});for(let pt=0;pt<4;pt++)ct(i.cattail,.014,.018,.42,-4.13,o+2.02,.5+.86+pt*.045,{rz:(pt-1.5)*.1,seg:5}),Wt(i.blossomYellow,.055,-4.08+pt%2*.04,o+2.2+pt*.025,.5+.84+pt*.06,{detail:0});z(i.terracotta,.03,.3,.6,-4.13,o+.5,.5);const tt=new fn({color:16744765,transparent:!0,opacity:.92,toneMapped:!1}),Z=new fn({color:16768902,transparent:!0,opacity:.96,toneMapped:!1}),X=[[0,.3,0,.17,.62,tt],[-.01,.25,-.15,.13,.46,tt],[-.01,.25,.14,.12,.5,tt],[.02,.22,0,.1,.4,Z],[.02,.2,.1,.075,.32,Z]],K=[];for(const[pt,Et,vt,Yt,H,St]of X){const Rt=new dt(new pn(Yt,H,6),St);Rt.position.set(pt,Et,vt),Rt.userData={baseX:pt,baseZ:vt,baseH:H,baseR:Yt,phase:Math.random()*g0},ie.add(Rt),K.push(Rt)}ie.position.set(n-4.03,o+.17,s+.5),r.add(ie);var me=K}const G=new Ir(16751182,22,8.5,1.8);G.position.set(n-3.5,o+.95,s+.5),r.add(G);{for(const K of[-1,1])for(const pt of[-1,1])z(i.woodDark,.13,.3,.13,-3+K*.72,o+.15,-2.2+pt*1,{uv:[.2,.3]});z(i.wood,1.72,.24,2.24,-3,o+.3,-2.2,{uv:[1.8,2.2]}),z(i.woodDark,1.8,1.05,.12,-3,o+.7,-2.2-1.12,{uv:[1.8,1]}),z(i.wood,1.74,.2,.1,-3,o+1.2,-2.2-1.12,{uv:[1.8,.2]}),z(i.woodDark,1.8,.56,.11,-3,o+.44,-2.2+1.1,{uv:[1.8,.6]}),z(i.wood,1.74,.1,.15,-3,o+.73,-2.2+1.1,{uv:[1.8,.15]}),z(w,1.55,.26,2.08,-3,o+.55,-2.2,{uv:[1.6,2]});const Z=-2.2+.36,X=o+.7;z(m,1.58,.09,1.36,-3,X,Z,{uv:[1.6,1.4]});for(let K=0;K<3;K++)for(let pt=0;pt<4;pt++){const Et=[p,x,y,m][(K*3+pt*2+(K===1?1:0))%4];z(Et,.35,.025,.39,-3-.58+pt*.387,X+.052,Z-.44+K*.44)}z(p,1.62,.09,.3,-3,o+.77,-2.2+.86,{uv:[1.6,.35]}),z(x,1.63,.04,.08,-3,o+.81,-2.2+.78),Mt(w,.48,-3-.36,o+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),Mt(w,.48,-3+.36,o+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),Mt(st,.3,-3,o+.9,-2.2-.5,{sx:1.15,sy:.42,sz:.72,ws:10,hs:7}),z(i.wood,1,.38,.44,-3+.1,o+.2,-2.2+1.42,{uv:[1,.5]}),z(i.woodCream,1.06,.07,.5,-3+.1,o+.42,-2.2+1.42),z(A,.7,.12,.36,-3+.1,o+.52,-2.2+1.42),z(v,.68,.04,.34,-3+.1,o+.6,-2.2+1.42),z(i.wood,.5,.5,.46,-1.78,o+.3,-3,{uv:[.5,.6]}),z(i.woodCream,.56,.06,.52,-1.78,o+.58,-3),z(i.woodDark,.4,.19,.035,-1.78,o+.42,-2.76),Mt(i.brass,.032,-1.78,o+.42,-2.73,{ws:7,hs:5});for(const K of[-1,1])for(const pt of[-1,1])z(i.woodDark,.055,.1,.055,-1.78+K*.2,o+.05,-3+pt*.18);ct(F,.1,.13,.06,-1.78,o+.64,-3,{seg:10}),ct(i.brass,.025,.035,.22,-1.78,o+.77,-3,{seg:6}),Bt(A,.18,.24,-1.78,o+.98,-3,{seg:12});for(const K of[-1,1])Mt(st,.13,-1.95+K*.17,o+.06,-1.38+K*.07,{sx:.8,sy:.55,sz:1.55,ws:9,hs:6});z(i.woodDark,.72,.58,.06,-3,o+2.2,-3.5),z(Y,.6,.46,.03,-3,o+2.2,-3.46),z(i.stemGreen,.03,.3,.015,-3,o+2.2,-3.435,{rz:.2});for(let K=0;K<4;K++)Wt(i.foliageC,.07,-3.1+K*.07,o+2.24+K%2*.08,-3.425,{detail:0,sy:.7})}{const Z=o+.84;z(i.wood,.96,.8,3.3,4.02,o+.42,-1.65,{uv:[1,3.3]}),z(i.woodDark,.08,.18,3.3,3.66,o+.09,-1.65,{uv:[.1,3.3]}),z(i.stone,1.06,.09,3.44,4.02,Z+.045,-1.65,{uv:[1,3.4]}),z(i.woodDark,.09,.16,3.44,3.51,Z-.03,-1.65,{uv:[.1,3.4]});for(const H of[-2.88,-2.2,-1.52,-.84,-.16])z(i.woodCream,.04,.6,.56,3.535,o+.46,H,{uv:[.05,.65]}),z(i.wood,.045,.08,.36,3.525,o+.76,H,{uv:[.1,.4]}),Mt(i.brass,.03,3.5,o+.6,H+(H<-1?.18:-.18),{ws:6,hs:5});z(i.woodCream,.035,.62,3.36,4.545,Z+.4,-1.65,{uv:[.1,1]});for(let H=0;H<9;H++)z(i.stone,.038,.015,3.36,4.54,Z+.16+H*.065,-1.65);for(let H=0;H<8;H++)z(i.stone,.038,.62,.018,4.54,Z+.4,-3.24+H*.45);z(i.metalDark,.86,.045,.86,3.95,Z+.115,-2.5,{uv:[.9,.9]});for(const[H,St]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])ct(i.ink,.15,.16,.025,3.95+H,Z+.15,-2.5+St,{seg:12}),ct(i.brass,.07,.07,.03,3.95+H,Z+.158,-2.5+St,{seg:10});const X=3.9,K=-2.5,pt=Z+.16;Mt(P,.23,X,pt+.26,K,{sx:1,sy:.82,sz:1,ws:14,hs:10}),ct(P,.14,.17,.08,X,pt+.05,K,{seg:12}),ct(L,.11,.13,.05,X,pt+.47,K,{seg:12}),Mt(i.woodDark,.045,X,pt+.52,K,{ws:8,hs:6}),ct(P,.035,.065,.28,X-.18,pt+.35,K-.19,{rz:.9,rx:-.35,seg:8});const Et=new an(.17,.025,6,12,Math.PI);Ot(i.woodDark,Et,X,pt+.36,K,{rz:.25,rx:0,uv:[1,1]}),z(i.metalDark,.62,.05,.56,3.95,Z+.1,-.65),z(i.ink,.5,.035,.44,3.95,Z+.115,-.65),ct(i.metalDark,.035,.045,.34,4.27,Z+.27,-.65,{seg:8});const vt=new an(.16,.03,6,12,Math.PI/2);Ot(i.metalDark,vt,4.11,Z+.44,-.65,{rz:0,ry:0,rx:0}),ct(i.metalDark,.032,.032,.16,4.27,Z+.5,-.65,{rz:Math.PI/2,seg:8}),z(i.metalDark,.045,.045,.1,4.01,Z+.44,-.65),z(i.wood,.34,.04,.62,3.7,Z+.11,-.1,{uv:[.4,.6]});for(let H=0;H<3;H++)ct(M,.14,.14,.025,3.62,Z+.16+H*.035,-.25,{rx:.28,seg:14});for(const[H,St]of[[-.02,F],[.14,b]]){ct(St,.065,.055,.13,3.7,Z+.19,H,{seg:9});const Rt=new an(.05,.016,5,9,Math.PI);Ot(St,Rt,3.7,Z+.19,H+.075,{ry:0})}z(i.woodDark,.06,.5,.68,4.05,Z+.32,-1.45,{rx:-.18,uv:[.7,.5]}),z(i.wood,.34,.06,2.35,4.36,o+2,-1.55,{uv:[.4,2.3]});for(const H of[-1,1])z(i.woodDark,.26,.16,.06,4.3,o+1.9,-1.55+H*.9);const Yt=[M,b,P,N,F];for(let H=0;H<7;H++){const St=-2.48+H*.29,Rt=.2+H%3*.055,Zt=Yt[H%Yt.length];ct(Zt,.085,.095,Rt,4.32,o+2.03+Rt/2,St,{seg:9}),ct(i.woodDark,.075,.085,.04,4.32,o+2.03+Rt+.02,St,{seg:9})}z(i.wood,.36,.62,.88,4.4,o+2.48,-2.78,{uv:[.4,.7]}),z(i.woodCream,.04,.5,.74,4.21,o+2.48,-2.78),Mt(i.brass,.028,4.18,o+2.3,-2.78,{ws:6,hs:5}),ct(F,.24,.16,.13,3.82,Z+.16,-1.25,{seg:12}),Mt(it,.095,3.76,Z+.25,-1.3,{ws:9,hs:7}),Mt(it,.085,3.89,Z+.24,-1.2,{ws:9,hs:7}),Mt(It,.09,3.82,Z+.25,-1.11,{ws:9,hs:7}),ct(i.woodDark,.18,.18,.045,3.65,Z+.12,-1.75,{seg:12})}const bt=new fe,_t=new fn({color:16775144,transparent:!0,opacity:.26,depthWrite:!1}),xt=[];for(let q=0;q<4;q++){const tt=new dt(new si(.075,1),_t.clone());tt.userData={phase:q/4,drift:.05+q*.012},bt.add(tt),xt.push(tt)}bt.position.set(n+3.66,o+1.35,s-2.32),r.add(bt);{const Z=o+.014;z(h,3.15,.028,2.35,-.45,Z,.3,{uv:[3.2,2.4]}),z(d,2.86,.012,2.06,-.45,Z+.02,.3,{uv:[2.9,2.1]}),z(f,2.62,.012,1.82,-.45,Z+.026,.3,{uv:[2.6,1.8]}),z(h,2.36,.012,1.56,-.45,Z+.032,.3,{uv:[2.4,1.6]}),z(g,1.9,.012,1.1,-.45,Z+.038,.3,{uv:[2,1.2]});for(const[Et,vt,Yt]of[[0,0,.46],[-.72,0,.3],[.72,0,.3],[0,-.5,.26],[0,.5,.26]])z(d,Yt,.014,Yt,-.45+Et,Z+.046,.3+vt,{ry:Math.PI/4});const X=.9,K=-.55,pt=o+.8;for(const Et of[-1,1])for(const vt of[-1,1])z(i.woodDark,.1,.76,.1,X+Et*.58,o+.38,K+vt*.4,{uv:[.2,.8]});z(i.wood,1.48,.1,1.08,X,pt,K,{uv:[1.5,1.1]}),z(i.woodCream,.54,.02,1.1,X,pt+.06,K,{uv:[.6,1.1]}),z(p,.58,.016,.08,X,pt+.07,K-.38),z(p,.58,.016,.08,X,pt+.07,K+.38);for(const Et of[-1,1]){ct(M,.17,.15,.025,X-.36,pt+.075,K+Et*.32,{seg:14}),ct(b,.11,.1,.018,X-.36,pt+.096,K+Et*.32,{seg:12}),ct(Et>0?F:b,.06,.052,.12,X+.26,pt+.125,K+Et*.32,{seg:9});const vt=new an(.045,.014,5,8,Math.PI);Ot(Et>0?F:b,vt,X+.26,pt+.125,K+Et*.32+.06,{ry:0})}ct(b,.075,.1,.22,X,pt+.16,K,{seg:10});for(const[Et,vt,Yt]of[[-.09,.03,i.blossomPink],[.08,.06,i.blossomYellow],[.02,-.08,i.blossomWhite],[-.03,.1,i.blossomLilac]])ct(i.stemGreen,.012,.014,.25,X+Et*.5,pt+.34,K+vt*.5,{rz:Et*1.6,rx:vt*1.4,seg:5}),Wt(Yt,.075,X+Et,pt+.48,K+vt,{detail:0});z(i.wood,.44,.035,.3,X+.24,pt+.07,K-.18,{ry:.22,uv:[.5,.3]}),Mt(i.straw,.14,X+.24,pt+.15,K-.18,{sx:1.25,sy:.62,sz:.82,ws:10,hs:7});for(const Et of[-1,1]){const vt=K+Et*.79,Yt=vt+Et*.2;z(i.wood,.5,.07,.44,X,o+.52,vt,{uv:[.5,.5]}),z(st,.44,.055,.38,X,o+.575,vt);for(const H of[-1,1])z(i.woodDark,.07,.53,.07,X+H*.2,o+.265,vt-Et*.16),z(i.woodDark,.07,1.12,.07,X+H*.2,o+.56,Yt),z(i.woodDark,.06,.05,.38,X+H*.2,o+.68,vt);z(i.wood,.48,.12,.07,X,o+1.03,Yt,{uv:[.5,.2]}),z(i.wood,.48,.09,.06,X,o+.84,Yt,{uv:[.5,.15]})}}{for(const Z of[-1,1])for(const X of[-1,1])z(i.woodDark,.09,.22,.09,-2.8+Z*.34,o+.11,.9+X*.32);z(ot,.86,.36,.82,-2.8,o+.34,.9,{uv:[.9,.9]}),z(ot,.78,.15,.66,-2.8-.03,o+.56,.9,{uv:[.8,.7]}),z(ot,.24,.9,.88,-2.8+.35,o+.7,.9,{uv:[.3,1]}),z(ot,.82,.3,.17,-2.8-.01,o+.62,.9-.43,{uv:[.8,.3]}),z(ot,.82,.3,.17,-2.8-.01,o+.62,.9+.43,{uv:[.8,.3]}),z(Q,.1,.2,.86,-2.8-.01,o+.79,.9-.43,{uv:[.1,.8]}),z(Q,.1,.2,.86,-2.8-.01,o+.79,.9+.43,{uv:[.1,.8]}),Mt(st,.27,-2.8+.2,o+.78,.9-.1,{sx:.6,sy:1,sz:1,ws:10,hs:7}),z(Q,.5,.06,.62,-2.8-.08,o+.65,.9+.43,{rz:.12,uv:[.5,.6]});for(let Z=0;Z<3;Z++)z(rt[Z%rt.length],.34,.065,.26,-2.8-.15+Z*.02,o+.035+Z*.067,.9+.72,{ry:.2-Z*.12,uv:[.35,.28]})}{z(i.wood,.46,.08,1.42+.08,4.3,o+.05,1.55,{uv:[.5,1.5]}),z(i.wood,.46,.08,1.42+.08,4.3,o+2.28,1.55,{uv:[.5,1.5]}),z(i.wood,.06,2.24,1.42+.04,4.51,o+1.16,1.55,{uv:[.1,2.4]});for(const K of[-1,1])z(i.wood,.46,2.24,.08,4.3,o+1.16,1.55+K*(1.42/2+.02),{uv:[.5,2.3]});for(let K=0;K<4;K++)z(i.wood,.4,.055,1.42,4.32,o+.47+K*.46,1.55,{uv:[.4,1.4]});const X=F2(8181);for(let K=0;K<4;K++){const pt=o+.5+K*.46;let Et=1.55-1.42/2+.09;for(let vt=0;vt<12;vt++){const Yt=.045+X()*.055;if(Et+Yt>1.55+1.42/2-.07)break;if(K===2&&vt===6){Et+=.15;continue}const H=.26+X()*.14,St=X()<.12?(X()-.5)*.14:0,Rt=.26+X()*.07;z(rt[Math.floor(X()*rt.length)],Rt,H,Yt,4.1-(.3-Rt)*.2,pt+H/2,Et+Yt/2,{rz:St,uv:[.3,.4]}),Et+=Yt+.008}}z(i.wood,.34,.28,.46,4.28,o+2.45,1.55-.36,{uv:[.4,.5]}),z(i.rope,.36,.06,.48,4.28,o+2.59,1.55-.36),Wt(F,.15,4.27,o+2.51,1.55+.28,{sy:1.05,detail:1});for(let K=0;K<4;K++)Wt(i.foliageB,.1,4.2-K*.03,o+2.68+K%2*.05,1.55+.26+(K-1.5)*.06,{detail:0});z(i.woodCream,.28,.08,.52,4.12,o+2.37,1.55+.42,{uv:[.3,.5]})}const mt=new _n({color:16765562,emissive:16754237,emissiveIntensity:1.8,roughness:.4});{const Z=o+.78;for(const K of[-1,1])for(const pt of[-1,1])z(i.woodDark,.07,.76,.07,-4.02+K*.3,o+.38,2.55+pt*.29);z(i.wood,.76,.08,.72,-4.02,Z,2.55,{uv:[.8,.75]}),z(i.wood,.62,.05,.58,-4.02,o+.3,2.55,{uv:[.65,.6]}),z(A,.68,.012,.64,-4.02,Z+.05,2.55),z(i.woodDark,.22,.34,.52,-4.02+.06,Z+.22,2.55,{uv:[.25,.4]}),z(i.wood,.23,.05,.54,-4.02+.06,Z+.4,2.55),z(M,.04,.28,.44,-4.02-.065,Z+.22,2.55),ct(i.ink,.115,.115,.025,-4.02-.09,Z+.22,2.55-.11,{rz:Math.PI/2,seg:16}),ct(i.wood,.075,.075,.03,-4.02-.1,Z+.22,2.55-.11,{rz:Math.PI/2,seg:14}),ct(i.brass,.04,.045,.04,-4.02-.095,Z+.22,2.55+.12,{rz:Math.PI/2,seg:10});const X=new dt(new Rn(.13,.035),mt);X.position.set(n+-4.02-.09,Z+.34,s+2.55+.06),X.rotation.y=-Math.PI/2,r.add(X),ct(i.metalDark,.012,.012,.48,-4.02+.02,Z+.62,2.55+.2,{rz:-.28,rx:.18,seg:5}),ct(F,.055,.05,.11,-4.02-.13,Z+.12,2.55+.27,{seg:9}),z(Y,.24,.02,.17,-4.02-.12,Z+.07,2.55-.28,{ry:.2}),z(i.straw,.46,.26,.46,-4.02,o+.17,2.55,{uv:[.5,.3]}),z(i.strawDark,.48,.06,.48,-4.02,o+.31,2.55)}const zt=new Ir(16767392,30,10.5,1.7);{const Z=j-.55;ct(i.woodDark,.018,.018,.62,.45,j-.31,-.45,{seg:6});const X=new fn({color:16773314,toneMapped:!1}),K=new _n({color:16115138,roughness:.8,side:Oe}),pt=new dt(new pn(.38,.28,16,1,!0),K);pt.position.set(n+.45,Z,s+-.45),r.add(pt);const Et=new dt(new Kt(.09,10,8),X);Et.position.set(n+.45,Z-.12,s+-.45),r.add(Et),zt.position.set(n+.45,Z-.16,s+-.45),r.add(zt)}{ct(i.terracotta,.2,.16,.3,2,o+.15,-3.15,{seg:10}),ct(i.terracotta,.23,.23,.07,2,o+.32,-3.15,{seg:10});for(let q=0;q<7;q++){const tt=q/7*g0,Z=q%2?i.foliageB:i.foliageC;z(Z,.16,.04,.55,2+Math.cos(tt)*.19,o+.53+q%3*.07,-3.15+Math.sin(tt)*.16,{rx:-Math.sin(tt)*.65,rz:Math.cos(tt)*.6,uv:[.2,.6]})}ct(i.woodDark,.26,.26,.06,0,o+2.56,3.52,{rx:Math.PI/2,seg:18}),ct(Y,.21,.21,.07,0,o+2.56,3.505,{rx:Math.PI/2,seg:18}),z(et,.025,.15,.02,0,o+2.6,3.46),z(et,.11,.025,.02,.04,o+2.55,3.46,{rz:.15}),z(i.woodDark,.62,.76,.06,2.25,o+1.9,3.52),z(Y,.52,.66,.035,2.25,o+1.9,3.485),Wt(g,.17,2.25,o+1.94,3.465,{sy:.8,detail:1}),z(i.foliageC,.3,.05,.015,2.12,o+1.7,3.46,{rz:.4}),ct(i.woodDark,.03,.035,1.05,.83,o+.55,3.34,{rz:-.08,seg:7});for(const q of[-1,1])z(i.bootMat||i.woodDark,.14,.34,.18,.83+q*.09,o+.17,3.32),z(i.woodDark,.14,.12,.28,.83+q*.09,o+.06,3.24)}a.build(r);const Pt=new Ut("#d4edf8"),kt=new Ut("#f4b17e"),ae=new Ut("#16294c"),re=30,I=20;let S=!0,J=0;function lt(q){J=Tt(q),J<.35?Dt.color.copy(Pt).lerp(kt,J/.35):Dt.color.copy(kt).lerp(ae,(J-.35)/.65),zt.intensity=re*(.82+J*.55),G.intensity=I*(.8+J*.7),mt.emissiveIntensity=S?1.8:.08}function Tt(q){return Math.max(0,Math.min(1,q))}function ft(q){S=!!q,mt.emissiveIntensity=S?1.8:.08}function jt(q){G.intensity=I*(.8+J*.7)+Math.sin(q*11.3)*2.6+Math.sin(q*23.7)*1.4+Math.sin(q*5.1)*1.2;for(let tt=0;tt<me.length;tt++){const Z=me[tt],X=Z.userData,K=.84+.2*Math.sin(q*(7.4+tt*1.6)+X.phase)+.1*Math.sin(q*(15.2+tt*.7)+X.phase*2);Z.scale.set(.86+.16*Math.sin(q*9.1+X.phase),K,.86+.16*Math.cos(q*8.3+X.phase)),Z.position.x=X.baseX+.02*Math.sin(q*6.3+X.phase),Z.position.z=X.baseZ+.025*Math.sin(q*7.7+X.phase*1.3)}zt.intensity=re*(.82+J*.55)+Math.sin(q*1.8)*.7;for(const tt of xt){const Z=(q*.24+tt.userData.phase)%1,X=Z*.55;tt.position.set(Math.sin(q*1.3+Z*6)*.05+Z*.08,X,-Z*.08+Math.cos(q*1.1+Z*5)*.03);const K=.45+Z*1.35;tt.scale.setScalar(K),tt.material.opacity=Math.sin(Math.min(1,Z*5)*Math.PI*.5)*(1-Z)*.3}}return lt(0),jt(0),{group:r,fireGroup:ie,lampLight:zt,fireLight:G,windowMat:Dt,radioLightMat:mt,setAmbient:lt,setRadio:ft,update:jt}}const sn=Math.PI*2,zn=(i,t,e)=>Math.max(t,Math.min(e,i)),x0=(i,t,e)=>i+(t-i)*e,B2=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),Do=(i,t,e)=>{const n=zn((e-i)/(t-i),0,1);return n*n*(3-2*n)},v0=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function Xi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Co=.075;function Ld(i){return oe.POND.r*pr(i)}function nu(i,t){const e=oe.POND,n=i-e.x,s=t-e.z,o=e.r*1.35;if(Math.abs(n)>o||Math.abs(s)>o)return 0;const r=Math.hypot(n,s),a=Ld(Math.atan2(s,n)),c=a>0?r/a:99;if(c>=1)return 0;const l=1-c,u=l*l*(3-2*l);return e.depth*u}function Vi(i,t){const e=nu(i,t);if(e>0)return-e;const n=Math.hypot(i,t);if(n<=25)return 0;const s=n-25,o=Math.atan2(t,i),r=1+.2*Math.sin(o*3+.8+s*.11)+.11*Math.sin(o*5-1.7+s*.07),a=s*s*.0185/(1+s*.056),c=Math.sin(i*.27+.3)*Math.cos(t*.23-.5)*.3*Do(0,9,s);return a*r+c}function pr(i){return 1+.075*Math.sin(3*i+.8)+.045*Math.cos(5*i-1.2)+.028*Math.sin(7*i+.3)}function G2(i,t,e,n,s,o){const r=s-e,a=o-n,c=i-e,l=t-n,u=r*r+a*a;let h=u>1e-9?(c*r+l*a)/u:0;h=zn(h,0,1);const d=c-r*h,f=l-a*h;return{d2:d*d+f*f,t:h}}function H2(i){const t=s=>new _n({roughness:.86,metalness:0,...s}),e=s=>t({flatShading:!0,...s}),n={grassGround:t({map:i.grass,vertexColors:!0,roughness:1,envMapIntensity:.1}),path:t({map:i.path,transparent:!0,depthWrite:!1,roughness:1,alphaTest:.01,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Oe,envMapIntensity:.1}),soilBase:t({map:i.soil,roughness:.95,envMapIntensity:.08}),wildGround:t({map:i.grass,color:12900002,roughness:1,envMapIntensity:.08}),wildPlant:e({vertexColors:!0,roughness:.9,side:Oe,envMapIntensity:.08}),crop:e({vertexColors:!0,roughness:.82,side:Oe,envMapIntensity:.1}),tuft:new Wa({map:i.tuft,alphaTest:.42,side:Oe,transparent:!1}),flower:new Wa({alphaTest:.4,side:Oe,transparent:!1}),wood:t({map:i.wood,color:14200962}),woodDark:t({map:i.wood,color:9398088}),woodCream:t({map:i.wood,color:16181971}),fence:t({map:i.wood,color:16511455,roughness:.8}),fenceRustic:t({map:i.wood,color:10779221,roughness:.92}),barnRed:t({map:i.wood,color:11881530,roughness:.9}),barnDoor:t({map:i.wood,color:10043695,roughness:.9}),matDoor:t({map:i.wood,color:5210245,roughness:.7}),matDoorDark:t({map:i.wood,color:3892072,roughness:.75}),matShutter:t({map:i.wood,color:6129765,roughness:.8}),matShutterDark:t({map:i.wood,color:4353100,roughness:.85}),awningValanceCream:t({color:16182487,roughness:.9}),awningValanceGreen:t({color:6130276,roughness:.9}),awning:t({map:i.awning,roughness:.92,side:Oe}),plaster:t({map:i.plaster,roughness:.95}),stone:t({map:i.stone,roughness:.96}),brick:t({map:i.brick,roughness:.95}),roof:t({map:i.roof,roughness:.86}),roofRidge:t({color:10247235,roughness:.88}),roofRidgeBarn:t({color:7760742,roughness:.9}),barnRoof:t({map:i.roof,color:10260618,roughness:.9}),silo:t({map:i.plaster,color:14865080,roughness:.88}),terracotta:t({color:13004615,roughness:.85}),wellWater:t({color:3037291,roughness:.18,metalness:.25}),gardenSoil:t({map:i.soil,color:11047551,roughness:1}),bark:t({map:i.bark,color:13480599,roughness:1}),barkBirch:t({map:i.barkWhite,roughness:.95}),foliageA:e({color:5012794}),foliageB:e({color:6263365}),foliageC:e({color:7972437}),foliageDark:e({color:3893308}),foliageLight:e({color:9878116}),foliageWarm:e({color:11452521}),foliagePine:e({color:3499078}),foliagePine2:e({color:4486997}),rock:e({color:9670533,roughness:.96}),rockLight:e({color:11841184,roughness:.96}),rockDark:e({color:7894382,roughness:.96}),mountain:e({color:7311230,roughness:1}),mountainFar:e({color:8494743,roughness:1}),snow:e({color:15397098,roughness:1}),blossomPink:e({color:15836856,roughness:.8}),blossomYellow:e({color:15911768,roughness:.8}),blossomWhite:e({color:16512487,roughness:.8}),blossomLilac:e({color:11969503,roughness:.8}),blossomRed:e({color:14446170,roughness:.8}),sunflowerPetal:e({color:15976780,roughness:.8}),sunflowerPetalDark:e({color:15051068,roughness:.8}),sunflowerCenter:e({color:6176807,roughness:.95}),stemGreen:t({color:6262598,roughness:.9}),reed:e({color:7904076,roughness:.9}),cattail:t({color:7030574,roughness:.95}),lilyPad:t({color:6066514,roughness:.7}),lotusPink:e({color:15968701,roughness:.75}),lotusWhite:e({color:16511970,roughness:.75}),straw:t({map:i.wood,color:14793571,roughness:1}),strawDark:t({color:11964744,roughness:1}),burlap:t({map:i.wood,color:14204044,roughness:1}),scarecrowShirt:t({map:i.wood,color:12210493,roughness:.95}),scarecrowDenim:t({map:i.wood,color:5470093,roughness:.95}),rope:t({color:12624241,roughness:1}),burlapSack:t({color:12820590,roughness:1}),whiteCloth:t({color:16183261,roughness:.96,side:Oe}),ink:t({color:2763560,roughness:.9}),producePumpkin:t({color:15371067,roughness:.72}),produceCarrot:t({color:15699002,roughness:.75}),produceApple:t({color:13587776,roughness:.6}),produceGreen:t({color:8169043,roughness:.72}),jarGlass:t({color:13097938,roughness:.2,metalness:.05}),beehiveRoof:t({color:9067071,roughness:.9}),mailbox:t({color:7246480,roughness:.55,metalness:.25}),boat:t({map:i.wood,color:7183003,roughness:.75}),boatTrim:t({map:i.wood,color:15984333,roughness:.8}),pondShore:t({color:13218178,roughness:1}),metalDark:t({color:5002836,roughness:.5,metalness:.55}),brass:t({color:13803852,roughness:.32,metalness:.7}),glass:t({color:10403780,roughness:.12,metalness:.25,emissive:16760678,emissiveIntensity:0}),lantern:t({color:16771504,emissive:16757327,emissiveIntensity:.2,roughness:.4})};for(const s of["glass","lantern","path","grassGround","soilBase","wildGround","wildPlant","crop","tuft","flower","mountain","mountainFar","snow","sunflowerPetal","blossomPink"])n[s]&&(n[s].userData.noCast=!0);return n.path.userData.noReceive=!1,n.grassGround.userData.noCast=!0,n.tuft.userData.noCast=!0,n.flower.userData.noCast=!0,n.glass.name="glass",n.lantern.name="lantern",n.wood.name="wood",n}function V2(){const i={top:"#0b1a33",horizon:"#233653",bottom:"#08111c",sun:"#a9bce4",sunI:.4,hemiSky:"#3b5077",hemiGround:"#1b2820",hemiI:.62,amb:"#1b2a40",ambI:.25,exposure:.96,night:1,glow:.15,fog:"#1d2c41"},t=[{hour:0,...i},{hour:5,...i},{hour:6,top:"#456a9f",horizon:"#f6b27e",bottom:"#827771",sun:"#ffb277",sunI:1.5,hemiSky:"#9ba5c5",hemiGround:"#5a4d3f",hemiI:.85,amb:"#b58c76",ambI:.2,exposure:1,night:.42,glow:1.15,fog:"#e4b391"},{hour:7.6,top:"#5d9ade",horizon:"#fbe2ba",bottom:"#ccd4b7",sun:"#ffdfae",sunI:2.5,hemiSky:"#c5e2ff",hemiGround:"#7d8d61",hemiI:1.05,amb:"#ffe4c2",ambI:.18,exposure:1.02,night:0,glow:.95,fog:"#eadfc8"},{hour:12.5,top:"#4a8fdf",horizon:"#c8e4fa",bottom:"#c6d5bf",sun:"#fff6e4",sunI:3.05,hemiSky:"#d3ebff",hemiGround:"#85936b",hemiI:1.12,amb:"#fff0dc",ambI:.16,exposure:1,night:0,glow:.85,fog:"#d6e6ed"},{hour:16.5,top:"#5b97d6",horizon:"#f7dfb6",bottom:"#cfd3b3",sun:"#ffe2b2",sunI:2.75,hemiSky:"#c9e0f8",hemiGround:"#8b8c66",hemiI:1.02,amb:"#ffe2c0",ambI:.16,exposure:1,night:0,glow:.95,fog:"#eee1c7"},{hour:18.2,top:"#587fbd",horizon:"#ffc27f",bottom:"#b7a68c",sun:"#ffb568",sunI:2.35,hemiSky:"#c9cada",hemiGround:"#8a7658",hemiI:.9,amb:"#ffc99c",ambI:.15,exposure:1.02,night:.06,glow:1.25,fog:"#f5c596"},{hour:19.3,top:"#3d5489",horizon:"#f58a5e",bottom:"#6e5c63",sun:"#ff9058",sunI:1.35,hemiSky:"#9d99b8",hemiGround:"#5f4b45",hemiI:.76,amb:"#e29a80",ambI:.14,exposure:1,night:.36,glow:1.38,fog:"#e99b7a"},{hour:20.4,top:"#1f3159",horizon:"#6e5274",bottom:"#272e42",sun:"#d18b79",sunI:.5,hemiSky:"#5c6892",hemiGround:"#33322f",hemiI:.66,amb:"#6c6488",ambI:.15,exposure:.96,night:.82,glow:.7,fog:"#584f6c"},{hour:21.4,...i},{hour:24,...i}],e=["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"];return t.map(n=>{const s={...n};for(const o of e)s[o]=new Ut(n[o]);return s})}const Dd=new O(-.42,.58,-.72).normalize();function W2(i){const e=zn((i-5.6)/14.4,0,1)*Math.PI,n=Math.sin(e);return n<=.035?Dd.clone():new O(Math.cos(e)*.82,Math.max(n,.07),.34+.22*n).normalize()}function X2(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"#5d9de4"),n.addColorStop(.46,"#d4e8f7"),n.addColorStop(.54,"#f3e4c8"),n.addColorStop(.58,"#8ea26e"),n.addColorStop(1,"#5e6f49"),e.fillStyle=n,e.fillRect(0,0,256,128);const s=e.createRadialGradient(74,34,0,74,34,30);s.addColorStop(0,"rgba(255,250,230,1)"),s.addColorStop(.25,"rgba(255,235,190,0.8)"),s.addColorStop(1,"rgba(255,235,190,0)"),e.fillStyle=s,e.fillRect(30,0,90,80);const o=new Tu(t);o.mapping=Na,o.colorSpace=Cn;const r=new jl(i),a=r.fromEquirectangular(o);return o.dispose(),r.dispose(),a.texture}function q2(i){const t={topColor:{value:new Ut("#4a8fdf")},horizonColor:{value:new Ut("#c8e4fa")},bottomColor:{value:new Ut("#c6d5bf")},sunColor:{value:new Ut("#fff6e4")},sunDir:{value:new O(.5,.6,.5)},glow:{value:1}},e=new Li({uniforms:t,side:Fn,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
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
    `}),n=new dt(new Kt(320,32,20),e);return n.renderOrder=-100,n.frustumCulled=!1,i.add(n),{uniforms:t,mesh:n}}function $2(i){const t=Xi(8181),e=420,n=new Float32Array(e*3);for(let l=0;l<e;l++){const u=t()*sn,h=.08+t()*.92,d=Math.sqrt(Math.max(0,1-h*h)),f=300;n[l*3]=Math.cos(u)*d*f,n[l*3+1]=h*f,n[l*3+2]=Math.sin(u)*d*f}const s=new We;s.setAttribute("position",new qe(n,3));const o=new Va({color:16774367,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),r=new Yl(s,o);r.renderOrder=-95,r.frustumCulled=!1,i.add(r);const a=new fn({color:16313032,transparent:!0,opacity:0,fog:!1,toneMapped:!1,depthWrite:!1}),c=new dt(new Kt(8.5,20,14),a);return c.position.copy(Dd).multiplyScalar(280),c.renderOrder=-94,i.add(c),{stars:r,starMat:o,moon:c,moonMat:a}}function Y2(i){const e=[[0,0,0,2.3,1.35,1.3],[-2.3,-.28,.1,1.55,1.05,1.2],[2.4,-.35,.15,1.75,1.15,1.3],[.9,.7,-.35,1.45,1,1.05],[-1.15,.8,.3,1.25,.95,1.05],[3.7,-.5,0,1.05,.7,.95]].map(([g,x,m,p,y,w])=>{const v=new si(1,1);return v.index&&v.toNonIndexed(),v.applyMatrix4(new we().compose(new O(g,x,m),new Kn,new O(p,y,w))),v}),n=qo(e,!1),s=n.attributes.position;let o=1/0,r=-1/0;for(let g=0;g<s.count;g++)o=Math.min(o,s.getY(g)),r=Math.max(r,s.getY(g));const a=new Ut("#c6d3e2"),c=new Ut("#fffbf2"),l=new Float32Array(s.count*3),u=new Ut;for(let g=0;g<s.count;g++){const x=Do(-.35,.7,(s.getY(g)-o)/(r-o)*2.2-.6);u.copy(a).lerp(c,x),l[g*3]=u.r,l[g*3+1]=u.g,l[g*3+2]=u.b}n.setAttribute("color",new qe(l,3)),n.computeVertexNormals();const h=new fn({vertexColors:!0,transparent:!0,opacity:.96,depthWrite:!1,fog:!1,toneMapped:!1});return{clouds:[[-52,37,-98,6.4,.9],[22,45,-126,8.2,.65],[78,35,-86,5.4,.8],[-10,51,-148,7.2,.55],[-96,39,-58,6.2,.75],[104,43,-132,7,.6],[6,32,-68,4.2,1],[146,38,-40,5.2,.7]].map(([g,x,m,p,y],w)=>{const v=new dt(n,h);return v.position.set(g,x,m),v.scale.set(p,p*.8,p),v.rotation.y=w*.7,v.renderOrder=-50,i.add(v),{mesh:v,speed:y}}),mat:h}}function Z2(i,t,e){return oe.PATHS.map((s,o)=>{const r=new pd(s.pts.map(([p,y])=>new O(p,0,y)),!1,"centripetal",.5),a=r.getLength(),c=Math.max(18,Math.round(a*2.4)),l=r.getSpacedPoints(c),u=l.map(p=>[p.x,p.z]),h=new Float32Array((c+1)*2*3),d=new Float32Array((c+1)*2*2),f=[];let g=0;for(let p=0;p<=c;p++){const y=l[p],w=l[Math.min(p+1,c)],v=l[Math.max(p-1,0)];let A=w.x-v.x,P=w.z-v.z;const L=Math.hypot(A,P)||1;A/=L,P/=L;const N=-P,M=A;p>0&&(g+=Math.hypot(y.x-l[p-1].x,y.z-l[p-1].z));const b=1+.07*Math.sin(p*1.3+o*2.1)+.04*Math.sin(p*.57+o),F=s.width*.5*b,Y=.032+.006*Math.sin(p*.8+o),et=y.x+N*F,ot=y.z+M*F,st=y.x-N*F,Q=y.z-M*F;if(h.set([et,Y,ot,st,Y,Q],p*6),d.set([0,g/2.6,1,g/2.6],p*4),p<c){const rt=p*2;f.push(rt,rt+2,rt+1,rt+1,rt+2,rt+3)}}const x=new We;x.setAttribute("position",new qe(h,3)),x.setAttribute("uv",new qe(d,2)),x.setIndex(f),x.computeVertexNormals();const m=new dt(x,t.path);return m.receiveShadow=!0,m.renderOrder=1,i.add(m),{...s,curve:r,samples:u,len:a,mesh:m}})}function K2(i){const t=[],e=(a,c,l,u,h,d={})=>{const{rx:f=0,ry:g=0,rz:x=0,sx:m=1,sy:p=1,sz:y=1}=d,w=a.index?a.toNonIndexed():a;w!==a&&a.dispose();const v=c&&c.isColor?c:new Ut(c),A=w.attributes.position,P=new Float32Array(A.count*3);for(let L=0;L<A.count;L++)P[L*3]=v.r,P[L*3+1]=v.g,P[L*3+2]=v.b;w.setAttribute("color",new qe(P,3)),w.applyMatrix4(new we().compose(new O(l,u,h),new Kn().setFromEuler(new Dn(f,g,x,"YXZ")),new O(m,p,y))),t.push(w)},n=new Ut(i.color||16050127),s=new Ut(i.accent||14254922),o=new Ut(3155230);if(i.type==="chicken"){const a=n.clone().multiplyScalar(.82),c=new Ut(16774369),l=new Ut(13916734),u=new Ut(15245627);for(const h of[-1,1])e(new pe(.018,.023,.17,6),s,h*.085,.085,.01),e(new on(.075,.022,.125),s,h*.085,.018,.055),e(new Kt(.026,6,5),o,h*.083,.65,.285),e(new Kt(.055,6,5),l,h*.05,.555,.33,{sy:1.15});e(new Kt(.26,10,8),n,0,.35,-.03,{sx:.92,sy:.88,sz:1.16}),e(new Kt(.155,8,6),c,0,.35,.15,{sy:.95,sz:.72});for(const h of[-1,1])e(new Kt(.13,8,6),a,h*.225,.35,-.03,{sx:.34,sy:.75,sz:1.05});e(new pn(.115,.34,7),s,0,.48,-.34,{rx:-1.05,sx:.9,sz:.6});for(const h of[-1,1])e(new pn(.075,.25,6),s,h*.085,.49,-.32,{rx:-1,rz:-h*.28,sz:.6});e(new Kt(.145,10,8),n,0,.62,.18,{sx:.92,sy:.95}),e(new pn(.048,.13,6),u,0,.62,.365,{rx:Math.PI/2,sx:.82}),e(new Kt(.04,6,5),l,0,.555,.315,{sx:.85,sy:1.1});for(const h of[.13,.2,.27])e(new Kt(.045,6,5),l,0,.75+(h===.2?.025:0),h,{sy:1.35,sz:.9})}else if(i.type==="sheep"){const a=n,c=n.clone().multiplyScalar(.94),l=n.clone().lerp(new Ut(16777215),.16),u=s.clone().multiplyScalar(.72);for(const d of[-1,1])for(const f of[-1,1])e(new pe(.05,.056,.34,7),s,d*.22,.17,f*.25),e(new pe(.06,.062,.07,7),u,d*.22,.035,f*.25+.008);e(new si(.41,1),a,0,.64,0,{sx:.95,sy:.86,sz:1.2});const h=[[0,.83,-.06,.25,l],[.24,.72,.17,.23,c],[-.24,.72,.17,.23,l],[.22,.7,-.28,.23,c],[-.22,.7,-.28,.23,a],[0,.67,.38,.22,l],[0,.7,-.44,.22,c]];for(const[d,f,g,x,m]of h)e(new si(x,1),m,d,f,g,{sy:.9});e(new Kt(.19,10,8),s,0,.73,.5,{sx:.88,sy:.92,sz:1.08}),e(new si(.17,1),l,0,.87,.42,{sx:1.15,sy:.72,sz:1});for(const d of[-1,1])e(new Kt(.09,7,5),s,d*.205,.77,.46,{rx:.1,ry:d*.3,rz:-d*.55,sx:.52,sy:1,sz:.8}),e(new Kt(.026,6,5),o,d*.09,.765,.66);if(e(new Kt(.045,6,5),o,0,.675,.675,{sx:1.15,sy:.72,sz:.7}),e(new si(.1,1),l,0,.66,-.5),i.kind==="Ram"){const d=new Ut(13151618);for(const f of[-1,1])e(new an(.085,.028,5,9),d,f*.19,.85,.48,{rx:.3,ry:f*.35,rz:f*.25})}}else{const a=n.clone().multiplyScalar(.84),c=new Ut(16774108);e(new Kt(.2,12,9),n,0,.15,-.03,{sx:.95,sy:.76,sz:1.28}),e(new Kt(.13,8,6),c,0,.16,.13,{sy:.9,sz:.76});for(const l of[-1,1])e(new Kt(.13,8,6),a,l*.185,.17,-.04,{sx:.32,sy:.65,sz:.95});e(new pn(.09,.22,7),a,0,.24,-.31,{rx:-1.15,sx:.9,sz:.55}),e(new Kt(.095,8,6),n,0,.32,.17,{sy:1.1}),e(new Kt(.12,10,8),n,0,.44,.23,{sy:.95,sz:1.05}),e(new Kt(.04,6,5),c,0,.47,.215,{sx:.9,sy:.8,sz:1.15}),e(new pn(.07,.17,7),s,0,.41,.385,{rx:Math.PI/2,sz:.5});for(const l of[-1,1])e(new Kt(.021,6,5),o,l*.08,.475,.315)}const r=qo(t,!1);return t.forEach(a=>a.dispose()),r.computeBoundingSphere(),r}function J2(i,t,e){const n=M2(t),s=H2(n),o=new eu,r={boxes:[],circles:[]},a=new xm(14085375,8819564,1.05);i.add(a);const c=new Mm(16773340,.16);i.add(c);const l=new ym(16773850,2.9);l.castShadow=!!e.shadows;const u=e.shadowSize||2048;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-25,l.shadow.camera.right=25,l.shadow.camera.top=25,l.shadow.camera.bottom=-25,l.shadow.camera.near=1,l.shadow.camera.far=120,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.target.position.set(0,0,0),i.add(l),i.add(l.target);const h=new Ir(16758629,0,10,2);h.position.set(3.86,2.36,-5.42),i.add(h);const d=new Ir(16760436,0,9,2);d.position.set(5.4,2.25,2.85),i.add(d),i.fog=new Su(14083821,.0052),i.environment=X2(t),i.environmentIntensity=.55;const f=q2(i),g=$2(i),x=Y2(i),m=V2(),p={};for(const _ of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[_]=new Ut;const y=new Ut;{const R=new Rn(240,240,208,208);R.rotateX(-Math.PI/2);const E=R.attributes.position,W=new Float32Array(E.count*3),U=new Ut("#ffffff"),k=new Ut("#e3edcc"),V=new Ut("#f1e7c9"),nt=new Ut("#d6e3b8"),ut=new Ut("#c9ad74"),at=new Ut("#63705a"),gt=new Ut;for(let te=0;te<E.count;te++){const se=E.getX(te),ne=E.getZ(te);E.setY(te,Vi(se,ne));const qt=.5+.5*Math.sin(se*.085+1.3)*Math.cos(ne*.072-.6),he=.5+.5*Math.sin(se*.17-ne*.13+.9),ce=.5+.5*Math.cos(se*.055+ne*.09+2.2);gt.copy(U).lerp(k,zn(qt*.7,0,1)),gt.lerp(V,zn(ce*.3,0,.35)),gt.lerp(nt,zn((he-.45)*.6,0,.35));const ee=nu(se,ne);ee>.01&&(gt.lerp(ut,zn(ee/.85,0,1)*.82),gt.lerp(at,zn((ee-1.25)/1.25,0,1)*.5)),W[te*3]=gt.r,W[te*3+1]=gt.g,W[te*3+2]=gt.b}R.setAttribute("color",new qe(W,3)),R.computeVertexNormals(),n.grass.repeat.set(44,44),s.grassGround.map=n.grass;const $t=new dt(R,s.grassGround);$t.receiveShadow=!0,$t.matrixAutoUpdate=!1,i.add($t)}const w=Z2(i,s);function v(_,T){let R={dist:1/0,halfWidth:1,surface:"grass",name:""};for(const E of w){const W=E.width*.5,U=E.samples;for(let k=0;k<U.length-1;k++){const{d2:V,t:nt}=G2(_,T,U[k][0],U[k][1],U[k+1][0],U[k+1][1]),ut=Math.sqrt(V)-W*(1-.06*nt);ut<R.dist&&(R={dist:ut,halfWidth:W,surface:E.surface,name:E.name})}}return R}const A={scene:i,batch:o,mats:s,tex:n,heightAt:Vi,isFreeGround:(_,T,R=.6)=>!(Math.hypot(_,T)>33.5||_>-11.2-R&&_<-1.3+R&&T>-.5-R&&T<8.9+R||Math.hypot(_-oe.POND.x,T-oe.POND.z)<5.5+R||v(_,T).dist<.1+R||_>1.9-R&&_<9.1+R&&T>-11.8-R&&T<-5.2+R||_>3.4-R&&_<7.4+R&&T>.5-R&&T<3.2+R||_>-14.2-R&&_<-7.1+R&&T>-14.2-R&&T<-8.2+R)},P=b2(A);S2(A),E2(A),T2(A),A2(A),C2(A),R2(A),P2(A),L2(A),D2(A),I2(A);const L=oe.FIELD;for(let _=0;_<3;_++)for(let T=0;T<3;T++){const R=L.xs[T],E=L.zs[_],W=L.frameSize/2;for(const[U,k,V,nt]of[[L.frameSize+.16,.2,0,W],[L.frameSize+.16,.2,0,-W],[.2,L.frameSize+.16,W,0],[.2,L.frameSize+.16,-W,0]])$(o,s.wood,U,.28,k,R+V,.14,E+nt,{uv:[2.4,.3]});for(const U of[-1,1])for(const k of[-1,1])$(o,s.woodDark,.22,.42,.22,R+U*W,.21,E+k*W,{uv:[.25,.45]})}o.build(i);const N=O2(s,n,oe.INTERIOR);i.add(N.group);let M=!1,b=!0,F=0,Y=0;const et=1.95;function ot(_,T=!1){F=_?1:0,T&&(Y=F,P.door&&(P.door.rotation.y=Y*et))}function st(_){P.door&&(Y=v0(Y,F,10,_),P.door.rotation.y=Y*et)}const Q={x:oe.POND.x,z:oe.POND.z,r:oe.POND.r},rt=new eu;let it,It;{const _=Q,T=56,R=[],E=[];for(let ee=0;ee<=T;ee++){const ge=ee/T*sn,Se=_.r*pr(ge),Ze=Se+.03,xe=Se+1.05+.22*Math.sin(ge*9+.6)+.12*Math.sin(ge*4);if(R.push(Math.cos(ge)*Ze,.028,Math.sin(ge)*Ze,Math.cos(ge)*xe,.036,Math.sin(ge)*xe),ee<T){const Fe=ee*2;E.push(Fe,Fe+1,Fe+2,Fe+1,Fe+3,Fe+2)}}const W=new We;W.setAttribute("position",new Ae(R,3)),W.setIndex(E),W.computeVertexNormals();const U=new dt(W,s.pondShore);U.receiveShadow=!0,U.renderOrder=0,i.add(U);const k=new Wo(_.r,64).toNonIndexed(),V=k.attributes.position;for(let ee=0;ee<V.count;ee++){const ge=V.getX(ee),Se=V.getY(ee),Ze=Math.atan2(Se,ge),xe=pr(Ze);V.setXY(ee,ge*xe,Se*xe)}k.computeVertexNormals(),It={uTime:{value:0},uDeep:{value:new Ut("#2f6b7a")},uShallow:{value:new Ut("#74aaa4")},uSkyColor:{value:new Ut("#4a8fdf").lerp(new Ut("#c8e4fa"),.55)},uHorizon:{value:new Ut("#c8e4fa")},uSunColor:{value:new Ut("#fff6e4")},uSunDir:{value:new O(.4,.7,.5).normalize()},uNight:{value:0}};const nt=new Li({uniforms:It,transparent:!0,depthWrite:!1,vertexShader:`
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
      `});it=new dt(k,nt),it.rotation.x=-Math.PI/2,it.position.set(_.x,Co,_.z),it.renderOrder=2,i.add(it);const ut=Xi(7373);for(let ee=0;ee<16;ee++){const ge=ut()*sn,Se=_.r*(.1+ut()*.46),Ze=_.x+Math.cos(ge)*Se,xe=_.z+Math.sin(ge)*Se,Fe=Vi(Ze,xe),en=.15+ut()*.27;xn(rt,[s.rockDark,s.rock,s.rockLight][Math.floor(ut()*3)],en,Ze,Fe+en*.32,xe,{detail:0,sy:.5,sx:1.1+ut()*.3,sz:.95,ry:ut()*6})}const at=Xi(60606);for(let ee=0;ee<22;ee++){const ge=at()*sn;if(Math.abs(Math.atan2(Math.sin(ge-2.98),Math.cos(ge-2.98)))<.4)continue;const Ze=_.r*pr(ge)+(at()*1.1-.1),xe=.2+at()*.42;xn(rt,[s.rock,s.rockLight,s.rockDark][Math.floor(at()*3)],xe,_.x+Math.cos(ge)*Ze,.08+xe*.25,_.z+Math.sin(ge)*Ze,{detail:0,sy:.55+at()*.25,sx:.9+at()*.4,ry:at()*6,sz:.9})}for(const ee of[.35,1.55,2.45,-2.55,-1.9,-.75]){const ge=_.r*pr(ee)-.25,Se=_.x+Math.cos(ee)*ge,Ze=_.z+Math.sin(ee)*ge;for(let xe=0;xe<8;xe++){const Fe=at()*sn,en=at()*.42,Ke=.9+at()*.75,Qe=Se+Math.cos(Fe)*en,vi=Ze+Math.sin(Fe)*en;de(rt,s.reed,.022,.038,Ke,Qe,.05+Ke/2,vi,{rz:(at()-.5)*.2,rx:(at()-.5)*.16,seg:5}),mn(rt,s.reed,.075,.6,Qe+(at()-.5)*.15,.38,vi+(at()-.5)*.15,{rz:(at()-.5)*.75,rx:(at()-.5)*.5,seg:4}),xe<3&&(de(rt,s.cattail,.065,.065,.3,Qe,.08+Ke+.02,vi,{rz:(at()-.5)*.1,seg:6}),de(rt,s.cattail,.012,.012,.18,Qe,.08+Ke+.26,vi,{seg:4}))}}const gt=[[-1.1,.9,.36],[.5,1.6,.3],[-1.9,-.3,.32],[1.2,.2,.27],[.2,-1.7,.34],[-.2,2.2,.25],[2.35,-.65,.28],[-2.1,1.3,.24]];for(const[ee,ge,Se]of gt)de(rt,s.lilyPad,Se,Se,.028,_.x+ee,.105,_.z+ge,{seg:12}),Se>.27&&(xn(rt,at()<.5?s.lotusPink:s.lotusWhite,.1,_.x+ee+.06,.15,_.z+ge-.04,{detail:1,sy:.75}),Bn(rt,s.blossomYellow,.045,_.x+ee+.06,.21,_.z+ge-.04,{ws:6,hs:4}));const $t=15.45,te=1.65,se=-.62,ne=Math.cos(se),qt=Math.sin(se),he=(ee,ge)=>[$t+ee*ne+ge*qt,te-ee*qt+ge*ne],ce=(ee,ge,Se,Ze,xe,Fe,en,Ke={})=>{const[Qe,vi]=he(xe,en);$(rt,ee,ge,Se,Ze,Qe,Fe,vi,{ry:se,...Ke})};ce(s.boat,2.7,.13,.72,0,.11,0,{uv:[2.4,.7]});for(const ee of[-1,1])ce(s.boat,2.85,.42,.09,0,.29,ee*.47,{rx:-ee*.28,uv:[2.5,.4]}),ce(s.boatTrim,2.88,.075,.1,0,.49,ee*.55,{rx:-ee*.28});ce(s.boat,.12,.42,1.02,-1.38,.29,0);{const[ee,ge]=he(1.48,0);mn(rt,s.boat,.5,.72,ee,.3,ge,{rz:-Math.PI/2,ry:se,sx:.5,sy:1,sz:1.08,uv:[1,1]});const[Se,Ze]=he(1.48,0);$(rt,s.boatTrim,.07,.07,.9,Se,.48,Ze,{ry:se})}for(const ee of[-.55,.35])ce(s.boatTrim,.26,.06,.92,ee,.39,0,{uv:[.3,.9]});ce(s.wood,2.15,.055,.055,.05,.51,.22,{ry:0,rz:.02});{const[ee,ge]=he(1.02,.34);$(rt,s.wood,.58,.035,.2,ee,.5,ge,{ry:se+.18,uv:[.5,.2]})}ce(s.blossomWhite,.42,.08,.48,-.3,.37,0,{ry:0,uv:[.4,.4]})}rt.build(i);const z=[];{const _=new nc(.84,1,44);_.rotateX(-Math.PI/2);for(let T=0;T<3;T++){const R=new fn({color:15202296,transparent:!0,opacity:0,depthWrite:!1,side:Oe,fog:!1}),E=new dt(_,R);E.position.set(Q.x,Co+.02,Q.z),E.renderOrder=3,E.visible=!1,i.add(E),z.push(E)}}function ct(_,T){const R=_-Q.x,E=T-Q.z,W=Math.hypot(R,E),U=Math.atan2(E,R),k=Ld(U),V=k>0?W/k:99,nt=V<.985,ut=nt?Vi(_,T):0,at=nt?Math.max(0,Co-ut):0;return{dist:W,radius:k,ratio:V,depth:at,floorY:ut,waterY:Co,inWater:nt}}const Mt={x:oe.WINDMILL.x,z:oe.WINDMILL.z,rotor:null,speed:.42};{const _=new fe;_.position.set(Mt.x,6.32,Mt.z+1.02);const T=s.woodDark,R=s.woodCream;s.whiteCloth||s.woodCream;const E=new dt(new pe(.3,.34,.42,12),T);E.rotation.x=Math.PI/2,E.castShadow=!0,_.add(E);const W=new dt(new Kt(.19,10,7),s.brass);W.position.z=.24,_.add(W);const U=new _n({color:15984592,roughness:.95,side:Oe});for(let k=0;k<4;k++){const V=new fe;V.rotation.z=k*Math.PI/2;const nt=new dt(new on(.13,4.5,.11),R);nt.position.y=2.2,nt.castShadow=!0,V.add(nt);const ut=new dt(new on(.95,2.95,.045),U);ut.position.set(.56,2.88,.02),ut.castShadow=!0,V.add(ut);for(const at of[1.45,2.45,3.45,4.3]){const gt=new dt(new on(1.1,.07,.07),s.wood);gt.position.set(.52,at,.05),V.add(gt)}_.add(V)}i.add(_),Mt.rotor=_}const Wt=[];{const _=Xi(4747);for(let T=0;T<7;T++){const R=new fn({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),E=new dt(new si(.3,1),R);E.userData={age:T/7*6.2,life:6.2,phase:_()*6.28,drift:.22+_()*.2,baseScale:.7+_()*.5},E.frustumCulled=!1,i.add(E),Wt.push(E)}}const Bt=new fe;let Ot=null;{Bt.position.copy(P.catSpot);const _=new _n({color:14257994,roughness:.85}),T=new _n({color:16115405,roughness:.9}),R=new _n({color:3943973,roughness:.8}),E=new dt(new Kt(1,12,9),_);E.scale.set(.25,.23,.38),E.position.set(0,.22,0),Bt.add(E);const W=new dt(new Kt(1,10,7),T);W.scale.set(.17,.19,.2),W.position.set(0,.25,.22),Bt.add(W);const U=new dt(new Kt(.19,12,9),_);U.position.set(0,.47,.27),Bt.add(U);const k=new dt(new Kt(1,9,7),T);k.scale.set(.1,.075,.085),k.position.set(0,.42,.42),Bt.add(k);const V=new dt(new Kt(.032,6,5),R);V.position.set(0,.44,.495),Bt.add(V);for(const at of[-1,1]){const gt=new dt(new pn(.07,.13,5),_);gt.position.set(at*.105,.64,.25),gt.rotation.z=-at*.18,Bt.add(gt);const $t=new dt(new Kt(.027,6,5),R);$t.position.set(at*.075,.5,.43),Bt.add($t);const te=new dt(new Kt(1,8,6),T);te.scale.set(.07,.055,.1),te.position.set(at*.12,.06,.3),Bt.add(te)}Ot=new fe,Ot.position.set(.08,.13,-.32);const nt=new dt(new pe(.045,.06,.62,7),_);nt.position.set(.2,.17,-.14),nt.rotation.set(.9,0,-.85),Ot.add(nt);const ut=new dt(new Kt(.07,7,6),T);ut.position.set(.43,.34,-.38),Ot.add(ut),Bt.add(Ot),Bt.traverse(at=>{at.isMesh&&(at.castShadow=!0,at.receiveShadow=!0)}),Bt.rotation.y=.45,i.add(Bt)}const j=[];{const _=[[2.6,-5.2],[-1.4,9.6],[8.4,-3.6],[-12.8,5.4],[10.7,.1],[4,10.2]],T=[15971149,16183519,14711381,15846485,10405864,15971149];for(let R=0;R<_.length;R++){const E=new fe,W=new fn({color:T[R],side:Oe,toneMapped:!1}),U=new Wo(.12,5),k=new fe,V=new fe,nt=new dt(U,W);nt.rotation.x=-Math.PI/2,nt.position.z=0,nt.scale.set(1,1.45,1);const ut=new dt(U,W);ut.rotation.x=-Math.PI/2,ut.scale.set(1,1.45,1),k.add(nt),V.add(ut),E.add(k,V),E.userData={wl:k,wr:V,ax:_[R][0],az:_[R][1],phase:R*1.71,i:R},E.visible=!1,i.add(E),j.push(E)}}const ht=[];{const _=new fn({color:3753795,side:Oe,toneMapped:!0}),T=new Rn(.42,.14);for(let R=0;R<6;R++){const E=new fe,W=new dt(T,_);W.position.x=-.2;const U=new dt(T,_);U.position.x=.2,W.rotation.x=-Math.PI/2,U.rotation.x=-Math.PI/2,E.add(W,U),E.userData={wl:W,wr:U,radius:20+R*4.5,height:17+R%3*3.2,speed:.1+R%4*.025,phase:R*1.3,cx:-4+R%3*8,cz:-8-R%2*10},i.add(E),ht.push(E)}}const yt={points:null,bases:[],mat:null};{const T=Xi(1212),R=new Float32Array(330);for(let W=0;W<110;W++){const U=T()*sn,k=2+Math.sqrt(T())*20,V=Math.cos(U)*k,nt=Math.sin(U)*k,ut=.5+T()*3.4;yt.bases.push([V,ut,nt,T()*sn,.5+T()*.8]),R.set([V,ut,nt],W*3)}const E=new We;E.setAttribute("position",new qe(R,3)),yt.mat=new Va({map:n.glow,size:.11,sizeAttenuation:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:za,color:16773316,fog:!1,toneMapped:!1}),yt.points=new Yl(E,yt.mat),yt.points.frustumCulled=!1,i.add(yt.points)}const Dt={points:null,bases:[],mat:null};{const T=Xi(3434),R=new Float32Array(126);for(let W=0;W<42;W++){const U=T()*sn,k=4+Math.sqrt(T())*24;let V=Math.cos(U)*k,nt=Math.sin(U)*k;if(T()<.35){const at=T()*sn,gt=4.6+T()*4.5;V=oe.POND.x+Math.cos(at)*gt,nt=oe.POND.z+Math.sin(at)*gt}const ut=.5+T()*2.6;Dt.bases.push([V,ut,nt,T()*sn,.7+T()*1.1,.2+T()*.35]),R.set([V,ut,nt],W*3)}const E=new We;E.setAttribute("position",new qe(R,3)),Dt.mat=new Va({map:n.glow,size:.5,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:za,color:16769162,fog:!1,toneMapped:!1}),Dt.points=new Yl(E,Dt.mat),Dt.points.frustumCulled=!1,i.add(Dt.points)}const Gt=[],ie=(()=>{const _=new si(.09,0),T=new fn({color:16777215,toneMapped:!1}),R=new da(_,T,72);R.instanceMatrix.setUsage(ih),R.frustumCulled=!1;const E=new we().makeScale(0,0,0),W=new Ut(1,1,1);for(let U=0;U<72;U++)R.setMatrixAt(U,E),R.setColorAt(U,W),Gt.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:.1,gravity:9});return R.instanceColor.needsUpdate=!0,i.add(R),R})(),me=new we,G=new Kn,bt=new O,_t=new O,xt=new Ut;let mt=0;function zt(_,T,R,E,W,U,k,V,nt,ut){let at=0;for(;Gt[mt].active&&at++<72;)mt=(mt+1)%72;const gt=Gt[mt];gt.active=!0,gt.x=_,gt.y=T,gt.z=R,gt.vx=E,gt.vy=W,gt.vz=U,gt.life=nt,gt.maxLife=nt,gt.size=V,gt.gravity=ut,ie.setColorAt(mt,xt.set(k)),ie.instanceColor.needsUpdate=!0,mt=(mt+1)%72}const Pt={soil:["#6e4d35","#87613f","#553a27","#9a7450"],water:["#8fc6d8","#6db0cb","#c3e6ef","#5a9fbe"],harvest:["#f5cf72","#f7e2a1","#eab458","#fff2c9"],leaf:["#7ca653","#98bd68","#5f9147"],dust:["#d9c9ab","#c5b696","#e8dcc4"],magic:["#f3cf76","#fff2c0","#efb35a"]};function kt(_,T,R,E,W={}){const U=Pt[_]||Pt.soil,k={soil:{n:10,speed:1.5,up:2.1,size:.095,life:.55,gravity:10},water:{n:14,speed:1.15,up:2.3,size:.075,life:.68,gravity:8},harvest:{n:16,speed:1.9,up:2.9,size:.085,life:.9,gravity:4.2},leaf:{n:9,speed:1.2,up:1.7,size:.1,life:1,gravity:2.4},dust:{n:3,speed:.5,up:.5,size:.085,life:.55,gravity:.6},magic:{n:12,speed:1.3,up:2.2,size:.07,life:1.1,gravity:1.2}}[_]||{},V=W.n??k.n??8;for(let nt=0;nt<V;nt++){const ut=Math.random()*sn,at=(k.speed||1)*(.35+Math.random()*.8);zt(T+(Math.random()-.5)*(W.spread??.5),R+Math.random()*.1,E+(Math.random()-.5)*(W.spread??.5),Math.cos(ut)*at,(k.up||2)*(.5+Math.random()*.75),Math.sin(ut)*at,U[Math.floor(Math.random()*U.length)],(k.size||.08)*(.65+Math.random()*.8),(k.life||.6)*(.7+Math.random()*.55),k.gravity??8)}}const ae={value:0},re={boxes:[{minX:-11,maxX:-1.4,minZ:-.35,maxZ:8.95,pad:.12},{minX:1.9,maxX:9.2,minZ:-11.9,maxZ:-4.9,pad:.25},{minX:3.3,maxX:7.4,minZ:.5,maxZ:3.1,pad:.3},{minX:-14.3,maxX:-6.9,minZ:-14.3,maxZ:-8,pad:.3},{minX:.35,maxX:1.15,minZ:-5.95,maxZ:-5.15,pad:.2}],circles:[[oe.WELL.x,oe.WELL.z,1.45],[oe.WINDMILL.x,oe.WINDMILL.z,2.1],[2.08,5.62,.35],[2.82,4.15,.3],[7.5,1.85,.8],[9.8,-1.35,1],[-1.25,9.15,.85],[-5.8,-8.15,1.5],[4.18,-5.15,.4],[6.95,-5.2,.4],[-11.65,.35,.45]]};for(const[_,T,R]of A.heroTrees)re.circles.push([_,T,.7+R*.45]);function I(_,T,R=0){if(Math.hypot(_,T)>33.2||Math.hypot(_-Q.x,T-Q.z)<5.6+R)return!1;for(const W of re.boxes)if(_>W.minX-R&&_<W.maxX+R&&T>W.minZ-R&&T<W.maxZ+R)return!1;for(const[W,U,k]of re.circles)if((_-W)**2+(T-U)**2<(k+.15+R)**2)return!1;return!(v(_,T).dist<.12+R)}function S(_){return _.onBeforeCompile=T=>{T.uniforms.uWindTime=ae,T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float windPhase = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.8;
            float windAmt = sin(uWindTime * 1.55 + windPhase) + 0.45 * sin(uWindTime * 3.25 + windPhase * 1.6);
            float windBend = uv.y * uv.y;
            transformed.x += windAmt * 0.07 * windBend;
            transformed.z += windAmt * 0.035 * windBend;
          #endif
        `)},_.customProgramCacheKey=()=>"refarm-wind",_}{const _=Xi(5150);{const R=new Rn(.68,.56);R.translate(0,.28,0);const E=R.clone();E.rotateY(Math.PI/2);const W=qo([R,E],!1),U=S(new Wa({map:n.tuft,alphaTest:.42,side:Oe})),k=e.tufts??820,V=new da(W,U,k),nt=new Ye,ut=new Ut;let at=0,gt=0;for(;at<k&&gt++<k*14;){const $t=_()*sn,te=Math.sqrt(_())*33,se=Math.cos($t)*te,ne=Math.sin($t)*te;if(!I(se,ne,.02))continue;const qt=Vi(se,ne);nt.position.set(se,qt+.01,ne),nt.rotation.set(0,_()*sn,0);const he=.62+_()*.72;nt.scale.set(he,he*(.8+_()*.35),he),nt.updateMatrix(),V.setMatrixAt(at,nt.matrix);const ce=.78+_()*.28;ut.setRGB(ce*(.94+_()*.08),ce,ce*(.86+_()*.1)),V.setColorAt(at,ut),at++}V.count=at,V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),V.frustumCulled=!1,V.receiveShadow=!1,V.castShadow=!1,i.add(V)}const T=[["flowerWhite",n.flowerWhite,e.flowers??64],["flowerYellow",n.flowerYellow,e.flowers??64],["flowerPink",n.flowerPink,e.flowers??52],["flowerLilac",n.flowerLilac,e.flowers??44]];for(const[R,E,W]of T){const U=new Rn(.5,.64);U.translate(0,.32,0);const k=U.clone();k.rotateY(Math.PI/2);const V=qo([U,k],!1),nt=S(new Wa({map:E,alphaTest:.4,side:Oe})),ut=new da(V,nt,W),at=new Ye,gt=new Ut;let $t=0,te=0;for(;$t<W&&te++<W*24;){const se=_()*sn,ne=Math.sqrt(_())*32,qt=Math.cos(se)*ne,he=Math.sin(se)*ne;if(!I(qt,he,.15))continue;at.position.set(qt,Vi(qt,he)+.015,he),at.rotation.set(0,_()*sn,0);const ce=.7+_()*.5;at.scale.set(ce,ce,ce),at.updateMatrix(),ut.setMatrixAt($t,at.matrix);const ee=.9+_()*.15;gt.setRGB(ee,ee,ee),ut.setColorAt($t,gt),$t++}ut.count=$t,ut.instanceMatrix.needsUpdate=!0,ut.instanceColor&&(ut.instanceColor.needsUpdate=!0),ut.frustumCulled=!1,i.add(ut)}}const J=k2(),lt={wheat:tl("wheat"),carrot:tl("carrot"),pumpkin:tl("pumpkin")},Tt={};for(const _ of Object.keys(lt))Tt[_]=new ld({map:lt[_],transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const ft=[il(1),il(2),il(3)],jt=new Rn(2.14,2.14).rotateX(-Math.PI/2),q=(()=>{const _=new Rn(2.16,2.16,10,10);_.rotateX(-Math.PI/2);const T=_.attributes.position;for(let R=0;R<T.count;R++){const E=T.getX(R),W=T.getZ(R),k=.028*Math.abs(Math.sin((W+1.08)/2.16*Math.PI*4))+.012*Math.sin(E*3.1+W*2.3)*Math.cos(W*2.7);T.setY(R,k-.02)}return _.computeVertexNormals(),_})(),tt=new Ut("#ffffff"),Z=new Ut("#82766c"),X=[],K=Xi(8080);for(let _=0;_<3;_++)for(let T=0;T<3;T++){const R=_*3+T,E=L.xs[T],W=L.zs[_],U=new fe;U.position.set(E,0,W);const k=new fe,V=new dt(jt,s.wildGround);V.position.y=.105,V.receiveShadow=!0,k.add(V);const nt=new dt(ft[R%3],s.wildPlant);nt.position.y=.1,nt.rotation.y=K()*sn,nt.castShadow=!1,nt.receiveShadow=!0,k.add(nt),U.add(k);const ut=s.soilBase.clone(),at=new dt(q,ut);at.position.y=.105,at.receiveShadow=!0,at.castShadow=!1,at.visible=!1,U.add(at);const gt=new fe;gt.position.y=.1;const $t={};for(const se of["wheat","carrot","pumpkin"])$t[se]=J[se].map((ne,qt)=>{const he=new dt(ne,s.crop);return he.position.y=.04,he.visible=!1,he.castShadow=!0,he.receiveShadow=!1,he.frustumCulled=!0,gt.add(he),he});gt.visible=!1,U.add(gt),i.add(U);const te=new Pp(Tt.wheat);te.position.set(E,nl.wheat+.5,W),te.scale.set(.62,.62,1),te.visible=!1,te.renderOrder=8,i.add(te),X.push({id:R,col:T,row:_,x:E,z:W,group:U,wildGroup:k,soilMesh:at,soilMat:ut,cropGroup:gt,cropMeshes:$t,sprite:te,state:"wild",crop:null,progress:0,moisture:0,popT:0,wet:0,visibleStage:-1,visibleCrop:null,readyPulse:0})}const pt=(()=>{const _=document.createElement("canvas");_.width=256,_.height=256;const T=_.getContext("2d");T.clearRect(0,0,256,256),T.strokeStyle="rgba(255,244,214,0.98)",T.lineWidth=10,T.shadowColor="rgba(255,206,110,0.95)",T.shadowBlur=20,T.beginPath(),T.roundRect(16,16,224,224,42),T.stroke(),T.strokeStyle="#f3c766",T.lineWidth=4,T.beginPath(),T.roundRect(28,28,200,200,32),T.stroke(),T.fillStyle="#fff6dc";for(const[E,W]of[[28,28],[228,28],[28,228],[228,228]])T.beginPath(),T.arc(E,W,7,0,sn),T.fill();const R=new Tu(_);return R.colorSpace=Cn,R})(),Et=new fn({map:pt,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}),vt=new dt(new Rn(3.12,3.12),Et);vt.rotation.x=-Math.PI/2,vt.position.y=.06,vt.visible=!1,vt.renderOrder=4,i.add(vt);function Yt(_,T=!1){const R=_.state==="wild";_.wildGroup.visible=R,_.soilMesh.visible=!R;const E=!R&&!!_.crop;_.cropGroup.visible=E;let W=0;E&&(W=_.progress>=1?2:_.progress>=.34?1:0);for(const U of["wheat","carrot","pumpkin"])_.cropMeshes[U].forEach((k,V)=>{k.visible=E&&_.crop===U&&V===W});E?(_.sprite.material=Tt[_.crop],_.sprite.visible=_.progress>=1,_.sprite.position.set(_.x,nl[_.crop]+.48,_.z)):_.sprite.visible=!1,_.visibleStage=W,_.visibleCrop=_.crop,T&&(_.popT=1)}r.boxes.push({minX:2,maxX:9,minZ:-11.85,maxZ:-5.58},{minX:1.12,maxX:4.08,minZ:-6.75,maxZ:-4.15},{minX:-14.05,maxX:-7.22,minZ:-14.05,maxZ:-8.42},{minX:-16.35,maxX:-13.15,minZ:-13.8,maxZ:-10.8},{minX:3.62,maxX:7.22,minZ:.82,maxZ:2.62},{minX:-12.08,maxX:-11.68,minZ:-.82,maxZ:9.45},{minX:-12.08,maxX:-1.6,minZ:-.82,maxZ:-.46}),r.circles.push({x:oe.WELL.x,z:oe.WELL.z,r:1.22},{x:oe.WINDMILL.x,z:oe.WINDMILL.z,r:1.95},{x:2.08,z:5.62,r:.28},{x:2.82,z:4.15,r:.22},{x:7.5,z:1.85,r:.72},{x:9.8,z:-1.35,r:.85},{x:-1.25,z:9.15,r:.65},{x:.75,z:-5.55,r:.58},{x:-5.8,z:-8.15,r:1.3},{x:4.18,z:-5.15,r:.32},{x:6.95,z:-5.2,r:.3},{x:-11.65,z:.35,r:.36});for(const[_,T,R]of A.heroTrees)r.circles.push({x:_,z:T,r:.5+R*.3});const H=new _n({vertexColors:!0,roughness:.84,metalness:0}),St=Xi(77221),Rt=[];for(let _=0;_<On.length;_++){const T=On[_],R=new dt(K2(T),H);R.castShadow=!0,R.receiveShadow=!1;const E=new fe;E.add(R);const W=_/On.length*sn+.6,U=Math.min(T.zone.r*.5,.85)*(.4+St()*.5),k=T.type==="duck",V={def:T,group:E,mesh:R,x:T.zone.x+Math.cos(W)*U,z:T.zone.z+Math.sin(W)*U,y:0,yaw:W+1.2,targetYaw:0,tx:0,tz:0,wait:.3+St()*2.2,moving:!1,walkT:St()*6,speed:T.type==="chicken"?.58:T.type==="sheep"?.4:.3,phase:St()*sn,peck:0,hop:0,ready:!1,markerH:T.type==="sheep"?1.45:k?.98:1.16};if(k)V.x=T.zone.x+Math.cos(W)*U*.6,V.z=T.zone.z+Math.sin(W)*U*.6,V.y=.075;else{const nt={x:V.x,z:V.z};Ss(nt,.32),V.x=nt.x,V.z=nt.z,V.y=Vi(V.x,V.z)}V.tx=V.x,V.tz=V.z,E.position.set(V.x,V.y,V.z),E.rotation.y=V.yaw,i.add(E),Rt.push(V)}function Zt(_){const T=_.def.zone,R=_.def.type==="duck";for(let E=0;E<10;E++){const W=St()*sn,U=Math.sqrt(St())*T.r,k=T.x+Math.cos(W)*U,V=T.z+Math.sin(W)*U;if(R){const ut=Math.atan2(T.z-Q.z,T.x-Q.x)+(St()-.5)*1.15,at=Q.r*(.59+St()*.18);_.tx=Q.x+Math.cos(ut)*at,_.tz=Q.z+Math.sin(ut)*at;return}else{if(Math.hypot(k-Q.x,V-Q.z)<Q.r+.5)continue;const nt={x:k,z:V};if(Ss(nt,.34),Math.hypot(nt.x-k,nt.z-V)<.22){_.tx=nt.x,_.tz=nt.z;return}}}_.tx=_.def.zone.x,_.tz=_.def.zone.z}for(const _ of Rt)_.tx=_.x,_.tz=_.z,Zt(_);const Lt=new da(new si(.095,0),new fn({color:16777215,toneMapped:!1,transparent:!0,opacity:.95}),Rt.length);Lt.instanceMatrix.setUsage(ih),Lt.frustumCulled=!1;const At={egg:16770723,wool:14479359,feather:14286816};for(let _=0;_<Rt.length;_++)Lt.setColorAt(_,xt.set(At[Rt[_].def.product]||16777215));Lt.instanceColor&&(Lt.instanceColor.needsUpdate=!0),i.add(Lt);const Qt=new we,ue=new Kn,Pe=new Dn,be=new O,jn=new O;function Qn(_,T){for(const R of Rt)if(R.def.id===_){R.ready=!!T;return}}function Vr(_){for(const T of Rt)if(T.def.id===_){T.hop=.52,T.wait=Math.min(T.wait,.45),T.moving=!1;return}}function Ni(_,T){for(let R=0;R<Rt.length;R++){const E=Rt[R],W=E.def.type==="duck";if(_>0){if(E.hop>0&&(E.hop=Math.max(0,E.hop-_)),E.peck>0&&(E.peck=Math.max(0,E.peck-_)),E.wait>0)E.wait=Math.max(0,E.wait-_),E.moving=!1;else{const gt=E.tx-E.x,$t=E.tz-E.z,te=Math.hypot(gt,$t);if(te<.1)E.moving=!1,E.wait=1.2+St()*3.2,St()<.64&&(E.peck=.65+St()*.55),Zt(E);else{const se=E.speed*(W?.86+.18*Math.sin(T*.7+E.phase):1),ne=Math.min(te,se*_);E.x+=gt/te*ne,E.z+=$t/te*ne,E.targetYaw=Math.atan2(gt,$t),E.moving=!0,E.walkT+=_*(W?3.2:6.2+se*3)}}for(let gt=0;gt<Rt.length;gt++){if(R===gt)continue;const $t=Rt[gt],te=E.x-$t.x,se=E.z-$t.z,ne=Math.hypot(te,se);if(ne>1e-4&&ne<.58){const qt=(.58-ne)*(W?.25:.55)*Math.min(1,_*9);E.x+=te/ne*qt,E.z+=se/ne*qt}}if(W){const gt=E.x-Q.x,$t=E.z-Q.z,te=Math.hypot(gt,$t)||1e-4,se=Q.r*.56,ne=Q.r*.82,qt=zn(te,se,ne);qt!==te&&(E.x=Q.x+gt/te*qt,E.z=Q.z+$t/te*qt),E.y=.075}else{const gt={x:E.x,z:E.z};Ss(gt,.3),E.x=gt.x,E.z=gt.z,E.y=Vi(E.x,E.z)}E.moving&&(E.yaw+=B2(E.yaw,E.targetYaw)*(1-Math.exp(-6*_)))}const U=E.hop>0?1-E.hop/.52:1,k=E.hop>0?Math.sin(U*Math.PI)*.24:0,V=E.hop>0?Math.sin(U*Math.PI*2)*.055:0;let nt=0,ut=0,at=0;if(W)nt=Math.sin(T*1.9+E.phase)*.014,ut=Math.sin(T*1.25+E.phase)*.035,at=Math.sin(T*1.55+E.phase*1.3)*.05,E.moving&&(at+=Math.sin(E.walkT)*.035,nt+=Math.abs(Math.sin(E.walkT*1.2))*.012);else if(nt=Math.abs(Math.sin(T*1.8+E.phase))*.006,E.moving)nt+=Math.abs(Math.sin(E.walkT))*.035,at+=Math.sin(E.walkT)*(E.def.type==="sheep"?.035:.075),ut+=Math.sin(E.walkT)*.02;else if(E.peck>0){const gt=Math.abs(Math.sin(E.peck*12))*.36;ut+=gt,nt-=gt*.05}if(E.group.position.set(E.x,E.y+k,E.z),E.group.rotation.y=E.yaw,E.mesh.position.y=nt,E.mesh.rotation.x=ut+V,E.mesh.rotation.z=at,E.ready){const gt=1+Math.sin(T*3.1+E.phase)*.13;be.set(E.x,E.y+E.markerH+Math.sin(T*2.2+E.phase)*.055+k*.35,E.z),jn.setScalar(gt),ue.setFromEuler(Pe.set(0,T*1.2+E.phase,0)),Qt.compose(be,ue,jn),Lt.setMatrixAt(R,Qt)}else Qt.makeScale(0,0,0),Lt.setMatrixAt(R,Qt)}Lt.instanceMatrix.needsUpdate=!0}function Qo(_,T,R){const E=zn(_.x,R.minX,R.maxX),W=zn(_.z,R.minZ,R.maxZ),U=_.x-E,k=_.z-W,V=U*U+k*k;if(V>=T*T)return!1;if(V>1e-8){const nt=Math.sqrt(V),ut=T-nt;_.x+=U/nt*ut,_.z+=k/nt*ut}else{const nt=_.x-R.minX,ut=R.maxX-_.x,at=_.z-R.minZ,gt=R.maxZ-_.z,$t=Math.min(nt,ut,at,gt);$t===nt?_.x=R.minX-T:$t===ut?_.x=R.maxX+T:$t===at?_.z=R.minZ-T:_.z=R.maxZ+T}return!0}function Ss(_,T){if(M){const U=oe.INTERIOR;let k=!1;_.x<U.minX+T&&(_.x=U.minX+T,k=!0),_.x>U.maxX-T&&(_.x=U.maxX-T,k=!0),_.z<U.minZ+T&&(_.z=U.minZ+T,k=!0),_.z>U.maxZ-T&&(_.z=U.maxZ-T,k=!0);for(const V of U.colliders)Qo(_,T,V)&&(k=!0);return k}const R=oe.BOUNDARY_RADIUS,E=Math.hypot(_.x,_.z);if(E>R){const U=R/E;return _.x*=U,_.z*=U,!0}let W=!1;for(const U of r.boxes){const k=zn(_.x,U.minX,U.maxX),V=zn(_.z,U.minZ,U.maxZ);let nt=_.x-k,ut=_.z-V;const at=nt*nt+ut*ut;if(at<T*T)if(W=!0,at>1e-8){const gt=Math.sqrt(at),$t=T-gt;_.x+=nt/gt*$t,_.z+=ut/gt*$t}else{const gt=_.x-U.minX,$t=U.maxX-_.x,te=_.z-U.minZ,se=U.maxZ-_.z,ne=Math.min(gt,$t,te,se);ne===gt?_.x=U.minX-T:ne===$t?_.x=U.maxX+T:ne===te?_.z=U.minZ-T:_.z=U.maxZ+T}}for(const U of r.circles){const k=_.x-U.x,V=_.z-U.z,nt=U.r+T,ut=k*k+V*V;if(ut<nt*nt){W=!0;const at=Math.sqrt(ut)||1e-4,gt=nt-at;_.x+=k/at*gt,_.z+=V/at*gt}}return W}function Wr(_,T){if(M||_>3.6&&_<7.4&&T>-6.5&&T<-4.75)return"wood";if(ct(_,T).inWater)return"water";for(const E of X)if(Math.abs(_-E.x)<L.frameSize/2+.05&&Math.abs(T-E.z)<L.frameSize/2+.05)return"soil";const R=v(_,T);return R.dist<.08?R.surface:Math.hypot(_-Q.x,T-Q.z)<Q.r+1.15?"sand":"grass"}function Es(_){const T=(_%24+24)%24;let R=0;for(;R<m.length-2&&T>=m[R+1].hour;)R++;const E=m[R],W=m[R+1],U=zn((T-E.hour)/(W.hour-E.hour),0,1);for(const gt of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[gt].copy(E[gt]).lerp(W[gt],U);const k={};for(const gt of["sunI","hemiI","ambI","exposure","night","glow"])k[gt]=x0(E[gt],W[gt],U);const V=W2(T);f.uniforms.topColor.value.copy(p.top),f.uniforms.horizonColor.value.copy(p.horizon),f.uniforms.bottomColor.value.copy(p.bottom),f.uniforms.sunColor.value.copy(p.sun),f.uniforms.sunDir.value.copy(V),f.uniforms.glow.value=k.glow,l.position.copy(V).multiplyScalar(56),l.color.copy(p.sun);const nt=M?.12:1;l.intensity=k.sunI*nt,a.color.copy(p.hemiSky),a.groundColor.copy(p.hemiGround),a.intensity=k.hemiI*(M?.42:1),c.color.copy(p.amb),c.intensity=k.ambI*(M?.35:1),i.fog.color.copy(p.fog),i.fog.density=M?.001:.0052+k.night*.0013,t.toneMappingExposure=k.exposure+(M?.08:0),s.glass.emissiveIntensity=k.night*1.9,s.lantern.emissiveIntensity=.2+k.night*2.6,h.intensity=k.night*24,d.intensity=k.night*16,i.environmentIntensity=.55*(1-k.night*.62)*(M?.3:1),x.mat.color.setRGB(1,1,1).lerp(new Ut("#5f7097"),k.night*.9),g.starMat.opacity=Do(.45,.95,k.night)*.95,g.moonMat.opacity=Do(.35,.85,k.night);const ut=it.material.uniforms;ut.uTime.value=tr,ut.uDeep.value.copy(new Ut("#2f6b7a")).lerp(new Ut("#12283a"),k.night*.85),ut.uShallow.value.copy(new Ut("#74aaa4")).lerp(new Ut("#27445a"),k.night*.85),y.copy(p.top).lerp(p.horizon,.55),ut.uSkyColor.value.copy(y),ut.uHorizon.value.copy(p.horizon),ut.uSunColor.value.copy(p.sun),ut.uSunDir.value.copy(V),ut.uNight.value=k.night,it.material.needsUpdate=!1;const at=Do(.35,.95,k.night);return Dt.mat.opacity=at*.95,yt.mat.opacity=.55*(1-k.night*.75),N.setAmbient(k.night),N.setRadio(b),es=k.night,ki=k.night,ro=T,{night:k.night,hour:T,sunDir:V}}let tr=0,ki=0,ro=9,es=0,ao=-1;new Ut;function hc(_,T,R){tr=T,M&&N.update(T),ae.value=T,Mt.rotor&&(Mt.rotor.rotation.z=-T*Mt.speed);for(const U of x.clouds)U.mesh.position.x+=U.speed*_,U.mesh.position.x>150&&(U.mesh.position.x=-150);for(const U of X){if(U.state!=="wild"){const V=Do(.06,.55,U.moisture);U.wet=v0(U.wet,V,5,_),U.soilMat.color.copy(tt).lerp(Z,U.wet),U.soilMat.roughness=x0(.96,.54,U.wet)}else U.wet=0;if(U.crop){U.popT>0&&(U.popT=Math.max(0,U.popT-_*3.1));const V=U.popT>0?1+Math.sin((1-U.popT)*Math.PI)*.15:1;if(U.cropGroup.scale.setScalar(V),U.cropGroup.rotation.z=Math.sin(T*1.25+U.id*1.7)*.011,U.cropGroup.rotation.x=Math.cos(T*1.05+U.id*.9)*.007,U.progress>=1){U.sprite.position.y=nl[U.crop]+.48+Math.sin(T*2.1+U.id)*.065;const nt=.62+Math.sin(T*2.6+U.id)*.025;U.sprite.scale.set(nt,nt,1)}}((U.crop?U.progress>=1?2:U.progress>=.34?1:0:0)!==U.visibleStage||U.crop!==U.visibleCrop)&&Yt(U,!0)}if(ao>=0&&X[ao]){const U=X[ao];vt.visible=!0,vt.position.set(U.x,.065,U.z),Et.opacity=.72+Math.sin(T*4.2)*.18}else vt.visible=!1;it.material.uniforms.uTime.value=T;{const U=!!(R&&R.swimming),k=R&&Number.isFinite(R.speed)?R.speed:0,V=zn(k/2.8,0,1);for(let nt=0;nt<z.length;nt++){const ut=z[nt];if(!U){ut.visible&&(ut.visible=!1);continue}ut.visible=!0;const at=(T*(.5+V*.55)+nt/z.length)%1,gt=.38+at*(1.75+V*.85);ut.position.set(R.x,Co+.022+nt*.004,R.z),ut.scale.set(gt,1,gt),ut.material.opacity=Math.pow(1-at,1.6)*(.34+V*.4)}}if(R)for(const U of Wt){const k=U.userData;k.age+=_,k.age>k.life&&(k.age-=k.life);const V=k.age/k.life,nt=P.smokeOrigin.y+V*4.2,ut=P.smokeOrigin.x+V*1.5+Math.sin(V*5+k.phase)*.28*V,at=P.smokeOrigin.z-V*.8+Math.cos(V*4+k.phase)*.22*V;U.position.set(ut,nt,at);const gt=(.35+V*1.7)*k.baseScale;U.scale.setScalar(gt),U.material.opacity=Math.sin(Math.min(1,V*6)*Math.PI*.5)*(1-V)*.34*(1-es*.35),U.material.color.setRGB(1-es*.35,1-es*.32,1-es*.24),U.rotation.y=V*1.5+k.phase}Ot&&(Ot.rotation.z=Math.sin(T*1.7)*.18+Math.sin(T*.5)*.06),Bt.position.y=P.catSpot.y+Math.sin(T*1.5)*.004,Ni(_,T);const E=ki<.5;for(const U of j){if(U.visible=E,!E)continue;const k=U.userData,V=T*.42+k.phase,nt=k.ax+Math.sin(V*1.15)*2.3+Math.sin(V*2.7)*.45,ut=k.az+Math.cos(V*.93+1.2)*1.9+Math.sin(V*2.2)*.4,at=.9+Math.sin(V*2.5+k.i)*.32+.15;U.position.set(nt,at,ut),U.rotation.y=Math.sin(V*2.1)*.8;const gt=.25+Math.sin(T*18+k.i*1.7)*.9;k.wl.rotation.z=gt,k.wr.rotation.z=-gt}const W=ki<.6;for(const U of ht){if(U.visible=W,!W)continue;const k=U.userData,V=T*k.speed+k.phase;U.position.set(k.cx+Math.cos(V)*k.radius,k.height+Math.sin(V*2.3)*1.4,k.cz+Math.sin(V)*k.radius*.75),U.rotation.y=-V;const nt=Math.sin(T*6.5+k.phase*2)*.45;k.wl.rotation.z=nt,k.wr.rotation.z=-nt}if(yt.points){const U=yt.points.geometry.attributes.position;for(let k=0;k<yt.bases.length;k++){const V=yt.bases[k];U.array[k*3]=V[0]+Math.sin(T*.25*V[4]+V[3])*.9+Math.sin(T*.7+k)*.1,U.array[k*3+1]=V[1]+Math.sin(T*.5*V[4]+V[3]*2)*.45,U.array[k*3+2]=V[2]+Math.cos(T*.22*V[4]+V[3])*.9}U.needsUpdate=!0}if(Dt.points){const U=Dt.points.geometry.attributes.position;for(let k=0;k<Dt.bases.length;k++){const V=Dt.bases[k];U.array[k*3]=V[0]+Math.sin(T*.35*V[4]+V[3])*.95,U.array[k*3+1]=V[1]+Math.sin(T*.62*V[4]+V[3]*1.7)*.42,U.array[k*3+2]=V[2]+Math.cos(T*.31*V[4]+V[3]*.8)*.95}U.needsUpdate=!0}for(let U=0;U<Gt.length;U++){const k=Gt[U];if(!k.active){me.makeScale(0,0,0),ie.setMatrixAt(U,me);continue}if(k.life-=_,k.life<=0){k.active=!1,me.makeScale(0,0,0),ie.setMatrixAt(U,me);continue}k.vy-=k.gravity*_,k.x+=k.vx*_,k.y+=k.vy*_,k.z+=k.vz*_,k.y<.04&&(k.y=.04,k.vy*=-.28,k.vx*=.55,k.vz*=.55);const V=k.life/k.maxLife,nt=k.size*(.35+.65*Math.sqrt(V))*(10/7);bt.set(k.x,k.y,k.z),_t.setScalar(nt),me.compose(bt,G,_t),ie.setMatrixAt(U,me)}ie.instanceMatrix.needsUpdate=!0}function dc(_,T=null){let R=null;if(M){for(const E of oe.INTERIOR.spots){const W=Math.hypot(_.x-E.x,_.z-E.z);W<=E.radius&&(!R||W<R.score)&&(R={type:"interior",spot:E,dist:W,score:W})}return R}for(const E of X){const W=Math.hypot(_.x-E.x,_.z-E.z);if(W<=3){const U=W;(!R||U<R.score)&&(R={type:"plot",plot:E,dist:W,score:U})}}for(const E of oe.STATIONS){if(E.id==="pond"&&ct(_.x,_.z).inWater)continue;const W=Math.hypot(_.x-E.x,_.z-E.z);if(W<=E.radius){const U=W-.35-(T===E.id?10:0);(!R||U<R.score)&&(R={type:"station",station:E,dist:W,score:U})}}for(const E of Rt){const W=Math.hypot(_.x-E.x,_.z-E.z),U=E.def.type==="duck"?3:2.25;if(W<=U){const k=W-.5;(!R||k<R.score)&&(R={type:"animal",animal:E,dist:W,score:k})}}return R}function fc(_){ao=_}function pc(_){M=!!_,N.group.visible=M,!M&&vt&&(vt.visible=!1),N.setRadio(b),Es(ro)}function mc(_){b=!!_,N.setRadio(b)}function C(_,T){return M?oe.INTERIOR.floorY:Vi(_,T)}return{tex:n,mats:s,paths:w,plots:X,colliders:r,stations:oe.STATIONS,pond:Q,pondInfo:ct,waterY:Co,pondDepthAt:nu,sun:l,hemi:a,sky:f,water:it,pitcher:null,heightAt:C,nearestPath:v,surfaceAt:Wr,resolve:Ss,isFreeScatter:I,applyTime:Es,update:hc,refreshPlot:Yt,findFocus:dc,setHoveredPlot:fc,burst:kt,selector:vt,setInterior:pc,setRadio:mc,interior:N,setDoorOpen:ot,updateDoor:st,get inside(){return M},get doorOpen(){return F>0},windmill:Mt,cottage:P,get nightFactor(){return ki},get hourState(){return ro},get smoke(){return Wt},animals:Rt,setAnimalReady:Qn,hopAnimal:Vr}}const Is=(i,t,e)=>Math.max(t,Math.min(e,i)),wt=(i,t)=>i+Math.random()*(t-i),_i=i=>440*Math.pow(2,(i-69)/12),_0=[[48,52,55,60,64,67],[45,48,52,57,60,64],[41,48,53,57,60,64],[43,47,50,55,59,62]],j2=[1,3,2,4,3,2,5,4],y0=[72,74,76,79,81,84,86];class Q2{constructor(){this.ctx=null,this.started=!1,this.enabled=!0,this.musicEnabled=!0,this.master=null,this.sfxBus=null,this.musicBus=null,this.ambientBus=null,this.noiseBuffer=null,this.brownBuffer=null,this.pluckCache=new Map,this.musicTimer=null,this.nextNoteTime=0,this.beat=0,this.windGain=null,this.pondGain=null,this.pondSearch=0,this.ambientState={hour:9,pondDist:30},this.birdTimer=3,this.cricketTimer=1,this.frogTimer=4,this.stepSide=1}async start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch(o){console.warn("ReFarm: Web Audio unavailable",o);return}const e=this.ctx;this.started=!0;const n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=24,n.ratio.value=3,n.attack.value=.004,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=this.enabled?.86:1e-4,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicEnabled?.4:1e-4;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3400,s.Q.value=.4,this.musicBus.connect(s),s.connect(this.master),this.ambientBus=e.createGain(),this.ambientBus.gain.value=.7,this.ambientBus.connect(this.master),this.noiseBuffer=this.makeNoise(2.2,"white"),this.brownBuffer=this.makeNoise(3.5,"brown"),this.buildAmbience(),this.nextNoteTime=e.currentTime+.35,this.musicTimer=setInterval(()=>this.scheduleMusic(),90),e.state==="suspended"&&await e.resume().catch(()=>{})}resume(){this.ctx&&this.ctx.state==="suspended"&&this.enabled&&this.ctx.resume().catch(()=>{})}setEnabled(t){if(this.enabled=!!t,!this.master)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.enabled?.86:1e-4,e,.04),this.enabled&&this.resume()}setMusicEnabled(t){if(this.musicEnabled=!!t,!this.musicBus)return;const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(this.musicEnabled?.4:1e-4,e,.12),this.musicEnabled&&this.nextNoteTime<e&&(this.nextNoteTime=e+.2)}makeNoise(t,e="white"){const n=this.ctx,s=Math.floor(n.sampleRate*t),o=n.createBuffer(1,s,n.sampleRate),r=o.getChannelData(0);if(e==="brown"){let a=0;for(let c=0;c<s;c++){const l=Math.random()*2-1;a=(a+.02*l)/1.02,r[c]=a*3.2}}else for(let a=0;a<s;a++)r[a]=Math.random()*2-1;return o}panner(t=0){const e=this.ctx;if(e.createStereoPanner){const n=e.createStereoPanner();return n.pan.value=Is(t,-1,1),n}return e.createGain()}tone({type:t="sine",f0:e=440,f1:n=null,dur:s=.2,gain:o=.1,attack:r=.005,pan:a=0,when:c=0,bus:l=null,curve:u="exp"}){if(!this.started)return;const h=this.ctx,d=h.currentTime+c,f=h.createOscillator();f.type=t,f.frequency.setValueAtTime(Math.max(20,e),d),n!==null&&(u==="exp"?f.frequency.exponentialRampToValueAtTime(Math.max(20,n),d+s):f.frequency.linearRampToValueAtTime(Math.max(20,n),d+s));const g=h.createGain();g.gain.setValueAtTime(1e-4,d),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),d+Math.max(.002,r)),g.gain.exponentialRampToValueAtTime(1e-4,d+s);const x=this.panner(a);f.connect(g),g.connect(x),x.connect(l||this.sfxBus),f.start(d),f.stop(d+s+.03),f.onended=()=>{try{f.disconnect(),g.disconnect(),x.disconnect()}catch{}}}noise({dur:t=.15,gain:e=.1,attack:n=.005,type:s="bandpass",freq:o=900,q:r=.9,freqEnd:a=null,pan:c=0,when:l=0,offset:u=null,rate:h=1,bus:d=null,buffer:f=null}){if(!this.started)return;const g=this.ctx,x=g.currentTime+l,m=g.createBufferSource(),p=f||this.noiseBuffer;m.buffer=p,m.playbackRate.value=h;const y=u!==null?u:Math.random()*Math.max(.01,p.duration-t*h-.05),w=g.createBiquadFilter();w.type=s,w.frequency.setValueAtTime(o,x),a!==null&&w.frequency.exponentialRampToValueAtTime(Math.max(30,a),x+t),w.Q.value=r;const v=g.createGain();v.gain.setValueAtTime(1e-4,x),v.gain.exponentialRampToValueAtTime(Math.max(3e-4,e),x+Math.max(.002,n)),v.gain.exponentialRampToValueAtTime(1e-4,x+t);const A=this.panner(c);m.connect(w),w.connect(v),v.connect(A),A.connect(d||this.sfxBus),m.start(x,y,t*h+.08),m.stop(x+t+.05),m.onended=()=>{try{m.disconnect(),w.disconnect(),v.disconnect(),A.disconnect()}catch{}}}footstep(t="grass",e=!1){if(!this.started||!this.enabled)return;const n=e?1:0,s=wt(.88,1.12)*(e?1.22:.92);this.stepSide*=-1;const o=this.stepSide*.18,r=.004,a=o,c={grass:.11,dirt:.17,soil:.16,gravel:.1,wood:.15,stone:.1,sand:.1}[t]??.12;switch(this.tone({type:"sine",f0:wt(74,92)+n*6,f1:wt(38,48),dur:.12,gain:c*s,attack:.006,pan:a*.4,when:r}),t){case"grass":{this.noise({dur:.2,gain:.1*s,attack:.012,type:"bandpass",freq:wt(950,1350),freqEnd:wt(600,850),q:.55,pan:a,when:r}),this.noise({dur:.12,gain:.038*s,attack:.008,type:"highpass",freq:wt(2800,3800),q:.4,pan:a*.8,when:r+.012}),e&&this.noise({dur:.1,gain:.05*s,attack:.01,type:"bandpass",freq:wt(1700,2300),q:.7,pan:-a*.5,when:r+.045});break}case"dirt":case"soil":{const l=t==="soil"?520:760;this.noise({dur:t==="soil"?.2:.17,gain:.135*s,attack:.006,type:"lowpass",freq:wt(l,l+230),freqEnd:l*.55,q:1.1,pan:a,when:r}),this.noise({dur:.09,gain:.062*s,attack:.004,type:"bandpass",freq:wt(1900,2600),freqEnd:wt(1100,1500),q:.9,pan:a*.7,when:r+.008});for(let u=0;u<(e?3:2);u++)this.noise({dur:wt(.022,.04),gain:wt(.028,.052)*s,attack:.002,type:"bandpass",freq:wt(2400,4600),q:1.6,pan:wt(-.35,.35),when:r+wt(.025,.085)});t==="soil"&&this.noise({dur:.16,gain:.035*s,attack:.03,type:"bandpass",freq:320,q:.8,pan:a,when:r+.03});break}case"gravel":{this.noise({dur:.09,gain:.08*s,attack:.005,type:"bandpass",freq:wt(1e3,1400),freqEnd:550,q:.7,pan:a,when:r});const l=e?4:3;for(let u=0;u<l;u++)this.noise({dur:wt(.018,.035),gain:wt(.04,.075)*s,attack:.0015,type:"bandpass",freq:wt(2200,4400),q:2.4,pan:wt(-.4,.4),when:r+wt(0,.075)});break}case"wood":{this.tone({type:"triangle",f0:wt(150,185),f1:wt(112,130),dur:.1,gain:.12*s,attack:.004,pan:a*.5,when:r}),this.tone({type:"sine",f0:wt(320,390),f1:300,dur:.07,gain:.035*s,attack:.003,pan:a*.5,when:r}),this.noise({dur:.055,gain:.085*s,attack:.002,type:"bandpass",freq:wt(620,900),q:1.4,pan:a,when:r}),this.noise({dur:.14,gain:.022*s,attack:.02,type:"bandpass",freq:wt(1300,1900),q:1.2,pan:-a*.4,when:r+.02});break}case"stone":{this.noise({dur:.045,gain:.09*s,attack:.002,type:"bandpass",freq:wt(1500,2300),q:1.8,pan:a,when:r}),this.noise({dur:.11,gain:.05*s,attack:.004,type:"lowpass",freq:700,q:.8,pan:a*.5,when:r});break}default:this.noise({dur:.16,gain:.1*s,attack:.01,type:"bandpass",freq:wt(700,1e3),q:.6,pan:a,when:r})}}hoe(){if(!(!this.started||!this.enabled)){this.tone({type:"sine",f0:96,f1:42,dur:.17,gain:.3,attack:.004}),this.noise({dur:.15,gain:.21,attack:.004,type:"lowpass",freq:1100,freqEnd:380,q:.9,when:.008}),this.noise({dur:.075,gain:.09,attack:.004,type:"bandpass",freq:2500,freqEnd:1200,q:.8,when:.02});for(let t=0;t<3;t++)this.noise({dur:wt(.025,.045),gain:wt(.035,.065),attack:.002,type:"bandpass",freq:wt(1800,3800),q:1.8,pan:wt(-.3,.3),when:wt(.07,.17)});this.tone({type:"triangle",f0:520,f1:300,dur:.06,gain:.03,when:.005,pan:-.15})}}plant(){!this.started||!this.enabled||(this.noise({dur:.12,gain:.075,attack:.01,type:"bandpass",freq:700,freqEnd:1500,q:.8}),this.tone({type:"sine",f0:330,f1:560,dur:.1,gain:.075,attack:.006,when:.045}),this.tone({type:"sine",f0:720,f1:900,dur:.07,gain:.028,attack:.005,when:.08}))}water(){if(!(!this.started||!this.enabled)){this.noise({dur:.62,gain:.145,attack:.07,type:"bandpass",freq:1450,freqEnd:900,q:.75}),this.noise({dur:.58,gain:.06,attack:.08,type:"highpass",freq:3600,q:.5,when:.02});for(let t=0;t<7;t++){const e=wt(.06,.58);this.tone({type:"sine",f0:wt(600,1e3),f1:wt(1200,1900),dur:wt(.035,.07),gain:wt(.022,.05),attack:.005,when:e,pan:wt(-.35,.35)})}}}refill(){if(!(!this.started||!this.enabled)){this.noise({dur:.55,gain:.12,attack:.08,type:"bandpass",freq:520,freqEnd:820,q:1.2});for(let t=0;t<6;t++)this.tone({type:"sine",f0:wt(280,420),f1:wt(620,900),dur:wt(.06,.12),gain:wt(.035,.065),attack:.01,when:wt(.05,.5),pan:wt(-.25,.25)})}}fishingCast(){!this.started||!this.enabled||(this.noise({dur:.34,gain:.09,attack:.03,type:"bandpass",freq:480,freqEnd:2200,q:1.1}),this.tone({type:"sine",f0:520,f1:900,dur:.12,gain:.025,attack:.01,pan:.2}))}splash(t=1){if(!this.started||!this.enabled)return;const e=Is(t,.4,2.2);this.noise({dur:.34*e,gain:.14*e,attack:.006,type:"bandpass",freq:1500,freqEnd:420,q:.7}),this.noise({dur:.22*e,gain:.06*e,attack:.015,type:"highpass",freq:2800,q:.5,when:.025}),this.tone({type:"sine",f0:330,f1:110,dur:.2*e,gain:.12*e,attack:.004});for(let n=0;n<4;n++)this.tone({type:"sine",f0:wt(500,900),f1:wt(1100,1600),dur:wt(.03,.065),gain:wt(.02,.045),attack:.004,when:wt(.03,.3*e),pan:wt(-.35,.35)})}swim(t=1,e=!1){if(!this.started||!this.enabled)return;const n=Is(t,.35,1.6),s=e?.55:1;this.noise({dur:.54*n,gain:.105*n*s,attack:.045,type:"bandpass",freq:wt(440,640),freqEnd:wt(180,280),q:.85,pan:wt(-.22,.22)}),this.noise({dur:.26*n,gain:.085*n*s,attack:.012,type:"bandpass",freq:wt(1e3,1500),freqEnd:wt(420,620),q:.7,when:.025,pan:wt(-.28,.28)}),this.noise({dur:.19*n,gain:.04*n*s,attack:.02,type:"highpass",freq:wt(2400,3400),q:.55,when:.055,pan:wt(-.2,.2)});const o=e?2:5;for(let r=0;r<o;r++)this.tone({type:"sine",f0:wt(420,760),f1:wt(860,1500),dur:wt(.035,.07),gain:wt(.028,.05)*n*s,attack:.004,when:wt(.04,.43),pan:wt(-.45,.45)});for(let r=0;r<(e?1:3);r++)this.tone({type:"sine",f0:wt(190,300),f1:wt(380,620),dur:wt(.07,.11),gain:wt(.022,.038)*n*s,attack:.01,when:wt(.07,.34),pan:wt(-.3,.3)})}dive(t=1){if(!this.started||!this.enabled)return;const e=Is(t,.5,1.5);this.noise({dur:.55*e,gain:.13*e,attack:.03,type:"lowpass",freq:wt(900,1200),freqEnd:160,q:.8}),this.noise({dur:.34*e,gain:.075*e,attack:.012,type:"bandpass",freq:wt(1500,2100),freqEnd:500,q:.75});for(let n=0;n<7;n++)this.tone({type:"sine",f0:wt(160,280),f1:wt(420,720),dur:wt(.07,.13),gain:wt(.03,.055)*e,attack:.01,when:wt(.08,.52),pan:wt(-.35,.35)})}bubbles(t=.7){if(!this.started||!this.enabled)return;const e=Is(t,.2,1.2),n=2+Math.floor(Math.random()*3);for(let s=0;s<n;s++)this.tone({type:"sine",f0:wt(180,340),f1:wt(460,860),dur:wt(.06,.12),gain:wt(.022,.042)*e,attack:.008,when:wt(0,.3),pan:wt(-.4,.4)});this.noise({dur:.45,gain:.028*e,attack:.08,type:"lowpass",freq:wt(360,520),freqEnd:220,q:.8})}fishBite(){!this.started||!this.enabled||(this.splash(.55),this.tone({type:"triangle",f0:880,f1:1320,dur:.1,gain:.085,attack:.004,when:.02,pan:.15}),this.tone({type:"triangle",f0:1175,f1:1568,dur:.12,gain:.07,attack:.004,when:.13,pan:.15}))}fishCatch(t="Common"){if(!this.started||!this.enabled)return;this.splash(1.25);const e=t==="Rare"||t==="Legendary";(t==="Legendary"?[60,64,67,72,76,79,84]:e?[64,67,72,76,79]:[67,72,76]).forEach((s,o)=>{const r=_i(s),a=.12+o*.085;this.tone({type:"triangle",f0:r,dur:.55,gain:e?.095:.08,attack:.006,when:a,pan:o%2?.18:-.18}),this.tone({type:"sine",f0:r*2,dur:.36,gain:e?.035:.024,attack:.005,when:a,pan:o%2?.18:-.18})})}fishMiss(){!this.started||!this.enabled||(this.tone({type:"sine",f0:330,f1:196,dur:.22,gain:.065,attack:.01}),this.noise({dur:.2,gain:.04,attack:.02,type:"bandpass",freq:700,freqEnd:380,q:.8}))}door(){!this.started||!this.enabled||(this.noise({dur:.28,gain:.09,attack:.03,type:"bandpass",freq:340,freqEnd:210,q:2.2}),this.tone({type:"triangle",f0:150,f1:96,dur:.24,gain:.075,attack:.02}),this.tone({type:"sine",f0:640,f1:430,dur:.08,gain:.03,attack:.01,when:.24}))}radio(t=!0){!this.started||!this.enabled||(this.tone({type:"triangle",f0:520,f1:360,dur:.05,gain:.055,attack:.003}),t&&(this.noise({dur:.18,gain:.035,attack:.02,type:"bandpass",freq:2100,q:.9,when:.04}),[67,72,76,79].forEach((e,n)=>{this.tone({type:"sine",f0:_i(e),dur:.46,gain:.05,attack:.02,when:.12+n*.11,pan:-.15+n*.1})})))}hearth(){if(!(!this.started||!this.enabled)){for(let t=0;t<5;t++)this.noise({dur:wt(.03,.07),gain:wt(.035,.07),attack:.003,type:"bandpass",freq:wt(900,2800),q:1.6,when:wt(0,.35),pan:wt(-.3,.3)});this.tone({type:"sine",f0:180,f1:110,dur:.34,gain:.04,attack:.08,when:.04})}}tea(){!this.started||!this.enabled||(this.noise({dur:.42,gain:.075,attack:.06,type:"bandpass",freq:620,freqEnd:980,q:1.4}),this.tone({type:"sine",f0:660,f1:560,dur:.32,gain:.045,attack:.03,when:.18}),this.tone({type:"sine",f0:990,dur:.36,gain:.03,attack:.02,when:.28}))}harvest(t="wheat"){if(!this.started||!this.enabled)return;this.noise({dur:.18,gain:.115,attack:.015,type:"bandpass",freq:1500,freqEnd:900,q:.7}),this.noise({dur:.11,gain:.05,attack:.01,type:"highpass",freq:3200,q:.5,when:.03}),(t==="pumpkin"?[67,71,74,79]:t==="carrot"?[72,76,79]:[69,72,76]).forEach((n,s)=>{const o=_i(n),r=.08+s*.075;this.tone({type:"sine",f0:o,dur:.42,gain:.11,attack:.006,when:r,pan:(s-1)*.22}),this.tone({type:"triangle",f0:o*2,dur:.22,gain:.035,attack:.004,when:r,pan:(s-1)*.22})})}coins(t=1){if(!this.started||!this.enabled)return;const e=Math.min(8,Math.max(1,t));for(let n=0;n<e;n++){const s=n*.055+wt(0,.012),o=n%2===0?1318.5:1568;this.tone({type:"triangle",f0:o,f1:o*1.003,dur:.2,gain:.075,attack:.003,when:s,pan:wt(-.35,.35)}),this.tone({type:"sine",f0:o*1.5,dur:.12,gain:.03,attack:.002,when:s,pan:wt(-.3,.3)})}}purchase(){!this.started||!this.enabled||(this.noise({dur:.13,gain:.055,attack:.02,type:"bandpass",freq:1300,q:.8}),this.tone({type:"sine",f0:784,dur:.22,gain:.085,attack:.005,when:.02}),this.tone({type:"sine",f0:1046.5,dur:.3,gain:.075,attack:.005,when:.1}))}uiClick(){!this.started||!this.enabled||this.tone({type:"sine",f0:660,f1:780,dur:.055,gain:.055,attack:.003})}uiOpen(){!this.started||!this.enabled||(this.tone({type:"sine",f0:420,f1:640,dur:.14,gain:.055,attack:.01}),this.tone({type:"sine",f0:640,f1:840,dur:.16,gain:.04,attack:.01,when:.07}))}nope(){!this.started||!this.enabled||this.tone({type:"triangle",f0:220,f1:170,dur:.14,gain:.07,attack:.008})}step(){!this.started||!this.enabled||(this.noise({dur:.07,gain:.06,attack:.004,type:"bandpass",freq:500,freqEnd:340,q:.8}),this.tone({type:"sine",f0:120,f1:70,dur:.08,gain:.055,attack:.004}))}questDone(){!this.started||!this.enabled||[72,76,79].forEach((t,e)=>{this.tone({type:"sine",f0:_i(t),dur:.5,gain:.09,attack:.006,when:e*.1}),this.tone({type:"triangle",f0:_i(t+12),dur:.3,gain:.025,attack:.004,when:e*.1})})}levelUp(){!this.started||!this.enabled||[60,64,67,72,76].forEach((t,e)=>{const n=_i(t),s=e*.11;this.tone({type:"triangle",f0:n,dur:.7,gain:.1,attack:.008,when:s,pan:(e-2)*.16}),this.tone({type:"sine",f0:n*2,dur:.5,gain:.04,attack:.006,when:s,pan:(e-2)*.16})})}buildAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.brownBuffer,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.5,this.windGain=t.createGain(),this.windGain.gain.value=.11,e.connect(n),n.connect(this.windGain),this.windGain.connect(this.ambientBus);const s=t.createOscillator();s.frequency.value=.09;const o=t.createGain();o.gain.value=.045,s.connect(o),o.connect(this.windGain.gain),s.start(),e.start();const r=t.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1600,a.Q.value=.55;const c=t.createGain();c.gain.value=.014,r.connect(a),a.connect(c),c.connect(this.ambientBus);const l=t.createOscillator();l.frequency.value=.13;const u=t.createGain();u.gain.value=.009,l.connect(u),u.connect(c.gain),l.start(),r.start();const h=t.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;const d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=620,d.Q.value=.7,this.pondGain=t.createGain(),this.pondGain.gain.value=0,h.connect(d),d.connect(this.pondGain),this.pondGain.connect(this.ambientBus);const f=t.createOscillator();f.frequency.value=.24;const g=t.createGain();g.gain.value=.03,f.connect(g),g.connect(this.pondGain.gain),f.start(),h.start()}chirpBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.05,n=2+Math.floor(Math.random()*4),s=wt(2100,3400),o=wt(-.75,.75),r=this.panner(o);r.connect(this.ambientBus);for(let a=0;a<n;a++){const c=e+a*wt(.085,.14),l=t.createOscillator();l.type="sine";const u=s*wt(.9,1.25);l.frequency.setValueAtTime(u,c),l.frequency.exponentialRampToValueAtTime(u*wt(1.18,1.55),c+.035),l.frequency.exponentialRampToValueAtTime(u*wt(.9,1.05),c+.08);const h=t.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(wt(.016,.036),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+wt(.07,.11)),l.connect(h),h.connect(r),l.start(c),l.stop(c+.14)}setTimeout(()=>{try{r.disconnect()}catch{}},1400)}cricketBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.03,n=wt(-.15,.15)+(Math.random()<.4?wt(-.5,.5):0),s=this.panner(n);s.connect(this.ambientBus);const o=wt(4050,4550),r=4+Math.floor(Math.random()*4);for(let a=0;a<r;a++){const c=e+a*.052,l=t.createOscillator();l.type="triangle",l.frequency.value=o;const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(.018,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+.036),l.connect(u),u.connect(s),l.start(c),l.stop(c+.06)}setTimeout(()=>{try{s.disconnect()}catch{}},900)}frogCall(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=wt(.15,.65),n=this.panner(e);n.connect(this.ambientBus);const s=t.currentTime+.04;for(let o=0;o<2;o++){const r=t.createOscillator();r.type="sawtooth";const a=s+o*.24;r.frequency.setValueAtTime(wt(105,130),a),r.frequency.linearRampToValueAtTime(wt(150,178),a+.1);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=3;const l=t.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.035,a+.03),l.gain.exponentialRampToValueAtTime(1e-4,a+.16),r.connect(c),c.connect(l),l.connect(n),r.start(a),r.stop(a+.2)}setTimeout(()=>{try{n.disconnect()}catch{}},1e3)}update(t,e={}){if(!this.started)return;e.hour!==void 0&&(this.ambientState.hour=e.hour),e.pondDist!==void 0&&(this.ambientState.pondDist=e.pondDist);const{hour:n,pondDist:s}=this.ambientState,o=n>=20.5||n<5.2,r=n>=18.5&&n<20.5;if(this.pondGain){const a=Is(1-(s-5)/15,0,1);this.pondGain.gain.setTargetAtTime(a*.17,this.ctx.currentTime,.4)}this.windGain&&this.windGain.gain.setTargetAtTime(o?.075:.105,this.ctx.currentTime,.8),!o&&!r?(this.birdTimer-=t,this.birdTimer<=0&&(this.birdTimer=wt(2.4,6.5),this.chirpBurst(),Math.random()<.28&&setTimeout(()=>this.chirpBurst(),wt(350,800)))):this.birdTimer=Math.max(this.birdTimer,1.5),(o||r)&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=wt(.55,1.5),this.cricketBurst(),Math.random()<.3&&setTimeout(()=>this.cricketBurst(),wt(160,380))),this.frogTimer-=t,this.frogTimer<=0&&(this.frogTimer=wt(4,10),s<19&&this.frogCall()))}makePluck(t){const e=t;if(this.pluckCache.has(e))return this.pluckCache.get(e);const n=this.ctx,s=n.sampleRate,o=_i(t),a=Math.floor(s*2.4),c=Math.max(2,Math.round(s/o)),l=n.createBuffer(1,a,s),u=l.getChannelData(0);let h=0;for(let x=0;x<c;x++){const m=Math.random()*2-1;h=h*.55+m*.45,u[x]=h*.9}const d=.9945-Is((t-48)/48,0,1)*.003,f=Math.pow(d,1/c);for(let x=c+1;x<a;x++)u[x]=f*.5*(u[x-c]+u[x-c-1]);const g=Math.floor(s*.08);for(let x=0;x<g;x++)u[a-1-x]*=x/g;return this.pluckCache.set(e,l),l}playPluck(t,e,n=.2,s=0){const o=this.ctx,r=e,a=o.createBufferSource();a.buffer=this.makePluck(t);const c=o.createGain();c.gain.setValueAtTime(n,r);const l=this.panner(s);a.connect(c),c.connect(l),l.connect(this.musicBus),a.start(r),a.stop(r+2.45),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect()}catch{}}}playPad(t,e){const n=this.ctx,s=n.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.055,e+1.3),s.gain.linearRampToValueAtTime(.04,e+2.6),s.gain.linearRampToValueAtTime(1e-4,e+4.4);const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=780,o.Q.value=.4,s.connect(o),o.connect(this.musicBus),[t[1],t[2],t[3]].forEach((a,c)=>{for(const l of[-5,6]){const u=n.createOscillator();u.type="triangle",u.frequency.value=_i(a),u.detune.value=l+c*1.5;const h=n.createGain();h.gain.value=.28,u.connect(h),h.connect(s),u.start(e),u.stop(e+4.6)}});const r=setTimeout(()=>{try{s.disconnect(),o.disconnect()}catch{}},(e-n.currentTime+5)*1e3);r.unref&&r.unref()}goodie(t="egg"){if(!this.started||!this.enabled)return;const e=t==="wool"?60:t==="feather"?76:72;this.noise({dur:.13,gain:.06,attack:.01,type:"bandpass",freq:1250,freqEnd:760,q:.9}),[e,e+4,e+7].forEach((n,s)=>{const o=_i(n);this.tone({type:"sine",f0:o,dur:.36,gain:.085,attack:.006,when:.03+s*.075,pan:(s-1)*.2}),this.tone({type:"triangle",f0:o*2,dur:.16,gain:.024,attack:.006,when:.04+s*.075,pan:(s-1)*.2})})}pet(t="chicken"){!this.started||!this.enabled||(t==="duck"?(this.tone({type:"triangle",f0:520,f1:370,dur:.11,gain:.075,attack:.012}),this.tone({type:"triangle",f0:480,f1:335,dur:.1,gain:.058,attack:.012,when:.13}),this.tone({type:"sine",f0:760,f1:880,dur:.16,gain:.022,attack:.02,when:.27})):t==="sheep"?(this.noise({dur:.3,gain:.045,attack:.04,type:"bandpass",freq:760,freqEnd:520,q:2.2}),this.tone({type:"triangle",f0:270,f1:235,dur:.36,gain:.068,attack:.05,pan:0}),this.tone({type:"sine",f0:540,f1:470,dur:.32,gain:.038,attack:.05,when:.01}),this.tone({type:"sine",f0:790,f1:880,dur:.18,gain:.024,attack:.02,when:.3})):(this.tone({type:"triangle",f0:690,f1:520,dur:.07,gain:.07,attack:.004}),this.tone({type:"triangle",f0:630,f1:500,dur:.08,gain:.056,attack:.004,when:.12}),this.tone({type:"sine",f0:880,f1:1040,dur:.18,gain:.024,attack:.02,when:.24})))}playBass(t,e){const n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.value=_i(t);const o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.17,e+.04),o.gain.exponentialRampToValueAtTime(1e-4,e+1.5),s.connect(o),o.connect(this.musicBus),s.start(e),s.stop(e+1.6),s.onended=()=>{try{s.disconnect(),o.disconnect()}catch{}}}scheduleMusic(){if(!this.ctx||!this.musicEnabled||!this.enabled)return;const t=this.ctx;if(t.state!=="running")return;const e=60/70/2,n=t.currentTime+.3;this.nextNoteTime<t.currentTime-.2&&(this.nextNoteTime=t.currentTime+.08);let s=0;for(;this.nextNoteTime<n&&s++<8;){const o=this.beat,r=Math.floor(o/8)%_0.length,a=o%8,c=_0[r],l=this.nextNoteTime;if(a===0&&(this.playPad(c,l),this.playBass(c[0]-12,l),r%2===0&&Math.random()<.85&&(r===0?[76,79,76,72]:r===2?[76,74,72,69]:[72,76,79,81]).forEach((h,d)=>this.playPluck(h,l+(d+1.5)*e,.075,.18+d*.04))),a===4&&this.playBass(c[0],l+.012),a!==7){const u=c[j2[a]%c.length]+12,h=(Math.random()-.5)*.014;if(this.playPluck(u,l+h,a===0||a===4?.16:.12,-.28+a%2*.56),(a===3||a===6)&&Math.random()<.35){const d=y0[Math.floor(Math.random()*y0.length)];this.playPluck(d,l+e*.5,.06,wt(-.4,.4))}}this.nextNoteTime+=e,this.beat++}}}const Id=new O(0,1,0),tn=(i,t={})=>new _n({color:i,roughness:.58,metalness:.04,flatShading:!0,...t});function Us(i,t,e,n,s,o=7){const r=new O(...i),a=new O(...t),c=r.distanceTo(a),l=new dt(new pe(n,e,c,o,1),s);return l.position.copy(r).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(Id,a.clone().sub(r).normalize()),l}function M0(i){const t=new fe,e=tn(11960396,{roughness:.55}),n=tn(8279603,{roughness:.7}),s=tn(14266492,{roughness:.92}),o=tn(12107965,{metalness:.55,roughness:.4}),r=tn(12144444,{roughness:.5}),a=Us([0,0,.26],[0,0,.04],.035,.033,s,9);t.add(a),t.add(Us([0,0,.28],[0,0,.24],.04,.04,n,9));const c=new dt(new Kt(.036,8,6),n);c.position.set(0,0,.285),t.add(c),t.add(Us([0,0,.05],[0,.014,-.56],.026,.017,e,8)),t.add(Us([0,.014,-.56],[0,.06,-1.08],.017,.011,e,7)),t.add(Us([0,.06,-1.08],[0,.15,-1.5],.011,.0055,n,6)),t.add(Us([0,.14,-1.455],[0,.15,-1.5],.008,.006,r,6));const l=new dt(new pe(.062,.062,.036,12),o);l.rotation.x=Math.PI/2,l.position.set(0,-.075,-.06),t.add(l);const u=new dt(new pe(.045,.045,.042,12),n);u.rotation.x=Math.PI/2,u.position.copy(l.position),t.add(u);const h=Us([.04,-.075,-.06],[.11,-.12,.02],.012,.012,o,6);t.add(h);const d=new dt(new Kt(.026,7,5),s);d.position.set(.115,-.125,.03),t.add(d);for(const[v,A,P,L]of[[0,.015,-.56,.035],[0,.06,-1.08,.026],[0,.148,-1.47,.018]]){const N=new dt(new an(L,.007,5,10),o);N.position.set(v,A,P),N.rotation.y=Math.PI/2,t.add(N)}const f=tn(15777170,{roughness:.85}),g=tn(15984332,{roughness:.9}),x=tn(4419710,{roughness:.9}),m=new dt(new Kt(.078,9,7),f);m.scale.set(.92,.88,1.18),m.position.set(.005,-.025,.12),t.add(m);const p=new dt(new Kt(.036,7,5),f);p.scale.set(.9,.8,1.5),p.position.set(-.055,.022,.08),t.add(p);const y=new dt(new pe(.082,.096,.36,9),g);y.rotation.x=Math.PI/2-.08,y.position.set(.02,-.07,.38),t.add(y);const w=new dt(new pe(.088,.09,.07,9),x);if(w.rotation.x=Math.PI/2-.08,w.position.set(.014,-.045,.235),t.add(w),i){const v=new Ye;v.position.set(0,.155,-1.51),t.add(v),i.ref=v}return t.traverse(v=>{v.isMesh&&(v.castShadow=!1,v.receiveShadow=!1)}),t}function dn(i,t,e,n,s,o,r=1,a=1,c=1,l=12,u=9){const h=new dt(new Kt(e,l,u),t);return h.position.set(n,s,o),h.scale.set(r,a,c),i.add(h),h}function t_(i){const t=new fe,e=tn(i.color,{roughness:.42,flatShading:!1}),n=tn(new Ut(i.color).lerp(new Ut("#fff5dc"),.52),{roughness:.5,flatShading:!1}),s=tn(new Ut(i.color).multiplyScalar(.58),{roughness:.6,flatShading:!1}),o=tn(new Ut(i.color).lerp(new Ut("#fff0cf"),.3),{roughness:.55,side:Oe,flatShading:!1}),r=tn(16513004,{roughness:.3}),a=tn(2039066,{roughness:.3}),c=tn(15906468,{roughness:.6,flatShading:!1});tn(16511455,{roughness:.5,flatShading:!1});const l=tn(14181951,{roughness:.5,flatShading:!1});let u=.86,h=.34,d=.16;i.id==="bluegill"?(u=.62,h=.4,d=.12):i.id==="carp"?(u=1,h=.34,d=.18):i.id==="perch"?(u=.78,h=.3,d=.14):i.id==="koi"?(u=.98,h=.3,d=.16):i.id==="whiskers"&&(u=1.28,h=.36,d=.24),dn(t,e,.5,0,0,0,u,h,d,16,12).geometry.scale(1,1,1),dn(t,n,.5,-.02,-h*.16,.015,u*.88,h*.6,d*.88,14,9),dn(t,e,.5,u*.25,.02,0,u*.38,h*.86,d*.86,12,8);const g=new dt(new pn(h*.62,u*.42,4,1,!0),o);g.rotation.z=Math.PI/2,g.rotation.x=Math.PI/4,g.scale.set(.42,1,1),g.position.set(-u*.62,0,0),t.add(g);const x=g.clone();x.rotation.x=-Math.PI/4,x.position.y=.015,t.add(x);const m=new dt(new pn(h*.42,h*.8,3),o);if(m.rotation.z=.2,m.scale.set(1.3,1,.14),m.position.set(i.id==="whiskers"?u*.08:-u*.04,h*.68,0),t.add(m),i.id==="whiskers"){const p=m.clone();p.scale.set(.8,.72,.13),p.position.set(-u*.26,h*.58,0),t.add(p)}for(const p of[-1,1]){const y=new dt(new pn(h*.26,h*.62,3),o);y.scale.set(.38,1,1),y.position.set(u*.13,-h*.18,p*d*.42),y.rotation.set(p*.65,0,p*.35),t.add(y)}for(const p of[-1,1])dn(t,r,1,u*.22,h*.13,p*d*.41,.055,.06,.035,8,6),dn(t,a,1,u*.225,h*.13,p*d*.445,.032,.036,.025,8,6);if(i.id==="bluegill"){dn(t,s,1,u*.15,.07,d*.36,.09,.1,.03,8,6);for(let p=0;p<3;p++){const y=dn(t,s,1,u*(.17-p*.08),-.03,d*.42,.022,.22,.02,8,6);y.rotation.z=-.25}}else if(i.id==="perch"){for(let p=0;p<5;p++){const y=u*(.24-p*.13),w=dn(t,s,1,y,.02,0,.035,h*.92,d*.94,9,7);w.rotation.z=-.32}dn(t,l,1,u*.14,-h*.12,d*.34,.13,.12,.03,8,6)}else if(i.id==="carp"){for(let p=0;p<6;p++){const y=u*(.1-p*.11);for(let w=-1;w<=1;w++)dn(t,n,1,y,w*h*.15,w===0?d*.46:d*.3,.08,.08,.02,7,5)}for(const p of[-1,1]){const y=new dt(new pe(.008,.014,.17,5),s);y.position.set(u*.44,-h*.18,p*.06),y.rotation.z=-.85,y.rotation.x=p*.35,t.add(y)}}else if(i.id==="koi")dn(t,l,1,u*.12,h*.16,d*.18,.26,.2,.2,9,7),dn(t,l,1,-u*.16,.02,d*.3,.2,.18,.16,9,7),dn(t,c,1,-u*.34,h*.1,-d*.22,.14,.15,.14,8,6),dn(t,l,1,u*.24,-.03,-d*.22,.11,.12,.1,8,6),g.scale.x=.58,g.position.x=-u*.68,x.scale.x=.58,x.position.x=-u*.68;else if(i.id==="whiskers"){dn(t,e,.5,u*.28,-.01,0,u*.4,h*.9,d*1.18,12,9);const p=dn(t,s,1,u*.47,-h*.2,0,.055,.028,.12,8,5);p.rotation.z=.1;for(const y of[-1,1])for(let w=0;w<2;w++){const v=new dt(new pe(.006,.014,.42-w*.1,5),s);v.position.set(u*.48,-h*.2-w*.04,y*.12),v.rotation.z=-1.15+w*.15,v.rotation.x=y*(.5+w*.25),t.add(v)}for(let y=0;y<7;y++)dn(t,n,1,u*(.16-y*.13),h*(y%2?.14:-.12),d*(y%2?.4:-.4),.06,.05,.025,6,5);dn(t,s,1,-u*.2,.08,d*.36,.2,.15,.02,7,5)}return t.traverse(p=>{p.isMesh&&(p.castShadow=!1,p.receiveShadow=!1)}),t.userData.baseScale=i.id==="whiskers"?1.12:i.id==="bluegill"?.9:1,t}function e_(i,t,e){i.add(t);const n={},s=M0(n);s.position.set(.36,-.36,-.36),s.rotation.set(.26,-.16,.08),s.visible=!1,t.add(s);const o={},r=M0(o);r.scale.setScalar(.72),r.position.set(-.02,-.34,.24),r.rotation.set(-1,.18,-.16),r.visible=!1,e.add(r);const a=new fe,c=new dt(new Kt(.05,10,7),tn(14046015,{roughness:.45}));c.scale.set(1,.75,1);const l=new dt(new pe(.046,.032,.055,10),tn(16314847,{roughness:.5}));l.position.y=-.038;const u=new dt(new pe(.008,.011,.12,6),tn(3485739,{roughness:.6}));u.position.y=.085;const h=new dt(new Kt(.016,6,5),tn(15978342,{roughness:.4}));h.position.y=.15,a.add(c,l,u,h),a.visible=!1,a.traverse(ct=>{ct.isMesh&&(ct.castShadow=!1)}),i.add(a);const d=18,f=new We;f.setAttribute("position",new qe(new Float32Array(d*3),3));const g=new hd({color:16511965,transparent:!0,opacity:.82,depthWrite:!1}),x=new Np(f,g);x.frustumCulled=!1,x.visible=!1,x.renderOrder=5,i.add(x);const m=[],p=new fe;i.add(p);for(let ct=0;ct<8;ct++){const Mt=new dt(new nc(.78,1,26),new fn({color:15989759,transparent:!0,opacity:0,depthWrite:!1,side:Oe}));Mt.rotation.x=-Math.PI/2,Mt.visible=!1,Mt.renderOrder=3,p.add(Mt),m.push({mesh:Mt,age:0,life:1,radius:1,active:!1})}function y(ct,Mt,Wt=.8,Bt=1.25,Ot=15989759){let j=m.find(ht=>!ht.active);j||(j=m.reduce((ht,yt)=>ht.age/ht.life>yt.age/yt.life?ht:yt)),j.active=!0,j.age=0,j.life=Bt,j.radius=Wt,j.mesh.position.set(ct,.105,Mt),j.mesh.material.color.set(Ot),j.mesh.scale.setScalar(.15),j.mesh.visible=!0}const w=new fe;i.add(w);const v=new Map,A={active:!1,mesh:null,t:0,from:new O,baseScale:1,hold:new O},P=new O,L=new O,N=new O,M=new Kn,b=new Kn,F=new Dn;function Y(ct,Mt){s.visible=!!(ct&&Mt),r.visible=!!(ct&&!Mt)}function et(ct,Mt){const Wt=ct?n.ref:o.ref;return Wt?Wt.getWorldPosition(Mt):Mt.set(0,0,0)}function ot(ct,Mt,Wt,Bt){a.visible=!!Bt,Bt&&a.position.set(ct,Mt,Wt)}function st(ct,Mt,Wt,Bt){const Ot=f.attributes.position;for(let j=0;j<d;j++){const ht=j/(d-1);P.lerpVectors(ct,Mt,ht),P.y-=Math.sin(Math.PI*ht)*Wt,P.z+=Math.sin(Bt*1.7+ht*5)*.008*Math.sin(Math.PI*ht),Ot.setXYZ(j,P.x,P.y,P.z)}Ot.needsUpdate=!0,x.visible=!0}function Q(){x.visible=!1}function rt(ct,Mt){const Wt=ct.id;let Bt=v.get(Wt);Bt||(Bt=t_(ct),Bt.visible=!1,w.add(Bt),v.set(Wt,Bt)),v.forEach(Ot=>{Ot!==Bt&&(Ot.visible=!1)}),Bt.visible=!0,Bt.scale.setScalar(.001),Bt.quaternion.identity(),A.active=!0,A.mesh=Bt,A.t=0,A.from.copy(Mt),A.baseScale=Bt.userData.baseScale||1,Bt.position.copy(Mt)}function it(){A.active=!1,A.mesh&&(A.mesh.visible=!1)}function It(ct,Mt,Wt,Bt=0){s.position.y=-.36+Math.sin(Mt*1.4)*.006,s.position.x=.36+Math.cos(Mt*1.1)*.005,s.rotation.x=.26+Math.sin(Mt*1.2)*.012-Bt*.55,r.visible&&(r.rotation.x=-1-Bt*.35),a.visible&&(a.rotation.z=Math.sin(Mt*2.2)*.06);for(const Ot of m){if(!Ot.active)continue;Ot.age+=ct;const j=Ot.age/Ot.life;if(j>=1){Ot.active=!1,Ot.mesh.visible=!1;continue}const ht=.12+j*Ot.radius;Ot.mesh.scale.set(ht,ht,ht),Ot.mesh.material.opacity=(1-j)*.55}if(A.active&&A.mesh){A.t+=ct;const Ot=A.t,j=A.mesh;Wt.getWorldDirection(P),L.crossVectors(P,Id).normalize(),N.copy(Wt.position).addScaledVector(P,1.35).addScaledVector(L,.26),N.y-=.24,A.hold.copy(N);const ht=M.copy(Wt.quaternion);if(Ot<.55){const yt=Math.min(1,Ot/.55),Dt=1-Math.pow(1-yt,3),Gt=(A.from.x+A.hold.x)*.5,ie=(A.from.z+A.hold.z)*.5,me=Math.max(A.from.y,A.hold.y)+1.15,G=(1-Dt)*(1-Dt),bt=2*(1-Dt)*Dt,_t=Dt*Dt;j.position.set(G*A.from.x+bt*Gt+_t*A.hold.x,G*A.from.y+bt*me+_t*A.hold.y,G*A.from.z+bt*ie+_t*A.hold.z),F.set(Math.sin(Ot*9)*.5,Ot*5.5,Math.sin(Ot*11)*.7),b.setFromEuler(F),j.quaternion.slerpQuaternions(b,ht,Dt*Dt);const xt=A.baseScale*(.35+.65*Dt);j.scale.setScalar(xt)}else if(Ot<1.45){const yt=(Ot-.55)/.9;j.position.copy(A.hold),j.position.y+=Math.sin(yt*Math.PI*2)*.045+Math.sin(Mt*2.3)*.012,j.position.x+=Math.sin(Mt*2.1)*.008,F.set(.08+Math.sin(Mt*5.2)*.07,Math.sin(Mt*3.4)*.16,Math.sin(Mt*7.5)*.16),b.setFromEuler(F),j.quaternion.copy(ht).multiply(b);const Dt=1+.14*Math.sin(Math.min(1,yt*2.2)*Math.PI*.5);j.scale.setScalar(A.baseScale*Dt)}else{const yt=Math.min(1,(Ot-1.45)/.55);j.position.copy(A.hold),j.position.y-=yt*.55,j.quaternion.copy(ht),j.scale.setScalar(A.baseScale*Math.max(.001,1-yt*yt)),yt>=1&&(j.visible=!1,A.active=!1)}Bt>0&&A.mesh&&a.visible&&(a.position.x+=Math.sin(Mt*16)*.004)}}function z(){Y(!1,!0),a.visible=!1,x.visible=!1,it();for(const ct of m)ct.active=!1,ct.mesh.visible=!1}return{fpRod:s,tpRod:r,bobber:a,line:x,ripples:m,setRodVisible:Y,getRodTip:et,setBobber:ot,updateLine:st,hideLine:Q,spawnRipple:y,playCatch:rt,hideCatch:it,update:It,reset:z,get catching(){return A.active}}}const Ht=(i,t=document)=>t.querySelector(i),Ii=(i,t=document)=>Array.from(t.querySelectorAll(i)),Te=(i,t,e)=>Math.max(t,Math.min(e,i)),n_=(i,t,e)=>i+(t-i)*e,ps=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),w0=i=>String(i).padStart(2,"0"),$n=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Re=(i,t="")=>`<svg${t?` class="${t}"`:""}><use href="#i-${i}"/></svg>`,Ve=(i,t)=>{i&&i.textContent!==String(t)&&(i.textContent=String(t))},b0=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),Tn=(i,t,e=-1/0,n=1/0)=>{const s=typeof i=="number"&&Number.isFinite(i)?i:t;return Te(s,e,n)},Du="refarm.save.v1",i_=1/20,Ud=.46,S0=["Spring","Late Spring","Early Summer","High Summer","Late Summer","Harvest Time"],E0={hoe:"hoe",water:"water",wheat:"wheat",carrot:"carrot",pumpkin:"pumpkin",fishing:"rod",lantern:"lantern",hand:"hand"};Object.fromEntries(Di.map(i=>[i.id,i]));const s_={hoe:"Hoe in hand — till wild soil into soft beds",water:"Watering can — keep thirsty sprouts happy",wheat:"Wheat seeds — golden stalks in no time",carrot:"Carrot seeds — sweet, crunchy and quick to sell",pumpkin:"Pumpkin seeds — slow growers, big rewards",fishing:"Bamboo rod — cast at Willow Pond and watch the bobber",lantern:"Warm lantern — a golden glow for evening strolls",hand:"Empty hands — harvest, pet friends and pick things up"},zd=[{key:"seed-wheat",kind:"seed",tool:"wheat",name:"Wheat Seeds",short:"Wheat Seed",icon:"wheat",get:()=>D.seeds.wheat||0,tip:()=>`Wheat seeds · ${Ue.wheat.seedPack} per pack · grows in ${Ue.wheat.growTime}s`},{key:"seed-carrot",kind:"seed",tool:"carrot",name:"Carrot Seeds",short:"Carrot Seed",icon:"carrot",get:()=>D.seeds.carrot||0,tip:()=>`Carrot seeds · ${Ue.carrot.seedPack} per pack · grows in ${Ue.carrot.growTime}s`},{key:"seed-pumpkin",kind:"seed",tool:"pumpkin",name:"Pumpkin Seeds",short:"Pumpkin Seed",icon:"pumpkin",get:()=>D.seeds.pumpkin||0,tip:()=>`Pumpkin seeds · ${Ue.pumpkin.seedPack} per pack · grows in ${Ue.pumpkin.growTime}s`},{key:"crop-wheat",kind:"crop",id:"wheat",name:"Wheat",short:"Wheat",icon:"wheat",tone:"gold",get:()=>D.inventory.wheat||0,tip:()=>`${Ue.wheat.name} · sells for ${Ue.wheat.sell} coins`},{key:"crop-carrot",kind:"crop",id:"carrot",name:"Carrot",short:"Carrot",icon:"carrot",tone:"gold",get:()=>D.inventory.carrot||0,tip:()=>`${Ue.carrot.name} · sells for ${Ue.carrot.sell} coins`},{key:"crop-pumpkin",kind:"crop",id:"pumpkin",name:"Pumpkin",short:"Pumpkin",icon:"pumpkin",tone:"gold",get:()=>D.inventory.pumpkin||0,tip:()=>`${Ue.pumpkin.name} · sells for ${Ue.pumpkin.sell} coins`},{key:"good-egg",kind:"good",id:"egg",name:"Fresh Egg",short:"Egg",icon:"egg",tone:"egg",get:()=>D.inventory.egg||0,tip:()=>`${ri.egg.name} · sells for ${No("egg")} coins`},{key:"good-wool",kind:"good",id:"wool",name:"Fluffy Wool",short:"Wool",icon:"wool",tone:"wool",get:()=>D.inventory.wool||0,tip:()=>`${ri.wool.name} · sells for ${No("wool")} coins`},{key:"good-feather",kind:"good",id:"feather",name:"Soft Feather",short:"Feather",icon:"feather",tone:"feather",get:()=>D.inventory.feather||0,tip:()=>`${ri.feather.name} · sells for ${No("feather")} coins`},...Di.map(i=>({key:"fish-"+i.id,kind:"fish",id:i.id,name:i.name,short:i.name.split(" ").pop(),icon:"fish",rarity:i.rarity.toLowerCase(),get:()=>D.fish&&D.fish[i.id]||0,tip:()=>`${i.name} · ${i.rarity} · sells for ${i.sell} coins — ${i.desc}`})),{key:"tool-water",kind:"tool",tool:"water",name:"Watering Can",short:"Water",icon:"water",tone:"water",get:()=>D.water||0,display:()=>`${D.water}/${ai()}`,tip:()=>`Copper Watering Can · ${D.water}/${ai()} splashes ready`},{key:"charm-lure",kind:"charm",name:"Lucky Lure",short:"Lure",icon:"fish",tone:"lure",get:()=>D.upgrades.lure?1:0,tip:()=>"Carved Lucky Lure · rare & legendary fish are twice as likely to bite"}],Nd=[{id:"can",name:"Copper Watering Can",desc:"Holds 4 more splashes of water.",icon:"water",maxLevel:2,cost:i=>70+i*50},{id:"boots",name:"Springy Garden Boots",desc:"Walk 15% faster around the farm.",icon:"sparkle",maxLevel:1,cost:()=>55},{id:"basket",name:"Woven Harvest Basket",desc:"Every harvest gives +1 extra crop.",icon:"bag",maxLevel:1,cost:()=>95},{id:"satchel",name:"Forager Satchel",desc:"Animal goodies sell for 30% more coins.",icon:"egg",maxLevel:1,cost:()=>115},{id:"lure",name:"Carved Lucky Lure",desc:"Rare and legendary pond fish are twice as likely to bite.",icon:"fish",maxLevel:1,cost:()=>120}],kd=[{id:"treats",name:"Bag of Farm Treats",icon:"treat",tone:"treat",cost:16,desc:"A crunchy snack that makes every resting friend ready to share right now."},{id:"cozy",name:"Deep Straw Nest",icon:"home",tone:"compost",cost:70,maxLevel:1,upgrade:!0,desc:"Cozy naps help friends share eggs, wool & feathers 30% sooner."}],Iu={egg:24,wool:52,feather:32},o_={egg:3,wool:7,feather:2},Ur=["wheat","carrot","pumpkin"],oc=Object.keys(ri),T0=["Sprouting Farmer","Seed Keeper","Field Tender","Harvest Hand","Meadow Steward","Homestead Heart","Golden Harvester"];function r_(i){return i<=T0.length?T0[Math.max(0,i-1)]:"Country Legend"}function Uu(){const i={};return On.forEach((t,e)=>{i[t.id]=e<3?{ready:!0,t:0}:{ready:!1,t:10+e*4}}),i}function ws(i){return D.animals||(D.animals=Uu()),D.animals[i]||(D.animals[i]={ready:!1,t:Iu[(On.find(t=>t.id===i)||{}).product]||24}),D.animals[i]}function a_(i){return(Iu[i]||24)*(D.upgrades.cozy?.7:1)}function No(i){const t=ri[i]?ri[i].sell:0;return Math.round(t*(D.upgrades.satchel?1.3:1))}function Fd(){for(const i of Ct.animals){const t=ws(i.def.id);Ct.setAnimalReady(i.def.id,!!t.ready)}}const A0=[{type:"till",targets:[2,3],rewards:[12,16],text:i=>`Till ${i} wild beds`},{type:"sow",targets:[3,4],rewards:[16,20],text:i=>`Sow ${i} seeds`},{type:"water",targets:[2,3],rewards:[10,14],text:i=>`Water ${i} beds`},{type:"harvest",targets:[2,3],rewards:[20,26],text:i=>`Harvest ${i} crops`}];function zu(i=D.day){return S0[Math.floor((i-1)/4)%S0.length]}function c_(i){return i<5?"Night":i<8?"Morning":i<12?"Late morning":i<15?"Afternoon":i<18?"Golden afternoon":i<20?"Dusk":"Night"}function Xa(i){if(i<=1)return[{id:"d1-till",type:"till",target:2,reward:12,label:"Till 2 wild beds",claimed:!1},{id:"d1-sow",type:"sow",target:3,reward:16,label:"Sow 3 seeds",claimed:!1},{id:"d1-harvest",type:"harvest",target:1,reward:20,label:"Harvest your first crop",claimed:!1}];let t=i*2654435761>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=A0.slice(),s=[];for(;s.length<3&&n.length;)s.push(n.splice(Math.floor(e()*n.length),1)[0]);s.some(r=>r.type==="harvest")||(s[2]=A0.find(r=>r.type==="harvest"));const o=i>3?Math.min(8,Math.floor(i/2)):0;return s.map((r,a)=>{const c=Math.floor(e()*r.targets.length),l=r.targets[c];return{id:`d${i}-${r.type}-${a}`,type:r.type,target:l,reward:r.rewards[c]+o,label:r.text(l),claimed:!1}})}function qa(i){return 36+(i-1)*28}function ai(){return 8+4*(D.upgrades.can||0)}function l_(){return 1+(D.upgrades.boots?.15:0)}function rc(){let i=Ur.reduce((t,e)=>t+(D.inventory[e]||0)*Ue[e].sell,0);for(const t of oc)i+=(D.inventory[t]||0)*No(t);if(D.fish)for(const t of Di)i+=(D.fish[t.id]||0)*t.sell;return i}function Nu(){let i=0;if(D.fish)for(const t of Di)i+=D.fish[t.id]||0;return i}function ku(){const i={day:1,time:8.25,coins:60,xp:0,level:1,seeds:{wheat:6,carrot:4,pumpkin:2},inventory:{wheat:0,carrot:0,pumpkin:0,egg:0,wool:0,feather:0},fish:Object.fromEntries(Di.map(t=>[t.id,0])),water:8,upgrades:{can:0,boots:0,basket:0,satchel:0,cozy:0,lure:0},tool:"hoe",animals:Uu(),daily:{till:0,sow:0,water:0,harvest:0},quests:Xa(1),stats:{harvested:0,sold:0,earned:0,tilled:0,planted:0,watered:0,goodies:0,fishCaught:0},settings:{sound:!0,music:!0,quality:"auto",view:"body"},player:{x:oe.START.x,z:oe.START.z},inside:!1,radio:!0,enteredCottage:!1};return i.water=iu(i),i}function iu(i){return 8+4*(i.upgrades&&i.upgrades.can||0)}function u_(){try{const i=localStorage.getItem(Du);if(!i)return null;const t=JSON.parse(i);return!t||typeof t!="object"||!t.state?null:t}catch{return null}}function h_(){try{const i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"",s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}const C0=h_();function Od(i){const t=window.devicePixelRatio||1,e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),n=navigator.hardwareConcurrency||4,s=navigator.deviceMemory||4,o=e||n<=4||s<=4||C0;return i==="high"?{shadows:!0,shadowSize:2048,tufts:960,flowers:76,pixelRatio:Math.min(t,2),antialias:!0,label:"High"}:i==="low"||C0&&i!=="high"?{shadows:!1,shadowSize:512,tufts:330,flowers:28,pixelRatio:Math.min(t,1),antialias:!1,label:"Lite"}:o?{shadows:!1,shadowSize:1024,tufts:460,flowers:38,pixelRatio:Math.min(t,1.45),antialias:!0,label:"Auto · Lite"}:{shadows:!0,shadowSize:2048,tufts:820,flowers:64,pixelRatio:Math.min(t,1.75),antialias:!0,label:"Auto · Balanced"}}const Ro=Ht("#loader"),Fu=Ht("#title-screen"),Bd=Ht("#hud"),Zn=Ht("#game-canvas"),d_=Ht("#start-sub"),f_=Ht("#day-label"),p_=Ht("#time-label"),m_=Ht("#day-progress-fill"),sl=Ht("#day-chip"),R0=Ht("#weather-icon"),P0=Ht("#coins-label"),Gd=Ht("#shop-coins"),g_=Ht("#level-badge"),L0=Ht("#xp-fill"),su=Ht("#btn-sound"),x_=Ht("#sound-icon"),v_=Ht("#btn-menu"),Gs=Ht("#btn-view");Ht("#view-icon");const ms=Ht("#scene-fade"),Hd=Ht("#quest-card"),Vd=Ht("#quest-toggle"),__=Ht("#quest-list"),y_=Ht("#hint-text"),Ea=Ht("#toast-stack"),Vs=Ht("#world-label"),M_=Ht("#wl-name"),w_=Ht("#wl-status"),b_=Ht("#wl-action");Ht("#hotbar");const S_=Ht("#hotbar-caption"),E_=Ht("#water-count"),D0=Ht("#water-fill"),$a=Ht("#joystick"),Xs=Ht(".joystick-ring",$a),ou=Ht("#joystick-knob"),qs=Ht("#action-btn"),T_=Ht("#action-icon"),A_=Ht("#action-name"),un=Ht("#modal-shop"),Mn=Ht("#modal-menu"),C_=Ht("#crate-list"),R_=Ht("#crate-total"),Wd=Ht("#btn-sell"),P_=Ht("#seed-list"),L_=Ht("#upgrade-list"),Xd=Ht("#toggle-sound"),qd=Ht("#toggle-music"),$d=Ht("#quality-seg"),D_=Ht("#menu-stats"),I0=Ht("#menu-chips"),I_=Ht("#menu-level-badge"),U_=Ht("#menu-level-title"),z_=Ht("#menu-level-sub"),U0=Ht("#menu-xp-fill"),z0=Ht("#menu-friends"),N_=Ht("#menu-friends-note"),N0=Ht("#care-list"),k_=Ht("#btn-to-title"),Si=Ht("#btn-reset"),F_=Ht("#btn-resume"),Mi=Ht("#sleep-overlay"),O_=Ht("#sleep-text"),qi=Ht("#pond-tint"),wr=Ht("#inventory-panel"),ru=Ht("#inv-toggle");Ht("#inv-body");const Ya=Ht("#inv-grid"),B_=Ht("#inv-sub"),G_=Ht("#inv-total"),H_=Ht("#inv-seed-note");let k0="",Ws=!1;const br=u_(),Za=br&&br.state&&br.state.settings||{};let D=ku();Za.sound===!1&&(D.settings.sound=!1);Za.music===!1&&(D.settings.music=!1);["auto","high","low"].includes(Za.quality)&&(D.settings.quality=Za.quality);let oi=Od(D.settings.quality),yn;try{yn=new o2({canvas:Zn,antialias:oi.antialias,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(i){const t=Ht("#loader p");throw t&&(t.textContent="ReFarm needs WebGL to run — please enable hardware acceleration or try another browser."),i}yn.setPixelRatio(Math.min(window.devicePixelRatio||1,oi.pixelRatio));yn.setSize(window.innerWidth,window.innerHeight,!1);yn.outputColorSpace=Cn;yn.toneMapping=W0;yn.toneMappingExposure=1;yn.shadowMap.enabled=!0;yn.shadowMap.type=V0;const js=new Cp,rn=new qn(50,window.innerWidth/window.innerHeight,.12,260);rn.position.set(14.5,7.2,13.5);rn.lookAt(-1.8,1.6,-2.6);const Ct=J2(js,yn,oi),Jt=new Q2;function V_(){const i=new fe,t=new fe;i.add(t);const e=(q,tt={})=>new _n({color:q,roughness:.88,metalness:0,flatShading:!0,...tt}),n=e(15777170),s=e(16181970),o=e(4419710),r=e(3364448),a=e(7030320),c=e(15254396),l=e(12950098),u=e(11095859),h=e(5913126),d=e(2892059),f=e(15246732),g=e(11451329,{metalness:.35,roughness:.55}),x=e(11566925),m=e(7316389,{metalness:.25,roughness:.5}),p=e(5078915,{metalness:.25,roughness:.55}),y=e(14203012),w=e(15316308),v=e(7181906),A=q=>(q.traverse(tt=>{tt.isMesh&&(tt.castShadow=!0,tt.receiveShadow=!1)}),q),P=[];for(const q of[-1,1]){const tt=new fe;tt.position.set(q*.15,.72,0);const Z=new dt(new vr(.105,.32,3,8),o);Z.position.y=-.3;const X=new dt(new pe(.115,.112,.08,8),r);X.position.y=-.55;const K=new dt(new on(.2,.19,.31),a);K.position.set(0,-.625,.045);const pt=new dt(new Kt(.1,8,6),a);pt.scale.set(1,.72,1.15),pt.position.set(0,-.67,.2),tt.add(Z,X,K,pt),A(tt),t.add(tt),P.push(tt)}const L=new fe;L.position.y=1.02,t.add(L);const N=new dt(new vr(.26,.24,4,10),o);N.position.y=.05;const M=new dt(new Kt(.25,10,8),s);M.scale.set(1.06,.82,.86),M.position.y=.32;const b=new dt(new on(.3,.3,.08),o);b.position.set(0,.2,.225);const F=new dt(new on(.16,.1,.03),r);F.position.set(0,.1,.27),L.add(N,M,b,F);for(const q of[-1,1]){const tt=new dt(new on(.065,.3,.05),r);tt.position.set(q*.12,.4,.205),tt.rotation.x=-.15;const Z=new dt(new Kt(.032,6,5),c);Z.position.set(q*.11,.31,.27),L.add(tt,Z)}A(L);const Y=new dt(new pe(.09,.1,.14,8),n);Y.position.y=1.41;const et=new dt(new an(.14,.055,6,12),e(13597253));et.rotation.x=Math.PI/2,et.position.set(0,1.42,.01),t.add(Y,et),A(Y),A(et);const ot=new fe;ot.position.set(0,1.62,0),t.add(ot);const st=new dt(new Kt(.23,14,11),n);st.scale.set(1,1.03,.98);const Q=new dt(new Kt(.236,12,9,0,Math.PI*2,0,Math.PI*.58),h);Q.position.set(0,.035,-.018),Q.rotation.x=-.22;const rt=new dt(new Kt(.09,8,6),h);rt.scale.set(1.6,.6,.7),rt.position.set(0,.15,.145),ot.add(st,Q,rt);for(const q of[-1,1]){const tt=new dt(new Kt(.027,7,6),d);tt.position.set(q*.085,.02,.205);const Z=new dt(new Kt(.009,5,4),e(16777215));Z.position.set(q*.085+.012,.033,.228);const X=new dt(new Kt(.042,7,5),f);X.scale.set(1,.62,.32),X.position.set(q*.135,-.05,.17),ot.add(tt,Z,X)}const it=new dt(new Kt(.03,6,5),e(15115900));it.position.set(0,-.015,.235);const It=new dt(new Kt(.028,7,5),e(11101005));It.scale.set(1.5,.48,.4),It.position.set(0,-.095,.205),ot.add(it,It);const z=new fe;z.position.set(0,.21,0),z.rotation.z=-.05;const ct=new dt(new pe(.42,.45,.05,16),c),Mt=new dt(new pe(.2,.27,.2,12),c);Mt.position.y=.11;const Wt=new dt(new pe(.235,.275,.065,12),u);Wt.position.y=.045;const Bt=new dt(new pe(.21,.2,.03,12),l);Bt.position.y=.22,z.add(ct,Mt,Wt,Bt),ot.add(z),A(ot);const Ot=q=>{const tt=new fe;tt.position.set(q*.34,1.36,0);const Z=new dt(new Kt(.125,8,7),s);Z.scale.set(1,.9,1);const X=new dt(new vr(.085,.28,3,8),s);X.position.y=-.21;const K=new dt(new Kt(.085,8,7),n);return K.position.y=-.46,tt.add(Z,X,K),A(tt),t.add(tt),tt},j=Ot(1),ht=Ot(-1),yt=new fe;yt.position.set(0,-.48,.07),ht.add(yt);const Dt=new fe,Gt=new dt(new pe(.024,.028,1.25,7),x);Gt.position.set(0,.26,.3),Gt.rotation.x=.7;const ie=new dt(new on(.07,.16,.07),g);ie.position.set(0,.79,.76),ie.rotation.x=.7;const me=new dt(new on(.32,.05,.26),g);me.position.set(0,.66,.86),me.rotation.x=.22,Dt.add(Gt,ie,me),A(Dt),yt.add(Dt);const G=new fe;G.position.set(0,-.26,.18);const bt=new dt(new pe(.14,.165,.28,10),m),_t=new dt(new pe(.152,.152,.035,10),p);_t.position.y=.14;const xt=new dt(new pe(.028,.055,.36,7),m);xt.position.set(0,.06,.22),xt.rotation.x=1.05;const mt=new dt(new pe(.075,.035,.06,8),p);mt.position.set(0,.17,.36),mt.rotation.x=1.05;const zt=new dt(new an(.12,.026,6,12,Math.PI),p);zt.position.set(0,.14,-.06),G.add(bt,_t,xt,mt,zt),A(G),yt.add(G);const Pt=new fe;Pt.position.set(0,-.28,.18);const kt=new dt(new Kt(.17,9,7),y);kt.scale.set(.95,1.05,.78);const ae=new dt(new pe(.07,.1,.09,8),p);ae.position.y=.17;const re=new dt(new pe(.172,.168,.1,10),w);re.position.y=0,re.scale.set(.95,1,.78);const I=new dt(new pn(.06,.14,5),v);I.position.set(.04,.26,0),I.rotation.z=-.35,Pt.add(kt,ae,re,I),A(Pt),yt.add(Pt);const S=new fe;S.position.set(0,-.24,.2);const J=new _n({color:16765066,emissive:16753724,emissiveIntensity:.7,roughness:.35,transparent:!0,opacity:.9}),lt=new dt(new pn(.11,.09,8),g);lt.position.y=.13;const Tt=new dt(new pe(.075,.09,.18,8),J);Tt.position.y=.005;const ft=new dt(new pe(.095,.11,.05,8),g);ft.position.y=-.11;const jt=new dt(new an(.085,.014,5,12,Math.PI),g);return jt.position.y=.145,S.add(lt,Tt,ft,jt),A(S),yt.add(S),i.scale.setScalar(.9),i.traverse(q=>{q.isMesh&&(q.frustumCulled=!0)}),{root:i,visual:t,torso:L,legs:P,armL:j,armR:ht,head:ot,toolRoot:yt,tools:{hoe:Dt,can:G,pouch:Pt,lantern:S},seedBandMat:w,lanternGlassMat:J}}const He=V_();js.add(He.root);He.root.visible=!1;function W_(i){const t=new fe;t.name="body-cam-rig",t.visible=!1,i.add(t);const e=(Mt,Wt={})=>new _n({color:Mt,roughness:.84,metalness:0,flatShading:!0,...Wt}),n=e(15777170,{roughness:.9}),s=e(16181970,{roughness:.94}),o=e(4419710,{roughness:.92}),r=e(11566925,{roughness:.8}),a=e(11451329,{roughness:.48,metalness:.42}),c=e(7316389,{roughness:.5,metalness:.22}),l=e(5078915,{roughness:.55,metalness:.22}),u=e(14203012,{roughness:.96}),h=e(15316308,{roughness:.86}),d=e(7181906,{roughness:.9}),f=(Mt,Wt,Bt)=>new O(Mt,Wt,Bt);function g(Mt,Wt,Bt,Ot,j,ht=8){const yt=f(...Mt),Dt=f(...Wt),Gt=yt.distanceTo(Dt),ie=new dt(new pe(Ot,Bt,Gt,ht),j);return ie.position.copy(yt).add(Dt).multiplyScalar(.5),ie.quaternion.setFromUnitVectors(new O(0,1,0),Dt.clone().sub(yt).normalize()),ie}function x(Mt,Wt,Bt,Ot=[1,1,1],j=10,ht=8){const yt=new dt(new Kt(Mt,j,ht),Wt);return yt.position.set(...Bt),yt.scale.set(...Ot),yt}const m=new fe;m.add(g([.5,-.62,-.12],[.34,-.31,-.47],.09,.075,s,9)),m.add(g([.37,-.37,-.42],[.33,-.29,-.52],.082,.072,o,9)),m.add(x(.078,n,[.31,-.255,-.58],[1.05,.9,1.2],10,8)),m.add(x(.038,n,[.245,-.23,-.62],[.85,.8,1.5])),t.add(m);const p=new fe;p.add(g([-.5,-.62,-.12],[-.31,-.35,-.47],.09,.075,s,9)),p.add(g([-.34,-.41,-.42],[-.27,-.32,-.53],.082,.072,o,9)),p.add(x(.076,n,[-.24,-.285,-.6],[1.05,.9,1.2],10,8)),p.add(x(.036,n,[-.175,-.26,-.64],[.85,.8,1.5])),t.add(p);const y=new fe;y.add(g([.41,-.5,-.28],[.12,.25,-1.13],.024,.021,r,8)),y.add(g([.15,.18,-1.04],[.12,.25,-1.13],.036,.034,a,8));const w=new dt(new on(.3,.045,.24),a);w.position.set(.085,.17,-1.16),w.rotation.set(.38,.1,-.28),y.add(w),t.add(y);const v=new fe;v.position.set(.26,-.34,-.64),v.rotation.set(.16,-.22,.1);const A=new dt(new pe(.125,.145,.24,12),c),P=new dt(new pe(.135,.135,.03,12),l);P.position.y=.12;const L=g([.08,.02,-.04],[.32,.16,-.16],.035,.055,c,8),N=new dt(new pe(.075,.04,.055,10),l);N.position.set(.345,.175,-.175),N.rotation.z=-.95,N.rotation.y=.5;const M=new dt(new an(.115,.025,6,12,Math.PI),l);M.position.set(-.03,.15,.02),M.rotation.y=.3,v.add(A,P,L,N,M),t.add(v);const b=new fe;b.position.set(.015,-.38,-.68);const F=new dt(new Kt(.17,11,9),u);F.scale.set(.98,1.06,.8);const Y=new dt(new pe(.068,.1,.09,9),l);Y.position.y=.173;const et=new dt(new pe(.171,.166,.095,12),h);et.scale.set(.98,1,.8);const ot=new dt(new pn(.055,.14,5),d);ot.position.set(.045,.265,0),ot.rotation.z=-.35,b.add(F,Y,et,ot),t.add(b);const st=new fe;st.position.set(.25,-.34,-.66),st.rotation.z=-.12;const Q=a,rt=new _n({color:16758364,emissive:16747042,emissiveIntensity:.6,roughness:.42,transparent:!0,opacity:.84}),it=new dt(new pn(.085,.075,8),Q);it.position.y=.095;const It=new dt(new pe(.062,.072,.14,8),rt);It.position.y=.005;const z=new dt(new pe(.075,.085,.04,8),Q);z.position.y=-.085;const ct=new dt(new an(.072,.011,5,12,Math.PI),Q);return ct.position.y=.11,st.add(it,It,z,ct),t.add(st),t.traverse(Mt=>{Mt.isMesh&&(Mt.castShadow=!1,Mt.receiveShadow=!1)}),{root:t,hoe:y,can:v,pouch:b,lantern:st,lanternGlassMat:rt,armL:p,armR:m,seedBandMat:h}}const Xn=W_(rn),Ce=e_(js,rn,He.toolRoot),B={x:oe.START.x,z:oe.START.z,y:0,heading:Math.PI,speed:0,vx:0,vz:0,faceYaw:0,faceTimer:0,swimming:!1,sink:0,dive:0,diving:!1,submerged:0,floatY:0},Ia=new Ir(16761978,0,9,2);js.add(Ia);let fi=0,Qs=!1,au=!1,ac=!1,mr=!1,gr=0,cu=!1,cs=.3,Hs=0;function to(){ac=!1,mr=!1,cu=!1,gr=0,cs=.3,B.dive=0,B.diving=!1,B.submerged=0}let di=0,An=0,Ri=0,gs=0,je="body";function Ko(){const i=ye==="playing",t=je==="body",e=D.tool==="fishing"&&!Ct.inside;He.root.visible=i&&!t,Xn&&(Xn.root.visible=i&&t&&!Be&&!e&&!Ct.inside),Ce&&Ce.setRodVisible(i&&!Be&&e,t),Gs&&(Gs.classList.toggle("cam-body",t),Gs.classList.toggle("cam-third",!t),Gs.setAttribute("aria-label",t?"Body cam active — switch to classic view":"Classic view active — switch to body cam"),Gs.title=t?"Body cam (V) — click for classic view":"Classic view (V) — click for body cam")}function cc(){const i=D.tool;He.tools.hoe.visible=i==="hoe",He.tools.can.visible=i==="water";const t=i==="wheat"||i==="carrot"||i==="pumpkin",e=i==="hand";He.tools.pouch.visible=t,He.tools.lantern.visible=i==="lantern",t&&He.seedBandMat.color.set(Ue[i].color),i==="lantern"&&(He.lanternGlassMat.emissiveIntensity=.65+Ct.nightFactor*1.2),Xn&&(Xn.hoe.visible=i==="hoe",Xn.can.visible=i==="water",Xn.pouch.visible=t,Xn.lantern.visible=i==="lantern",Xn.armL.visible=t||e,Xn.armR.visible=i==="hoe"||i==="water"||t||i==="lantern"||e,t&&Xn.seedBandMat.color.set(Ue[i].color),i==="lantern"&&(Xn.lanternGlassMat.emissiveIntensity=.55+Ct.nightFactor*1.15)),Ko()}function X_(i,t=!1){const e=i==="third"?"third":"body";je!==e&&(je=e,D.settings.view=e,e==="body"?Xt.pitch=Te(Xt.pitch,-1.05,1.05):Xt.pitch=Te(Xt.pitch,.08,.92),Ko(),Hr(),ci(),t||(Jt.uiClick(),le(e==="body"?"Body-cam on":"Classic camera on",{sub:e==="body"?"First-person view — drag to look around and tap V to swap back.":"Third-person view — drag to orbit and tap V to return to body-cam.",icon:"cam"})),Xe())}function Ou(){ye!=="playing"||Be||Ln||X_(je==="body"?"third":"body")}let $s=!1;function Yd(){for(const i of Ct.plots)i.state="wild",i.crop=null,i.progress=0,i.moisture=0,i.popT=0,i.visibleStage=-1,i.visibleCrop=null,Ct.refreshPlot(i,!1)}function q_(i){for(let t=0;t<Ct.plots.length;t++){const e=Ct.plots[t],n=Array.isArray(i)?i[t]:null;n&&n.state==="tilled"?(e.state="tilled",e.crop=Ue[n.crop]?n.crop:null,e.progress=e.crop?Tn(n.progress,0,0,1):0,e.moisture=e.crop?Tn(n.moisture,0,0,1):0):(e.state="wild",e.crop=null,e.progress=0,e.moisture=0),e.popT=0,e.visibleStage=-1,e.visibleCrop=null,Ct.refreshPlot(e,!1)}}function $_(i){const t=ku();if(!i||typeof i!="object"){D=t,$s=!1;return}const e=t.seeds,n=t.inventory,s=t.upgrades,o=t.stats,r=t.daily;t.day=Math.floor(Tn(i.day,1,1,9999)),t.time=Tn(i.time,8.25,5.5,23.99),t.coins=Math.floor(Tn(i.coins,60,0,9999999)),t.level=Math.floor(Tn(i.level,1,1,999)),t.xp=Math.max(0,Math.floor(Tn(i.xp,0,0,999999)));for(const c of Object.keys(e))t.seeds[c]=Math.floor(Tn(i.seeds&&i.seeds[c],e[c],0,9999));for(const c of Object.keys(n))t.inventory[c]=Math.floor(Tn(i.inventory&&i.inventory[c],n[c],0,99999));for(const c of Di)t.fish[c.id]=Math.floor(Tn(i.fish&&i.fish[c.id],0,0,9999));for(const c of Object.keys(s))t.upgrades[c]=Math.floor(Tn(i.upgrades&&i.upgrades[c],s[c],0,2));t.upgrades.can=Math.min(2,t.upgrades.can),t.upgrades.boots=Math.min(1,t.upgrades.boots),t.upgrades.basket=Math.min(1,t.upgrades.basket),t.upgrades.satchel=Math.min(1,t.upgrades.satchel),t.upgrades.cozy=Math.min(1,t.upgrades.cozy),t.upgrades.lure=Math.min(1,t.upgrades.lure);for(const c of Object.keys(o))t.stats[c]=Math.floor(Tn(i.stats&&i.stats[c],o[c],0,99999999));for(const c of Object.keys(r))t.daily[c]=Math.floor(Tn(i.daily&&i.daily[c],0,0,99999));t.animals=Uu();const a=i.animalCare&&typeof i.animalCare=="object"?i.animalCare:i.animals&&typeof i.animals=="object"?i.animals:null;if(a&&On.forEach((c,l)=>{const u=a[c.id];if(u&&typeof u=="object"){const h=u.ready!==!1,d=h?0:Math.max(0,Tn(u.t,Iu[c.product]||24,0,9999));t.animals[c.id]=h||d<=0?{ready:!0,t:0}:{ready:!1,t:d}}else t.animals[c.id]=l<3?{ready:!0,t:0}:{ready:!1,t:10+l*4}}),t.tool=fs.includes(i.tool)?i.tool:"hoe",t.settings={sound:i.settings?i.settings.sound!==!1:!0,music:i.settings?i.settings.music!==!1:!0,quality:i.settings&&["auto","high","low"].includes(i.settings.quality)?i.settings.quality:"auto",view:i.settings&&i.settings.view==="third"?"third":"body"},t.inside=!!i.inside,t.radio=i.radio!==!1,t.enteredCottage=!!i.enteredCottage||t.inside,t.inside&&(t.player.x=oe.INTERIOR.entry.x,t.player.z=oe.INTERIOR.entry.z),t.water=Math.floor(Tn(i.water,iu(t),0,iu(t))),Array.isArray(i.quests)&&i.quests.length){const c=i.quests.filter(l=>l&&typeof l=="object"&&typeof l.type=="string"&&typeof l.label=="string"&&typeof l.target=="number").slice(0,4).map((l,u)=>({id:String(l.id||`q${u}`),type:l.type,target:Math.max(1,Math.floor(l.target)),reward:Math.max(0,Math.floor(Tn(l.reward,10,0))),label:l.label,claimed:!!l.claimed}));t.quests=c.length?c:Xa(t.day)}else t.quests=Xa(t.day);if(i.player&&Number.isFinite(i.player.x)&&Number.isFinite(i.player.z))if(t.inside){const c=oe.INTERIOR;t.player.x=Te(i.player.x,c.minX+.45,c.maxX-.45),t.player.z=Te(i.player.z,c.minZ+.45,c.maxZ-.45)}else t.player.x=Te(i.player.x,-31,31),t.player.z=Te(i.player.z,-31,31);D=t,i.plots?(q_(i.plots),$s=!0):(Yd(),$s=!1)}let ye="loading",Be=!1,Ln=!1,Sr=[],Fr=!1,Bu=!1,Ua=0,ol=0,ko=0,wi={key:"",pct:-1,weather:""},Ka="",Ja="",Io="",$o="",F0="",Jn="",O0="",Zd="seeds";function Kd(i){const t=["seeds","care","upgrades"].includes(i)?i:"seeds";Zd=t,Ii(".shop-tab",un).forEach(e=>{const n=e.dataset.shopTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Ii(".shop-panel",un).forEach(e=>e.classList.toggle("hidden",e.dataset.shopPanel!==t))}function Gu(i){const t=["settings","journal","guide"].includes(i)?i:"settings";Ii(".menu-tab",Mn).forEach(e=>{const n=e.dataset.menuTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Ii(".menu-panel",Mn).forEach(e=>e.classList.toggle("hidden",e.dataset.menuPanel!==t))}function bs(){return ye!=="playing"||Be||Ln||!un.classList.contains("hidden")||!Mn.classList.contains("hidden")}function Hu(){for(const i of Sr)clearTimeout(i);Sr=[],clearTimeout(lu),Ln=!1,ms&&ms.classList.remove("show"),Ct.setDoorOpen(!1,!0)}let lu=0;function Jd(i,t){Ln||(Ln=!0,clearTimeout(lu),Ct.setDoorOpen(!0),B.vx=0,B.vz=0,B.speed=0,jo(),Je.clear(),oo(),Ji(!1,!0),ms&&ms.classList.add("show"),Sr.push(setTimeout(()=>{i(),Sr.push(setTimeout(()=>{ms&&ms.classList.remove("show"),Ln=!1,Sr=[],t(),lu=setTimeout(()=>{Ct.setDoorOpen(!1)},420)},430))},360)))}function Y_(){if(Ct.inside||Ln||ye!=="playing"||Be)return;const i=oe.INTERIOR;Jd(()=>{D.inside=!0,D.enteredCottage=!0,Fr=!0,Ct.setInterior(!0),Ct.setRadio(D.radio),B.x=i.entry.x,B.z=i.entry.z,B.vx=0,B.vz=0,B.speed=0,B.faceTimer=0,B.swimming=!1,B.sink=0,Qs=!1,fi=0,to(),B.y=Ct.heightAt(B.x,B.z),B.heading=i.entry.yaw+Math.PI,Xt.yaw=i.entry.yaw,Xt.pitch=je==="body"?.06:.34,je!=="body"&&(Xt.dist=Math.min(Xt.dist,4.2)),He.root.position.set(B.x,B.y,B.z),He.root.rotation.y=B.heading,Ko(),Hr(),Ms=-999,Qi(!0),Jt.door(),Jo(),Xe()},()=>{ci(),ke(),le("Welcome home",{sub:"The hearth is crackling. Rest, make tea, tune the radio, or sleep until morning.",icon:"home",tone:"gold"})})}function Z_(){if(!Ct.inside||Ln||ye!=="playing"||Be)return;const i=oe.INTERIOR;Jd(()=>{D.inside=!1,Ct.setInterior(!1),B.x=i.exit.x,B.z=i.exit.z,B.vx=0,B.vz=0,B.speed=0,B.faceTimer=0,B.swimming=!1,B.sink=0,Qs=!1,fi=0,to(),Ct.resolve(B,.42),B.y=Ct.heightAt(B.x,B.z),B.heading=i.exit.yaw+Math.PI,Xt.yaw=i.exit.yaw,Xt.pitch=je==="body"?.06:.32,He.root.position.set(B.x,B.y,B.z),He.root.rotation.y=B.heading,Ko(),Hr(),Ms=-999,Qi(!0),Jt.door(),Jo(),Xe()},()=>{ci(),ke(),le("Back on the farm",{sub:"Fresh air, open fields, and plenty to grow.",icon:"leaf"})})}function le(i,{sub:t="",icon:e="leaf",tone:n=""}={}){if(!Ea)return;const s=document.createElement("div");for(s.className="toast"+(n?" "+n:""),s.innerHTML=`<span class="toast-icon">${Re(e)}</span><div class="toast-copy"><span>${$n(i)}</span>${t?`<small>${$n(t)}</small>`:""}</div>`,Ea.appendChild(s);Ea.children.length>3;)Ea.firstElementChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),360)},2900)}function Or(){const i=D.settings;Xd.setAttribute("aria-checked",String(!!i.sound)),qd.setAttribute("aria-checked",String(!!i.music)),Ii("button",$d).forEach(e=>e.classList.toggle("active",e.dataset.quality===i.quality)),su.classList.toggle("muted",!i.sound),su.setAttribute("aria-label",i.sound?"Mute sound":"Unmute sound"),x_.innerHTML=`<use href="#i-${i.sound?"sound":"mute"}"/>`;const t=Ht("#quality-note");t&&Ve(t,oi.label.startsWith("Auto")?`${oi.label} · chosen for this device`:`${oi.label} quality`),Jt.setEnabled(!!i.sound),Jt.setMusicEnabled(!!i.music)}function lc(){const i=$s?`Continue your farm · Day ${D.day}`:"Begin a fresh farm";O0!==i&&(O0=i,Ve(d_,i))}function eo(i=!1){if(Ve(P0,D.coins),Ve(Gd,D.coins),i){const t=P0.closest(".coin-pill");t&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"),setTimeout(()=>t.classList.remove("pop"),450))}}function ja(){const i=ai();D.water=Te(D.water,0,i),Ve(E_,`${D.water}/${i}`),D0&&(D0.style.width=`${D.water/i*100}%`)}function Br(){for(const t of["wheat","carrot","pumpkin"]){const e=Ht("#count-"+t);e&&(Ve(e,D.seeds[t]||0),e.classList.toggle("empty",(D.seeds[t]||0)<=0))}const i=Ht("#count-fish");if(i){const t=Nu();Ve(i,t),i.classList.toggle("empty",t<=0)}}function jd(){Ii("#hotbar .slot").forEach(i=>{const t=i.dataset.slot===D.tool;i.classList.toggle("selected",t),i.setAttribute("aria-pressed",String(t))}),Ve(S_,s_[D.tool]||""),cc(),$o=""}function Qd(){Ve(g_,D.level);const i=qa(D.level);L0&&(L0.style.width=`${Te(D.xp/i,0,1)*100}%`)}function uu(i=!1){const t=(D.time%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60),s=`Day ${D.day} · ${zu()}`,o=`${w0(e)}:${w0(n)} · ${c_(t)}`,r=s+"|"+o;(i||r!==wi.key)&&(wi.key=r,Ve(f_,s),Ve(p_,o));const a=Math.round(Te((t-6)/18,0,1)*1e3)/10;(i||a!==wi.pct)&&(wi.pct=a,m_.style.width=`${a}%`);let c="sun",l="";t>=20||t<5.2?(c="moon",l=" night"):t>=18&&(c="moon",l=" dusk");const u=c+l;(i||u!==wi.weather)&&(wi.weather=u,R0.className="weather-icon"+l,R0.innerHTML=Re(c),sl&&(sl.classList.toggle("is-night",l===" night"),sl.classList.toggle("is-dusk",l===" dusk")))}function tf(){let i="";for(const t of D.quests){const e=Math.min(t.target,D.daily[t.type]||0),n=e>=t.target,s=Math.round(e/t.target*100);i+=`<div class="quest-item${n?" done":""}"><span class="quest-check">${Re("check")}</span><div class="quest-info"><span class="quest-name">${$n(t.label)}</span><div class="quest-meta">${n?"Complete!":`${e} / ${t.target}`}</div><div class="quest-bar"><i style="width:${s}%"></i></div></div><span class="quest-reward">${Re("coin")}${t.reward}</span></div>`}Ka!==i&&(Ka=i,__.innerHTML=i)}function ef(){return document.body.classList.contains("touch-ui")}function De(i,t){return ef()?t:i}function ke(){const i=Ct.plots;let t=0,e=0,n=0,s=0,o=0;for(const a of i)a.state==="wild"?t++:a.crop?(n++,a.progress>=1?s++:a.moisture<.08&&o++):e++;let r;Ct.inside?r=De("Rosewood Cottage — warm up by the hearth, tune the radio, or sleep in the bed to start a new morning.","Rosewood Cottage — walk to the hearth, radio, kettle or bed and tap the action button."):B.swimming?B.submerged>.32?r=De("Underwater in Willow Pond — release Space to float back up and catch your breath.","Underwater in Willow Pond — let go of the action button to float back up and catch your breath."):D.tool==="fishing"?r=De("Paddling in Willow Pond — wade back to the bank to cast your line. Hold Space to dive.","Paddling in Willow Pond — swim back to the bank to fish. Hold the action button to dive."):r=De("Swimming in Willow Pond — paddle with WASD, hold Space to dive. Flick on the lantern (7) for an evening dip.","Swimming in Willow Pond — paddle with the joystick, hold the action button to dive."):D.tool==="fishing"&&Nt.phase!=="idle"?r=Nt.phase==="bite"?De("A fish is biting! Press E to reel it in before it slips away.","A fish is biting! Tap the action button to reel it in!"):Nt.phase==="waiting"?De("Watch the bobber… wait for a sharp dip, then press E to reel it in.","Watch the bobber… wait for a sharp dip, then tap the action button to reel it in."):De("Fishing line out — hold steady and watch the bobber.","Fishing line out — hold steady and watch the bobber."):D.tool==="fishing"?r=Math.hypot(B.x-oe.POND.x,B.z-oe.POND.z)<=oe.POND.r+2.35?De("Bamboo rod ready — press E to cast your line into Willow Pond.","Bamboo rod ready — tap the action button to cast into Willow Pond."):De("Bamboo rod in hand — head to Willow Pond east of the farm stand and press E to fish.","Bamboo rod in hand — walk to Willow Pond and tap the action button to fish."):t>0&&D.stats.tilled===0?r=De("Press 1 for the hoe, walk up to a wild bed and press E to till it.","Tap the hoe in the hotbar, walk up to a wild bed and tap the action button to till it."):e>0&&n===0&&D.stats.planted===0?r=De("Lovely soil! Pick a seed (3–5) and press E on your tilled bed to sow it.","Lovely soil! Pick a seed in the hotbar and tap the action button on your tilled bed to sow it."):s>0?r=De("Something is ripe! Stand beside it and press E to harvest.","Something is ripe! Stand beside it and tap the action button to harvest."):n>0&&o>0&&D.water>0?r=De("Select the watering can (2) and press E on your thirsty sprouts.","Pick the watering can in the hotbar and tap the action button on your thirsty sprouts."):n>0&&o>0&&D.water<=0?r="Your watering can is empty — refill it at the old well or the pond.":e>0&&n===0?r=(D.seeds.wheat||0)+(D.seeds.carrot||0)+(D.seeds.pumpkin||0)>0?De("Choose a seed (3–5) and press E on the soft tilled soil to sow it.","Choose a seed in the hotbar and tap the action button on the soft tilled soil to sow it."):"Out of seeds! Visit the farm stand to buy a few seed packs.":rc()>0&&t===0&&n===0?r="Your crate is full of produce — sell it at the farm stand for coins and upgrades.":n>0?r="Crops grow while their soil is damp. Come back when the sparkle appears.":t>0?r=De("There are still wild beds to till — grab the hoe (1) and get your hands in the soil.","There are still wild beds to till — grab the hoe and get your hands in the soil."):On.some(a=>D.animals[a.id]&&D.animals[a.id].ready)?r=De("A farm friend has a fresh goodie to share — walk over and press E to collect it.","A farm friend has a fresh goodie to share — walk over and tap the action button to collect it."):Fr?r="Take a slow stroll, say hello to the porch cat, and enjoy the morning.":r=De("The blue door of Rosewood Cottage is open — step inside to rest, make tea or sleep until morning.","Step inside Rosewood Cottage to rest by the fire or sleep until morning."),Ja!==r&&(Ja=r,Ve(y_,r),Vu())}function Ki(){const i=D.inventory;let t="",e=0;for(const a of Ur){const c=i[a]||0;if(!c)continue;const l=Ue[a].sell,u=c*l;e+=u,t+=`<div class="crate-row"><span class="crate-icon ${a}">${Re(a)}</span><div class="crate-info"><strong>${Ue[a].name} × ${c}</strong><small>${l} coins each</small></div><span class="crate-value">${Re("coin","coin-icon")}${u}</span></div>`}for(const a of oc){const c=i[a]||0;if(!c)continue;const l=ri[a],u=No(a),h=c*u;e+=h,t+=`<div class="crate-row"><span class="crate-icon ${l.tone}">${Re(l.icon)}</span><div class="crate-info"><strong>${l.name} × ${c}</strong><small>${u} coins each${D.upgrades.satchel?" · satchel bonus":""}</small></div><span class="crate-value">${Re("coin","coin-icon")}${h}</span></div>`}if(D.fish)for(const a of Di){const c=D.fish[a.id]||0;if(!c)continue;const l=c*a.sell;e+=l,t+=`<div class="crate-row"><span class="crate-icon fish">${Re("fish")}</span><div class="crate-info"><strong>${$n(a.name)} × ${c}</strong><small>${a.rarity} pond fish · ${a.sell} coins each</small></div><span class="crate-value">${Re("coin","coin-icon")}${l}</span></div>`}t||(t=`<div class="crate-empty">${Re("seed")}<strong>Your crate is empty</strong><span>Harvest ripe crops, collect goodies from farm friends or catch fish at Willow Pond — they'll appear here, ready for market.</span></div>`);let n="";for(const a of Ur){const c=Ue[a],l=D.coins<c.seedCost;n+=`<div class="seed-row"><span class="seed-icon ${a}">${Re(a)}</span><div class="seed-info"><strong>${c.name} <span class="seed-tag">pack of ${c.seedPack}</span></strong><small>Sells for ${c.sell}c · ripens in ${c.growTime}s · you have ${D.seeds[a]||0}</small></div><button class="buy-btn${l?" cant":""}" data-buy-seed="${a}" type="button" aria-label="Buy ${c.name} seeds for ${c.seedCost} coins">${Re("coin","coin-icon")}${c.seedCost}</button></div>`}let s="";for(const a of kd)if(a.upgrade){const l=(D.upgrades[a.id]||0)>=a.maxLevel,u=D.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Re(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${l?"All tucked in — friends share goodies sooner every day.":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${u?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Re("coin","coin-icon")}${a.cost}</button>`}</div>`}else{const c=On.filter(l=>!(D.animals[l.id]&&D.animals[l.id].ready)).length;if(c===0)s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Re(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${a.desc}</small></div><button class="buy-btn owned" type="button" disabled>All ready</button></div>`;else{const l=D.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Re(a.icon)}</span><div class="crate-info"><strong>${a.name} <span class="seed-tag">wakes ${c}</span></strong><small>${a.desc}</small></div><button class="buy-btn${l?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Re("coin","coin-icon")}${a.cost}</button></div>`}}let o="";for(const a of Nd){const c=D.upgrades[a.id]||0,l=c>=a.maxLevel,u=a.cost(c),h=D.coins<u,d=a.maxLevel>1?` · Lv ${c}/${a.maxLevel}`:"";o+=`<div class="upgrade-row"><span class="upgrade-icon">${Re(a.icon)}</span><div class="crate-info"><strong>${a.name}${d}</strong><small>${l?"All upgraded — enjoy!":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${h?" cant":""}" data-buy-upgrade="${a.id}" type="button" aria-label="Buy ${a.name} for ${u} coins">${Re("coin","coin-icon")}${u}</button>`}</div>`}const r=t+"||"+e+"||"+n+"||"+s+"||"+o+"||"+D.coins;Jn!==r&&(Jn=r,C_.innerHTML=t,Ve(R_,e),Wd.disabled=e<=0,P_.innerHTML=n,N0&&(N0.innerHTML=s),L_.innerHTML=o,Ve(Gd,D.coins))}function nf(){Or(),I0&&(I0.innerHTML=`<span class="menu-chip">${Re("sun")} Day ${D.day} · ${zu()}</span><span class="menu-chip">${Re("coin")} ${D.coins}</span><span class="menu-chip">${Re("star")} Level ${D.level}</span>`);const i=qa(D.level);Ve(I_,D.level),Ve(U_,r_(D.level)),Ve(z_,`${D.xp} / ${i} XP to next level`),U0&&(U0.style.width=`${Te(D.xp/i,0,1)*100}%`);const t=[["Harvested",D.stats.harvested],["Goodies gathered",D.stats.goodies||0],["Fish caught",D.stats.fishCaught||0],["Coins earned",D.stats.earned],["Plots tilled",D.stats.tilled],["Seeds sown",D.stats.planted],["Crops watered",D.stats.watered],["Items sold",D.stats.sold||0]];D_.innerHTML=t.map(([s,o])=>`<div class="menu-stat"><span>${s}</span><strong>${o}</strong></div>`).join("");let e="",n=0;for(const s of On){const o=ri[s.product],r=ws(s.id);r.ready&&n++;const a=r.ready?"Goodie ready":`${Math.max(1,Math.ceil(r.t))}s`;e+=`<div class="friend-row"><span class="friend-avatar ${o.tone}">${Re(o.icon)}</span><div class="friend-info"><strong>${$n(s.name)} <span class="friend-kind">the ${$n(s.kind)}</span></strong><small>${$n(o.name)} · ${No(s.product)} coins${D.upgrades.satchel?" · satchel":""}</small></div><span class="friend-status${r.ready?" ready":""}">${a}</span></div>`}z0&&(z0.innerHTML=e),Ve(N_,`${On.length} companions · ${n} ready`),clearTimeout(ko),Si.classList.remove("armed"),Si.innerHTML=`${Re("reset")} Reset farm`}function Vu(i=!1){if(!Ya)return;let t=0;for(const r of Ur)t+=D.inventory[r]||0;for(const r of oc)t+=D.inventory[r]||0;t+=Nu();const e=rc(),n=(D.seeds.wheat||0)+(D.seeds.carrot||0)+(D.seeds.pumpkin||0);let s="";for(const r of zd){const a=r.get()||0,c=r.display?r.display():a,l=["inv-slot","kind-"+r.kind,a>0?"has":"empty",r.kind==="fish"?"rarity-"+r.rarity:"",r.kind==="seed"&&D.tool===r.tool?"active":"",r.kind==="tool"&&D.tool===r.tool?"active":"",r.tone?"tone-"+r.tone:""].filter(Boolean).join(" ");s+=`<button class="${l}" type="button" data-inv="${r.key}" aria-label="${$n(r.name)}: ${$n(String(c))}" title="${$n(r.tip())}"><span class="inv-slot-icon"><svg><use href="#i-${r.icon}"/></svg></span><span class="inv-slot-name">${$n(r.short||r.name)}</span><span class="inv-slot-count">${$n(String(c))}</span></button>`}const o=`${s}|${t}|${e}|${n}|${D.water}|${ai()}`;!i&&o===k0||(k0=o,Ya.innerHTML=s,Ve(B_,`16 slots · ${t} item${t===1?"":"s"}`),Ve(G_,e),Ve(H_,`Seeds: ${n} · Water: ${D.water}/${ai()}`))}function sf(){return window.innerWidth<500||window.innerHeight<=600&&window.innerWidth>window.innerHeight}function uc(i){Ws=!!i,wr&&(wr.classList.toggle("collapsed",Ws),ru?.setAttribute("aria-expanded",String(!Ws)),document.body.classList.toggle("satchel-open",!Ws))}function Wu(i){Hd.classList.toggle("collapsed",i),Vd?.setAttribute("aria-expanded",String(!i)),document.body.classList.toggle("quest-open",!i),wr&&(i?wr.classList.remove("panel-away"):sf()&&(Ws||uc(!0),wr.classList.add("panel-away")))}function of(i){uc(!Ws),Jt.uiClick()}function Jo(i=!1){eo(i),ja(),Br(),Vu(!0),jd(),Qd(),uu(!0),tf(),ke(),Or(),lc()}function B0(i){let t,e,n=!1;B.swimming&&!Ct.inside?(t="water",e=B.diving?"Diving…":ef()?"Hold to dive":"Hold Space to dive",n=!0):i?(t=i.icon||E0[D.tool],i.action?(e=i.action,n=!0):e=i.status):(t=E0[D.tool],e="Nothing nearby");const s=`${t}|${e}|${n}|${D.tool}`;s!==$o&&($o=s,F0!==t&&(F0=t,T_.innerHTML=Re(t)),Ve(A_,e),qs.classList.toggle("inactive",!n),qs.classList.toggle("pulse",n),qs.setAttribute("aria-label",n?e:"Interact"))}function ys(i){if(!i){Io!==""&&(Io="",Vs.classList.remove("visible"));return}const t=i.action?`<kbd>E</kbd> ${$n(i.action)}`:"",e=`${i.name}|${i.status}|${t}`;e!==Io&&(Io=e,Ve(M_,i.name),Ve(w_,i.status),b_.innerHTML=t,Vs.classList.toggle("no-action",!i.action)),Vs.classList.add("visible")}const zs=new O;function K_(i){if(!i||!i.pos)return;if(zs.set(i.pos[0],i.pos[1],i.pos[2]).project(rn),zs.z>1||zs.z<-1||Math.abs(zs.x)>1.08||Math.abs(zs.y)>1.12){Vs.classList.remove("visible");return}Vs.classList.add("visible");const t=window.innerWidth,e=window.innerHeight,n=t<=760,s=(zs.x*.5+.5)*t,o=(-zs.y*.5+.5)*e,r=n?Te(s,t*.48,t*.52):Te(s,118,t-118),a=n&&e>t,c=a?110:150,l=a?252:150,u=Te(o,Math.min(c,e*.3),Math.max(c,e-l));Vs.style.left=`${Math.round(r)}px`,Vs.style.top=`${Math.round(u)}px`}function rf(){const i=!Ct.inside&&D.tool==="fishing"?"pond":null;return Ct.findFocus(B,i)}function ci(){if(B.swimming&&!Ct.inside){Ct.setHoveredPlot(-1),ys(null),B0(null);return}const i=rf();Ct.setHoveredPlot(i&&i.type==="plot"?i.plot.id:-1);const t=af(i);ys(t),K_(t),B0(t)}function jo(){Ct.setHoveredPlot(-1),ys(null)}function J_(){return{v:1,state:{day:D.day,time:D.time,coins:D.coins,xp:D.xp,level:D.level,seeds:{...D.seeds},inventory:{...D.inventory},fish:{...D.fish},water:D.water,upgrades:{...D.upgrades},animalCare:Object.fromEntries(On.map(i=>{const t=ws(i.id);return[i.id,{ready:!!t.ready,t:Math.round((t.t||0)*10)/10}]})),tool:D.tool,daily:{...D.daily},quests:D.quests.map(i=>({...i})),stats:{...D.stats},settings:{...D.settings},player:{x:B.x,z:B.z},inside:!!D.inside,radio:D.radio!==!1,enteredCottage:!!D.enteredCottage,plots:Ct.plots.map(i=>({state:i.state,crop:i.crop,progress:i.progress,moisture:i.moisture}))}}}function so(){try{localStorage.setItem(Du,JSON.stringify(J_())),$s=!0,Bu=!1,Ua=0}catch{}}function Xe(){Bu=!0}const ei={x:0,y:0,run:!1,dive:!1};let ls=0;const Nt={phase:"idle",t:0,dur:0,biteDur:2.2,target:new O,from:new O,reelFrom:new O,fish:null,rippleT:0};let Ys=0;const Xu=new O,j_=new O,Q_=new O;function ty(){const i=D.upgrades.lure?2:1,t=Di.map(s=>({f:s,w:s.weight*(s.rarity==="Rare"||s.rarity==="Legendary"?i:1)})),e=t.reduce((s,o)=>s+o.w,0);let n=Math.random()*e;for(const s of t)if(n-=s.w,n<=0)return s.f;return Di[0]}function Ji(i=!1,t=!0){Nt.phase!=="idle"&&(Nt.phase="idle",Nt.t=0,Nt.fish=null,Ce.setBobber(0,0,0,!1),Ce.hideLine(),i&&(Jt.fishMiss(),t||le("It got away…",{sub:"Wait for the bobber to dip sharply, then reel in quickly.",icon:"fish"})),t||ke())}function ey(){if(Nt.phase!=="idle"||D.tool!=="fishing"||Ct.inside)return;const i=oe.POND,t=i.x-B.x,e=i.z-B.z,n=Math.hypot(t,e)||1,s=(B.x-i.x)/n,o=(B.z-i.z)/n,r=Te(n-(2.15+Math.random()*1.25),1,i.r*.72),a=(Math.random()-.5)*.95;let c=i.x+s*r-o*a,l=i.z+o*r+s*a;const u=Math.hypot(c-i.x,l-i.z);u>i.r*.8&&(c=i.x+(c-i.x)/u*i.r*.8,l=i.z+(l-i.z)/u*i.r*.8),Nt.target.set(c,.105,l),Nt.fish=null,Nt.phase="casting",Nt.t=0,Nt.dur=.62,Nt.rippleT=0,Ys=1,B.faceYaw=Math.atan2(t,e),B.faceTimer=.9;const h=Ce.getRodTip(je==="body",Xu);Nt.from.copy(h),Ce.setBobber(Nt.from.x,Nt.from.y,Nt.from.z,!0),Jt.fishingCast(),ke()}function ny(){Nt.phase==="bite"&&(Nt.fish=ty(),Nt.phase="reeling",Nt.t=0,Nt.dur=.82,Nt.reelFrom.copy(Nt.target),Ys=1,Jt.splash(.75),ke())}function iy(){const i=Nt.fish;if(Ce.setBobber(0,0,0,!1),Ce.hideLine(),i){D.fish[i.id]=(D.fish[i.id]||0)+1,D.stats.fishCaught=(D.stats.fishCaught||0)+1,Ce.playCatch(i,Xu.copy(Nt.target).setY(.28)),Jt.fishCatch(i.rarity);const t=i.rarity==="Rare"||i.rarity==="Legendary";Ct.burst(t?"magic":"water",Nt.target.x,.3,Nt.target.z,{n:t?16:12,spread:.9}),hs(i.xp),Br(),Vu(),un.classList.contains("hidden")||(Jn="",Ki()),le(`${i.name} caught!`,{sub:`${i.rarity} · ${i.size} · +${i.xp} XP · sells for ${i.sell} coins`,icon:"fish",tone:t?"gold":""}),Xe()}Nt.phase="idle",Nt.t=0,Nt.fish=null,Ys=1,ke(),ci()}function sy(i,t){if(Ys=ps(Ys,0,6,i),Nt.phase==="idle"){Ce.hideLine(),Ce.bobber.visible&&Ce.setBobber(0,0,0,!1);return}if(Ct.inside||B.swimming||D.tool!=="fishing"||Math.hypot(B.x-oe.POND.x,B.z-oe.POND.z)>oe.POND.r+2.35){Ji(!1,!0);return}const e=Nt.phase;Nt.t+=i;const n=Ce.getRodTip(je==="body",Xu),s=j_;if(e==="casting"){const o=Te(Nt.t/Nt.dur,0,1);s.lerpVectors(Nt.from,Nt.target,o),s.y=n_(Nt.from.y,.105,o)+Math.sin(o*Math.PI)*1.05,Ce.setBobber(s.x,s.y,s.z,!0),Ce.updateLine(n,s,.02,t),o>=1&&(Nt.phase="waiting",Nt.t=0,Nt.dur=1.8+Math.random()*2.6,Nt.rippleT=0,Jt.splash(.55),Ce.spawnRipple(Nt.target.x,Nt.target.z,.95,1.45),Ce.setBobber(Nt.target.x,.105,Nt.target.z,!0),ke());return}if(e==="waiting"){Nt.rippleT-=i;const o=Math.max(0,(Nt.t-(Nt.dur-.7))/.7),r=o>0?Math.sin(t*22)*.014*o:0;s.set(Nt.target.x+Math.sin(t*1.7)*.015,.105+Math.sin(t*2.5)*.014+r,Nt.target.z+Math.cos(t*1.3)*.015),Ce.setBobber(s.x,s.y,s.z,!0),Ce.updateLine(n,s,.4,t),Nt.rippleT<=0&&(Nt.rippleT=.9+Math.random()*.7,Ce.spawnRipple(Nt.target.x,Nt.target.z,.42,1)),Nt.t>=Nt.dur&&(Nt.phase="bite",Nt.t=0,Nt.dur=Nt.biteDur,Ys=1,Jt.fishBite(),Ce.spawnRipple(Nt.target.x,Nt.target.z,1.25,1),le("A fish is biting!",{sub:De("Press E now to reel it in!","Tap the action button to reel it in!"),icon:"fish",tone:"gold"}),ke());return}if(e==="bite"){s.set(Nt.target.x+Math.sin(t*24)*.045,.09-Math.abs(Math.sin(t*16))*.075,Nt.target.z+Math.cos(t*21)*.045),Ce.setBobber(s.x,s.y,s.z,!0),Ce.updateLine(n,s,.12,t),Nt.rippleT-=i,Nt.rippleT<=0&&(Nt.rippleT=.22,Ce.spawnRipple(Nt.target.x,Nt.target.z,.9+Math.random()*.35,.9)),Nt.t>=Nt.dur&&(Ji(!0,!1),ci());return}if(e==="reeling"){const o=Te(Nt.t/Nt.dur,0,1),r=Nt.target.x-B.x,a=Nt.target.z-B.z,c=Math.hypot(r,a)||1,l=B.x+r/c*.85,u=B.z+a/c*.85,h=B.y+.75;s.lerpVectors(Nt.reelFrom,Q_.set(l,h,u),o),s.y+=Math.sin(o*Math.PI)*.35,Ce.setBobber(s.x,s.y,s.z,!0),Ce.updateLine(n,s,.05*(1-o),t),o>=1&&iy()}}function af(i){if(!i)return null;const t=D.tool;if(i.type==="interior"){const n=i.spot,s=n.pos||[n.x,1.3,n.z];switch(n.id){case"bed":return{name:n.name,status:D.time>=20||D.time<5?"Soft and warm · lamps glowing":"Fresh sheets & a patchwork quilt",action:"Sleep until morning",icon:"moon",pos:s,usable:!0};case"fire":return{name:n.name,status:"A cozy crackling fire",action:"Warm up by the hearth",icon:"flame",pos:s,usable:!0};case"radio":return{name:n.name,status:D.radio?"Playing a gentle tune":"Switched off",action:D.radio?"Switch off the radio":"Switch on the radio",icon:"radio",pos:s,usable:!0};case"door":return{name:n.name,status:"Back to the farmyard",action:"Step outside",icon:"home",pos:s,usable:!0};case"kettle":return{name:n.name,status:"Steaming gently on the stove",action:"Pour a warm cup",icon:"cup",pos:s,usable:!0};case"shelf":return{name:n.name,status:"Journals, almanacs & pond notes",action:"Open farm journal",icon:"book",pos:s,usable:!0};default:return{name:n.name,status:"A cozy corner of home",action:"Take a look",icon:"home",pos:s,usable:!0}}}if(i.type==="animal"){const n=i.animal,s=n.def,o=ri[s.product],r=ws(s.id),a=s.type==="sheep"?1.52:s.type==="duck"?1.02:1.24,c=[n.x,n.y+a,n.z],l=`${s.name} the ${s.kind}`;return r.ready?{name:l,status:`Ready to share ${o.name.toLowerCase()}`,action:`Collect ${o.name.toLowerCase()}`,icon:o.icon,pos:c,usable:!0}:{name:l,status:`Resting · ${Math.max(1,Math.ceil(r.t))}s until ${o.name.toLowerCase()}`,action:"Give a cuddle",icon:"paw",pos:c,usable:!0}}if(i.type==="plot"){const n=i.plot,s=[n.x,1.15,n.z];if(n.state==="wild")return t==="hoe"?{name:"Wild meadow bed",status:"Overgrown",action:"Till soil",icon:"hoe",pos:s,usable:!0}:{name:"Wild meadow bed",status:"Needs tilling",action:"",icon:"hoe",pos:s,blocked:"needHoe"};if(!n.crop){if(t==="hoe")return{name:"Soft tilled soil",status:"Ready to sow",action:"",icon:"hoe",pos:s,blocked:"readyToSow"};if(t==="water")return{name:"Soft tilled soil",status:"Nothing planted yet",action:"",icon:"water",pos:s,blocked:"nothingPlanted"};const l=Ue[t],u=D.seeds[t]||0;return u>0?{name:"Soft tilled soil",status:`${l.name} · ${u} seeds left`,action:`Sow ${l.name}`,icon:t,pos:s,usable:!0}:{name:"Soft tilled soil",status:`Out of ${l.name} seeds`,action:"",icon:t,pos:s,blocked:"noSeeds",seed:t}}const o=Ue[n.crop];if(n.progress>=1)return{name:`${o.name} · ripe`,status:"Ready to harvest",action:"Harvest",icon:n.crop,pos:[n.x,1.5,n.z],usable:!0};const r=Math.floor(n.progress*100),a=n.moisture>.45?"Watered":n.moisture>.08?"Damp":"Thirsty",c=[n.x,1.25,n.z];return t==="water"?D.water<=0?{name:o.name,status:`${a} · can empty`,action:"",icon:"water",pos:c,blocked:"canEmpty"}:n.moisture>.82?{name:o.name,status:`${a} · ${r}% grown`,action:"",icon:"water",pos:c,blocked:"alreadyWet"}:{name:o.name,status:`${a} · ${r}% grown`,action:"Water",icon:"water",pos:c,usable:!0}:{name:o.name,status:`${a} · ${r}% grown`,action:"",icon:n.crop,pos:c,blocked:a==="Thirsty"?"thirsty":"growing",pct:r}}const e=i.station;if(e.id==="home")return{name:e.name,status:D.time>=18.5||D.time<5?"Lights are on · door is open":"Blue door · warm & cozy inside",action:"Step inside",icon:"home",pos:[e.x,1.9,e.z],usable:!0};if(e.id==="stand"){const n=rc(),s=n>0?`Your crate: ${n} coins`:"Open for trade";return{name:e.name,status:s,action:"Browse the farm stand",icon:"bag",pos:[e.x,2.1,e.z],usable:!0}}if(e.id==="pond"&&t==="fishing"){const n=[e.x,1.15,e.z];if(Nt.phase==="idle"){const s=Nu();return{name:"Willow Pond",status:`Quiet water · five fish species${s?` · ${s} in crate`:""}`,action:"Cast fishing line",icon:"rod",pos:n,usable:!0}}if(Nt.phase==="casting")return{name:"Willow Pond",status:"Casting the line…",action:"",icon:"rod",pos:n};if(Nt.phase==="waiting")return{name:"Willow Pond",status:"Watching the bobber…",action:"Reel in line",icon:"rod",pos:n,usable:!0};if(Nt.phase==="bite")return{name:"Willow Pond",status:"A fish is biting!",action:"Reel it in!",icon:"fish",pos:n,usable:!0};if(Nt.phase==="reeling")return{name:"Willow Pond",status:"Reeling it in…",action:"",icon:"fish",pos:n}}if(e.id==="well"||e.id==="pond"){const n=D.water>=ai(),s=e.id==="well"?"Old Stone Well":"Willow Pond",o=[e.x,e.id==="well"?1.95:1.1,e.z],r=e.id==="pond"&&t!=="fishing"?" · hold rod (6) to fish":"";return n?{name:s,status:`Can is full · ${D.water}/${ai()}${r}`,action:"",icon:"water",pos:o,blocked:"canFull"}:{name:s,status:`Refill can · ${D.water}/${ai()}${r}`,action:e.id==="well"?"Refill watering can":"Fill at the pond",icon:"water",pos:o,usable:!0}}return null}function oy(i){if(i)switch(Jt.nope(),i.blocked){case"needHoe":le("Use the hoe to till",{sub:De("Press 1 to hold the hoe, then press E on a wild bed.","Tap the hoe in the hotbar, then tap the action button on a wild bed."),icon:"hoe"});break;case"readyToSow":le("Pick a seed first",{sub:De("Press 3, 4 or 5 to hold seeds, then press E on this bed.","Pick a seed in the hotbar, then tap the action button on this bed."),icon:"seed"});break;case"nothingPlanted":le("Nothing planted yet",{sub:De("Pick a seed (3–5) and press E on this soft soil.","Pick a seed in the hotbar and tap the action button on this soft soil."),icon:"seed"});break;case"noSeeds":{const t=Ue[i.seed];le(`No ${t.name} seeds left`,{sub:"Buy a seed pack at the farm stand.",icon:i.seed});break}case"canEmpty":le("Watering can is empty",{sub:"Refill it at the old well or the pond.",icon:"water"});break;case"alreadyWet":le("Already nicely watered",{sub:"It will keep growing — come back when it is ripe.",icon:"water"});break;case"thirsty":le("This crop is thirsty",{sub:De("Press 2 for the watering can, then press E to water it.","Pick the watering can, then tap the action button to water it."),icon:"water"});break;case"growing":le("Still growing…",{sub:`It is ${i.pct||0}% grown. Keep it watered and be patient.`,icon:"leaf"});break;case"canFull":le("Your watering can is full",{sub:"Plenty of water for the garden.",icon:"water"});break}}function ry(i,t){if(!i||!t||!i.usable)return;Ri=Ud;const e=(n,s)=>{B.faceYaw=Math.atan2(n-B.x,s-B.z),B.faceTimer=.6};if(t.type==="interior"){const n=t.spot.id;if(n==="bed"){Ji(!1,!0),hf();return}if(n==="fire"){Jt.hearth(),Ct.burst("magic",-3.4,.95,oe.INTERIOR.z+.4,{n:6,spread:.5});const s=["The hearth crackles and fills the room with golden warmth.","A log shifts in the grate — the cottage feels like a hug.","Toasty toes, warm hands, and nowhere else to be."];le("Warmed by the hearth",{sub:s[Math.floor(Math.random()*s.length)],icon:"flame",tone:"gold"});return}if(n==="radio"){D.radio=!D.radio,Ct.setRadio(D.radio),Jt.radio(D.radio),Xe(),le(D.radio?"Radio switched on":"Radio switched off",{sub:D.radio?"A soft little tune floats around the cottage.":"Quiet again — just the fire and the kettle.",icon:"radio"}),ci();return}if(n==="door"){Z_();return}if(n==="kettle"){Jt.tea();const s=["Chamomile and honey — the perfect cup for a farm morning.","A warm cup curls steam into the air. Take a slow sip.","Kettle tea tastes better when the fire is crackling."];le("A warm cup of tea",{sub:s[Math.floor(Math.random()*s.length)],icon:"cup"});return}if(n==="shelf"){Nr(),Gu("journal");return}return}if(t.type==="animal"){const n=t.animal,s=n.def,o=ri[s.product],r=ws(s.id);if(r.ready)r.ready=!1,r.t=a_(s.product),D.inventory[s.product]=(D.inventory[s.product]||0)+1,D.stats.goodies=(D.stats.goodies||0)+1,Ct.setAnimalReady(s.id,!1),Ct.hopAnimal(s.id),Ct.burst("magic",n.x,n.y+.85,n.z,{n:11,spread:.55}),Jt.goodie(s.product),e(n.x,n.z),hs(o_[s.product]||2),ke(),Xe(),un.classList.contains("hidden")||(Jn="",Ki()),le(`+1 ${o.name}`,{sub:`From ${s.name} the ${s.kind.toLowerCase()} · tucked into your crate`,icon:o.icon,tone:"gold"});else{Ct.hopAnimal(s.id),Ct.burst("magic",n.x,n.y+.7,n.z,{n:5,spread:.35}),Jt.pet(s.type),e(n.x,n.z);const a={chicken:[`${s.name} fluffs up with a happy little cluck.`,"A soft warm featherball."],sheep:[`${s.name} leans right into the cuddle.`,"Woolly, warm and content."],duck:[`${s.name} gives a cheerful little quack.`,"A splash of joy from the pond."]}[s.type]||[`${s.name} enjoys the company.`,"A gentle moment on the farm."];le(`${s.name} says hello`,{sub:a[0],icon:"paw"})}return}if(t.type==="plot"){const n=t.plot;if(n.state==="wild"&&D.tool==="hoe"){n.state="tilled",n.crop=null,n.progress=0,n.moisture=0,n.popT=0,Ct.refreshPlot(n,!0),Jt.hoe(),Ct.burst("soil",n.x,.22,n.z,{n:13,spread:1.5}),D.stats.tilled+=1,e(n.x,n.z),Ta("till",1),hs(2),ke(),Xe(),le("Bed tilled",{sub:De("Pick a seed (3–5) and press E to sow it.","Pick a seed in the hotbar, then tap the action button to sow it."),icon:"hoe"});return}if(n.state==="tilled"&&!n.crop&&Ue[D.tool]&&(D.seeds[D.tool]||0)>0){const s=D.tool,o=Ue[s];D.seeds[s]-=1,n.crop=s,n.progress=0,n.moisture=.12,Ct.refreshPlot(n,!0),Jt.plant(),Ct.burst("leaf",n.x,.32,n.z,{n:8,spread:1.1}),D.stats.planted+=1,e(n.x,n.z),Br(),Ta("sow",1),hs(3),ke(),Xe(),le(`${o.name} sown`,{sub:De("Select the watering can (2) and press E to water it.","Pick the watering can and tap the action button to water it."),icon:s});return}if(n.crop&&n.progress>=1){const s=n.crop,o=Ue[s],r=1+(D.upgrades.basket?1:0);D.inventory[s]=(D.inventory[s]||0)+r,D.stats.harvested+=r,n.crop=null,n.progress=0,n.moisture=0,n.state="tilled",Ct.refreshPlot(n,!0),Jt.harvest(s),Ct.burst("harvest",n.x,1,n.z,{n:18,spread:1.4}),e(n.x,n.z),Ta("harvest",r),hs(o.xp),ke(),Xe(),un.classList.contains("hidden")||(Jn="",Ki()),le(`+${r} ${o.name}`,{sub:`+${o.xp} XP · tucked into your crate`,icon:s,tone:"gold"});return}if(n.crop&&n.progress<1&&D.tool==="water"&&D.water>0&&n.moisture<=.82){D.water-=1,n.moisture=1,Jt.water(),Ct.burst("water",n.x,.9,n.z,{n:16,spread:1.3}),D.stats.watered+=1,e(n.x,n.z),Ta("water",1),hs(1),ja(),ke(),Xe();return}}else if(t.type==="station"){const n=t.station;if(n.id==="home"){Y_();return}if(n.id==="stand"){hy();return}if(n.id==="pond"&&D.tool==="fishing"){if(Nt.phase==="idle"){ey();return}if(Nt.phase==="bite"){ny();return}if(Nt.phase==="waiting"){Ji(!1,!0),Jt.splash(.32),le("Line reeled in",{sub:"Cast again whenever the water calls.",icon:"rod"}),ke();return}return}if(n.id==="well"||n.id==="pond"){D.water=ai(),Jt.refill();const s=n.id==="pond"?B.x+Math.sin(B.heading)*.5:n.x,o=n.id==="pond"?B.z+Math.cos(B.heading)*.5:n.z;Ct.burst("water",s,1,o,{n:14,spread:1.1}),ja(),ke(),Xe(),le("Watering can refilled",{sub:`${D.water}/${ai()} splashes ready${n.id==="pond"?" from Willow Pond":""}`,icon:"water"});return}}}function qu(){if(ye!=="playing"||bs()||B.swimming&&!Ct.inside||gs>.001)return;const i=rf(),t=af(i);t&&t.usable?ry(t,i):t&&t.blocked&&(gs=.55,oy(t)),ci()}function Ta(i,t){if(!t)return;D.daily[i]=(D.daily[i]||0)+t;let e=!1;for(const n of D.quests)n.claimed||(D.daily[n.type]||0)>=n.target&&(n.claimed=!0,e=!0,D.coins+=n.reward,D.stats.earned+=n.reward,Jt.questDone(),le("Little list complete!",{sub:`${n.label} · +${n.reward} coins`,icon:"check",tone:"gold"}),hs(5));tf(),e&&(eo(!0),ke(),Xe())}function hs(i){D.xp+=i;let t=!1;for(;D.xp>=qa(D.level)&&(D.xp-=qa(D.level),D.level+=1,t=!0,!(D.level>999)););t&&(Jt.levelUp(),le(`Farm level ${D.level}!`,{sub:"Your little homestead is flourishing.",icon:"sparkle",tone:"gold"}),Ct.burst("magic",B.x,1.2,B.z,{n:18,spread:1.2})),Qd(),Xe()}function zr(i){!fs.includes(i)||D.tool===i||(D.tool==="fishing"&&i!=="fishing"&&Ji(!1,!0),D.tool=i,jd(),Jt.uiClick(),ke(),$o="",Xe(),ye==="playing"&&!bs()&&ci())}function hu(i){const t=fs.indexOf(D.tool);zr(fs[(t+i+fs.length)%fs.length])}function ay(i){const t=Ue[i];if(t){if(D.coins<t.seedCost){Jt.nope(),le("Not enough coins yet",{sub:`${t.name} seeds cost ${t.seedCost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.seedCost,D.seeds[i]=(D.seeds[i]||0)+t.seedPack,Jt.purchase(),Jn="",eo(!0),Br(),Ki(),ke(),Xe(),le(`+${t.seedPack} ${t.name} seeds`,{sub:`-${t.seedCost} coins · ready to sow`,icon:i})}}function cy(i){const t=Nd.find(s=>s.id===i);if(!t)return;const e=D.upgrades[i]||0;if(e>=t.maxLevel)return;const n=t.cost(e);if(D.coins<n){Jt.nope(),le("Not enough coins yet",{sub:`${t.name} costs ${n} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=n,D.upgrades[i]=e+1,Jt.purchase(),i==="can"&&(D.water=ai()),Jn="",eo(!0),ja(),Ki(),ke(),Xe(),le(`${t.name} acquired`,{sub:t.desc,icon:t.icon,tone:"gold"})}function ly(i){const t=kd.find(n=>n.id===i);if(!t)return;if(t.upgrade){const n=D.upgrades[t.id]||0;if(n>=t.maxLevel)return;if(D.coins<t.cost){Jt.nope(),le("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.cost,D.upgrades[t.id]=n+1,Jt.purchase(),Jn="",eo(!0),Ki(),Xe(),le(`${t.name} ready`,{sub:t.desc,icon:t.icon,tone:"gold"});return}const e=On.filter(n=>!(D.animals[n.id]&&D.animals[n.id].ready));if(!e.length){Jt.nope(),le("Everyone is already ready",{sub:"Save your coins — your friends still have goodies to share.",icon:"paw"});return}if(D.coins<t.cost){Jt.nope(),le("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.cost,Jt.purchase();for(const n of On){const s=ws(n.id);if(s.ready)continue;s.ready=!0,s.t=0,Ct.setAnimalReady(n.id,!0);const o=Ct.animals.find(r=>r.def.id===n.id);o&&(Ct.hopAnimal(n.id),Ct.burst("magic",o.x,o.y+.9,o.z,{n:8,spread:.5}))}Jn="",eo(!0),Ki(),ke(),Xe(),le("Treats shared!",{sub:`${e.length} friend${e.length===1?"":"s"} now have goodies ready.`,icon:t.icon,tone:"gold"})}function uy(){const i=rc();if(i<=0){Jt.nope();return}let t=0;for(const e of Ur)t+=D.inventory[e]||0,D.inventory[e]=0;for(const e of oc)t+=D.inventory[e]||0,D.inventory[e]=0;for(const e of Di)t+=D.fish&&D.fish[e.id]||0,D.fish&&(D.fish[e.id]=0);D.coins+=i,D.stats.earned+=i,D.stats.sold+=t,Jt.coins(Math.min(8,Math.max(2,Math.round(t/2)))),Jn="",eo(!0),Br(),Ki(),hs(4),ke(),Xe(),le("Market day!",{sub:`+${i} coins from ${t} item${t===1?"":"s"}`,icon:"coin",tone:"gold"})}function ji(i,t=!1){!i||i.classList.contains("hidden")||(i.classList.add("hidden"),i===Mn&&(clearTimeout(ko),Si.classList.remove("armed"),Si.innerHTML=`${Re("reset")} Reset farm`),t&&Jt.uiClick(),Xe())}function cf(){un.classList.contains("hidden")?Mn.classList.contains("hidden")||ji(Mn,!0):ji(un,!0)}function Nr(){ye!=="playing"||Be||Ln||(un.classList.contains("hidden")||ji(un,!1),nf(),Gu("settings"),Mn.classList.remove("hidden"),Jt.uiOpen(),jo(),ys(null),Je.clear(),oo())}function hy(){ye!=="playing"||Be||Ln||(Jn="",Ki(),Kd(Zd),un.classList.remove("hidden"),Jt.uiOpen(),jo(),ys(null),Je.clear(),oo())}function lf(i){oi=Od(i),yn.setPixelRatio(Math.min(window.devicePixelRatio||1,oi.pixelRatio)),yn.setSize(window.innerWidth,window.innerHeight,!1);const t=Ct.sun;t.castShadow=!!oi.shadows;const e=oi.shadowSize||2048;t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),yn.shadowMap.needsUpdate=!0}function uf(){const i=window.innerWidth,t=window.innerHeight;rn.aspect=i/t,rn.updateProjectionMatrix(),yn.setPixelRatio(Math.min(window.devicePixelRatio||1,oi.pixelRatio)),yn.setSize(i,t,!1)}let Ms=-999;function Qi(i=!1){const t=ye==="title"?8.2:D.time;!i&&Math.abs(t-Ms)<.004||(Ms=t,Ct.applyTime(t))}function dy(){clearTimeout(ko),Hu();for(const t of Qa)clearTimeout(t);Qa.length=0;const i={...D.settings};try{localStorage.removeItem(Du)}catch{}D=ku(),D.settings=i,je=D.settings.view==="third"?"third":"body",Fr=!1,Yd(),Fd(),Ct.setInterior(!1),Ct.setRadio(!0),Ji(!1,!0),Ce.reset(),B.x=oe.START.x,B.z=oe.START.z,B.vx=0,B.vz=0,B.speed=0,B.faceTimer=0,B.swimming=!1,B.sink=0,Qs=!1,fi=0,to(),au=!1,uc(ju||window.innerWidth<=760||window.innerHeight<=560),B.heading=Math.PI,Ct.resolve(B,.42),B.y=Ct.heightAt(B.x,B.z),Xt.yaw=0,Xt.pitch=je==="body"?.06:.32,Xt.dist=8.4,Xt.tx=B.x,Xt.tz=B.z,Xt.ty=B.y+(je==="body"?Gr:1.35),He.root.position.set(B.x,B.y,B.z),He.root.rotation.y=B.heading,Ri=0,gs=0,ls=0,An=0,di=0,Be=!1,Mi.classList.remove("show"),Mi.setAttribute("aria-hidden","true"),wi={key:"",pct:-1,weather:""},Ka="",Ja="",Jn="",Io="",$o="",cc(),Jo(),ye==="playing"&&(Hr(),ci()),Ms=-999,Qi(!0),so(),$s=!0,lc(),le("A fresh farm awaits",{sub:"Day 1 · clear skies and a pocketful of seeds.",icon:"leaf",tone:"gold"})}const Qa=[];function hf(){if(Be||Ln||ye!=="playing")return;Be=!0,Ji(!1,!0),B.vx=0,B.vz=0,B.speed=0,jo(),ys(null);const i=D.time%24;Ve(O_,i>=19||i<5?"Sweet dreams…":"A cozy nap until morning…"),Mi.classList.add("show"),Mi.setAttribute("aria-hidden","false"),Jt.uiOpen(),Qa.push(setTimeout(()=>{if(ye!=="playing"){Be=!1,Mi.classList.remove("show"),Mi.setAttribute("aria-hidden","true");return}fy()},1150)),Qa.push(setTimeout(()=>{Mi.classList.remove("show"),Mi.setAttribute("aria-hidden","true"),Be=!1,ye==="playing"&&(le(`Day ${D.day} · ${zu()}`,{sub:"A fresh morning. The farm is waking up.",icon:"sun",tone:"gold"}),ci())},2350))}function fy(){D.day+=1,D.time=6.5,D.water=ai();for(const i of Ct.plots)if(i.crop&&i.progress<1){i.moisture=Math.min(1,Math.max(i.moisture,.35)+.45);const t=i.progress;i.progress=Math.min(1,i.progress+.12),t<1&&i.progress>=1&&ff(i,!0)}for(const i of On){const t=ws(i.id);t.ready=!0,t.t=0,Ct.setAnimalReady(i.id,!0)}D.daily={till:0,sow:0,water:0,harvest:0},D.quests=Xa(D.day),wi={key:"",pct:-1,weather:""},Qi(!0),Jo(),so(),Jt.uiOpen()}const Xt={yaw:0,pitch:.3,dist:8.4,tx:B.x,ty:1.35,tz:B.z},G0={t:0},Gr=1.57;function df(i,t=!1){const e=t?1:1-Math.exp(-14*i);if(Xt.tx+=(B.x-Xt.tx)*e,Xt.tz+=(B.z-Xt.tz)*e,je==="body"){const l=Math.sin(di*2)*.018*Math.min(1,An),u=B.y+Gr+l;Xt.ty+=(u-Xt.ty)*(t?1:1-Math.exp(-20*i));const h=Math.cos(Xt.pitch),d=Math.sin(Xt.pitch);rn.position.set(Xt.tx,Xt.ty,Xt.tz),rn.lookAt(Xt.tx-Math.sin(Xt.yaw)*h,Xt.ty-d,Xt.tz-Math.cos(Xt.yaw)*h),rn.updateMatrixWorld(!0);return}Xt.ty+=(B.y+1.35-Xt.ty)*e;const n=Math.cos(Xt.pitch),s=Math.sin(Xt.pitch),o=Ct.inside?Math.min(Xt.dist,4.2):Xt.dist;let r=Xt.tx+Math.sin(Xt.yaw)*n*o,a=Xt.tz+Math.cos(Xt.yaw)*n*o,c=Xt.ty+s*o;if(Ct.inside){const l=oe.INTERIOR;r=Te(r,l.minX+.26,l.maxX-.26),a=Te(a,l.minZ+.26,l.maxZ-.26),c=Te(c,l.floorY+.42,l.floorY+2.82)}else{const l=Ct.heightAt(r,a)+.5;c<l&&(c=l)}rn.position.set(r,c,a),rn.lookAt(Xt.tx,Xt.ty,Xt.tz),rn.updateMatrixWorld(!0)}function Hr(){Xt.tx=B.x,Xt.tz=B.z,Xt.ty=B.y+(je==="body"?Gr:1.35),df(0,!0)}function $u(i){G0.t+=i;const t=G0.t,e=-3.1+Math.sin(t*.07)*.45,n=-2.2+Math.cos(t*.06)*.35;rn.position.set(1.7+Math.sin(t*.11)*.9,6.7+Math.sin(t*.19)*.2,21.6+Math.cos(t*.09)*.7),rn.lookAt(e,1.55,n)}function py(i){if(D.time+=i*i_,D.time>=24){D.time=24,uu(),hf();return}uu()}function ff(i,t=!1){t||(Ct.burst("magic",i.x,1.25,i.z,{n:10,spread:1}),le(`${Ue[i.crop].name} is ready!`,{sub:De("Head over and press E to harvest it.","Head over and tap the action button to harvest it."),icon:i.crop,tone:"gold"}),ke())}function my(i){for(const t of Ct.plots)if(t.moisture>0&&(t.moisture=Math.max(0,t.moisture-i/78)),t.crop&&t.progress<1&&t.moisture>.05){const e=t.progress;t.progress=Math.min(1,t.progress+i/Ue[t.crop].growTime),e<1&&t.progress>=1&&ff(t)}}function gy(i){const t=D.upgrades.cozy?1.3:1;for(const e of On){const n=ws(e.id);if(n.ready||(n.t-=i*t,n.t>0))continue;n.t=0,n.ready=!0,Ct.setAnimalReady(e.id,!0);const s=Ct.animals.find(o=>o.def.id===e.id);s&&(Ct.hopAnimal(e.id),Ct.burst("magic",s.x,s.y+.9,s.z,{n:8,spread:.5}),Math.hypot(B.x-s.x,B.z-s.z)<12&&le(`${e.name} has something for you`,{sub:`Fresh ${ri[e.product].name.toLowerCase()} is ready to collect.`,icon:ri[e.product].icon,tone:"gold"})),ke()}}function xy(){let i=0,t=0;(Je.has("KeyD")||Je.has("ArrowRight"))&&(i+=1),(Je.has("KeyA")||Je.has("ArrowLeft"))&&(i-=1),(Je.has("KeyW")||Je.has("ArrowUp"))&&(t+=1),(Je.has("KeyS")||Je.has("ArrowDown"))&&(t-=1),Ge.active&&(i+=Ge.x,t-=Ge.y),i+=ei.x,t-=ei.y;const e=Math.hypot(i,t);return e>1&&(i/=e,t/=e),{ix:i,iz:t,mag:Math.min(1,e)}}function vy(i,t,e){const n=He,s=B.speed||0,o=s>.25,r=o?Te(s/4,0,1.12)*(.78+e*.32):0;An=ps(An,r,11,i),o&&(di+=i*(7.8+e*3.3));const a=Math.sin(di)*An,c=1-Math.min(1,An*2.2);if(B.swimming){const h=Te((B.dive||0)/1.15,0,1),d=.38+Math.min(1,An)*.42*(1-h*.55),f=Math.sin(di*1.65);n.legs[0].rotation.x=f*.34*(1-h*.45),n.legs[1].rotation.x=-f*.34*(1-h*.45),n.armL.rotation.x=-.92-h*.85+f*d,n.armL.rotation.z=.3-h*.08,n.armR.rotation.x=-.92-h*.85-f*d,n.armR.rotation.z=-.3+h*.08,n.visual.position.y=Math.sin(t*2.2)*.022*Math.min(1,An+.4)*(1-h*.5),n.visual.rotation.x=.14+.2*Math.min(1,An)+h*.95,n.visual.rotation.z=Math.sin(di*.85)*.045*Math.min(1,An)*(1-h*.6),n.head.rotation.y=Math.sin(t*.55)*.12*c,n.head.rotation.x=-.07+h*.3,n.torso.rotation.y=0,n.torso.rotation.z=0;return}n.legs[0].rotation.x=a*.72,n.legs[1].rotation.x=-a*.72;const l=Ri>0?Math.sin((1-Ri/Ud)*Math.PI):0;n.armL.rotation.x=.05-a*.58+l*.5,n.armL.rotation.z=.09;const u=D.tool==="water"?.85:2.1;n.armR.rotation.x=-.24+a*.5-l*u,n.armR.rotation.z=-.07-(D.tool==="water"?l*.22:0),n.visual.position.y=Math.abs(Math.sin(di))*.055*An+Math.sin(t*1.5)*.008*(1-Math.min(1,An*2)),n.visual.rotation.x=.085*e*Math.min(1,An)+l*.07,n.visual.rotation.z=Math.sin(di)*.028*An,n.head.rotation.y=Math.sin(t*.55)*.13*c+Math.sin(t*.27)*.05,n.head.rotation.x=l*.14-.02,n.torso.rotation.y=a*.1,n.torso.rotation.z=Math.sin(di)*.02*An}function _y(i){gs=Math.max(0,gs-i),gs<.001&&(gs=0),Ri=Math.max(0,Ri-i),B.faceTimer=Math.max(0,B.faceTimer-i);const{ix:t,iz:e,mag:n}=xy(),s=!Ct.inside&&Ct.pondInfo(B.x,B.z).inWater,o=!s&&n>.55&&(Je.has("ShiftLeft")||Je.has("ShiftRight")||ei.run),r=s?2.65:(o?6.5:4)*l_(),a=Math.sin(Xt.yaw),c=Math.cos(Xt.yaw),l=-a*e+c*t,u=-c*e-a*t,h=s?n>.04?6.2:4.2:n>.04?13:16;B.vx=ps(B.vx,l*r,h,i),B.vz=ps(B.vz,u*r,h,i),Math.abs(B.vx)<.01&&Math.abs(B.vz)<.01&&(B.vx=0,B.vz=0);const d=B.x,f=B.z;B.x+=B.vx*i,B.z+=B.vz*i,Ct.resolve(B,.42);const g=B.x-d,x=B.z-f,m=i>0?Math.hypot(g,x)/i:0,p=Ct.inside?null:Ct.pondInfo(B.x,B.z),y=!!p&&p.inWater,w=Ct.heightAt(B.x,B.z),v=Ct.waterY,A=v-.93;let P=!1;if(Ct.inside)B.y=w;else if(y){P=p.depth>.85;const M=Je.has("Space")||Je.has("ShiftLeft")||Je.has("ShiftRight")||Je.has("KeyC")||ac||ei.dive;P?(M&&!mr&&B.dive<.05&&(Jt.dive(1),Ct.burst("water",B.x,v+.02,B.z,{n:12,spread:.8})),cs-=i,M&&cs<=0&&(cs=.55+Math.random()*.6,Jt.bubbles(.55+Math.random()*.35),Ct.burst("water",B.x,v-.25,B.z,{n:3,spread:.35})),M||(cs=Math.max(cs,.25)),mr=M):(mr=!1,cs=.3);const b=M&&P,F=b?Math.min(1.9,Math.max(0,A-w-.16)):0;B.dive=ps(B.dive,F,b?2.7:3.6,i),B.dive<.004&&(B.dive=0),B.diving=b||B.dive>.08;const Y=Math.sin(di*1.4)*.032*(.35+Math.min(1,m/2))*(1-Math.min(1,B.dive/1.1));let et=P?A-B.dive+Y:w+Y*.25;et=Math.max(et,w+.1),B.y=Math.abs(et-B.y)<.001?et:ps(B.y,et,P?12:14,i)}else to(),B.y=w;B.sink=0,B.floatY=A,B.speed=m,B.swimming=y;const L=B.y+(je==="body"?Gr:1.35);if(B.submerged=y?Te((v+.045-L)/.62,0,1):0,y!==Qs){const M=y;Qs=y,M?(Jt.splash(.95),Ct.burst("water",B.x,v+.05,B.z,{n:18,spread:1}),fi=0,mr=!1,cs=.3,au||(au=!0,le("A dip in Willow Pond",{sub:De("Paddle with WASD and hold Space to dive. Wade back to the bank to fish.","Paddle with the joystick and hold the gold button to dive. Wade back to the bank to fish."),icon:"water"})),ke()):(Jt.splash(.55),Ct.burst("water",B.x,v+.05,B.z,{n:10,spread:.75}),to(),ke())}if(y){const M=B.submerged>.35;M!==cu&&(M||(Jt.splash(.5),Ct.burst("water",B.x,v+.04,B.z,{n:8,spread:.6})),cu=M)}if(n>.08&&m>.25){B.faceTimer=0;const M=y?9:13;B.heading+=b0(B.heading,Math.atan2(l,u))*(1-Math.exp(-M*i))}else B.faceTimer>0&&(B.heading+=b0(B.heading,B.faceYaw)*(1-Math.exp(-11*i)));if(y){if(m>.45){if(gr=0,fi+=m*i,fi>=.86){fi=0;const M=1-B.submerged*.35;Jt.swim((.86+Math.min(.55,m/5))*M),Ct.burst("water",B.x,v+.08,B.z,{n:5,spread:.55})}}else fi=Math.min(fi,.55),gr+=i,gr>2.4&&(gr=0,Jt.swim(.55,!0));ls=0}else{const M=o?1.8:1.32;if(m>.6){if(ls+=m*i,ls>=M){ls-=M;const b=Ct.surfaceAt(B.x,B.z);Jt.footstep(b,o),o&&b!=="wood"&&b!=="sand"&&Ct.burst("dust",B.x,.08,B.z,{n:1,spread:.28})}}else ls=Math.min(ls,M*.45)}He.root.position.set(B.x,B.y,B.z),He.root.rotation.y=B.heading;const N=y?0:Te((m-4)/2.5,0,1);vy(i,performance.now()/1e3,N)}function yy(i){if(!qi)return;const t=ye==="playing"&&B.swimming&&!Ct.inside,e=t?B.submerged:0,n=t?.34+e*.66:0;Hs=i>0?ps(Hs,n,6,i):n,Hs<.004&&(Hs=0),qi.style.opacity=Hs.toFixed(3),qi.style.setProperty("--submerge",e.toFixed(3)),qi.classList.toggle("under",t&&e>.2)}function My(i,t){const e=ye==="playing"&&D.tool==="lantern"&&!Ct.inside&&!Be,n=Ct.nightFactor||0,s=.94+Math.sin(t*8.3)*.045+Math.sin(t*13.7)*.02,o=e?.65+n*4.1:0;Ia.intensity=ps(Ia.intensity,o,9,i)*s;const r=-Math.sin(Xt.yaw),a=-Math.cos(Xt.yaw);Ia.position.set(B.x+r*.95+Math.cos(Xt.yaw)*.22,B.y+.96,B.z+a*.95-Math.sin(Xt.yaw)*.22),Xn&&D.tool==="lantern"&&(Xn.lanternGlassMat.emissiveIntensity=.55+n*1.15),He.lanternGlassMat&&(He.lanternGlassMat.emissiveIntensity=.65+n*1.2)}function Yu(){if(ye!=="title")return;Hu(),ye="playing";try{Jt.setEnabled(!!D.settings.sound),Jt.setMusicEnabled(!!D.settings.music),Jt.start().catch(()=>{})}catch{}Jt.resume(),Jt.uiOpen(),Fu.classList.add("hidden"),Bd.classList.remove("hidden"),Mn.classList.add("hidden"),un.classList.add("hidden");const i=ju||window.innerWidth<=760||window.innerHeight<=560;Wu(i),uc(i),Mi.classList.remove("show"),Mi.setAttribute("aria-hidden","true"),ms&&ms.classList.remove("show"),Be=!1,je=D.settings.view==="third"?"third":"body",Fr=!!D.enteredCottage,Ct.setInterior(!!D.inside),Ct.setRadio(D.radio!==!1),Nt.phase="idle",Nt.t=0,Nt.fish=null,Ce.reset();const t=oe.INTERIOR;D.inside?(B.x=Te(D.player.x,t.minX+.45,t.maxX-.45),B.z=Te(D.player.z,t.minZ+.45,t.maxZ-.45)):(B.x=D.player.x,B.z=D.player.z),Ct.resolve(B,.42),B.vx=0,B.vz=0,B.speed=0,B.faceTimer=0,to();const e=D.inside?null:Ct.pondInfo(B.x,B.z);B.swimming=!!e&&e.inWater,B.floatY=Ct.waterY-.93,B.y=B.swimming&&e.depth>.85?B.floatY:Ct.heightAt(B.x,B.z),B.sink=0,Qs=B.swimming,fi=0,Hs=0,qi&&(qi.style.opacity="0"),Xt.yaw=D.inside?t.entry.yaw:0,B.heading=Xt.yaw+Math.PI,Xt.pitch=je==="body"?.06:.32,Xt.dist=D.inside?Math.min(8.4,4.2):8.4,Xt.tx=B.x,Xt.tz=B.z,Xt.ty=B.y+(je==="body"?Gr:1.35),He.root.position.set(B.x,B.y,B.z),He.root.rotation.y=B.heading,Ri=0,gs=0,ls=0,An=0,di=0,wi={key:"",pct:-1,weather:""},Jn="",Ka="",Ja="",Io="",$o="",cc(),Ko(),Hr(),Ms=-999,Qi(!0),Jo(),ci();const n=$s;so(),le(n?"Welcome back to ReFarm":"Welcome to ReFarm",{sub:n?D.inside?`Day ${D.day} · home at Rosewood Cottage`:`Day ${D.day} · ${D.coins} coins in your pocket`:"Start by tilling a wild bed with your hoe.",icon:"leaf",tone:"gold"})}function wy(){ye!=="playing"||Ln||(Ji(!1,!0),Ce.hideCatch(),D.player.x=B.x,D.player.z=B.z,ji(un,!1),ji(Mn,!1),so(),Hu(),ye="title",B.swimming=!1,B.sink=0,Qs=!1,fi=0,to(),Ct.setInterior(!1),Ct.setRadio(D.radio!==!1),Bd.classList.add("hidden"),Fu.classList.remove("hidden"),Hs=0,qi&&(qi.style.opacity="0",qi.classList.remove("under")),jo(),ys(null),Ko(),Je.clear(),oo(),Jt.uiClick(),lc(),wi={key:"",pct:-1,weather:""},Ms=-999,Qi(!0),$u(0))}const Je=new Set;window.addEventListener("keydown",i=>{const t=i.target&&i.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;if(i.code==="Escape"){ye==="playing"&&!Be&&!Ln&&(!un.classList.contains("hidden")||!Mn.classList.contains("hidden")?cf():Nr(),i.preventDefault());return}if(ye==="title"){(i.code==="Enter"||i.code==="Space")&&(i.preventDefault(),Yu());return}if(ye!=="playing"||Be||Ln||!un.classList.contains("hidden")||!Mn.classList.contains("hidden"))return;(i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="Space"||i.code==="Tab")&&i.preventDefault();const e=/^(?:Digit|Numpad)([1-9])$/.exec(i.code);if(e){const n=Number(e[1])-1;if(n<fs.length){zr(fs[n]),i.preventDefault();return}}if(i.code==="KeyE"||i.code==="Enter"){i.repeat||qu(),i.preventDefault();return}if(i.code==="KeyI"){i.repeat||of(),i.preventDefault();return}if(i.code==="KeyQ"||i.code==="Tab"){i.repeat||hu(i.shiftKey?-1:1),i.preventDefault();return}if(i.code==="KeyV"){i.repeat||Ou(),i.preventDefault();return}if(i.code==="KeyP"||i.code==="KeyM"){i.repeat||Nr(),i.preventDefault();return}Je.add(i.code)});window.addEventListener("keyup",i=>{Je.delete(i.code)});const Ge={active:!1,id:null,x:0,y:0,cx:0,cy:0,max:32};function pf(i){let t=i.clientX-Ge.cx,e=i.clientY-Ge.cy;const n=Math.hypot(t,e);n>Ge.max&&(t*=Ge.max/n,e*=Ge.max/n),ou.style.transform=`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px)`,Ge.x=t/Ge.max,Ge.y=e/Ge.max}function oo(){Ge.active=!1,Ge.id=null,Ge.x=0,Ge.y=0,ou&&(ou.style.transform="translate(0px, 0px)"),$a&&$a.classList.remove("active")}Xs.addEventListener("pointerdown",i=>{if(ye!=="playing"||bs())return;i.preventDefault(),i.stopPropagation();try{Xs.setPointerCapture(i.pointerId)}catch{}const t=Xs.getBoundingClientRect();Ge.active=!0,Ge.id=i.pointerId,Ge.cx=t.left+t.width/2,Ge.cy=t.top+t.height/2,Ge.max=Math.max(20,t.width*.31),$a.classList.add("active"),pf(i)});Xs.addEventListener("pointermove",i=>{!Ge.active||i.pointerId!==Ge.id||(i.preventDefault(),pf(i))});function Zu(i){Ge.active&&i.pointerId===Ge.id&&oo()}Xs.addEventListener("pointerup",Zu);Xs.addEventListener("pointercancel",Zu);Xs.addEventListener("lostpointercapture",Zu);const Gn=new Map;let pi=null,_s=null;function Ku(){const i=Array.from(Gn.values());return i.length<2?1:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1}function Ju(i){if(Gn.has(i.pointerId))if(Gn.delete(i.pointerId),Gn.size===1){const t=Gn.entries().next().value;pi={id:t[0],x:t[1].x,y:t[1].y},_s=null}else Gn.size===0?(pi=null,_s=null,Zn.classList.remove("dragging")):_s=Ku()}Zn.addEventListener("pointerdown",i=>{if(!(ye!=="playing"||bs())&&!(i.pointerType==="mouse"&&i.button!==0)){try{Zn.setPointerCapture(i.pointerId)}catch{}Gn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Gn.size===1?(pi={id:i.pointerId,x:i.clientX,y:i.clientY},Zn.classList.add("dragging")):Gn.size===2&&(pi=null,_s=Ku())}});Zn.addEventListener("pointermove",i=>{const t=Gn.get(i.pointerId);if(t){if(t.x=i.clientX,t.y=i.clientY,Gn.size===1&&pi&&pi.id===i.pointerId){const e=i.clientX-pi.x,n=i.clientY-pi.y;pi.x=i.clientX,pi.y=i.clientY,Xt.yaw-=e*.0048,je==="body"?Xt.pitch=Te(Xt.pitch+n*.0038,-1,1.12):Xt.pitch=Te(Xt.pitch+n*.0036,.06,.92)}else if(Gn.size===2&&_s){const e=Ku();je!=="body"&&(Xt.dist=Te(Xt.dist*(_s/e),4.6,13)),_s=e}}});Zn.addEventListener("pointerup",Ju);Zn.addEventListener("pointercancel",Ju);Zn.addEventListener("lostpointercapture",i=>{Gn.has(i.pointerId)&&Ju(i)});Zn.addEventListener("wheel",i=>{ye!=="playing"||bs()||(i.preventDefault(),je!=="body"&&(Xt.dist=Te(Xt.dist+i.deltaY*.0045,4.6,13)))},{passive:!1});Zn.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("blur",()=>{Je.clear(),oo(),Gn.clear(),pi=null,_s=null,Zn.classList.remove("dragging")});const Aa={};function by(){ei.x=0,ei.y=0,ei.run=!1,ei.dive=!1;const i=navigator.getGamepads?navigator.getGamepads():null;let t=null;if(i){for(let y=0;y<i.length;y++)if(i[y]&&i[y].connected){t=i[y];break}}if(!t){for(const y in Aa)Aa[y]=!1;return}const e=y=>!!(t.buttons[y]&&t.buttons[y].pressed),n=y=>{const w=e(y),v=!!Aa[y];return Aa[y]=w,w&&!v},s=y=>{const w=Math.abs(y||0);return w<.2?0:Math.sign(y)*((w-.2)/.8)},o=n(0),r=n(1),a=n(3),c=n(4),l=n(5),u=n(9),h=n(12),d=n(13),f=n(14),g=n(15);if(ye==="title"){(o||u)&&Yu();return}if(ye!=="playing"||Be)return;const x=Mn.classList.contains("hidden")?un.classList.contains("hidden")?null:un:Mn;if(x){if(r||u){cf();return}const y=Ii("button:not([disabled])",x).filter(L=>L.getClientRects().length>0),w=y.filter(L=>!L.classList.contains("modal-close")),v=w.length?w:y;if(!v.length)return;let A=v.indexOf(document.activeElement);const P=(d||g?1:0)-(h||f?1:0);if(P){const L=A<0?P>0?0:v.length-1:(A+P+v.length)%v.length;v[L].focus(),Jt.uiClick();return}if(o){const L=v[A>=0?A:0];L&&(L.click(),requestAnimationFrame(()=>{if(!x.classList.contains("hidden")&&!x.contains(document.activeElement)){const N=Ii("button:not([disabled])",x).filter(M=>M.getClientRects().length>0&&!M.classList.contains("modal-close"));N[0]&&N[0].focus()}}))}return}if(Ln)return;o&&qu(),a&&Ou(),(r||u)&&Nr(),c&&hu(-1),l&&hu(1);let m=t.axes[0]||0,p=t.axes[1]||0;e(14)?m=-1:e(15)&&(m=1),e(12)?p=-1:e(13)&&(p=1),ei.x=s(m),ei.y=s(p),ei.run=e(7)||e(6)||e(10)||e(11),ei.dive=e(1)||e(2)||e(5)}const ju=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),Sy=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);(ju||navigator.maxTouchPoints>0&&!Sy)&&document.body.classList.add("touch-ui");window.addEventListener("touchstart",()=>{document.body.classList.contains("touch-ui")||document.body.classList.add("touch-ui")},{passive:!0,once:!0});function Ey(){ye!=="playing"||Be||(Si.classList.contains("armed")?(clearTimeout(ko),ji(Mn,!1),dy()):(Si.classList.add("armed"),Si.innerHTML=`${Re("reset")} ${De("Click again to reset","Tap again to reset")}`,clearTimeout(ko),ko=setTimeout(()=>{Si.classList.remove("armed"),Si.innerHTML=`${Re("reset")} Reset farm`},3e3),Jt.uiClick()))}function Ty(i){if(!["auto","high","low"].includes(i))return;D.settings.quality=i,lf(i),nf(),Jt.uiClick(),Xe();const t={auto:`Graphics: ${oi.label}`,high:"Graphics: High",low:"Graphics: Lite"},e={auto:"Balanced automatically for this device.",high:"Shadows and crisp pixels enabled.",low:"Lighter effects for smoother play."};le(t[i],{sub:e[i],icon:"sparkle"})}Ht("#btn-start").addEventListener("click",()=>Yu());Ii("#hotbar .slot").forEach(i=>i.addEventListener("click",()=>{ye==="playing"&&!bs()&&zr(i.dataset.slot)}));ru&&ru.addEventListener("click",()=>{ye==="playing"&&(of(),!Ws&&sf()&&Wu(!0))});Ya&&Ya.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("[data-inv]"):null;if(!t||ye!=="playing"||bs()||Be)return;const e=zd.find(o=>o.key===t.dataset.inv);if(!e)return;if(e.kind==="seed"){zr(e.tool),le(`${e.name} in hand`,{sub:De("Press 3–5 on a tilled bed and press E to sow.","Tap the action button on a tilled bed to sow."),icon:e.icon});return}if(e.kind==="tool"&&e.tool){zr(e.tool);return}const n=e.get()||0;if(Jt.uiClick(),e.kind==="charm"){le(n>0?"Carved Lucky Lure tucked in your satchel":"Lucky Lure not owned yet",{sub:e.tip()+(n>0?"":" · find it on the farm stand upgrades shelf."),icon:"fish",tone:n>0?"gold":""});return}const s=(e.kind==="fish",e.name);le(`${s} × ${n}`,{sub:e.tip()+(n>0?"":" · nothing in your satchel yet."),icon:e.icon,tone:n>0?"gold":""})});qs.addEventListener("pointerdown",i=>{if(ye==="playing"&&B.swimming&&!Ct.inside){ac=!0;try{qs.setPointerCapture(i.pointerId)}catch{}i.preventDefault()}});["pointerup","pointercancel","pointerleave","lostpointercapture"].forEach(i=>{qs.addEventListener(i,()=>{ac=!1})});qs.addEventListener("click",()=>qu());su.addEventListener("click",()=>{D.settings.sound=!D.settings.sound,Or(),D.settings.sound&&Jt.uiClick(),Xe()});v_.addEventListener("click",()=>{ye==="playing"&&!Be&&!Ln&&Nr()});Gs&&Gs.addEventListener("click",()=>Ou());Vd.addEventListener("click",()=>{Wu(!Hd.classList.contains("collapsed")),Jt.uiClick()});Ii("[data-close]").forEach(i=>i.addEventListener("click",()=>ji(document.getElementById(i.dataset.close),!0)));[un,Mn].forEach(i=>i.addEventListener("pointerdown",t=>{t.target===i&&ji(i,!0)}));F_.addEventListener("click",()=>ji(Mn,!0));k_.addEventListener("click",()=>wy());Si.addEventListener("click",Ey);Xd.addEventListener("click",()=>{D.settings.sound=!D.settings.sound,Or(),D.settings.sound&&Jt.uiClick(),Xe()});qd.addEventListener("click",()=>{D.settings.music=!D.settings.music,Or(),Jt.uiClick(),Xe()});$d.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("button[data-quality]"):null;t&&Ty(t.dataset.quality)});Wd.addEventListener("click",()=>{ye==="playing"&&!Be&&uy()});un.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-shop-tab]");if(e){Kd(e.dataset.shopTab),Jt.uiClick();return}const n=t.closest("[data-buy-seed]");if(n){ay(n.dataset.buySeed);return}const s=t.closest("[data-buy-care]");if(s){ly(s.dataset.buyCare);return}const o=t.closest("[data-buy-upgrade]");o&&cy(o.dataset.buyUpgrade)});Mn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-menu-tab]");e&&(Gu(e.dataset.menuTab),Jt.uiClick())});window.addEventListener("resize",uf);window.addEventListener("orientationchange",()=>setTimeout(uf,120));window.addEventListener("pagehide",()=>{ye==="playing"&&so()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Je.clear(),oo(),ye==="playing"&&so())});Zn.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("ReFarm: WebGL context lost")},!1);let xr=0,Ns=0;function mf(i){requestAnimationFrame(mf),xr||(xr=i);const t=(i-xr)/1e3;if(xr=i,document.hidden)return;const e=Math.min(.05,Math.max(1e-4,t));if(by(),ye==="title"||ye==="loading"){Ns+=e,$u(e),Qi(),Ct.update(e,Ns,{x:0,z:0}),yn.render(js,rn);return}const n=bs(),s=n?0:e;n?(B.vx=0,B.vz=0,B.speed=0,Ri>0&&(Ri=Math.max(0,Ri-e))):(Ns+=e,py(e),Be||(my(e),gy(e),_y(e))),df(e),yy(n||Be?0:e),Ct.updateDoor(e),!n&&!Be&&sy(e,Ns),Ce.update(s,Ns,rn,Ys),!n&&!Be?(ci(),ol+=e,ol>.8&&(ol=0,ke()),Ua+=e,Bu&&Ua>.8&&(Ua=0,so())):(jo(),ys(null)),Qi(),My(n?0:e,Ns),Ct.update(s,Ns,{x:B.x,z:B.z,swimming:!!B.swimming,speed:B.speed}),Jt.update(n?0:e,{hour:(D.time%24+24)%24,pondDist:Math.hypot(B.x-oe.POND.x,B.z-oe.POND.z)}),yn.render(js,rn)}$_(br?br.state:null);Fd();lf(D.settings.quality);je=D.settings.view==="third"?"third":"body";Fr=!!D.enteredCottage;Ct.setInterior(!1);Ct.setRadio(D.radio!==!1);B.x=D.player.x;B.z=D.player.z;if(D.inside){const i=oe.INTERIOR;B.x=Te(B.x,i.minX+.45,i.maxX-.45),B.z=Te(B.z,i.minZ+.45,i.maxZ-.45),B.y=i.floorY}else Ct.resolve(B,.42),B.y=Ct.heightAt(B.x,B.z);B.heading=Math.PI;He.root.position.set(B.x,B.y,B.z);He.root.rotation.y=B.heading;cc();Jo();lc();Ms=-999;Qi(!0);$u(0);yn.render(js,rn);ye="title";xr=0;requestAnimationFrame(mf);requestAnimationFrame(()=>{requestAnimationFrame(()=>{Ro&&Ro.classList.add("done"),Fu.classList.remove("hidden"),setTimeout(()=>{Ro&&Ro.parentNode&&Ro.parentNode.removeChild(Ro)},900)})});
