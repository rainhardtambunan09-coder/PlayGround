(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Bl="180",Of=0,Cu=1,Bf=2,m0=1,g0=2,Oi=3,Wi=0,Fn=1,ke=2,hs=0,Sr=1,Ma=2,Ru=3,Pu=4,Gf=5,Ds=100,Hf=101,Vf=102,Wf=103,Xf=104,qf=200,$f=201,Yf=202,Zf=203,Oc=204,Bc=205,Kf=206,Jf=207,jf=208,Qf=209,td=210,ed=211,nd=212,id=213,sd=214,Gc=0,Hc=1,Vc=2,Ar=3,Wc=4,Xc=5,qc=6,$c=7,Gl=0,rd=1,od=2,fs=0,ad=1,cd=2,ld=3,x0=4,ud=5,hd=6,fd=7,v0=300,Cr=301,Rr=302,wa=303,Yc=304,Ha=306,Pr=1e3,un=1001,Zc=1002,Zn=1003,dd=1004,Ro=1005,oi=1006,Ka=1007,cs=1008,Ci=1009,_0=1010,y0=1011,uo=1012,Hl=1013,Gs=1014,bi=1015,yo=1016,Vl=1017,Wl=1018,ho=1020,M0=35902,w0=35899,b0=1021,S0=1022,mi=1023,fo=1026,po=1027,Xl=1028,ql=1029,E0=1030,$l=1031,Yl=1033,pa=33776,ma=33777,ga=33778,xa=33779,Kc=35840,Jc=35841,jc=35842,Qc=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,cl=37813,ll=37814,ul=37815,hl=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,vl=36494,_l=36495,yl=36283,Ml=36284,wl=36285,bl=36286,pd=3200,md=3201,Zl=0,gd=1,rs="",bn="srgb",Lr="srgb-linear",ba="linear",Ie="srgb",Qs=7680,Lu=519,xd=512,vd=513,_d=514,T0=515,yd=516,Md=517,wd=518,bd=519,Sl=35044,Du=35048,Iu="300 es",Si=2e3,Sa=2001;class kr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ja=Math.PI/180,El=180/Math.PI;function Hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Sd(i,t){return(i%t+t)%t}function ja(i,t,e){return(1-e)*i+e*t}function Mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a;const p=c*f+l*d+u*m+h*v,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const E=Math.sqrt(w),A=Math.atan2(E,p*M);g=Math.sin(g*A)/E,a=Math.sin(a*A)/E}const _=a*M;if(c=c*g+f*_,l=l*g+d*_,u=u*g+m*_,h=h*g+v*_,g===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-a*d,t[e+2]=l*m+u*d+a*f-c*h,t[e+3]=u*m-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new N,Uu=new Jn;class pe{constructor(t,e,n,s,r,o,a,c,l){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],M=s[1],w=s[4],_=s[7],E=s[2],A=s[5],C=s[8];return r[0]=o*v+a*M+c*E,r[3]=o*g+a*w+c*A,r[6]=o*p+a*_+c*C,r[1]=l*v+u*M+h*E,r[4]=l*g+u*w+h*A,r[7]=l*p+u*_+h*C,r[2]=f*v+d*M+m*E,r[5]=f*g+d*w+m*A,r[8]=f*p+d*_+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tc.makeScale(t,e)),this}rotate(t){return this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tc=new pe;function A0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){const i=Ea("canvas");return i.style.display="block",i}const Nu={};function mo(i){i in Nu||(Nu[i]=!0,console.warn(i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const zu=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){const i={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lr]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:zu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:zu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}const Te=Ad();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let tr;class Cd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=Ea("canvas")),tr.width=t.width,tr.height=t.height;const s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rd=0;class Kl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pd=0;const nc=new N;class Tn extends kr{constructor(t=Tn.DEFAULT_IMAGE,e=Tn.DEFAULT_MAPPING,n=un,s=un,r=oi,o=cs,a=mi,c=Ci,l=Tn.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Hi(),this.name="",this.source=new Kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==v0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=v0;Tn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,_=(d+1)/2,E=(p+1)/2,A=(u+f)/4,C=(h+v)/4,U=(m+g)/4;return w>_&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=C/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=U/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=U/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ld extends kr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Tn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hs extends Ld{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class C0 extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dd extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),Lo.subVectors(this.max,Wr),er.subVectors(t.a,Wr),nr.subVectors(t.b,Wr),ir.subVectors(t.c,Wr),ji.subVectors(nr,er),Qi.subVectors(ir,nr),Ms.subVectors(er,ir);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return!ic(e,er,nr,ir,Lo)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,er,nr,ir,Lo))?!1:(Do.crossVectors(ji,Qi),e=[Do.x,Do.y,Do.z],ic(e,er,nr,ir,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ui=[new N,new N,new N,new N,new N,new N,new N,new N],hi=new N,Po=new Xs,er=new N,nr=new N,ir=new N,ji=new N,Qi=new N,Ms=new N,Wr=new N,Lo=new N,Do=new N,ws=new N;function ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);const a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),l=e.dot(ws),u=n.dot(ws);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Id=new Xs,Xr=new N,sc=new N;class qs{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);const e=Xr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(sc)),this.expandByPoint(Xr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ni=new N,rc=new N,Io=new N,ts=new N,oc=new N,Uo=new N,ac=new N;class Jl{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(rc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=ts.dot(this.direction),c=-ts.dot(Io),l=ts.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(rc).addScaledVector(Io,f),d}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);const n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){oc.subVectors(e,t),Uo.subVectors(n,t),ac.crossVectors(oc,Uo);let o=this.direction.dot(ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);const c=a*this.direction.dot(Uo.crossVectors(ts,Uo));if(c<0)return null;const l=a*this.direction.dot(oc.cross(ts));if(l<0||c+l>o)return null;const u=-a*ts.dot(ac);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,m,v,g){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,v,g)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,m=l*u,v=l*h;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,m=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Nd)}lookAt(t,e,n){const s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),es.crossVectors(n,qn),es.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),es.crossVectors(n,qn)),es.normalize(),No.crossVectors(qn,es),s[0]=es.x,s[4]=No.x,s[8]=qn.x,s[1]=es.y,s[5]=No.y,s[9]=qn.y,s[2]=es.z,s[6]=No.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],M=n[3],w=n[7],_=n[11],E=n[15],A=s[0],C=s[4],U=s[8],S=s[12],b=s[1],P=s[5],X=s[9],tt=s[13],ct=s[2],et=s[6],at=s[10],ot=s[14],rt=s[3],Pt=s[7],I=s[11],st=s[15];return r[0]=o*A+a*b+c*ct+l*rt,r[4]=o*C+a*P+c*et+l*Pt,r[8]=o*U+a*X+c*at+l*I,r[12]=o*S+a*tt+c*ot+l*st,r[1]=u*A+h*b+f*ct+d*rt,r[5]=u*C+h*P+f*et+d*Pt,r[9]=u*U+h*X+f*at+d*I,r[13]=u*S+h*tt+f*ot+d*st,r[2]=m*A+v*b+g*ct+p*rt,r[6]=m*C+v*P+g*et+p*Pt,r[10]=m*U+v*X+g*at+p*I,r[14]=m*S+v*tt+g*ot+p*st,r[3]=M*A+w*b+_*ct+E*rt,r[7]=M*C+w*P+_*et+E*Pt,r[11]=M*U+w*X+_*at+E*I,r[15]=M*S+w*tt+_*ot+E*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],M=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,w=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,_=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,E=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,A=e*M+n*w+s*_+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=M*C,t[1]=(v*f*r-h*g*r-v*s*d+n*g*d+h*s*p-n*f*p)*C,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*C,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*C,t[4]=w*C,t[5]=(u*g*r-m*f*r+m*s*d-e*g*d-u*s*p+e*f*p)*C,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*C,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*C,t[8]=_*C,t[9]=(m*h*r-u*v*r-m*n*d+e*v*d+u*n*p-e*h*p)*C,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*C,t[12]=E*C,t[13]=(u*v*s-m*h*s+m*n*f-e*v*f-u*n*g+e*h*g)*C,t[14]=(m*a*s-o*v*s-m*n*c+e*v*c+o*n*g-e*a*g)*C,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,v=o*u,g=o*h,p=a*h,M=c*l,w=c*u,_=c*h,E=n.x,A=n.y,C=n.z;return s[0]=(1-(v+p))*E,s[1]=(d+_)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(m+w)*C,s[9]=(g-M)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=sr.set(s[0],s[1],s[2]).length();const o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);const l=1/r,u=1/o,h=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,e.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Si,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Si)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Sa)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Si,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Si)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Sa)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const sr=new N,fi=new be,Ud=new N(0,0,0),Nd=new N(1,1,1),es=new N,No=new N,qn=new N,ku=new be,Ou=new Jn;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class R0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zd=0;const Bu=new N,rr=new Jn,zi=new be,zo=new N,qr=new N,Fd=new N,kd=new Jn,Gu=new N(1,0,0),Hu=new N(0,1,0),Vu=new N(0,0,1),Wu={type:"added"},Od={type:"removed"},or={type:"childadded",child:null},cc={type:"childremoved",child:null};class qe extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new N,e=new Rn,n=new Jn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new pe}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new R0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(qr,zo,this.up):zi.lookAt(zo,qr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(zi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new N,Fi=new N,lc=new N,ki=new N,ar=new N,cr=new N,Xu=new N,uc=new N,hc=new N,fc=new N,dc=new Ne,pc=new Ne,mc=new Ne;class ri{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Fi.subVectors(n,e),lc.subVectors(t,e);const o=di.dot(di),a=di.dot(Fi),c=di.dot(lc),l=Fi.dot(Fi),u=Fi.dot(lc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(pc,r.y),o.addScaledVector(mc,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Fi.subVectors(t,e),di.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),di.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ar.subVectors(s,n),cr.subVectors(r,n),uc.subVectors(t,n);const c=ar.dot(uc),l=cr.dot(uc);if(c<=0&&l<=0)return e.copy(n);hc.subVectors(t,s);const u=ar.dot(hc),h=cr.dot(hc);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ar,o);fc.subVectors(t,r);const d=ar.dot(fc),m=cr.dot(fc);if(m>=0&&d<=m)return e.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(cr,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Xu.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Xu,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Sd(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gc(o,r,t+1/3),this.g=gc(o,r,t),this.b=gc(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){const n=P0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Te.workingToColorSpace(Mn.copy(this),t),Math.round(we(Mn.r*255,0,255))*65536+Math.round(we(Mn.g*255,0,255))*256+Math.round(we(Mn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Mn.copy(this),e);const n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=bn){Te.workingToColorSpace(Mn.copy(this),t);const e=Mn.r,n=Mn.g,s=Mn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Fo);const n=ja(ns.h,Fo.h,e),s=ja(ns.s,Fo.s,e),r=ja(ns.l,Fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new zt;zt.NAMES=P0;let Bd=0;class Ji extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Sr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==Ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fn extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new N,ko=new Ft;let Gd=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}}class L0 extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class D0 extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hd=0;const ni=new be,xc=new qe,lr=new N,$n=new Xs,$r=new Xs,on=new N;class Be extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A0(t)?D0:L0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors($n.min,$r.min),$n.expandByPoint(on),on.addVectors($n.max,$r.max),$n.expandByPoint(on)):($n.expandByPoint($r.min),$n.expandByPoint($r.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(lr.fromBufferAttribute(t,l),on.add(lr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new N,c[U]=new N;const l=new N,u=new N,h=new N,f=new Ft,d=new Ft,m=new Ft,v=new N,g=new N;function p(U,S,b){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(P),a[U].add(v),a[S].add(v),a[b].add(v),c[U].add(g),c[S].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,S=M.length;U<S;++U){const b=M[U],P=b.start,X=b.count;for(let tt=P,ct=P+X;tt<ct;tt+=3)p(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const w=new N,_=new N,E=new N,A=new N;function C(U){E.fromBufferAttribute(s,U),A.copy(E);const S=a[U];w.copy(S),w.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(A,S);const P=_.dot(c[U])<0?-1:1;o.setXYZW(U,w.x,w.y,w.z,P)}for(let U=0,S=M.length;U<S;++U){const b=M[U],P=b.start,X=b.count;for(let tt=P,ct=P+X;tt<ct;tt+=3)C(t.getX(tt+0)),C(t.getX(tt+1)),C(t.getX(tt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new He(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qu=new be,bs=new Jl,Oo=new qs,$u=new N,Bo=new N,Go=new N,Ho=new N,vc=new N,Vo=new N,Yu=new N,Wo=new N;class gt extends qe{constructor(t=new Be,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(vc.fromBufferAttribute(h,t),o?Vo.addScaledVector(vc,u):Vo.addScaledVector(vc.sub(e),u))}e.add(Vo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Oo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Oo,$u)===null||bs.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(qu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,E=w;_<E;_+=3){const A=a.getX(_),C=a.getX(_+1),U=a.getX(_+2);s=Xo(this,p,t,n,l,u,h,A,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const M=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);s=Xo(this,o,t,n,l,u,h,M,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,E=w;_<E;_+=3){const A=_,C=_+1,U=_+2;s=Xo(this,p,t,n,l,u,h,A,C,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const M=g,w=g+1,_=g+2;s=Xo(this,o,t,n,l,u,h,M,w,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Vd(i,t,e,n,s,r,o,a){let c;if(t.side===Fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Wi,a),c===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Wo);return l<e.near||l>e.far?null:{distance:l,point:Wo.clone(),object:i}}function Xo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Bo),i.getVertexPosition(c,Go),i.getVertexPosition(l,Ho);const u=Vd(i,t,e,n,Bo,Go,Ho,Yu);if(u){const h=new N;ri.getBarycoord(Yu,Bo,Go,Ho,h),s&&(u.uv=ri.getInterpolatedAttribute(s,a,c,l,h,new Ft)),r&&(u.uv1=ri.getInterpolatedAttribute(r,a,c,l,h,new Ft)),o&&(u.normal=ri.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};ri.getNormal(Bo,Go,Ho,f.normal),u.face=f,u.barycoord=h}return u}class dn extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(h,2));function m(v,g,p,M,w,_,E,A,C,U,S){const b=_/C,P=E/U,X=_/2,tt=E/2,ct=A/2,et=C+1,at=U+1;let ot=0,rt=0;const Pt=new N;for(let I=0;I<at;I++){const st=I*P-tt;for(let bt=0;bt<et;bt++){const $t=bt*b-X;Pt[v]=$t*M,Pt[g]=st*w,Pt[p]=ct,l.push(Pt.x,Pt.y,Pt.z),Pt[v]=0,Pt[g]=0,Pt[p]=A>0?1:-1,u.push(Pt.x,Pt.y,Pt.z),h.push(bt/C),h.push(1-I/U),ot+=1}}for(let I=0;I<U;I++)for(let st=0;st<C;st++){const bt=f+st+et*I,$t=f+st+et*(I+1),Zt=f+(st+1)+et*(I+1),Xt=f+(st+1)+et*I;c.push(bt,$t,Xt),c.push($t,Zt,Xt),rt+=6}a.addGroup(d,rt,S),d+=rt,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Dr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=Dr(i[e]);for(const s in n)t[s]=n[s]}return t}function Wd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function I0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const Xd={clone:Dr,merge:Dn};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class U0 extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new N,Zu=new Ft,Ku=new Ft;class Yn extends U0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,Ku),e.subVectors(Ku,Zu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ur=-90,hr=1;class Yd extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yn(ur,hr,t,e);s.layers=this.layers,this.add(s);const r=new Yn(ur,hr,t,e);r.layers=this.layers,this.add(r);const o=new Yn(ur,hr,t,e);o.layers=this.layers,this.add(o);const a=new Yn(ur,hr,t,e);a.layers=this.layers,this.add(a);const c=new Yn(ur,hr,t,e);c.layers=this.layers,this.add(c);const l=new Yn(ur,hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class N0 extends Tn{constructor(t=[],e=Cr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zd extends Hs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new N0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:hs});r.uniforms.tEquirect.value=e;const o=new gt(s,r),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=oi),new Yd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class me extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kd={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class jl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new jl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jd extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new N;class Ta{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ta(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class z0 extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fr;const Yr=new N,dr=new N,pr=new N,mr=new Ft,Zr=new Ft,F0=new be,qo=new N,Kr=new N,$o=new N,Ju=new Ft,yc=new Ft,ju=new Ft;class Qd extends qe{constructor(t=new z0){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jd(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Ta(n,3,0,!1)),fr.setAttribute("uv",new Ta(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new Ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),F0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Yo(qo.set(-.5,-.5,0),pr,o,dr,s,r),Yo(Kr.set(.5,-.5,0),pr,o,dr,s,r),Yo($o.set(.5,.5,0),pr,o,dr,s,r),Ju.set(0,0),yc.set(1,0),ju.set(1,1);let a=t.ray.intersectTriangle(qo,Kr,$o,!1,Yr);if(a===null&&(Yo(Kr.set(-.5,.5,0),pr,o,dr,s,r),yc.set(0,1),a=t.ray.intersectTriangle(qo,$o,Kr,!1,Yr),a===null))return;const c=t.ray.origin.distanceTo(Yr);c<t.near||c>t.far||e.push({distance:c,point:Yr.clone(),uv:ri.getInterpolation(Yr,qo,Kr,$o,Ju,yc,ju,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Yo(i,t,e,n,s,r){mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*mr.x-s*mr.y,Zr.y=s*mr.x+r*mr.y):Zr.copy(mr),i.copy(t),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(F0)}class tp extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Zn,u=Zn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qu extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gr=new be,th=new be,Zo=[],eh=new Xs,ep=new be,Jr=new gt,jr=new qs;class Ko extends gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),eh.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),jr.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),th.multiplyMatrices(n,gr),Jr.matrixWorld=th,Jr.raycast(t,Zo);for(let o=0,a=Zo.length;o<a;o++){const c=Zo[o];c.instanceId=r,c.object=this,e.push(c)}Zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tp(new Float32Array(s*this.count),s,this.count,Xl,bi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Mc=new N,np=new N,ip=new pe;class Ps{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Mc.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new qs,sp=new Ft(.5,.5),Jo=new N;class Ql{constructor(t=new Ps,e=new Ps,n=new Ps,s=new Ps,r=new Ps,o=new Ps){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],M=r[12],w=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,d-u,p-m,E-M).normalize(),s[1].setComponents(l+o,d+u,p+m,E+M).normalize(),s[2].setComponents(l+a,d+h,p+v,E+w).normalize(),s[3].setComponents(l-a,d-h,p-v,E-w).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,p-g,E-_).normalize();else if(s[4].setComponents(l-c,d-f,p-g,E-_).normalize(),e===Si)s[5].setComponents(l+c,d+f,p+g,E+_).normalize();else if(e===Sa)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);const e=sp.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Jo.x=s.normal.x>0?t.max.x:t.min.x,Jo.y=s.normal.y>0?t.max.y:t.min.y,Jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class k0 extends Ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Aa=new N,Ca=new N,nh=new be,Qr=new Jl,jo=new qs,wc=new N,ih=new N;class rp extends qe{constructor(t=new Be,e=new k0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Aa.fromBufferAttribute(e,s-1),Ca.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Aa.distanceTo(Ca);t.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;nh.copy(s).invert(),Qr.copy(t.ray).applyMatrix4(nh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=u.getX(v),M=u.getX(v+1),w=Qo(this,t,Qr,c,p,M,v);w&&e.push(w)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=Qo(this,t,Qr,c,v,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=Qo(this,t,Qr,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Qo(this,t,Qr,c,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Aa.fromBufferAttribute(a,s),Ca.fromBufferAttribute(a,r),e.distanceSqToSegment(Aa,Ca,wc,ih)>n)return;wc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(wc);if(!(l<t.near||l>t.far))return{distance:l,point:ih.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Ra extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sh=new be,Tl=new Jl,ta=new qs,ea=new N;class Al extends qe{constructor(t=new Be,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;sh.copy(s).invert(),Tl.copy(t.ray).applyMatrix4(sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=l.getX(m);ea.fromBufferAttribute(h,g),rh(ea,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)ea.fromBufferAttribute(h,m),rh(ea,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rh(i,t,e,n,s,r,o){const a=Tl.distanceSqToPoint(i);if(a<e){const c=new N;Tl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class tu extends Tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class O0 extends Tn{constructor(t,e,n=Gs,s,r,o,a=Zn,c=Zn,l,u=fo,h=1){if(u!==fo&&u!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class B0 extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class so extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=n*2+r,v=s+1,g=new N,p=new N;for(let M=0;M<=m;M++){let w=0,_=0,E=0,A=0;if(M<=n){const S=M/n,b=S*Math.PI/2;_=-u-t*Math.cos(b),E=t*Math.sin(b),A=-t*Math.cos(b),w=S*h}else if(M<=n+r){const S=(M-n)/r;_=-u+S*e,E=t,A=0,w=h+S*f}else{const S=(M-n-r)/n,b=S*Math.PI/2;_=u+t*Math.sin(b),E=t*Math.cos(b),A=t*Math.sin(b),w=h+f+S*h}const C=Math.max(0,Math.min(1,w/d));let U=0;M===0?U=.5/s:M===m&&(U=-.5/s);for(let S=0;S<=s;S++){const b=S/s,P=b*Math.PI*2,X=Math.sin(P),tt=Math.cos(P);p.x=-E*tt,p.y=_,p.z=E*X,a.push(p.x,p.y,p.z),g.set(-E*tt,A,E*X),g.normalize(),c.push(g.x,g.y,g.z),l.push(b+U,C)}if(M>0){const S=(M-1)*v;for(let b=0;b<s;b++){const P=S+b,X=S+b+1,tt=M*v+b,ct=M*v+b+1;o.push(P,X,tt),o.push(X,ct,tt)}}}this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ir extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,u=new Ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ye extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(f,3)),this.setAttribute("uv",new Ae(d,2));function M(){const _=new N,E=new N;let A=0;const C=(e-t)/n;for(let U=0;U<=r;U++){const S=[],b=U/r,P=b*(e-t)+t;for(let X=0;X<=s;X++){const tt=X/s,ct=tt*c+a,et=Math.sin(ct),at=Math.cos(ct);E.x=P*et,E.y=-b*n+g,E.z=P*at,h.push(E.x,E.y,E.z),_.set(et,C,at).normalize(),f.push(_.x,_.y,_.z),d.push(tt,1-b),S.push(m++)}v.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){const b=v[S][U],P=v[S+1][U],X=v[S+1][U+1],tt=v[S][U+1];(t>0||S!==0)&&(u.push(b,P,tt),A+=3),(e>0||S!==r-1)&&(u.push(P,X,tt),A+=3)}l.addGroup(p,A,0),p+=A}function w(_){const E=m,A=new Ft,C=new N;let U=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let X=1;X<=s;X++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;const P=m;for(let X=0;X<=s;X++){const ct=X/s*c+a,et=Math.cos(ct),at=Math.sin(ct);C.x=S*at,C.y=g*b,C.z=S*et,h.push(C.x,C.y,C.z),f.push(0,b,0),A.x=et*.5+.5,A.y=at*.5*b+.5,d.push(A.x,A.y),m++}for(let X=0;X<s;X++){const tt=E+X,ct=P+X;_===!0?u.push(ct,ct+1,tt):u.push(ct+1,ct,tt),U+=3}l.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class En extends ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new En(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class eu extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const w=new N,_=new N,E=new N;for(let A=0;A<e.length;A+=3)d(e[A+0],w),d(e[A+1],_),d(e[A+2],E),c(w,_,E,M)}function c(M,w,_,E){const A=E+1,C=[];for(let U=0;U<=A;U++){C[U]=[];const S=M.clone().lerp(_,U/A),b=w.clone().lerp(_,U/A),P=A-U;for(let X=0;X<=P;X++)X===0&&U===A?C[U][X]=S:C[U][X]=S.clone().lerp(b,X/P)}for(let U=0;U<A;U++)for(let S=0;S<2*(A-U)-1;S++){const b=Math.floor(S/2);S%2===0?(f(C[U][b+1]),f(C[U+1][b]),f(C[U][b])):(f(C[U][b+1]),f(C[U+1][b+1]),f(C[U+1][b]))}}function l(M){const w=new N;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(M),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function u(){const M=new N;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];const _=g(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(_,1-E)}m(),h()}function h(){for(let M=0;M<o.length;M+=6){const w=o[M+0],_=o[M+2],E=o[M+4],A=Math.max(w,_,E),C=Math.min(w,_,E);A>.9&&C<.1&&(w<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,w){const _=M*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function m(){const M=new N,w=new N,_=new N,E=new N,A=new Ft,C=new Ft,U=new Ft;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),E.copy(M).add(w).add(_).divideScalar(3);const P=g(E);v(A,b+0,M,P),v(C,b+2,w,P),v(U,b+4,_,P)}}function v(M,w,_,E){E<0&&M.x===1&&(o[w]=M.x-1),_.x===0&&_.z===0&&(o[w]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eu(t.vertices,t.indices,t.radius,t.details)}}class Li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new be;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nu extends Li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class op extends nu{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const na=new N,bc=new iu,Sc=new iu,Ec=new iu;class G0 extends Li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),l=na);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=na),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),bc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),Sc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),Ec.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Sc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ec.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(bc.calc(c),Sc.calc(c),Ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function oh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ap(i,t){const e=1-i;return e*e*t}function cp(i,t){return 2*(1-i)*i*t}function lp(i,t){return i*i*t}function ro(i,t,e,n){return ap(i,t)+cp(i,e)+lp(i,n)}function up(i,t){const e=1-i;return e*e*e*t}function hp(i,t){const e=1-i;return 3*e*e*i*t}function fp(i,t){return 3*(1-i)*i*i*t}function dp(i,t){return i*i*i*t}function oo(i,t,e,n,s){return up(i,t)+hp(i,e)+fp(i,n)+dp(i,s)}class H0 extends Li{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pp extends Li{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class V0 extends Li{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mp extends Li{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class W0 extends Li{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gp extends Li{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class X0 extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(oh(a,c.x,l.x,u.x,h.x),oh(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Cl=Object.freeze({__proto__:null,ArcCurve:op,CatmullRomCurve3:G0,CubicBezierCurve:H0,CubicBezierCurve3:pp,EllipseCurve:nu,LineCurve:V0,LineCurve3:mp,QuadraticBezierCurve:W0,QuadraticBezierCurve3:gp,SplineCurve:X0});class xp extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this}}class ah extends xp{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new V0(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new W0(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new H0(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new X0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new nu(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class su extends ah{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ah().fromJSON(s))}return this}}function vp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=q0(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=bp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return go(r,o,e,a,c,l,0),o}function q0(i,t,e,n,s){let r;if(s===Up(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ch(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ch(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(vo(r),r=r.next),r}function Vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||We(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Cp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?yp(i,n,s,r):_p(i)){t.push(c.i,i.i,l.i),vo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Mp(Vs(i),t),go(i,t,e,n,s,r,2)):o===2&&wp(i,t,e,n,s,r):go(Vs(i),t,e,n,s,r,1);break}}}function _p(i){const t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&eo(s,a,r,c,o,l,m.x,m.y)&&We(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),v=Math.max(a,c,l),g=Math.max(u,h,f),p=Rl(d,m,t,e,n),M=Rl(v,g,t,e,n);let w=i.prevZ,_=i.nextZ;for(;w&&w.z>=p&&_&&_.z<=M;){if(w.x>=d&&w.x<=v&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&eo(a,u,c,h,l,f,w.x,w.y)&&We(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&eo(a,u,c,h,l,f,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=v&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&eo(a,u,c,h,l,f,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&eo(a,u,c,h,l,f,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Mp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ur(n,s)&&Y0(n,e,e.next,s)&&xo(n,s)&&xo(s,n)&&(t.push(n.i,e.i,s.i),vo(e),vo(e.next),e=i=s),e=e.next}while(e!==i);return Vs(e)}function wp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lp(o,a)){let c=Z0(o,a);o=Vs(o,o.next),c=Vs(c,c.next),go(o,t,e,n,s,r,0),go(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=q0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Pp(l))}s.sort(Sp);for(let r=0;r<s.length;r++)e=Ep(s[r],e);return e}function Sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ep(i,t){const e=Tp(i,t);if(!e)return t;const n=Z0(e,i);return Vs(n,n.next),Vs(e,e.next)}function Tp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ur(i,e))return e;do{if(Ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&$0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);xo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Ap(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Ap(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Cp(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rp(s)}function Rp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function eo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&$0(i,t,e,n,s,r,o,a)}function Lp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dp(i,t)&&(xo(i,t)&&xo(t,i)&&Ip(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Ur(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function Y0(i,t,e,n){const s=sa(We(i,t,e)),r=sa(We(i,t,n)),o=sa(We(e,n,i)),a=sa(We(e,n,t));return!!(s!==r&&o!==a||s===0&&ia(i,e,t)||r===0&&ia(i,n,t)||o===0&&ia(e,i,n)||a===0&&ia(e,t,n))}function ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sa(i){return i>0?1:i<0?-1:0}function Dp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Y0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xo(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Z0(i,t){const e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ch(i,t,e,n){const s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Np{static triangulate(t,e,n=2){return vp(t,e,n)}}class yr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return yr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];lh(t),uh(n,t);let o=t.length;e.forEach(lh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,uh(n,e[c]);const a=Np.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function lh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Va extends Be{constructor(t=new su([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:zp;let w,_=!1,E,A,C,U;p&&(w=p.getSpacedPoints(u),_=!0,f=!1,E=p.computeFrenetFrames(u,!1),A=new N,C=new N,U=new N),f||(g=0,d=0,m=0,v=0);const S=a.extractPoints(l);let b=S.shape;const P=S.holes;if(!yr.isClockWise(b)){b=b.reverse();for(let wt=0,xt=P.length;wt<xt;wt++){const dt=P[wt];yr.isClockWise(dt)&&(P[wt]=dt.reverse())}}function tt(wt){const dt=10000000000000001e-36;let pt=wt[0];for(let Dt=1;Dt<=wt.length;Dt++){const Tt=Dt%wt.length,It=wt[Tt],ce=It.x-pt.x,oe=It.y-pt.y,R=ce*ce+oe*oe,y=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(pt.x),Math.abs(pt.y)),W=dt*y*y;if(R<=W){wt.splice(Tt,1),Dt--;continue}pt=It}}tt(b),P.forEach(tt);const ct=P.length,et=b;for(let wt=0;wt<ct;wt++){const xt=P[wt];b=b.concat(xt)}function at(wt,xt,dt){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),wt.clone().addScaledVector(xt,dt)}const ot=b.length;function rt(wt,xt,dt){let pt,Dt,Tt;const It=wt.x-xt.x,ce=wt.y-xt.y,oe=dt.x-wt.x,R=dt.y-wt.y,y=It*It+ce*ce,W=It*R-ce*oe;if(Math.abs(W)>Number.EPSILON){const it=Math.sqrt(y),_t=Math.sqrt(oe*oe+R*R),ut=xt.x-ce/it,Kt=xt.y+It/it,Z=dt.x-R/_t,lt=dt.y+oe/_t,K=((Z-ut)*R-(lt-Kt)*oe)/(It*R-ce*oe);pt=ut+It*K-wt.x,Dt=Kt+ce*K-wt.y;const H=pt*pt+Dt*Dt;if(H<=2)return new Ft(pt,Dt);Tt=Math.sqrt(H/2)}else{let it=!1;It>Number.EPSILON?oe>Number.EPSILON&&(it=!0):It<-Number.EPSILON?oe<-Number.EPSILON&&(it=!0):Math.sign(ce)===Math.sign(R)&&(it=!0),it?(pt=-ce,Dt=It,Tt=Math.sqrt(y)):(pt=It,Dt=ce,Tt=Math.sqrt(y/2))}return new Ft(pt/Tt,Dt/Tt)}const Pt=[];for(let wt=0,xt=et.length,dt=xt-1,pt=wt+1;wt<xt;wt++,dt++,pt++)dt===xt&&(dt=0),pt===xt&&(pt=0),Pt[wt]=rt(et[wt],et[dt],et[pt]);const I=[];let st,bt=Pt.concat();for(let wt=0,xt=ct;wt<xt;wt++){const dt=P[wt];st=[];for(let pt=0,Dt=dt.length,Tt=Dt-1,It=pt+1;pt<Dt;pt++,Tt++,It++)Tt===Dt&&(Tt=0),It===Dt&&(It=0),st[pt]=rt(dt[pt],dt[Tt],dt[It]);I.push(st),bt=bt.concat(st)}let $t;if(g===0)$t=yr.triangulateShape(et,P);else{const wt=[],xt=[];for(let dt=0;dt<g;dt++){const pt=dt/g,Dt=d*Math.cos(pt*Math.PI/2),Tt=m*Math.sin(pt*Math.PI/2)+v;for(let It=0,ce=et.length;It<ce;It++){const oe=at(et[It],Pt[It],Tt);Ot(oe.x,oe.y,-Dt),pt===0&&wt.push(oe)}for(let It=0,ce=ct;It<ce;It++){const oe=P[It];st=I[It];const R=[];for(let y=0,W=oe.length;y<W;y++){const it=at(oe[y],st[y],Tt);Ot(it.x,it.y,-Dt),pt===0&&R.push(it)}pt===0&&xt.push(R)}}$t=yr.triangulateShape(wt,xt)}const Zt=$t.length,Xt=m+v;for(let wt=0;wt<ot;wt++){const xt=f?at(b[wt],bt[wt],Xt):b[wt];_?(C.copy(E.normals[0]).multiplyScalar(xt.x),A.copy(E.binormals[0]).multiplyScalar(xt.y),U.copy(w[0]).add(C).add(A),Ot(U.x,U.y,U.z)):Ot(xt.x,xt.y,0)}for(let wt=1;wt<=u;wt++)for(let xt=0;xt<ot;xt++){const dt=f?at(b[xt],bt[xt],Xt):b[xt];_?(C.copy(E.normals[wt]).multiplyScalar(dt.x),A.copy(E.binormals[wt]).multiplyScalar(dt.y),U.copy(w[wt]).add(C).add(A),Ot(U.x,U.y,U.z)):Ot(dt.x,dt.y,h/u*wt)}for(let wt=g-1;wt>=0;wt--){const xt=wt/g,dt=d*Math.cos(xt*Math.PI/2),pt=m*Math.sin(xt*Math.PI/2)+v;for(let Dt=0,Tt=et.length;Dt<Tt;Dt++){const It=at(et[Dt],Pt[Dt],pt);Ot(It.x,It.y,h+dt)}for(let Dt=0,Tt=P.length;Dt<Tt;Dt++){const It=P[Dt];st=I[Dt];for(let ce=0,oe=It.length;ce<oe;ce++){const R=at(It[ce],st[ce],pt);_?Ot(R.x,R.y+w[u-1].y,w[u-1].x+dt):Ot(R.x,R.y,h+dt)}}}nt(),ht();function nt(){const wt=s.length/3;if(f){let xt=0,dt=ot*xt;for(let pt=0;pt<Zt;pt++){const Dt=$t[pt];Wt(Dt[2]+dt,Dt[1]+dt,Dt[0]+dt)}xt=u+g*2,dt=ot*xt;for(let pt=0;pt<Zt;pt++){const Dt=$t[pt];Wt(Dt[0]+dt,Dt[1]+dt,Dt[2]+dt)}}else{for(let xt=0;xt<Zt;xt++){const dt=$t[xt];Wt(dt[2],dt[1],dt[0])}for(let xt=0;xt<Zt;xt++){const dt=$t[xt];Wt(dt[0]+ot*u,dt[1]+ot*u,dt[2]+ot*u)}}n.addGroup(wt,s.length/3-wt,0)}function ht(){const wt=s.length/3;let xt=0;Ct(et,xt),xt+=et.length;for(let dt=0,pt=P.length;dt<pt;dt++){const Dt=P[dt];Ct(Dt,xt),xt+=Dt.length}n.addGroup(wt,s.length/3-wt,1)}function Ct(wt,xt){let dt=wt.length;for(;--dt>=0;){const pt=dt;let Dt=dt-1;Dt<0&&(Dt=wt.length-1);for(let Tt=0,It=u+g*2;Tt<It;Tt++){const ce=ot*Tt,oe=ot*(Tt+1),R=xt+pt+ce,y=xt+Dt+ce,W=xt+Dt+oe,it=xt+pt+oe;le(R,y,W,it)}}}function Ot(wt,xt,dt){c.push(wt),c.push(xt),c.push(dt)}function Wt(wt,xt,dt){Me(wt),Me(xt),Me(dt);const pt=s.length/3,Dt=M.generateTopUV(n,s,pt-3,pt-2,pt-1);z(Dt[0]),z(Dt[1]),z(Dt[2])}function le(wt,xt,dt,pt){Me(wt),Me(xt),Me(pt),Me(xt),Me(dt),Me(pt);const Dt=s.length/3,Tt=M.generateSideWallUV(n,s,Dt-6,Dt-3,Dt-2,Dt-1);z(Tt[0]),z(Tt[1]),z(Tt[3]),z(Tt[1]),z(Tt[2]),z(Tt[3])}function Me(wt){s.push(c[wt*3+0]),s.push(c[wt*3+1]),s.push(c[wt*3+2])}function z(wt){r.push(wt.x),r.push(wt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new Va(n,t.options)}}const zp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ft(r,o),new Ft(a,c),new Ft(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ft(o,1-c),new Ft(l,1-h),new Ft(f,1-m),new Ft(v,1-p)]:[new Ft(a,1-c),new Ft(u,1-h),new Ft(d,1-m),new Ft(g,1-p)]}};function Fp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ai extends eu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ai(t.radius,t.detail)}}class Sn extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const M=p*f-o;for(let w=0;w<l;w++){const _=w*h-r;m.push(_,-M,0),v.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const w=M+l*p,_=M+l*(p+1),E=M+1+l*(p+1),A=M+1+l*p;d.push(w,_,A),d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ru extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new N,m=new Ft;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const M=p+g,w=M,_=M+n+1,E=M+n+2,A=M+1;a.push(w,_,A),a.push(_,E,A)}}this.setIndex(a),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ru(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class te extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new N,f=new N,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const M=[],w=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const A=E/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+w*a),h.y=t*Math.cos(o+w*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+w*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(A+_,1-w),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const w=u[p][M+1],_=u[p][M],E=u[p+1][M],A=u[p+1][M+1];(p!==0||o>0)&&d.push(w,_,A),(p!==n-1||c<Math.PI)&&d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pn extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,M=(s+1)*d+m;o.push(v,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nn extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pa extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kp extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Op extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Wa extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bp extends Wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tc=new be,hh=new N,fh=new N;class K0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ql,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(hh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dh=new be,to=new N,Ac=new N;class Gp extends K0{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),to.setFromMatrixPosition(t.matrixWorld),n.position.copy(to),Ac.copy(n.position),Ac.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ac),n.updateMatrixWorld(),s.makeTranslation(-to.x,-to.y,-to.z),dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh,n.coordinateSystem,n.reversedDepth)}}class La extends Wa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class J0 extends U0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hp extends K0{constructor(){super(new J0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vp extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Hp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wp extends Wa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Xp extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ph(i,t,e,n){const s=qp(n);switch(e){case b0:return i*t;case Xl:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case E0:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case S0:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case Yl:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case jc:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xl:case vl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qp(i){switch(i){case Ci:case _0:return{byteLength:1,components:1};case uo:case y0:case yo:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case Gs:case Hl:case bi:return{byteLength:4,components:1};case M0:case w0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);function j0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
}`,_1=`#define TOON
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
}`,y1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Yp,alphahash_pars_fragment:Zp,alphamap_fragment:Kp,alphamap_pars_fragment:Jp,alphatest_fragment:jp,alphatest_pars_fragment:Qp,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:cm,clipping_planes_fragment:lm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:hm,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,cube_uv_reflection_fragment:vm,defaultnormal_vertex:_m,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:wm,emissivemap_pars_fragment:bm,colorspace_fragment:Sm,colorspace_pars_fragment:Em,envmap_fragment:Tm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Cm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:Bm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Im,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:zm,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:km,lights_pars_begin:Om,lights_toon_fragment:Gm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:$m,lights_fragment_maps:Ym,lights_fragment_end:Zm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Qm,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:cg,morphtarget_pars_vertex:lg,morphtarget_vertex:ug,normal_fragment_begin:hg,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:wg,premultiplied_alpha_fragment:bg,project_vertex:Sg,dithering_fragment:Eg,dithering_pars_fragment:Tg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ig,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:zg,specularmap_fragment:Fg,specularmap_pars_fragment:kg,tonemapping_fragment:Og,tonemapping_pars_fragment:Bg,transmission_fragment:Gg,transmission_pars_fragment:Hg,uv_pars_fragment:Vg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:$g,background_frag:Yg,backgroundCube_vert:Zg,backgroundCube_frag:Kg,cube_vert:Jg,cube_frag:jg,depth_vert:Qg,depth_frag:t1,distanceRGBA_vert:e1,distanceRGBA_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:o1,meshbasic_vert:a1,meshbasic_frag:c1,meshlambert_vert:l1,meshlambert_frag:u1,meshmatcap_vert:h1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:x1,meshphysical_frag:v1,meshtoon_vert:_1,meshtoon_frag:y1,points_vert:M1,points_frag:w1,shadow_vert:b1,shadow_frag:S1,sprite_vert:E1,sprite_frag:T1},qt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},vi={basic:{uniforms:Dn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Dn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Dn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Dn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Dn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Dn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Dn([qt.points,qt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Dn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Dn([qt.common,qt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Dn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Dn([qt.sprite,qt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Dn([qt.common,qt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Dn([qt.lights,qt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};vi.physical={uniforms:Dn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const ra={r:0,b:0,g:0},Es=new Rn,A1=new be;function C1(i,t,e,n,s,r,o){const a=new zt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?e:t).get(_)),_}function v(w){let _=!1;const E=m(w);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,_){const E=m(_);E&&(E.isCubeTexture||E.mapping===Ha)?(u===void 0&&(u=new gt(new dn(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Dr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Es.copy(_.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Es)),u.material.toneMapped=Te.getTransfer(E.colorSpace)!==Ie,(h!==E||f!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new gt(new Sn(2,2),new Ri({name:"BackgroundMaterial",uniforms:Dr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Te.getTransfer(E.colorSpace)!==Ie,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,_){w.getRGB(ra,I0(i)),n.buffers.color.setClear(ra.r,ra.g,ra.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:v,addToRenderList:g,dispose:M}}function R1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,P,X,tt,ct){let et=!1;const at=h(tt,X,P);r!==at&&(r=at,l(r.object)),et=d(b,tt,X,ct),et&&m(b,tt,X,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,_(b,P,X,tt),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,P,X){const tt=X.wireframe===!0;let ct=n[b.id];ct===void 0&&(ct={},n[b.id]=ct);let et=ct[P.id];et===void 0&&(et={},ct[P.id]=et);let at=et[tt];return at===void 0&&(at=f(c()),et[tt]=at),at}function f(b){const P=[],X=[],tt=[];for(let ct=0;ct<e;ct++)P[ct]=0,X[ct]=0,tt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:X,attributeDivisors:tt,object:b,attributes:{},index:null}}function d(b,P,X,tt){const ct=r.attributes,et=P.attributes;let at=0;const ot=X.getAttributes();for(const rt in ot)if(ot[rt].location>=0){const I=ct[rt];let st=et[rt];if(st===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),I===void 0||I.attribute!==st||st&&I.data!==st.data)return!0;at++}return r.attributesNum!==at||r.index!==tt}function m(b,P,X,tt){const ct={},et=P.attributes;let at=0;const ot=X.getAttributes();for(const rt in ot)if(ot[rt].location>=0){let I=et[rt];I===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(I=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(I=b.instanceColor));const st={};st.attribute=I,I&&I.data&&(st.data=I.data),ct[rt]=st,at++}r.attributes=ct,r.attributesNum=at,r.index=tt}function v(){const b=r.newAttributes;for(let P=0,X=b.length;P<X;P++)b[P]=0}function g(b){p(b,0)}function p(b,P){const X=r.newAttributes,tt=r.enabledAttributes,ct=r.attributeDivisors;X[b]=1,tt[b]===0&&(i.enableVertexAttribArray(b),tt[b]=1),ct[b]!==P&&(i.vertexAttribDivisor(b,P),ct[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let X=0,tt=P.length;X<tt;X++)P[X]!==b[X]&&(i.disableVertexAttribArray(X),P[X]=0)}function w(b,P,X,tt,ct,et,at){at===!0?i.vertexAttribIPointer(b,P,X,ct,et):i.vertexAttribPointer(b,P,X,tt,ct,et)}function _(b,P,X,tt){v();const ct=tt.attributes,et=X.getAttributes(),at=P.defaultAttributeValues;for(const ot in et){const rt=et[ot];if(rt.location>=0){let Pt=ct[ot];if(Pt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor)),Pt!==void 0){const I=Pt.normalized,st=Pt.itemSize,bt=t.get(Pt);if(bt===void 0)continue;const $t=bt.buffer,Zt=bt.type,Xt=bt.bytesPerElement,nt=Zt===i.INT||Zt===i.UNSIGNED_INT||Pt.gpuType===Hl;if(Pt.isInterleavedBufferAttribute){const ht=Pt.data,Ct=ht.stride,Ot=Pt.offset;if(ht.isInstancedInterleavedBuffer){for(let Wt=0;Wt<rt.locationSize;Wt++)p(rt.location+Wt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Wt=0;Wt<rt.locationSize;Wt++)g(rt.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Wt=0;Wt<rt.locationSize;Wt++)w(rt.location+Wt,st/rt.locationSize,Zt,I,Ct*Xt,(Ot+st/rt.locationSize*Wt)*Xt,nt)}else{if(Pt.isInstancedBufferAttribute){for(let ht=0;ht<rt.locationSize;ht++)p(rt.location+ht,Pt.meshPerAttribute);b.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let ht=0;ht<rt.locationSize;ht++)g(rt.location+ht);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let ht=0;ht<rt.locationSize;ht++)w(rt.location+ht,st/rt.locationSize,Zt,I,st*Xt,st/rt.locationSize*ht*Xt,nt)}}else if(at!==void 0){const I=at[ot];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(rt.location,I);break;case 3:i.vertexAttrib3fv(rt.location,I);break;case 4:i.vertexAttrib4fv(rt.location,I);break;default:i.vertexAttrib1fv(rt.location,I)}}}}M()}function E(){U();for(const b in n){const P=n[b];for(const X in P){const tt=P[X];for(const ct in tt)u(tt[ct].object),delete tt[ct];delete P[X]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const X in P){const tt=P[X];for(const ct in tt)u(tt[ct].object),delete tt[ct];delete P[X]}delete n[b.id]}function C(b){for(const P in n){const X=n[P];if(X[b.id]===void 0)continue;const tt=X[b.id];for(const ct in tt)u(tt[ct].object),delete tt[ct];delete X[b.id]}}function U(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function P1(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function L1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==mi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const U=C===yo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ci&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bi&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function D1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ps,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{const M=r?0:n,w=M*4;let _=p.clippingState||null;c.value=_,_=u(m,f,w,d);for(let E=0;E!==w;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,_=d;w!==v;++w,_+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function I1(i){let t=new WeakMap;function e(o,a){return a===wa?o.mapping=Cr:a===Yc&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===wa||a===Yc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Zd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Mr=4,mh=[.125,.215,.35,.446,.526,.582],Is=20,Cc=new J0,gh=new zt;let Rc=null,Pc=0,Lc=0,Dc=!1;const Ls=(1+Math.sqrt(5))/2,xr=1/Ls,xh=[new N(-Ls,xr,0),new N(Ls,xr,0),new N(-xr,0,Ls),new N(xr,0,Ls),new N(0,Ls,-xr),new N(0,Ls,xr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],U1=new N;class Ll{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=U1}=r;Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Pc,Lc),this._renderer.xr.enabled=Dc,t.scissorTest=!1,oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:yo,format:mi,colorSpace:Lr,depthBuffer:!1},s=vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N1(r)),this._blurMaterial=z1(r,t,e)}return s}_compileMaterial(t){const e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,n,s,r){const c=new Yn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(gh),h.toneMapping=fs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new fn({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),g=new gt(new dn,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(gh),p=!0);for(let w=0;w<6;w++){const _=w%3;_===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):_===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));const E=this._cubeSize;oa(s,_*E,w>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Cr||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Cc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xh[(s-r-1)%xh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new gt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):Is;g>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Is}`);const p=[];let M=0;for(let C=0;C<Is;++C){const U=C/v,S=Math.exp(-U*U/2);p.push(S),C===0?M+=S:C<g&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:w}=this;f.dTheta.value=m,f.mipInt.value=w-n;const _=this._sizeLods[s],E=3*_*(s>w-Mr?s-w+Mr:0),A=4*(this._cubeSize-_);oa(e,E,A,3*_,2*_),c.setRenderTarget(e),c.render(h,Cc)}}function N1(i){const t=[],e=[],n=[];let s=i;const r=i-Mr+1+mh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Mr?c=mh[o-i+Mr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*d),w=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let A=0;A<d;A++){const C=A%3*2/3-1,U=A>2?0:-1,S=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];M.set(S,v*m*A),w.set(f,g*m*A);const b=[A,A,A,A,A,A];_.set(b,p*m*A)}const E=new Be;E.setAttribute("position",new He(M,v)),E.setAttribute("uv",new He(w,g)),E.setAttribute("faceIndex",new He(_,p)),t.push(E),s>Mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vh(i,t,e){const n=new Hs(i,t,e);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function z1(i,t,e){const n=new Float32Array(Is),s=new N(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ou(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function _h(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function yh(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function ou(){return`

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
	`}function F1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===wa||c===Yc,u=c===Cr||c===Rr;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ll(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Ll(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function k1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function O1(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let w=0,_=M.length;w<_;w+=3){const E=M[w+0],A=M[w+1],C=M[w+2];f.push(E,A,A,C,C,E)}}else if(m!==void 0){const M=m.array;v=m.version;for(let w=0,_=M.length/3-1;w<_;w+=3){const E=w+0,A=w+1,C=w+2;f.push(E,A,A,C,C,E)}}else return;const g=new(A0(f)?D0:L0)(f,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function B1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function G1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H1(i,t,e){const n=new WeakMap,s=new Ne;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let b=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let E=a.attributes.position.count*_,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*A*4*h),U=new C0(C,E,A,h);U.type=bi,U.needsUpdate=!0;const S=_*4;for(let P=0;P<h;P++){const X=p[P],tt=M[P],ct=w[P],et=E*A*4*P;for(let at=0;at<X.count;at++){const ot=at*S;m===!0&&(s.fromBufferAttribute(X,at),C[et+ot+0]=s.x,C[et+ot+1]=s.y,C[et+ot+2]=s.z,C[et+ot+3]=0),v===!0&&(s.fromBufferAttribute(tt,at),C[et+ot+4]=s.x,C[et+ot+5]=s.y,C[et+ot+6]=s.z,C[et+ot+7]=0),g===!0&&(s.fromBufferAttribute(ct,at),C[et+ot+8]=s.x,C[et+ot+9]=s.y,C[et+ot+10]=s.z,C[et+ot+11]=ct.itemSize===4?s.w:1)}}f={count:h,texture:U,size:new Ft(E,A)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function V1(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Q0=new Tn,Mh=new O0(1,1),tf=new C0,ef=new Dd,nf=new N0,wh=[],bh=[],Sh=new Float32Array(16),Eh=new Float32Array(9),Th=new Float32Array(4);function Or(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xa(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function Y1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),sn(e,n)}}function Z1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),sn(e,n)}}function K1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),sn(e,n)}}function J1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function ex(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function rx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=T0,r=Mh):r=Q0,e.setTexture2D(t||r,s)}function ox(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function ax(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nf,s)}function cx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function lx(i){switch(i){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return $1;case 35674:return Y1;case 35675:return Z1;case 35676:return K1;case 5124:case 35670:return J1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(i,t){i.uniform1fv(this.addr,t)}function hx(i,t){const e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function fx(i,t){const e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function dx(i,t){const e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function px(i,t){const e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mx(i,t){const e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gx(i,t){const e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xx(i,t){i.uniform1iv(this.addr,t)}function vx(i,t){i.uniform2iv(this.addr,t)}function _x(i,t){i.uniform3iv(this.addr,t)}function yx(i,t){i.uniform4iv(this.addr,t)}function Mx(i,t){i.uniform1uiv(this.addr,t)}function wx(i,t){i.uniform2uiv(this.addr,t)}function bx(i,t){i.uniform3uiv(this.addr,t)}function Sx(i,t){i.uniform4uiv(this.addr,t)}function Ex(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Q0,r[o])}function Tx(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ef,r[o])}function Ax(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nf,r[o])}function Cx(i,t,e){const n=this.cache,s=t.length,r=Xa(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tf,r[o])}function Rx(i){switch(i){case 5126:return ux;case 35664:return hx;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return _x;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return wx;case 36295:return bx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Cx}}class Px{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lx(e.type)}}class Lx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rx(e.type)}}class Dx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Ah(i,t){i.seq.push(t),i.map[t.id]=t}function Ix(i,t,e){const n=i.name,s=n.length;for(Ic.lastIndex=0;;){const r=Ic.exec(n),o=Ic.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ah(e,l===void 0?new Px(a,i,t):new Lx(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Dx(a),Ah(e,h)),e=h}}}class va{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ix(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ch(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ux=37297;let Nx=0;function zx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rh=new pe;function Fx(i){Te._getMatrix(Rh,Te.workingColorSpace,i);const t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zx(i.getShaderSource(t),a)}else return r}function kx(i,t){const e=Fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ox(i,t){let e;switch(t){case ad:e="Linear";break;case cd:e="Reinhard";break;case ld:e="Cineon";break;case x0:e="ACESFilmic";break;case hd:e="AgX";break;case fd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const aa=new N;function Bx(){Te.getLuminanceCoefficients(aa);const i=aa.x.toFixed(4),t=aa.y.toFixed(4),e=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Hx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function Lh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(Wx,qx)}const Xx=new Map;function qx(i,t){let e=ge[t];if(e===void 0){const n=Xx.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dl(e)}const $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace($x,Yx)}function Yx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===m0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===g0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Kx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cr:case Rr:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rr&&(t="ENVMAP_MODE_REFRACTION"),t}function jx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case od:t="ENVMAP_BLENDING_ADD";break}return t}function Qx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Zx(e),l=Kx(e),u=Jx(e),h=jx(e),f=Qx(e),d=Gx(e),m=Hx(r),v=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),p.length>0&&(p+=`
`)):(g=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?ge.tonemapping_pars_fragment:"",e.toneMapping!==fs?Ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,kx("linearToOutputTexel",e.outputColorSpace),Bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=Dl(o),o=Lh(o,e),o=Dh(o,e),a=Dl(a),a=Lh(a,e),a=Dh(a,e),o=Ih(o),a=Ih(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=M+g+o,_=M+p+a,E=Ch(s,s.VERTEX_SHADER,w),A=Ch(s,s.FRAGMENT_SHADER,_);s.attachShader(v,E),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(v)||"",tt=s.getShaderInfoLog(E)||"",ct=s.getShaderInfoLog(A)||"",et=X.trim(),at=tt.trim(),ot=ct.trim();let rt=!0,Pt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,A);else{const I=Ph(s,E,"vertex"),st=Ph(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+et+`
`+I+`
`+st)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(at===""||ot==="")&&(Pt=!1);Pt&&(P.diagnostics={runnable:rt,programLog:et,vertexShader:{log:at,prefix:g},fragmentShader:{log:ot,prefix:p}})}s.deleteShader(E),s.deleteShader(A),U=new va(s,v),S=Vx(s,v)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Ux)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=A,this}let ev=0;class nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new iv(t),e.set(t,n)),n}}class iv{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}}function sv(i,t,e,n,s,r,o){const a=new R0,c=new nv,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,P,X,tt){const ct=X.fog,et=tt.geometry,at=S.isMeshStandardMaterial?X.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||at),rt=ot&&ot.mapping===Ha?ot.image.height:null,Pt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const I=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,st=I!==void 0?I.length:0;let bt=0;et.morphAttributes.position!==void 0&&(bt=1),et.morphAttributes.normal!==void 0&&(bt=2),et.morphAttributes.color!==void 0&&(bt=3);let $t,Zt,Xt,nt;if(Pt){const Ee=vi[Pt];$t=Ee.vertexShader,Zt=Ee.fragmentShader}else $t=S.vertexShader,Zt=S.fragmentShader,c.update(S),Xt=c.getVertexShaderID(S),nt=c.getFragmentShaderID(S);const ht=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Ot=tt.isInstancedMesh===!0,Wt=tt.isBatchedMesh===!0,le=!!S.map,Me=!!S.matcap,z=!!ot,wt=!!S.aoMap,xt=!!S.lightMap,dt=!!S.bumpMap,pt=!!S.normalMap,Dt=!!S.displacementMap,Tt=!!S.emissiveMap,It=!!S.metalnessMap,ce=!!S.roughnessMap,oe=S.anisotropy>0,R=S.clearcoat>0,y=S.dispersion>0,W=S.iridescence>0,it=S.sheen>0,_t=S.transmission>0,ut=oe&&!!S.anisotropyMap,Kt=R&&!!S.clearcoatMap,Z=R&&!!S.clearcoatNormalMap,lt=R&&!!S.clearcoatRoughnessMap,K=W&&!!S.iridescenceMap,H=W&&!!S.iridescenceThicknessMap,$=it&&!!S.sheenColorMap,ft=it&&!!S.sheenRoughnessMap,vt=!!S.specularMap,yt=!!S.specularColorMap,Yt=!!S.specularIntensityMap,O=_t&&!!S.transmissionMap,At=_t&&!!S.thicknessMap,Rt=!!S.gradientMap,Jt=!!S.alphaMap,Lt=S.alphaTest>0,St=!!S.alphaHash,se=!!S.extensions;let ue=fs;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ue=i.toneMapping);const Ce={shaderID:Pt,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:Zt,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&tt._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&tt.instanceColor!==null,instancingMorph:Ot&&tt.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Lr,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:Me,envMap:z,envMapMode:z&&ot.mapping,envMapCubeUVHeight:rt,aoMap:wt,lightMap:xt,bumpMap:dt,normalMap:pt,displacementMap:f&&Dt,emissiveMap:Tt,normalMapObjectSpace:pt&&S.normalMapType===gd,normalMapTangentSpace:pt&&S.normalMapType===Zl,metalnessMap:It,roughnessMap:ce,anisotropy:oe,anisotropyMap:ut,clearcoat:R,clearcoatMap:Kt,clearcoatNormalMap:Z,clearcoatRoughnessMap:lt,dispersion:y,iridescence:W,iridescenceMap:K,iridescenceThicknessMap:H,sheen:it,sheenColorMap:$,sheenRoughnessMap:ft,specularMap:vt,specularColorMap:yt,specularIntensityMap:Yt,transmission:_t,transmissionMap:O,thicknessMap:At,gradientMap:Rt,opaque:S.transparent===!1&&S.blending===Sr&&S.alphaToCoverage===!1,alphaMap:Jt,alphaTest:Lt,alphaHash:St,combine:S.combine,mapUv:le&&v(S.map.channel),aoMapUv:wt&&v(S.aoMap.channel),lightMapUv:xt&&v(S.lightMap.channel),bumpMapUv:dt&&v(S.bumpMap.channel),normalMapUv:pt&&v(S.normalMap.channel),displacementMapUv:Dt&&v(S.displacementMap.channel),emissiveMapUv:Tt&&v(S.emissiveMap.channel),metalnessMapUv:It&&v(S.metalnessMap.channel),roughnessMapUv:ce&&v(S.roughnessMap.channel),anisotropyMapUv:ut&&v(S.anisotropyMap.channel),clearcoatMapUv:Kt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Z&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:H&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:$&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&v(S.sheenRoughnessMap.channel),specularMapUv:vt&&v(S.specularMap.channel),specularColorMapUv:yt&&v(S.specularColorMap.channel),specularIntensityMapUv:Yt&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:At&&v(S.thicknessMap.channel),alphaMapUv:Jt&&v(S.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(pt||oe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!et.attributes.uv&&(le||Jt),fog:!!ct,useFog:S.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ct,skinning:tt.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&Te.getTransfer(S.map.colorSpace)===Ie,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&Te.getTransfer(S.emissiveMap.colorSpace)===Ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ke,flipSided:S.side===Fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:se&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&S.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(b,S),w(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function w(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=m[S.type];let P;if(b){const X=vi[b];P=Xd.clone(X.uniforms)}else P=S.uniforms;return P}function E(S,b){let P;for(let X=0,tt=u.length;X<tt;X++){const ct=u[X];if(ct.cacheKey===b){P=ct,++P.usedTimes;break}}return P===void 0&&(P=new tv(i,b,S,r),u.push(P)),P}function A(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function C(S){c.remove(S)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:U}}function rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function a(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||ov),n.length>1&&n.sort(f||Nh),s.length>1&&s.sort(f||Nh)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function av(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new zh,i.set(n,[o])):s>=r.length?(o=new zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new zt};break;case"SpotLight":e={position:new N,direction:new N,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function lv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let uv=0;function hv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){const t=new cv,e=lv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new be,o=new be;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,M=0,w=0,_=0,E=0,A=0,C=0;l.sort(hv);for(let S=0,b=l.length;S<b;S++){const P=l[S],X=P.color,tt=P.intensity,ct=P.distance,et=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=X.r*tt,h+=X.g*tt,f+=X.b*tt;else if(P.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(P.sh.coefficients[at],tt);C++}else if(P.isDirectionalLight){const at=t.get(P);if(at.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ot=P.shadow,rt=e.get(P);rt.shadowIntensity=ot.intensity,rt.shadowBias=ot.bias,rt.shadowNormalBias=ot.normalBias,rt.shadowRadius=ot.radius,rt.shadowMapSize=ot.mapSize,n.directionalShadow[d]=rt,n.directionalShadowMap[d]=et,n.directionalShadowMatrix[d]=P.shadow.matrix,M++}n.directional[d]=at,d++}else if(P.isSpotLight){const at=t.get(P);at.position.setFromMatrixPosition(P.matrixWorld),at.color.copy(X).multiplyScalar(tt),at.distance=ct,at.coneCos=Math.cos(P.angle),at.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),at.decay=P.decay,n.spot[v]=at;const ot=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,ot.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=ot.matrix,P.castShadow){const rt=e.get(P);rt.shadowIntensity=ot.intensity,rt.shadowBias=ot.bias,rt.shadowNormalBias=ot.normalBias,rt.shadowRadius=ot.radius,rt.shadowMapSize=ot.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=et,_++}v++}else if(P.isRectAreaLight){const at=t.get(P);at.color.copy(X).multiplyScalar(tt),at.halfWidth.set(P.width*.5,0,0),at.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=at,g++}else if(P.isPointLight){const at=t.get(P);if(at.color.copy(P.color).multiplyScalar(P.intensity),at.distance=P.distance,at.decay=P.decay,P.castShadow){const ot=P.shadow,rt=e.get(P);rt.shadowIntensity=ot.intensity,rt.shadowBias=ot.bias,rt.shadowNormalBias=ot.normalBias,rt.shadowRadius=ot.radius,rt.shadowMapSize=ot.mapSize,rt.shadowCameraNear=ot.camera.near,rt.shadowCameraFar=ot.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=at,m++}else if(P.isHemisphereLight){const at=t.get(P);at.skyColor.copy(P.color).multiplyScalar(tt),at.groundColor.copy(P.groundColor).multiplyScalar(tt),n.hemi[p]=at,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==w||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,U.directionalLength=d,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=w,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=C,n.version=uv++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const w=l[p];if(w.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(w.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(w.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Fh(i){const t=new fv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function dv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Fh(i),t.set(s,[a])):r>=o.length?(a=new Fh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(i,t,e){let n=new Ql;const s=new Ft,r=new Ft,o=new Ne,a=new kp({depthPacking:md}),c=new Op,l={},u=e.maxTextureSize,h={[Wi]:Fn,[Fn]:Wi,[ke]:ke},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Be;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new gt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=m0;let p=this.type;this.render=function(A,C,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),X=i.state;X.setBlending(hs),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const tt=p!==Oi&&this.type===Oi,ct=p===Oi&&this.type!==Oi;for(let et=0,at=A.length;et<at;et++){const ot=A[et],rt=ot.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);const Pt=rt.getFrameExtents();if(s.multiply(Pt),r.copy(rt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Pt.x),s.x=r.x*Pt.x,rt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Pt.y),s.y=r.y*Pt.y,rt.mapSize.y=r.y)),rt.map===null||tt===!0||ct===!0){const st=this.type!==Oi?{minFilter:Zn,magFilter:Zn}:{};rt.map!==null&&rt.map.dispose(),rt.map=new Hs(s.x,s.y,st),rt.map.texture.name=ot.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();const I=rt.getViewportCount();for(let st=0;st<I;st++){const bt=rt.getViewport(st);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),X.viewport(o),rt.updateMatrices(ot,st),n=rt.getFrustum(),_(C,U,rt.camera,ot,this.type)}rt.isPointLightShadow!==!0&&this.type===Oi&&M(rt,U),rt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,P)};function M(A,C){const U=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hs(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,U,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,U,d,v,null)}function w(A,C,U,S){let b=null;const P=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)b=P;else if(b=U.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const X=b.uuid,tt=C.uuid;let ct=l[X];ct===void 0&&(ct={},l[X]=ct);let et=ct[tt];et===void 0&&(et=b.clone(),ct[tt]=et,C.addEventListener("dispose",E)),b=et}if(b.visible=C.visible,b.wireframe=C.wireframe,S===Oi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const X=i.properties.get(b);X.light=U}return b}function _(A,C,U,S,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Oi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const tt=t.update(A),ct=A.material;if(Array.isArray(ct)){const et=tt.groups;for(let at=0,ot=et.length;at<ot;at++){const rt=et[at],Pt=ct[rt.materialIndex];if(Pt&&Pt.visible){const I=w(A,Pt,S,b);A.onBeforeShadow(i,A,C,U,tt,I,rt),i.renderBufferDirect(U,null,tt,I,A,rt),A.onAfterShadow(i,A,C,U,tt,I,rt)}}}else if(ct.visible){const et=w(A,ct,S,b);A.onBeforeShadow(i,A,C,U,tt,et,null),i.renderBufferDirect(U,null,tt,et,A,null),A.onAfterShadow(i,A,C,U,tt,et,null)}}const X=A.children;for(let tt=0,ct=X.length;tt<ct;tt++)_(X[tt],C,U,S,b)}function E(A){A.target.removeEventListener("dispose",E);for(const U in l){const S=l[U],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const xv={[Gc]:Hc,[Vc]:qc,[Wc]:$c,[Ar]:Xc,[Hc]:Gc,[qc]:Vc,[$c]:Wc,[Xc]:Ar};function vv(i,t){function e(){let O=!1;const At=new Ne;let Rt=null;const Jt=new Ne(0,0,0,0);return{setMask:function(Lt){Rt!==Lt&&!O&&(i.colorMask(Lt,Lt,Lt,Lt),Rt=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,St,se,ue,Ce){Ce===!0&&(Lt*=ue,St*=ue,se*=ue),At.set(Lt,St,se,ue),Jt.equals(At)===!1&&(i.clearColor(Lt,St,se,ue),Jt.copy(At))},reset:function(){O=!1,Rt=null,Jt.set(-1,0,0,0)}}}function n(){let O=!1,At=!1,Rt=null,Jt=null,Lt=null;return{setReversed:function(St){if(At!==St){const se=t.get("EXT_clip_control");St?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),At=St;const ue=Lt;Lt=null,this.setClear(ue)}},getReversed:function(){return At},setTest:function(St){St?ht(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(St){Rt!==St&&!O&&(i.depthMask(St),Rt=St)},setFunc:function(St){if(At&&(St=xv[St]),Jt!==St){switch(St){case Gc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case qc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Jt=St}},setLocked:function(St){O=St},setClear:function(St){Lt!==St&&(At&&(St=1-St),i.clearDepth(St),Lt=St)},reset:function(){O=!1,Rt=null,Jt=null,Lt=null,At=!1}}}function s(){let O=!1,At=null,Rt=null,Jt=null,Lt=null,St=null,se=null,ue=null,Ce=null;return{setTest:function(Ee){O||(Ee?ht(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Ee){At!==Ee&&!O&&(i.stencilMask(Ee),At=Ee)},setFunc:function(Ee,Qn,Vn){(Rt!==Ee||Jt!==Qn||Lt!==Vn)&&(i.stencilFunc(Ee,Qn,Vn),Rt=Ee,Jt=Qn,Lt=Vn)},setOp:function(Ee,Qn,Vn){(St!==Ee||se!==Qn||ue!==Vn)&&(i.stencilOp(Ee,Qn,Vn),St=Ee,se=Qn,ue=Vn)},setLocked:function(Ee){O=Ee},setClear:function(Ee){Ce!==Ee&&(i.clearStencil(Ee),Ce=Ee)},reset:function(){O=!1,At=null,Rt=null,Jt=null,Lt=null,St=null,se=null,ue=null,Ce=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,M=null,w=null,_=null,E=null,A=null,C=new zt(0,0,0),U=0,S=!1,b=null,P=null,X=null,tt=null,ct=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let at=!1,ot=0;const rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(rt)[1]),at=ot>=1):rt.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),at=ot>=2);let Pt=null,I={};const st=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),$t=new Ne().fromArray(st),Zt=new Ne().fromArray(bt);function Xt(O,At,Rt,Jt){const Lt=new Uint8Array(4),St=i.createTexture();i.bindTexture(O,St),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<Rt;se++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Jt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(At+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return St}const nt={};nt[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Ar),dt(!1),pt(Cu),ht(i.CULL_FACE),wt(hs);function ht(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ct(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ot(O,At){return h[O]!==At?(i.bindFramebuffer(O,At),h[O]=At,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Wt(O,At){let Rt=d,Jt=!1;if(O){Rt=f.get(At),Rt===void 0&&(Rt=[],f.set(At,Rt));const Lt=O.textures;if(Rt.length!==Lt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,se=Lt.length;St<se;St++)Rt[St]=i.COLOR_ATTACHMENT0+St;Rt.length=Lt.length,Jt=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Jt=!0);Jt&&i.drawBuffers(Rt)}function le(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const Me={[Ds]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};Me[Wf]=i.MIN,Me[Xf]=i.MAX;const z={[qf]:i.ZERO,[$f]:i.ONE,[Yf]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(O,At,Rt,Jt,Lt,St,se,ue,Ce,Ee){if(O===hs){v===!0&&(Ct(i.BLEND),v=!1);return}if(v===!1&&(ht(i.BLEND),v=!0),O!==Gf){if(O!==g||Ee!==S){if((p!==Ds||_!==Ds)&&(i.blendEquation(i.FUNC_ADD),p=Ds,_=Ds),Ee)switch(O){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,w=null,E=null,A=null,C.set(0,0,0),U=0,g=O,S=Ee}return}Lt=Lt||At,St=St||Rt,se=se||Jt,(At!==p||Lt!==_)&&(i.blendEquationSeparate(Me[At],Me[Lt]),p=At,_=Lt),(Rt!==M||Jt!==w||St!==E||se!==A)&&(i.blendFuncSeparate(z[Rt],z[Jt],z[St],z[se]),M=Rt,w=Jt,E=St,A=se),(ue.equals(C)===!1||Ce!==U)&&(i.blendColor(ue.r,ue.g,ue.b,Ce),C.copy(ue),U=Ce),g=O,S=!1}function xt(O,At){O.side===ke?Ct(i.CULL_FACE):ht(i.CULL_FACE);let Rt=O.side===Fn;At&&(Rt=!Rt),dt(Rt),O.blending===Sr&&O.transparent===!1?wt(hs):wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Jt=O.stencilWrite;a.setTest(Jt),Jt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function pt(O){O!==Of?(ht(i.CULL_FACE),O!==P&&(O===Cu?i.cullFace(i.BACK):O===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),P=O}function Dt(O){O!==X&&(at&&i.lineWidth(O),X=O)}function Tt(O,At,Rt){O?(ht(i.POLYGON_OFFSET_FILL),(tt!==At||ct!==Rt)&&(i.polygonOffset(At,Rt),tt=At,ct=Rt)):Ct(i.POLYGON_OFFSET_FILL)}function It(O){O?ht(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function ce(O){O===void 0&&(O=i.TEXTURE0+et-1),Pt!==O&&(i.activeTexture(O),Pt=O)}function oe(O,At,Rt){Rt===void 0&&(Pt===null?Rt=i.TEXTURE0+et-1:Rt=Pt);let Jt=I[Rt];Jt===void 0&&(Jt={type:void 0,texture:void 0},I[Rt]=Jt),(Jt.type!==O||Jt.texture!==At)&&(Pt!==Rt&&(i.activeTexture(Rt),Pt=Rt),i.bindTexture(O,At||nt[O]),Jt.type=O,Jt.texture=At)}function R(){const O=I[Pt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(O){$t.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),$t.copy(O))}function ft(O){Zt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Zt.copy(O))}function vt(O,At){let Rt=l.get(At);Rt===void 0&&(Rt=new WeakMap,l.set(At,Rt));let Jt=Rt.get(O);Jt===void 0&&(Jt=i.getUniformBlockIndex(At,O.name),Rt.set(O,Jt))}function yt(O,At){const Jt=l.get(At).get(O);c.get(At)!==Jt&&(i.uniformBlockBinding(At,Jt,O.__bindingPointIndex),c.set(At,Jt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Pt=null,I={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,M=null,w=null,_=null,E=null,A=null,C=new zt(0,0,0),U=0,S=!1,b=null,P=null,X=null,tt=null,ct=null,$t.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Ct,bindFramebuffer:Ot,drawBuffers:Wt,useProgram:le,setBlending:wt,setMaterial:xt,setFlipSided:dt,setCullFace:pt,setLineWidth:Dt,setPolygonOffset:Tt,setScissorTest:It,activeTexture:ce,bindTexture:oe,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:K,texImage3D:H,updateUBOMapping:vt,uniformBlockBinding:yt,texStorage2D:Z,texStorage3D:lt,texSubImage2D:it,texSubImage3D:_t,compressedTexSubImage2D:ut,compressedTexSubImage3D:Kt,scissor:$,viewport:ft,reset:Yt}}function _v(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return d?new OffscreenCanvas(R,y):Ea("canvas")}function v(R,y,W){let it=1;const _t=oe(R);if((_t.width>W||_t.height>W)&&(it=W/Math.max(_t.width,_t.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ut=Math.floor(it*_t.width),Kt=Math.floor(it*_t.height);h===void 0&&(h=m(ut,Kt));const Z=y?m(ut,Kt):h;return Z.width=ut,Z.height=Kt,Z.getContext("2d").drawImage(R,0,0,ut,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ut+"x"+Kt+")."),Z}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,y,W,it,_t=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut=y;if(y===i.RED&&(W===i.FLOAT&&(ut=i.R32F),W===i.HALF_FLOAT&&(ut=i.R16F),W===i.UNSIGNED_BYTE&&(ut=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.R8UI),W===i.UNSIGNED_SHORT&&(ut=i.R16UI),W===i.UNSIGNED_INT&&(ut=i.R32UI),W===i.BYTE&&(ut=i.R8I),W===i.SHORT&&(ut=i.R16I),W===i.INT&&(ut=i.R32I)),y===i.RG&&(W===i.FLOAT&&(ut=i.RG32F),W===i.HALF_FLOAT&&(ut=i.RG16F),W===i.UNSIGNED_BYTE&&(ut=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.RG8UI),W===i.UNSIGNED_SHORT&&(ut=i.RG16UI),W===i.UNSIGNED_INT&&(ut=i.RG32UI),W===i.BYTE&&(ut=i.RG8I),W===i.SHORT&&(ut=i.RG16I),W===i.INT&&(ut=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),W===i.UNSIGNED_INT&&(ut=i.RGB32UI),W===i.BYTE&&(ut=i.RGB8I),W===i.SHORT&&(ut=i.RGB16I),W===i.INT&&(ut=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),W===i.UNSIGNED_INT&&(ut=i.RGBA32UI),W===i.BYTE&&(ut=i.RGBA8I),W===i.SHORT&&(ut=i.RGBA16I),W===i.INT&&(ut=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),y===i.RGBA){const Kt=_t?ba:Te.getTransfer(it);W===i.FLOAT&&(ut=i.RGBA32F),W===i.HALF_FLOAT&&(ut=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ut=Kt===Ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(R,y){let W;return R?y===null||y===Gs||y===ho?W=i.DEPTH24_STENCIL8:y===bi?W=i.DEPTH32F_STENCIL8:y===uo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gs||y===ho?W=i.DEPTH_COMPONENT24:y===bi?W=i.DEPTH_COMPONENT32F:y===uo&&(W=i.DEPTH_COMPONENT16),W}function E(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zn&&R.minFilter!==oi?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function A(R){const y=R.target;y.removeEventListener("dispose",A),U(y),y.isVideoTexture&&u.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),b(y)}function U(R){const y=n.get(R);if(y.__webglInit===void 0)return;const W=R.source,it=f.get(W);if(it){const _t=it[y.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&S(R),Object.keys(it).length===0&&f.delete(W)}n.remove(R)}function S(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const W=R.source,it=f.get(W);delete it[y.__cacheKey],o.memory.textures--}function b(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let _t=0;_t<y.__webglFramebuffer[it].length;_t++)i.deleteFramebuffer(y.__webglFramebuffer[it][_t]);else i.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)i.deleteFramebuffer(y.__webglFramebuffer[it]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const W=R.textures;for(let it=0,_t=W.length;it<_t;it++){const ut=n.get(W[it]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(W[it])}n.remove(R)}let P=0;function X(){P=0}function tt(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function ct(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function et(R,y){const W=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(W,R,y);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function at(R,y){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){nt(W,R,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function ot(R,y){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){nt(W,R,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function rt(R,y){const W=n.get(R);if(R.version>0&&W.__version!==R.version){ht(W,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}const Pt={[Pr]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[Zc]:i.MIRRORED_REPEAT},I={[Zn]:i.NEAREST,[dd]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},st={[xd]:i.NEVER,[bd]:i.ALWAYS,[vd]:i.LESS,[T0]:i.LEQUAL,[_d]:i.EQUAL,[wd]:i.GEQUAL,[yd]:i.GREATER,[Md]:i.NOTEQUAL};function bt(R,y){if(y.type===bi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===oi||y.magFilter===Ka||y.magFilter===Ro||y.magFilter===cs||y.minFilter===oi||y.minFilter===Ka||y.minFilter===Ro||y.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Pt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Pt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Pt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,I[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,I[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,st[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Zn||y.minFilter!==Ro&&y.minFilter!==cs||y.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function $t(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",A));const it=y.source;let _t=f.get(it);_t===void 0&&(_t={},f.set(it,_t));const ut=ct(y);if(ut!==R.__cacheKey){_t[ut]===void 0&&(_t[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),_t[ut].usedTimes++;const Kt=_t[R.__cacheKey];Kt!==void 0&&(_t[R.__cacheKey].usedTimes--,Kt.usedTimes===0&&S(y)),R.__cacheKey=ut,R.__webglTexture=_t[ut].texture}return W}function Zt(R,y,W){return Math.floor(Math.floor(R/W)/y)}function Xt(R,y,W,it){const ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,it,y.data);else{ut.sort((H,$)=>H.start-$.start);let Kt=0;for(let H=1;H<ut.length;H++){const $=ut[Kt],ft=ut[H],vt=$.start+$.count,yt=Zt(ft.start,y.width,4),Yt=Zt($.start,y.width,4);ft.start<=vt+1&&yt===Yt&&Zt(ft.start+ft.count-1,y.width,4)===yt?$.count=Math.max($.count,ft.start+ft.count-$.start):(++Kt,ut[Kt]=ft)}ut.length=Kt+1;const Z=i.getParameter(i.UNPACK_ROW_LENGTH),lt=i.getParameter(i.UNPACK_SKIP_PIXELS),K=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let H=0,$=ut.length;H<$;H++){const ft=ut[H],vt=Math.floor(ft.start/4),yt=Math.ceil(ft.count/4),Yt=vt%y.width,O=Math.floor(vt/y.width),At=yt,Rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Yt,O,At,Rt,W,it,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Z),i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function nt(R,y,W){let it=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=i.TEXTURE_3D);const _t=$t(R,y),ut=y.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+W);const Kt=n.get(ut);if(ut.version!==Kt.__version||_t===!0){e.activeTexture(i.TEXTURE0+W);const Z=Te.getPrimaries(Te.workingColorSpace),lt=y.colorSpace===rs?null:Te.getPrimaries(y.colorSpace),K=y.colorSpace===rs||Z===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let H=v(y.image,!1,s.maxTextureSize);H=ce(y,H);const $=r.convert(y.format,y.colorSpace),ft=r.convert(y.type);let vt=w(y.internalFormat,$,ft,y.colorSpace,y.isVideoTexture);bt(it,y);let yt;const Yt=y.mipmaps,O=y.isVideoTexture!==!0,At=Kt.__version===void 0||_t===!0,Rt=ut.dataReady,Jt=E(y,H);if(y.isDepthTexture)vt=_(y.format===po,y.type),At&&(O?e.texStorage2D(i.TEXTURE_2D,1,vt,H.width,H.height):e.texImage2D(i.TEXTURE_2D,0,vt,H.width,H.height,0,$,ft,null));else if(y.isDataTexture)if(Yt.length>0){O&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Yt[0].width,Yt[0].height);for(let Lt=0,St=Yt.length;Lt<St;Lt++)yt=Yt[Lt],O?Rt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,yt.width,yt.height,$,ft,yt.data):e.texImage2D(i.TEXTURE_2D,Lt,vt,yt.width,yt.height,0,$,ft,yt.data);y.generateMipmaps=!1}else O?(At&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,H.width,H.height),Rt&&Xt(y,H,$,ft)):e.texImage2D(i.TEXTURE_2D,0,vt,H.width,H.height,0,$,ft,H.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){O&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,vt,Yt[0].width,Yt[0].height,H.depth);for(let Lt=0,St=Yt.length;Lt<St;Lt++)if(yt=Yt[Lt],y.format!==mi)if($!==null)if(O){if(Rt)if(y.layerUpdates.size>0){const se=ph(yt.width,yt.height,y.format,y.type);for(const ue of y.layerUpdates){const Ce=yt.data.subarray(ue*se/yt.data.BYTES_PER_ELEMENT,(ue+1)*se/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,ue,yt.width,yt.height,1,$,Ce)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,yt.width,yt.height,H.depth,$,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,vt,yt.width,yt.height,H.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,yt.width,yt.height,H.depth,$,ft,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,vt,yt.width,yt.height,H.depth,0,$,ft,yt.data)}else{O&&At&&e.texStorage2D(i.TEXTURE_2D,Jt,vt,Yt[0].width,Yt[0].height);for(let Lt=0,St=Yt.length;Lt<St;Lt++)yt=Yt[Lt],y.format!==mi?$!==null?O?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,yt.width,yt.height,$,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,vt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Rt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,yt.width,yt.height,$,ft,yt.data):e.texImage2D(i.TEXTURE_2D,Lt,vt,yt.width,yt.height,0,$,ft,yt.data)}else if(y.isDataArrayTexture)if(O){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,vt,H.width,H.height,H.depth),Rt)if(y.layerUpdates.size>0){const Lt=ph(H.width,H.height,y.format,y.type);for(const St of y.layerUpdates){const se=H.data.subarray(St*Lt/H.data.BYTES_PER_ELEMENT,(St+1)*Lt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,H.width,H.height,1,$,ft,se)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,$,ft,H.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,H.width,H.height,H.depth,0,$,ft,H.data);else if(y.isData3DTexture)O?(At&&e.texStorage3D(i.TEXTURE_3D,Jt,vt,H.width,H.height,H.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,$,ft,H.data)):e.texImage3D(i.TEXTURE_3D,0,vt,H.width,H.height,H.depth,0,$,ft,H.data);else if(y.isFramebufferTexture){if(At)if(O)e.texStorage2D(i.TEXTURE_2D,Jt,vt,H.width,H.height);else{let Lt=H.width,St=H.height;for(let se=0;se<Jt;se++)e.texImage2D(i.TEXTURE_2D,se,vt,Lt,St,0,$,ft,null),Lt>>=1,St>>=1}}else if(Yt.length>0){if(O&&At){const Lt=oe(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,vt,Lt.width,Lt.height)}for(let Lt=0,St=Yt.length;Lt<St;Lt++)yt=Yt[Lt],O?Rt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,$,ft,yt):e.texImage2D(i.TEXTURE_2D,Lt,vt,$,ft,yt);y.generateMipmaps=!1}else if(O){if(At){const Lt=oe(H);e.texStorage2D(i.TEXTURE_2D,Jt,vt,Lt.width,Lt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$,ft,H)}else e.texImage2D(i.TEXTURE_2D,0,vt,$,ft,H);g(y)&&p(it),Kt.__version=ut.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ht(R,y,W){if(y.image.length!==6)return;const it=$t(R,y),_t=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const ut=n.get(_t);if(_t.version!==ut.__version||it===!0){e.activeTexture(i.TEXTURE0+W);const Kt=Te.getPrimaries(Te.workingColorSpace),Z=y.colorSpace===rs?null:Te.getPrimaries(y.colorSpace),lt=y.colorSpace===rs||Kt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const K=y.isCompressedTexture||y.image[0].isCompressedTexture,H=y.image[0]&&y.image[0].isDataTexture,$=[];for(let St=0;St<6;St++)!K&&!H?$[St]=v(y.image[St],!0,s.maxCubemapSize):$[St]=H?y.image[St].image:y.image[St],$[St]=ce(y,$[St]);const ft=$[0],vt=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),Yt=w(y.internalFormat,vt,yt,y.colorSpace),O=y.isVideoTexture!==!0,At=ut.__version===void 0||it===!0,Rt=_t.dataReady;let Jt=E(y,ft);bt(i.TEXTURE_CUBE_MAP,y);let Lt;if(K){O&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Yt,ft.width,ft.height);for(let St=0;St<6;St++){Lt=$[St].mipmaps;for(let se=0;se<Lt.length;se++){const ue=Lt[se];y.format!==mi?vt!==null?O?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,0,0,ue.width,ue.height,vt,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,Yt,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,0,0,ue.width,ue.height,vt,yt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se,Yt,ue.width,ue.height,0,vt,yt,ue.data)}}}else{if(Lt=y.mipmaps,O&&At){Lt.length>0&&Jt++;const St=oe($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Yt,St.width,St.height)}for(let St=0;St<6;St++)if(H){O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,$[St].width,$[St].height,vt,yt,$[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Yt,$[St].width,$[St].height,0,vt,yt,$[St].data);for(let se=0;se<Lt.length;se++){const Ce=Lt[se].image[St].image;O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,0,0,Ce.width,Ce.height,vt,yt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,Yt,Ce.width,Ce.height,0,vt,yt,Ce.data)}}else{O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,vt,yt,$[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Yt,vt,yt,$[St]);for(let se=0;se<Lt.length;se++){const ue=Lt[se];O?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,0,0,vt,yt,ue.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,se+1,Yt,vt,yt,ue.image[St])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),ut.__version=_t.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ct(R,y,W,it,_t,ut){const Kt=r.convert(W.format,W.colorSpace),Z=r.convert(W.type),lt=w(W.internalFormat,Kt,Z,W.colorSpace),K=n.get(y),H=n.get(W);if(H.__renderTarget=y,!K.__hasExternalTextures){const $=Math.max(1,y.width>>ut),ft=Math.max(1,y.height>>ut);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,ut,lt,$,ft,y.depth,0,Kt,Z,null):e.texImage2D(_t,ut,lt,$,ft,0,Kt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,_t,H.__webglTexture,0,Dt(y)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,_t,H.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(R,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const it=y.depthTexture,_t=it&&it.isDepthTexture?it.type:null,ut=_(y.stencilBuffer,_t),Kt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=Dt(y);Tt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,ut,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ut,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ut,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,R)}else{const it=y.textures;for(let _t=0;_t<it.length;_t++){const ut=it[_t],Kt=r.convert(ut.format,ut.colorSpace),Z=r.convert(ut.type),lt=w(ut.internalFormat,Kt,Z,ut.colorSpace),K=Dt(y);W&&Tt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,lt,y.width,y.height):Tt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,lt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(y.depthTexture);it.__renderTarget=y,(!it.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),et(y.depthTexture,0);const _t=it.__webglTexture,ut=Dt(y);if(y.depthTexture.format===fo)Tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(y.depthTexture.format===po)Tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function le(R){const y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){const _t=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",_t)};it.addEventListener("dispose",_t),y.__depthDisposeCallback=_t}y.__boundDepthTexture=it}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const it=R.texture.mipmaps;it&&it.length>0?Wt(y.__webglFramebuffer[0],R):Wt(y.__webglFramebuffer,R)}else if(W){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=i.createRenderbuffer(),Ot(y.__webglDepthbuffer[it],R,!1);else{const _t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ut)}}else{const it=R.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ot(y.__webglDepthbuffer,R,!1);else{const _t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ut)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(R,y,W){const it=n.get(R);y!==void 0&&Ct(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&le(R)}function z(R){const y=R.texture,W=n.get(R),it=n.get(y);R.addEventListener("dispose",C);const _t=R.textures,ut=R.isWebGLCubeRenderTarget===!0,Kt=_t.length>1;if(Kt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=y.version,o.memory.textures++),ut){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let lt=0;lt<y.mipmaps.length;lt++)W.__webglFramebuffer[Z][lt]=i.createFramebuffer()}else W.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)W.__webglFramebuffer[Z]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let Z=0,lt=_t.length;Z<lt;Z++){const K=n.get(_t[Z]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Tt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<_t.length;Z++){const lt=_t[Z];W.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);const K=r.convert(lt.format,lt.colorSpace),H=r.convert(lt.type),$=w(lt.internalFormat,K,H,lt.colorSpace,R.isXRRenderTarget===!0),ft=Dt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,$,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),bt(i.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps&&y.mipmaps.length>0)for(let lt=0;lt<y.mipmaps.length;lt++)Ct(W.__webglFramebuffer[Z][lt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt);else Ct(W.__webglFramebuffer[Z],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let Z=0,lt=_t.length;Z<lt;Z++){const K=_t[Z],H=n.get(K);let $=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,H.__webglTexture),bt($,K),Ct(W.__webglFramebuffer,R,K,i.COLOR_ATTACHMENT0+Z,$,0),g(K)&&p($)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),bt(Z,y),y.mipmaps&&y.mipmaps.length>0)for(let lt=0;lt<y.mipmaps.length;lt++)Ct(W.__webglFramebuffer[lt],R,y,i.COLOR_ATTACHMENT0,Z,lt);else Ct(W.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,Z,0);g(y)&&p(Z),e.unbindTexture()}R.depthBuffer&&le(R)}function wt(R){const y=R.textures;for(let W=0,it=y.length;W<it;W++){const _t=y[W];if(g(_t)){const ut=M(R),Kt=n.get(_t).__webglTexture;e.bindTexture(ut,Kt),p(ut),e.unbindTexture()}}}const xt=[],dt=[];function pt(R){if(R.samples>0){if(Tt(R)===!1){const y=R.textures,W=R.width,it=R.height;let _t=i.COLOR_BUFFER_BIT;const ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(R),Z=y.length>1;if(Z)for(let K=0;K<y.length;K++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);const lt=R.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let K=0;K<y.length;K++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[K]);const H=n.get(y[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,_t,i.NEAREST),c===!0&&(xt.length=0,dt.length=0,xt.push(i.COLOR_ATTACHMENT0+K),R.depthBuffer&&R.resolveDepthBuffer===!1&&(xt.push(ut),dt.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let K=0;K<y.length;K++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[K]);const H=n.get(y[K]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Dt(R){return Math.min(s.maxSamples,R.samples)}function Tt(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(R){const y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function ce(R,y){const W=R.colorSpace,it=R.format,_t=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Lr&&W!==rs&&(Te.getTransfer(W)===Ie?(it!==mi||_t!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function oe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=tt,this.resetTextureUnits=X,this.setTexture2D=et,this.setTexture2DArray=at,this.setTexture3D=ot,this.setTextureCube=rt,this.rebindTextures=Me,this.setupRenderTarget=z,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Tt}function yv(i,t){function e(n,s=rs){let r;const o=Te.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===M0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===w0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_0)return i.BYTE;if(n===y0)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===yo)return i.HALF_FLOAT;if(n===b0)return i.ALPHA;if(n===S0)return i.RGB;if(n===mi)return i.RGBA;if(n===fo)return i.DEPTH_COMPONENT;if(n===po)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===E0)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Jc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===vl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===wl||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`;class bv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new B0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ri({vertexShader:Mv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sv extends kr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new bv,p={},M=e.getContextAttributes();let w=null,_=null;const E=[],A=[],C=new Ft;let U=null;const S=new Yn;S.viewport=new Ne;const b=new Yn;b.viewport=new Ne;const P=[S,b],X=new Xp;let tt=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ht=E[nt];return ht===void 0&&(ht=new _c,E[nt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(nt){let ht=E[nt];return ht===void 0&&(ht=new _c,E[nt]=ht),ht.getGripSpace()},this.getHand=function(nt){let ht=E[nt];return ht===void 0&&(ht=new _c,E[nt]=ht),ht.getHandSpace()};function et(nt){const ht=A.indexOf(nt.inputSource);if(ht===-1)return;const Ct=E[ht];Ct!==void 0&&(Ct.update(nt.inputSource,nt.frame,l||o),Ct.dispatchEvent({type:nt.type,data:nt.inputSource}))}function at(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",ot);for(let nt=0;nt<E.length;nt++){const ht=A[nt];ht!==null&&(A[nt]=null,E[nt].disconnect(ht))}tt=null,ct=null,g.reset();for(const nt in p)delete p[nt];t.setRenderTarget(w),d=null,f=null,h=null,s=null,_=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",at),s.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ot=null,Wt=null;M.depth&&(Wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=M.stencil?po:fo,Ot=M.stencil?ho:Gs);const le={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(le),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Hs(f.textureWidth,f.textureHeight,{format:mi,type:Ci,depthTexture:new O0(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Hs(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(nt){for(let ht=0;ht<nt.removed.length;ht++){const Ct=nt.removed[ht],Ot=A.indexOf(Ct);Ot>=0&&(A[Ot]=null,E[Ot].disconnect(Ct))}for(let ht=0;ht<nt.added.length;ht++){const Ct=nt.added[ht];let Ot=A.indexOf(Ct);if(Ot===-1){for(let le=0;le<E.length;le++)if(le>=A.length){A.push(Ct),Ot=le;break}else if(A[le]===null){A[le]=Ct,Ot=le;break}if(Ot===-1)break}const Wt=E[Ot];Wt&&Wt.connect(Ct)}}const rt=new N,Pt=new N;function I(nt,ht,Ct){rt.setFromMatrixPosition(ht.matrixWorld),Pt.setFromMatrixPosition(Ct.matrixWorld);const Ot=rt.distanceTo(Pt),Wt=ht.projectionMatrix.elements,le=Ct.projectionMatrix.elements,Me=Wt[14]/(Wt[10]-1),z=Wt[14]/(Wt[10]+1),wt=(Wt[9]+1)/Wt[5],xt=(Wt[9]-1)/Wt[5],dt=(Wt[8]-1)/Wt[0],pt=(le[8]+1)/le[0],Dt=Me*dt,Tt=Me*pt,It=Ot/(-dt+pt),ce=It*-dt;if(ht.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ce),nt.translateZ(It),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Wt[10]===-1)nt.projectionMatrix.copy(ht.projectionMatrix),nt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const oe=Me+It,R=z+It,y=Dt-ce,W=Tt+(Ot-ce),it=wt*z/R*oe,_t=xt*z/R*oe;nt.projectionMatrix.makePerspective(y,W,it,_t,oe,R),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function st(nt,ht){ht===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ht.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ht=nt.near,Ct=nt.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),X.near=b.near=S.near=ht,X.far=b.far=S.far=Ct,(tt!==X.near||ct!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),tt=X.near,ct=X.far),X.layers.mask=nt.layers.mask|6,S.layers.mask=X.layers.mask&3,b.layers.mask=X.layers.mask&5;const Ot=nt.parent,Wt=X.cameras;st(X,Ot);for(let le=0;le<Wt.length;le++)st(Wt[le],Ot);Wt.length===2?I(X,S,b):X.projectionMatrix.copy(S.projectionMatrix),bt(nt,X,Ot)};function bt(nt,ht,Ct){Ct===null?nt.matrix.copy(ht.matrixWorld):(nt.matrix.copy(Ct.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ht.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ht.projectionMatrix),nt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=El*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(nt){c=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(nt){return p[nt]};let $t=null;function Zt(nt,ht){if(u=ht.getViewerPose(l||o),m=ht,u!==null){const Ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ot=!1;Ct.length!==X.cameras.length&&(X.cameras.length=0,Ot=!0);for(let z=0;z<Ct.length;z++){const wt=Ct[z];let xt=null;if(d!==null)xt=d.getViewport(wt);else{const pt=h.getViewSubImage(f,wt);xt=pt.viewport,z===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let dt=P[z];dt===void 0&&(dt=new Yn,dt.layers.enable(z),dt.viewport=new Ne,P[z]=dt),dt.matrix.fromArray(wt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(wt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(xt.x,xt.y,xt.width,xt.height),z===0&&(X.matrix.copy(dt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ot===!0&&X.cameras.push(dt)}const Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const z=h.getDepthInformation(Ct[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(Wt&&Wt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<Ct.length;z++){const wt=Ct[z].camera;if(wt){let xt=p[wt];xt||(xt=new B0,p[wt]=xt);const dt=h.getCameraImage(wt);xt.sourceTexture=dt}}}}for(let Ct=0;Ct<E.length;Ct++){const Ot=A[Ct],Wt=E[Ct];Ot!==null&&Wt!==void 0&&Wt.update(Ot,ht,l||o)}$t&&$t(nt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const Xt=new j0;Xt.setAnimationLoop(Zt),this.setAnimationLoop=function(nt){$t=nt},this.dispose=function(){}}}const Ts=new Rn,Ev=new be;function Tv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,I0(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),w=M.envMap,_=M.envMapRotation;w&&(g.envMap.value=w,Ts.copy(_),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(Ts)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){const _=w.program;n.uniformBlockBinding(M,_)}function l(M,w){let _=s[M.id];_===void 0&&(m(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",g));const E=w.program;n.updateUBOMapping(M,E);const A=t.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function u(M){const w=h();M.__bindingPointIndex=w;const _=i.createBuffer(),E=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const w=s[M.id],_=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,C=_.length;A<C;A++){const U=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,b=U.length;S<b;S++){const P=U[S];if(d(P,A,S,E)===!0){const X=P.__offset,tt=Array.isArray(P.value)?P.value:[P.value];let ct=0;for(let et=0;et<tt.length;et++){const at=tt[et],ot=v(at);typeof at=="number"||typeof at=="boolean"?(P.__data[0]=at,i.bufferSubData(i.UNIFORM_BUFFER,X+ct,P.__data)):at.isMatrix3?(P.__data[0]=at.elements[0],P.__data[1]=at.elements[1],P.__data[2]=at.elements[2],P.__data[3]=0,P.__data[4]=at.elements[3],P.__data[5]=at.elements[4],P.__data[6]=at.elements[5],P.__data[7]=0,P.__data[8]=at.elements[6],P.__data[9]=at.elements[7],P.__data[10]=at.elements[8],P.__data[11]=0):(at.toArray(P.__data,ct),ct+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,w,_,E){const A=M.value,C=w+"_"+_;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{const U=E[C];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return E[C]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function m(M){const w=M.uniforms;let _=0;const E=16;for(let C=0,U=w.length;C<U;C++){const S=Array.isArray(w[C])?w[C]:[w[C]];for(let b=0,P=S.length;b<P;b++){const X=S[b],tt=Array.isArray(X.value)?X.value:[X.value];for(let ct=0,et=tt.length;ct<et;ct++){const at=tt[ct],ot=v(at),rt=_%E,Pt=rt%ot.boundary,I=rt+Pt;_+=Pt,I!==0&&E-I<ot.storage&&(_+=E-I),X.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=ot.storage}}}const A=_%E;return A>0&&(_+=E-A),M.__size=_,M.__cache={},this}function v(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function g(M){const w=M.target;w.removeEventListener("dispose",g);const _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Cv{constructor(t={}){const{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=bn;let A=0,C=0,U=null,S=-1,b=null;const P=new Ne,X=new Ne;let tt=null;const ct=new zt(0);let et=0,at=e.width,ot=e.height,rt=1,Pt=null,I=null;const st=new Ne(0,0,at,ot),bt=new Ne(0,0,at,ot);let $t=!1;const Zt=new Ql;let Xt=!1,nt=!1;const ht=new be,Ct=new N,Ot=new Ne,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Me(){return U===null?rt:1}let z=n;function wt(x,T){return e.getContext(x,T)}try{const x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bl}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){const T="webgl2";if(z=wt(T,x),z===null)throw wt(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let xt,dt,pt,Dt,Tt,It,ce,oe,R,y,W,it,_t,ut,Kt,Z,lt,K,H,$,ft,vt,yt,Yt;function O(){xt=new k1(z),xt.init(),vt=new yv(z,xt),dt=new L1(z,xt,t,vt),pt=new vv(z,xt),dt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Dt=new G1(z),Tt=new rv,It=new _v(z,xt,pt,Tt,dt,vt,Dt),ce=new I1(_),oe=new F1(_),R=new $p(z),yt=new R1(z,R),y=new O1(z,R,Dt,yt),W=new V1(z,y,R,Dt),H=new H1(z,dt,It),Z=new D1(Tt),it=new sv(_,ce,oe,xt,dt,yt,Z),_t=new Tv(_,Tt),ut=new av,Kt=new dv(xt),K=new C1(_,ce,oe,pt,W,d,c),lt=new gv(_,W,dt),Yt=new Av(z,Dt,dt,pt),$=new P1(z,xt,Dt),ft=new B1(z,xt,Dt),Dt.programs=it.programs,_.capabilities=dt,_.extensions=xt,_.properties=Tt,_.renderLists=ut,_.shadowMap=lt,_.state=pt,_.info=Dt}O();const At=new Sv(_,z);this.xr=At,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const x=xt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=xt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(x){x!==void 0&&(rt=x,this.setSize(at,ot,!1))},this.getSize=function(x){return x.set(at,ot)},this.setSize=function(x,T,B=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}at=x,ot=T,e.width=Math.floor(x*rt),e.height=Math.floor(T*rt),B===!0&&(e.style.width=x+"px",e.style.height=T+"px"),this.setViewport(0,0,x,T)},this.getDrawingBufferSize=function(x){return x.set(at*rt,ot*rt).floor()},this.setDrawingBufferSize=function(x,T,B){at=x,ot=T,rt=B,e.width=Math.floor(x*B),e.height=Math.floor(T*B),this.setViewport(0,0,x,T)},this.getCurrentViewport=function(x){return x.copy(P)},this.getViewport=function(x){return x.copy(st)},this.setViewport=function(x,T,B,F){x.isVector4?st.set(x.x,x.y,x.z,x.w):st.set(x,T,B,F),pt.viewport(P.copy(st).multiplyScalar(rt).round())},this.getScissor=function(x){return x.copy(bt)},this.setScissor=function(x,T,B,F){x.isVector4?bt.set(x.x,x.y,x.z,x.w):bt.set(x,T,B,F),pt.scissor(X.copy(bt).multiplyScalar(rt).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(x){pt.setScissorTest($t=x)},this.setOpaqueSort=function(x){Pt=x},this.setTransparentSort=function(x){I=x},this.getClearColor=function(x){return x.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(x=!0,T=!0,B=!0){let F=0;if(x){let k=!1;if(U!==null){const J=U.texture.format;k=J===Yl||J===$l||J===ql}if(k){const J=U.texture.type,Mt=J===Ci||J===Gs||J===uo||J===ho||J===Vl||J===Wl,Et=K.getClearColor(),Ut=K.getClearAlpha(),Gt=Et.r,jt=Et.g,Vt=Et.b;Mt?(m[0]=Gt,m[1]=jt,m[2]=Vt,m[3]=Ut,z.clearBufferuiv(z.COLOR,0,m)):(v[0]=Gt,v[1]=jt,v[2]=Vt,v[3]=Ut,z.clearBufferiv(z.COLOR,0,v))}else F|=z.COLOR_BUFFER_BIT}T&&(F|=z.DEPTH_BUFFER_BIT),B&&(F|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),K.dispose(),ut.dispose(),Kt.dispose(),Tt.dispose(),ce.dispose(),oe.dispose(),W.dispose(),yt.dispose(),Yt.dispose(),it.dispose(),At.dispose(),At.removeEventListener("sessionstart",Vn),At.removeEventListener("sessionend",vs),ui.stop()};function Rt(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Jt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const x=Dt.autoReset,T=lt.enabled,B=lt.autoUpdate,F=lt.needsUpdate,k=lt.type;O(),Dt.autoReset=x,lt.enabled=T,lt.autoUpdate=B,lt.needsUpdate=F,lt.type=k}function Lt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function St(x){const T=x.target;T.removeEventListener("dispose",St),se(T)}function se(x){ue(x),Tt.remove(x)}function ue(x){const T=Tt.get(x).programs;T!==void 0&&(T.forEach(function(B){it.releaseProgram(B)}),x.isShaderMaterial&&it.releaseShaderCache(x))}this.renderBufferDirect=function(x,T,B,F,k,J){T===null&&(T=Wt);const Mt=k.isMesh&&k.matrixWorld.determinant()<0,Et=L(x,T,B,F,k);pt.setMaterial(F,Mt);let Ut=B.index,Gt=1;if(F.wireframe===!0){if(Ut=y.getWireframeAttribute(B),Ut===void 0)return;Gt=2}const jt=B.drawRange,Vt=B.attributes.position;let kt=jt.start*Gt,ne=(jt.start+jt.count)*Gt;J!==null&&(kt=Math.max(kt,J.start*Gt),ne=Math.min(ne,(J.start+J.count)*Gt)),Ut!==null?(kt=Math.max(kt,0),ne=Math.min(ne,Ut.count)):Vt!=null&&(kt=Math.max(kt,0),ne=Math.min(ne,Vt.count));const xe=ne-kt;if(xe<0||xe===1/0)return;yt.setup(k,F,Et,B,Ut);let ve,de=$;if(Ut!==null&&(ve=R.get(Ut),de=ft,de.setIndex(ve)),k.isMesh)F.wireframe===!0?(pt.setLineWidth(F.wireframeLinewidth*Me()),de.setMode(z.LINES)):de.setMode(z.TRIANGLES);else if(k.isLine){let ie=F.linewidth;ie===void 0&&(ie=1),pt.setLineWidth(ie*Me()),k.isLineSegments?de.setMode(z.LINES):k.isLineLoop?de.setMode(z.LINE_LOOP):de.setMode(z.LINE_STRIP)}else k.isPoints?de.setMode(z.POINTS):k.isSprite&&de.setMode(z.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ie=k._multiDrawStarts,De=k._multiDrawCounts,_e=k._multiDrawCount,je=Ut?R.get(Ut).bytesPerElement:1,Wn=Tt.get(F).currentProgram.getUniforms();for(let Xn=0;Xn<_e;Xn++)Wn.setValue(z,"_gl_DrawID",Xn),de.render(ie[Xn]/je,De[Xn])}else if(k.isInstancedMesh)de.renderInstances(kt,xe,k.count);else if(B.isInstancedBufferGeometry){const ie=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,De=Math.min(B.instanceCount,ie);de.renderInstances(kt,xe,De)}else de.render(kt,xe)};function Ce(x,T,B){x.transparent===!0&&x.side===ke&&x.forceSinglePass===!1?(x.side=Fn,x.needsUpdate=!0,js(x,T,B),x.side=Wi,x.needsUpdate=!0,js(x,T,B),x.side=ke):js(x,T,B)}this.compile=function(x,T,B=null){B===null&&(B=x),p=Kt.get(B),p.init(T),w.push(p),B.traverseVisible(function(k){k.isLight&&k.layers.test(T.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),x!==B&&x.traverseVisible(function(k){k.isLight&&k.layers.test(T.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const F=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const J=k.material;if(J)if(Array.isArray(J))for(let Mt=0;Mt<J.length;Mt++){const Et=J[Mt];Ce(Et,B,k),F.add(Et)}else Ce(J,B,k),F.add(J)}),p=w.pop(),F},this.compileAsync=function(x,T,B=null){const F=this.compile(x,T,B);return new Promise(k=>{function J(){if(F.forEach(function(Mt){Tt.get(Mt).currentProgram.isReady()&&F.delete(Mt)}),F.size===0){k(x);return}setTimeout(J,10)}xt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Ee=null;function Qn(x){Ee&&Ee(x)}function Vn(){ui.stop()}function vs(){ui.start()}const ui=new j0;ui.setAnimationLoop(Qn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(x){Ee=x,At.setAnimationLoop(x),x===null?ui.stop():ui.start()},At.addEventListener("sessionstart",Vn),At.addEventListener("sessionend",vs),this.render=function(x,T){if(T!==void 0&&T.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(T),T=At.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,T,U),p=Kt.get(x,w.length),p.init(T),w.push(p),ht.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),Zt.setFromProjectionMatrix(ht,Si,T.reversedDepth),nt=this.localClippingEnabled,Xt=Z.init(this.clippingPlanes,nt),g=ut.get(x,M.length),g.init(),M.push(g),At.enabled===!0&&At.isPresenting===!0){const J=_.xr.getDepthSensingMesh();J!==null&&Ii(J,T,-1/0,_.sortObjects)}Ii(x,T,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Pt,I),le=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,le&&K.addToRenderList(g,x),this.info.render.frame++,Xt===!0&&Z.beginShadows();const B=p.state.shadowsArray;lt.render(B,x,T),Xt===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=g.opaque,k=g.transmissive;if(p.setupLights(),T.isArrayCamera){const J=T.cameras;if(k.length>0)for(let Mt=0,Et=J.length;Mt<Et;Mt++){const Ut=J[Mt];Eo(F,k,x,Ut)}le&&K.render(x);for(let Mt=0,Et=J.length;Mt<Et;Mt++){const Ut=J[Mt];_s(g,x,Ut,Ut.viewport)}}else k.length>0&&Eo(F,k,x,T),le&&K.render(x),_s(g,x,T);U!==null&&C===0&&(It.updateMultisampleRenderTarget(U),It.updateRenderTargetMipmap(U)),x.isScene===!0&&x.onAfterRender(_,x,T),yt.resetDefaultState(),S=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],Xt===!0&&Z.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ii(x,T,B,F){if(x.visible===!1)return;if(x.layers.test(T.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(T);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Zt.intersectsSprite(x)){F&&Ot.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ht);const Mt=W.update(x),Et=x.material;Et.visible&&g.push(x,Mt,Et,B,Ot.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Zt.intersectsObject(x))){const Mt=W.update(x),Et=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ot.copy(x.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ot.copy(Mt.boundingSphere.center)),Ot.applyMatrix4(x.matrixWorld).applyMatrix4(ht)),Array.isArray(Et)){const Ut=Mt.groups;for(let Gt=0,jt=Ut.length;Gt<jt;Gt++){const Vt=Ut[Gt],kt=Et[Vt.materialIndex];kt&&kt.visible&&g.push(x,Mt,kt,B,Ot.z,Vt)}}else Et.visible&&g.push(x,Mt,Et,B,Ot.z,null)}}const J=x.children;for(let Mt=0,Et=J.length;Mt<Et;Mt++)Ii(J[Mt],T,B,F)}function _s(x,T,B,F){const k=x.opaque,J=x.transmissive,Mt=x.transparent;p.setupLightsView(B),Xt===!0&&Z.setGlobalState(_.clippingPlanes,B),F&&pt.viewport(P.copy(F)),k.length>0&&Js(k,T,B),J.length>0&&Js(J,T,B),Mt.length>0&&Js(Mt,T,B),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Eo(x,T,B,F){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[F.id]===void 0&&(p.state.transmissionRenderTarget[F.id]=new Hs(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?yo:Ci,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const J=p.state.transmissionRenderTarget[F.id],Mt=F.viewport||P;J.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);const Et=_.getRenderTarget(),Ut=_.getActiveCubeFace(),Gt=_.getActiveMipmapLevel();_.setRenderTarget(J),_.getClearColor(ct),et=_.getClearAlpha(),et<1&&_.setClearColor(16777215,.5),_.clear(),le&&K.render(B);const jt=_.toneMapping;_.toneMapping=fs;const Vt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),p.setupLightsView(F),Xt===!0&&Z.setGlobalState(_.clippingPlanes,F),Js(x,B,F),It.updateMultisampleRenderTarget(J),It.updateRenderTargetMipmap(J),xt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ne=0,xe=T.length;ne<xe;ne++){const ve=T[ne],de=ve.object,ie=ve.geometry,De=ve.material,_e=ve.group;if(De.side===ke&&de.layers.test(F.layers)){const je=De.side;De.side=Fn,De.needsUpdate=!0,To(de,B,F,ie,De,_e),De.side=je,De.needsUpdate=!0,kt=!0}}kt===!0&&(It.updateMultisampleRenderTarget(J),It.updateRenderTargetMipmap(J))}_.setRenderTarget(Et,Ut,Gt),_.setClearColor(ct,et),Vt!==void 0&&(F.viewport=Vt),_.toneMapping=jt}function Js(x,T,B){const F=T.isScene===!0?T.overrideMaterial:null;for(let k=0,J=x.length;k<J;k++){const Mt=x[k],Et=Mt.object,Ut=Mt.geometry,Gt=Mt.group;let jt=Mt.material;jt.allowOverride===!0&&F!==null&&(jt=F),Et.layers.test(B.layers)&&To(Et,T,B,Ut,jt,Gt)}}function To(x,T,B,F,k,J){x.onBeforeRender(_,T,B,F,k,J),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(_,T,B,F,x,J),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=Fn,k.needsUpdate=!0,_.renderBufferDirect(B,T,F,k,x,J),k.side=Wi,k.needsUpdate=!0,_.renderBufferDirect(B,T,F,k,x,J),k.side=ke):_.renderBufferDirect(B,T,F,k,x,J),x.onAfterRender(_,T,B,F,k,J)}function js(x,T,B){T.isScene!==!0&&(T=Wt);const F=Tt.get(x),k=p.state.lights,J=p.state.shadowsArray,Mt=k.state.version,Et=it.getParameters(x,k.state,J,T,B),Ut=it.getProgramCacheKey(Et);let Gt=F.programs;F.environment=x.isMeshStandardMaterial?T.environment:null,F.fog=T.fog,F.envMap=(x.isMeshStandardMaterial?oe:ce).get(x.envMap||F.environment),F.envMapRotation=F.environment!==null&&x.envMap===null?T.environmentRotation:x.envMapRotation,Gt===void 0&&(x.addEventListener("dispose",St),Gt=new Map,F.programs=Gt);let jt=Gt.get(Ut);if(jt!==void 0){if(F.currentProgram===jt&&F.lightsStateVersion===Mt)return Co(x,Et),jt}else Et.uniforms=it.getUniforms(x),x.onBeforeCompile(Et,_),jt=it.acquireProgram(Et,Ut),Gt.set(Ut,jt),F.uniforms=Et.uniforms;const Vt=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Vt.clippingPlanes=Z.uniform),Co(x,Et),F.needsLights=Q(x),F.lightsStateVersion=Mt,F.needsLights&&(Vt.ambientLightColor.value=k.state.ambient,Vt.lightProbe.value=k.state.probe,Vt.directionalLights.value=k.state.directional,Vt.directionalLightShadows.value=k.state.directionalShadow,Vt.spotLights.value=k.state.spot,Vt.spotLightShadows.value=k.state.spotShadow,Vt.rectAreaLights.value=k.state.rectArea,Vt.ltc_1.value=k.state.rectAreaLTC1,Vt.ltc_2.value=k.state.rectAreaLTC2,Vt.pointLights.value=k.state.point,Vt.pointLightShadows.value=k.state.pointShadow,Vt.hemisphereLights.value=k.state.hemi,Vt.directionalShadowMap.value=k.state.directionalShadowMap,Vt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Vt.spotShadowMap.value=k.state.spotShadowMap,Vt.spotLightMatrix.value=k.state.spotLightMatrix,Vt.spotLightMap.value=k.state.spotLightMap,Vt.pointShadowMap.value=k.state.pointShadowMap,Vt.pointShadowMatrix.value=k.state.pointShadowMatrix),F.currentProgram=jt,F.uniformsList=null,jt}function Ao(x){if(x.uniformsList===null){const T=x.currentProgram.getUniforms();x.uniformsList=va.seqWithValue(T.seq,x.uniforms)}return x.uniformsList}function Co(x,T){const B=Tt.get(x);B.outputColorSpace=T.outputColorSpace,B.batching=T.batching,B.batchingColor=T.batchingColor,B.instancing=T.instancing,B.instancingColor=T.instancingColor,B.instancingMorph=T.instancingMorph,B.skinning=T.skinning,B.morphTargets=T.morphTargets,B.morphNormals=T.morphNormals,B.morphColors=T.morphColors,B.morphTargetsCount=T.morphTargetsCount,B.numClippingPlanes=T.numClippingPlanes,B.numIntersection=T.numClipIntersection,B.vertexAlphas=T.vertexAlphas,B.vertexTangents=T.vertexTangents,B.toneMapping=T.toneMapping}function L(x,T,B,F,k){T.isScene!==!0&&(T=Wt),It.resetTextureUnits();const J=T.fog,Mt=F.isMeshStandardMaterial?T.environment:null,Et=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Lr,Ut=(F.isMeshStandardMaterial?oe:ce).get(F.envMap||Mt),Gt=F.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,jt=!!B.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Vt=!!B.morphAttributes.position,kt=!!B.morphAttributes.normal,ne=!!B.morphAttributes.color;let xe=fs;F.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(xe=_.toneMapping);const ve=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,de=ve!==void 0?ve.length:0,ie=Tt.get(F),De=p.state.lights;if(Xt===!0&&(nt===!0||x!==b)){const Pn=x===b&&F.id===S;Z.setState(F,x,Pn)}let _e=!1;F.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==De.state.version||ie.outputColorSpace!==Et||k.isBatchedMesh&&ie.batching===!1||!k.isBatchedMesh&&ie.batching===!0||k.isBatchedMesh&&ie.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ie.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ie.instancing===!1||!k.isInstancedMesh&&ie.instancing===!0||k.isSkinnedMesh&&ie.skinning===!1||!k.isSkinnedMesh&&ie.skinning===!0||k.isInstancedMesh&&ie.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ie.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ie.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ie.instancingMorph===!1&&k.morphTexture!==null||ie.envMap!==Ut||F.fog===!0&&ie.fog!==J||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Z.numPlanes||ie.numIntersection!==Z.numIntersection)||ie.vertexAlphas!==Gt||ie.vertexTangents!==jt||ie.morphTargets!==Vt||ie.morphNormals!==kt||ie.morphColors!==ne||ie.toneMapping!==xe||ie.morphTargetsCount!==de)&&(_e=!0):(_e=!0,ie.__version=F.version);let je=ie.currentProgram;_e===!0&&(je=js(F,T,k));let Wn=!1,Xn=!1,Vr=!1;const Ve=je.getUniforms(),ti=ie.uniforms;if(pt.useProgram(je.program)&&(Wn=!0,Xn=!0,Vr=!0),F.id!==S&&(S=F.id,Xn=!0),Wn||b!==x){pt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Ve.setValue(z,"projectionMatrix",x.projectionMatrix),Ve.setValue(z,"viewMatrix",x.matrixWorldInverse);const On=Ve.map.cameraPosition;On!==void 0&&On.setValue(z,Ct.setFromMatrixPosition(x.matrixWorld)),dt.logarithmicDepthBuffer&&Ve.setValue(z,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ve.setValue(z,"isOrthographic",x.isOrthographicCamera===!0),b!==x&&(b=x,Xn=!0,Vr=!0)}if(k.isSkinnedMesh){Ve.setOptional(z,k,"bindMatrix"),Ve.setOptional(z,k,"bindMatrixInverse");const Pn=k.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ve.setValue(z,"boneTexture",Pn.boneTexture,It))}k.isBatchedMesh&&(Ve.setOptional(z,k,"batchingTexture"),Ve.setValue(z,"batchingTexture",k._matricesTexture,It),Ve.setOptional(z,k,"batchingIdTexture"),Ve.setValue(z,"batchingIdTexture",k._indirectTexture,It),Ve.setOptional(z,k,"batchingColorTexture"),k._colorsTexture!==null&&Ve.setValue(z,"batchingColorTexture",k._colorsTexture,It));const ei=B.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&H.update(k,B,je),(Xn||ie.receiveShadow!==k.receiveShadow)&&(ie.receiveShadow=k.receiveShadow,Ve.setValue(z,"receiveShadow",k.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(ti.envMap.value=Ut,ti.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&T.environment!==null&&(ti.envMapIntensity.value=T.environmentIntensity),Xn&&(Ve.setValue(z,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&G(ti,Vr),J&&F.fog===!0&&_t.refreshFogUniforms(ti,J),_t.refreshMaterialUniforms(ti,F,rt,ot,p.state.transmissionRenderTarget[x.id]),va.upload(z,Ao(ie),ti,It)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(va.upload(z,Ao(ie),ti,It),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ve.setValue(z,"center",k.center),Ve.setValue(z,"modelViewMatrix",k.modelViewMatrix),Ve.setValue(z,"normalMatrix",k.normalMatrix),Ve.setValue(z,"modelMatrix",k.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Pn=F.uniformsGroups;for(let On=0,Za=Pn.length;On<Za;On++){const ys=Pn[On];Yt.update(ys,je),Yt.bind(ys,je)}}return je}function G(x,T){x.ambientLightColor.needsUpdate=T,x.lightProbe.needsUpdate=T,x.directionalLights.needsUpdate=T,x.directionalLightShadows.needsUpdate=T,x.pointLights.needsUpdate=T,x.pointLightShadows.needsUpdate=T,x.spotLights.needsUpdate=T,x.spotLightShadows.needsUpdate=T,x.rectAreaLights.needsUpdate=T,x.hemisphereLights.needsUpdate=T}function Q(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(x,T,B){const F=Tt.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Tt.get(x.texture).__webglTexture=T,Tt.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:B,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,T){const B=Tt.get(x);B.__webglFramebuffer=T,B.__useDefaultFramebuffer=T===void 0};const V=z.createFramebuffer();this.setRenderTarget=function(x,T=0,B=0){U=x,A=T,C=B;let F=!0,k=null,J=!1,Mt=!1;if(x){const Ut=Tt.get(x);if(Ut.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(z.FRAMEBUFFER,null),F=!1;else if(Ut.__webglFramebuffer===void 0)It.setupRenderTarget(x);else if(Ut.__hasExternalTextures)It.rebindTextures(x,Tt.get(x.texture).__webglTexture,Tt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Vt=x.depthTexture;if(Ut.__boundDepthTexture!==Vt){if(Vt!==null&&Tt.has(Vt)&&(x.width!==Vt.image.width||x.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(x)}}const Gt=x.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Mt=!0);const jt=Tt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(jt[T])?k=jt[T][B]:k=jt[T],J=!0):x.samples>0&&It.useMultisampledRTT(x)===!1?k=Tt.get(x).__webglMultisampledFramebuffer:Array.isArray(jt)?k=jt[B]:k=jt,P.copy(x.viewport),X.copy(x.scissor),tt=x.scissorTest}else P.copy(st).multiplyScalar(rt).floor(),X.copy(bt).multiplyScalar(rt).floor(),tt=$t;if(B!==0&&(k=V),pt.bindFramebuffer(z.FRAMEBUFFER,k)&&F&&pt.drawBuffers(x,k),pt.viewport(P),pt.scissor(X),pt.setScissorTest(tt),J){const Ut=Tt.get(x.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+T,Ut.__webglTexture,B)}else if(Mt){const Ut=T;for(let Gt=0;Gt<x.textures.length;Gt++){const jt=Tt.get(x.textures[Gt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Gt,jt.__webglTexture,B,Ut)}}else if(x!==null&&B!==0){const Ut=Tt.get(x.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ut.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(x,T,B,F,k,J,Mt,Et=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Tt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut){pt.bindFramebuffer(z.FRAMEBUFFER,Ut);try{const Gt=x.textures[Et],jt=Gt.format,Vt=Gt.type;if(!dt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=x.width-F&&B>=0&&B<=x.height-k&&(x.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et),z.readPixels(T,B,F,k,vt.convert(jt),vt.convert(Vt),J))}finally{const Gt=U!==null?Tt.get(U).__webglFramebuffer:null;pt.bindFramebuffer(z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(x,T,B,F,k,J,Mt,Et=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Tt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut)if(T>=0&&T<=x.width-F&&B>=0&&B<=x.height-k){pt.bindFramebuffer(z.FRAMEBUFFER,Ut);const Gt=x.textures[Et],jt=Gt.format,Vt=Gt.type;if(!dt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const kt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,kt),z.bufferData(z.PIXEL_PACK_BUFFER,J.byteLength,z.STREAM_READ),x.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et),z.readPixels(T,B,F,k,vt.convert(jt),vt.convert(Vt),0);const ne=U!==null?Tt.get(U).__webglFramebuffer:null;pt.bindFramebuffer(z.FRAMEBUFFER,ne);const xe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Td(z,xe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,kt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,J),z.deleteBuffer(kt),z.deleteSync(xe),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,T=null,B=0){const F=Math.pow(2,-B),k=Math.floor(x.image.width*F),J=Math.floor(x.image.height*F),Mt=T!==null?T.x:0,Et=T!==null?T.y:0;It.setTexture2D(x,0),z.copyTexSubImage2D(z.TEXTURE_2D,B,0,0,Mt,Et,k,J),pt.unbindTexture()};const mt=z.createFramebuffer(),Y=z.createFramebuffer();this.copyTextureToTexture=function(x,T,B=null,F=null,k=0,J=null){J===null&&(k!==0?(mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=k,k=0):J=0);let Mt,Et,Ut,Gt,jt,Vt,kt,ne,xe;const ve=x.isCompressedTexture?x.mipmaps[J]:x.image;if(B!==null)Mt=B.max.x-B.min.x,Et=B.max.y-B.min.y,Ut=B.isBox3?B.max.z-B.min.z:1,Gt=B.min.x,jt=B.min.y,Vt=B.isBox3?B.min.z:0;else{const ei=Math.pow(2,-k);Mt=Math.floor(ve.width*ei),Et=Math.floor(ve.height*ei),x.isDataArrayTexture?Ut=ve.depth:x.isData3DTexture?Ut=Math.floor(ve.depth*ei):Ut=1,Gt=0,jt=0,Vt=0}F!==null?(kt=F.x,ne=F.y,xe=F.z):(kt=0,ne=0,xe=0);const de=vt.convert(T.format),ie=vt.convert(T.type);let De;T.isData3DTexture?(It.setTexture3D(T,0),De=z.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(It.setTexture2DArray(T,0),De=z.TEXTURE_2D_ARRAY):(It.setTexture2D(T,0),De=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,T.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,T.unpackAlignment);const _e=z.getParameter(z.UNPACK_ROW_LENGTH),je=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Wn=z.getParameter(z.UNPACK_SKIP_PIXELS),Xn=z.getParameter(z.UNPACK_SKIP_ROWS),Vr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ve.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),z.pixelStorei(z.UNPACK_SKIP_ROWS,jt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Vt);const Ve=x.isDataArrayTexture||x.isData3DTexture,ti=T.isDataArrayTexture||T.isData3DTexture;if(x.isDepthTexture){const ei=Tt.get(x),Pn=Tt.get(T),On=Tt.get(ei.__renderTarget),Za=Tt.get(Pn.__renderTarget);pt.bindFramebuffer(z.READ_FRAMEBUFFER,On.__webglFramebuffer),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let ys=0;ys<Ut;ys++)Ve&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(x).__webglTexture,k,Vt+ys),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,J,xe+ys)),z.blitFramebuffer(Gt,jt,Mt,Et,kt,ne,Mt,Et,z.DEPTH_BUFFER_BIT,z.NEAREST);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||Tt.has(x)){const ei=Tt.get(x),Pn=Tt.get(T);pt.bindFramebuffer(z.READ_FRAMEBUFFER,mt),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Y);for(let On=0;On<Ut;On++)Ve?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ei.__webglTexture,k,Vt+On):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ei.__webglTexture,k),ti?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pn.__webglTexture,J,xe+On):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pn.__webglTexture,J),k!==0?z.blitFramebuffer(Gt,jt,Mt,Et,kt,ne,Mt,Et,z.COLOR_BUFFER_BIT,z.NEAREST):ti?z.copyTexSubImage3D(De,J,kt,ne,xe+On,Gt,jt,Mt,Et):z.copyTexSubImage2D(De,J,kt,ne,Gt,jt,Mt,Et);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ti?x.isDataTexture||x.isData3DTexture?z.texSubImage3D(De,J,kt,ne,xe,Mt,Et,Ut,de,ie,ve.data):T.isCompressedArrayTexture?z.compressedTexSubImage3D(De,J,kt,ne,xe,Mt,Et,Ut,de,ve.data):z.texSubImage3D(De,J,kt,ne,xe,Mt,Et,Ut,de,ie,ve):x.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,J,kt,ne,Mt,Et,de,ie,ve.data):x.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,J,kt,ne,ve.width,ve.height,de,ve.data):z.texSubImage2D(z.TEXTURE_2D,J,kt,ne,Mt,Et,de,ie,ve);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,je),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Wn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Xn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Vr),J===0&&T.generateMipmaps&&z.generateMipmap(De),pt.unbindTexture()},this.initRenderTarget=function(x){Tt.get(x).__webglFramebuffer===void 0&&It.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?It.setTextureCube(x,0):x.isData3DTexture?It.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?It.setTexture2DArray(x,0):It.setTexture2D(x,0),pt.unbindTexture()},this.resetState=function(){A=0,C=0,U=null,pt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}function Nr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Be;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=kh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const m=kh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function kh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new He(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){const v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const ze=Math.PI*2;function vn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function gi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _n(i,{repeat:t=!0,aniso:e=4,wrapS:n=null,wrapT:s=null,mip:r=!0}={}){const o=new tu(i);return o.colorSpace=bn,o.wrapS=n??(t?Pr:un),o.wrapT=s??(t?Pr:un),o.anisotropy=e,o.generateMipmaps=r,o.minFilter=r?cs:oi,o.magFilter=oi,o.needsUpdate=!0,o}function ao(i,t,e,n,s,r){for(let o=-t;o<=t;o+=t)for(let a=-t;a<=t;a+=t){const c=e+o,l=n+a;c+s<0||c-s>t||l+s<0||l-s>t||r(c,l)}}function Rv(i){const e=vn(512,512),n=e.getContext("2d"),s=gi(1337);n.fillStyle="#7ea457",n.fillRect(0,0,512,512);const r=["#6a964a","#8ab15f","#96ba67","#5f8c46","#a6c273","#759d4d","#b0bd74"];for(let a=0;a<95;a++){const c=s()*512,l=s()*512,u=24+s()*70,h=r[Math.floor(s()*r.length)];n.globalAlpha=.12+s()*.12,n.fillStyle=h,ao(n,512,c,l,u,(f,d)=>{n.beginPath(),n.ellipse(f,d,u,u*(.55+s()*.4),s()*ze,0,ze),n.fill()})}n.globalAlpha=1;const o=["#5b8644","#6f9a4e","#9bbd6c","#86ab5d","#4f7b3c","#c3cb82"];for(let a=0;a<2600;a++){const c=s()*512,l=s()*512,u=4+s()*9,h=-Math.PI/2+(s()-.5)*1.5,f=o[Math.floor(s()*o.length)];n.strokeStyle=f,n.globalAlpha=.32+s()*.34,n.lineWidth=1+s()*1.5,n.lineCap="round",ao(n,512,c,l,16,(d,m)=>{n.beginPath(),n.moveTo(d,m),n.quadraticCurveTo(d+Math.cos(h)*u*.4+(s()-.5)*3,m+Math.sin(h)*u*.6,d+Math.cos(h)*u,m+Math.sin(h)*u),n.stroke()})}for(let a=0;a<180;a++){const c=s()*512,l=s()*512,u=1+s()*2.2;n.globalAlpha=.25+s()*.25,n.fillStyle=s()<.6?"#d5cf8b":"#e7e2ae",n.beginPath(),n.arc(c,l,u,0,ze),n.fill()}return n.globalAlpha=1,_n(e,{aniso:i})}function Pv(i){const e=vn(256,256),n=e.getContext("2d"),s=gi(4242),r=n.createLinearGradient(0,0,256,0);r.addColorStop(0,"#b8976d"),r.addColorStop(.5,"#c4a37a"),r.addColorStop(1,"#b8976d"),n.fillStyle=r,n.fillRect(0,0,256,256);const o=["#a6855c","#cdae86","#b18f65","#d3b68e","#9f805b"];for(let c=0;c<80;c++){const l=s()*256,u=s()*256,h=8+s()*26;n.globalAlpha=.16+s()*.15,n.fillStyle=o[Math.floor(s()*o.length)],ao(n,256,l,u,h,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*(.4+s()*.4),s()*.8,0,ze),n.fill()})}for(let c=0;c<70;c++){const l=30+s()*196,u=s()*256,h=14+s()*40;n.globalAlpha=.12+s()*.15,n.strokeStyle=s()<.5?"#866844":"#e2c9a3",n.lineWidth=1+s()*2.4,n.lineCap="round",ao(n,256,l,u,60,(f,d)=>{n.beginPath(),n.moveTo(f,d),n.lineTo(f+(s()-.5)*6,d+h),n.stroke()})}for(let c=0;c<55;c++){const l=18+s()*220,u=s()*256,h=1.5+s()*3.6;n.globalAlpha=.72,n.fillStyle=["#dfd2ba","#a49a86","#efe4cf","#8e836f"][Math.floor(s()*4)],ao(n,256,l,u,8,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*.72,s()*3,0,ze),n.fill()}),n.globalAlpha=.3,n.fillStyle="#5e5242",n.beginPath(),n.ellipse(l+1,u+h*.55,h,h*.35,0,0,ze),n.fill()}n.globalAlpha=1,n.globalCompositeOperation="destination-in";const a=n.createLinearGradient(0,0,256,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.16,"rgba(0,0,0,0.82)"),a.addColorStop(.3,"rgba(0,0,0,1)"),a.addColorStop(.7,"rgba(0,0,0,1)"),a.addColorStop(.84,"rgba(0,0,0,0.82)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.globalCompositeOperation="source-over",_n(e,{aniso:i,wrapS:un,wrapT:Pr})}function Lv(i){const e=vn(256,256),n=e.getContext("2d"),s=gi(7171);n.fillStyle="#705038",n.fillRect(0,0,256,256);for(let o=0;o<70;o++){const a=s()*256,c=s()*256,l=8+s()*22;n.globalAlpha=.22,n.fillStyle=["#5e402c","#7d5a3f","#8a6547","#634631"][Math.floor(s()*4)],n.beginPath(),n.ellipse(a,c,l,l*.55,s()*.5-.25,0,ze),n.fill()}n.globalAlpha=1;const r=4;for(let o=0;o<r;o++){const a=(o+.5)*(256/r),c=n.createLinearGradient(0,a-32,0,a+32);c.addColorStop(0,"rgba(53,34,22,0)"),c.addColorStop(.42,"rgba(53,34,22,0.52)"),c.addColorStop(.5,"rgba(40,25,16,0.72)"),c.addColorStop(.58,"rgba(53,34,22,0.42)"),c.addColorStop(1,"rgba(53,34,22,0)"),n.fillStyle=c,n.fillRect(0,a-32,256,64);const l=n.createLinearGradient(0,a-28,0,a+28);l.addColorStop(0,"rgba(178,134,94,0)"),l.addColorStop(.5,"rgba(178,134,94,0.3)"),l.addColorStop(1,"rgba(178,134,94,0)"),n.fillStyle=l,n.fillRect(0,a-28,256,56),n.strokeStyle="rgba(48,30,19,0.55)",n.lineWidth=4,n.beginPath();for(let u=0;u<=256;u+=8){const h=a+Math.sin(u*.07+o*1.9)*3.5;u===0?n.moveTo(u,h):n.lineTo(u,h)}n.stroke()}for(let o=0;o<420;o++){const a=s()*256,c=s()*256,l=.8+s()*2.8;n.globalAlpha=.3+s()*.45,n.fillStyle=s()<.5?"#3f2a1b":s()<.8?"#9a7352":"#b08a66",n.beginPath(),n.ellipse(a,c,l,l*(.5+s()*.5),s()*3,0,ze),n.fill()}return n.globalAlpha=1,_n(e,{aniso:i,repeat:!1,wrapS:un,wrapT:un})}function Dv(i){const e=vn(256,256),n=e.getContext("2d"),s=gi(9001);n.fillStyle="#e1cfaf",n.fillRect(0,0,256,256);for(let r=0;r<4;r++){const o=r*64;n.fillStyle=["rgba(255,246,222,0.22)","rgba(142,104,60,0.10)","rgba(255,246,222,0.1)","rgba(110,80,45,0.12)"][r],n.fillRect(o,0,64,256);for(let a=0;a<16;a++){const c=o+6+s()*52;n.strokeStyle=s()<.55?"rgba(107,76,42,0.26)":"rgba(255,247,226,0.24)",n.lineWidth=.8+s()*1.6,n.beginPath(),n.moveTo(c,0);for(let l=0;l<=256;l+=16)n.lineTo(c+Math.sin(l*.045+s()*4)*2.2,l);n.stroke()}if(s()<.6){const a=o+18+s()*28,c=30+s()*196;n.strokeStyle="rgba(96,66,36,0.35)",n.lineWidth=1.3,n.beginPath(),n.ellipse(a,c,4.5,7.5,.2,0,ze),n.stroke(),n.beginPath(),n.ellipse(a,c,2,3.6,.2,0,ze),n.stroke()}n.fillStyle="rgba(82,56,30,0.34)",n.fillRect(o,0,2,256),n.fillStyle="rgba(255,247,228,0.3)",n.fillRect(o+2,0,1.5,256)}return _n(e,{aniso:i})}function Iv(i){const e=vn(256,256),n=e.getContext("2d"),s=gi(2211);n.fillStyle="#b96746",n.fillRect(0,0,256,256);const r=8,o=256/r,a=42;for(let c=0;c<r;c++){const l=c*o,u=c%2===0?0:-a/2;for(let h=u;h<256+a;h+=a){const f=["#c97450","#bd6545","#d2835c","#b25a3f","#c66f4d","#cf7c55"][Math.floor(s()*6)];n.fillStyle=f,n.beginPath(),n.roundRect(h+1.5,l+1,a-3,o-3,[1,1,7,7]),n.fill(),n.fillStyle="rgba(80,44,28,0.16)",n.fillRect(h+4,l+o-8,a-8,3),n.fillStyle="rgba(255,220,180,0.2)",n.fillRect(h+5,l+4,a-10,2.5)}n.fillStyle="rgba(70,35,22,0.36)",n.fillRect(0,l+o-2.5,256,3)}return _n(e,{aniso:i})}function Uv(i){const e=vn(256,256),n=e.getContext("2d"),s=gi(5555);n.fillStyle="#8d897e",n.fillRect(0,0,256,256);const r=5,o=256/r;for(let a=0;a<r;a++){const c=a*o,l=a%2===0?-10:-35;for(let u=l;u<306;u+=52+s()*10){const h=44+s()*8,f=o-8;n.fillStyle=["#b4ad9c","#a39d90","#c2b9a5","#98948a","#b9b09c","#a8a08f"][Math.floor(s()*6)],n.beginPath(),n.roundRect(u+3,c+4,h,f,9+s()*6),n.fill(),n.fillStyle="rgba(255,250,235,0.2)",n.beginPath(),n.roundRect(u+8,c+7,h-12,f*.3,6),n.fill()}}for(let a=0;a<350;a++)n.fillStyle=s()<.5?"rgba(70,68,62,0.16)":"rgba(255,250,238,0.18)",n.fillRect(s()*256,s()*256,1.5+s()*2.5,1.5+s()*2);return _n(e,{aniso:i})}function Nv(i){const e=vn(256,256),n=e.getContext("2d"),s=gi(8123);n.fillStyle="#d8c6ab",n.fillRect(0,0,256,256);const r=21,o=52,a=5;let c=0;for(let l=0;l<256+r;l+=r+a,c++){const u=c%2===0?0:-28.5;for(let h=u;h<256+o;h+=o+a)n.fillStyle=["#b86a52","#a85c47","#c47a5f","#b1614a","#cf8a6e","#9e5541"][Math.floor(s()*6)],n.beginPath(),n.roundRect(h,l,o,r,3),n.fill(),n.fillStyle="rgba(255,220,190,0.16)",n.fillRect(h+3,l+3,o-6,3)}return _n(e,{aniso:i})}function zv(i){const e=vn(256,256),n=e.getContext("2d"),s=gi(3311);n.fillStyle="#f2e6d1",n.fillRect(0,0,256,256);for(let r=0;r<55;r++){const o=s()*256,a=s()*256,c=15+s()*45;n.fillStyle=s()<.5?"rgba(212,190,155,0.16)":"rgba(255,250,238,0.3)",n.beginPath(),n.ellipse(o,a,c,c*.6,s()*3,0,ze),n.fill()}for(let r=0;r<850;r++)n.fillStyle=s()<.5?"rgba(150,125,90,0.13)":"rgba(255,255,250,0.3)",n.fillRect(s()*256,s()*256,1+s()*2.4,1+s()*2.4);return _n(e,{aniso:i})}function Fv(i){const e=vn(128,128),n=e.getContext("2d"),s=gi(6060);n.fillStyle="#8d6b4e",n.fillRect(0,0,128,128);for(let r=0;r<46;r++){const o=s()*128,a=1.5+s()*4;n.strokeStyle=s()<.55?"rgba(68,47,32,0.45)":"rgba(190,156,116,0.36)",n.lineWidth=a,n.beginPath(),n.moveTo(o,-5);for(let c=0;c<=136;c+=12)n.lineTo(o+Math.sin(c*.08+r)*4,c);n.stroke()}return _n(e,{aniso:i})}function kv(i){const e=vn(128,128),n=e.getContext("2d"),s=gi(6161);n.fillStyle="#e9e1d1",n.fillRect(0,0,128,128);for(let r=0;r<34;r++){const o=s()*128,a=s()*128,c=5+s()*14,l=2+s()*4;n.fillStyle="rgba(55,48,40,0.72)",n.beginPath(),n.ellipse(o,a,c,l,0,0,ze),n.fill()}for(let r=0;r<14;r++)n.fillStyle="rgba(170,154,128,0.35)",n.fillRect(s()*128,s()*128,2+s()*3,20+s()*40);return _n(e,{aniso:i})}function Ov(i){const e=vn(64,64),n=e.getContext("2d");for(let s=0;s<4;s++)n.fillStyle=s%2===0?"#f6ecd7":"#5d8a64",n.fillRect(s*16,0,16,64);n.fillStyle="rgba(60,70,50,0.05)";for(let s=0;s<64;s+=3)n.fillRect(0,s,64,1);return _n(e,{aniso:i})}function Bv(i){const n=vn(128,128),s=n.getContext("2d"),r=gi(3030),o=["#5c8a3e","#6f9c49","#84ad56","#98bd64","#4f7c38","#a8c873"];s.lineCap="round";for(let a=0;a<13;a++){const c=64+(r()-.5)*42,l=c+(r()-.5)*78,u=8+r()*44,h=c+(l-c)*.2+(r()-.5)*16,f=128-(128-u)*.62;s.strokeStyle=o[Math.floor(r()*o.length)],s.lineWidth=3.5+r()*3.5,s.beginPath(),s.moveTo(c,132),s.quadraticCurveTo(h,f,l,u),s.stroke(),s.strokeStyle="rgba(210,230,150,0.35)",s.lineWidth=1.2,s.beginPath(),s.moveTo(c+1,124),s.quadraticCurveTo(h+1,f,l,u+3),s.stroke()}return _n(n,{aniso:i,repeat:!1,wrapS:un,wrapT:un})}function ca(i,t,e,n){const o=vn(64,96),a=o.getContext("2d");a.lineCap="round",a.strokeStyle="#5f8a48",a.lineWidth=3.2,a.beginPath(),a.moveTo(32,96),a.quadraticCurveTo(28,72,32,46),a.stroke(),a.fillStyle="#6d9850";for(const c of[-1,1])a.beginPath(),a.ellipse(32+c*10,72-(c>0?8:0),10,4.4,c*.6,0,ze),a.fill();a.fillStyle=i;for(let c=0;c<6;c++){const l=c/6*ze+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*11,36+Math.sin(l)*11,10,7,l,0,ze),a.fill()}a.fillStyle=t,a.globalAlpha=.35;for(let c=0;c<6;c++){const l=c/6*ze+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*15,36+Math.sin(l)*15,4,3,l,0,ze),a.fill()}return a.globalAlpha=1,a.fillStyle=e,a.beginPath(),a.arc(32,36,6.5,0,ze),a.fill(),a.fillStyle="rgba(255,255,255,0.45)",a.beginPath(),a.arc(30,34,2.4,0,ze),a.fill(),_n(o,{aniso:n,repeat:!1,wrapS:un,wrapT:un})}function Gv(i){const e=vn(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,240,200,0.9)"),s.addColorStop(.6,"rgba(255,220,140,0.3)"),s.addColorStop(1,"rgba(255,220,140,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),_n(e,{aniso:i,repeat:!1,wrapS:un,wrapT:un})}function Uc(i){const e=vn(128,128),n=e.getContext("2d");if(n.fillStyle="rgba(20,35,24,0.24)",n.beginPath(),n.ellipse(64,118,28,6,0,0,ze),n.fill(),n.fillStyle="#fff8e8",n.strokeStyle="#2f5135",n.lineWidth=7,n.beginPath(),n.arc(64,56,44,0,ze),n.fill(),n.stroke(),n.strokeStyle="rgba(233,181,84,0.8)",n.lineWidth=3,n.beginPath(),n.arc(64,56,35,0,ze),n.stroke(),i==="wheat")for(const[s,r]of[[-13,-.32],[0,0],[13,.32]]){n.save(),n.translate(64+s*.45,86),n.rotate(r),n.strokeStyle="#b38032",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-36),n.stroke();for(let o=0;o<4;o++)n.fillStyle=o%2?"#f1c45e":"#e7b247",n.strokeStyle="#b38032",n.lineWidth=2,n.beginPath(),n.ellipse(-6,-38-o*8,6,9,-.5,0,ze),n.fill(),n.stroke(),n.beginPath(),n.ellipse(6,-41-o*8,6,9,.5,0,ze),n.fill(),n.stroke();n.restore()}else if(i==="carrot"){n.save(),n.translate(64,62),n.strokeStyle="#5e9245",n.lineWidth=5,n.lineCap="round";for(const[s,r]of[[-.5,24],[0,30],[.5,24]])n.beginPath(),n.moveTo(0,4),n.quadraticCurveTo(Math.sin(s)*r*.5,-r*.55,Math.sin(s)*r,-r),n.stroke();n.fillStyle="#ef8b3a",n.strokeStyle="#b05a22",n.lineWidth=3.5,n.beginPath(),n.moveTo(-15,2),n.quadraticCurveTo(-14,16,0,36),n.quadraticCurveTo(14,16,15,2),n.quadraticCurveTo(0,-5,-15,2),n.fill(),n.stroke(),n.strokeStyle="rgba(160,75,25,0.6)",n.lineWidth=2.4;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(-8+s*1.2,8+s*7),n.lineTo(3+s*.8,7+s*7),n.stroke();n.restore()}else{n.fillStyle="#eb8b3c",n.strokeStyle="#a9541e",n.lineWidth=3.5;for(const[s,r,o]of[[-17,14,21],[17,14,21],[0,15,24]])n.beginPath(),n.ellipse(64+s,62,r,o,0,0,ze),n.fill(),n.stroke();n.fillStyle="#f5a553",n.beginPath(),n.ellipse(64,60,8,21,0,0,ze),n.fill(),n.strokeStyle="#4e7a3d",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(64,42),n.quadraticCurveTo(65,31,73,29),n.stroke()}return _n(e,{repeat:!1,mip:!1})}function Hv(i,t={}){const{width:e=512,height:n=144,bg:s="#2d4a33",fg:r="#f8efdc",accent:o="#e9b554",border:a="#e9b554"}=t,c=vn(e,n),l=c.getContext("2d");return l.fillStyle=s,l.beginPath(),l.roundRect(3,3,e-6,n-6,22),l.fill(),l.strokeStyle=a,l.lineWidth=5,l.beginPath(),l.roundRect(12,12,e-24,n-24,15),l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle=r,l.font=`600 ${n*.46}px "Fraunces Variable", Georgia, serif`,l.fillText(i[0],e/2,i[1]?n*.42:n*.52),i[1]&&(l.fillStyle=o,l.font=`800 ${n*.17}px "Nunito Variable", system-ui, sans-serif`,l.fillText(i[1].toUpperCase(),e/2,n*.74)),_n(c,{repeat:!1,mip:!1})}function Vv(){const e=vn(640,190),n=e.getContext("2d");n.fillStyle="#f6ecd8",n.beginPath(),n.roundRect(6,6,628,178,34),n.fill(),n.strokeStyle="#2f5135",n.lineWidth=8,n.beginPath(),n.roundRect(14,14,612,162,28),n.stroke(),n.textAlign="center",n.fillStyle="#2f5135",n.font='600 92px "Fraunces Variable", Georgia, serif',n.fillText("ReFarm",640/2,100),n.fillStyle="#b18036",n.font='800 24px "Nunito Variable", system-ui, sans-serif',n.fillText("GROWN WITH CARE",640/2,154),n.fillStyle="#6f9852";for(const s of[-1,1])n.save(),n.translate(640/2+s*185,72),n.rotate(s*.55),n.beginPath(),n.ellipse(0,0,24,11,0,0,ze),n.fill(),n.restore();return _n(e,{repeat:!1,mip:!1})}function Wv(i){const t=Math.min(4,i.capabilities.getMaxAnisotropy?.()||1);return{grass:Rv(t),path:Pv(t),soil:Lv(t),wood:Dv(t),roof:Iv(t),stone:Uv(t),brick:Nv(t),plaster:zv(t),bark:Fv(t),barkWhite:kv(t),awning:Ov(t),tuft:Bv(t),glow:Gv(t),flowerWhite:ca("#fffdf4","#e8e1cf","#f0bf3f",t),flowerYellow:ca("#f5cd4f","#dba73c","#b87a2a",t),flowerPink:ca("#f3a6b8","#da7f98","#f2c84a",t),flowerLilac:ca("#b9a4e3","#927cc5","#f2cc58",t)}}const ae={START:{x:.8,z:10.4},BOUNDARY_RADIUS:32.5,FIELD:{xs:[-9.3,-6.2,-3.1],zs:[1.2,4.25,7.3],frameSize:2.62},POND:{x:13.5,z:-1.2,r:4.35},INTERIOR:{x:0,z:72,floorY:.17,minX:-4.45,maxX:4.45,minZ:68.55,maxZ:75.28,entry:{x:0,z:74.2,yaw:0},exit:{x:5.5,z:-4.95,yaw:Math.PI},colliders:[{minX:-3.95,maxX:-1.62,minZ:68.5,maxZ:71.02},{minX:3.38,maxX:4.6,minZ:68.5,maxZ:72.32},{minX:-4.6,maxX:-3.98,minZ:71.32,maxZ:73.65},{minX:-3.55,maxX:-2.05,minZ:72.32,maxZ:73.5},{minX:0,maxX:1.82,minZ:70.38,maxZ:72.95},{minX:3.9,maxX:4.6,minZ:72.82,maxZ:74.28},{minX:-4.5,maxX:-3.58,minZ:74.15,maxZ:75.1}],spots:[{id:"bed",name:"Patchwork Bed",x:-2,z:70.95,radius:1.02,pos:[-3,1.02,69.85]},{id:"fire",name:"Stone Hearth",x:-2.4,z:72.25,radius:.95,pos:[-4,1.28,72.5]},{id:"radio",name:"Little Radio",x:-3.2,z:74.32,radius:.95,pos:[-3.92,1.3,74.52]},{id:"door",name:"Cottage Door",x:0,z:75.08,radius:1.28,pos:[0,1.62,75.46]},{id:"kettle",name:"Kitchen Kettle",x:2.92,z:70.35,radius:1.06,pos:[3.9,1.62,69.5]},{id:"shelf",name:"Farm Bookshelf",x:3.38,z:73.52,radius:1.06,pos:[4,1.7,73.55]}]},STAND:{x:5.4},WELL:{x:1.2,z:-2.8},BARN:{x:-10.6,z:-11.2},WINDMILL:{x:15.5,z:-18.5},GARDEN:{minX:1.2,maxX:4,minZ:-6.65,maxZ:-4.25},PATHS:[{name:"lane",width:2.3,surface:"gravel",pts:[[.95,16.2],[.8,11.4],[1.25,7.7],[2.3,4.7],[3.6,2.4],[4.75,1.45]]},{name:"cottage",width:1.9,surface:"dirt",pts:[[3.55,2.45],[4.45,.1],[5.25,-2.6],[5.55,-4.75]]},{name:"field",width:1.55,surface:"dirt",pts:[[2,5],[.4,5.05],[-1.3,4.9],[-2.2,4.3]]},{name:"pond",width:1.5,surface:"gravel",pts:[[4.75,1.45],[6.2,.85],[8,.25],[8.95,-.45]]}],STATIONS:[{id:"home",name:"Rosewood Cottage",x:5.5,z:-4.55,radius:2.35},{id:"stand",name:"Farm Stand",x:5.4,z:2.95,radius:2.55},{id:"well",name:"Old Stone Well",x:1.2,z:-2.8,radius:2.2},{id:"pond",name:"Willow Pond",x:13.5,z:-1.2,radius:6.6}]},An={wheat:{name:"Wheat",seedCost:4,sell:12,growTime:26,seedPack:3,color:"#e9b554",xp:8},carrot:{name:"Carrot",seedCost:6,sell:20,growTime:34,seedPack:3,color:"#ef8c3c",xp:12},pumpkin:{name:"Pumpkin",seedCost:11,sell:44,growTime:48,seedPack:2,color:"#ea8738",xp:20}},Xi={egg:{name:"Fresh Egg",sell:10,icon:"egg",tone:"egg"},wool:{name:"Fluffy Wool",sell:28,icon:"wool",tone:"wool"},feather:{name:"Soft Feather",sell:7,icon:"feather",tone:"feather"}},kn=[{id:"clucky",type:"chicken",kind:"Hen",name:"Clucky",product:"egg",color:16050127,accent:14254922,zone:{x:9.3,z:6.9,r:1.85}},{id:"nugget",type:"chicken",kind:"Hen",name:"Nugget",product:"egg",color:15185243,accent:12151615,zone:{x:9.2,z:6.8,r:1.9}},{id:"pip",type:"chicken",kind:"Hen",name:"Pip",product:"egg",color:13466448,accent:10112820,zone:{x:9.4,z:7,r:1.8}},{id:"clover",type:"sheep",kind:"Ewe",name:"Clover",product:"wool",color:15985368,accent:4931640,zone:{x:-6.1,z:11.7,r:2}},{id:"biscuit",type:"sheep",kind:"Ram",name:"Biscuit",product:"wool",color:15721421,accent:5325626,zone:{x:-4.3,z:13.2,r:1.75}},{id:"puddles",type:"duck",kind:"Duck",name:"Puddles",product:"feather",color:16249314,accent:15040826,zone:{x:11,z:-.8,r:.85}},{id:"daisy",type:"duck",kind:"Duck",name:"Daisy",product:"feather",color:15918792,accent:14513460,zone:{x:11.3,z:-1.7,r:.8}}],qi=[{id:"bluegill",name:"Bluegill",rarity:"Common",weight:46,sell:16,xp:4,size:"Palm-sized",color:"#6fa7b8",desc:"A sunny little panfish that nibbles all afternoon."},{id:"carp",name:"Pond Carp",rarity:"Common",weight:27,sell:26,xp:6,size:"Hearty",color:"#b98a56",desc:"A golden-brown pond regular with a stubborn pull."},{id:"perch",name:"Sunny Perch",rarity:"Uncommon",weight:15,sell:44,xp:9,size:"Bright",color:"#e3ad4f",desc:"Striped in gold and quick as a wink."},{id:"koi",name:"Moon Koi",rarity:"Rare",weight:9,sell:82,xp:14,size:"Graceful",color:"#f2d7c4",desc:"A luminous koi said to bring luck to the garden."},{id:"whiskers",name:"Old Whiskers",rarity:"Legendary",weight:3,sell:190,xp:30,size:"Whiskered",color:"#7b6a5b",desc:"The pond’s legendary old catfish. Few ever see him."}],zs=["hoe","water","wheat","carrot","pumpkin","fishing"],Hn=Math.PI*2;function Di(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Oh(i,t,e){const n=i.attributes.uv;if(!n)return i;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}class Il{constructor(){this.buckets=new Map}add(t,e,n){let s=this.buckets.get(t);s||(s=[],this.buckets.set(t,s));let r=e.index?e.toNonIndexed():e;if(r.attributes.normal||r.computeVertexNormals(),!r.attributes.uv){const o=r.attributes.position.count;r.setAttribute("uv",new He(new Float32Array(o*2),2))}for(const o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.morphAttributes={},r.clearGroups(),r.applyMatrix4(n),s.push(r)}build(t){let e=0;for(const[n,s]of this.buckets){if(!n||!n.isMaterial){console.warn("ReFarm: skipped a batch with a missing material");continue}const r=Nr(s,!1);if(!r){console.warn("ReFarm: could not merge a batch for",n.name||n.uuid);continue}const o=new gt(r,n);o.castShadow=!n.userData.noCast,o.receiveShadow=!n.userData.noReceive,o.matrixAutoUpdate=!1,o.updateMatrix(),t.add(o),s.forEach(a=>a.dispose()),e++}return this.buckets.clear(),e}}function Xv(i,t,e,n=0,s=0,r=0,o=1,a=1,c=1){const l=new Rn(n,s,r,"YXZ");return new be().compose(new N(i,t,e),new Jn().setFromEuler(l),new N(o,a,c))}function Bn(i,t,e,n,s,r,o={}){const{rx:a=0,ry:c=0,rz:l=0,sx:u=1,sy:h=1,sz:f=1,uv:d=null}=o;d&&(Array.isArray(d)?Oh(e,d[0],d[1]):Oh(e,d,d)),i.add(t,e,Xv(n,s,r,a,c,l,u,h,f))}function q(i,t,e,n,s,r,o,a,c={}){Bn(i,t,new dn(e,n,s),r,o,a,c)}function he(i,t,e,n,s,r,o,a,c={}){const l=c.seg??10;Bn(i,t,new ye(e,n,s,l,1,!!c.open),r,o,a,c)}function ln(i,t,e,n,s,r,o,a={}){const c=a.seg??10;Bn(i,t,new En(e,n,c,1,!!a.open),s,r,o,a)}function zn(i,t,e,n,s,r,o={}){Bn(i,t,new te(e,o.ws??10,o.hs??7),n,s,r,o)}function mn(i,t,e,n,s,r,o={}){Bn(i,t,new ai(e,o.detail??1),n,s,r,o)}function sf(i,t,e,n,s,r,o,a={}){const c=new Sn(e,n),l=new Nn({map:t,roughness:.62,metalness:0,transparent:!!a.transparent,side:a.doubleSide?ke:Wi}),u=new gt(c,l);return u.position.set(s,r,o),u.rotation.set(a.rx??0,a.ry??0,a.rz??0),u.receiveShadow=!0,i.add(u),u}function Bh(i,t,e,n,s,r,o={}){const{batch:a,mats:c}=i,{shutters:l=!0,flowerBox:u=!0}=o;if(q(a,c.woodCream,s+.34,.14,.18,t,e+r/2+.07,n,{uv:[1,.2]}),q(a,c.woodCream,s+.34,.14,.18,t,e-r/2-.07,n,{uv:[1,.2]}),q(a,c.woodCream,.14,r,.18,t-s/2-.07,e,n,{uv:[.2,1]}),q(a,c.woodCream,.14,r,.18,t+s/2+.07,e,n,{uv:[.2,1]}),q(a,c.glass,s,r,.06,t,e,n+.035),q(a,c.woodCream,.055,r,.08,t,e,n+.07),q(a,c.woodCream,s,.055,.08,t,e,n+.07),q(a,c.woodCream,s+.16,.07,.24,t,e-r/2-.15,n+.07),l)for(const h of[-1,1]){q(a,c.matShutter,.36,r+.14,.07,t+h*(s/2+.36),e,n+.05,{uv:[.5,1]});for(let f=-1;f<=1;f++)q(a,c.matShutterDark,.28,.045,.03,t+h*(s/2+.36),e+f*r*.28,n+.095)}if(u){q(a,c.woodDark,s+.2,.22,.28,t,e-r/2-.29,n+.2,{uv:[1,.3]}),q(a,c.soilBase,s+.12,.06,.2,t,e-r/2-.17,n+.2,{uv:[1,.25]});const h=Di(Math.floor(t*37+e*11)),f=[c.blossomPink,c.blossomYellow,c.blossomWhite,c.blossomLilac,c.blossomRed];for(let d=0;d<6;d++){const m=t-s/2+.1+d/5*(s-.2)+(h()-.5)*.06;mn(a,c.foliageC,.11,m,e-r/2-.1+h()*.04,n+.22+(h()-.5)*.08,{detail:0,sx:1.15,sy:.8,sz:1}),mn(a,f[Math.floor(h()*f.length)],.075,m+(h()-.5)*.1,e-r/2-0+h()*.08,n+.27+(h()-.5)*.07,{detail:0})}}}function Gh(i,t,e,n,s,r,o){const{batch:a,mats:c}=i,l=e+t*.05;q(a,c.woodCream,.18,.14,r+.34,l,n+o/2+.07,s,{uv:[.2,1]}),q(a,c.woodCream,.18,.14,r+.34,l,n-o/2-.07,s,{uv:[.2,1]}),q(a,c.woodCream,.18,o,.14,l,n,s-r/2-.07,{uv:[1,.2]}),q(a,c.woodCream,.18,o,.14,l,n,s+r/2+.07,{uv:[1,.2]}),q(a,c.glass,.06,o,r,e+t*.035,n,s),q(a,c.woodCream,.08,o,.055,e+t*.07,n,s),q(a,c.woodCream,.08,.055,r,e+t*.07,n,s);for(const u of[-1,1])q(a,c.matShutter,.07,o+.14,.36,e+t*.06,n,s+u*(r/2+.36),{uv:[.5,1]});q(a,c.woodCream,.26,.08,r+.16,e+t*.1,n-o/2-.15,s)}function qv(i){const{batch:t,mats:e,scene:n}=i,s=5.5,r=-7.2,o=-11.4,a=-9.3,c=6.4,l=3.45;q(t,e.stone,c+.34,.35,4.6,s,.175,a,{uv:[5,.8]}),q(t,e.plaster,c,3.1,4.2,s,.35+1.55,a,{uv:[3.2,1.6]});for(const _ of[-1,1]){for(const E of[-1,1])q(t,e.woodDark,.17,3.16,.17,s+_*(c/2-.02),1.9,a+E*2.08,{uv:[.25,2.6]});q(t,e.woodDark,.14,.18,4.28,s+_*(c/2+.03),l-.03,a,{uv:[.25,2.8]}),q(t,e.woodDark,.14,.16,4.28,s+_*(c/2+.03),.43,a,{uv:[.25,2.8]})}q(t,e.woodDark,c+.12,.17,.14,s,l-.03,r+.03,{uv:[3.6,.25]}),q(t,e.woodDark,c+.12,.15,.14,s,.43,r+.03,{uv:[3.6,.25]}),q(t,e.woodDark,c+.12,.17,.14,s,l-.03,o-.03,{uv:[3.6,.25]});const u=new su;u.moveTo(-c/2,0),u.lineTo(c/2,0),u.lineTo(0,2.42),u.closePath();const h=new Va(u,{depth:.16,bevelEnabled:!1});Bn(t,e.plaster,h,s,l,r-.1,{uv:[.28,.28]}),q(t,e.woodDark,.13,2.45,.1,s,l+1.18,r+.08),q(t,e.woodDark,2.9,.13,.1,s,l+.95,r+.08);for(const _ of[-1,1])q(t,e.woodDark,2.25,.11,.09,s+_*1.45,l+.42,r+.07,{rz:_*-.56});q(t,e.woodCream,.86,.08,.14,s,l+1.26,r+.1),q(t,e.woodCream,.86,.08,.14,s,l+.6,r+.1),q(t,e.woodCream,.08,.74,.14,s-.39,l+.93,r+.1),q(t,e.woodCream,.08,.74,.14,s+.39,l+.93,r+.1),q(t,e.glass,.72,.6,.06,s,l+.93,r+.11),q(t,e.woodCream,.045,.62,.08,s,l+.93,r+.15),q(t,e.woodCream,.72,.045,.08,s,l+.93,r+.15);const f=Math.atan2(2.4,3.2),d=3.95,m=d/Math.cos(f);for(const _ of[-1,1]){const E=s+_*d*.5,A=l+(3.2-d*.5)*Math.tan(f)+.11;q(t,e.roof,m,.2,5.35,E,A,a-.12,{rz:-_*f,uv:[4.2,4.4]})}q(t,e.roofRidge,.34,.16,5.42,s,l+2.42,a-.12,{uv:[.4,4]});for(const _ of[-1,1])q(t,e.woodCream,.1,.2,5.4,s+_*3.92,l-.53,a-.12);q(t,e.brick,.74,3.3,.74,7.55,5.35,-9.95,{uv:[1.1,4.2]}),q(t,e.stone,.9,.16,.9,7.55,7.04,-9.95,{uv:[1.5,.3]}),q(t,e.stone,.54,.22,.54,7.55,7.2,-9.95,{uv:[.9,.4]}),Bh(i,3.65,2,r+.06,1.08,1.02),Bh(i,7.42,2,r+.06,1.02,1.02),Gh(i,-1,s-c/2,1.95,-9.15,.95,.95),Gh(i,1,s+c/2,1.95,-9.15,.95,.95),q(t,e.woodCream,.14,2.1,.16,s-.55,1.42,r+.06,{uv:[.2,1.8]}),q(t,e.woodCream,.14,2.1,.16,s+.55,1.42,r+.06,{uv:[.2,1.8]});const v=new pn(.5,.07,6,22,Math.PI);Bn(t,e.woodCream,v,s,2.33,r+.06,{uv:[2.4,.3]}),q(t,e.matDoor,.96,1.98,.09,s,1.34,r+.03,{uv:[.8,1.7]});const g=new Ir(.48,22,0,Math.PI);Bn(t,e.matDoor,g,s,2.33,r+.08);for(const _ of[-.26,0,.26])q(t,e.matDoorDark,.035,1.95,.03,s+_,1.34,r+.085);const p=new pn(.155,.038,6,16);Bn(t,e.brass,p,s,2.03,r+.1),Bn(t,e.glass,new Ir(.135,16),s,2.03,r+.095),zn(t,e.brass,.06,s+.34,1.38,r+.12,{ws:8,hs:6}),q(t,e.stone,1.36,.09,.55,s,.4,r+.3,{uv:[1.6,.5]}),q(t,e.wood,3.62,.2,1.55,s,.31,-6.43,{uv:[3.2,1.4]}),q(t,e.woodDark,3.7,.16,.16,s,.22,-5.68,{uv:[3.2,.2]}),q(t,e.wood,2.3,.14,.5,s,.25,-5.5,{uv:[2.2,.5]}),q(t,e.stone,2.5,.12,.5,s,.1,-5.08,{uv:[2.2,.5]});for(const _ of[-1,1]){const E=s+_*1.64;q(t,e.woodCream,.15,2.46,.15,E,1.63,-5.86,{uv:[.25,2]}),q(t,e.woodCream,.2,.12,.2,E,2.86,-5.86),q(t,e.stone,.26,.22,.26,E,.31,-5.86,{uv:[.4,.4]}),q(t,e.woodCream,.07,.08,1.35,E,1.18,-6.5),q(t,e.woodCream,.06,.06,1.35,E,.66,-6.5);for(let C=0;C<4;C++)q(t,e.woodCream,.055,.5,.055,E,.92,-6-C*.34);const A=s+_*1.2;q(t,e.woodCream,.74,.08,.07,A,1.18,-5.86),q(t,e.woodCream,.74,.06,.06,A,.66,-5.86);for(let C=0;C<3;C++)q(t,e.woodCream,.055,.5,.055,s+_*(.86+C*.3),.92,-5.86)}q(t,e.woodCream,3.62,.16,.16,s,2.84,-5.86,{uv:[3.2,.25]});for(const _ of[-1,1])q(t,e.woodCream,.14,.14,1.4,s+_*1.64,2.86,-6.52);q(t,e.roof,3.9,.13,1.9,s,3.03,-6.52,{rx:.14,uv:[3.2,1.5]}),q(t,e.woodCream,3.9,.1,.1,s,2.915,-5.59),q(t,e.woodDark,1.64,.54,.08,s,2.2,-5.86,{uv:[1.5,.5]});for(const _ of[-1,1])he(t,e.metalDark,.018,.018,.42,s+_*.62,2.7,-5.86,{seg:5});sf(n,Vv(),1.56,.464,s,2.2,-5.81),q(t,e.metalDark,.06,.06,.3,6.86,2.9,r+.17),he(t,e.metalDark,.018,.018,.28,6.86,2.75,r+.3,{seg:5}),q(t,e.lantern,.2,.28,.2,6.86,2.5,r+.3),q(t,e.metalDark,.27,.06,.27,6.86,2.67,r+.3),q(t,e.metalDark,.24,.05,.24,6.86,2.34,r+.3),he(t,e.metalDark,.018,.018,.32,s-1.64,2.62,-5.62,{seg:5}),q(t,e.lantern,.2,.27,.2,s-1.64,2.36,-5.62),q(t,e.metalDark,.27,.06,.27,s-1.64,2.52,-5.62),q(t,e.metalDark,.23,.05,.23,s-1.64,2.2,-5.62);const M=Di(1414),w=[e.foliageA,e.foliageB,e.foliageC];for(const[_,E,A,C]of[[8.95,.48,-6.85,.55],[8.45,.36,-6.55,.4],[2.05,.42,-6.9,.45]]){for(let U=0;U<4;U++)mn(t,w[U%3],C*(.7+M()*.4),_+(M()-.5)*C*1.2,E+(M()-.5)*C*.5,A+(M()-.5)*C*.9,{detail:1,sy:.85});for(let U=0;U<7;U++)mn(t,[e.blossomPink,e.blossomWhite,e.blossomLilac][U%3],.075+M()*.035,_+(M()-.5)*C*1.6,E+.15+M()*C*.7,A+.2+M()*C*.7,{detail:0})}return{smokeOrigin:new N(7.55,7.36,-9.95),porchLight:new N(5.5-1.64,2.36,-5.42),catSpot:new N(4.38,.41,-6.4)}}function $v(i){const{batch:t,mats:e}=i,n=ae.BARN.x,s=ae.BARN.z,r=6.2;q(t,e.stone,r+.34,.34,5.3,n,.17,s,{uv:[5,.8]}),q(t,e.barnRed,r,3.65,5,n,.3+1.825,s,{uv:[5.2,3.2]});for(const f of[-1,1])for(const d of[-1,1])q(t,e.woodCream,.17,3.7,.17,n+f*(r/2-.01),2.12,s+d*2.5,{uv:[.25,3]});for(const f of[s-2.53,s+2.53])q(t,e.woodCream,r+.2,.18,.12,n,3.94,f,{uv:[5,.25]});const o=new su;o.moveTo(-r/2,0),o.lineTo(r/2,0),o.lineTo(2.55,.95),o.lineTo(1.55,1.9),o.lineTo(0,2.45),o.lineTo(-1.55,1.9),o.lineTo(-2.55,.95),o.closePath();for(const f of[s+2.43,s-2.56])Bn(t,e.barnRed,new Va(o,{depth:.14,bevelEnabled:!1}),n,3.6,f,{uv:[.3,.3]});const a=[[0,2.52],[1.55,1.95],[2.8,1],[3.48,-.12]];for(const f of[-1,1])for(let d=0;d<a.length-1;d++){const[m,v]=a[d],[g,p]=a[d+1],M=(m+g)/2,w=(v+p)/2,_=g-m,E=p-v,A=Math.hypot(_,E)+(d===a.length-2?.18:.04),C=Math.atan2(E,_);q(t,e.barnRoof,A,.2,5.72,n+f*M,3.6+w+.07,s-.06,{rz:f*C,uv:[A/1.2,4.6]})}q(t,e.roofRidgeBarn,.34,.15,5.74,n,6.2,s-.06,{uv:[.4,4.6]});const c=s+2.53;q(t,e.barnDoor,1.22,2.8,.1,n-.64,1.52,c,{uv:[1.1,2.5]}),q(t,e.barnDoor,1.22,2.8,.1,n+.64,1.52,c,{uv:[1.1,2.5]});for(const f of[-1,1]){q(t,e.woodCream,.18,3.02,.16,n+f*1.36,1.62,c+.02,{uv:[.25,2.4]});const d=n+f*.64;q(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:.41}),q(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:-.41}),q(t,e.woodCream,1.22,.13,.09,d,1.52,c+.085),q(t,e.woodCream,1.22,.13,.09,d,.2,c+.085),q(t,e.woodCream,1.22,.13,.09,d,2.86,c+.085)}q(t,e.woodCream,3.02,.18,.16,n,3.12,c+.02,{uv:[3,.25]}),q(t,e.woodCream,1.12,.1,.14,n,5.75,s+2.63),q(t,e.woodCream,1.12,.1,.14,n,4.75,s+2.63),q(t,e.woodCream,.1,1,.14,n-.51,5.25,s+2.63),q(t,e.woodCream,.1,1,.14,n+.51,5.25,s+2.63),q(t,e.barnDoor,.92,.9,.08,n,5.25,s+2.64,{uv:[.8,.8]}),q(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:.79}),q(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:-.79}),q(t,e.woodDark,.16,.15,1.2,n,6.02,s+3.02),he(t,e.woodDark,.07,.07,.12,n,5.9,s+3.52,{rx:Math.PI/2,seg:8}),he(t,e.rope,.022,.022,.72,n,5.55,s+3.56,{seg:5});for(const f of[-1,1])q(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),2.26,s+.2),q(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),1.62,s+.2),q(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s-.14),q(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s+.54),q(t,e.glass,.06,.6,.62,n+f*(r/2+.04),1.94,s+.2),q(t,e.woodCream,.08,.62,.045,n+f*(r/2+.07),1.94,s+.2),q(t,e.woodCream,.08,.045,.62,n+f*(r/2+.07),1.94,s+.2);const l=n-4.15,u=s-1.1;he(t,e.stone,1.35,1.42,1.3,l,.65,u,{seg:14,uv:[4,1]}),he(t,e.silo,1.22,1.34,4.6,l,3.6,u,{seg:14,uv:[4,2]});for(let f=0;f<4;f++){const d=.95+f*1.15,m=1.34-f*.03,v=new pn(m,.055,5,18);Bn(t,e.metalDark,v,l,d,u,{rx:Math.PI/2})}zn(t,e.silo,1.3,l,5.9,u,{ws:14,hs:8,sy:.72}),he(t,e.metalDark,.08,.08,.4,l,6.85,u,{seg:6});const h=[[-6.15,.3,-8.05,.15],[-5.35,.3,-8.25,-.1],[-5.8,.84,-8.15,.05]];for(const[f,d,m,v]of h){q(t,e.straw,.95,.52,.6,f,d,m,{ry:v,uv:[.9,.5]});for(const g of[-.25,.25])q(t,e.rope,.045,.54,.62,f+g,d,m,{ry:v})}}function Yv(i){const{batch:t,mats:e}=i,{x:n,z:s}=ae.WINDMILL;he(t,e.stone,1.55,1.75,2,n,1,s,{seg:12,uv:[5,.9]}),he(t,e.plaster,.86,1.44,4.35,n,4.15,s,{seg:12,uv:[5,2.4]}),he(t,e.woodDark,.94,.94,.2,n,6.38,s,{seg:12,uv:[3,.2]}),ln(t,e.roof,1.18,1.3,n,7.1,s,{seg:12,uv:[3,1.3]}),zn(t,e.brass,.12,n,7.82,s,{ws:8,hs:6}),q(t,e.matDoor,.72,1.55,.12,n,1.1,s+1.52,{uv:[.6,1.4]}),q(t,e.woodCream,.9,.12,.16,n,1.95,s+1.47),q(t,e.woodCream,.62,.7,.1,n,4.4,s+1.13,{rx:-.14}),q(t,e.glass,.5,.58,.08,n,4.4,s+1.16,{rx:-.14}),q(t,e.woodCream,.05,.6,.1,n,4.4,s+1.2,{rx:-.14}),q(t,e.woodCream,.52,.05,.1,n,4.4,s+1.2,{rx:-.14})}function Zv(i){const{batch:t,mats:e,scene:n}=i,s=ae.STAND.x,r=1.68,o=2.48;q(t,e.wood,3.1,.16,.55,s,.42,r-.45,{uv:[3,.5]}),q(t,e.wood,3.1,2.1,.12,s,1.35,r-.72,{uv:[3,2]});for(const l of[s-1.5,s+1.5])q(t,e.woodDark,.12,2.1,1.05,l,1.35,r-.25,{uv:[.2,2]});for(const l of[1.22,1.85])q(t,e.woodCream,2.86,.09,.5,s,l,r-.4,{uv:[3,.5]});q(t,e.woodCream,3.32,.9,.16,s,.55,o-.12,{uv:[3.2,.9]}),q(t,e.woodDark,3.46,.11,.68,s,1.04,o-.2,{uv:[3.2,.6]});for(const l of[-1,1])q(t,e.woodCream,.16,.9,.75,s+l*1.58,.55,o-.55,{uv:[.9,.8]});for(let l=0;l<5;l++)q(t,e.wood,.05,.78,.05,s-1.3+l*.65,.55,o-.03,{uv:[.1,.8]});for(const l of[-1,1])q(t,e.woodDark,.14,2.72,.14,s+l*1.64,1.36,o-.02,{uv:[.2,2.4]}),q(t,e.woodDark,.14,3.05,.14,s+l*1.64,1.52,r-.72,{uv:[.2,2.6]});q(t,e.woodDark,3.48,.13,.13,s,2.63,o-.02),q(t,e.woodDark,3.48,.13,.13,s,3.02,r-.72),q(t,e.awning,3.88,.075,2.12,s,2.86,r+.22,{rx:.13,uv:[3.4,1.7]}),q(t,e.woodDark,3.92,.07,.08,s,2.7,o+.34);for(let l=0;l<10;l++){const u=s-1.78+l*.395;q(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.38,.26,.045,u,2.58,o+.265),he(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.19,.19,.045,u,2.45,o+.265,{rx:Math.PI/2,seg:10,open:!1})}q(t,e.woodDark,1.86,.48,.07,s,2.16,o+.19,{uv:[1.8,.4]});for(const l of[-1,1])he(t,e.metalDark,.018,.018,.25,s+l*.68,2.5,o+.19,{seg:5});sf(n,Hv(["FARM STAND","fresh from the field"],{width:560,height:150,bg:"#2f5135",fg:"#f8efdc",accent:"#e9b554",border:"#e9b554"}),1.78,.477,s,2.16,o+.23);const a=1.16,c=o-.2;for(const[l,u]of[[s-1.08,"pumpkin"],[s-.32,"carrot"],[s+.46,"greens"],[s+1.16,"pumpkin"]]){q(t,e.wood,.62,.16,.48,l,a,c,{uv:[.6,.4]}),q(t,e.woodDark,.62,.1,.045,l,a+.04,c+.225),q(t,e.woodDark,.62,.1,.045,l,a+.04,c-.225);const h=Di(Math.floor(l*100)+7);if(u==="pumpkin")for(const f of[-.14,.15])zn(t,e.producePumpkin,.14,l+f,a+.2,c+(h()-.5)*.1,{ws:8,hs:6,sy:.82}),he(t,e.stemGreen,.02,.028,.08,l+f+.01,a+.32,c,{seg:5,rz:.2});else if(u==="carrot")for(let f=0;f<6;f++)ln(t,e.produceCarrot,.055,.34,l-.2+f*.08,a+.24,c+(f%2?.07:-.05),{rx:.25+(h()-.5)*.2,rz:.2+(h()-.5)*.3,seg:6}),ln(t,e.stemGreen,.05,.16,l-.2+f*.08,a+.44,c+(f%2?.04:-.08),{rx:.25,rz:.2,seg:5});else for(let f=0;f<6;f++)mn(t,f%2?e.produceApple:e.produceGreen,.105,l-.18+f%3*.18,a+.19+Math.floor(f/3)*.11,c+(h()-.5)*.14,{detail:1})}for(let l=0;l<4;l++){const u=s-1.05+l*.7;he(t,e.jarGlass,.1,.11,.22,u,1.36,r-.38,{seg:9}),he(t,e.woodDark,.11,.11,.04,u,1.49,r-.38,{seg:9}),he(t,e.producePumpkin,.085,.085,.12,u,1.33,r-.38,{seg:8})}q(t,e.wood,.8,.55,.7,7.55,.3,1.85,{ry:.2,uv:[.8,.5]}),q(t,e.wood,.7,.5,.62,7.52,.84,1.83,{ry:-.1,uv:[.7,.5]}),zn(t,e.producePumpkin,.27,7.5,1.28,1.83,{ws:9,hs:7,sy:.8}),he(t,e.stemGreen,.035,.045,.14,7.52,1.52,1.83,{rz:.2,seg:5});for(const l of[-1,1])q(t,e.lantern,.17,.23,.17,s+l*1.64,2.3,o+.12),q(t,e.metalDark,.23,.05,.23,s+l*1.64,2.44,o+.12),q(t,e.metalDark,.2,.05,.2,s+l*1.64,2.17,o+.12);return{lightPos:new N(s,2.28,o+.35)}}function Kv(i){const{batch:t,mats:e}=i,{x:n,z:s}=ae.WELL;he(t,e.stone,1,1.08,.9,n,.45,s,{seg:12,uv:[4,.8]}),he(t,e.woodDark,1.08,1.12,.12,n,.92,s,{seg:12,uv:[4,.2]}),he(t,e.wellWater,.76,.76,.05,n,.94,s,{seg:14});for(let a=0;a<8;a++){const c=a/8*Hn+.2;q(t,e.stone,.34,.16,.3,n+Math.cos(c)*.87,1.03,s+Math.sin(c)*.87,{ry:-c+Math.PI/4,uv:[.5,.25]})}for(const a of[-1,1])q(t,e.woodDark,.14,2.15,.14,n+a*.98,1.08,s,{uv:[.2,2]});q(t,e.wood,2.1,.13,.13,n,2.14,s,{uv:[2,.2]}),he(t,e.woodDark,.09,.09,1.72,n,1.62,s,{rz:Math.PI/2,seg:8}),he(t,e.rope,.48,.48,.1,n,1.62,s,{rz:Math.PI/2,seg:10,open:!1}),he(t,e.rope,.02,.02,.62,n+.14,1.28,s,{seg:5}),he(t,e.wood,.19,.15,.29,n+.14,.83,s,{seg:9}),he(t,e.metalDark,.2,.2,.045,n+.14,.93,s,{seg:9});for(const a of[-1,1])q(t,e.roof,1.26,.12,1.72,n+a*.43,2.46,s,{rz:-a*.72,uv:[1.3,1.5]});q(t,e.roofRidge,.16,.13,1.75,n,2.87,s,{uv:[.2,1.5]});const r=new pn(.19,.022,5,12,Math.PI);Bn(t,e.metalDark,r,n+.14,.98,s,{uv:[1,.2]});const o=Di(8282);for(let a=0;a<8;a++){const c=o()*Hn,l=1.2+o()*.28;he(t,e.stemGreen,.016,.02,.22,n+Math.cos(c)*l,.11,s+Math.sin(c)*l,{seg:4}),mn(t,a%2?e.blossomWhite:e.blossomYellow,.065,n+Math.cos(c)*l,.25,s+Math.sin(c)*l,{detail:0})}}function Jv(i){const{batch:t,mats:e}=i,{minX:n,maxX:s,minZ:r,maxZ:o}=ae.GARDEN,a=Di(2626);q(t,e.gardenSoil,2.26,.14,1.95,(n+s)/2,.09,(r+o)/2,{uv:[1,1]}),q(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,r+.24,{uv:[2.2,.15]}),q(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,o-.24,{uv:[2.2,.15]}),q(t,e.woodDark,.09,.13,1.85,n+.25,.1,(r+o)/2,{uv:[.15,1.8]}),q(t,e.woodDark,.09,.13,1.85,s-.25,.1,(r+o)/2,{uv:[.15,1.8]});const c=(d,m,v)=>{q(t,e.fence,v?.065:.04,.62,v?.04:.065,d,.42,m,{uv:[.08,.6]}),q(t,e.fence,v?.075:.04,.075,v?.04:.075,d,.76,m,{rz:Math.PI/4})},l=d=>{for(let m=n+.16;m<=s-.14;m+=.235)c(m,d,!0);q(t,e.fence,s-n,.065,.045,(n+s)/2,.26,d),q(t,e.fence,s-n,.065,.045,(n+s)/2,.58,d)},u=d=>{for(let m=r+.16;m<=o-.14;m+=.235)c(d,m,!1);q(t,e.fence,.045,.065,o-r,d,.26,(r+o)/2),q(t,e.fence,.045,.065,o-r,d,.58,(r+o)/2)};l(r),l(o),u(n),u(s);for(const d of[n,s])for(const m of[r,o])q(t,e.fence,.12,.88,.12,d,.44,m,{uv:[.15,.9]}),zn(t,e.fence,.09,d,.92,m,{ws:8,hs:6});q(t,e.stone,.55,.06,.42,3.62,.06,o+.35,{uv:[.8,.6]});const h=(d,m,v,g,p)=>{he(t,e.stemGreen,.038,.055,v,d,v/2+.1,m,{rz:g,seg:6});const M=d+Math.sin(g)*v*-.96,w=.1+v*.97;for(const[C,U,S]of[[-1,.42,1],[1,.62,-1],[-1,.78,1]])zn(t,e.foliageC,.2*S,M+C*.28,.1+v*U-.1,m+.06,{ws:8,hs:5,rz:C*.45,sy:.22,sz:.8});const _=M,E=w,A=m+.03;zn(t,e.sunflowerCenter,.23,_,E,A,{ws:12,hs:8,sz:.28});for(let C=0;C<14;C++){const U=C/14*Hn,S=_+Math.cos(U)*.38,b=E+Math.sin(U)*.38;zn(t,e.sunflowerPetal,.16,S,b,A-.02,{ws:8,hs:5,rz:U,sx:.52,sy:1,sz:.16})}for(let C=0;C<9;C++){const U=C/9*Hn+.2;zn(t,e.sunflowerPetalDark,.13,_+Math.cos(U)*.27,E+Math.sin(U)*.27,A+.03,{ws:7,hs:4,rz:U,sx:.5,sy:.86,sz:.14})}};h(3.35,-6.12,1.72,-.07),h(3.56,-5.62,1.4,.08),h(1.72,-6.02,1.32,-.06);const f=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac,e.blossomRed];for(let d=0;d<34;d++){const m=n+.55+a()*(s-n-1.1),v=r+.5+a()*(o-r-1);if(Math.hypot(m-3.4,v+5.9)<.35)continue;const g=.24+a()*.3;he(t,e.stemGreen,.018,.024,g,m,.14+g/2,v,{seg:4,rz:(a()-.5)*.25}),mn(t,e.foliageB,.13+a()*.07,m+(a()-.5)*.1,.22,v,{detail:1,sy:.75}),mn(t,f[Math.floor(a()*f.length)],.075+a()*.045,m+(a()-.5)*.08,.14+g,v+(a()-.5)*.08,{detail:0})}}function jv(i){const{batch:t,mats:e}=i,n=Di(3131);for(let o=0;o<6;o++){const a=-11.85+o*2.02;q(t,e.fenceRustic,.16,1.08,.16,a,.52,-.64,{rz:(o%2?1:-1)*.025,uv:[.2,1]}),ln(t,e.fenceRustic,.11,.16,a,1.12,-.64,{rz:(o%2?-1:1)*.04,seg:4})}q(t,e.fenceRustic,10.25,.11,.09,-6.85,.44,-.59,{rz:.012,uv:[6,.12]}),q(t,e.fenceRustic,10.25,.11,.09,-6.85,.86,-.6,{rz:-.014,uv:[6,.12]});for(let o=0;o<6;o++){const a=-.64+o*1.92;q(t,e.fenceRustic,.16,1.1,.16,-11.86,.53,a,{rz:(o%2?-1:1)*.028,uv:[.2,1]}),ln(t,e.fenceRustic,.11,.16,-11.86,1.14,a,{seg:4})}for(const[o,a]of[[.44,.01],[.88,-.012]])q(t,e.fenceRustic,10.2,.11,.09,-11.8,o,4.25,{ry:Math.PI/2,rz:a,uv:[6,.12]});const s=-11.65,r=.35;q(t,e.woodDark,.12,2.55,.12,s,1.27,r,{uv:[.2,2.4]}),q(t,e.woodDark,1.95,.1,.09,s,1.84,r+.08,{rz:.04}),q(t,e.scarecrowShirt,.72,.74,.34,s,1.62,r+.04,{rz:.02,uv:[.7,.7]});for(const o of[-1,1])q(t,e.scarecrowShirt,.56,.24,.24,s+o*.56,1.8,r+.08,{rz:o*.08,uv:[.5,.25]}),ln(t,e.straw,.11,.34,s+o*.98,1.82,r+.08,{rz:-o*Math.PI/2,seg:6});q(t,e.scarecrowDenim,.44,.36,.36,s,1.36,r+.04,{uv:[.5,.4]}),q(t,e.straw,.2,.2,.03,s+.16,1.66,r+.22,{rz:.2}),q(t,e.straw,.16,.16,.03,s-.18,1.52,r+.22,{rz:-.2}),zn(t,e.burlap,.32,s,2.25,r+.08,{ws:12,hs:9,sy:1.05}),zn(t,e.ink,.045,s-.11,2.31,r+.36,{ws:6,hs:5}),zn(t,e.ink,.045,s+.11,2.31,r+.36,{ws:6,hs:5}),q(t,e.strawDark,.22,.045,.04,s,2.13,r+.37,{rz:.08}),q(t,e.ink,.06,.03,.03,s-.07,2.15,r+.38,{rz:.5}),q(t,e.ink,.06,.03,.03,s+.07,2.15,r+.38,{rz:-.5}),he(t,e.straw,.52,.56,.055,s,2.5,r+.08,{seg:14,rx:.06,rz:-.05}),ln(t,e.straw,.3,.42,s,2.73,r+.08,{seg:12,rx:.06,rz:-.06}),he(t,e.scarecrowDenim,.31,.31,.07,s,2.58,r+.08,{seg:12,rx:.06,rz:-.05});for(let o=0;o<5;o++)ln(t,e.straw,.06,.26,s-.24+o*.12,1.25,r+.1,{rx:Math.PI+(n()-.5)*.5,seg:5})}function Nc(i,t,e,n,s,r,o={}){const{batch:a,mats:c,heightAt:l}=i,u=(l?l(t,e):0)+(o.yOffset??0),h=Di(r*131+7),f=s==="pine"?2.5:s==="birch"?3.1:2.9;if(s==="pine"){he(a,c.bark,.17*n,.32*n,f*n,t,u+f*n*.5,e,{seg:7,uv:[1,2]});const d=4;for(let m=0;m<d;m++){const v=(1.75-m*.34)*n,g=(2.3-m*.18)*n,p=u+(2.25+m*1.02)*n;ln(a,m%2?c.foliagePine:c.foliagePine2,v,g,t,p,e,{seg:8,ry:h()*Hn})}}else{const d=s==="birch"?c.barkBirch:c.bark;he(a,d,.2*n,.42*n,f*n,t,u+f*n*.5,e,{seg:8,uv:s==="birch"?[1,2.2]:[1.5,2]}),ln(a,d,.55*n,.5*n,t,u+.2*n,e,{seg:8,ry:h()*3}),s==="oak"&&(he(a,c.bark,.1*n,.2*n,1.7*n,t+.52*n,u+3.2*n,e+.1*n,{rz:-.8,seg:6}),he(a,c.bark,.08*n,.17*n,1.5*n,t-.45*n,u+3.5*n,e-.18*n,{rz:.72,seg:6}));const m=s==="birch"?[c.foliageLight,c.foliageWarm,c.foliageC]:[c.foliageA,c.foliageB,c.foliageC,c.foliageB,c.foliageWarm],v=s==="birch"?6:8,g=s==="birch"?3.5:3.7,p=s==="birch"?.95:1.45;for(let M=0;M<v;M++){const w=M/v*Hn+h()*.9,_=(M===0?0:(.45+h()*.65)*p)*n,E=(M===0?1.9:1.1+h()*.62)*n*(s==="birch"?.88:1),A=u+(M===0?g+1.75:g+h()*1.85)*n;mn(a,m[Math.floor(h()*m.length)],E,t+Math.cos(w)*_,A,e+Math.sin(w)*_,{detail:1,ry:h()*Hn,sx:1.06+h()*.14,sy:.8+h()*.2,sz:1+h()*.14})}}}function Qv(i){const t=[[-15.9,3.4,1.28,"oak",11],[-14.7,-4.6,1.08,"birch",17],[-2.6,-15.6,1.32,"oak",23],[11.3,8.6,1.16,"oak",31],[18.4,6.6,1.24,"birch",37],[.7,-18.2,1.1,"oak",41],[-18.2,11.4,1.24,"oak",53],[9.9,13.8,1.05,"oak",59],[-13.2,14.5,1.12,"birch",61],[17,14.6,1.18,"oak",67],[22.4,-9.6,1.3,"oak",71],[-6,17.8,1.2,"oak",73],[-4.8,-21.5,1.38,"pine",79],[7.6,-22.8,1.4,"pine",83],[22,-18.3,1.25,"pine",89],[-21.5,-12.5,1.42,"oak",97]];for(const[n,s,r,o,a]of t)Nc(i,n,s,r,o,a);i.heroTrees=t;const e=Di(424242);for(let n=0;n<54;n++){const s=n/54*Hn+e()*.08,r=35.5+e()*12,o=Math.cos(s)*r,a=Math.sin(s)*r,c=e()<.42?"pine":e()<.85?"oak":"birch";Nc(i,o,a,(c==="pine"?1.35:1.25)+e()*.55,c,500+n)}for(let n=0;n<36;n++){const s=n/36*Hn+e()*.15+.05,r=52+e()*14;Nc(i,Math.cos(s)*r,Math.sin(s)*r,1.5+e()*.6,e()<.55?"pine":"oak",900+n)}}function t2(i){const{batch:t,mats:e}=i,n=Di(717171),s=[e.foliageA,e.foliageB,e.foliageC,e.foliageDark],r=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac],o=[[-13,.7,.8],[-13.2,8.6,.75],[-7.6,-7.5,.8],[-14.9,-8.2,1],[10.6,-7.2,.8],[9.9,3.9,.6],[3.3,-4,.55],[-1.5,-.8,.55],[17.8,2,.85],[9.5,-4.9,.6],[-12.7,12.3,.8],[5,13,.7],[-1.9,12.4,.65],[14.4,11.5,.85],[-18.6,-1.2,.9],[20.8,2.8,.9],[1.4,-13.6,.7],[-7,-16.2,.9],[9.8,-13.2,.7],[-2.9,-8.4,.6]];for(const[c,l,u]of o){const h=i.heightAt(c,l),f=3+Math.floor(n()*3);for(let d=0;d<f;d++){const m=(.42+n()*.32)*u*1.25;mn(t,s[Math.floor(n()*s.length)],m,c+(n()-.5)*u*1.3,h+m*.6,l+(n()-.5)*u*1.1,{detail:1,sy:.85+n()*.15,ry:n()*3})}if(n()<.65)for(let d=0;d<5;d++)mn(t,r[Math.floor(n()*r.length)],.075+n()*.03,c+(n()-.5)*u*1.5,h+.45*u+n()*.35,l+u*.35+n()*.3*u,{detail:0})}const a=[e.rock,e.rockLight,e.rockDark];for(let c=0;c<46;c++){let l=0,u=0,h=!1;for(let m=0;m<20&&!h;m++){const v=n()*Hn,g=6+Math.sqrt(n())*32;l=Math.cos(v)*g,u=Math.sin(v)*g,h=i.isFreeGround(l,u,1)}if(!h)continue;const f=i.heightAt(l,u),d=.22+n()*.5;mn(t,a[Math.floor(n()*a.length)],d,l,f+d*.42,u,{detail:0,sy:.6+n()*.3,sx:.85+n()*.5,ry:n()*Hn,rz:(n()-.5)*.4})}}function e2(i){const{batch:t,mats:e,heightAt:n}=i,s=Di(999111);[[-115,-110,34,38,30],[-62,-150,42,48,36],[-12,-128,26,30,26],[48,-155,48,54,40],[96,-118,36,42,32],[135,-50,32,36,30],[-150,-40,30,34,28],[-88,-190,50,62,42],[12,-200,44,50,38],[112,-190,52,58,44],[160,20,34,38,32],[-170,40,38,40,34],[-90,140,34,38,32],[135,100,30,34,30]].forEach(([o,a,c,l,u],h)=>{const f=n(o,a)-4;ln(t,h%2?e.mountainFar:e.mountain,c,l,o,f+l/2,a,{seg:6+h%3,ry:s()*Hn,sz:u/c}),(h===1||h===3||h===7)&&ln(t,e.snow,c*.3,l*.26,o,f+l*.9,a,{seg:6,ry:s()*Hn,sz:u/c})})}function n2(i){const{batch:t,mats:e}=i;q(t,e.woodDark,.12,1.15,.12,2.08,.57,5.62,{rz:-.04}),q(t,e.mailbox,.34,.28,.58,2.08,1.22,5.62,{uv:[.4,.3]}),he(t,e.mailbox,.17,.17,.58,2.08,1.36,5.62,{rx:Math.PI/2,seg:10,open:!1}),q(t,e.terracotta,.06,.25,.06,2.28,1.46,5.5),q(t,e.terracotta,.16,.1,.05,2.36,1.55,5.5);for(const[r,o,a]of[[4.18,-5.15,1],[6.95,-5.2,.85]]){ln(t,e.terracotta,.28*a,.46*a,r,.23*a+.06,o,{seg:9}),he(t,e.terracotta,.31*a,.31*a,.08,r,.46*a+.06,o,{seg:9});for(let c=0;c<4;c++){const l=c/4*Hn+.4;mn(t,c%2?e.foliageB:e.foliageC,.17*a,r+Math.cos(l)*.14*a,.66*a+.06,o+Math.sin(l)*.14*a,{detail:1,sy:.9}),mn(t,c%2?e.blossomPink:e.blossomYellow,.08*a,r+Math.cos(l)*.2*a,.82*a+.06,o+Math.sin(l)*.2*a,{detail:0})}}const n=-1.25,s=9.15;q(t,e.wood,.85,.3,.56,n,.55,s,{rx:.16,uv:[.8,.5]}),q(t,e.metalDark,.95,.07,.66,n,.42,s,{rx:.14}),he(t,e.metalDark,.27,.27,.1,n+.15,.27,s+.5,{rz:Math.PI/2,seg:12}),q(t,e.woodDark,.08,.08,1.15,n-.55,.66,s-.42,{rx:-.42}),q(t,e.woodDark,.08,.08,.05,n-.55,.88,s-.95,{rx:0});for(let r=0;r<4;r++)ln(t,e.produceCarrot,.075,.34,n-.22+r*.15,.72,s+(r%2?.08:-.07),{rx:.5,rz:1.1+r*.15,seg:6});q(t,e.wood,1.6,.1,.45,9.8,.48,-1.35,{ry:.35,uv:[1.5,.4]}),q(t,e.wood,1.6,.42,.09,10.05,.8,-1.62,{ry:.35,rx:-.16,uv:[1.5,.4]});for(const r of[-1,1])q(t,e.woodDark,.11,.46,.42,9.8+r*.62,.25,-1.35-r*.22,{ry:.35,uv:[.2,.5]}),q(t,e.woodDark,.1,1,.1,10.05+r*.62,.5,-1.62-r*.22,{ry:.35,rx:-.16,uv:[.2,.9]});he(t,e.woodDark,.075,.1,2.65,2.82,1.32,4.15,{seg:8,uv:[.2,2.4]}),q(t,e.woodDark,.62,.08,.08,2.56,2.56,4.15),he(t,e.metalDark,.014,.014,.22,2.32,2.42,4.15,{seg:5}),q(t,e.lantern,.19,.26,.19,2.32,2.22,4.15),q(t,e.metalDark,.27,.055,.27,2.32,2.38,4.15),q(t,e.metalDark,.23,.05,.23,2.32,2.06,4.15),q(t,e.wood,.9,.16,.5,-1.38,.08,4.35,{uv:[.9,.5]}),q(t,e.woodCream,.7,.2,.7,.75,.68,-5.55,{uv:[.8,.25]}),q(t,e.wood,.58,.42,.58,.75,.95,-5.55,{uv:[.7,.5]}),q(t,e.woodCream,.66,.14,.66,.75,1.21,-5.55,{uv:[.8,.2]}),ln(t,e.beehiveRoof,.52,.32,.75,1.43,-5.55,{seg:4,ry:Math.PI/4});for(const r of[-1,1])q(t,e.woodDark,.08,.55,.08,.75+r*.28,.3,-5.55);q(t,e.ink,.16,.05,.03,.75,.86,-5.25)}const zc={wheat:1.5,carrot:1.12,pumpkin:1.08};function Ei(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Hh=new N,Vh=new Jn,Wh=new Rn,Xh=new N;function In(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,c=1,l=1){return Wh.set(s,r,o,"YXZ"),Vh.setFromEuler(Wh),Hh.set(t,e,n),Xh.set(a,c,l),i.applyMatrix4(new be().compose(Hh,Vh,Xh)),i}function Un(i,t){const e=i.index?i.toNonIndexed():i,n=new zt(t),s=e.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=n.r,r[o*3+1]=n.g,r[o*3+2]=n.b;return e.setAttribute("color",new He(r,3)),e}function Ti(i){const t=i.filter(Boolean),e=Nr(t,!1);return e?(t.forEach(n=>n.dispose()),e):(console.warn("ReFarm: crop geometry merge failed"),t[0])}function hn(i,t,e,n,s,r,o=0,a=0,c=.06,l=0){const u=new Sn(t,i,1,3),h=u.attributes.position;for(let f=0;f<h.count;f++){const m=(h.getY(f)+i/2)/i;h.setX(f,h.getX(f)*(1-.86*m)+c*m*m)}return u.translate(0,i/2,0),In(u,n,s,r,l,o,a),Un(u,e)}function i2(){const i=[];{const t=Ei(101),e=[],n=["#7ba94c","#90bd5b","#6d9d44","#a2c96b"];for(let s=0;s<4;s++)for(let r=0;r<4;r++){const o=-.82+r*.55+(t()-.5)*.18,a=-.78+s*.52+(t()-.5)*.18,c=.15+t()*.11,l=n[Math.floor(t()*n.length)];e.push(hn(c,.07,l,o,0,a,t()*6.28,.45+t()*.35,.03+t()*.04)),e.push(hn(c*.85,.06,l,o,0,a,t()*6.28,-(.4+t()*.4),-(.02+t()*.04))),t()<.55&&e.push(hn(c*.65,.055,"#a8cd70",o+.05,0,a-.03,t()*6.28,.15,.03))}i.push(Ti(e))}{const t=Ei(202),e=[],n=["#7fa54a","#8fb658","#6f9942","#9bc15f"],s=["#8ab556","#77a449","#9dc565"];for(let r=0;r<4;r++)for(let o=0;o<5;o++){const a=-.84+o*.42+(t()-.5)*.14,c=-.78+r*.52+(t()-.5)*.14,l=.52+t()*.2,u=(t()-.5)*.22;e.push(hn(l,.06,n[Math.floor(t()*n.length)],a,0,c,t()*6.28,u,(t()-.5)*.08)),e.push(hn(.34+t()*.1,.07,s[Math.floor(t()*s.length)],a,l*.18,c,t()*6.28,.55+t()*.35,.08)),e.push(hn(.3+t()*.1,.065,s[Math.floor(t()*s.length)],a,l*.34,c,t()*6.28,-(.55+t()*.35),-.08))}i.push(Ti(e))}{const t=Ei(303),e=[],n=["#c9a04b","#d4b05a","#bd9442"],s=["#edbf58","#f4cd6d","#e7b34b","#f0c45f"],r=["#d8b762","#c9a34e","#e3c06b"];for(let o=0;o<4;o++)for(let a=0;a<5;a++){const c=-.85+a*.425+(t()-.5)*.15,l=-.8+o*.53+(t()-.5)*.15,u=.74+t()*.16,h=(t()-.5)*.28,f=t()*6.28;e.push(hn(u,.06,n[Math.floor(t()*n.length)],c,0,l,f,h,(t()-.5)*.08)),e.push(hn(.32+t()*.1,.07,r[Math.floor(t()*r.length)],c,u*.26,l,t()*6.28,.5+t()*.4,.09)),e.push(hn(.28+t()*.08,.065,r[Math.floor(t()*r.length)],c,u*.46,l,t()*6.28,-(.5+t()*.4),-.08));const d=c+Math.sin(h)*u*.86,m=u*.97,v=new te(1,6,5);v.scale(.082,.215,.082),In(v,d,m,l,0,f,h*1.35),e.push(Un(v,s[Math.floor(t()*s.length)]));for(let g=0;g<2;g++){const p=new te(1,5,4);p.scale(.055,.11,.055),In(p,d+Math.cos(f+g*1.5)*.055,m-.11-g*.08,l+Math.sin(f+g*1.5)*.055,0,f,h*1.35+(g?.25:-.25)),e.push(Un(p,s[Math.floor(t()*s.length)]))}}i.push(Ti(e))}return i}function s2(){const i=[],n=(s,r,o)=>[-.68+o*.68+(s()-.5)*.2,-.68+r*.46+(s()-.5)*.16];{const s=Ei(404),r=[],o=["#73a047","#88b558","#63903e","#9bc466"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=3;for(let f=0;f<h;f++){const d=.16+s()*.12;r.push(hn(d,.06,o[Math.floor(s()*o.length)],l+(s()-.5)*.08,0,u+(s()-.5)*.08,f/h*6.28+s(),.35+s()*.4,.04+s()*.03))}}i.push(Ti(r))}{const s=Ei(505),r=[],o=["#5f9845","#75aa52","#8dbb61","#538a3b"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new te(1,7,5);h.scale(.115,.085,.115),In(h,l,.09,u,0,s()*6.28,0),r.push(Un(h,s()<.5?"#eb8a3b":"#f09440"));for(let f=0;f<4;f++){const d=.28+s()*.14;r.push(hn(d,.095,o[Math.floor(s()*o.length)],l,.04,u,f/4*6.28+s()*.5,.4+s()*.4,.07))}}i.push(Ti(r))}{const s=Ei(606),r=[],o=["#4f8a3c","#639c47","#79ae54","#8bc063","#477e36"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new te(1,8,6);h.scale(.155,.12,.155),In(h,l,.12,u,(s()-.5)*.25,s()*6.28,(s()-.5)*.25),r.push(Un(h,s()<.45?"#ee8a38":s()<.8?"#f39845":"#e67e31"));const f=new ye(.17,.2,.035,8);In(f,l,.04,u),r.push(Un(f,"#5a3f2b"));for(let d=0;d<6;d++){const m=.38+s()*.2;r.push(hn(m,.105,o[Math.floor(s()*o.length)],l+(s()-.5)*.06,.07,u+(s()-.5)*.06,d/6*6.28+s()*.5,.38+s()*.42,.07+s()*.04))}}i.push(Ti(r))}return i}function r2(){const i=[],t=[[-.55,.45],[.5,.38],[.05,-.5],[-.58,-.45],[.62,-.35]],e=(n,s,r,o,a,c=.07)=>{const l=new te(1,7,4);l.scale(o,.032,o*.82),In(l,s,c,r,0,0,0),n.push(Un(l,a))};{const n=Ei(707),s=[],r=["#5b8d45","#6b9b4f","#7eaa5c"];for(const[o,a]of t){e(s,o+.1,a,.25+n()*.08,r[Math.floor(n()*r.length)]),e(s,o-.16,a+.08,.2+n()*.06,r[Math.floor(n()*r.length)],.085);for(let c=0;c<2;c++)s.push(hn(.12+n()*.08,.075,"#96bf63",o+(n()-.5)*.2,.05,a+(n()-.5)*.2,n()*6.28,(n()-.5)*.7,.04))}i.push(Ti(s))}{const n=Ei(808),s=[],r=["#568942","#67984d","#7aa75a","#4d7e3b"];for(let o=0;o<4;o++){const a=new pn(.42+n()*.28,.028,5,10,Math.PI*(.65+n()*.35));In(a,-.55+o*.38,.085,o%2?.2:-.18,Math.PI/2,n()*3+o,0),s.push(Un(a,"#5d8f45"))}for(const[o,a]of t)if(e(s,o,a,.34+n()*.08,r[Math.floor(n()*r.length)],.09),e(s,o+.25*(n()-.3),a-.22,.27+n()*.07,r[Math.floor(n()*r.length)],.11),n()<.72){const c=new te(1,6,4);c.scale(.095,.07,.095),In(c,o-.15+n()*.3,.2,a+(n()-.5)*.25),s.push(Un(c,n()<.5?"#f4cc4f":"#f7d66d")),s.push(hn(.16,.05,"#7ba257",o-.15,.04,a+.1,n()*3,.1,.02))}i.push(Ti(s))}{const n=Ei(909),s=[],r=["#4f833d","#629349","#76a356","#467638"],o=[[-.72,.05],[.72,.02],[0,.78],[-.38,-.7],[.42,-.72],[-.68,.72],[.7,.68]];for(const[l,u]of o)e(s,l+(n()-.5)*.1,u+(n()-.5)*.1,.3+n()*.1,r[Math.floor(n()*r.length)],.1+n()*.09);const a=[[-.42,.22,.36,"#eb8838"],[.4,.26,.33,"#f09242"],[-.02,-.42,.4,"#e98034"],[.58,-.4,.24,"#f39a47"]];for(const[l,u,h,f]of a){for(let p=0;p<6;p++){const M=p/6*Math.PI*2,w=new te(1,7,6);w.scale(h*.5,h*.76,h*.34);const _=l+Math.cos(M)*h*.42,E=u+Math.sin(M)*h*.42;In(w,_,h*.62,E,0,-M-Math.PI/2,0),s.push(Un(w,f))}const m=new te(1,8,6);m.scale(h*.62,h*.8,h*.62),In(m,l,h*.63,u),s.push(Un(m,f));const v=new ye(h*.11,h*.16,h*.42,6);In(v,l,h*1.38,u,.22,0,.16),s.push(Un(v,"#5e7b3f"));const g=new pn(h*.24,.022,4,8,Math.PI*1.3);In(g,l+h*.5,h*.95,u+h*.2,.5,n()*3,.4),s.push(Un(g,"#6f984e"))}const c=new te(1,6,4);c.scale(.1,.075,.1),In(c,.08,.27,.58),s.push(Un(c,"#f6ce52")),i.push(Ti(s))}return i}function Fc(i=1){const t=Ei(i*977+13),e=[],n=["#6e9c4a","#81ac57","#5e8c41","#93bb66","#78a550"];for(let r=0;r<14;r++){const o=t()*Math.PI*2,a=Math.sqrt(t())*.86,c=Math.cos(o)*a,l=Math.sin(o)*a,u=.18+t()*.22,h=n[Math.floor(t()*n.length)];e.push(hn(u,.075,h,c,0,l,t()*6.28,.3+t()*.5,.04,0)),e.push(hn(u*.8,.07,h,c,0,l,t()*6.28,-(.3+t()*.5),-.04,0))}const s=["#f7efdc","#f6d45c","#f2b1c2"];for(let r=0;r<4;r++){const o=t()*6.28,a=.25+t()*.55,c=Math.cos(o)*a,l=Math.sin(o)*a;e.push(hn(.26,.03,"#6c9847",c,0,l,0,(t()-.5)*.3,.02,0));const u=new te(1,5,4);u.scale(.065,.05,.065),In(u,c,.27,l),e.push(Un(u,s[Math.floor(t()*s.length)]))}return Ti(e)}function o2(){const i=i2(),t=s2(),e=r2();return{wheat:i,carrot:t,pumpkin:e}}const qh=Math.PI*2;function a2(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function c2(i,t,e){const n=e.x,s=e.z,r=e.floorY,o=new me;o.name="rosewood-interior",o.visible=!1;const a=new Il,c=(Z,lt={})=>new Nn({color:Z,roughness:.86,metalness:0,...lt}),l=new Nn({map:t.wood,color:14200444,roughness:.8}),u=new Nn({map:t.wood,color:10976082,roughness:.86}),h=c(11950659),f=c(15785920),d=c(8231794),m=c(6259081),v=c(16049866),g=c(9283960),p=c(13732982),M=c(14988380),w=c(16511711),_=c(13404770),E=c(16049352),A=c(5210247,{roughness:.55,metalness:.15}),C=c(15919058,{roughness:.55}),U=c(13207637,{roughness:.35,metalness:.55}),S=c(15984851,{roughness:.45}),b=c(9152648,{roughness:.5}),P=c(6589076,{roughness:.5}),X=c(15918280,{roughness:.9}),tt=c(3945001,{roughness:.85}),ct=c(7769966,{roughness:.96}),et=c(12942697,{roughness:.96}),at=c(15852488,{roughness:.96}),ot=[c(11096893),c(4812403),c(14528860),c(6520922),c(8805195),c(9075368)].map(Z=>Z),rt=c(13195330,{roughness:.6}),Pt=c(8562008,{roughness:.7}),I=(Z,lt,K,H,$,ft,vt,yt={})=>q(a,Z,lt,K,H,n+$,ft,s+vt,yt),st=(Z,lt,K,H,$,ft,vt,yt={})=>he(a,Z,lt,K,H,n+$,ft,s+vt,yt),bt=(Z,lt,K,H,$,ft={})=>zn(a,Z,lt,n+K,H,s+$,ft),$t=(Z,lt,K,H,$,ft={})=>mn(a,Z,lt,n+K,H,s+$,ft),Zt=(Z,lt,K,H,$,ft,vt={})=>ln(a,Z,lt,K,n+H,$,s+ft,vt),Xt=(Z,lt,K,H,$,ft={})=>Bn(a,Z,lt,n+K,H,s+$,ft),nt=r+2.95,ht=9.46,Ct=7.44;I(l,ht,.18,Ct,0,r-.09,0,{uv:[9,7]});for(let Z=-4;Z<=4;Z++)I(u,.028,.012,Ct-.2,Z*.92,r+.004,0);I(i.plaster,.24,3.12,Ct+.2,-4.7,r+1.5,0,{uv:[1,3.4]}),I(i.plaster,.24,3.12,Ct+.2,4.7,r+1.5,0,{uv:[1,3.4]}),I(i.plaster,ht+.24,3.12,.24,0,r+1.5,-3.66,{uv:[7,3.4]}),I(i.plaster,ht+.24,3.12,.24,0,r+1.5,3.66,{uv:[7,3.4]}),I(i.woodDark,ht+.2,.18,Ct+.2,0,nt+.09,0,{uv:[8,7]}),I(i.woodCream,ht-.3,.035,Ct-.3,0,nt-.012,0,{uv:[8,7]}),I(i.woodCream,ht-.2,.12,.12,0,nt-.06,-3.48,{uv:[8,.2]}),I(i.woodCream,ht-.2,.12,.12,0,nt-.06,3.48,{uv:[8,.2]}),I(i.woodCream,.12,.12,Ct-.3,-4.54,nt-.06,0,{uv:[.2,7]}),I(i.woodCream,.12,.12,Ct-.3,4.54,nt-.06,0,{uv:[.2,7]});for(const Z of[-3.3,-1.2,.9,3])I(i.woodDark,ht-.1,.16,.2,0,nt-.09,Z,{uv:[8,.25]});I(i.woodDark,.2,.14,Ct-.2,.1,nt-.07,0,{uv:[.25,7]}),I(i.woodCream,8.9,.78,.06,0,r+.41,-3.51,{uv:[8,.8]}),I(i.woodCream,.06,.78,7,-4.56,r+.41,0,{uv:[.8,7]}),I(i.woodCream,.06,.78,7,4.56,r+.41,0,{uv:[.8,7]}),I(i.woodCream,8.9,.78,.06,0,r+.41,3.51,{uv:[8,.8]}),I(i.woodDark,8.94,.08,.11,0,r+.83,-3.49,{uv:[8,.2]}),I(i.woodDark,.11,.08,7.04,-4.54,r+.83,0,{uv:[.2,7]}),I(i.woodDark,.11,.08,7.04,4.54,r+.83,0,{uv:[.2,7]}),I(i.woodDark,8.94,.08,.11,0,r+.83,3.49,{uv:[8,.2]}),I(i.woodDark,8.9,.16,.09,0,r+.08,-3.49,{uv:[8,.2]}),I(i.woodDark,.09,.16,7,-4.53,r+.08,0,{uv:[.2,7]}),I(i.woodDark,.09,.16,7,4.53,r+.08,0,{uv:[.2,7]}),I(i.woodDark,3.5,.16,.09,-2.65,r+.08,3.49,{uv:[4,.2]}),I(i.woodDark,3.5,.16,.09,2.65,r+.08,3.49,{uv:[4,.2]});const Ot=new fn({color:13625588});function Wt(Z,lt,K,H,$){I(i.woodCream,K+.26,.12,.16,Z,$+H/2+.06,lt+.06),I(i.woodCream,K+.26,.12,.16,Z,$-H/2-.06,lt+.06),I(i.woodCream,.12,H,.16,Z-K/2-.06,$,lt+.06),I(i.woodCream,.12,H,.16,Z+K/2+.06,$,lt+.06),I(i.woodCream,.055,H,.09,Z,$,lt+.1),I(i.woodCream,K,.055,.09,Z,$,lt+.1),I(i.woodCream,K+.34,.08,.26,Z,$-H/2-.17,lt+.15);const ft=new gt(new Sn(K,H),Ot);ft.position.set(n+Z,$,s+lt+.02),o.add(ft),st(i.metalDark,.025,.025,K+.85,Z,$+H/2+.28,lt+.24,{rz:Math.PI/2,seg:6});for(const vt of[-1,1]){const yt=Z+vt*(K/2+.26);I(_,.3,H+.56,.07,yt,$+.02,lt+.2,{uv:[.3,2]}),I(_,.36,.13,.1,yt,$-H/2+.16,lt+.22,{uv:[.4,.2]});for(let Yt=0;Yt<3;Yt++)I(i.woodDark,.018,H+.42,.075,yt-.1+Yt*.1,$+.04,lt+.205)}}Wt(.35,-3.53,1.55,1.05,r+1.98);for(const[Z,lt,K]of[[-.08,.86,b],[.55,.72,P]]){st(K,.1*lt,.075*lt,.16*lt,Z,r+1.31,-3.36,{seg:8});for(let H=0;H<4;H++)$t(i.foliageC,.085*lt,Z+Math.cos(H*1.57)*.055,r+1.44+H%2*.03,-3.36+Math.sin(H*1.57)*.055,{detail:0})}{const Z=r+2.02,lt=-.65,K=4.53,H=.95,$=.9;I(i.woodCream,.14,.11,H+.24,K-.05,Z+$/2+.055,lt),I(i.woodCream,.14,.11,H+.24,K-.05,Z-$/2-.055,lt),I(i.woodCream,.14,$,.11,K-.05,Z,lt-H/2-.055),I(i.woodCream,.14,$,.11,K-.05,Z,lt+H/2+.055),I(i.woodCream,.09,$,.05,K-.09,Z,lt),I(i.woodCream,.09,.05,H,K-.09,Z,lt),I(i.woodCream,.24,.08,H+.3,K-.12,Z-$/2-.16,lt);const ft=new gt(new Sn(H,$),Ot);ft.position.set(n+K-.02,Z,s+lt),ft.rotation.y=-Math.PI/2,o.add(ft),st(i.metalDark,.023,.023,H+.8,K-.2,Z+$/2+.25,lt,{rx:Math.PI/2,seg:6});for(const vt of[-1,1])I(_,.06,$+.46,.27,K-.18,Z+.01,lt+vt*(H/2+.24),{uv:[.3,2]}),I(_,.08,.12,.33,K-.19,Z-$/2+.14,lt+vt*(H/2+.24))}{const $=r+1.06;I(i.woodCream,.16,2.12+.2,.18,0-1.02/2-.07,$+.02,3.5-.02,{uv:[.2,2]}),I(i.woodCream,.16,2.12+.2,.18,0+1.02/2+.07,$+.02,3.5-.02,{uv:[.2,2]}),I(i.woodCream,1.02+.36,.18,.2,0,$+2.12/2+.08,3.5-.02,{uv:[1.2,.2]}),I(i.matDoor,1.02,2.12,.12,0,$,3.5-.01,{uv:[.9,2]});for(const ft of[-.22,.22])for(const[vt,yt]of[[r+.58,.72],[r+1.52,.92]])I(i.matDoorDark,.3,yt,.035,0+ft,vt,3.5-.075,{uv:[.35,1]}),I(i.matDoor,.24,yt-.08,.04,0+ft,vt,3.5-.085,{uv:[.3,.9]});bt(i.brass,.055,0+.37,r+1.06,3.5-.13,{ws:8,hs:6}),I(i.brass,.04,.16,.04,0+.37,r+.98,3.5-.13),I(i.brass,.52,.07,.02,0,r+1.98,3.5-.085),I(i.brass,.22,.15,.02,0,r+1.98,3.5-.086),I(i.wood,1.3,.05,.42,-1.15,r+.025,3.12,{uv:[1.2,.4]}),I(i.woodDark,1.2,.13,.07,1.62,r+1.62,3.51,{uv:[1,.2]});for(let ft=0;ft<3;ft++)st(i.wood,.035,.045,.12,1.25+ft*.34,r+1.56,3.44,{rx:Math.PI/2,seg:6});st(i.straw,.26,.3,.045,1.59,r+1.5,3.42,{rx:Math.PI/2,seg:12}),st(i.straw,.14,.17,.15,1.59,r+1.5,3.35,{rx:Math.PI/2,seg:10}),I(et,.16,.72,.06,1.25,r+1.15,3.42,{rz:.04,uv:[.2,.8]}),I(E,.17,.09,.07,1.25,r+.87,3.42),I(i.strawDark,1.15,.018,.55,0,r+.012,3.06,{uv:[1.1,.5]}),I(i.straw,1.02,.02,.43,0,r+.017,3.06,{uv:[1,.4]})}const le=new me;{I(i.stone,.52,2.6,2.3,-4.44,r+1.38,.5,{uv:[.8,3.4]}),I(i.stone,.74,.16,2.42,-4.32,r+.08,.5,{uv:[1,.4]}),I(i.brick,.56,.14,2.38,-4.3,r+.17,.5,{uv:[1,.3]}),I(i.ink,.06,1.08,1.3,-4.165,r+.73,.5),I(i.stone,.56,1.08,.42,-4.27,r+.73,.5-.84,{uv:[.9,1.2]}),I(i.stone,.56,1.08,.42,-4.27,r+.73,.5+.84,{uv:[.9,1.2]}),I(i.woodDark,.64,.2,2.5,-4.25,r+1.4,.5,{uv:[.6,1.6]}),I(i.woodCream,.76,.12,2.68,-4.2,r+1.56,.5,{uv:[.8,2.4]}),I(i.stone,.46,1.3,2.14,-4.42,r+2.26,.5,{uv:[.8,2]});for(const ft of[-1,1])I(i.metalDark,.5,.06,.06,-4.02,r+.26,.5+ft*.34);st(i.woodDark,.08,.09,.74,-4.04,r+.3,.5-.05,{rx:Math.PI/2,seg:7}),st(i.woodDark,.075,.09,.68,-4,r+.38,.5+.06,{rx:Math.PI/2,rz:.25,seg:7}),st(i.woodDark,.07,.085,.6,-4.08,r+.31,.5+.16,{rx:Math.PI/2,rz:-.35,seg:7});for(const[ft,vt,yt]of[[.5-.85,.24,1],[.5-.66,.17,.85]])st(S,.045*yt,.055*yt,vt,-4.18,r+1.62+vt/2,ft,{seg:8}),$t(new fn({color:16765562,toneMapped:!1}),.035,-4.18,r+1.65+vt,ft,{detail:0});I(i.woodDark,.07,.62,.86,-4.175,r+2.18,.5,{uv:[.1,.7]}),I(X,.035,.5,.72,-4.13,r+2.18,.5),I(P,.02,.18,.72,-4.105,r+2.08,.5),I(i.foliageC,.02,.16,.3,-4.095,r+2.26,.5-.16,{rz:.5}),I(i.blossomPink,.022,.07,.07,-4.085,r+2.32,.5+.18,{rz:.6}),bt(b,.13,-4.15,r+1.76,.5+.92,{sy:1.2});for(let ft=0;ft<4;ft++)st(i.cattail,.014,.018,.42,-4.13,r+2.02,.5+.86+ft*.045,{rz:(ft-1.5)*.1,seg:5}),$t(i.blossomYellow,.055,-4.08+ft%2*.04,r+2.2+ft*.025,.5+.84+ft*.06,{detail:0});I(i.terracotta,.03,.3,.6,-4.13,r+.5,.5);const lt=new fn({color:16744765,transparent:!0,opacity:.92,toneMapped:!1}),K=new fn({color:16768902,transparent:!0,opacity:.96,toneMapped:!1}),H=[[0,.3,0,.17,.62,lt],[-.01,.25,-.15,.13,.46,lt],[-.01,.25,.14,.12,.5,lt],[.02,.22,0,.1,.4,K],[.02,.2,.1,.075,.32,K]],$=[];for(const[ft,vt,yt,Yt,O,At]of H){const Rt=new gt(new En(Yt,O,6),At);Rt.position.set(ft,vt,yt),Rt.userData={baseX:ft,baseZ:yt,baseH:O,baseR:Yt,phase:Math.random()*qh},le.add(Rt),$.push(Rt)}le.position.set(n-4.03,r+.17,s+.5),o.add(le);var Me=$}const z=new La(16751182,22,8.5,1.8);z.position.set(n-3.5,r+.95,s+.5),o.add(z);{for(const $ of[-1,1])for(const ft of[-1,1])I(i.woodDark,.13,.3,.13,-3+$*.72,r+.15,-2.2+ft*1,{uv:[.2,.3]});I(i.wood,1.72,.24,2.24,-3,r+.3,-2.2,{uv:[1.8,2.2]}),I(i.woodDark,1.8,1.05,.12,-3,r+.7,-2.2-1.12,{uv:[1.8,1]}),I(i.wood,1.74,.2,.1,-3,r+1.2,-2.2-1.12,{uv:[1.8,.2]}),I(i.woodDark,1.8,.56,.11,-3,r+.44,-2.2+1.1,{uv:[1.8,.6]}),I(i.wood,1.74,.1,.15,-3,r+.73,-2.2+1.1,{uv:[1.8,.15]}),I(w,1.55,.26,2.08,-3,r+.55,-2.2,{uv:[1.6,2]});const K=-2.2+.36,H=r+.7;I(g,1.58,.09,1.36,-3,H,K,{uv:[1.6,1.4]});for(let $=0;$<3;$++)for(let ft=0;ft<4;ft++){const vt=[p,v,M,g][($*3+ft*2+($===1?1:0))%4];I(vt,.35,.025,.39,-3-.58+ft*.387,H+.052,K-.44+$*.44)}I(p,1.62,.09,.3,-3,r+.77,-2.2+.86,{uv:[1.6,.35]}),I(v,1.63,.04,.08,-3,r+.81,-2.2+.78),bt(w,.48,-3-.36,r+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),bt(w,.48,-3+.36,r+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),bt(et,.3,-3,r+.9,-2.2-.5,{sx:1.15,sy:.42,sz:.72,ws:10,hs:7}),I(i.wood,1,.38,.44,-3+.1,r+.2,-2.2+1.42,{uv:[1,.5]}),I(i.woodCream,1.06,.07,.5,-3+.1,r+.42,-2.2+1.42),I(E,.7,.12,.36,-3+.1,r+.52,-2.2+1.42),I(_,.68,.04,.34,-3+.1,r+.6,-2.2+1.42),I(i.wood,.5,.5,.46,-1.78,r+.3,-3,{uv:[.5,.6]}),I(i.woodCream,.56,.06,.52,-1.78,r+.58,-3),I(i.woodDark,.4,.19,.035,-1.78,r+.42,-2.76),bt(i.brass,.032,-1.78,r+.42,-2.73,{ws:7,hs:5});for(const $ of[-1,1])for(const ft of[-1,1])I(i.woodDark,.055,.1,.055,-1.78+$*.2,r+.05,-3+ft*.18);st(P,.1,.13,.06,-1.78,r+.64,-3,{seg:10}),st(i.brass,.025,.035,.22,-1.78,r+.77,-3,{seg:6}),Zt(E,.18,.24,-1.78,r+.98,-3,{seg:12});for(const $ of[-1,1])bt(et,.13,-1.95+$*.17,r+.06,-1.38+$*.07,{sx:.8,sy:.55,sz:1.55,ws:9,hs:6});I(i.woodDark,.72,.58,.06,-3,r+2.2,-3.5),I(X,.6,.46,.03,-3,r+2.2,-3.46),I(i.stemGreen,.03,.3,.015,-3,r+2.2,-3.435,{rz:.2});for(let $=0;$<4;$++)$t(i.foliageC,.07,-3.1+$*.07,r+2.24+$%2*.08,-3.425,{detail:0,sy:.7})}{const K=r+.84;I(i.wood,.96,.8,3.3,4.02,r+.42,-1.65,{uv:[1,3.3]}),I(i.woodDark,.08,.18,3.3,3.66,r+.09,-1.65,{uv:[.1,3.3]}),I(i.stone,1.06,.09,3.44,4.02,K+.045,-1.65,{uv:[1,3.4]}),I(i.woodDark,.09,.16,3.44,3.51,K-.03,-1.65,{uv:[.1,3.4]});for(const O of[-2.88,-2.2,-1.52,-.84,-.16])I(i.woodCream,.04,.6,.56,3.535,r+.46,O,{uv:[.05,.65]}),I(i.wood,.045,.08,.36,3.525,r+.76,O,{uv:[.1,.4]}),bt(i.brass,.03,3.5,r+.6,O+(O<-1?.18:-.18),{ws:6,hs:5});I(i.woodCream,.035,.62,3.36,4.545,K+.4,-1.65,{uv:[.1,1]});for(let O=0;O<9;O++)I(i.stone,.038,.015,3.36,4.54,K+.16+O*.065,-1.65);for(let O=0;O<8;O++)I(i.stone,.038,.62,.018,4.54,K+.4,-3.24+O*.45);I(i.metalDark,.86,.045,.86,3.95,K+.115,-2.5,{uv:[.9,.9]});for(const[O,At]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])st(i.ink,.15,.16,.025,3.95+O,K+.15,-2.5+At,{seg:12}),st(i.brass,.07,.07,.03,3.95+O,K+.158,-2.5+At,{seg:10});const H=3.9,$=-2.5,ft=K+.16;bt(A,.23,H,ft+.26,$,{sx:1,sy:.82,sz:1,ws:14,hs:10}),st(A,.14,.17,.08,H,ft+.05,$,{seg:12}),st(C,.11,.13,.05,H,ft+.47,$,{seg:12}),bt(i.woodDark,.045,H,ft+.52,$,{ws:8,hs:6}),st(A,.035,.065,.28,H-.18,ft+.35,$-.19,{rz:.9,rx:-.35,seg:8});const vt=new pn(.17,.025,6,12,Math.PI);Xt(i.woodDark,vt,H,ft+.36,$,{rz:.25,rx:0,uv:[1,1]}),I(i.metalDark,.62,.05,.56,3.95,K+.1,-.65),I(i.ink,.5,.035,.44,3.95,K+.115,-.65),st(i.metalDark,.035,.045,.34,4.27,K+.27,-.65,{seg:8});const yt=new pn(.16,.03,6,12,Math.PI/2);Xt(i.metalDark,yt,4.11,K+.44,-.65,{rz:0,ry:0,rx:0}),st(i.metalDark,.032,.032,.16,4.27,K+.5,-.65,{rz:Math.PI/2,seg:8}),I(i.metalDark,.045,.045,.1,4.01,K+.44,-.65),I(i.wood,.34,.04,.62,3.7,K+.11,-.1,{uv:[.4,.6]});for(let O=0;O<3;O++)st(S,.14,.14,.025,3.62,K+.16+O*.035,-.25,{rx:.28,seg:14});for(const[O,At]of[[-.02,P],[.14,b]]){st(At,.065,.055,.13,3.7,K+.19,O,{seg:9});const Rt=new pn(.05,.016,5,9,Math.PI);Xt(At,Rt,3.7,K+.19,O+.075,{ry:0})}I(i.woodDark,.06,.5,.68,4.05,K+.32,-1.45,{rx:-.18,uv:[.7,.5]}),I(i.wood,.34,.06,2.35,4.36,r+2,-1.55,{uv:[.4,2.3]});for(const O of[-1,1])I(i.woodDark,.26,.16,.06,4.3,r+1.9,-1.55+O*.9);const Yt=[S,b,A,U,P];for(let O=0;O<7;O++){const At=-2.48+O*.29,Rt=.2+O%3*.055,Jt=Yt[O%Yt.length];st(Jt,.085,.095,Rt,4.32,r+2.03+Rt/2,At,{seg:9}),st(i.woodDark,.075,.085,.04,4.32,r+2.03+Rt+.02,At,{seg:9})}I(i.wood,.36,.62,.88,4.4,r+2.48,-2.78,{uv:[.4,.7]}),I(i.woodCream,.04,.5,.74,4.21,r+2.48,-2.78),bt(i.brass,.028,4.18,r+2.3,-2.78,{ws:6,hs:5}),st(P,.24,.16,.13,3.82,K+.16,-1.25,{seg:12}),bt(rt,.095,3.76,K+.25,-1.3,{ws:9,hs:7}),bt(rt,.085,3.89,K+.24,-1.2,{ws:9,hs:7}),bt(Pt,.09,3.82,K+.25,-1.11,{ws:9,hs:7}),st(i.woodDark,.18,.18,.045,3.65,K+.12,-1.75,{seg:12})}const wt=new me,xt=new fn({color:16775144,transparent:!0,opacity:.26,depthWrite:!1}),dt=[];for(let Z=0;Z<4;Z++){const lt=new gt(new ai(.075,1),xt.clone());lt.userData={phase:Z/4,drift:.05+Z*.012},wt.add(lt),dt.push(lt)}wt.position.set(n+3.66,r+1.35,s-2.32),o.add(wt);{const K=r+.014;I(h,3.15,.028,2.35,-.45,K,.3,{uv:[3.2,2.4]}),I(f,2.86,.012,2.06,-.45,K+.02,.3,{uv:[2.9,2.1]}),I(d,2.62,.012,1.82,-.45,K+.026,.3,{uv:[2.6,1.8]}),I(h,2.36,.012,1.56,-.45,K+.032,.3,{uv:[2.4,1.6]}),I(m,1.9,.012,1.1,-.45,K+.038,.3,{uv:[2,1.2]});for(const[vt,yt,Yt]of[[0,0,.46],[-.72,0,.3],[.72,0,.3],[0,-.5,.26],[0,.5,.26]])I(f,Yt,.014,Yt,-.45+vt,K+.046,.3+yt,{ry:Math.PI/4});const H=.9,$=-.55,ft=r+.8;for(const vt of[-1,1])for(const yt of[-1,1])I(i.woodDark,.1,.76,.1,H+vt*.58,r+.38,$+yt*.4,{uv:[.2,.8]});I(i.wood,1.48,.1,1.08,H,ft,$,{uv:[1.5,1.1]}),I(i.woodCream,.54,.02,1.1,H,ft+.06,$,{uv:[.6,1.1]}),I(p,.58,.016,.08,H,ft+.07,$-.38),I(p,.58,.016,.08,H,ft+.07,$+.38);for(const vt of[-1,1]){st(S,.17,.15,.025,H-.36,ft+.075,$+vt*.32,{seg:14}),st(b,.11,.1,.018,H-.36,ft+.096,$+vt*.32,{seg:12}),st(vt>0?P:b,.06,.052,.12,H+.26,ft+.125,$+vt*.32,{seg:9});const yt=new pn(.045,.014,5,8,Math.PI);Xt(vt>0?P:b,yt,H+.26,ft+.125,$+vt*.32+.06,{ry:0})}st(b,.075,.1,.22,H,ft+.16,$,{seg:10});for(const[vt,yt,Yt]of[[-.09,.03,i.blossomPink],[.08,.06,i.blossomYellow],[.02,-.08,i.blossomWhite],[-.03,.1,i.blossomLilac]])st(i.stemGreen,.012,.014,.25,H+vt*.5,ft+.34,$+yt*.5,{rz:vt*1.6,rx:yt*1.4,seg:5}),$t(Yt,.075,H+vt,ft+.48,$+yt,{detail:0});I(i.wood,.44,.035,.3,H+.24,ft+.07,$-.18,{ry:.22,uv:[.5,.3]}),bt(i.straw,.14,H+.24,ft+.15,$-.18,{sx:1.25,sy:.62,sz:.82,ws:10,hs:7});for(const vt of[-1,1]){const yt=$+vt*.79,Yt=yt+vt*.2;I(i.wood,.5,.07,.44,H,r+.52,yt,{uv:[.5,.5]}),I(et,.44,.055,.38,H,r+.575,yt);for(const O of[-1,1])I(i.woodDark,.07,.53,.07,H+O*.2,r+.265,yt-vt*.16),I(i.woodDark,.07,1.12,.07,H+O*.2,r+.56,Yt),I(i.woodDark,.06,.05,.38,H+O*.2,r+.68,yt);I(i.wood,.48,.12,.07,H,r+1.03,Yt,{uv:[.5,.2]}),I(i.wood,.48,.09,.06,H,r+.84,Yt,{uv:[.5,.15]})}}{for(const K of[-1,1])for(const H of[-1,1])I(i.woodDark,.09,.22,.09,-2.8+K*.34,r+.11,.9+H*.32);I(ct,.86,.36,.82,-2.8,r+.34,.9,{uv:[.9,.9]}),I(ct,.78,.15,.66,-2.8-.03,r+.56,.9,{uv:[.8,.7]}),I(ct,.24,.9,.88,-2.8+.35,r+.7,.9,{uv:[.3,1]}),I(ct,.82,.3,.17,-2.8-.01,r+.62,.9-.43,{uv:[.8,.3]}),I(ct,.82,.3,.17,-2.8-.01,r+.62,.9+.43,{uv:[.8,.3]}),I(at,.1,.2,.86,-2.8-.01,r+.79,.9-.43,{uv:[.1,.8]}),I(at,.1,.2,.86,-2.8-.01,r+.79,.9+.43,{uv:[.1,.8]}),bt(et,.27,-2.8+.2,r+.78,.9-.1,{sx:.6,sy:1,sz:1,ws:10,hs:7}),I(at,.5,.06,.62,-2.8-.08,r+.65,.9+.43,{rz:.12,uv:[.5,.6]});for(let K=0;K<3;K++)I(ot[K%ot.length],.34,.065,.26,-2.8-.15+K*.02,r+.035+K*.067,.9+.72,{ry:.2-K*.12,uv:[.35,.28]})}{I(i.wood,.46,.08,1.42+.08,4.3,r+.05,1.55,{uv:[.5,1.5]}),I(i.wood,.46,.08,1.42+.08,4.3,r+2.28,1.55,{uv:[.5,1.5]}),I(i.wood,.06,2.24,1.42+.04,4.51,r+1.16,1.55,{uv:[.1,2.4]});for(const $ of[-1,1])I(i.wood,.46,2.24,.08,4.3,r+1.16,1.55+$*(1.42/2+.02),{uv:[.5,2.3]});for(let $=0;$<4;$++)I(i.wood,.4,.055,1.42,4.32,r+.47+$*.46,1.55,{uv:[.4,1.4]});const H=a2(8181);for(let $=0;$<4;$++){const ft=r+.5+$*.46;let vt=1.55-1.42/2+.09;for(let yt=0;yt<12;yt++){const Yt=.045+H()*.055;if(vt+Yt>1.55+1.42/2-.07)break;if($===2&&yt===6){vt+=.15;continue}const O=.26+H()*.14,At=H()<.12?(H()-.5)*.14:0,Rt=.26+H()*.07;I(ot[Math.floor(H()*ot.length)],Rt,O,Yt,4.1-(.3-Rt)*.2,ft+O/2,vt+Yt/2,{rz:At,uv:[.3,.4]}),vt+=Yt+.008}}I(i.wood,.34,.28,.46,4.28,r+2.45,1.55-.36,{uv:[.4,.5]}),I(i.rope,.36,.06,.48,4.28,r+2.59,1.55-.36),$t(P,.15,4.27,r+2.51,1.55+.28,{sy:1.05,detail:1});for(let $=0;$<4;$++)$t(i.foliageB,.1,4.2-$*.03,r+2.68+$%2*.05,1.55+.26+($-1.5)*.06,{detail:0});I(i.woodCream,.28,.08,.52,4.12,r+2.37,1.55+.42,{uv:[.3,.5]})}const pt=new Nn({color:16765562,emissive:16754237,emissiveIntensity:1.8,roughness:.4});{const K=r+.78;for(const $ of[-1,1])for(const ft of[-1,1])I(i.woodDark,.07,.76,.07,-4.02+$*.3,r+.38,2.55+ft*.29);I(i.wood,.76,.08,.72,-4.02,K,2.55,{uv:[.8,.75]}),I(i.wood,.62,.05,.58,-4.02,r+.3,2.55,{uv:[.65,.6]}),I(E,.68,.012,.64,-4.02,K+.05,2.55),I(i.woodDark,.22,.34,.52,-4.02+.06,K+.22,2.55,{uv:[.25,.4]}),I(i.wood,.23,.05,.54,-4.02+.06,K+.4,2.55),I(S,.04,.28,.44,-4.02-.065,K+.22,2.55),st(i.ink,.115,.115,.025,-4.02-.09,K+.22,2.55-.11,{rz:Math.PI/2,seg:16}),st(i.wood,.075,.075,.03,-4.02-.1,K+.22,2.55-.11,{rz:Math.PI/2,seg:14}),st(i.brass,.04,.045,.04,-4.02-.095,K+.22,2.55+.12,{rz:Math.PI/2,seg:10});const H=new gt(new Sn(.13,.035),pt);H.position.set(n+-4.02-.09,K+.34,s+2.55+.06),H.rotation.y=-Math.PI/2,o.add(H),st(i.metalDark,.012,.012,.48,-4.02+.02,K+.62,2.55+.2,{rz:-.28,rx:.18,seg:5}),st(P,.055,.05,.11,-4.02-.13,K+.12,2.55+.27,{seg:9}),I(X,.24,.02,.17,-4.02-.12,K+.07,2.55-.28,{ry:.2}),I(i.straw,.46,.26,.46,-4.02,r+.17,2.55,{uv:[.5,.3]}),I(i.strawDark,.48,.06,.48,-4.02,r+.31,2.55)}const Dt=new La(16767392,30,10.5,1.7);{const K=nt-.55;st(i.woodDark,.018,.018,.62,.45,nt-.31,-.45,{seg:6});const H=new fn({color:16773314,toneMapped:!1}),$=new Nn({color:16115138,roughness:.8,side:ke}),ft=new gt(new En(.38,.28,16,1,!0),$);ft.position.set(n+.45,K,s+-.45),o.add(ft);const vt=new gt(new te(.09,10,8),H);vt.position.set(n+.45,K-.12,s+-.45),o.add(vt),Dt.position.set(n+.45,K-.16,s+-.45),o.add(Dt)}{st(i.terracotta,.2,.16,.3,2,r+.15,-3.15,{seg:10}),st(i.terracotta,.23,.23,.07,2,r+.32,-3.15,{seg:10});for(let Z=0;Z<7;Z++){const lt=Z/7*qh,K=Z%2?i.foliageB:i.foliageC;I(K,.16,.04,.55,2+Math.cos(lt)*.19,r+.53+Z%3*.07,-3.15+Math.sin(lt)*.16,{rx:-Math.sin(lt)*.65,rz:Math.cos(lt)*.6,uv:[.2,.6]})}st(i.woodDark,.26,.26,.06,0,r+2.56,3.52,{rx:Math.PI/2,seg:18}),st(X,.21,.21,.07,0,r+2.56,3.505,{rx:Math.PI/2,seg:18}),I(tt,.025,.15,.02,0,r+2.6,3.46),I(tt,.11,.025,.02,.04,r+2.55,3.46,{rz:.15}),I(i.woodDark,.62,.76,.06,2.25,r+1.9,3.52),I(X,.52,.66,.035,2.25,r+1.9,3.485),$t(m,.17,2.25,r+1.94,3.465,{sy:.8,detail:1}),I(i.foliageC,.3,.05,.015,2.12,r+1.7,3.46,{rz:.4}),st(i.woodDark,.03,.035,1.05,.83,r+.55,3.34,{rz:-.08,seg:7});for(const Z of[-1,1])I(i.bootMat||i.woodDark,.14,.34,.18,.83+Z*.09,r+.17,3.32),I(i.woodDark,.14,.12,.28,.83+Z*.09,r+.06,3.24)}a.build(o);const Tt=new zt("#d4edf8"),It=new zt("#f4b17e"),ce=new zt("#16294c"),oe=30,R=20;let y=!0,W=0;function it(Z){W=_t(Z),W<.35?Ot.color.copy(Tt).lerp(It,W/.35):Ot.color.copy(It).lerp(ce,(W-.35)/.65),Dt.intensity=oe*(.82+W*.55),z.intensity=R*(.8+W*.7),pt.emissiveIntensity=y?1.8:.08}function _t(Z){return Math.max(0,Math.min(1,Z))}function ut(Z){y=!!Z,pt.emissiveIntensity=y?1.8:.08}function Kt(Z){z.intensity=R*(.8+W*.7)+Math.sin(Z*11.3)*2.6+Math.sin(Z*23.7)*1.4+Math.sin(Z*5.1)*1.2;for(let lt=0;lt<Me.length;lt++){const K=Me[lt],H=K.userData,$=.84+.2*Math.sin(Z*(7.4+lt*1.6)+H.phase)+.1*Math.sin(Z*(15.2+lt*.7)+H.phase*2);K.scale.set(.86+.16*Math.sin(Z*9.1+H.phase),$,.86+.16*Math.cos(Z*8.3+H.phase)),K.position.x=H.baseX+.02*Math.sin(Z*6.3+H.phase),K.position.z=H.baseZ+.025*Math.sin(Z*7.7+H.phase*1.3)}Dt.intensity=oe*(.82+W*.55)+Math.sin(Z*1.8)*.7;for(const lt of dt){const K=(Z*.24+lt.userData.phase)%1,H=K*.55;lt.position.set(Math.sin(Z*1.3+K*6)*.05+K*.08,H,-K*.08+Math.cos(Z*1.1+K*5)*.03);const $=.45+K*1.35;lt.scale.setScalar($),lt.material.opacity=Math.sin(Math.min(1,K*5)*Math.PI*.5)*(1-K)*.3}}return it(0),Kt(0),{group:o,fireGroup:le,lampLight:Dt,fireLight:z,windowMat:Ot,radioLightMat:pt,setAmbient:it,setRadio:ut,update:Kt}}const tn=Math.PI*2,ii=(i,t,e)=>Math.max(t,Math.min(e,i)),$h=(i,t,e)=>i+(t-i)*e,l2=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),wr=(i,t,e)=>{const n=ii((e-i)/(t-i),0,1);return n*n*(3-2*n)},u2=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-5*n));function ss(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function As(i,t){const e=Math.hypot(i,t);if(e<=25)return 0;const n=e-25,s=Math.atan2(t,i),r=1+.2*Math.sin(s*3+.8+n*.11)+.11*Math.sin(s*5-1.7+n*.07),o=n*n*.0185/(1+n*.056),a=Math.sin(i*.27+.3)*Math.cos(t*.23-.5)*.3*wr(0,9,n);return o*r+a}function la(i){return 1+.075*Math.sin(3*i+.8)+.045*Math.cos(5*i-1.2)+.028*Math.sin(7*i+.3)}function h2(i,t,e,n,s,r){const o=s-e,a=r-n,c=i-e,l=t-n,u=o*o+a*a;let h=u>1e-9?(c*o+l*a)/u:0;h=ii(h,0,1);const f=c-o*h,d=l-a*h;return{d2:f*f+d*d,t:h}}function f2(i){const t=s=>new Nn({roughness:.86,metalness:0,...s}),e=s=>t({flatShading:!0,...s}),n={grassGround:t({map:i.grass,vertexColors:!0,roughness:1,envMapIntensity:.1}),path:t({map:i.path,transparent:!0,depthWrite:!1,roughness:1,alphaTest:.01,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ke,envMapIntensity:.1}),soilBase:t({map:i.soil,roughness:.95,envMapIntensity:.08}),wildGround:t({map:i.grass,color:12900002,roughness:1,envMapIntensity:.08}),wildPlant:e({vertexColors:!0,roughness:.9,side:ke,envMapIntensity:.08}),crop:e({vertexColors:!0,roughness:.82,side:ke,envMapIntensity:.1}),tuft:new Pa({map:i.tuft,alphaTest:.42,side:ke,transparent:!1}),flower:new Pa({alphaTest:.4,side:ke,transparent:!1}),wood:t({map:i.wood,color:14200962}),woodDark:t({map:i.wood,color:9398088}),woodCream:t({map:i.wood,color:16181971}),fence:t({map:i.wood,color:16511455,roughness:.8}),fenceRustic:t({map:i.wood,color:10779221,roughness:.92}),barnRed:t({map:i.wood,color:11881530,roughness:.9}),barnDoor:t({map:i.wood,color:10043695,roughness:.9}),matDoor:t({map:i.wood,color:5210245,roughness:.7}),matDoorDark:t({map:i.wood,color:3892072,roughness:.75}),matShutter:t({map:i.wood,color:6129765,roughness:.8}),matShutterDark:t({map:i.wood,color:4353100,roughness:.85}),awningValanceCream:t({color:16182487,roughness:.9}),awningValanceGreen:t({color:6130276,roughness:.9}),awning:t({map:i.awning,roughness:.92,side:ke}),plaster:t({map:i.plaster,roughness:.95}),stone:t({map:i.stone,roughness:.96}),brick:t({map:i.brick,roughness:.95}),roof:t({map:i.roof,roughness:.86}),roofRidge:t({color:10247235,roughness:.88}),roofRidgeBarn:t({color:7760742,roughness:.9}),barnRoof:t({map:i.roof,color:10260618,roughness:.9}),silo:t({map:i.plaster,color:14865080,roughness:.88}),terracotta:t({color:13004615,roughness:.85}),wellWater:t({color:3037291,roughness:.18,metalness:.25}),gardenSoil:t({map:i.soil,color:11047551,roughness:1}),bark:t({map:i.bark,color:13480599,roughness:1}),barkBirch:t({map:i.barkWhite,roughness:.95}),foliageA:e({color:5012794}),foliageB:e({color:6263365}),foliageC:e({color:7972437}),foliageDark:e({color:3893308}),foliageLight:e({color:9878116}),foliageWarm:e({color:11452521}),foliagePine:e({color:3499078}),foliagePine2:e({color:4486997}),rock:e({color:9670533,roughness:.96}),rockLight:e({color:11841184,roughness:.96}),rockDark:e({color:7894382,roughness:.96}),mountain:e({color:7311230,roughness:1}),mountainFar:e({color:8494743,roughness:1}),snow:e({color:15397098,roughness:1}),blossomPink:e({color:15836856,roughness:.8}),blossomYellow:e({color:15911768,roughness:.8}),blossomWhite:e({color:16512487,roughness:.8}),blossomLilac:e({color:11969503,roughness:.8}),blossomRed:e({color:14446170,roughness:.8}),sunflowerPetal:e({color:15976780,roughness:.8}),sunflowerPetalDark:e({color:15051068,roughness:.8}),sunflowerCenter:e({color:6176807,roughness:.95}),stemGreen:t({color:6262598,roughness:.9}),reed:e({color:7904076,roughness:.9}),cattail:t({color:7030574,roughness:.95}),lilyPad:t({color:6066514,roughness:.7}),lotusPink:e({color:15968701,roughness:.75}),lotusWhite:e({color:16511970,roughness:.75}),straw:t({map:i.wood,color:14793571,roughness:1}),strawDark:t({color:11964744,roughness:1}),burlap:t({map:i.wood,color:14204044,roughness:1}),scarecrowShirt:t({map:i.wood,color:12210493,roughness:.95}),scarecrowDenim:t({map:i.wood,color:5470093,roughness:.95}),rope:t({color:12624241,roughness:1}),burlapSack:t({color:12820590,roughness:1}),whiteCloth:t({color:16183261,roughness:.96,side:ke}),ink:t({color:2763560,roughness:.9}),producePumpkin:t({color:15371067,roughness:.72}),produceCarrot:t({color:15699002,roughness:.75}),produceApple:t({color:13587776,roughness:.6}),produceGreen:t({color:8169043,roughness:.72}),jarGlass:t({color:13097938,roughness:.2,metalness:.05}),beehiveRoof:t({color:9067071,roughness:.9}),mailbox:t({color:7246480,roughness:.55,metalness:.25}),boat:t({map:i.wood,color:7183003,roughness:.75}),boatTrim:t({map:i.wood,color:15984333,roughness:.8}),pondShore:t({color:13218178,roughness:1}),metalDark:t({color:5002836,roughness:.5,metalness:.55}),brass:t({color:13803852,roughness:.32,metalness:.7}),glass:t({color:10403780,roughness:.12,metalness:.25,emissive:16760678,emissiveIntensity:0}),lantern:t({color:16771504,emissive:16757327,emissiveIntensity:.2,roughness:.4})};for(const s of["glass","lantern","path","grassGround","soilBase","wildGround","wildPlant","crop","tuft","flower","mountain","mountainFar","snow","sunflowerPetal","blossomPink"])n[s]&&(n[s].userData.noCast=!0);return n.path.userData.noReceive=!1,n.grassGround.userData.noCast=!0,n.tuft.userData.noCast=!0,n.flower.userData.noCast=!0,n.glass.name="glass",n.lantern.name="lantern",n.wood.name="wood",n}function d2(){const i={top:"#0b1a33",horizon:"#233653",bottom:"#08111c",sun:"#a9bce4",sunI:.4,hemiSky:"#3b5077",hemiGround:"#1b2820",hemiI:.62,amb:"#1b2a40",ambI:.25,exposure:.96,night:1,glow:.15,fog:"#1d2c41"},t=[{hour:0,...i},{hour:5,...i},{hour:6,top:"#456a9f",horizon:"#f6b27e",bottom:"#827771",sun:"#ffb277",sunI:1.5,hemiSky:"#9ba5c5",hemiGround:"#5a4d3f",hemiI:.85,amb:"#b58c76",ambI:.2,exposure:1,night:.42,glow:1.15,fog:"#e4b391"},{hour:7.6,top:"#5d9ade",horizon:"#fbe2ba",bottom:"#ccd4b7",sun:"#ffdfae",sunI:2.5,hemiSky:"#c5e2ff",hemiGround:"#7d8d61",hemiI:1.05,amb:"#ffe4c2",ambI:.18,exposure:1.02,night:0,glow:.95,fog:"#eadfc8"},{hour:12.5,top:"#4a8fdf",horizon:"#c8e4fa",bottom:"#c6d5bf",sun:"#fff6e4",sunI:3.05,hemiSky:"#d3ebff",hemiGround:"#85936b",hemiI:1.12,amb:"#fff0dc",ambI:.16,exposure:1,night:0,glow:.85,fog:"#d6e6ed"},{hour:16.5,top:"#5b97d6",horizon:"#f7dfb6",bottom:"#cfd3b3",sun:"#ffe2b2",sunI:2.75,hemiSky:"#c9e0f8",hemiGround:"#8b8c66",hemiI:1.02,amb:"#ffe2c0",ambI:.16,exposure:1,night:0,glow:.95,fog:"#eee1c7"},{hour:18.2,top:"#587fbd",horizon:"#ffc27f",bottom:"#b7a68c",sun:"#ffb568",sunI:2.35,hemiSky:"#c9cada",hemiGround:"#8a7658",hemiI:.9,amb:"#ffc99c",ambI:.15,exposure:1.02,night:.06,glow:1.25,fog:"#f5c596"},{hour:19.3,top:"#3d5489",horizon:"#f58a5e",bottom:"#6e5c63",sun:"#ff9058",sunI:1.35,hemiSky:"#9d99b8",hemiGround:"#5f4b45",hemiI:.76,amb:"#e29a80",ambI:.14,exposure:1,night:.36,glow:1.38,fog:"#e99b7a"},{hour:20.4,top:"#1f3159",horizon:"#6e5274",bottom:"#272e42",sun:"#d18b79",sunI:.5,hemiSky:"#5c6892",hemiGround:"#33322f",hemiI:.66,amb:"#6c6488",ambI:.15,exposure:.96,night:.82,glow:.7,fog:"#584f6c"},{hour:21.4,...i},{hour:24,...i}],e=["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"];return t.map(n=>{const s={...n};for(const r of e)s[r]=new zt(n[r]);return s})}const rf=new N(-.42,.58,-.72).normalize();function p2(i){const e=ii((i-5.6)/14.4,0,1)*Math.PI,n=Math.sin(e);return n<=.035?rf.clone():new N(Math.cos(e)*.82,Math.max(n,.07),.34+.22*n).normalize()}function m2(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"#5d9de4"),n.addColorStop(.46,"#d4e8f7"),n.addColorStop(.54,"#f3e4c8"),n.addColorStop(.58,"#8ea26e"),n.addColorStop(1,"#5e6f49"),e.fillStyle=n,e.fillRect(0,0,256,128);const s=e.createRadialGradient(74,34,0,74,34,30);s.addColorStop(0,"rgba(255,250,230,1)"),s.addColorStop(.25,"rgba(255,235,190,0.8)"),s.addColorStop(1,"rgba(255,235,190,0)"),e.fillStyle=s,e.fillRect(30,0,90,80);const r=new tu(t);r.mapping=wa,r.colorSpace=bn;const o=new Ll(i),a=o.fromEquirectangular(r);return r.dispose(),o.dispose(),a.texture}function g2(i){const t={topColor:{value:new zt("#4a8fdf")},horizonColor:{value:new zt("#c8e4fa")},bottomColor:{value:new zt("#c6d5bf")},sunColor:{value:new zt("#fff6e4")},sunDir:{value:new N(.5,.6,.5)},glow:{value:1}},e=new Ri({uniforms:t,side:Fn,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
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
    `}),n=new gt(new te(320,32,20),e);return n.renderOrder=-100,n.frustumCulled=!1,i.add(n),{uniforms:t,mesh:n}}function x2(i){const t=ss(8181),e=420,n=new Float32Array(e*3);for(let l=0;l<e;l++){const u=t()*tn,h=.08+t()*.92,f=Math.sqrt(Math.max(0,1-h*h)),d=300;n[l*3]=Math.cos(u)*f*d,n[l*3+1]=h*d,n[l*3+2]=Math.sin(u)*f*d}const s=new Be;s.setAttribute("position",new He(n,3));const r=new Ra({color:16774367,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),o=new Al(s,r);o.renderOrder=-95,o.frustumCulled=!1,i.add(o);const a=new fn({color:16313032,transparent:!0,opacity:0,fog:!1,toneMapped:!1,depthWrite:!1}),c=new gt(new te(8.5,20,14),a);return c.position.copy(rf).multiplyScalar(280),c.renderOrder=-94,i.add(c),{stars:o,starMat:r,moon:c,moonMat:a}}function v2(i){const e=[[0,0,0,2.3,1.35,1.3],[-2.3,-.28,.1,1.55,1.05,1.2],[2.4,-.35,.15,1.75,1.15,1.3],[.9,.7,-.35,1.45,1,1.05],[-1.15,.8,.3,1.25,.95,1.05],[3.7,-.5,0,1.05,.7,.95]].map(([m,v,g,p,M,w])=>{const _=new ai(1,1);return _.index&&_.toNonIndexed(),_.applyMatrix4(new be().compose(new N(m,v,g),new Jn,new N(p,M,w))),_}),n=Nr(e,!1),s=n.attributes.position;let r=1/0,o=-1/0;for(let m=0;m<s.count;m++)r=Math.min(r,s.getY(m)),o=Math.max(o,s.getY(m));const a=new zt("#c6d3e2"),c=new zt("#fffbf2"),l=new Float32Array(s.count*3),u=new zt;for(let m=0;m<s.count;m++){const v=wr(-.35,.7,(s.getY(m)-r)/(o-r)*2.2-.6);u.copy(a).lerp(c,v),l[m*3]=u.r,l[m*3+1]=u.g,l[m*3+2]=u.b}n.setAttribute("color",new He(l,3)),n.computeVertexNormals();const h=new fn({vertexColors:!0,transparent:!0,opacity:.96,depthWrite:!1,fog:!1,toneMapped:!1});return{clouds:[[-52,37,-98,6.4,.9],[22,45,-126,8.2,.65],[78,35,-86,5.4,.8],[-10,51,-148,7.2,.55],[-96,39,-58,6.2,.75],[104,43,-132,7,.6],[6,32,-68,4.2,1],[146,38,-40,5.2,.7]].map(([m,v,g,p,M],w)=>{const _=new gt(n,h);return _.position.set(m,v,g),_.scale.set(p,p*.8,p),_.rotation.y=w*.7,_.renderOrder=-50,i.add(_),{mesh:_,speed:M}}),mat:h}}function _2(i,t,e){return ae.PATHS.map((s,r)=>{const o=new G0(s.pts.map(([p,M])=>new N(p,0,M)),!1,"centripetal",.5),a=o.getLength(),c=Math.max(18,Math.round(a*2.4)),l=o.getSpacedPoints(c),u=l.map(p=>[p.x,p.z]),h=new Float32Array((c+1)*2*3),f=new Float32Array((c+1)*2*2),d=[];let m=0;for(let p=0;p<=c;p++){const M=l[p],w=l[Math.min(p+1,c)],_=l[Math.max(p-1,0)];let E=w.x-_.x,A=w.z-_.z;const C=Math.hypot(E,A)||1;E/=C,A/=C;const U=-A,S=E;p>0&&(m+=Math.hypot(M.x-l[p-1].x,M.z-l[p-1].z));const b=1+.07*Math.sin(p*1.3+r*2.1)+.04*Math.sin(p*.57+r),P=s.width*.5*b,X=.032+.006*Math.sin(p*.8+r),tt=M.x+U*P,ct=M.z+S*P,et=M.x-U*P,at=M.z-S*P;if(h.set([tt,X,ct,et,X,at],p*6),f.set([0,m/2.6,1,m/2.6],p*4),p<c){const ot=p*2;d.push(ot,ot+2,ot+1,ot+1,ot+2,ot+3)}}const v=new Be;v.setAttribute("position",new He(h,3)),v.setAttribute("uv",new He(f,2)),v.setIndex(d),v.computeVertexNormals();const g=new gt(v,t.path);return g.receiveShadow=!0,g.renderOrder=1,i.add(g),{...s,curve:o,samples:u,len:a,mesh:g}})}function y2(i){const t=[],e=(a,c,l,u,h,f={})=>{const{rx:d=0,ry:m=0,rz:v=0,sx:g=1,sy:p=1,sz:M=1}=f,w=a.index?a.toNonIndexed():a;w!==a&&a.dispose();const _=c&&c.isColor?c:new zt(c),E=w.attributes.position,A=new Float32Array(E.count*3);for(let C=0;C<E.count;C++)A[C*3]=_.r,A[C*3+1]=_.g,A[C*3+2]=_.b;w.setAttribute("color",new He(A,3)),w.applyMatrix4(new be().compose(new N(l,u,h),new Jn().setFromEuler(new Rn(d,m,v,"YXZ")),new N(g,p,M))),t.push(w)},n=new zt(i.color||16050127),s=new zt(i.accent||14254922),r=new zt(3155230);if(i.type==="chicken"){const a=n.clone().multiplyScalar(.82),c=new zt(16774369),l=new zt(13916734),u=new zt(15245627);for(const h of[-1,1])e(new ye(.018,.023,.17,6),s,h*.085,.085,.01),e(new dn(.075,.022,.125),s,h*.085,.018,.055),e(new te(.026,6,5),r,h*.083,.65,.285),e(new te(.055,6,5),l,h*.05,.555,.33,{sy:1.15});e(new te(.26,10,8),n,0,.35,-.03,{sx:.92,sy:.88,sz:1.16}),e(new te(.155,8,6),c,0,.35,.15,{sy:.95,sz:.72});for(const h of[-1,1])e(new te(.13,8,6),a,h*.225,.35,-.03,{sx:.34,sy:.75,sz:1.05});e(new En(.115,.34,7),s,0,.48,-.34,{rx:-1.05,sx:.9,sz:.6});for(const h of[-1,1])e(new En(.075,.25,6),s,h*.085,.49,-.32,{rx:-1,rz:-h*.28,sz:.6});e(new te(.145,10,8),n,0,.62,.18,{sx:.92,sy:.95}),e(new En(.048,.13,6),u,0,.62,.365,{rx:Math.PI/2,sx:.82}),e(new te(.04,6,5),l,0,.555,.315,{sx:.85,sy:1.1});for(const h of[.13,.2,.27])e(new te(.045,6,5),l,0,.75+(h===.2?.025:0),h,{sy:1.35,sz:.9})}else if(i.type==="sheep"){const a=n,c=n.clone().multiplyScalar(.94),l=n.clone().lerp(new zt(16777215),.16),u=s.clone().multiplyScalar(.72);for(const f of[-1,1])for(const d of[-1,1])e(new ye(.05,.056,.34,7),s,f*.22,.17,d*.25),e(new ye(.06,.062,.07,7),u,f*.22,.035,d*.25+.008);e(new ai(.41,1),a,0,.64,0,{sx:.95,sy:.86,sz:1.2});const h=[[0,.83,-.06,.25,l],[.24,.72,.17,.23,c],[-.24,.72,.17,.23,l],[.22,.7,-.28,.23,c],[-.22,.7,-.28,.23,a],[0,.67,.38,.22,l],[0,.7,-.44,.22,c]];for(const[f,d,m,v,g]of h)e(new ai(v,1),g,f,d,m,{sy:.9});e(new te(.19,10,8),s,0,.73,.5,{sx:.88,sy:.92,sz:1.08}),e(new ai(.17,1),l,0,.87,.42,{sx:1.15,sy:.72,sz:1});for(const f of[-1,1])e(new te(.09,7,5),s,f*.205,.77,.46,{rx:.1,ry:f*.3,rz:-f*.55,sx:.52,sy:1,sz:.8}),e(new te(.026,6,5),r,f*.09,.765,.66);if(e(new te(.045,6,5),r,0,.675,.675,{sx:1.15,sy:.72,sz:.7}),e(new ai(.1,1),l,0,.66,-.5),i.kind==="Ram"){const f=new zt(13151618);for(const d of[-1,1])e(new pn(.085,.028,5,9),f,d*.19,.85,.48,{rx:.3,ry:d*.35,rz:d*.25})}}else{const a=n.clone().multiplyScalar(.84),c=new zt(16774108);e(new te(.2,12,9),n,0,.15,-.03,{sx:.95,sy:.76,sz:1.28}),e(new te(.13,8,6),c,0,.16,.13,{sy:.9,sz:.76});for(const l of[-1,1])e(new te(.13,8,6),a,l*.185,.17,-.04,{sx:.32,sy:.65,sz:.95});e(new En(.09,.22,7),a,0,.24,-.31,{rx:-1.15,sx:.9,sz:.55}),e(new te(.095,8,6),n,0,.32,.17,{sy:1.1}),e(new te(.12,10,8),n,0,.44,.23,{sy:.95,sz:1.05}),e(new te(.04,6,5),c,0,.47,.215,{sx:.9,sy:.8,sz:1.15}),e(new En(.07,.17,7),s,0,.41,.385,{rx:Math.PI/2,sz:.5});for(const l of[-1,1])e(new te(.021,6,5),r,l*.08,.475,.315)}const o=Nr(t,!1);return t.forEach(a=>a.dispose()),o.computeBoundingSphere(),o}function M2(i,t,e){const n=Wv(t),s=f2(n),r=new Il,o={boxes:[],circles:[]},a=new Bp(14085375,8819564,1.05);i.add(a);const c=new Wp(16773340,.16);i.add(c);const l=new Vp(16773850,2.9);l.castShadow=!!e.shadows;const u=e.shadowSize||2048;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-25,l.shadow.camera.right=25,l.shadow.camera.top=25,l.shadow.camera.bottom=-25,l.shadow.camera.near=1,l.shadow.camera.far=120,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.target.position.set(0,0,0),i.add(l),i.add(l.target);const h=new La(16758629,0,10,2);h.position.set(3.86,2.36,-5.42),i.add(h);const f=new La(16760436,0,9,2);f.position.set(5.4,2.25,2.85),i.add(f),i.fog=new jl(14083821,.0052),i.environment=m2(t),i.environmentIntensity=.55;const d=g2(i),m=x2(i),v=v2(i),g=d2(),p={};for(const L of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[L]=new zt;const M=new zt;{const Q=new Sn(240,240,104,104);Q.rotateX(-Math.PI/2);const V=Q.attributes.position,mt=new Float32Array(V.count*3),Y=new zt("#ffffff"),x=new zt("#e3edcc"),T=new zt("#f1e7c9"),B=new zt("#d6e3b8"),F=new zt;for(let J=0;J<V.count;J++){const Mt=V.getX(J),Et=V.getZ(J);V.setY(J,As(Mt,Et));const Ut=.5+.5*Math.sin(Mt*.085+1.3)*Math.cos(Et*.072-.6),Gt=.5+.5*Math.sin(Mt*.17-Et*.13+.9),jt=.5+.5*Math.cos(Mt*.055+Et*.09+2.2);F.copy(Y).lerp(x,ii(Ut*.7,0,1)),F.lerp(T,ii(jt*.3,0,.35)),F.lerp(B,ii((Gt-.45)*.6,0,.35)),mt[J*3]=F.r,mt[J*3+1]=F.g,mt[J*3+2]=F.b}Q.setAttribute("color",new He(mt,3)),Q.computeVertexNormals(),n.grass.repeat.set(44,44),s.grassGround.map=n.grass;const k=new gt(Q,s.grassGround);k.receiveShadow=!0,k.matrixAutoUpdate=!1,i.add(k)}const w=_2(i,s);function _(L,G){let Q={dist:1/0,halfWidth:1,surface:"grass",name:""};for(const V of w){const mt=V.width*.5,Y=V.samples;for(let x=0;x<Y.length-1;x++){const{d2:T,t:B}=h2(L,G,Y[x][0],Y[x][1],Y[x+1][0],Y[x+1][1]),F=Math.sqrt(T)-mt*(1-.06*B);F<Q.dist&&(Q={dist:F,halfWidth:mt,surface:V.surface,name:V.name})}}return Q}const E={scene:i,batch:r,mats:s,tex:n,heightAt:As,isFreeGround:(L,G,Q=.6)=>!(Math.hypot(L,G)>33.5||L>-11.2-Q&&L<-1.3+Q&&G>-.5-Q&&G<8.9+Q||Math.hypot(L-ae.POND.x,G-ae.POND.z)<5.5+Q||_(L,G).dist<.1+Q||L>1.9-Q&&L<9.1+Q&&G>-11.8-Q&&G<-5.2+Q||L>3.4-Q&&L<7.4+Q&&G>.5-Q&&G<3.2+Q||L>-14.2-Q&&L<-7.1+Q&&G>-14.2-Q&&G<-8.2+Q)},A=qv(E);$v(E),Yv(E),Zv(E),Kv(E),Jv(E),jv(E),Qv(E),t2(E),e2(E),n2(E);const C=ae.FIELD;for(let L=0;L<3;L++)for(let G=0;G<3;G++){const Q=C.xs[G],V=C.zs[L],mt=C.frameSize/2;for(const[Y,x,T,B]of[[C.frameSize+.16,.2,0,mt],[C.frameSize+.16,.2,0,-mt],[.2,C.frameSize+.16,mt,0],[.2,C.frameSize+.16,-mt,0]])q(r,s.wood,Y,.28,x,Q+T,.14,V+B,{uv:[2.4,.3]});for(const Y of[-1,1])for(const x of[-1,1])q(r,s.woodDark,.22,.42,.22,Q+Y*mt,.21,V+x*mt,{uv:[.25,.45]})}r.build(i);const U=c2(s,n,ae.INTERIOR);i.add(U.group);let S=!1,b=!0;const P={x:ae.POND.x,z:ae.POND.z,r:ae.POND.r},X=new Il;let tt,ct;{const L=P,G=56,Q=[],V=[];for(let kt=0;kt<=G;kt++){const ne=kt/G*tn,xe=L.r*la(ne),ve=xe+.03,de=xe+1.05+.22*Math.sin(ne*9+.6)+.12*Math.sin(ne*4);if(Q.push(Math.cos(ne)*ve,.028,Math.sin(ne)*ve,Math.cos(ne)*de,.036,Math.sin(ne)*de),kt<G){const ie=kt*2;V.push(ie,ie+1,ie+2,ie+1,ie+3,ie+2)}}const mt=new Be;mt.setAttribute("position",new Ae(Q,3)),mt.setIndex(V),mt.computeVertexNormals();const Y=new gt(mt,s.pondShore);Y.receiveShadow=!0,Y.renderOrder=0,i.add(Y);const x=new Ir(L.r,64).toNonIndexed(),T=x.attributes.position;for(let kt=0;kt<T.count;kt++){const ne=T.getX(kt),xe=T.getY(kt),ve=Math.atan2(xe,ne),de=la(ve);T.setXY(kt,ne*de,xe*de)}x.computeVertexNormals(),ct={uTime:{value:0},uDeep:{value:new zt("#2f6b7a")},uShallow:{value:new zt("#74aaa4")},uSkyColor:{value:new zt("#4a8fdf").lerp(new zt("#c8e4fa"),.55)},uHorizon:{value:new zt("#c8e4fa")},uSunColor:{value:new zt("#fff6e4")},uSunDir:{value:new N(.4,.7,.5).normalize()},uNight:{value:0}};const B=new Ri({uniforms:ct,transparent:!0,depthWrite:!1,vertexShader:`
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
      `});tt=new gt(x,B),tt.rotation.x=-Math.PI/2,tt.position.set(L.x,.075,L.z),tt.renderOrder=2,i.add(tt);const F=ss(60606);for(let kt=0;kt<22;kt++){const ne=F()*tn;if(Math.abs(Math.atan2(Math.sin(ne-2.98),Math.cos(ne-2.98)))<.4)continue;const ve=L.r*la(ne)+(F()*1.1-.1),de=.2+F()*.42;mn(X,[s.rock,s.rockLight,s.rockDark][Math.floor(F()*3)],de,L.x+Math.cos(ne)*ve,.08+de*.25,L.z+Math.sin(ne)*ve,{detail:0,sy:.55+F()*.25,sx:.9+F()*.4,ry:F()*6,sz:.9})}for(const kt of[.35,1.55,2.45,-2.55,-1.9,-.75]){const ne=L.r*la(kt)-.25,xe=L.x+Math.cos(kt)*ne,ve=L.z+Math.sin(kt)*ne;for(let de=0;de<8;de++){const ie=F()*tn,De=F()*.42,_e=.9+F()*.75,je=xe+Math.cos(ie)*De,Wn=ve+Math.sin(ie)*De;he(X,s.reed,.022,.038,_e,je,.05+_e/2,Wn,{rz:(F()-.5)*.2,rx:(F()-.5)*.16,seg:5}),ln(X,s.reed,.075,.6,je+(F()-.5)*.15,.38,Wn+(F()-.5)*.15,{rz:(F()-.5)*.75,rx:(F()-.5)*.5,seg:4}),de<3&&(he(X,s.cattail,.065,.065,.3,je,.08+_e+.02,Wn,{rz:(F()-.5)*.1,seg:6}),he(X,s.cattail,.012,.012,.18,je,.08+_e+.26,Wn,{seg:4}))}}const k=[[-1.1,.9,.36],[.5,1.6,.3],[-1.9,-.3,.32],[1.2,.2,.27],[.2,-1.7,.34],[-.2,2.2,.25],[2.35,-.65,.28],[-2.1,1.3,.24]];for(const[kt,ne,xe]of k)he(X,s.lilyPad,xe,xe,.028,L.x+kt,.105,L.z+ne,{seg:12}),xe>.27&&(mn(X,F()<.5?s.lotusPink:s.lotusWhite,.1,L.x+kt+.06,.15,L.z+ne-.04,{detail:1,sy:.75}),zn(X,s.blossomYellow,.045,L.x+kt+.06,.21,L.z+ne-.04,{ws:6,hs:4}));const J=15.45,Mt=1.65,Et=-.62,Ut=Math.cos(Et),Gt=Math.sin(Et),jt=(kt,ne)=>[J+kt*Ut+ne*Gt,Mt-kt*Gt+ne*Ut],Vt=(kt,ne,xe,ve,de,ie,De,_e={})=>{const[je,Wn]=jt(de,De);q(X,kt,ne,xe,ve,je,ie,Wn,{ry:Et,..._e})};Vt(s.boat,2.7,.13,.72,0,.11,0,{uv:[2.4,.7]});for(const kt of[-1,1])Vt(s.boat,2.85,.42,.09,0,.29,kt*.47,{rx:-kt*.28,uv:[2.5,.4]}),Vt(s.boatTrim,2.88,.075,.1,0,.49,kt*.55,{rx:-kt*.28});Vt(s.boat,.12,.42,1.02,-1.38,.29,0);{const[kt,ne]=jt(1.48,0);ln(X,s.boat,.5,.72,kt,.3,ne,{rz:-Math.PI/2,ry:Et,sx:.5,sy:1,sz:1.08,uv:[1,1]});const[xe,ve]=jt(1.48,0);q(X,s.boatTrim,.07,.07,.9,xe,.48,ve,{ry:Et})}for(const kt of[-.55,.35])Vt(s.boatTrim,.26,.06,.92,kt,.39,0,{uv:[.3,.9]});Vt(s.wood,2.15,.055,.055,.05,.51,.22,{ry:0,rz:.02});{const[kt,ne]=jt(1.02,.34);q(X,s.wood,.58,.035,.2,kt,.5,ne,{ry:Et+.18,uv:[.5,.2]})}Vt(s.blossomWhite,.42,.08,.48,-.3,.37,0,{ry:0,uv:[.4,.4]})}X.build(i);const et={x:ae.WINDMILL.x,z:ae.WINDMILL.z,rotor:null,speed:.42};{const L=new me;L.position.set(et.x,6.32,et.z+1.02);const G=s.woodDark,Q=s.woodCream;s.whiteCloth||s.woodCream;const V=new gt(new ye(.3,.34,.42,12),G);V.rotation.x=Math.PI/2,V.castShadow=!0,L.add(V);const mt=new gt(new te(.19,10,7),s.brass);mt.position.z=.24,L.add(mt);const Y=new Nn({color:15984592,roughness:.95,side:ke});for(let x=0;x<4;x++){const T=new me;T.rotation.z=x*Math.PI/2;const B=new gt(new dn(.13,4.5,.11),Q);B.position.y=2.2,B.castShadow=!0,T.add(B);const F=new gt(new dn(.95,2.95,.045),Y);F.position.set(.56,2.88,.02),F.castShadow=!0,T.add(F);for(const k of[1.45,2.45,3.45,4.3]){const J=new gt(new dn(1.1,.07,.07),s.wood);J.position.set(.52,k,.05),T.add(J)}L.add(T)}i.add(L),et.rotor=L}const at=[];{const L=ss(4747);for(let G=0;G<7;G++){const Q=new fn({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),V=new gt(new ai(.3,1),Q);V.userData={age:G/7*6.2,life:6.2,phase:L()*6.28,drift:.22+L()*.2,baseScale:.7+L()*.5},V.frustumCulled=!1,i.add(V),at.push(V)}}const ot=new me;let rt=null;{ot.position.copy(A.catSpot);const L=new Nn({color:14257994,roughness:.85}),G=new Nn({color:16115405,roughness:.9}),Q=new Nn({color:3943973,roughness:.8}),V=new gt(new te(1,12,9),L);V.scale.set(.25,.23,.38),V.position.set(0,.22,0),ot.add(V);const mt=new gt(new te(1,10,7),G);mt.scale.set(.17,.19,.2),mt.position.set(0,.25,.22),ot.add(mt);const Y=new gt(new te(.19,12,9),L);Y.position.set(0,.47,.27),ot.add(Y);const x=new gt(new te(1,9,7),G);x.scale.set(.1,.075,.085),x.position.set(0,.42,.42),ot.add(x);const T=new gt(new te(.032,6,5),Q);T.position.set(0,.44,.495),ot.add(T);for(const k of[-1,1]){const J=new gt(new En(.07,.13,5),L);J.position.set(k*.105,.64,.25),J.rotation.z=-k*.18,ot.add(J);const Mt=new gt(new te(.027,6,5),Q);Mt.position.set(k*.075,.5,.43),ot.add(Mt);const Et=new gt(new te(1,8,6),G);Et.scale.set(.07,.055,.1),Et.position.set(k*.12,.06,.3),ot.add(Et)}rt=new me,rt.position.set(.08,.13,-.32);const B=new gt(new ye(.045,.06,.62,7),L);B.position.set(.2,.17,-.14),B.rotation.set(.9,0,-.85),rt.add(B);const F=new gt(new te(.07,7,6),G);F.position.set(.43,.34,-.38),rt.add(F),ot.add(rt),ot.traverse(k=>{k.isMesh&&(k.castShadow=!0,k.receiveShadow=!0)}),ot.rotation.y=.45,i.add(ot)}const Pt=[];{const L=[[2.6,-5.2],[-1.4,9.6],[8.4,-3.6],[-12.8,5.4],[10.7,.1],[4,10.2]],G=[15971149,16183519,14711381,15846485,10405864,15971149];for(let Q=0;Q<L.length;Q++){const V=new me,mt=new fn({color:G[Q],side:ke,toneMapped:!1}),Y=new Ir(.12,5),x=new me,T=new me,B=new gt(Y,mt);B.rotation.x=-Math.PI/2,B.position.z=0,B.scale.set(1,1.45,1);const F=new gt(Y,mt);F.rotation.x=-Math.PI/2,F.scale.set(1,1.45,1),x.add(B),T.add(F),V.add(x,T),V.userData={wl:x,wr:T,ax:L[Q][0],az:L[Q][1],phase:Q*1.71,i:Q},V.visible=!1,i.add(V),Pt.push(V)}}const I=[];{const L=new fn({color:3753795,side:ke,toneMapped:!0}),G=new Sn(.42,.14);for(let Q=0;Q<6;Q++){const V=new me,mt=new gt(G,L);mt.position.x=-.2;const Y=new gt(G,L);Y.position.x=.2,mt.rotation.x=-Math.PI/2,Y.rotation.x=-Math.PI/2,V.add(mt,Y),V.userData={wl:mt,wr:Y,radius:20+Q*4.5,height:17+Q%3*3.2,speed:.1+Q%4*.025,phase:Q*1.3,cx:-4+Q%3*8,cz:-8-Q%2*10},i.add(V),I.push(V)}}const st={points:null,bases:[],mat:null};{const G=ss(1212),Q=new Float32Array(330);for(let mt=0;mt<110;mt++){const Y=G()*tn,x=2+Math.sqrt(G())*20,T=Math.cos(Y)*x,B=Math.sin(Y)*x,F=.5+G()*3.4;st.bases.push([T,F,B,G()*tn,.5+G()*.8]),Q.set([T,F,B],mt*3)}const V=new Be;V.setAttribute("position",new He(Q,3)),st.mat=new Ra({map:n.glow,size:.11,sizeAttenuation:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:Ma,color:16773316,fog:!1,toneMapped:!1}),st.points=new Al(V,st.mat),st.points.frustumCulled=!1,i.add(st.points)}const bt={points:null,bases:[],mat:null};{const G=ss(3434),Q=new Float32Array(126);for(let mt=0;mt<42;mt++){const Y=G()*tn,x=4+Math.sqrt(G())*24;let T=Math.cos(Y)*x,B=Math.sin(Y)*x;if(G()<.35){const k=G()*tn,J=4.6+G()*4.5;T=ae.POND.x+Math.cos(k)*J,B=ae.POND.z+Math.sin(k)*J}const F=.5+G()*2.6;bt.bases.push([T,F,B,G()*tn,.7+G()*1.1,.2+G()*.35]),Q.set([T,F,B],mt*3)}const V=new Be;V.setAttribute("position",new He(Q,3)),bt.mat=new Ra({map:n.glow,size:.5,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ma,color:16769162,fog:!1,toneMapped:!1}),bt.points=new Al(V,bt.mat),bt.points.frustumCulled=!1,i.add(bt.points)}const $t=[],Zt=(()=>{const L=new ai(.09,0),G=new fn({color:16777215,toneMapped:!1}),Q=new Ko(L,G,72);Q.instanceMatrix.setUsage(Du),Q.frustumCulled=!1;const V=new be().makeScale(0,0,0),mt=new zt(1,1,1);for(let Y=0;Y<72;Y++)Q.setMatrixAt(Y,V),Q.setColorAt(Y,mt),$t.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:.1,gravity:9});return Q.instanceColor.needsUpdate=!0,i.add(Q),Q})(),Xt=new be,nt=new Jn,ht=new N,Ct=new N,Ot=new zt;let Wt=0;function le(L,G,Q,V,mt,Y,x,T,B,F){let k=0;for(;$t[Wt].active&&k++<72;)Wt=(Wt+1)%72;const J=$t[Wt];J.active=!0,J.x=L,J.y=G,J.z=Q,J.vx=V,J.vy=mt,J.vz=Y,J.life=B,J.maxLife=B,J.size=T,J.gravity=F,Zt.setColorAt(Wt,Ot.set(x)),Zt.instanceColor.needsUpdate=!0,Wt=(Wt+1)%72}const Me={soil:["#6e4d35","#87613f","#553a27","#9a7450"],water:["#8fc6d8","#6db0cb","#c3e6ef","#5a9fbe"],harvest:["#f5cf72","#f7e2a1","#eab458","#fff2c9"],leaf:["#7ca653","#98bd68","#5f9147"],dust:["#d9c9ab","#c5b696","#e8dcc4"],magic:["#f3cf76","#fff2c0","#efb35a"]};function z(L,G,Q,V,mt={}){const Y=Me[L]||Me.soil,x={soil:{n:10,speed:1.5,up:2.1,size:.095,life:.55,gravity:10},water:{n:14,speed:1.15,up:2.3,size:.075,life:.68,gravity:8},harvest:{n:16,speed:1.9,up:2.9,size:.085,life:.9,gravity:4.2},leaf:{n:9,speed:1.2,up:1.7,size:.1,life:1,gravity:2.4},dust:{n:3,speed:.5,up:.5,size:.085,life:.55,gravity:.6},magic:{n:12,speed:1.3,up:2.2,size:.07,life:1.1,gravity:1.2}}[L]||{},T=mt.n??x.n??8;for(let B=0;B<T;B++){const F=Math.random()*tn,k=(x.speed||1)*(.35+Math.random()*.8);le(G+(Math.random()-.5)*(mt.spread??.5),Q+Math.random()*.1,V+(Math.random()-.5)*(mt.spread??.5),Math.cos(F)*k,(x.up||2)*(.5+Math.random()*.75),Math.sin(F)*k,Y[Math.floor(Math.random()*Y.length)],(x.size||.08)*(.65+Math.random()*.8),(x.life||.6)*(.7+Math.random()*.55),x.gravity??8)}}const wt={value:0},xt={boxes:[{minX:-11,maxX:-1.4,minZ:-.35,maxZ:8.95,pad:.12},{minX:1.9,maxX:9.2,minZ:-11.9,maxZ:-4.9,pad:.25},{minX:3.3,maxX:7.4,minZ:.5,maxZ:3.1,pad:.3},{minX:-14.3,maxX:-6.9,minZ:-14.3,maxZ:-8,pad:.3},{minX:.35,maxX:1.15,minZ:-5.95,maxZ:-5.15,pad:.2}],circles:[[ae.WELL.x,ae.WELL.z,1.45],[ae.WINDMILL.x,ae.WINDMILL.z,2.1],[2.08,5.62,.35],[2.82,4.15,.3],[7.5,1.85,.8],[9.8,-1.35,1],[-1.25,9.15,.85],[-5.8,-8.15,1.5],[4.18,-5.15,.4],[6.95,-5.2,.4],[-11.65,.35,.45]]};for(const[L,G,Q]of E.heroTrees)xt.circles.push([L,G,.7+Q*.45]);function dt(L,G,Q=0){if(Math.hypot(L,G)>33.2||Math.hypot(L-P.x,G-P.z)<5.6+Q)return!1;for(const mt of xt.boxes)if(L>mt.minX-Q&&L<mt.maxX+Q&&G>mt.minZ-Q&&G<mt.maxZ+Q)return!1;for(const[mt,Y,x]of xt.circles)if((L-mt)**2+(G-Y)**2<(x+.15+Q)**2)return!1;return!(_(L,G).dist<.12+Q)}function pt(L){return L.onBeforeCompile=G=>{G.uniforms.uWindTime=wt,G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float windPhase = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.8;
            float windAmt = sin(uWindTime * 1.55 + windPhase) + 0.45 * sin(uWindTime * 3.25 + windPhase * 1.6);
            float windBend = uv.y * uv.y;
            transformed.x += windAmt * 0.07 * windBend;
            transformed.z += windAmt * 0.035 * windBend;
          #endif
        `)},L.customProgramCacheKey=()=>"refarm-wind",L}{const L=ss(5150);{const Q=new Sn(.68,.56);Q.translate(0,.28,0);const V=Q.clone();V.rotateY(Math.PI/2);const mt=Nr([Q,V],!1),Y=pt(new Pa({map:n.tuft,alphaTest:.42,side:ke})),x=e.tufts??820,T=new Ko(mt,Y,x),B=new qe,F=new zt;let k=0,J=0;for(;k<x&&J++<x*14;){const Mt=L()*tn,Et=Math.sqrt(L())*33,Ut=Math.cos(Mt)*Et,Gt=Math.sin(Mt)*Et;if(!dt(Ut,Gt,.02))continue;const jt=As(Ut,Gt);B.position.set(Ut,jt+.01,Gt),B.rotation.set(0,L()*tn,0);const Vt=.62+L()*.72;B.scale.set(Vt,Vt*(.8+L()*.35),Vt),B.updateMatrix(),T.setMatrixAt(k,B.matrix);const kt=.78+L()*.28;F.setRGB(kt*(.94+L()*.08),kt,kt*(.86+L()*.1)),T.setColorAt(k,F),k++}T.count=k,T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),T.frustumCulled=!1,T.receiveShadow=!1,T.castShadow=!1,i.add(T)}const G=[["flowerWhite",n.flowerWhite,e.flowers??64],["flowerYellow",n.flowerYellow,e.flowers??64],["flowerPink",n.flowerPink,e.flowers??52],["flowerLilac",n.flowerLilac,e.flowers??44]];for(const[Q,V,mt]of G){const Y=new Sn(.5,.64);Y.translate(0,.32,0);const x=Y.clone();x.rotateY(Math.PI/2);const T=Nr([Y,x],!1),B=pt(new Pa({map:V,alphaTest:.4,side:ke})),F=new Ko(T,B,mt),k=new qe,J=new zt;let Mt=0,Et=0;for(;Mt<mt&&Et++<mt*24;){const Ut=L()*tn,Gt=Math.sqrt(L())*32,jt=Math.cos(Ut)*Gt,Vt=Math.sin(Ut)*Gt;if(!dt(jt,Vt,.15))continue;k.position.set(jt,As(jt,Vt)+.015,Vt),k.rotation.set(0,L()*tn,0);const kt=.7+L()*.5;k.scale.set(kt,kt,kt),k.updateMatrix(),F.setMatrixAt(Mt,k.matrix);const ne=.9+L()*.15;J.setRGB(ne,ne,ne),F.setColorAt(Mt,J),Mt++}F.count=Mt,F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),F.frustumCulled=!1,i.add(F)}}const Dt=o2(),Tt={wheat:Uc("wheat"),carrot:Uc("carrot"),pumpkin:Uc("pumpkin")},It={};for(const L of Object.keys(Tt))It[L]=new z0({map:Tt[L],transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const ce=[Fc(1),Fc(2),Fc(3)],oe=new Sn(2.14,2.14).rotateX(-Math.PI/2),R=(()=>{const L=new Sn(2.16,2.16,10,10);L.rotateX(-Math.PI/2);const G=L.attributes.position;for(let Q=0;Q<G.count;Q++){const V=G.getX(Q),mt=G.getZ(Q),x=.028*Math.abs(Math.sin((mt+1.08)/2.16*Math.PI*4))+.012*Math.sin(V*3.1+mt*2.3)*Math.cos(mt*2.7);G.setY(Q,x-.02)}return L.computeVertexNormals(),L})(),y=new zt("#ffffff"),W=new zt("#82766c"),it=[],_t=ss(8080);for(let L=0;L<3;L++)for(let G=0;G<3;G++){const Q=L*3+G,V=C.xs[G],mt=C.zs[L],Y=new me;Y.position.set(V,0,mt);const x=new me,T=new gt(oe,s.wildGround);T.position.y=.105,T.receiveShadow=!0,x.add(T);const B=new gt(ce[Q%3],s.wildPlant);B.position.y=.1,B.rotation.y=_t()*tn,B.castShadow=!1,B.receiveShadow=!0,x.add(B),Y.add(x);const F=s.soilBase.clone(),k=new gt(R,F);k.position.y=.105,k.receiveShadow=!0,k.castShadow=!1,k.visible=!1,Y.add(k);const J=new me;J.position.y=.1;const Mt={};for(const Ut of["wheat","carrot","pumpkin"])Mt[Ut]=Dt[Ut].map((Gt,jt)=>{const Vt=new gt(Gt,s.crop);return Vt.position.y=.04,Vt.visible=!1,Vt.castShadow=!0,Vt.receiveShadow=!1,Vt.frustumCulled=!0,J.add(Vt),Vt});J.visible=!1,Y.add(J),i.add(Y);const Et=new Qd(It.wheat);Et.position.set(V,zc.wheat+.5,mt),Et.scale.set(.62,.62,1),Et.visible=!1,Et.renderOrder=8,i.add(Et),it.push({id:Q,col:G,row:L,x:V,z:mt,group:Y,wildGroup:x,soilMesh:k,soilMat:F,cropGroup:J,cropMeshes:Mt,sprite:Et,state:"wild",crop:null,progress:0,moisture:0,popT:0,wet:0,visibleStage:-1,visibleCrop:null,readyPulse:0})}const ut=(()=>{const L=document.createElement("canvas");L.width=256,L.height=256;const G=L.getContext("2d");G.clearRect(0,0,256,256),G.strokeStyle="rgba(255,244,214,0.98)",G.lineWidth=10,G.shadowColor="rgba(255,206,110,0.95)",G.shadowBlur=20,G.beginPath(),G.roundRect(16,16,224,224,42),G.stroke(),G.strokeStyle="#f3c766",G.lineWidth=4,G.beginPath(),G.roundRect(28,28,200,200,32),G.stroke(),G.fillStyle="#fff6dc";for(const[V,mt]of[[28,28],[228,28],[28,228],[228,228]])G.beginPath(),G.arc(V,mt,7,0,tn),G.fill();const Q=new tu(L);return Q.colorSpace=bn,Q})(),Kt=new fn({map:ut,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}),Z=new gt(new Sn(3.12,3.12),Kt);Z.rotation.x=-Math.PI/2,Z.position.y=.06,Z.visible=!1,Z.renderOrder=4,i.add(Z);function lt(L,G=!1){const Q=L.state==="wild";L.wildGroup.visible=Q,L.soilMesh.visible=!Q;const V=!Q&&!!L.crop;L.cropGroup.visible=V;let mt=0;V&&(mt=L.progress>=1?2:L.progress>=.34?1:0);for(const Y of["wheat","carrot","pumpkin"])L.cropMeshes[Y].forEach((x,T)=>{x.visible=V&&L.crop===Y&&T===mt});V?(L.sprite.material=It[L.crop],L.sprite.visible=L.progress>=1,L.sprite.position.set(L.x,zc[L.crop]+.48,L.z)):L.sprite.visible=!1,L.visibleStage=mt,L.visibleCrop=L.crop,G&&(L.popT=1)}o.boxes.push({minX:2,maxX:9,minZ:-11.85,maxZ:-5.58},{minX:1.12,maxX:4.08,minZ:-6.75,maxZ:-4.15},{minX:-14.05,maxX:-7.22,minZ:-14.05,maxZ:-8.42},{minX:-16.35,maxX:-13.15,minZ:-13.8,maxZ:-10.8},{minX:3.62,maxX:7.22,minZ:.82,maxZ:2.62},{minX:-12.08,maxX:-11.68,minZ:-.82,maxZ:9.45},{minX:-12.08,maxX:-1.6,minZ:-.82,maxZ:-.46}),o.circles.push({x:ae.WELL.x,z:ae.WELL.z,r:1.22},{x:ae.WINDMILL.x,z:ae.WINDMILL.z,r:1.95},{x:P.x,z:P.z,r:P.r*1.085+.05},{x:2.08,z:5.62,r:.28},{x:2.82,z:4.15,r:.22},{x:7.5,z:1.85,r:.72},{x:9.8,z:-1.35,r:.85},{x:-1.25,z:9.15,r:.65},{x:.75,z:-5.55,r:.58},{x:-5.8,z:-8.15,r:1.3},{x:4.18,z:-5.15,r:.32},{x:6.95,z:-5.2,r:.3},{x:-11.65,z:.35,r:.36});for(const[L,G,Q]of E.heroTrees)o.circles.push({x:L,z:G,r:.5+Q*.3});const K=new Nn({vertexColors:!0,roughness:.84,metalness:0}),H=ss(77221),$=[];for(let L=0;L<kn.length;L++){const G=kn[L],Q=new gt(y2(G),K);Q.castShadow=!0,Q.receiveShadow=!1;const V=new me;V.add(Q);const mt=L/kn.length*tn+.6,Y=Math.min(G.zone.r*.5,.85)*(.4+H()*.5),x=G.type==="duck",T={def:G,group:V,mesh:Q,x:G.zone.x+Math.cos(mt)*Y,z:G.zone.z+Math.sin(mt)*Y,y:0,yaw:mt+1.2,targetYaw:0,tx:0,tz:0,wait:.3+H()*2.2,moving:!1,walkT:H()*6,speed:G.type==="chicken"?.58:G.type==="sheep"?.4:.3,phase:H()*tn,peck:0,hop:0,ready:!1,markerH:G.type==="sheep"?1.45:x?.98:1.16};if(x)T.x=G.zone.x+Math.cos(mt)*Y*.6,T.z=G.zone.z+Math.sin(mt)*Y*.6,T.y=.075;else{const B={x:T.x,z:T.z};Ce(B,.32),T.x=B.x,T.z=B.z,T.y=As(T.x,T.z)}T.tx=T.x,T.tz=T.z,V.position.set(T.x,T.y,T.z),V.rotation.y=T.yaw,i.add(V),$.push(T)}function ft(L){const G=L.def.zone,Q=L.def.type==="duck";for(let V=0;V<10;V++){const mt=H()*tn,Y=Math.sqrt(H())*G.r,x=G.x+Math.cos(mt)*Y,T=G.z+Math.sin(mt)*Y;if(Q){const F=Math.atan2(G.z-P.z,G.x-P.x)+(H()-.5)*1.15,k=P.r*(.59+H()*.18);L.tx=P.x+Math.cos(F)*k,L.tz=P.z+Math.sin(F)*k;return}else{if(Math.hypot(x-P.x,T-P.z)<P.r+.5)continue;const B={x,z:T};if(Ce(B,.34),Math.hypot(B.x-x,B.z-T)<.22){L.tx=B.x,L.tz=B.z;return}}}L.tx=L.def.zone.x,L.tz=L.def.zone.z}for(const L of $)L.tx=L.x,L.tz=L.z,ft(L);const vt=new Ko(new ai(.095,0),new fn({color:16777215,toneMapped:!1,transparent:!0,opacity:.95}),$.length);vt.instanceMatrix.setUsage(Du),vt.frustumCulled=!1;const yt={egg:16770723,wool:14479359,feather:14286816};for(let L=0;L<$.length;L++)vt.setColorAt(L,Ot.set(yt[$[L].def.product]||16777215));vt.instanceColor&&(vt.instanceColor.needsUpdate=!0),i.add(vt);const Yt=new be,O=new Jn,At=new Rn,Rt=new N,Jt=new N;function Lt(L,G){for(const Q of $)if(Q.def.id===L){Q.ready=!!G;return}}function St(L){for(const G of $)if(G.def.id===L){G.hop=.52,G.wait=Math.min(G.wait,.45),G.moving=!1;return}}function se(L,G){for(let Q=0;Q<$.length;Q++){const V=$[Q],mt=V.def.type==="duck";if(L>0){if(V.hop>0&&(V.hop=Math.max(0,V.hop-L)),V.peck>0&&(V.peck=Math.max(0,V.peck-L)),V.wait>0)V.wait=Math.max(0,V.wait-L),V.moving=!1;else{const J=V.tx-V.x,Mt=V.tz-V.z,Et=Math.hypot(J,Mt);if(Et<.1)V.moving=!1,V.wait=1.2+H()*3.2,H()<.64&&(V.peck=.65+H()*.55),ft(V);else{const Ut=V.speed*(mt?.86+.18*Math.sin(G*.7+V.phase):1),Gt=Math.min(Et,Ut*L);V.x+=J/Et*Gt,V.z+=Mt/Et*Gt,V.targetYaw=Math.atan2(J,Mt),V.moving=!0,V.walkT+=L*(mt?3.2:6.2+Ut*3)}}for(let J=0;J<$.length;J++){if(Q===J)continue;const Mt=$[J],Et=V.x-Mt.x,Ut=V.z-Mt.z,Gt=Math.hypot(Et,Ut);if(Gt>1e-4&&Gt<.58){const jt=(.58-Gt)*(mt?.25:.55)*Math.min(1,L*9);V.x+=Et/Gt*jt,V.z+=Ut/Gt*jt}}if(mt){const J=V.x-P.x,Mt=V.z-P.z,Et=Math.hypot(J,Mt)||1e-4,Ut=P.r*.56,Gt=P.r*.82,jt=ii(Et,Ut,Gt);jt!==Et&&(V.x=P.x+J/Et*jt,V.z=P.z+Mt/Et*jt),V.y=.075}else{const J={x:V.x,z:V.z};Ce(J,.3),V.x=J.x,V.z=J.z,V.y=As(V.x,V.z)}V.moving&&(V.yaw+=l2(V.yaw,V.targetYaw)*(1-Math.exp(-6*L)))}const Y=V.hop>0?1-V.hop/.52:1,x=V.hop>0?Math.sin(Y*Math.PI)*.24:0,T=V.hop>0?Math.sin(Y*Math.PI*2)*.055:0;let B=0,F=0,k=0;if(mt)B=Math.sin(G*1.9+V.phase)*.014,F=Math.sin(G*1.25+V.phase)*.035,k=Math.sin(G*1.55+V.phase*1.3)*.05,V.moving&&(k+=Math.sin(V.walkT)*.035,B+=Math.abs(Math.sin(V.walkT*1.2))*.012);else if(B=Math.abs(Math.sin(G*1.8+V.phase))*.006,V.moving)B+=Math.abs(Math.sin(V.walkT))*.035,k+=Math.sin(V.walkT)*(V.def.type==="sheep"?.035:.075),F+=Math.sin(V.walkT)*.02;else if(V.peck>0){const J=Math.abs(Math.sin(V.peck*12))*.36;F+=J,B-=J*.05}if(V.group.position.set(V.x,V.y+x,V.z),V.group.rotation.y=V.yaw,V.mesh.position.y=B,V.mesh.rotation.x=F+T,V.mesh.rotation.z=k,V.ready){const J=1+Math.sin(G*3.1+V.phase)*.13;Rt.set(V.x,V.y+V.markerH+Math.sin(G*2.2+V.phase)*.055+x*.35,V.z),Jt.setScalar(J),O.setFromEuler(At.set(0,G*1.2+V.phase,0)),Yt.compose(Rt,O,Jt),vt.setMatrixAt(Q,Yt)}else Yt.makeScale(0,0,0),vt.setMatrixAt(Q,Yt)}vt.instanceMatrix.needsUpdate=!0}function ue(L,G,Q){const V=ii(L.x,Q.minX,Q.maxX),mt=ii(L.z,Q.minZ,Q.maxZ),Y=L.x-V,x=L.z-mt,T=Y*Y+x*x;if(T>=G*G)return!1;if(T>1e-8){const B=Math.sqrt(T),F=G-B;L.x+=Y/B*F,L.z+=x/B*F}else{const B=L.x-Q.minX,F=Q.maxX-L.x,k=L.z-Q.minZ,J=Q.maxZ-L.z,Mt=Math.min(B,F,k,J);Mt===B?L.x=Q.minX-G:Mt===F?L.x=Q.maxX+G:Mt===k?L.z=Q.minZ-G:L.z=Q.maxZ+G}return!0}function Ce(L,G){if(S){const Y=ae.INTERIOR;let x=!1;L.x<Y.minX+G&&(L.x=Y.minX+G,x=!0),L.x>Y.maxX-G&&(L.x=Y.maxX-G,x=!0),L.z<Y.minZ+G&&(L.z=Y.minZ+G,x=!0),L.z>Y.maxZ-G&&(L.z=Y.maxZ-G,x=!0);for(const T of Y.colliders)ue(L,G,T)&&(x=!0);return x}const Q=ae.BOUNDARY_RADIUS,V=Math.hypot(L.x,L.z);if(V>Q){const Y=Q/V;return L.x*=Y,L.z*=Y,!0}let mt=!1;for(const Y of o.boxes){const x=ii(L.x,Y.minX,Y.maxX),T=ii(L.z,Y.minZ,Y.maxZ);let B=L.x-x,F=L.z-T;const k=B*B+F*F;if(k<G*G)if(mt=!0,k>1e-8){const J=Math.sqrt(k),Mt=G-J;L.x+=B/J*Mt,L.z+=F/J*Mt}else{const J=L.x-Y.minX,Mt=Y.maxX-L.x,Et=L.z-Y.minZ,Ut=Y.maxZ-L.z,Gt=Math.min(J,Mt,Et,Ut);Gt===J?L.x=Y.minX-G:Gt===Mt?L.x=Y.maxX+G:Gt===Et?L.z=Y.minZ-G:L.z=Y.maxZ+G}}for(const Y of o.circles){const x=L.x-Y.x,T=L.z-Y.z,B=Y.r+G,F=x*x+T*T;if(F<B*B){mt=!0;const k=Math.sqrt(F)||1e-4,J=B-k;L.x+=x/k*J,L.z+=T/k*J}}return mt}function Ee(L,G){if(S||L>3.6&&L<7.4&&G>-6.5&&G<-4.75)return"wood";for(const V of it)if(Math.abs(L-V.x)<C.frameSize/2+.05&&Math.abs(G-V.z)<C.frameSize/2+.05)return"soil";const Q=_(L,G);return Q.dist<.08?Q.surface:Math.hypot(L-P.x,G-P.z)<P.r+1.15?"sand":"grass"}function Qn(L){const G=(L%24+24)%24;let Q=0;for(;Q<g.length-2&&G>=g[Q+1].hour;)Q++;const V=g[Q],mt=g[Q+1],Y=ii((G-V.hour)/(mt.hour-V.hour),0,1);for(const J of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[J].copy(V[J]).lerp(mt[J],Y);const x={};for(const J of["sunI","hemiI","ambI","exposure","night","glow"])x[J]=$h(V[J],mt[J],Y);const T=p2(G);d.uniforms.topColor.value.copy(p.top),d.uniforms.horizonColor.value.copy(p.horizon),d.uniforms.bottomColor.value.copy(p.bottom),d.uniforms.sunColor.value.copy(p.sun),d.uniforms.sunDir.value.copy(T),d.uniforms.glow.value=x.glow,l.position.copy(T).multiplyScalar(56),l.color.copy(p.sun);const B=S?.12:1;l.intensity=x.sunI*B,a.color.copy(p.hemiSky),a.groundColor.copy(p.hemiGround),a.intensity=x.hemiI*(S?.42:1),c.color.copy(p.amb),c.intensity=x.ambI*(S?.35:1),i.fog.color.copy(p.fog),i.fog.density=S?.001:.0052+x.night*.0013,t.toneMappingExposure=x.exposure+(S?.08:0),s.glass.emissiveIntensity=x.night*1.9,s.lantern.emissiveIntensity=.2+x.night*2.6,h.intensity=x.night*24,f.intensity=x.night*16,i.environmentIntensity=.55*(1-x.night*.62)*(S?.3:1),v.mat.color.setRGB(1,1,1).lerp(new zt("#5f7097"),x.night*.9),m.starMat.opacity=wr(.45,.95,x.night)*.95,m.moonMat.opacity=wr(.35,.85,x.night);const F=tt.material.uniforms;F.uTime.value=Vn,F.uDeep.value.copy(new zt("#2f6b7a")).lerp(new zt("#12283a"),x.night*.85),F.uShallow.value.copy(new zt("#74aaa4")).lerp(new zt("#27445a"),x.night*.85),M.copy(p.top).lerp(p.horizon,.55),F.uSkyColor.value.copy(M),F.uHorizon.value.copy(p.horizon),F.uSunColor.value.copy(p.sun),F.uSunDir.value.copy(T),F.uNight.value=x.night,tt.material.needsUpdate=!1;const k=wr(.35,.95,x.night);return bt.mat.opacity=k*.95,st.mat.opacity=.55*(1-x.night*.75),U.setAmbient(x.night),U.setRadio(b),Ii=x.night,vs=x.night,ui=G,{night:x.night,hour:G,sunDir:T}}let Vn=0,vs=0,ui=9,Ii=0,_s=-1;new zt;function Eo(L,G,Q){Vn=G,S&&U.update(G),wt.value=G,et.rotor&&(et.rotor.rotation.z=-G*et.speed);for(const Y of v.clouds)Y.mesh.position.x+=Y.speed*L,Y.mesh.position.x>150&&(Y.mesh.position.x=-150);for(const Y of it){if(Y.state!=="wild"){const T=wr(.06,.55,Y.moisture);Y.wet=u2(Y.wet,T,5,L),Y.soilMat.color.copy(y).lerp(W,Y.wet),Y.soilMat.roughness=$h(.96,.54,Y.wet)}else Y.wet=0;if(Y.crop){Y.popT>0&&(Y.popT=Math.max(0,Y.popT-L*3.1));const T=Y.popT>0?1+Math.sin((1-Y.popT)*Math.PI)*.15:1;if(Y.cropGroup.scale.setScalar(T),Y.cropGroup.rotation.z=Math.sin(G*1.25+Y.id*1.7)*.011,Y.cropGroup.rotation.x=Math.cos(G*1.05+Y.id*.9)*.007,Y.progress>=1){Y.sprite.position.y=zc[Y.crop]+.48+Math.sin(G*2.1+Y.id)*.065;const B=.62+Math.sin(G*2.6+Y.id)*.025;Y.sprite.scale.set(B,B,1)}}((Y.crop?Y.progress>=1?2:Y.progress>=.34?1:0:0)!==Y.visibleStage||Y.crop!==Y.visibleCrop)&&lt(Y,!0)}if(_s>=0&&it[_s]){const Y=it[_s];Z.visible=!0,Z.position.set(Y.x,.065,Y.z),Kt.opacity=.72+Math.sin(G*4.2)*.18}else Z.visible=!1;if(tt.material.uniforms.uTime.value=G,Q)for(const Y of at){const x=Y.userData;x.age+=L,x.age>x.life&&(x.age-=x.life);const T=x.age/x.life,B=A.smokeOrigin.y+T*4.2,F=A.smokeOrigin.x+T*1.5+Math.sin(T*5+x.phase)*.28*T,k=A.smokeOrigin.z-T*.8+Math.cos(T*4+x.phase)*.22*T;Y.position.set(F,B,k);const J=(.35+T*1.7)*x.baseScale;Y.scale.setScalar(J),Y.material.opacity=Math.sin(Math.min(1,T*6)*Math.PI*.5)*(1-T)*.34*(1-Ii*.35),Y.material.color.setRGB(1-Ii*.35,1-Ii*.32,1-Ii*.24),Y.rotation.y=T*1.5+x.phase}rt&&(rt.rotation.z=Math.sin(G*1.7)*.18+Math.sin(G*.5)*.06),ot.position.y=A.catSpot.y+Math.sin(G*1.5)*.004,se(L,G);const V=vs<.5;for(const Y of Pt){if(Y.visible=V,!V)continue;const x=Y.userData,T=G*.42+x.phase,B=x.ax+Math.sin(T*1.15)*2.3+Math.sin(T*2.7)*.45,F=x.az+Math.cos(T*.93+1.2)*1.9+Math.sin(T*2.2)*.4,k=.9+Math.sin(T*2.5+x.i)*.32+.15;Y.position.set(B,k,F),Y.rotation.y=Math.sin(T*2.1)*.8;const J=.25+Math.sin(G*18+x.i*1.7)*.9;x.wl.rotation.z=J,x.wr.rotation.z=-J}const mt=vs<.6;for(const Y of I){if(Y.visible=mt,!mt)continue;const x=Y.userData,T=G*x.speed+x.phase;Y.position.set(x.cx+Math.cos(T)*x.radius,x.height+Math.sin(T*2.3)*1.4,x.cz+Math.sin(T)*x.radius*.75),Y.rotation.y=-T;const B=Math.sin(G*6.5+x.phase*2)*.45;x.wl.rotation.z=B,x.wr.rotation.z=-B}if(st.points){const Y=st.points.geometry.attributes.position;for(let x=0;x<st.bases.length;x++){const T=st.bases[x];Y.array[x*3]=T[0]+Math.sin(G*.25*T[4]+T[3])*.9+Math.sin(G*.7+x)*.1,Y.array[x*3+1]=T[1]+Math.sin(G*.5*T[4]+T[3]*2)*.45,Y.array[x*3+2]=T[2]+Math.cos(G*.22*T[4]+T[3])*.9}Y.needsUpdate=!0}if(bt.points){const Y=bt.points.geometry.attributes.position;for(let x=0;x<bt.bases.length;x++){const T=bt.bases[x];Y.array[x*3]=T[0]+Math.sin(G*.35*T[4]+T[3])*.95,Y.array[x*3+1]=T[1]+Math.sin(G*.62*T[4]+T[3]*1.7)*.42,Y.array[x*3+2]=T[2]+Math.cos(G*.31*T[4]+T[3]*.8)*.95}Y.needsUpdate=!0}for(let Y=0;Y<$t.length;Y++){const x=$t[Y];if(!x.active){Xt.makeScale(0,0,0),Zt.setMatrixAt(Y,Xt);continue}if(x.life-=L,x.life<=0){x.active=!1,Xt.makeScale(0,0,0),Zt.setMatrixAt(Y,Xt);continue}x.vy-=x.gravity*L,x.x+=x.vx*L,x.y+=x.vy*L,x.z+=x.vz*L,x.y<.04&&(x.y=.04,x.vy*=-.28,x.vx*=.55,x.vz*=.55);const T=x.life/x.maxLife,B=x.size*(.35+.65*Math.sqrt(T))*(10/7);ht.set(x.x,x.y,x.z),Ct.setScalar(B),Xt.compose(ht,nt,Ct),Zt.setMatrixAt(Y,Xt)}Zt.instanceMatrix.needsUpdate=!0}function Js(L,G=null){let Q=null;if(S){for(const V of ae.INTERIOR.spots){const mt=Math.hypot(L.x-V.x,L.z-V.z);mt<=V.radius&&(!Q||mt<Q.score)&&(Q={type:"interior",spot:V,dist:mt,score:mt})}return Q}for(const V of it){const mt=Math.hypot(L.x-V.x,L.z-V.z);mt<=3&&(!Q||mt<Q.dist)&&(Q={type:"plot",plot:V,dist:mt,score:mt})}for(const V of ae.STATIONS){const mt=Math.hypot(L.x-V.x,L.z-V.z);if(mt<=V.radius){const Y=mt-.35-(G===V.id?.95:0);(!Q||Y<Q.score)&&(Q={type:"station",station:V,dist:mt,score:Y})}}for(const V of $){const mt=Math.hypot(L.x-V.x,L.z-V.z),Y=V.def.type==="duck"?3:2.25;if(mt<=Y){const x=mt-.5;(!Q||x<Q.score)&&(Q={type:"animal",animal:V,dist:mt,score:x})}}return Q}function To(L){_s=L}function js(L){S=!!L,U.group.visible=S,!S&&Z&&(Z.visible=!1),U.setRadio(b),Qn(ui)}function Ao(L){b=!!L,U.setRadio(b)}function Co(L,G){return S?ae.INTERIOR.floorY:As(L,G)}return{tex:n,mats:s,paths:w,plots:it,colliders:o,stations:ae.STATIONS,pond:P,sun:l,hemi:a,sky:d,water:tt,pitcher:null,heightAt:Co,nearestPath:_,surfaceAt:Ee,resolve:Ce,isFreeScatter:dt,applyTime:Qn,update:Eo,refreshPlot:lt,findFocus:Js,setHoveredPlot:To,burst:z,selector:Z,setInterior:js,setRadio:Ao,interior:U,get inside(){return S},windmill:et,cottage:A,get nightFactor(){return vs},get hourState(){return ui},get smoke(){return at},animals:$,setAnimalReady:Lt,hopAnimal:St}}const ua=(i,t,e)=>Math.max(t,Math.min(e,i)),Bt=(i,t)=>i+Math.random()*(t-i),xi=i=>440*Math.pow(2,(i-69)/12),Yh=[[48,52,55,60,64,67],[45,48,52,57,60,64],[41,48,53,57,60,64],[43,47,50,55,59,62]],w2=[1,3,2,4,3,2,5,4],Zh=[72,74,76,79,81,84,86];class b2{constructor(){this.ctx=null,this.started=!1,this.enabled=!0,this.musicEnabled=!0,this.master=null,this.sfxBus=null,this.musicBus=null,this.ambientBus=null,this.noiseBuffer=null,this.brownBuffer=null,this.pluckCache=new Map,this.musicTimer=null,this.nextNoteTime=0,this.beat=0,this.windGain=null,this.pondGain=null,this.pondSearch=0,this.ambientState={hour:9,pondDist:30},this.birdTimer=3,this.cricketTimer=1,this.frogTimer=4,this.stepSide=1}async start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch(r){console.warn("ReFarm: Web Audio unavailable",r);return}const e=this.ctx;this.started=!0;const n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=24,n.ratio.value=3,n.attack.value=.004,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=this.enabled?.86:1e-4,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicEnabled?.4:1e-4;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3400,s.Q.value=.4,this.musicBus.connect(s),s.connect(this.master),this.ambientBus=e.createGain(),this.ambientBus.gain.value=.7,this.ambientBus.connect(this.master),this.noiseBuffer=this.makeNoise(2.2,"white"),this.brownBuffer=this.makeNoise(3.5,"brown"),this.buildAmbience(),this.nextNoteTime=e.currentTime+.35,this.musicTimer=setInterval(()=>this.scheduleMusic(),90),e.state==="suspended"&&await e.resume().catch(()=>{})}resume(){this.ctx&&this.ctx.state==="suspended"&&this.enabled&&this.ctx.resume().catch(()=>{})}setEnabled(t){if(this.enabled=!!t,!this.master)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.enabled?.86:1e-4,e,.04),this.enabled&&this.resume()}setMusicEnabled(t){if(this.musicEnabled=!!t,!this.musicBus)return;const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(this.musicEnabled?.4:1e-4,e,.12),this.musicEnabled&&this.nextNoteTime<e&&(this.nextNoteTime=e+.2)}makeNoise(t,e="white"){const n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0);if(e==="brown"){let a=0;for(let c=0;c<s;c++){const l=Math.random()*2-1;a=(a+.02*l)/1.02,o[c]=a*3.2}}else for(let a=0;a<s;a++)o[a]=Math.random()*2-1;return r}panner(t=0){const e=this.ctx;if(e.createStereoPanner){const n=e.createStereoPanner();return n.pan.value=ua(t,-1,1),n}return e.createGain()}tone({type:t="sine",f0:e=440,f1:n=null,dur:s=.2,gain:r=.1,attack:o=.005,pan:a=0,when:c=0,bus:l=null,curve:u="exp"}){if(!this.started)return;const h=this.ctx,f=h.currentTime+c,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(20,e),f),n!==null&&(u==="exp"?d.frequency.exponentialRampToValueAtTime(Math.max(20,n),f+s):d.frequency.linearRampToValueAtTime(Math.max(20,n),f+s));const m=h.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),f+Math.max(.002,o)),m.gain.exponentialRampToValueAtTime(1e-4,f+s);const v=this.panner(a);d.connect(m),m.connect(v),v.connect(l||this.sfxBus),d.start(f),d.stop(f+s+.03),d.onended=()=>{try{d.disconnect(),m.disconnect(),v.disconnect()}catch{}}}noise({dur:t=.15,gain:e=.1,attack:n=.005,type:s="bandpass",freq:r=900,q:o=.9,freqEnd:a=null,pan:c=0,when:l=0,offset:u=null,rate:h=1,bus:f=null,buffer:d=null}){if(!this.started)return;const m=this.ctx,v=m.currentTime+l,g=m.createBufferSource(),p=d||this.noiseBuffer;g.buffer=p,g.playbackRate.value=h;const M=u!==null?u:Math.random()*Math.max(.01,p.duration-t*h-.05),w=m.createBiquadFilter();w.type=s,w.frequency.setValueAtTime(r,v),a!==null&&w.frequency.exponentialRampToValueAtTime(Math.max(30,a),v+t),w.Q.value=o;const _=m.createGain();_.gain.setValueAtTime(1e-4,v),_.gain.exponentialRampToValueAtTime(Math.max(3e-4,e),v+Math.max(.002,n)),_.gain.exponentialRampToValueAtTime(1e-4,v+t);const E=this.panner(c);g.connect(w),w.connect(_),_.connect(E),E.connect(f||this.sfxBus),g.start(v,M,t*h+.08),g.stop(v+t+.05),g.onended=()=>{try{g.disconnect(),w.disconnect(),_.disconnect(),E.disconnect()}catch{}}}footstep(t="grass",e=!1){if(!this.started||!this.enabled)return;const n=e?1:0,s=Bt(.88,1.12)*(e?1.22:.92);this.stepSide*=-1;const r=this.stepSide*.18,o=.004,a=r,c={grass:.11,dirt:.17,soil:.16,gravel:.1,wood:.15,stone:.1,sand:.1}[t]??.12;switch(this.tone({type:"sine",f0:Bt(74,92)+n*6,f1:Bt(38,48),dur:.12,gain:c*s,attack:.006,pan:a*.4,when:o}),t){case"grass":{this.noise({dur:.2,gain:.1*s,attack:.012,type:"bandpass",freq:Bt(950,1350),freqEnd:Bt(600,850),q:.55,pan:a,when:o}),this.noise({dur:.12,gain:.038*s,attack:.008,type:"highpass",freq:Bt(2800,3800),q:.4,pan:a*.8,when:o+.012}),e&&this.noise({dur:.1,gain:.05*s,attack:.01,type:"bandpass",freq:Bt(1700,2300),q:.7,pan:-a*.5,when:o+.045});break}case"dirt":case"soil":{const l=t==="soil"?520:760;this.noise({dur:t==="soil"?.2:.17,gain:.135*s,attack:.006,type:"lowpass",freq:Bt(l,l+230),freqEnd:l*.55,q:1.1,pan:a,when:o}),this.noise({dur:.09,gain:.062*s,attack:.004,type:"bandpass",freq:Bt(1900,2600),freqEnd:Bt(1100,1500),q:.9,pan:a*.7,when:o+.008});for(let u=0;u<(e?3:2);u++)this.noise({dur:Bt(.022,.04),gain:Bt(.028,.052)*s,attack:.002,type:"bandpass",freq:Bt(2400,4600),q:1.6,pan:Bt(-.35,.35),when:o+Bt(.025,.085)});t==="soil"&&this.noise({dur:.16,gain:.035*s,attack:.03,type:"bandpass",freq:320,q:.8,pan:a,when:o+.03});break}case"gravel":{this.noise({dur:.09,gain:.08*s,attack:.005,type:"bandpass",freq:Bt(1e3,1400),freqEnd:550,q:.7,pan:a,when:o});const l=e?4:3;for(let u=0;u<l;u++)this.noise({dur:Bt(.018,.035),gain:Bt(.04,.075)*s,attack:.0015,type:"bandpass",freq:Bt(2200,4400),q:2.4,pan:Bt(-.4,.4),when:o+Bt(0,.075)});break}case"wood":{this.tone({type:"triangle",f0:Bt(150,185),f1:Bt(112,130),dur:.1,gain:.12*s,attack:.004,pan:a*.5,when:o}),this.tone({type:"sine",f0:Bt(320,390),f1:300,dur:.07,gain:.035*s,attack:.003,pan:a*.5,when:o}),this.noise({dur:.055,gain:.085*s,attack:.002,type:"bandpass",freq:Bt(620,900),q:1.4,pan:a,when:o}),this.noise({dur:.14,gain:.022*s,attack:.02,type:"bandpass",freq:Bt(1300,1900),q:1.2,pan:-a*.4,when:o+.02});break}case"stone":{this.noise({dur:.045,gain:.09*s,attack:.002,type:"bandpass",freq:Bt(1500,2300),q:1.8,pan:a,when:o}),this.noise({dur:.11,gain:.05*s,attack:.004,type:"lowpass",freq:700,q:.8,pan:a*.5,when:o});break}default:this.noise({dur:.16,gain:.1*s,attack:.01,type:"bandpass",freq:Bt(700,1e3),q:.6,pan:a,when:o})}}hoe(){if(!(!this.started||!this.enabled)){this.tone({type:"sine",f0:96,f1:42,dur:.17,gain:.3,attack:.004}),this.noise({dur:.15,gain:.21,attack:.004,type:"lowpass",freq:1100,freqEnd:380,q:.9,when:.008}),this.noise({dur:.075,gain:.09,attack:.004,type:"bandpass",freq:2500,freqEnd:1200,q:.8,when:.02});for(let t=0;t<3;t++)this.noise({dur:Bt(.025,.045),gain:Bt(.035,.065),attack:.002,type:"bandpass",freq:Bt(1800,3800),q:1.8,pan:Bt(-.3,.3),when:Bt(.07,.17)});this.tone({type:"triangle",f0:520,f1:300,dur:.06,gain:.03,when:.005,pan:-.15})}}plant(){!this.started||!this.enabled||(this.noise({dur:.12,gain:.075,attack:.01,type:"bandpass",freq:700,freqEnd:1500,q:.8}),this.tone({type:"sine",f0:330,f1:560,dur:.1,gain:.075,attack:.006,when:.045}),this.tone({type:"sine",f0:720,f1:900,dur:.07,gain:.028,attack:.005,when:.08}))}water(){if(!(!this.started||!this.enabled)){this.noise({dur:.62,gain:.145,attack:.07,type:"bandpass",freq:1450,freqEnd:900,q:.75}),this.noise({dur:.58,gain:.06,attack:.08,type:"highpass",freq:3600,q:.5,when:.02});for(let t=0;t<7;t++){const e=Bt(.06,.58);this.tone({type:"sine",f0:Bt(600,1e3),f1:Bt(1200,1900),dur:Bt(.035,.07),gain:Bt(.022,.05),attack:.005,when:e,pan:Bt(-.35,.35)})}}}refill(){if(!(!this.started||!this.enabled)){this.noise({dur:.55,gain:.12,attack:.08,type:"bandpass",freq:520,freqEnd:820,q:1.2});for(let t=0;t<6;t++)this.tone({type:"sine",f0:Bt(280,420),f1:Bt(620,900),dur:Bt(.06,.12),gain:Bt(.035,.065),attack:.01,when:Bt(.05,.5),pan:Bt(-.25,.25)})}}fishingCast(){!this.started||!this.enabled||(this.noise({dur:.34,gain:.09,attack:.03,type:"bandpass",freq:480,freqEnd:2200,q:1.1}),this.tone({type:"sine",f0:520,f1:900,dur:.12,gain:.025,attack:.01,pan:.2}))}splash(t=1){if(!this.started||!this.enabled)return;const e=ua(t,.4,2.2);this.noise({dur:.34*e,gain:.14*e,attack:.006,type:"bandpass",freq:1500,freqEnd:420,q:.7}),this.noise({dur:.22*e,gain:.06*e,attack:.015,type:"highpass",freq:2800,q:.5,when:.025}),this.tone({type:"sine",f0:330,f1:110,dur:.2*e,gain:.12*e,attack:.004});for(let n=0;n<4;n++)this.tone({type:"sine",f0:Bt(500,900),f1:Bt(1100,1600),dur:Bt(.03,.065),gain:Bt(.02,.045),attack:.004,when:Bt(.03,.3*e),pan:Bt(-.35,.35)})}fishBite(){!this.started||!this.enabled||(this.splash(.55),this.tone({type:"triangle",f0:880,f1:1320,dur:.1,gain:.085,attack:.004,when:.02,pan:.15}),this.tone({type:"triangle",f0:1175,f1:1568,dur:.12,gain:.07,attack:.004,when:.13,pan:.15}))}fishCatch(t="Common"){if(!this.started||!this.enabled)return;this.splash(1.25);const e=t==="Rare"||t==="Legendary";(t==="Legendary"?[60,64,67,72,76,79,84]:e?[64,67,72,76,79]:[67,72,76]).forEach((s,r)=>{const o=xi(s),a=.12+r*.085;this.tone({type:"triangle",f0:o,dur:.55,gain:e?.095:.08,attack:.006,when:a,pan:r%2?.18:-.18}),this.tone({type:"sine",f0:o*2,dur:.36,gain:e?.035:.024,attack:.005,when:a,pan:r%2?.18:-.18})})}fishMiss(){!this.started||!this.enabled||(this.tone({type:"sine",f0:330,f1:196,dur:.22,gain:.065,attack:.01}),this.noise({dur:.2,gain:.04,attack:.02,type:"bandpass",freq:700,freqEnd:380,q:.8}))}door(){!this.started||!this.enabled||(this.noise({dur:.28,gain:.09,attack:.03,type:"bandpass",freq:340,freqEnd:210,q:2.2}),this.tone({type:"triangle",f0:150,f1:96,dur:.24,gain:.075,attack:.02}),this.tone({type:"sine",f0:640,f1:430,dur:.08,gain:.03,attack:.01,when:.24}))}radio(t=!0){!this.started||!this.enabled||(this.tone({type:"triangle",f0:520,f1:360,dur:.05,gain:.055,attack:.003}),t&&(this.noise({dur:.18,gain:.035,attack:.02,type:"bandpass",freq:2100,q:.9,when:.04}),[67,72,76,79].forEach((e,n)=>{this.tone({type:"sine",f0:xi(e),dur:.46,gain:.05,attack:.02,when:.12+n*.11,pan:-.15+n*.1})})))}hearth(){if(!(!this.started||!this.enabled)){for(let t=0;t<5;t++)this.noise({dur:Bt(.03,.07),gain:Bt(.035,.07),attack:.003,type:"bandpass",freq:Bt(900,2800),q:1.6,when:Bt(0,.35),pan:Bt(-.3,.3)});this.tone({type:"sine",f0:180,f1:110,dur:.34,gain:.04,attack:.08,when:.04})}}tea(){!this.started||!this.enabled||(this.noise({dur:.42,gain:.075,attack:.06,type:"bandpass",freq:620,freqEnd:980,q:1.4}),this.tone({type:"sine",f0:660,f1:560,dur:.32,gain:.045,attack:.03,when:.18}),this.tone({type:"sine",f0:990,dur:.36,gain:.03,attack:.02,when:.28}))}harvest(t="wheat"){if(!this.started||!this.enabled)return;this.noise({dur:.18,gain:.115,attack:.015,type:"bandpass",freq:1500,freqEnd:900,q:.7}),this.noise({dur:.11,gain:.05,attack:.01,type:"highpass",freq:3200,q:.5,when:.03}),(t==="pumpkin"?[67,71,74,79]:t==="carrot"?[72,76,79]:[69,72,76]).forEach((n,s)=>{const r=xi(n),o=.08+s*.075;this.tone({type:"sine",f0:r,dur:.42,gain:.11,attack:.006,when:o,pan:(s-1)*.22}),this.tone({type:"triangle",f0:r*2,dur:.22,gain:.035,attack:.004,when:o,pan:(s-1)*.22})})}coins(t=1){if(!this.started||!this.enabled)return;const e=Math.min(8,Math.max(1,t));for(let n=0;n<e;n++){const s=n*.055+Bt(0,.012),r=n%2===0?1318.5:1568;this.tone({type:"triangle",f0:r,f1:r*1.003,dur:.2,gain:.075,attack:.003,when:s,pan:Bt(-.35,.35)}),this.tone({type:"sine",f0:r*1.5,dur:.12,gain:.03,attack:.002,when:s,pan:Bt(-.3,.3)})}}purchase(){!this.started||!this.enabled||(this.noise({dur:.13,gain:.055,attack:.02,type:"bandpass",freq:1300,q:.8}),this.tone({type:"sine",f0:784,dur:.22,gain:.085,attack:.005,when:.02}),this.tone({type:"sine",f0:1046.5,dur:.3,gain:.075,attack:.005,when:.1}))}uiClick(){!this.started||!this.enabled||this.tone({type:"sine",f0:660,f1:780,dur:.055,gain:.055,attack:.003})}uiOpen(){!this.started||!this.enabled||(this.tone({type:"sine",f0:420,f1:640,dur:.14,gain:.055,attack:.01}),this.tone({type:"sine",f0:640,f1:840,dur:.16,gain:.04,attack:.01,when:.07}))}nope(){!this.started||!this.enabled||this.tone({type:"triangle",f0:220,f1:170,dur:.14,gain:.07,attack:.008})}step(){!this.started||!this.enabled||(this.noise({dur:.07,gain:.06,attack:.004,type:"bandpass",freq:500,freqEnd:340,q:.8}),this.tone({type:"sine",f0:120,f1:70,dur:.08,gain:.055,attack:.004}))}questDone(){!this.started||!this.enabled||[72,76,79].forEach((t,e)=>{this.tone({type:"sine",f0:xi(t),dur:.5,gain:.09,attack:.006,when:e*.1}),this.tone({type:"triangle",f0:xi(t+12),dur:.3,gain:.025,attack:.004,when:e*.1})})}levelUp(){!this.started||!this.enabled||[60,64,67,72,76].forEach((t,e)=>{const n=xi(t),s=e*.11;this.tone({type:"triangle",f0:n,dur:.7,gain:.1,attack:.008,when:s,pan:(e-2)*.16}),this.tone({type:"sine",f0:n*2,dur:.5,gain:.04,attack:.006,when:s,pan:(e-2)*.16})})}buildAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.brownBuffer,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.5,this.windGain=t.createGain(),this.windGain.gain.value=.11,e.connect(n),n.connect(this.windGain),this.windGain.connect(this.ambientBus);const s=t.createOscillator();s.frequency.value=.09;const r=t.createGain();r.gain.value=.045,s.connect(r),r.connect(this.windGain.gain),s.start(),e.start();const o=t.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1600,a.Q.value=.55;const c=t.createGain();c.gain.value=.014,o.connect(a),a.connect(c),c.connect(this.ambientBus);const l=t.createOscillator();l.frequency.value=.13;const u=t.createGain();u.gain.value=.009,l.connect(u),u.connect(c.gain),l.start(),o.start();const h=t.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=620,f.Q.value=.7,this.pondGain=t.createGain(),this.pondGain.gain.value=0,h.connect(f),f.connect(this.pondGain),this.pondGain.connect(this.ambientBus);const d=t.createOscillator();d.frequency.value=.24;const m=t.createGain();m.gain.value=.03,d.connect(m),m.connect(this.pondGain.gain),d.start(),h.start()}chirpBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.05,n=2+Math.floor(Math.random()*4),s=Bt(2100,3400),r=Bt(-.75,.75),o=this.panner(r);o.connect(this.ambientBus);for(let a=0;a<n;a++){const c=e+a*Bt(.085,.14),l=t.createOscillator();l.type="sine";const u=s*Bt(.9,1.25);l.frequency.setValueAtTime(u,c),l.frequency.exponentialRampToValueAtTime(u*Bt(1.18,1.55),c+.035),l.frequency.exponentialRampToValueAtTime(u*Bt(.9,1.05),c+.08);const h=t.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Bt(.016,.036),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+Bt(.07,.11)),l.connect(h),h.connect(o),l.start(c),l.stop(c+.14)}setTimeout(()=>{try{o.disconnect()}catch{}},1400)}cricketBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.03,n=Bt(-.15,.15)+(Math.random()<.4?Bt(-.5,.5):0),s=this.panner(n);s.connect(this.ambientBus);const r=Bt(4050,4550),o=4+Math.floor(Math.random()*4);for(let a=0;a<o;a++){const c=e+a*.052,l=t.createOscillator();l.type="triangle",l.frequency.value=r;const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(.018,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+.036),l.connect(u),u.connect(s),l.start(c),l.stop(c+.06)}setTimeout(()=>{try{s.disconnect()}catch{}},900)}frogCall(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=Bt(.15,.65),n=this.panner(e);n.connect(this.ambientBus);const s=t.currentTime+.04;for(let r=0;r<2;r++){const o=t.createOscillator();o.type="sawtooth";const a=s+r*.24;o.frequency.setValueAtTime(Bt(105,130),a),o.frequency.linearRampToValueAtTime(Bt(150,178),a+.1);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=3;const l=t.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.035,a+.03),l.gain.exponentialRampToValueAtTime(1e-4,a+.16),o.connect(c),c.connect(l),l.connect(n),o.start(a),o.stop(a+.2)}setTimeout(()=>{try{n.disconnect()}catch{}},1e3)}update(t,e={}){if(!this.started)return;e.hour!==void 0&&(this.ambientState.hour=e.hour),e.pondDist!==void 0&&(this.ambientState.pondDist=e.pondDist);const{hour:n,pondDist:s}=this.ambientState,r=n>=20.5||n<5.2,o=n>=18.5&&n<20.5;if(this.pondGain){const a=ua(1-(s-5)/15,0,1);this.pondGain.gain.setTargetAtTime(a*.17,this.ctx.currentTime,.4)}this.windGain&&this.windGain.gain.setTargetAtTime(r?.075:.105,this.ctx.currentTime,.8),!r&&!o?(this.birdTimer-=t,this.birdTimer<=0&&(this.birdTimer=Bt(2.4,6.5),this.chirpBurst(),Math.random()<.28&&setTimeout(()=>this.chirpBurst(),Bt(350,800)))):this.birdTimer=Math.max(this.birdTimer,1.5),(r||o)&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=Bt(.55,1.5),this.cricketBurst(),Math.random()<.3&&setTimeout(()=>this.cricketBurst(),Bt(160,380))),this.frogTimer-=t,this.frogTimer<=0&&(this.frogTimer=Bt(4,10),s<19&&this.frogCall()))}makePluck(t){const e=t;if(this.pluckCache.has(e))return this.pluckCache.get(e);const n=this.ctx,s=n.sampleRate,r=xi(t),a=Math.floor(s*2.4),c=Math.max(2,Math.round(s/r)),l=n.createBuffer(1,a,s),u=l.getChannelData(0);let h=0;for(let v=0;v<c;v++){const g=Math.random()*2-1;h=h*.55+g*.45,u[v]=h*.9}const f=.9945-ua((t-48)/48,0,1)*.003,d=Math.pow(f,1/c);for(let v=c+1;v<a;v++)u[v]=d*.5*(u[v-c]+u[v-c-1]);const m=Math.floor(s*.08);for(let v=0;v<m;v++)u[a-1-v]*=v/m;return this.pluckCache.set(e,l),l}playPluck(t,e,n=.2,s=0){const r=this.ctx,o=e,a=r.createBufferSource();a.buffer=this.makePluck(t);const c=r.createGain();c.gain.setValueAtTime(n,o);const l=this.panner(s);a.connect(c),c.connect(l),l.connect(this.musicBus),a.start(o),a.stop(o+2.45),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect()}catch{}}}playPad(t,e){const n=this.ctx,s=n.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.055,e+1.3),s.gain.linearRampToValueAtTime(.04,e+2.6),s.gain.linearRampToValueAtTime(1e-4,e+4.4);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=780,r.Q.value=.4,s.connect(r),r.connect(this.musicBus),[t[1],t[2],t[3]].forEach((a,c)=>{for(const l of[-5,6]){const u=n.createOscillator();u.type="triangle",u.frequency.value=xi(a),u.detune.value=l+c*1.5;const h=n.createGain();h.gain.value=.28,u.connect(h),h.connect(s),u.start(e),u.stop(e+4.6)}});const o=setTimeout(()=>{try{s.disconnect(),r.disconnect()}catch{}},(e-n.currentTime+5)*1e3);o.unref&&o.unref()}goodie(t="egg"){if(!this.started||!this.enabled)return;const e=t==="wool"?60:t==="feather"?76:72;this.noise({dur:.13,gain:.06,attack:.01,type:"bandpass",freq:1250,freqEnd:760,q:.9}),[e,e+4,e+7].forEach((n,s)=>{const r=xi(n);this.tone({type:"sine",f0:r,dur:.36,gain:.085,attack:.006,when:.03+s*.075,pan:(s-1)*.2}),this.tone({type:"triangle",f0:r*2,dur:.16,gain:.024,attack:.006,when:.04+s*.075,pan:(s-1)*.2})})}pet(t="chicken"){!this.started||!this.enabled||(t==="duck"?(this.tone({type:"triangle",f0:520,f1:370,dur:.11,gain:.075,attack:.012}),this.tone({type:"triangle",f0:480,f1:335,dur:.1,gain:.058,attack:.012,when:.13}),this.tone({type:"sine",f0:760,f1:880,dur:.16,gain:.022,attack:.02,when:.27})):t==="sheep"?(this.noise({dur:.3,gain:.045,attack:.04,type:"bandpass",freq:760,freqEnd:520,q:2.2}),this.tone({type:"triangle",f0:270,f1:235,dur:.36,gain:.068,attack:.05,pan:0}),this.tone({type:"sine",f0:540,f1:470,dur:.32,gain:.038,attack:.05,when:.01}),this.tone({type:"sine",f0:790,f1:880,dur:.18,gain:.024,attack:.02,when:.3})):(this.tone({type:"triangle",f0:690,f1:520,dur:.07,gain:.07,attack:.004}),this.tone({type:"triangle",f0:630,f1:500,dur:.08,gain:.056,attack:.004,when:.12}),this.tone({type:"sine",f0:880,f1:1040,dur:.18,gain:.024,attack:.02,when:.24})))}playBass(t,e){const n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.value=xi(t);const r=n.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.17,e+.04),r.gain.exponentialRampToValueAtTime(1e-4,e+1.5),s.connect(r),r.connect(this.musicBus),s.start(e),s.stop(e+1.6),s.onended=()=>{try{s.disconnect(),r.disconnect()}catch{}}}scheduleMusic(){if(!this.ctx||!this.musicEnabled||!this.enabled)return;const t=this.ctx;if(t.state!=="running")return;const e=60/70/2,n=t.currentTime+.3;this.nextNoteTime<t.currentTime-.2&&(this.nextNoteTime=t.currentTime+.08);let s=0;for(;this.nextNoteTime<n&&s++<8;){const r=this.beat,o=Math.floor(r/8)%Yh.length,a=r%8,c=Yh[o],l=this.nextNoteTime;if(a===0&&(this.playPad(c,l),this.playBass(c[0]-12,l),o%2===0&&Math.random()<.85&&(o===0?[76,79,76,72]:o===2?[76,74,72,69]:[72,76,79,81]).forEach((h,f)=>this.playPluck(h,l+(f+1.5)*e,.075,.18+f*.04))),a===4&&this.playBass(c[0],l+.012),a!==7){const u=c[w2[a]%c.length]+12,h=(Math.random()-.5)*.014;if(this.playPluck(u,l+h,a===0||a===4?.16:.12,-.28+a%2*.56),(a===3||a===6)&&Math.random()<.35){const f=Zh[Math.floor(Math.random()*Zh.length)];this.playPluck(f,l+e*.5,.06,Bt(-.4,.4))}}this.nextNoteTime+=e,this.beat++}}}const of=new N(0,1,0),Ze=(i,t={})=>new Nn({color:i,roughness:.58,metalness:.04,flatShading:!0,...t});function Cs(i,t,e,n,s,r=7){const o=new N(...i),a=new N(...t),c=o.distanceTo(a),l=new gt(new ye(n,e,c,r,1),s);return l.position.copy(o).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(of,a.clone().sub(o).normalize()),l}function Kh(i){const t=new me,e=Ze(11960396,{roughness:.55}),n=Ze(8279603,{roughness:.7}),s=Ze(14266492,{roughness:.92}),r=Ze(12107965,{metalness:.55,roughness:.4}),o=Ze(12144444,{roughness:.5}),a=Cs([0,0,.26],[0,0,.04],.035,.033,s,9);t.add(a),t.add(Cs([0,0,.28],[0,0,.24],.04,.04,n,9));const c=new gt(new te(.036,8,6),n);c.position.set(0,0,.285),t.add(c),t.add(Cs([0,0,.05],[0,.014,-.56],.026,.017,e,8)),t.add(Cs([0,.014,-.56],[0,.06,-1.08],.017,.011,e,7)),t.add(Cs([0,.06,-1.08],[0,.15,-1.5],.011,.0055,n,6)),t.add(Cs([0,.14,-1.455],[0,.15,-1.5],.008,.006,o,6));const l=new gt(new ye(.062,.062,.036,12),r);l.rotation.x=Math.PI/2,l.position.set(0,-.075,-.06),t.add(l);const u=new gt(new ye(.045,.045,.042,12),n);u.rotation.x=Math.PI/2,u.position.copy(l.position),t.add(u);const h=Cs([.04,-.075,-.06],[.11,-.12,.02],.012,.012,r,6);t.add(h);const f=new gt(new te(.026,7,5),s);f.position.set(.115,-.125,.03),t.add(f);for(const[_,E,A,C]of[[0,.015,-.56,.035],[0,.06,-1.08,.026],[0,.148,-1.47,.018]]){const U=new gt(new pn(C,.007,5,10),r);U.position.set(_,E,A),U.rotation.y=Math.PI/2,t.add(U)}const d=Ze(15777170,{roughness:.85}),m=Ze(15984332,{roughness:.9}),v=Ze(4419710,{roughness:.9}),g=new gt(new te(.078,9,7),d);g.scale.set(.92,.88,1.18),g.position.set(.005,-.025,.12),t.add(g);const p=new gt(new te(.036,7,5),d);p.scale.set(.9,.8,1.5),p.position.set(-.055,.022,.08),t.add(p);const M=new gt(new ye(.082,.096,.36,9),m);M.rotation.x=Math.PI/2-.08,M.position.set(.02,-.07,.38),t.add(M);const w=new gt(new ye(.088,.09,.07,9),v);if(w.rotation.x=Math.PI/2-.08,w.position.set(.014,-.045,.235),t.add(w),i){const _=new qe;_.position.set(0,.155,-1.51),t.add(_),i.ref=_}return t.traverse(_=>{_.isMesh&&(_.castShadow=!1,_.receiveShadow=!1)}),t}function an(i,t,e,n,s,r,o=1,a=1,c=1,l=12,u=9){const h=new gt(new te(e,l,u),t);return h.position.set(n,s,r),h.scale.set(o,a,c),i.add(h),h}function S2(i){const t=new me,e=Ze(i.color,{roughness:.42,flatShading:!1}),n=Ze(new zt(i.color).lerp(new zt("#fff5dc"),.52),{roughness:.5,flatShading:!1}),s=Ze(new zt(i.color).multiplyScalar(.58),{roughness:.6,flatShading:!1}),r=Ze(new zt(i.color).lerp(new zt("#fff0cf"),.3),{roughness:.55,side:ke,flatShading:!1}),o=Ze(16513004,{roughness:.3}),a=Ze(2039066,{roughness:.3}),c=Ze(15906468,{roughness:.6,flatShading:!1});Ze(16511455,{roughness:.5,flatShading:!1});const l=Ze(14181951,{roughness:.5,flatShading:!1});let u=.86,h=.34,f=.16;i.id==="bluegill"?(u=.62,h=.4,f=.12):i.id==="carp"?(u=1,h=.34,f=.18):i.id==="perch"?(u=.78,h=.3,f=.14):i.id==="koi"?(u=.98,h=.3,f=.16):i.id==="whiskers"&&(u=1.28,h=.36,f=.24),an(t,e,.5,0,0,0,u,h,f,16,12).geometry.scale(1,1,1),an(t,n,.5,-.02,-h*.16,.015,u*.88,h*.6,f*.88,14,9),an(t,e,.5,u*.25,.02,0,u*.38,h*.86,f*.86,12,8);const m=new gt(new En(h*.62,u*.42,4,1,!0),r);m.rotation.z=Math.PI/2,m.rotation.x=Math.PI/4,m.scale.set(.42,1,1),m.position.set(-u*.62,0,0),t.add(m);const v=m.clone();v.rotation.x=-Math.PI/4,v.position.y=.015,t.add(v);const g=new gt(new En(h*.42,h*.8,3),r);if(g.rotation.z=.2,g.scale.set(1.3,1,.14),g.position.set(i.id==="whiskers"?u*.08:-u*.04,h*.68,0),t.add(g),i.id==="whiskers"){const p=g.clone();p.scale.set(.8,.72,.13),p.position.set(-u*.26,h*.58,0),t.add(p)}for(const p of[-1,1]){const M=new gt(new En(h*.26,h*.62,3),r);M.scale.set(.38,1,1),M.position.set(u*.13,-h*.18,p*f*.42),M.rotation.set(p*.65,0,p*.35),t.add(M)}for(const p of[-1,1])an(t,o,1,u*.22,h*.13,p*f*.41,.055,.06,.035,8,6),an(t,a,1,u*.225,h*.13,p*f*.445,.032,.036,.025,8,6);if(i.id==="bluegill"){an(t,s,1,u*.15,.07,f*.36,.09,.1,.03,8,6);for(let p=0;p<3;p++){const M=an(t,s,1,u*(.17-p*.08),-.03,f*.42,.022,.22,.02,8,6);M.rotation.z=-.25}}else if(i.id==="perch"){for(let p=0;p<5;p++){const M=u*(.24-p*.13),w=an(t,s,1,M,.02,0,.035,h*.92,f*.94,9,7);w.rotation.z=-.32}an(t,l,1,u*.14,-h*.12,f*.34,.13,.12,.03,8,6)}else if(i.id==="carp"){for(let p=0;p<6;p++){const M=u*(.1-p*.11);for(let w=-1;w<=1;w++)an(t,n,1,M,w*h*.15,w===0?f*.46:f*.3,.08,.08,.02,7,5)}for(const p of[-1,1]){const M=new gt(new ye(.008,.014,.17,5),s);M.position.set(u*.44,-h*.18,p*.06),M.rotation.z=-.85,M.rotation.x=p*.35,t.add(M)}}else if(i.id==="koi")an(t,l,1,u*.12,h*.16,f*.18,.26,.2,.2,9,7),an(t,l,1,-u*.16,.02,f*.3,.2,.18,.16,9,7),an(t,c,1,-u*.34,h*.1,-f*.22,.14,.15,.14,8,6),an(t,l,1,u*.24,-.03,-f*.22,.11,.12,.1,8,6),m.scale.x=.58,m.position.x=-u*.68,v.scale.x=.58,v.position.x=-u*.68;else if(i.id==="whiskers"){an(t,e,.5,u*.28,-.01,0,u*.4,h*.9,f*1.18,12,9);const p=an(t,s,1,u*.47,-h*.2,0,.055,.028,.12,8,5);p.rotation.z=.1;for(const M of[-1,1])for(let w=0;w<2;w++){const _=new gt(new ye(.006,.014,.42-w*.1,5),s);_.position.set(u*.48,-h*.2-w*.04,M*.12),_.rotation.z=-1.15+w*.15,_.rotation.x=M*(.5+w*.25),t.add(_)}for(let M=0;M<7;M++)an(t,n,1,u*(.16-M*.13),h*(M%2?.14:-.12),f*(M%2?.4:-.4),.06,.05,.025,6,5);an(t,s,1,-u*.2,.08,f*.36,.2,.15,.02,7,5)}return t.traverse(p=>{p.isMesh&&(p.castShadow=!1,p.receiveShadow=!1)}),t.userData.baseScale=i.id==="whiskers"?1.12:i.id==="bluegill"?.9:1,t}function E2(i,t,e){i.add(t);const n={},s=Kh(n);s.position.set(.36,-.36,-.36),s.rotation.set(.26,-.16,.08),s.visible=!1,t.add(s);const r={},o=Kh(r);o.scale.setScalar(.72),o.position.set(-.02,-.34,.24),o.rotation.set(-1,.18,-.16),o.visible=!1,e.add(o);const a=new me,c=new gt(new te(.05,10,7),Ze(14046015,{roughness:.45}));c.scale.set(1,.75,1);const l=new gt(new ye(.046,.032,.055,10),Ze(16314847,{roughness:.5}));l.position.y=-.038;const u=new gt(new ye(.008,.011,.12,6),Ze(3485739,{roughness:.6}));u.position.y=.085;const h=new gt(new te(.016,6,5),Ze(15978342,{roughness:.4}));h.position.y=.15,a.add(c,l,u,h),a.visible=!1,a.traverse(st=>{st.isMesh&&(st.castShadow=!1)}),i.add(a);const f=18,d=new Be;d.setAttribute("position",new He(new Float32Array(f*3),3));const m=new k0({color:16511965,transparent:!0,opacity:.82,depthWrite:!1}),v=new rp(d,m);v.frustumCulled=!1,v.visible=!1,v.renderOrder=5,i.add(v);const g=[],p=new me;i.add(p);for(let st=0;st<8;st++){const bt=new gt(new ru(.78,1,26),new fn({color:15989759,transparent:!0,opacity:0,depthWrite:!1,side:ke}));bt.rotation.x=-Math.PI/2,bt.visible=!1,bt.renderOrder=3,p.add(bt),g.push({mesh:bt,age:0,life:1,radius:1,active:!1})}function M(st,bt,$t=.8,Zt=1.25,Xt=15989759){let nt=g.find(ht=>!ht.active);nt||(nt=g.reduce((ht,Ct)=>ht.age/ht.life>Ct.age/Ct.life?ht:Ct)),nt.active=!0,nt.age=0,nt.life=Zt,nt.radius=$t,nt.mesh.position.set(st,.105,bt),nt.mesh.material.color.set(Xt),nt.mesh.scale.setScalar(.15),nt.mesh.visible=!0}const w=new me;i.add(w);const _=new Map,E={active:!1,mesh:null,t:0,from:new N,baseScale:1,hold:new N},A=new N,C=new N,U=new N,S=new Jn,b=new Jn,P=new Rn;function X(st,bt){s.visible=!!(st&&bt),o.visible=!!(st&&!bt)}function tt(st,bt){const $t=st?n.ref:r.ref;return $t?$t.getWorldPosition(bt):bt.set(0,0,0)}function ct(st,bt,$t,Zt){a.visible=!!Zt,Zt&&a.position.set(st,bt,$t)}function et(st,bt,$t,Zt){const Xt=d.attributes.position;for(let nt=0;nt<f;nt++){const ht=nt/(f-1);A.lerpVectors(st,bt,ht),A.y-=Math.sin(Math.PI*ht)*$t,A.z+=Math.sin(Zt*1.7+ht*5)*.008*Math.sin(Math.PI*ht),Xt.setXYZ(nt,A.x,A.y,A.z)}Xt.needsUpdate=!0,v.visible=!0}function at(){v.visible=!1}function ot(st,bt){const $t=st.id;let Zt=_.get($t);Zt||(Zt=S2(st),Zt.visible=!1,w.add(Zt),_.set($t,Zt)),_.forEach(Xt=>{Xt!==Zt&&(Xt.visible=!1)}),Zt.visible=!0,Zt.scale.setScalar(.001),Zt.quaternion.identity(),E.active=!0,E.mesh=Zt,E.t=0,E.from.copy(bt),E.baseScale=Zt.userData.baseScale||1,Zt.position.copy(bt)}function rt(){E.active=!1,E.mesh&&(E.mesh.visible=!1)}function Pt(st,bt,$t,Zt=0){s.position.y=-.36+Math.sin(bt*1.4)*.006,s.position.x=.36+Math.cos(bt*1.1)*.005,s.rotation.x=.26+Math.sin(bt*1.2)*.012-Zt*.55,o.visible&&(o.rotation.x=-1-Zt*.35),a.visible&&(a.rotation.z=Math.sin(bt*2.2)*.06);for(const Xt of g){if(!Xt.active)continue;Xt.age+=st;const nt=Xt.age/Xt.life;if(nt>=1){Xt.active=!1,Xt.mesh.visible=!1;continue}const ht=.12+nt*Xt.radius;Xt.mesh.scale.set(ht,ht,ht),Xt.mesh.material.opacity=(1-nt)*.55}if(E.active&&E.mesh){E.t+=st;const Xt=E.t,nt=E.mesh;$t.getWorldDirection(A),C.crossVectors(A,of).normalize(),U.copy($t.position).addScaledVector(A,1.35).addScaledVector(C,.26),U.y-=.24,E.hold.copy(U);const ht=S.copy($t.quaternion);if(Xt<.55){const Ct=Math.min(1,Xt/.55),Ot=1-Math.pow(1-Ct,3),Wt=(E.from.x+E.hold.x)*.5,le=(E.from.z+E.hold.z)*.5,Me=Math.max(E.from.y,E.hold.y)+1.15,z=(1-Ot)*(1-Ot),wt=2*(1-Ot)*Ot,xt=Ot*Ot;nt.position.set(z*E.from.x+wt*Wt+xt*E.hold.x,z*E.from.y+wt*Me+xt*E.hold.y,z*E.from.z+wt*le+xt*E.hold.z),P.set(Math.sin(Xt*9)*.5,Xt*5.5,Math.sin(Xt*11)*.7),b.setFromEuler(P),nt.quaternion.slerpQuaternions(b,ht,Ot*Ot);const dt=E.baseScale*(.35+.65*Ot);nt.scale.setScalar(dt)}else if(Xt<1.45){const Ct=(Xt-.55)/.9;nt.position.copy(E.hold),nt.position.y+=Math.sin(Ct*Math.PI*2)*.045+Math.sin(bt*2.3)*.012,nt.position.x+=Math.sin(bt*2.1)*.008,P.set(.08+Math.sin(bt*5.2)*.07,Math.sin(bt*3.4)*.16,Math.sin(bt*7.5)*.16),b.setFromEuler(P),nt.quaternion.copy(ht).multiply(b);const Ot=1+.14*Math.sin(Math.min(1,Ct*2.2)*Math.PI*.5);nt.scale.setScalar(E.baseScale*Ot)}else{const Ct=Math.min(1,(Xt-1.45)/.55);nt.position.copy(E.hold),nt.position.y-=Ct*.55,nt.quaternion.copy(ht),nt.scale.setScalar(E.baseScale*Math.max(.001,1-Ct*Ct)),Ct>=1&&(nt.visible=!1,E.active=!1)}Zt>0&&E.mesh&&a.visible&&(a.position.x+=Math.sin(bt*16)*.004)}}function I(){X(!1,!0),a.visible=!1,v.visible=!1,rt();for(const st of g)st.active=!1,st.mesh.visible=!1}return{fpRod:s,tpRod:o,bobber:a,line:v,ripples:g,setRodVisible:X,getRodTip:tt,setBobber:ct,updateLine:et,hideLine:at,spawnRipple:M,playCatch:ot,hideCatch:rt,update:Pt,reset:I,get catching(){return E.active}}}const ee=(i,t=document)=>t.querySelector(i),Pi=(i,t=document)=>Array.from(t.querySelectorAll(i)),Pe=(i,t,e)=>Math.max(t,Math.min(e,i)),Da=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Jh=i=>String(i).padStart(2,"0"),ds=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Le=(i,t="")=>`<svg${t?` class="${t}"`:""}><use href="#i-${i}"/></svg>`,Ye=(i,t)=>{i&&i.textContent!==String(t)&&(i.textContent=String(t))},jh=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),wn=(i,t,e=-1/0,n=1/0)=>{const s=typeof i=="number"&&Number.isFinite(i)?i:t;return Pe(s,e,n)},au="refarm.save.v1",T2=1/30,af=.46,Qh=["Spring","Late Spring","Early Summer","High Summer","Late Summer","Harvest Time"],t0={hoe:"hoe",water:"water",wheat:"wheat",carrot:"carrot",pumpkin:"pumpkin",fishing:"rod"};Object.fromEntries(qi.map(i=>[i.id,i]));const A2={hoe:"Hoe in hand — till wild soil into soft beds",water:"Watering can — keep thirsty sprouts happy",wheat:"Wheat seeds — golden stalks in no time",carrot:"Carrot seeds — sweet, crunchy and quick to sell",pumpkin:"Pumpkin seeds — slow growers, big rewards",fishing:"Bamboo rod — cast at Willow Pond and watch the bobber"},cf=[{id:"can",name:"Copper Watering Can",desc:"Holds 4 more splashes of water.",icon:"water",maxLevel:2,cost:i=>70+i*50},{id:"boots",name:"Springy Garden Boots",desc:"Walk 15% faster around the farm.",icon:"sparkle",maxLevel:1,cost:()=>55},{id:"basket",name:"Woven Harvest Basket",desc:"Every harvest gives +1 extra crop.",icon:"bag",maxLevel:1,cost:()=>95},{id:"satchel",name:"Forager Satchel",desc:"Animal goodies sell for 30% more coins.",icon:"egg",maxLevel:1,cost:()=>115},{id:"lure",name:"Carved Lucky Lure",desc:"Rare and legendary pond fish are twice as likely to bite.",icon:"fish",maxLevel:1,cost:()=>120}],lf=[{id:"treats",name:"Bag of Farm Treats",icon:"treat",tone:"treat",cost:16,desc:"A crunchy snack that makes every resting friend ready to share right now."},{id:"cozy",name:"Deep Straw Nest",icon:"home",tone:"compost",cost:70,maxLevel:1,upgrade:!0,desc:"Cozy naps help friends share eggs, wool & feathers 30% sooner."}],cu={egg:24,wool:52,feather:32},C2={egg:3,wool:7,feather:2},Ia=["wheat","carrot","pumpkin"],lu=Object.keys(Xi),e0=["Sprouting Farmer","Seed Keeper","Field Tender","Harvest Hand","Meadow Steward","Homestead Heart","Golden Harvester"];function R2(i){return i<=e0.length?e0[Math.max(0,i-1)]:"Country Legend"}function uu(){const i={};return kn.forEach((t,e)=>{i[t.id]=e<3?{ready:!0,t:0}:{ready:!1,t:10+e*4}}),i}function xs(i){return D.animals||(D.animals=uu()),D.animals[i]||(D.animals[i]={ready:!1,t:cu[(kn.find(t=>t.id===i)||{}).product]||24}),D.animals[i]}function P2(i){return(cu[i]||24)*(D.upgrades.cozy?.7:1)}function hu(i){const t=Xi[i]?Xi[i].sell:0;return Math.round(t*(D.upgrades.satchel?1.3:1))}function uf(){for(const i of Ht.animals){const t=xs(i.def.id);Ht.setAnimalReady(i.def.id,!!t.ready)}}const n0=[{type:"till",targets:[2,3],rewards:[12,16],text:i=>`Till ${i} wild beds`},{type:"sow",targets:[3,4],rewards:[16,20],text:i=>`Sow ${i} seeds`},{type:"water",targets:[2,3],rewards:[10,14],text:i=>`Water ${i} beds`},{type:"harvest",targets:[2,3],rewards:[20,26],text:i=>`Harvest ${i} crops`}];function fu(i=D.day){return Qh[Math.floor((i-1)/4)%Qh.length]}function L2(i){return i<5?"Night":i<8?"Morning":i<12?"Late morning":i<15?"Afternoon":i<18?"Golden afternoon":i<20?"Dusk":"Night"}function Ua(i){if(i<=1)return[{id:"d1-till",type:"till",target:2,reward:12,label:"Till 2 wild beds",claimed:!1},{id:"d1-sow",type:"sow",target:3,reward:16,label:"Sow 3 seeds",claimed:!1},{id:"d1-harvest",type:"harvest",target:1,reward:20,label:"Harvest your first crop",claimed:!1}];let t=i*2654435761>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=n0.slice(),s=[];for(;s.length<3&&n.length;)s.push(n.splice(Math.floor(e()*n.length),1)[0]);s.some(o=>o.type==="harvest")||(s[2]=n0.find(o=>o.type==="harvest"));const r=i>3?Math.min(8,Math.floor(i/2)):0;return s.map((o,a)=>{const c=Math.floor(e()*o.targets.length),l=o.targets[c];return{id:`d${i}-${o.type}-${a}`,type:o.type,target:l,reward:o.rewards[c]+r,label:o.text(l),claimed:!1}})}function Na(i){return 36+(i-1)*28}function ps(){return 8+4*(D.upgrades.can||0)}function D2(){return 1+(D.upgrades.boots?.15:0)}function du(){let i=Ia.reduce((t,e)=>t+(D.inventory[e]||0)*An[e].sell,0);for(const t of lu)i+=(D.inventory[t]||0)*hu(t);if(D.fish)for(const t of qi)i+=(D.fish[t.id]||0)*t.sell;return i}function hf(){let i=0;if(D.fish)for(const t of qi)i+=D.fish[t.id]||0;return i}function pu(){const i={day:1,time:8.25,coins:60,xp:0,level:1,seeds:{wheat:6,carrot:4,pumpkin:2},inventory:{wheat:0,carrot:0,pumpkin:0,egg:0,wool:0,feather:0},fish:Object.fromEntries(qi.map(t=>[t.id,0])),water:8,upgrades:{can:0,boots:0,basket:0,satchel:0,cozy:0,lure:0},tool:"hoe",animals:uu(),daily:{till:0,sow:0,water:0,harvest:0},quests:Ua(1),stats:{harvested:0,sold:0,earned:0,tilled:0,planted:0,watered:0,goodies:0,fishCaught:0},settings:{sound:!0,music:!0,quality:"auto",view:"body"},player:{x:ae.START.x,z:ae.START.z},inside:!1,radio:!0,enteredCottage:!1};return i.water=Ul(i),i}function Ul(i){return 8+4*(i.upgrades&&i.upgrades.can||0)}function I2(){try{const i=localStorage.getItem(au);if(!i)return null;const t=JSON.parse(i);return!t||typeof t!="object"||!t.state?null:t}catch{return null}}function U2(){try{const i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"",s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}const i0=U2();function ff(i){const t=window.devicePixelRatio||1,e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),n=navigator.hardwareConcurrency||4,s=navigator.deviceMemory||4,r=e||n<=4||s<=4||i0;return i==="high"?{shadows:!0,shadowSize:2048,tufts:960,flowers:76,pixelRatio:Math.min(t,2),antialias:!0,label:"High"}:i==="low"||i0&&i!=="high"?{shadows:!1,shadowSize:512,tufts:330,flowers:28,pixelRatio:Math.min(t,1),antialias:!1,label:"Lite"}:r?{shadows:!1,shadowSize:1024,tufts:460,flowers:38,pixelRatio:Math.min(t,1.45),antialias:!0,label:"Auto · Lite"}:{shadows:!0,shadowSize:2048,tufts:820,flowers:64,pixelRatio:Math.min(t,1.75),antialias:!0,label:"Auto · Balanced"}}const vr=ee("#loader"),mu=ee("#title-screen"),df=ee("#hud"),Kn=ee("#game-canvas"),N2=ee("#start-sub"),z2=ee("#day-label"),F2=ee("#time-label"),k2=ee("#day-progress-fill"),s0=ee("#weather-icon"),r0=ee("#coins-label"),pf=ee("#shop-coins"),O2=ee("#level-badge"),o0=ee("#xp-fill"),Nl=ee("#btn-sound"),B2=ee("#sound-icon"),G2=ee("#btn-menu"),Us=ee("#btn-view");ee("#view-icon");const ls=ee("#scene-fade"),mf=ee("#quest-card"),zl=ee("#quest-toggle"),H2=ee("#quest-list"),V2=ee("#hint-text"),ha=ee("#toast-stack"),Fs=ee("#world-label"),W2=ee("#wl-name"),X2=ee("#wl-status"),q2=ee("#wl-action");ee("#hotbar");const $2=ee("#hotbar-caption"),Y2=ee("#water-count"),a0=ee("#water-fill"),za=ee("#joystick"),ks=ee(".joystick-ring",za),Fl=ee("#joystick-knob"),_a=ee("#action-btn"),Z2=ee("#action-icon"),K2=ee("#action-name"),rn=ee("#modal-shop"),xn=ee("#modal-menu"),J2=ee("#crate-list"),j2=ee("#crate-total"),gf=ee("#btn-sell"),Q2=ee("#seed-list"),t_=ee("#upgrade-list"),xf=ee("#toggle-sound"),vf=ee("#toggle-music"),_f=ee("#quality-seg"),e_=ee("#menu-stats"),c0=ee("#menu-chips"),n_=ee("#menu-level-badge"),i_=ee("#menu-level-title"),s_=ee("#menu-level-sub"),l0=ee("#menu-xp-fill"),u0=ee("#menu-friends"),r_=ee("#menu-friends-note"),h0=ee("#care-list"),o_=ee("#btn-to-title"),wi=ee("#btn-reset"),a_=ee("#btn-resume"),_i=ee("#sleep-overlay"),c_=ee("#sleep-text"),co=I2(),Fa=co&&co.state&&co.state.settings||{};let D=pu();Fa.sound===!1&&(D.settings.sound=!1);Fa.music===!1&&(D.settings.music=!1);["auto","high","low"].includes(Fa.quality)&&(D.settings.quality=Fa.quality);let ci=ff(D.settings.quality),gn;try{gn=new Cv({canvas:Kn,antialias:ci.antialias,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(i){const t=ee("#loader p");throw t&&(t.textContent="ReFarm needs WebGL to run — please enable hardware acceleration or try another browser."),i}gn.setPixelRatio(Math.min(window.devicePixelRatio||1,ci.pixelRatio));gn.setSize(window.innerWidth,window.innerHeight,!1);gn.outputColorSpace=bn;gn.toneMapping=x0;gn.toneMappingExposure=1;gn.shadowMap.enabled=!0;gn.shadowMap.type=g0;const zr=new Jd,en=new Yn(50,window.innerWidth/window.innerHeight,.12,260);en.position.set(14.5,7.2,13.5);en.lookAt(-1.8,1.6,-2.6);const Ht=M2(zr,gn,ci),re=new b2;function l_(){const i=new me,t=new me;i.add(t);const e=(y,W={})=>new Nn({color:y,roughness:.88,metalness:0,flatShading:!0,...W}),n=e(15777170),s=e(16181970),r=e(4419710),o=e(3364448),a=e(7030320),c=e(15254396),l=e(12950098),u=e(11095859),h=e(5913126),f=e(2892059),d=e(15246732),m=e(11451329,{metalness:.35,roughness:.55}),v=e(11566925),g=e(7316389,{metalness:.25,roughness:.5}),p=e(5078915,{metalness:.25,roughness:.55}),M=e(14203012),w=e(15316308),_=e(7181906),E=y=>(y.traverse(W=>{W.isMesh&&(W.castShadow=!0,W.receiveShadow=!1)}),y),A=[];for(const y of[-1,1]){const W=new me;W.position.set(y*.15,.72,0);const it=new gt(new so(.105,.32,3,8),r);it.position.y=-.3;const _t=new gt(new ye(.115,.112,.08,8),o);_t.position.y=-.55;const ut=new gt(new dn(.2,.19,.31),a);ut.position.set(0,-.625,.045);const Kt=new gt(new te(.1,8,6),a);Kt.scale.set(1,.72,1.15),Kt.position.set(0,-.67,.2),W.add(it,_t,ut,Kt),E(W),t.add(W),A.push(W)}const C=new me;C.position.y=1.02,t.add(C);const U=new gt(new so(.26,.24,4,10),r);U.position.y=.05;const S=new gt(new te(.25,10,8),s);S.scale.set(1.06,.82,.86),S.position.y=.32;const b=new gt(new dn(.3,.3,.08),r);b.position.set(0,.2,.225);const P=new gt(new dn(.16,.1,.03),o);P.position.set(0,.1,.27),C.add(U,S,b,P);for(const y of[-1,1]){const W=new gt(new dn(.065,.3,.05),o);W.position.set(y*.12,.4,.205),W.rotation.x=-.15;const it=new gt(new te(.032,6,5),c);it.position.set(y*.11,.31,.27),C.add(W,it)}E(C);const X=new gt(new ye(.09,.1,.14,8),n);X.position.y=1.41;const tt=new gt(new pn(.14,.055,6,12),e(13597253));tt.rotation.x=Math.PI/2,tt.position.set(0,1.42,.01),t.add(X,tt),E(X),E(tt);const ct=new me;ct.position.set(0,1.62,0),t.add(ct);const et=new gt(new te(.23,14,11),n);et.scale.set(1,1.03,.98);const at=new gt(new te(.236,12,9,0,Math.PI*2,0,Math.PI*.58),h);at.position.set(0,.035,-.018),at.rotation.x=-.22;const ot=new gt(new te(.09,8,6),h);ot.scale.set(1.6,.6,.7),ot.position.set(0,.15,.145),ct.add(et,at,ot);for(const y of[-1,1]){const W=new gt(new te(.027,7,6),f);W.position.set(y*.085,.02,.205);const it=new gt(new te(.009,5,4),e(16777215));it.position.set(y*.085+.012,.033,.228);const _t=new gt(new te(.042,7,5),d);_t.scale.set(1,.62,.32),_t.position.set(y*.135,-.05,.17),ct.add(W,it,_t)}const rt=new gt(new te(.03,6,5),e(15115900));rt.position.set(0,-.015,.235);const Pt=new gt(new te(.028,7,5),e(11101005));Pt.scale.set(1.5,.48,.4),Pt.position.set(0,-.095,.205),ct.add(rt,Pt);const I=new me;I.position.set(0,.21,0),I.rotation.z=-.05;const st=new gt(new ye(.42,.45,.05,16),c),bt=new gt(new ye(.2,.27,.2,12),c);bt.position.y=.11;const $t=new gt(new ye(.235,.275,.065,12),u);$t.position.y=.045;const Zt=new gt(new ye(.21,.2,.03,12),l);Zt.position.y=.22,I.add(st,bt,$t,Zt),ct.add(I),E(ct);const Xt=y=>{const W=new me;W.position.set(y*.34,1.36,0);const it=new gt(new te(.125,8,7),s);it.scale.set(1,.9,1);const _t=new gt(new so(.085,.28,3,8),s);_t.position.y=-.21;const ut=new gt(new te(.085,8,7),n);return ut.position.y=-.46,W.add(it,_t,ut),E(W),t.add(W),W},nt=Xt(1),ht=Xt(-1),Ct=new me;Ct.position.set(0,-.48,.07),ht.add(Ct);const Ot=new me,Wt=new gt(new ye(.024,.028,1.25,7),v);Wt.position.set(0,.26,.3),Wt.rotation.x=.7;const le=new gt(new dn(.07,.16,.07),m);le.position.set(0,.79,.76),le.rotation.x=.7;const Me=new gt(new dn(.32,.05,.26),m);Me.position.set(0,.66,.86),Me.rotation.x=.22,Ot.add(Wt,le,Me),E(Ot),Ct.add(Ot);const z=new me;z.position.set(0,-.26,.18);const wt=new gt(new ye(.14,.165,.28,10),g),xt=new gt(new ye(.152,.152,.035,10),p);xt.position.y=.14;const dt=new gt(new ye(.028,.055,.36,7),g);dt.position.set(0,.06,.22),dt.rotation.x=1.05;const pt=new gt(new ye(.075,.035,.06,8),p);pt.position.set(0,.17,.36),pt.rotation.x=1.05;const Dt=new gt(new pn(.12,.026,6,12,Math.PI),p);Dt.position.set(0,.14,-.06),z.add(wt,xt,dt,pt,Dt),E(z),Ct.add(z);const Tt=new me;Tt.position.set(0,-.28,.18);const It=new gt(new te(.17,9,7),M);It.scale.set(.95,1.05,.78);const ce=new gt(new ye(.07,.1,.09,8),p);ce.position.y=.17;const oe=new gt(new ye(.172,.168,.1,10),w);oe.position.y=0,oe.scale.set(.95,1,.78);const R=new gt(new En(.06,.14,5),_);return R.position.set(.04,.26,0),R.rotation.z=-.35,Tt.add(It,ce,oe,R),E(Tt),Ct.add(Tt),i.scale.setScalar(.9),i.traverse(y=>{y.isMesh&&(y.frustumCulled=!0)}),{root:i,visual:t,torso:C,legs:A,armL:nt,armR:ht,head:ct,toolRoot:Ct,tools:{hoe:Ot,can:z,pouch:Tt},seedBandMat:w}}const Ke=l_();zr.add(Ke.root);Ke.root.visible=!1;function u_(i){const t=new me;t.name="body-cam-rig",t.visible=!1,i.add(t);const e=(et,at={})=>new Nn({color:et,roughness:.84,metalness:0,flatShading:!0,...at}),n=e(15777170,{roughness:.9}),s=e(16181970,{roughness:.94}),r=e(4419710,{roughness:.92}),o=e(11566925,{roughness:.8}),a=e(11451329,{roughness:.48,metalness:.42}),c=e(7316389,{roughness:.5,metalness:.22}),l=e(5078915,{roughness:.55,metalness:.22}),u=e(14203012,{roughness:.96}),h=e(15316308,{roughness:.86}),f=e(7181906,{roughness:.9}),d=(et,at,ot)=>new N(et,at,ot);function m(et,at,ot,rt,Pt,I=8){const st=d(...et),bt=d(...at),$t=st.distanceTo(bt),Zt=new gt(new ye(rt,ot,$t,I),Pt);return Zt.position.copy(st).add(bt).multiplyScalar(.5),Zt.quaternion.setFromUnitVectors(new N(0,1,0),bt.clone().sub(st).normalize()),Zt}function v(et,at,ot,rt=[1,1,1],Pt=10,I=8){const st=new gt(new te(et,Pt,I),at);return st.position.set(...ot),st.scale.set(...rt),st}const g=new me;g.add(m([.5,-.62,-.12],[.34,-.31,-.47],.09,.075,s,9)),g.add(m([.37,-.37,-.42],[.33,-.29,-.52],.082,.072,r,9)),g.add(v(.078,n,[.31,-.255,-.58],[1.05,.9,1.2],10,8)),g.add(v(.038,n,[.245,-.23,-.62],[.85,.8,1.5])),t.add(g);const p=new me;p.add(m([-.5,-.62,-.12],[-.31,-.35,-.47],.09,.075,s,9)),p.add(m([-.34,-.41,-.42],[-.27,-.32,-.53],.082,.072,r,9)),p.add(v(.076,n,[-.24,-.285,-.6],[1.05,.9,1.2],10,8)),p.add(v(.036,n,[-.175,-.26,-.64],[.85,.8,1.5])),t.add(p);const M=new me;M.add(m([.41,-.5,-.28],[.12,.25,-1.13],.024,.021,o,8)),M.add(m([.15,.18,-1.04],[.12,.25,-1.13],.036,.034,a,8));const w=new gt(new dn(.3,.045,.24),a);w.position.set(.085,.17,-1.16),w.rotation.set(.38,.1,-.28),M.add(w),t.add(M);const _=new me;_.position.set(.26,-.34,-.64),_.rotation.set(.16,-.22,.1);const E=new gt(new ye(.125,.145,.24,12),c),A=new gt(new ye(.135,.135,.03,12),l);A.position.y=.12;const C=m([.08,.02,-.04],[.32,.16,-.16],.035,.055,c,8),U=new gt(new ye(.075,.04,.055,10),l);U.position.set(.345,.175,-.175),U.rotation.z=-.95,U.rotation.y=.5;const S=new gt(new pn(.115,.025,6,12,Math.PI),l);S.position.set(-.03,.15,.02),S.rotation.y=.3,_.add(E,A,C,U,S),t.add(_);const b=new me;b.position.set(.015,-.38,-.68);const P=new gt(new te(.17,11,9),u);P.scale.set(.98,1.06,.8);const X=new gt(new ye(.068,.1,.09,9),l);X.position.y=.173;const tt=new gt(new ye(.171,.166,.095,12),h);tt.scale.set(.98,1,.8);const ct=new gt(new En(.055,.14,5),f);return ct.position.set(.045,.265,0),ct.rotation.z=-.35,b.add(P,X,tt,ct),t.add(b),t.traverse(et=>{et.isMesh&&(et.castShadow=!1,et.receiveShadow=!1)}),{root:t,hoe:M,can:_,pouch:b,armL:p,armR:g,seedBandMat:h}}const Bi=u_(en),Re=E2(zr,en,Ke.toolRoot),j={x:ae.START.x,z:ae.START.z,y:0,heading:Math.PI,speed:0,vx:0,vz:0,faceYaw:0,faceTimer:0};let os=0,si=0,Ai=0,us=0,Je="body";function Br(){const i=Se==="playing",t=Je==="body",e=D.tool==="fishing";Ke.root.visible=i&&!t,Bi&&(Bi.root.visible=i&&t&&!Xe&&!e),Re&&Re.setRodVisible(i&&!Xe&&e,t),Us&&(Us.classList.toggle("cam-body",t),Us.classList.toggle("cam-third",!t),Us.setAttribute("aria-label",t?"Body cam active — switch to classic view":"Classic view active — switch to body cam"),Us.title=t?"Body cam (V) — click for classic view":"Classic view (V) — click for body cam")}function qa(){const i=D.tool;Ke.tools.hoe.visible=i==="hoe",Ke.tools.can.visible=i==="water";const t=i==="wheat"||i==="carrot"||i==="pumpkin";Ke.tools.pouch.visible=t,t&&Ke.seedBandMat.color.set(An[i].color),Bi&&(Bi.hoe.visible=i==="hoe",Bi.can.visible=i==="water",Bi.pouch.visible=t,Bi.armL.visible=t,Bi.armR.visible=i==="hoe"||i==="water"||t,t&&Bi.seedBandMat.color.set(An[i].color)),Br()}function h_(i,t=!1){const e=i==="third"?"third":"body";Je!==e&&(Je=e,D.settings.view=e,e==="body"?Qt.pitch=Pe(Qt.pitch,-1.05,1.05):Qt.pitch=Pe(Qt.pitch,.08,.92),Br(),So(),li(),t||(re.uiClick(),fe(e==="body"?"Body-cam on":"Classic camera on",{sub:e==="body"?"First-person view — drag to look around and tap V to swap back.":"Third-person view — drag to orbit and tap V to return to body-cam.",icon:"cam"})),Ge())}function gu(){Se!=="playing"||Xe||Cn||h_(Je==="body"?"third":"body")}let Os=!1;function yf(){for(const i of Ht.plots)i.state="wild",i.crop=null,i.progress=0,i.moisture=0,i.popT=0,i.visibleStage=-1,i.visibleCrop=null,Ht.refreshPlot(i,!1)}function f_(i){for(let t=0;t<Ht.plots.length;t++){const e=Ht.plots[t],n=Array.isArray(i)?i[t]:null;n&&n.state==="tilled"?(e.state="tilled",e.crop=An[n.crop]?n.crop:null,e.progress=e.crop?wn(n.progress,0,0,1):0,e.moisture=e.crop?wn(n.moisture,0,0,1):0):(e.state="wild",e.crop=null,e.progress=0,e.moisture=0),e.popT=0,e.visibleStage=-1,e.visibleCrop=null,Ht.refreshPlot(e,!1)}}function d_(i){const t=pu();if(!i||typeof i!="object"){D=t,Os=!1;return}const e=t.seeds,n=t.inventory,s=t.upgrades,r=t.stats,o=t.daily;t.day=Math.floor(wn(i.day,1,1,9999)),t.time=wn(i.time,8.25,5.5,23.99),t.coins=Math.floor(wn(i.coins,60,0,9999999)),t.level=Math.floor(wn(i.level,1,1,999)),t.xp=Math.max(0,Math.floor(wn(i.xp,0,0,999999)));for(const c of Object.keys(e))t.seeds[c]=Math.floor(wn(i.seeds&&i.seeds[c],e[c],0,9999));for(const c of Object.keys(n))t.inventory[c]=Math.floor(wn(i.inventory&&i.inventory[c],n[c],0,99999));for(const c of qi)t.fish[c.id]=Math.floor(wn(i.fish&&i.fish[c.id],0,0,9999));for(const c of Object.keys(s))t.upgrades[c]=Math.floor(wn(i.upgrades&&i.upgrades[c],s[c],0,2));t.upgrades.can=Math.min(2,t.upgrades.can),t.upgrades.boots=Math.min(1,t.upgrades.boots),t.upgrades.basket=Math.min(1,t.upgrades.basket),t.upgrades.satchel=Math.min(1,t.upgrades.satchel),t.upgrades.cozy=Math.min(1,t.upgrades.cozy),t.upgrades.lure=Math.min(1,t.upgrades.lure);for(const c of Object.keys(r))t.stats[c]=Math.floor(wn(i.stats&&i.stats[c],r[c],0,99999999));for(const c of Object.keys(o))t.daily[c]=Math.floor(wn(i.daily&&i.daily[c],0,0,99999));t.animals=uu();const a=i.animalCare&&typeof i.animalCare=="object"?i.animalCare:i.animals&&typeof i.animals=="object"?i.animals:null;if(a&&kn.forEach((c,l)=>{const u=a[c.id];if(u&&typeof u=="object"){const h=u.ready!==!1,f=h?0:Math.max(0,wn(u.t,cu[c.product]||24,0,9999));t.animals[c.id]=h||f<=0?{ready:!0,t:0}:{ready:!1,t:f}}else t.animals[c.id]=l<3?{ready:!0,t:0}:{ready:!1,t:10+l*4}}),t.tool=zs.includes(i.tool)?i.tool:"hoe",t.settings={sound:i.settings?i.settings.sound!==!1:!0,music:i.settings?i.settings.music!==!1:!0,quality:i.settings&&["auto","high","low"].includes(i.settings.quality)?i.settings.quality:"auto",view:i.settings&&i.settings.view==="third"?"third":"body"},t.inside=!!i.inside,t.radio=i.radio!==!1,t.enteredCottage=!!i.enteredCottage||t.inside,t.inside&&(t.player.x=ae.INTERIOR.entry.x,t.player.z=ae.INTERIOR.entry.z),t.water=Math.floor(wn(i.water,Ul(t),0,Ul(t))),Array.isArray(i.quests)&&i.quests.length){const c=i.quests.filter(l=>l&&typeof l=="object"&&typeof l.type=="string"&&typeof l.label=="string"&&typeof l.target=="number").slice(0,4).map((l,u)=>({id:String(l.id||`q${u}`),type:l.type,target:Math.max(1,Math.floor(l.target)),reward:Math.max(0,Math.floor(wn(l.reward,10,0))),label:l.label,claimed:!!l.claimed}));t.quests=c.length?c:Ua(t.day)}else t.quests=Ua(t.day);if(i.player&&Number.isFinite(i.player.x)&&Number.isFinite(i.player.z))if(t.inside){const c=ae.INTERIOR;t.player.x=Pe(i.player.x,c.minX+.45,c.maxX-.45),t.player.z=Pe(i.player.z,c.minZ+.45,c.maxZ-.45)}else t.player.x=Pe(i.player.x,-31,31),t.player.z=Pe(i.player.z,-31,31);D=t,i.plots?(f_(i.plots),Os=!0):(yf(),Os=!1)}let Se="loading",Xe=!1,Cn=!1,lo=[],Mo=!1,xu=!1,ya=0,kc=0,Tr=0,yi={key:"",pct:-1,weather:""},ka="",Oa="",br="",Fr="",f0="",jn="",d0="",Mf="seeds";function wf(i){const t=["seeds","care","upgrades"].includes(i)?i:"seeds";Mf=t,Pi(".shop-tab",rn).forEach(e=>{const n=e.dataset.shopTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Pi(".shop-panel",rn).forEach(e=>e.classList.toggle("hidden",e.dataset.shopPanel!==t))}function vu(i){const t=["settings","journal","guide"].includes(i)?i:"settings";Pi(".menu-tab",xn).forEach(e=>{const n=e.dataset.menuTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Pi(".menu-panel",xn).forEach(e=>e.classList.toggle("hidden",e.dataset.menuPanel!==t))}function $s(){return Se!=="playing"||Xe||Cn||!rn.classList.contains("hidden")||!xn.classList.contains("hidden")}function _u(){for(const i of lo)clearTimeout(i);lo=[],Cn=!1,ls&&ls.classList.remove("show")}function bf(i,t){Cn||(Cn=!0,j.vx=0,j.vz=0,j.speed=0,Hr(),cn.clear(),Ks(),Yi(!1,!0),ls&&ls.classList.add("show"),lo.push(setTimeout(()=>{i(),lo.push(setTimeout(()=>{ls&&ls.classList.remove("show"),Cn=!1,lo=[],t()},430))},360)))}function p_(){if(Ht.inside||Cn||Se!=="playing"||Xe)return;const i=ae.INTERIOR;bf(()=>{D.inside=!0,D.enteredCottage=!0,Mo=!0,Ht.setInterior(!0),Ht.setRadio(D.radio),j.x=i.entry.x,j.z=i.entry.z,j.vx=0,j.vz=0,j.speed=0,j.faceTimer=0,j.y=Ht.heightAt(j.x,j.z),j.heading=i.entry.yaw+Math.PI,Qt.yaw=i.entry.yaw,Qt.pitch=Je==="body"?.06:.34,Je!=="body"&&(Qt.dist=Math.min(Qt.dist,4.2)),Ke.root.position.set(j.x,j.y,j.z),Ke.root.rotation.y=j.heading,Br(),So(),gs=-999,Ki(!0),re.door(),Gr(),Ge()},()=>{li(),Oe(),fe("Welcome home",{sub:"The hearth is crackling. Rest, make tea, tune the radio, or sleep until morning.",icon:"home",tone:"gold"})})}function m_(){if(!Ht.inside||Cn||Se!=="playing"||Xe)return;const i=ae.INTERIOR;bf(()=>{D.inside=!1,Ht.setInterior(!1),j.x=i.exit.x,j.z=i.exit.z,j.vx=0,j.vz=0,j.speed=0,j.faceTimer=0,Ht.resolve(j,.42),j.y=Ht.heightAt(j.x,j.z),j.heading=i.exit.yaw+Math.PI,Qt.yaw=i.exit.yaw,Qt.pitch=Je==="body"?.06:.32,Ke.root.position.set(j.x,j.y,j.z),Ke.root.rotation.y=j.heading,Br(),So(),gs=-999,Ki(!0),re.door(),Gr(),Ge()},()=>{li(),Oe(),fe("Back on the farm",{sub:"Fresh air, open fields, and plenty to grow.",icon:"leaf"})})}function fe(i,{sub:t="",icon:e="leaf",tone:n=""}={}){if(!ha)return;const s=document.createElement("div");for(s.className="toast"+(n?" "+n:""),s.innerHTML=`<span class="toast-icon">${Le(e)}</span><div class="toast-copy"><span>${ds(i)}</span>${t?`<small>${ds(t)}</small>`:""}</div>`,ha.appendChild(s);ha.children.length>3;)ha.firstElementChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),360)},2900)}function wo(){const i=D.settings;xf.setAttribute("aria-checked",String(!!i.sound)),vf.setAttribute("aria-checked",String(!!i.music)),Pi("button",_f).forEach(e=>e.classList.toggle("active",e.dataset.quality===i.quality)),Nl.classList.toggle("muted",!i.sound),Nl.setAttribute("aria-label",i.sound?"Mute sound":"Unmute sound"),B2.innerHTML=`<use href="#i-${i.sound?"sound":"mute"}"/>`;const t=ee("#quality-note");t&&Ye(t,ci.label.startsWith("Auto")?`${ci.label} · chosen for this device`:`${ci.label} quality`),re.setEnabled(!!i.sound),re.setMusicEnabled(!!i.music)}function $a(){const i=Os?`Continue your farm · Day ${D.day}`:"Begin a fresh farm";d0!==i&&(d0=i,Ye(N2,i))}function Ws(i=!1){if(Ye(r0,D.coins),Ye(pf,D.coins),i){const t=r0.closest(".coin-pill");t&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"),setTimeout(()=>t.classList.remove("pop"),450))}}function Ba(){const i=ps();D.water=Pe(D.water,0,i),Ye(Y2,`${D.water}/${i}`),a0&&(a0.style.width=`${D.water/i*100}%`)}function bo(){for(const t of["wheat","carrot","pumpkin"]){const e=ee("#count-"+t);e&&(Ye(e,D.seeds[t]||0),e.classList.toggle("empty",(D.seeds[t]||0)<=0))}const i=ee("#count-fish");if(i){const t=hf();Ye(i,t),i.classList.toggle("empty",t<=0)}}function Sf(){Pi("#hotbar .slot").forEach(i=>{const t=i.dataset.slot===D.tool;i.classList.toggle("selected",t),i.setAttribute("aria-pressed",String(t))}),Ye($2,A2[D.tool]||""),qa(),Fr=""}function Ef(){Ye(O2,D.level);const i=Na(D.level);o0&&(o0.style.width=`${Pe(D.xp/i,0,1)*100}%`)}function kl(i=!1){const t=(D.time%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60),s=`Day ${D.day} · ${fu()}`,r=`${Jh(e)}:${Jh(n)} · ${L2(t)}`,o=s+"|"+r;(i||o!==yi.key)&&(yi.key=o,Ye(z2,s),Ye(F2,r));const a=Math.round(Pe((t-6)/18,0,1)*1e3)/10;(i||a!==yi.pct)&&(yi.pct=a,k2.style.width=`${a}%`);let c="sun",l="";t>=20||t<5.2?(c="moon",l=" night"):t>=18&&(c="moon",l=" dusk");const u=c+l;(i||u!==yi.weather)&&(yi.weather=u,s0.className="weather-icon"+l,s0.innerHTML=Le(c))}function Tf(){let i="";for(const t of D.quests){const e=Math.min(t.target,D.daily[t.type]||0),n=e>=t.target,s=Math.round(e/t.target*100);i+=`<div class="quest-item${n?" done":""}"><span class="quest-check">${Le("check")}</span><div class="quest-info"><span class="quest-name">${ds(t.label)}</span><div class="quest-meta">${n?"Complete!":`${e} / ${t.target}`}</div><div class="quest-bar"><i style="width:${s}%"></i></div></div><span class="quest-reward">${Le("coin")}${t.reward}</span></div>`}ka!==i&&(ka=i,H2.innerHTML=i)}function g_(){return document.body.classList.contains("touch-ui")}function $e(i,t){return g_()?t:i}function Oe(){const i=Ht.plots;let t=0,e=0,n=0,s=0,r=0;for(const a of i)a.state==="wild"?t++:a.crop?(n++,a.progress>=1?s++:a.moisture<.08&&r++):e++;let o;Ht.inside?o=$e("Rosewood Cottage — warm up by the hearth, tune the radio, or sleep in the bed to start a new morning.","Rosewood Cottage — walk to the hearth, radio, kettle or bed and tap the action button."):D.tool==="fishing"&&Nt.phase!=="idle"?o=Nt.phase==="bite"?$e("A fish is biting! Press E to reel it in before it slips away.","A fish is biting! Tap the action button to reel it in!"):Nt.phase==="waiting"?$e("Watch the bobber… wait for a sharp dip, then press E to reel it in.","Watch the bobber… wait for a sharp dip, then tap the action button to reel it in."):$e("Fishing line out — hold steady and watch the bobber.","Fishing line out — hold steady and watch the bobber."):t>0&&D.stats.tilled===0?o=$e("Press 1 for the hoe, walk up to a wild bed and press E to till it.","Tap the hoe in the hotbar, walk up to a wild bed and tap the action button to till it."):e>0&&n===0&&D.stats.planted===0?o=$e("Lovely soil! Pick a seed (3–5) and press E on your tilled bed to sow it.","Lovely soil! Pick a seed in the hotbar and tap the action button on your tilled bed to sow it."):s>0?o=$e("Something is ripe! Stand beside it and press E to harvest.","Something is ripe! Stand beside it and tap the action button to harvest."):n>0&&r>0&&D.water>0?o=$e("Select the watering can (2) and press E on your thirsty sprouts.","Pick the watering can in the hotbar and tap the action button on your thirsty sprouts."):n>0&&r>0&&D.water<=0?o="Your watering can is empty — refill it at the old well or the pond.":e>0&&n===0?o=(D.seeds.wheat||0)+(D.seeds.carrot||0)+(D.seeds.pumpkin||0)>0?$e("Choose a seed (3–5) and press E on the soft tilled soil to sow it.","Choose a seed in the hotbar and tap the action button on the soft tilled soil to sow it."):"Out of seeds! Visit the farm stand to buy a few seed packs.":du()>0&&t===0&&n===0?o="Your crate is full of produce — sell it at the farm stand for coins and upgrades.":n>0?o="Crops grow while their soil is damp. Come back when the sparkle appears.":t>0?o=$e("There are still wild beds to till — grab the hoe (1) and get your hands in the soil.","There are still wild beds to till — grab the hoe and get your hands in the soil."):kn.some(a=>D.animals[a.id]&&D.animals[a.id].ready)?o=$e("A farm friend has a fresh goodie to share — walk over and press E to collect it.","A farm friend has a fresh goodie to share — walk over and tap the action button to collect it."):D.tool==="fishing"?o=$e("Willow Pond is just east of the farm stand — cast from the bank with E and wait for a bite.","Willow Pond is just east of the farm stand — cast from the bank with the action button."):Mo?o="Take a slow stroll, say hello to the porch cat, and enjoy the morning.":o=$e("The blue door of Rosewood Cottage is open — step inside to rest, make tea or sleep until morning.","Step inside Rosewood Cottage to rest by the fire or sleep until morning."),Oa!==o&&(Oa=o,Ye(V2,o))}function $i(){const i=D.inventory;let t="",e=0;for(const a of Ia){const c=i[a]||0;if(!c)continue;const l=An[a].sell,u=c*l;e+=u,t+=`<div class="crate-row"><span class="crate-icon ${a}">${Le(a)}</span><div class="crate-info"><strong>${An[a].name} × ${c}</strong><small>${l} coins each</small></div><span class="crate-value">${Le("coin","coin-icon")}${u}</span></div>`}for(const a of lu){const c=i[a]||0;if(!c)continue;const l=Xi[a],u=hu(a),h=c*u;e+=h,t+=`<div class="crate-row"><span class="crate-icon ${l.tone}">${Le(l.icon)}</span><div class="crate-info"><strong>${l.name} × ${c}</strong><small>${u} coins each${D.upgrades.satchel?" · satchel bonus":""}</small></div><span class="crate-value">${Le("coin","coin-icon")}${h}</span></div>`}if(D.fish)for(const a of qi){const c=D.fish[a.id]||0;if(!c)continue;const l=c*a.sell;e+=l,t+=`<div class="crate-row"><span class="crate-icon fish">${Le("fish")}</span><div class="crate-info"><strong>${ds(a.name)} × ${c}</strong><small>${a.rarity} pond fish · ${a.sell} coins each</small></div><span class="crate-value">${Le("coin","coin-icon")}${l}</span></div>`}t||(t=`<div class="crate-empty">${Le("seed")}<strong>Your crate is empty</strong><span>Harvest ripe crops, collect goodies from farm friends or catch fish at Willow Pond — they'll appear here, ready for market.</span></div>`);let n="";for(const a of Ia){const c=An[a],l=D.coins<c.seedCost;n+=`<div class="seed-row"><span class="seed-icon ${a}">${Le(a)}</span><div class="seed-info"><strong>${c.name} <span class="seed-tag">pack of ${c.seedPack}</span></strong><small>Sells for ${c.sell}c · ripens in ${c.growTime}s · you have ${D.seeds[a]||0}</small></div><button class="buy-btn${l?" cant":""}" data-buy-seed="${a}" type="button" aria-label="Buy ${c.name} seeds for ${c.seedCost} coins">${Le("coin","coin-icon")}${c.seedCost}</button></div>`}let s="";for(const a of lf)if(a.upgrade){const l=(D.upgrades[a.id]||0)>=a.maxLevel,u=D.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Le(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${l?"All tucked in — friends share goodies sooner every day.":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${u?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Le("coin","coin-icon")}${a.cost}</button>`}</div>`}else{const c=kn.filter(l=>!(D.animals[l.id]&&D.animals[l.id].ready)).length;if(c===0)s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Le(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${a.desc}</small></div><button class="buy-btn owned" type="button" disabled>All ready</button></div>`;else{const l=D.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Le(a.icon)}</span><div class="crate-info"><strong>${a.name} <span class="seed-tag">wakes ${c}</span></strong><small>${a.desc}</small></div><button class="buy-btn${l?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Le("coin","coin-icon")}${a.cost}</button></div>`}}let r="";for(const a of cf){const c=D.upgrades[a.id]||0,l=c>=a.maxLevel,u=a.cost(c),h=D.coins<u,f=a.maxLevel>1?` · Lv ${c}/${a.maxLevel}`:"";r+=`<div class="upgrade-row"><span class="upgrade-icon">${Le(a.icon)}</span><div class="crate-info"><strong>${a.name}${f}</strong><small>${l?"All upgraded — enjoy!":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${h?" cant":""}" data-buy-upgrade="${a.id}" type="button" aria-label="Buy ${a.name} for ${u} coins">${Le("coin","coin-icon")}${u}</button>`}</div>`}const o=t+"||"+e+"||"+n+"||"+s+"||"+r+"||"+D.coins;jn!==o&&(jn=o,J2.innerHTML=t,Ye(j2,e),gf.disabled=e<=0,Q2.innerHTML=n,h0&&(h0.innerHTML=s),t_.innerHTML=r,Ye(pf,D.coins))}function Af(){wo(),c0&&(c0.innerHTML=`<span class="menu-chip">${Le("sun")} Day ${D.day} · ${fu()}</span><span class="menu-chip">${Le("coin")} ${D.coins}</span><span class="menu-chip">${Le("star")} Level ${D.level}</span>`);const i=Na(D.level);Ye(n_,D.level),Ye(i_,R2(D.level)),Ye(s_,`${D.xp} / ${i} XP to next level`),l0&&(l0.style.width=`${Pe(D.xp/i,0,1)*100}%`);const t=[["Harvested",D.stats.harvested],["Goodies gathered",D.stats.goodies||0],["Fish caught",D.stats.fishCaught||0],["Coins earned",D.stats.earned],["Plots tilled",D.stats.tilled],["Seeds sown",D.stats.planted],["Crops watered",D.stats.watered],["Items sold",D.stats.sold||0]];e_.innerHTML=t.map(([s,r])=>`<div class="menu-stat"><span>${s}</span><strong>${r}</strong></div>`).join("");let e="",n=0;for(const s of kn){const r=Xi[s.product],o=xs(s.id);o.ready&&n++;const a=o.ready?"Goodie ready":`${Math.max(1,Math.ceil(o.t))}s`;e+=`<div class="friend-row"><span class="friend-avatar ${r.tone}">${Le(r.icon)}</span><div class="friend-info"><strong>${ds(s.name)} <span class="friend-kind">the ${ds(s.kind)}</span></strong><small>${ds(r.name)} · ${hu(s.product)} coins${D.upgrades.satchel?" · satchel":""}</small></div><span class="friend-status${o.ready?" ready":""}">${a}</span></div>`}u0&&(u0.innerHTML=e),Ye(r_,`${kn.length} companions · ${n} ready`),clearTimeout(Tr),wi.classList.remove("armed"),wi.innerHTML=`${Le("reset")} Reset farm`}function Gr(i=!1){Ws(i),Ba(),bo(),Sf(),Ef(),kl(!0),Tf(),Oe(),wo(),$a()}function x_(i){let t,e,n=!1;i?(t=i.icon||t0[D.tool],i.action?(e=i.action,n=!0):e=i.status):(t=t0[D.tool],e="Nothing nearby");const s=`${t}|${e}|${n}|${D.tool}`;s!==Fr&&(Fr=s,f0!==t&&(f0=t,Z2.innerHTML=Le(t)),Ye(K2,e),_a.classList.toggle("inactive",!n),_a.classList.toggle("pulse",n),_a.setAttribute("aria-label",n?e:"Interact"))}function Ys(i){if(!i){br!==""&&(br="",Fs.classList.remove("visible"));return}const t=i.action?`<kbd>E</kbd> ${ds(i.action)}`:"",e=`${i.name}|${i.status}|${t}`;e!==br&&(br=e,Ye(W2,i.name),Ye(X2,i.status),q2.innerHTML=t,Fs.classList.toggle("no-action",!i.action)),Fs.classList.add("visible")}const Rs=new N;function v_(i){if(!i||!i.pos)return;if(Rs.set(i.pos[0],i.pos[1],i.pos[2]).project(en),Rs.z>1||Rs.z<-1||Math.abs(Rs.x)>1.08||Math.abs(Rs.y)>1.12){Fs.classList.remove("visible");return}Fs.classList.add("visible");const t=window.innerWidth,e=window.innerHeight,n=t<=760,s=(Rs.x*.5+.5)*t,r=(-Rs.y*.5+.5)*e,o=n?Pe(s,t*.48,t*.52):Pe(s,118,t-118),a=n&&e>t,c=a?110:150,l=a?252:150,u=Pe(r,Math.min(c,e*.3),Math.max(c,e-l));Fs.style.left=`${Math.round(o)}px`,Fs.style.top=`${Math.round(u)}px`}function Cf(){const i=!Ht.inside&&D.tool==="fishing"?"pond":null;return Ht.findFocus(j,i)}function li(){const i=Cf();Ht.setHoveredPlot(i&&i.type==="plot"?i.plot.id:-1);const t=Rf(i);Ys(t),v_(t),x_(t)}function Hr(){Ht.setHoveredPlot(-1),Ys(null)}function __(){return{v:1,state:{day:D.day,time:D.time,coins:D.coins,xp:D.xp,level:D.level,seeds:{...D.seeds},inventory:{...D.inventory},fish:{...D.fish},water:D.water,upgrades:{...D.upgrades},animalCare:Object.fromEntries(kn.map(i=>{const t=xs(i.id);return[i.id,{ready:!!t.ready,t:Math.round((t.t||0)*10)/10}]})),tool:D.tool,daily:{...D.daily},quests:D.quests.map(i=>({...i})),stats:{...D.stats},settings:{...D.settings},player:{x:j.x,z:j.z},inside:!!D.inside,radio:D.radio!==!1,enteredCottage:!!D.enteredCottage,plots:Ht.plots.map(i=>({state:i.state,crop:i.crop,progress:i.progress,moisture:i.moisture}))}}}function Zs(){try{localStorage.setItem(au,JSON.stringify(__())),Os=!0,xu=!1,ya=0}catch{}}function Ge(){xu=!0}const Gi={x:0,y:0,run:!1};let Ns=0;const Nt={phase:"idle",t:0,dur:0,biteDur:2.2,target:new N,from:new N,reelFrom:new N,fish:null,rippleT:0};let Bs=0;const yu=new N,y_=new N,M_=new N;function w_(){const i=D.upgrades.lure?2:1,t=qi.map(s=>({f:s,w:s.weight*(s.rarity==="Rare"||s.rarity==="Legendary"?i:1)})),e=t.reduce((s,r)=>s+r.w,0);let n=Math.random()*e;for(const s of t)if(n-=s.w,n<=0)return s.f;return qi[0]}function Yi(i=!1,t=!0){Nt.phase!=="idle"&&(Nt.phase="idle",Nt.t=0,Nt.fish=null,Re.setBobber(0,0,0,!1),Re.hideLine(),i&&(re.fishMiss(),t||fe("It got away…",{sub:"Wait for the bobber to dip sharply, then reel in quickly.",icon:"fish"})),t||Oe())}function b_(){if(Nt.phase!=="idle"||D.tool!=="fishing"||Ht.inside)return;const i=ae.POND,t=i.x-j.x,e=i.z-j.z,n=Math.hypot(t,e)||1,s=(j.x-i.x)/n,r=(j.z-i.z)/n,o=Pe(n-(2.15+Math.random()*1.25),1,i.r*.72),a=(Math.random()-.5)*.95;let c=i.x+s*o-r*a,l=i.z+r*o+s*a;const u=Math.hypot(c-i.x,l-i.z);u>i.r*.8&&(c=i.x+(c-i.x)/u*i.r*.8,l=i.z+(l-i.z)/u*i.r*.8),Nt.target.set(c,.105,l),Nt.fish=null,Nt.phase="casting",Nt.t=0,Nt.dur=.62,Nt.rippleT=0,Bs=1,j.faceYaw=Math.atan2(t,e),j.faceTimer=.9;const h=Re.getRodTip(Je==="body",yu);Nt.from.copy(h),Re.setBobber(Nt.from.x,Nt.from.y,Nt.from.z,!0),re.fishingCast(),Oe()}function S_(){Nt.phase==="bite"&&(Nt.fish=w_(),Nt.phase="reeling",Nt.t=0,Nt.dur=.82,Nt.reelFrom.copy(Nt.target),Bs=1,re.splash(.75),Oe())}function E_(){const i=Nt.fish;if(Re.setBobber(0,0,0,!1),Re.hideLine(),i){D.fish[i.id]=(D.fish[i.id]||0)+1,D.stats.fishCaught=(D.stats.fishCaught||0)+1,Re.playCatch(i,yu.copy(Nt.target).setY(.28)),re.fishCatch(i.rarity);const t=i.rarity==="Rare"||i.rarity==="Legendary";Ht.burst(t?"magic":"water",Nt.target.x,.3,Nt.target.z,{n:t?16:12,spread:.9}),as(i.xp),bo(),rn.classList.contains("hidden")||(jn="",$i()),fe(`${i.name} caught!`,{sub:`${i.rarity} · ${i.size} · +${i.xp} XP · sells for ${i.sell} coins`,icon:"fish",tone:t?"gold":""}),Ge()}Nt.phase="idle",Nt.t=0,Nt.fish=null,Bs=1,Oe(),li()}function T_(i,t){if(Bs=Da(Bs,0,6,i),Nt.phase==="idle"){Re.hideLine(),Re.bobber.visible&&Re.setBobber(0,0,0,!1);return}if(Ht.inside||D.tool!=="fishing"||Math.hypot(j.x-ae.POND.x,j.z-ae.POND.z)>ae.POND.r+2.35){Yi(!1,!0);return}const e=Nt.phase;Nt.t+=i;const n=Re.getRodTip(Je==="body",yu),s=y_;if(e==="casting"){const r=Pe(Nt.t/Nt.dur,0,1);s.lerpVectors(Nt.from,Nt.target,r),s.y=lerp(Nt.from.y,.105,r)+Math.sin(r*Math.PI)*1.05,Re.setBobber(s.x,s.y,s.z,!0),Re.updateLine(n,s,.02,t),r>=1&&(Nt.phase="waiting",Nt.t=0,Nt.dur=1.8+Math.random()*2.6,Nt.rippleT=0,re.splash(.55),Re.spawnRipple(Nt.target.x,Nt.target.z,.95,1.45),Re.setBobber(Nt.target.x,.105,Nt.target.z,!0),Oe());return}if(e==="waiting"){Nt.rippleT-=i;const r=Math.max(0,(Nt.t-(Nt.dur-.7))/.7),o=r>0?Math.sin(t*22)*.014*r:0;s.set(Nt.target.x+Math.sin(t*1.7)*.015,.105+Math.sin(t*2.5)*.014+o,Nt.target.z+Math.cos(t*1.3)*.015),Re.setBobber(s.x,s.y,s.z,!0),Re.updateLine(n,s,.4,t),Nt.rippleT<=0&&(Nt.rippleT=.9+Math.random()*.7,Re.spawnRipple(Nt.target.x,Nt.target.z,.42,1)),Nt.t>=Nt.dur&&(Nt.phase="bite",Nt.t=0,Nt.dur=Nt.biteDur,Bs=1,re.fishBite(),Re.spawnRipple(Nt.target.x,Nt.target.z,1.25,1),fe("A fish is biting!",{sub:$e("Press E now to reel it in!","Tap the action button to reel it in!"),icon:"fish",tone:"gold"}),Oe());return}if(e==="bite"){s.set(Nt.target.x+Math.sin(t*24)*.045,.09-Math.abs(Math.sin(t*16))*.075,Nt.target.z+Math.cos(t*21)*.045),Re.setBobber(s.x,s.y,s.z,!0),Re.updateLine(n,s,.12,t),Nt.rippleT-=i,Nt.rippleT<=0&&(Nt.rippleT=.22,Re.spawnRipple(Nt.target.x,Nt.target.z,.9+Math.random()*.35,.9)),Nt.t>=Nt.dur&&(Yi(!0,!1),li());return}if(e==="reeling"){const r=Pe(Nt.t/Nt.dur,0,1),o=Nt.target.x-j.x,a=Nt.target.z-j.z,c=Math.hypot(o,a)||1,l=j.x+o/c*.85,u=j.z+a/c*.85,h=j.y+.75;s.lerpVectors(Nt.reelFrom,M_.set(l,h,u),r),s.y+=Math.sin(r*Math.PI)*.35,Re.setBobber(s.x,s.y,s.z,!0),Re.updateLine(n,s,.05*(1-r),t),r>=1&&E_()}}function Rf(i){if(!i)return null;const t=D.tool;if(i.type==="interior"){const n=i.spot,s=n.pos||[n.x,1.3,n.z];switch(n.id){case"bed":return{name:n.name,status:D.time>=20||D.time<5?"Soft and warm · lamps glowing":"Fresh sheets & a patchwork quilt",action:"Sleep until morning",icon:"moon",pos:s,usable:!0};case"fire":return{name:n.name,status:"A cozy crackling fire",action:"Warm up by the hearth",icon:"flame",pos:s,usable:!0};case"radio":return{name:n.name,status:D.radio?"Playing a gentle tune":"Switched off",action:D.radio?"Switch off the radio":"Switch on the radio",icon:"radio",pos:s,usable:!0};case"door":return{name:n.name,status:"Back to the farmyard",action:"Step outside",icon:"home",pos:s,usable:!0};case"kettle":return{name:n.name,status:"Steaming gently on the stove",action:"Pour a warm cup",icon:"cup",pos:s,usable:!0};case"shelf":return{name:n.name,status:"Journals, almanacs & pond notes",action:"Open farm journal",icon:"book",pos:s,usable:!0};default:return{name:n.name,status:"A cozy corner of home",action:"Take a look",icon:"home",pos:s,usable:!0}}}if(i.type==="animal"){const n=i.animal,s=n.def,r=Xi[s.product],o=xs(s.id),a=s.type==="sheep"?1.52:s.type==="duck"?1.02:1.24,c=[n.x,n.y+a,n.z],l=`${s.name} the ${s.kind}`;return o.ready?{name:l,status:`Ready to share ${r.name.toLowerCase()}`,action:`Collect ${r.name.toLowerCase()}`,icon:r.icon,pos:c,usable:!0}:{name:l,status:`Resting · ${Math.max(1,Math.ceil(o.t))}s until ${r.name.toLowerCase()}`,action:"Give a cuddle",icon:"paw",pos:c,usable:!0}}if(i.type==="plot"){const n=i.plot,s=[n.x,1.15,n.z];if(n.state==="wild")return t==="hoe"?{name:"Wild meadow bed",status:"Overgrown",action:"Till soil",icon:"hoe",pos:s,usable:!0}:{name:"Wild meadow bed",status:"Needs tilling",action:"",icon:"hoe",pos:s,blocked:"needHoe"};if(!n.crop){if(t==="hoe")return{name:"Soft tilled soil",status:"Ready to sow",action:"",icon:"hoe",pos:s,blocked:"readyToSow"};if(t==="water")return{name:"Soft tilled soil",status:"Nothing planted yet",action:"",icon:"water",pos:s,blocked:"nothingPlanted"};const l=An[t],u=D.seeds[t]||0;return u>0?{name:"Soft tilled soil",status:`${l.name} · ${u} seeds left`,action:`Sow ${l.name}`,icon:t,pos:s,usable:!0}:{name:"Soft tilled soil",status:`Out of ${l.name} seeds`,action:"",icon:t,pos:s,blocked:"noSeeds",seed:t}}const r=An[n.crop];if(n.progress>=1)return{name:`${r.name} · ripe`,status:"Ready to harvest",action:"Harvest",icon:n.crop,pos:[n.x,1.5,n.z],usable:!0};const o=Math.floor(n.progress*100),a=n.moisture>.45?"Watered":n.moisture>.08?"Damp":"Thirsty",c=[n.x,1.25,n.z];return t==="water"?D.water<=0?{name:r.name,status:`${a} · can empty`,action:"",icon:"water",pos:c,blocked:"canEmpty"}:n.moisture>.82?{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:"water",pos:c,blocked:"alreadyWet"}:{name:r.name,status:`${a} · ${o}% grown`,action:"Water",icon:"water",pos:c,usable:!0}:{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:n.crop,pos:c,blocked:a==="Thirsty"?"thirsty":"growing",pct:o}}const e=i.station;if(e.id==="home")return{name:e.name,status:D.time>=18.5||D.time<5?"Lights are on · door is open":"Blue door · warm & cozy inside",action:"Step inside",icon:"home",pos:[e.x,1.9,e.z],usable:!0};if(e.id==="stand"){const n=du(),s=n>0?`Your crate: ${n} coins`:"Open for trade";return{name:e.name,status:s,action:"Browse the farm stand",icon:"bag",pos:[e.x,2.1,e.z],usable:!0}}if(e.id==="pond"&&t==="fishing"){const n=[e.x,1.15,e.z];if(Nt.phase==="idle"){const s=hf();return{name:"Willow Pond",status:`Quiet water · five fish species${s?` · ${s} in crate`:""}`,action:"Cast fishing line",icon:"rod",pos:n,usable:!0}}if(Nt.phase==="casting")return{name:"Willow Pond",status:"Casting the line…",action:"",icon:"rod",pos:n};if(Nt.phase==="waiting")return{name:"Willow Pond",status:"Watching the bobber…",action:"Reel in line",icon:"rod",pos:n,usable:!0};if(Nt.phase==="bite")return{name:"Willow Pond",status:"A fish is biting!",action:"Reel it in!",icon:"fish",pos:n,usable:!0};if(Nt.phase==="reeling")return{name:"Willow Pond",status:"Reeling it in…",action:"",icon:"fish",pos:n}}if(e.id==="well"||e.id==="pond"){const n=D.water>=ps(),s=e.id==="well"?"Old Stone Well":"Willow Pond",r=[e.x,e.id==="well"?1.95:1.1,e.z],o=e.id==="pond"&&t!=="fishing"?" · hold rod (6) to fish":"";return n?{name:s,status:`Can is full · ${D.water}/${ps()}${o}`,action:"",icon:"water",pos:r,blocked:"canFull"}:{name:s,status:`Refill can · ${D.water}/${ps()}${o}`,action:e.id==="well"?"Refill watering can":"Fill at the pond",icon:"water",pos:r,usable:!0}}return null}function A_(i){if(i)switch(re.nope(),i.blocked){case"needHoe":fe("Use the hoe to till",{sub:$e("Press 1 to hold the hoe, then press E on a wild bed.","Tap the hoe in the hotbar, then tap the action button on a wild bed."),icon:"hoe"});break;case"readyToSow":fe("Pick a seed first",{sub:$e("Press 3, 4 or 5 to hold seeds, then press E on this bed.","Pick a seed in the hotbar, then tap the action button on this bed."),icon:"seed"});break;case"nothingPlanted":fe("Nothing planted yet",{sub:$e("Pick a seed (3–5) and press E on this soft soil.","Pick a seed in the hotbar and tap the action button on this soft soil."),icon:"seed"});break;case"noSeeds":{const t=An[i.seed];fe(`No ${t.name} seeds left`,{sub:"Buy a seed pack at the farm stand.",icon:i.seed});break}case"canEmpty":fe("Watering can is empty",{sub:"Refill it at the old well or the pond.",icon:"water"});break;case"alreadyWet":fe("Already nicely watered",{sub:"It will keep growing — come back when it is ripe.",icon:"water"});break;case"thirsty":fe("This crop is thirsty",{sub:$e("Press 2 for the watering can, then press E to water it.","Pick the watering can, then tap the action button to water it."),icon:"water"});break;case"growing":fe("Still growing…",{sub:`It is ${i.pct||0}% grown. Keep it watered and be patient.`,icon:"leaf"});break;case"canFull":fe("Your watering can is full",{sub:"Plenty of water for the garden.",icon:"water"});break}}function C_(i,t){if(!i||!t||!i.usable)return;Ai=af;const e=(n,s)=>{j.faceYaw=Math.atan2(n-j.x,s-j.z),j.faceTimer=.6};if(t.type==="interior"){const n=t.spot.id;if(n==="bed"){Yi(!1,!0),If();return}if(n==="fire"){re.hearth(),Ht.burst("magic",-3.4,.95,ae.INTERIOR.z+.4,{n:6,spread:.5});const s=["The hearth crackles and fills the room with golden warmth.","A log shifts in the grate — the cottage feels like a hug.","Toasty toes, warm hands, and nowhere else to be."];fe("Warmed by the hearth",{sub:s[Math.floor(Math.random()*s.length)],icon:"flame",tone:"gold"});return}if(n==="radio"){D.radio=!D.radio,Ht.setRadio(D.radio),re.radio(D.radio),Ge(),fe(D.radio?"Radio switched on":"Radio switched off",{sub:D.radio?"A soft little tune floats around the cottage.":"Quiet again — just the fire and the kettle.",icon:"radio"}),li();return}if(n==="door"){m_();return}if(n==="kettle"){re.tea();const s=["Chamomile and honey — the perfect cup for a farm morning.","A warm cup curls steam into the air. Take a slow sip.","Kettle tea tastes better when the fire is crackling."];fe("A warm cup of tea",{sub:s[Math.floor(Math.random()*s.length)],icon:"cup"});return}if(n==="shelf"){_o(),vu("journal");return}return}if(t.type==="animal"){const n=t.animal,s=n.def,r=Xi[s.product],o=xs(s.id);if(o.ready)o.ready=!1,o.t=P2(s.product),D.inventory[s.product]=(D.inventory[s.product]||0)+1,D.stats.goodies=(D.stats.goodies||0)+1,Ht.setAnimalReady(s.id,!1),Ht.hopAnimal(s.id),Ht.burst("magic",n.x,n.y+.85,n.z,{n:11,spread:.55}),re.goodie(s.product),e(n.x,n.z),as(C2[s.product]||2),Oe(),Ge(),rn.classList.contains("hidden")||(jn="",$i()),fe(`+1 ${r.name}`,{sub:`From ${s.name} the ${s.kind.toLowerCase()} · tucked into your crate`,icon:r.icon,tone:"gold"});else{Ht.hopAnimal(s.id),Ht.burst("magic",n.x,n.y+.7,n.z,{n:5,spread:.35}),re.pet(s.type),e(n.x,n.z);const a={chicken:[`${s.name} fluffs up with a happy little cluck.`,"A soft warm featherball."],sheep:[`${s.name} leans right into the cuddle.`,"Woolly, warm and content."],duck:[`${s.name} gives a cheerful little quack.`,"A splash of joy from the pond."]}[s.type]||[`${s.name} enjoys the company.`,"A gentle moment on the farm."];fe(`${s.name} says hello`,{sub:a[0],icon:"paw"})}return}if(t.type==="plot"){const n=t.plot;if(n.state==="wild"&&D.tool==="hoe"){n.state="tilled",n.crop=null,n.progress=0,n.moisture=0,n.popT=0,Ht.refreshPlot(n,!0),re.hoe(),Ht.burst("soil",n.x,.22,n.z,{n:13,spread:1.5}),D.stats.tilled+=1,e(n.x,n.z),fa("till",1),as(2),Oe(),Ge(),fe("Bed tilled",{sub:$e("Pick a seed (3–5) and press E to sow it.","Pick a seed in the hotbar, then tap the action button to sow it."),icon:"hoe"});return}if(n.state==="tilled"&&!n.crop&&An[D.tool]&&(D.seeds[D.tool]||0)>0){const s=D.tool,r=An[s];D.seeds[s]-=1,n.crop=s,n.progress=0,n.moisture=.12,Ht.refreshPlot(n,!0),re.plant(),Ht.burst("leaf",n.x,.32,n.z,{n:8,spread:1.1}),D.stats.planted+=1,e(n.x,n.z),bo(),fa("sow",1),as(3),Oe(),Ge(),fe(`${r.name} sown`,{sub:$e("Select the watering can (2) and press E to water it.","Pick the watering can and tap the action button to water it."),icon:s});return}if(n.crop&&n.progress>=1){const s=n.crop,r=An[s],o=1+(D.upgrades.basket?1:0);D.inventory[s]=(D.inventory[s]||0)+o,D.stats.harvested+=o,n.crop=null,n.progress=0,n.moisture=0,n.state="tilled",Ht.refreshPlot(n,!0),re.harvest(s),Ht.burst("harvest",n.x,1,n.z,{n:18,spread:1.4}),e(n.x,n.z),fa("harvest",o),as(r.xp),Oe(),Ge(),rn.classList.contains("hidden")||(jn="",$i()),fe(`+${o} ${r.name}`,{sub:`+${r.xp} XP · tucked into your crate`,icon:s,tone:"gold"});return}if(n.crop&&n.progress<1&&D.tool==="water"&&D.water>0&&n.moisture<=.82){D.water-=1,n.moisture=1,re.water(),Ht.burst("water",n.x,.9,n.z,{n:16,spread:1.3}),D.stats.watered+=1,e(n.x,n.z),fa("water",1),as(1),Ba(),Oe(),Ge();return}}else if(t.type==="station"){const n=t.station;if(n.id==="home"){p_();return}if(n.id==="stand"){I_();return}if(n.id==="pond"&&D.tool==="fishing"){if(Nt.phase==="idle"){b_();return}if(Nt.phase==="bite"){S_();return}if(Nt.phase==="waiting"){Yi(!1,!0),re.splash(.32),fe("Line reeled in",{sub:"Cast again whenever the water calls.",icon:"rod"}),Oe();return}return}if(n.id==="well"||n.id==="pond"){D.water=ps(),re.refill();const s=n.id==="pond"?j.x+Math.sin(j.heading)*.5:n.x,r=n.id==="pond"?j.z+Math.cos(j.heading)*.5:n.z;Ht.burst("water",s,1,r,{n:14,spread:1.1}),Ba(),Oe(),Ge(),fe("Watering can refilled",{sub:`${D.water}/${ps()} splashes ready${n.id==="pond"?" from Willow Pond":""}`,icon:"water"});return}}}function Mu(){if(Se!=="playing"||$s()||us>.001)return;const i=Cf(),t=Rf(i);t&&t.usable?C_(t,i):t&&t.blocked&&(us=.55,A_(t)),li()}function fa(i,t){if(!t)return;D.daily[i]=(D.daily[i]||0)+t;let e=!1;for(const n of D.quests)n.claimed||(D.daily[n.type]||0)>=n.target&&(n.claimed=!0,e=!0,D.coins+=n.reward,D.stats.earned+=n.reward,re.questDone(),fe("Little list complete!",{sub:`${n.label} · +${n.reward} coins`,icon:"check",tone:"gold"}),as(5));Tf(),e&&(Ws(!0),Oe(),Ge())}function as(i){D.xp+=i;let t=!1;for(;D.xp>=Na(D.level)&&(D.xp-=Na(D.level),D.level+=1,t=!0,!(D.level>999)););t&&(re.levelUp(),fe(`Farm level ${D.level}!`,{sub:"Your little homestead is flourishing.",icon:"sparkle",tone:"gold"}),Ht.burst("magic",j.x,1.2,j.z,{n:18,spread:1.2})),Ef(),Ge()}function wu(i){!zs.includes(i)||D.tool===i||(D.tool==="fishing"&&i!=="fishing"&&Yi(!1,!0),D.tool=i,Sf(),re.uiClick(),Oe(),Fr="",Ge(),Se==="playing"&&!$s()&&li())}function Ol(i){const t=zs.indexOf(D.tool);wu(zs[(t+i+zs.length)%zs.length])}function R_(i){const t=An[i];if(t){if(D.coins<t.seedCost){re.nope(),fe("Not enough coins yet",{sub:`${t.name} seeds cost ${t.seedCost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.seedCost,D.seeds[i]=(D.seeds[i]||0)+t.seedPack,re.purchase(),jn="",Ws(!0),bo(),$i(),Oe(),Ge(),fe(`+${t.seedPack} ${t.name} seeds`,{sub:`-${t.seedCost} coins · ready to sow`,icon:i})}}function P_(i){const t=cf.find(s=>s.id===i);if(!t)return;const e=D.upgrades[i]||0;if(e>=t.maxLevel)return;const n=t.cost(e);if(D.coins<n){re.nope(),fe("Not enough coins yet",{sub:`${t.name} costs ${n} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=n,D.upgrades[i]=e+1,re.purchase(),i==="can"&&(D.water=ps()),jn="",Ws(!0),Ba(),$i(),Oe(),Ge(),fe(`${t.name} acquired`,{sub:t.desc,icon:t.icon,tone:"gold"})}function L_(i){const t=lf.find(n=>n.id===i);if(!t)return;if(t.upgrade){const n=D.upgrades[t.id]||0;if(n>=t.maxLevel)return;if(D.coins<t.cost){re.nope(),fe("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.cost,D.upgrades[t.id]=n+1,re.purchase(),jn="",Ws(!0),$i(),Ge(),fe(`${t.name} ready`,{sub:t.desc,icon:t.icon,tone:"gold"});return}const e=kn.filter(n=>!(D.animals[n.id]&&D.animals[n.id].ready));if(!e.length){re.nope(),fe("Everyone is already ready",{sub:"Save your coins — your friends still have goodies to share.",icon:"paw"});return}if(D.coins<t.cost){re.nope(),fe("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.cost,re.purchase();for(const n of kn){const s=xs(n.id);if(s.ready)continue;s.ready=!0,s.t=0,Ht.setAnimalReady(n.id,!0);const r=Ht.animals.find(o=>o.def.id===n.id);r&&(Ht.hopAnimal(n.id),Ht.burst("magic",r.x,r.y+.9,r.z,{n:8,spread:.5}))}jn="",Ws(!0),$i(),Oe(),Ge(),fe("Treats shared!",{sub:`${e.length} friend${e.length===1?"":"s"} now have goodies ready.`,icon:t.icon,tone:"gold"})}function D_(){const i=du();if(i<=0){re.nope();return}let t=0;for(const e of Ia)t+=D.inventory[e]||0,D.inventory[e]=0;for(const e of lu)t+=D.inventory[e]||0,D.inventory[e]=0;for(const e of qi)t+=D.fish&&D.fish[e.id]||0,D.fish&&(D.fish[e.id]=0);D.coins+=i,D.stats.earned+=i,D.stats.sold+=t,re.coins(Math.min(8,Math.max(2,Math.round(t/2)))),jn="",Ws(!0),bo(),$i(),as(4),Oe(),Ge(),fe("Market day!",{sub:`+${i} coins from ${t} item${t===1?"":"s"}`,icon:"coin",tone:"gold"})}function Zi(i,t=!1){!i||i.classList.contains("hidden")||(i.classList.add("hidden"),i===xn&&(clearTimeout(Tr),wi.classList.remove("armed"),wi.innerHTML=`${Le("reset")} Reset farm`),t&&re.uiClick(),Ge())}function Pf(){rn.classList.contains("hidden")?xn.classList.contains("hidden")||Zi(xn,!0):Zi(rn,!0)}function _o(){Se!=="playing"||Xe||Cn||(rn.classList.contains("hidden")||Zi(rn,!1),Af(),vu("settings"),xn.classList.remove("hidden"),re.uiOpen(),Hr(),Ys(null),cn.clear(),Ks())}function I_(){Se!=="playing"||Xe||Cn||(jn="",$i(),wf(Mf),rn.classList.remove("hidden"),re.uiOpen(),Hr(),Ys(null),cn.clear(),Ks())}function Lf(i){ci=ff(i),gn.setPixelRatio(Math.min(window.devicePixelRatio||1,ci.pixelRatio)),gn.setSize(window.innerWidth,window.innerHeight,!1);const t=Ht.sun;t.castShadow=!!ci.shadows;const e=ci.shadowSize||2048;t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),gn.shadowMap.needsUpdate=!0}function Df(){const i=window.innerWidth,t=window.innerHeight;en.aspect=i/t,en.updateProjectionMatrix(),gn.setPixelRatio(Math.min(window.devicePixelRatio||1,ci.pixelRatio)),gn.setSize(i,t,!1)}let gs=-999;function Ki(i=!1){const t=Se==="title"?8.2:D.time;!i&&Math.abs(t-gs)<.004||(gs=t,Ht.applyTime(t))}function U_(){clearTimeout(Tr),_u();for(const t of Ga)clearTimeout(t);Ga.length=0;const i={...D.settings};try{localStorage.removeItem(au)}catch{}D=pu(),D.settings=i,Je=D.settings.view==="third"?"third":"body",Mo=!1,yf(),uf(),Ht.setInterior(!1),Ht.setRadio(!0),Yi(!1,!0),Re.reset(),j.x=ae.START.x,j.z=ae.START.z,j.vx=0,j.vz=0,j.speed=0,j.faceTimer=0,j.heading=Math.PI,Ht.resolve(j,.42),j.y=Ht.heightAt(j.x,j.z),Qt.yaw=0,Qt.pitch=Je==="body"?.06:.32,Qt.dist=8.4,Qt.tx=j.x,Qt.tz=j.z,Qt.ty=j.y+(Je==="body"?Ya:1.35),Ke.root.position.set(j.x,j.y,j.z),Ke.root.rotation.y=j.heading,Ai=0,us=0,Ns=0,si=0,os=0,Xe=!1,_i.classList.remove("show"),_i.setAttribute("aria-hidden","true"),yi={key:"",pct:-1,weather:""},ka="",Oa="",jn="",br="",Fr="",qa(),Gr(),Se==="playing"&&(So(),li()),gs=-999,Ki(!0),Zs(),Os=!0,$a(),fe("A fresh farm awaits",{sub:"Day 1 · clear skies and a pocketful of seeds.",icon:"leaf",tone:"gold"})}const Ga=[];function If(){if(Xe||Cn||Se!=="playing")return;Xe=!0,Yi(!1,!0),j.vx=0,j.vz=0,j.speed=0,Hr(),Ys(null);const i=D.time%24;Ye(c_,i>=19||i<5?"Sweet dreams…":"A cozy nap until morning…"),_i.classList.add("show"),_i.setAttribute("aria-hidden","false"),re.uiOpen(),Ga.push(setTimeout(()=>{if(Se!=="playing"){Xe=!1,_i.classList.remove("show"),_i.setAttribute("aria-hidden","true");return}N_()},1150)),Ga.push(setTimeout(()=>{_i.classList.remove("show"),_i.setAttribute("aria-hidden","true"),Xe=!1,Se==="playing"&&(fe(`Day ${D.day} · ${fu()}`,{sub:"A fresh morning. The farm is waking up.",icon:"sun",tone:"gold"}),li())},2350))}function N_(){D.day+=1,D.time=6.5,D.water=ps();for(const i of Ht.plots)if(i.crop&&i.progress<1){i.moisture=Math.min(1,Math.max(i.moisture,.35)+.45);const t=i.progress;i.progress=Math.min(1,i.progress+.12),t<1&&i.progress>=1&&Nf(i,!0)}for(const i of kn){const t=xs(i.id);t.ready=!0,t.t=0,Ht.setAnimalReady(i.id,!0)}D.daily={till:0,sow:0,water:0,harvest:0},D.quests=Ua(D.day),yi={key:"",pct:-1,weather:""},Ki(!0),Gr(),Zs(),re.uiOpen()}const Qt={yaw:0,pitch:.3,dist:8.4,tx:j.x,ty:1.35,tz:j.z},p0={t:0},Ya=1.57;function Uf(i,t=!1){const e=t?1:1-Math.exp(-14*i);if(Qt.tx+=(j.x-Qt.tx)*e,Qt.tz+=(j.z-Qt.tz)*e,Je==="body"){const l=Math.sin(os*2)*.018*Math.min(1,si),u=j.y+Ya+l;Qt.ty+=(u-Qt.ty)*(t?1:1-Math.exp(-20*i));const h=Math.cos(Qt.pitch),f=Math.sin(Qt.pitch);en.position.set(Qt.tx,Qt.ty,Qt.tz),en.lookAt(Qt.tx-Math.sin(Qt.yaw)*h,Qt.ty-f,Qt.tz-Math.cos(Qt.yaw)*h),en.updateMatrixWorld(!0);return}Qt.ty+=(j.y+1.35-Qt.ty)*e;const n=Math.cos(Qt.pitch),s=Math.sin(Qt.pitch),r=Ht.inside?Math.min(Qt.dist,4.2):Qt.dist;let o=Qt.tx+Math.sin(Qt.yaw)*n*r,a=Qt.tz+Math.cos(Qt.yaw)*n*r,c=Qt.ty+s*r;if(Ht.inside){const l=ae.INTERIOR;o=Pe(o,l.minX+.26,l.maxX-.26),a=Pe(a,l.minZ+.26,l.maxZ-.26),c=Pe(c,l.floorY+.42,l.floorY+2.82)}else{const l=Ht.heightAt(o,a)+.5;c<l&&(c=l)}en.position.set(o,c,a),en.lookAt(Qt.tx,Qt.ty,Qt.tz),en.updateMatrixWorld(!0)}function So(){Qt.tx=j.x,Qt.tz=j.z,Qt.ty=j.y+(Je==="body"?Ya:1.35),Uf(0,!0)}function bu(i){p0.t+=i;const t=p0.t,e=-3.1+Math.sin(t*.07)*.45,n=-2.2+Math.cos(t*.06)*.35;en.position.set(1.7+Math.sin(t*.11)*.9,6.7+Math.sin(t*.19)*.2,21.6+Math.cos(t*.09)*.7),en.lookAt(e,1.55,n)}function z_(i){if(D.time+=i*T2,D.time>=24){D.time=24,kl(),If();return}kl()}function Nf(i,t=!1){t||(Ht.burst("magic",i.x,1.25,i.z,{n:10,spread:1}),fe(`${An[i.crop].name} is ready!`,{sub:$e("Head over and press E to harvest it.","Head over and tap the action button to harvest it."),icon:i.crop,tone:"gold"}),Oe())}function F_(i){for(const t of Ht.plots)if(t.moisture>0&&(t.moisture=Math.max(0,t.moisture-i/78)),t.crop&&t.progress<1&&t.moisture>.05){const e=t.progress;t.progress=Math.min(1,t.progress+i/An[t.crop].growTime),e<1&&t.progress>=1&&Nf(t)}}function k_(i){const t=D.upgrades.cozy?1.3:1;for(const e of kn){const n=xs(e.id);if(n.ready||(n.t-=i*t,n.t>0))continue;n.t=0,n.ready=!0,Ht.setAnimalReady(e.id,!0);const s=Ht.animals.find(r=>r.def.id===e.id);s&&(Ht.hopAnimal(e.id),Ht.burst("magic",s.x,s.y+.9,s.z,{n:8,spread:.5}),Math.hypot(j.x-s.x,j.z-s.z)<12&&fe(`${e.name} has something for you`,{sub:`Fresh ${Xi[e.product].name.toLowerCase()} is ready to collect.`,icon:Xi[e.product].icon,tone:"gold"})),Oe()}}function O_(){let i=0,t=0;(cn.has("KeyD")||cn.has("ArrowRight"))&&(i+=1),(cn.has("KeyA")||cn.has("ArrowLeft"))&&(i-=1),(cn.has("KeyW")||cn.has("ArrowUp"))&&(t+=1),(cn.has("KeyS")||cn.has("ArrowDown"))&&(t-=1),Fe.active&&(i+=Fe.x,t-=Fe.y),i+=Gi.x,t-=Gi.y;const e=Math.hypot(i,t);return e>1&&(i/=e,t/=e),{ix:i,iz:t,mag:Math.min(1,e)}}function B_(i,t,e){const n=Ke,s=j.speed||0,r=s>.25,o=r?Pe(s/4,0,1.12)*(.78+e*.32):0;si=Da(si,o,11,i),r&&(os+=i*(7.8+e*3.3));const a=Math.sin(os)*si;n.legs[0].rotation.x=a*.72,n.legs[1].rotation.x=-a*.72;const c=Ai>0?Math.sin((1-Ai/af)*Math.PI):0;n.armL.rotation.x=.05-a*.58+c*.5,n.armL.rotation.z=.09;const l=D.tool==="water"?.85:2.1;n.armR.rotation.x=-.24+a*.5-c*l,n.armR.rotation.z=-.07-(D.tool==="water"?c*.22:0),n.visual.position.y=Math.abs(Math.sin(os))*.055*si+Math.sin(t*1.5)*.008*(1-Math.min(1,si*2)),n.visual.rotation.x=.085*e*Math.min(1,si)+c*.07,n.visual.rotation.z=Math.sin(os)*.028*si;const u=1-Math.min(1,si*2.2);n.head.rotation.y=Math.sin(t*.55)*.13*u+Math.sin(t*.27)*.05,n.head.rotation.x=c*.14-.02,n.torso.rotation.y=a*.1,n.torso.rotation.z=Math.sin(os)*.02*si}function G_(i){us=Math.max(0,us-i),us<.001&&(us=0),Ai=Math.max(0,Ai-i),j.faceTimer=Math.max(0,j.faceTimer-i);const{ix:t,iz:e,mag:n}=O_(),s=n>.55&&(cn.has("ShiftLeft")||cn.has("ShiftRight")||Gi.run),r=(s?6.5:4)*D2(),o=Math.sin(Qt.yaw),a=Math.cos(Qt.yaw),c=-o*e+a*t,l=-a*e-o*t;j.vx=Da(j.vx,c*r,n>.04?13:16,i),j.vz=Da(j.vz,l*r,n>.04?13:16,i),Math.abs(j.vx)<.01&&Math.abs(j.vz)<.01&&(j.vx=0,j.vz=0);const u=j.x,h=j.z;j.x+=j.vx*i,j.z+=j.vz*i,Ht.resolve(j,.42);const f=j.x-u,d=j.z-h,m=i>0?Math.hypot(f,d)/i:0;j.y=Ht.heightAt(j.x,j.z),j.speed=m,n>.08&&m>.25?(j.faceTimer=0,j.heading+=jh(j.heading,Math.atan2(c,l))*(1-Math.exp(-13*i))):j.faceTimer>0&&(j.heading+=jh(j.heading,j.faceYaw)*(1-Math.exp(-11*i)));const v=s?1.8:1.32;if(m>.6){if(Ns+=m*i,Ns>=v){Ns-=v;const p=Ht.surfaceAt(j.x,j.z);re.footstep(p,s),s&&p!=="wood"&&p!=="sand"&&Ht.burst("dust",j.x,.08,j.z,{n:1,spread:.28})}}else Ns=Math.min(Ns,v*.45);Ke.root.position.set(j.x,j.y,j.z),Ke.root.rotation.y=j.heading;const g=Pe((m-4)/2.5,0,1);B_(i,performance.now()/1e3,g)}function Su(){if(Se!=="title")return;_u(),Se="playing";try{re.setEnabled(!!D.settings.sound),re.setMusicEnabled(!!D.settings.music),re.start().catch(()=>{})}catch{}re.resume(),re.uiOpen(),mu.classList.add("hidden"),df.classList.remove("hidden"),xn.classList.add("hidden"),rn.classList.add("hidden");const i=Ff||window.innerWidth<=760||window.innerHeight<=560;mf.classList.toggle("collapsed",i),zl.setAttribute("aria-expanded",String(!i)),_i.classList.remove("show"),_i.setAttribute("aria-hidden","true"),ls&&ls.classList.remove("show"),Xe=!1,Je=D.settings.view==="third"?"third":"body",Mo=!!D.enteredCottage,Ht.setInterior(!!D.inside),Ht.setRadio(D.radio!==!1),Nt.phase="idle",Nt.t=0,Nt.fish=null,Re.reset();const t=ae.INTERIOR;D.inside?(j.x=Pe(D.player.x,t.minX+.45,t.maxX-.45),j.z=Pe(D.player.z,t.minZ+.45,t.maxZ-.45)):(j.x=D.player.x,j.z=D.player.z),Ht.resolve(j,.42),j.vx=0,j.vz=0,j.speed=0,j.faceTimer=0,j.y=Ht.heightAt(j.x,j.z),Qt.yaw=D.inside?t.entry.yaw:0,j.heading=Qt.yaw+Math.PI,Qt.pitch=Je==="body"?.06:.32,Qt.dist=D.inside?Math.min(8.4,4.2):8.4,Qt.tx=j.x,Qt.tz=j.z,Qt.ty=j.y+(Je==="body"?Ya:1.35),Ke.root.position.set(j.x,j.y,j.z),Ke.root.rotation.y=j.heading,Ai=0,us=0,Ns=0,si=0,os=0,yi={key:"",pct:-1,weather:""},jn="",ka="",Oa="",br="",Fr="",qa(),Br(),So(),gs=-999,Ki(!0),Gr(),li();const e=Os;Zs(),fe(e?"Welcome back to ReFarm":"Welcome to ReFarm",{sub:e?D.inside?`Day ${D.day} · home at Rosewood Cottage`:`Day ${D.day} · ${D.coins} coins in your pocket`:"Start by tilling a wild bed with your hoe.",icon:"leaf",tone:"gold"})}function H_(){Se!=="playing"||Cn||(Yi(!1,!0),Re.hideCatch(),D.player.x=j.x,D.player.z=j.z,Zi(rn,!1),Zi(xn,!1),Zs(),_u(),Se="title",Ht.setInterior(!1),Ht.setRadio(D.radio!==!1),df.classList.add("hidden"),mu.classList.remove("hidden"),Hr(),Ys(null),Br(),cn.clear(),Ks(),re.uiClick(),$a(),yi={key:"",pct:-1,weather:""},gs=-999,Ki(!0),bu(0))}const cn=new Set;window.addEventListener("keydown",i=>{const t=i.target&&i.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;if(i.code==="Escape"){Se==="playing"&&!Xe&&!Cn&&(!rn.classList.contains("hidden")||!xn.classList.contains("hidden")?Pf():_o(),i.preventDefault());return}if(Se==="title"){(i.code==="Enter"||i.code==="Space")&&(i.preventDefault(),Su());return}if(Se!=="playing"||Xe||Cn||!rn.classList.contains("hidden")||!xn.classList.contains("hidden"))return;(i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="Space"||i.code==="Tab")&&i.preventDefault();const e=/^(?:Digit|Numpad)([1-6])$/.exec(i.code);if(e){wu(zs[Number(e[1])-1]),i.preventDefault();return}if(i.code==="KeyE"||i.code==="Enter"){i.repeat||Mu(),i.preventDefault();return}if(i.code==="KeyQ"||i.code==="Tab"){i.repeat||Ol(i.shiftKey?-1:1),i.preventDefault();return}if(i.code==="KeyV"){i.repeat||gu(),i.preventDefault();return}if(i.code==="KeyP"||i.code==="KeyM"){i.repeat||_o(),i.preventDefault();return}cn.add(i.code)});window.addEventListener("keyup",i=>{cn.delete(i.code)});const Fe={active:!1,id:null,x:0,y:0,cx:0,cy:0,max:32};function zf(i){let t=i.clientX-Fe.cx,e=i.clientY-Fe.cy;const n=Math.hypot(t,e);n>Fe.max&&(t*=Fe.max/n,e*=Fe.max/n),Fl.style.transform=`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px)`,Fe.x=t/Fe.max,Fe.y=e/Fe.max}function Ks(){Fe.active=!1,Fe.id=null,Fe.x=0,Fe.y=0,Fl&&(Fl.style.transform="translate(0px, 0px)"),za&&za.classList.remove("active")}ks.addEventListener("pointerdown",i=>{if(Se!=="playing"||$s())return;i.preventDefault(),i.stopPropagation();try{ks.setPointerCapture(i.pointerId)}catch{}const t=ks.getBoundingClientRect();Fe.active=!0,Fe.id=i.pointerId,Fe.cx=t.left+t.width/2,Fe.cy=t.top+t.height/2,Fe.max=Math.max(20,t.width*.31),za.classList.add("active"),zf(i)});ks.addEventListener("pointermove",i=>{!Fe.active||i.pointerId!==Fe.id||(i.preventDefault(),zf(i))});function Eu(i){Fe.active&&i.pointerId===Fe.id&&Ks()}ks.addEventListener("pointerup",Eu);ks.addEventListener("pointercancel",Eu);ks.addEventListener("lostpointercapture",Eu);const Gn=new Map;let pi=null,ms=null;function Tu(){const i=Array.from(Gn.values());return i.length<2?1:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1}function Au(i){if(Gn.has(i.pointerId))if(Gn.delete(i.pointerId),Gn.size===1){const t=Gn.entries().next().value;pi={id:t[0],x:t[1].x,y:t[1].y},ms=null}else Gn.size===0?(pi=null,ms=null,Kn.classList.remove("dragging")):ms=Tu()}Kn.addEventListener("pointerdown",i=>{if(!(Se!=="playing"||$s())&&!(i.pointerType==="mouse"&&i.button!==0)){try{Kn.setPointerCapture(i.pointerId)}catch{}Gn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Gn.size===1?(pi={id:i.pointerId,x:i.clientX,y:i.clientY},Kn.classList.add("dragging")):Gn.size===2&&(pi=null,ms=Tu())}});Kn.addEventListener("pointermove",i=>{const t=Gn.get(i.pointerId);if(t){if(t.x=i.clientX,t.y=i.clientY,Gn.size===1&&pi&&pi.id===i.pointerId){const e=i.clientX-pi.x,n=i.clientY-pi.y;pi.x=i.clientX,pi.y=i.clientY,Qt.yaw-=e*.0048,Je==="body"?Qt.pitch=Pe(Qt.pitch+n*.0038,-1,1.12):Qt.pitch=Pe(Qt.pitch+n*.0036,.06,.92)}else if(Gn.size===2&&ms){const e=Tu();Je!=="body"&&(Qt.dist=Pe(Qt.dist*(ms/e),4.6,13)),ms=e}}});Kn.addEventListener("pointerup",Au);Kn.addEventListener("pointercancel",Au);Kn.addEventListener("lostpointercapture",i=>{Gn.has(i.pointerId)&&Au(i)});Kn.addEventListener("wheel",i=>{Se!=="playing"||$s()||(i.preventDefault(),Je!=="body"&&(Qt.dist=Pe(Qt.dist+i.deltaY*.0045,4.6,13)))},{passive:!1});Kn.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("blur",()=>{cn.clear(),Ks(),Gn.clear(),pi=null,ms=null,Kn.classList.remove("dragging")});const da={};function V_(){Gi.x=0,Gi.y=0,Gi.run=!1;const i=navigator.getGamepads?navigator.getGamepads():null;let t=null;if(i){for(let M=0;M<i.length;M++)if(i[M]&&i[M].connected){t=i[M];break}}if(!t){for(const M in da)da[M]=!1;return}const e=M=>!!(t.buttons[M]&&t.buttons[M].pressed),n=M=>{const w=e(M),_=!!da[M];return da[M]=w,w&&!_},s=M=>{const w=Math.abs(M||0);return w<.2?0:Math.sign(M)*((w-.2)/.8)},r=n(0),o=n(1),a=n(3),c=n(4),l=n(5),u=n(9),h=n(12),f=n(13),d=n(14),m=n(15);if(Se==="title"){(r||u)&&Su();return}if(Se!=="playing"||Xe)return;const v=xn.classList.contains("hidden")?rn.classList.contains("hidden")?null:rn:xn;if(v){if(o||u){Pf();return}const M=Pi("button:not([disabled])",v).filter(C=>C.getClientRects().length>0),w=M.filter(C=>!C.classList.contains("modal-close")),_=w.length?w:M;if(!_.length)return;let E=_.indexOf(document.activeElement);const A=(f||m?1:0)-(h||d?1:0);if(A){const C=E<0?A>0?0:_.length-1:(E+A+_.length)%_.length;_[C].focus(),re.uiClick();return}if(r){const C=_[E>=0?E:0];C&&(C.click(),requestAnimationFrame(()=>{if(!v.classList.contains("hidden")&&!v.contains(document.activeElement)){const U=Pi("button:not([disabled])",v).filter(S=>S.getClientRects().length>0&&!S.classList.contains("modal-close"));U[0]&&U[0].focus()}}))}return}if(Cn)return;r&&Mu(),a&&gu(),(o||u)&&_o(),c&&Ol(-1),l&&Ol(1);let g=t.axes[0]||0,p=t.axes[1]||0;e(14)?g=-1:e(15)&&(g=1),e(12)?p=-1:e(13)&&(p=1),Gi.x=s(g),Gi.y=s(p),Gi.run=e(7)||e(6)||e(10)||e(11)}const Ff=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),W_=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);(Ff||navigator.maxTouchPoints>0&&!W_)&&document.body.classList.add("touch-ui");window.addEventListener("touchstart",()=>{document.body.classList.contains("touch-ui")||document.body.classList.add("touch-ui")},{passive:!0,once:!0});function X_(){Se!=="playing"||Xe||(wi.classList.contains("armed")?(clearTimeout(Tr),Zi(xn,!1),U_()):(wi.classList.add("armed"),wi.innerHTML=`${Le("reset")} ${$e("Click again to reset","Tap again to reset")}`,clearTimeout(Tr),Tr=setTimeout(()=>{wi.classList.remove("armed"),wi.innerHTML=`${Le("reset")} Reset farm`},3e3),re.uiClick()))}function q_(i){if(!["auto","high","low"].includes(i))return;D.settings.quality=i,Lf(i),Af(),re.uiClick(),Ge();const t={auto:`Graphics: ${ci.label}`,high:"Graphics: High",low:"Graphics: Lite"},e={auto:"Balanced automatically for this device.",high:"Shadows and crisp pixels enabled.",low:"Lighter effects for smoother play."};fe(t[i],{sub:e[i],icon:"sparkle"})}ee("#btn-start").addEventListener("click",()=>Su());Pi("#hotbar .slot").forEach(i=>i.addEventListener("click",()=>{Se==="playing"&&!$s()&&wu(i.dataset.slot)}));_a.addEventListener("click",()=>Mu());Nl.addEventListener("click",()=>{D.settings.sound=!D.settings.sound,wo(),D.settings.sound&&re.uiClick(),Ge()});G2.addEventListener("click",()=>{Se==="playing"&&!Xe&&!Cn&&_o()});Us&&Us.addEventListener("click",()=>gu());zl.addEventListener("click",()=>{const i=mf.classList.toggle("collapsed");zl.setAttribute("aria-expanded",String(!i)),re.uiClick()});Pi("[data-close]").forEach(i=>i.addEventListener("click",()=>Zi(document.getElementById(i.dataset.close),!0)));[rn,xn].forEach(i=>i.addEventListener("pointerdown",t=>{t.target===i&&Zi(i,!0)}));a_.addEventListener("click",()=>Zi(xn,!0));o_.addEventListener("click",()=>H_());wi.addEventListener("click",X_);xf.addEventListener("click",()=>{D.settings.sound=!D.settings.sound,wo(),D.settings.sound&&re.uiClick(),Ge()});vf.addEventListener("click",()=>{D.settings.music=!D.settings.music,wo(),re.uiClick(),Ge()});_f.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("button[data-quality]"):null;t&&q_(t.dataset.quality)});gf.addEventListener("click",()=>{Se==="playing"&&!Xe&&D_()});rn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-shop-tab]");if(e){wf(e.dataset.shopTab),re.uiClick();return}const n=t.closest("[data-buy-seed]");if(n){R_(n.dataset.buySeed);return}const s=t.closest("[data-buy-care]");if(s){L_(s.dataset.buyCare);return}const r=t.closest("[data-buy-upgrade]");r&&P_(r.dataset.buyUpgrade)});xn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-menu-tab]");e&&(vu(e.dataset.menuTab),re.uiClick())});window.addEventListener("resize",Df);window.addEventListener("orientationchange",()=>setTimeout(Df,120));window.addEventListener("pagehide",()=>{Se==="playing"&&Zs()});document.addEventListener("visibilitychange",()=>{document.hidden&&(cn.clear(),Ks(),Se==="playing"&&Zs())});Kn.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("ReFarm: WebGL context lost")},!1);let io=0,_r=0;function kf(i){requestAnimationFrame(kf),io||(io=i);const t=(i-io)/1e3;if(io=i,document.hidden)return;const e=Math.min(.05,Math.max(1e-4,t));if(V_(),Se==="title"||Se==="loading"){_r+=e,bu(e),Ki(),Ht.update(e,_r,{}),gn.render(zr,en);return}const n=$s(),s=n?0:e;n?(j.vx=0,j.vz=0,j.speed=0,Ai>0&&(Ai=Math.max(0,Ai-e))):(_r+=e,z_(e),Xe||(F_(e),k_(e),G_(e))),Uf(e),!n&&!Xe&&T_(e,_r),Re.update(s,_r,en,Bs),!n&&!Xe?(li(),kc+=e,kc>.8&&(kc=0,Oe()),ya+=e,xu&&ya>.8&&(ya=0,Zs())):(Hr(),Ys(null)),Ki(),Ht.update(s,_r,{x:j.x,z:j.z}),re.update(n?0:e,{hour:(D.time%24+24)%24,pondDist:Math.hypot(j.x-ae.POND.x,j.z-ae.POND.z)}),gn.render(zr,en)}d_(co?co.state:null);uf();Lf(D.settings.quality);Je=D.settings.view==="third"?"third":"body";Mo=!!D.enteredCottage;Ht.setInterior(!1);Ht.setRadio(D.radio!==!1);j.x=D.player.x;j.z=D.player.z;if(D.inside){const i=ae.INTERIOR;j.x=Pe(j.x,i.minX+.45,i.maxX-.45),j.z=Pe(j.z,i.minZ+.45,i.maxZ-.45),j.y=i.floorY}else Ht.resolve(j,.42),j.y=Ht.heightAt(j.x,j.z);j.heading=Math.PI;Ke.root.position.set(j.x,j.y,j.z);Ke.root.rotation.y=j.heading;qa();Gr();$a();gs=-999;Ki(!0);bu(0);gn.render(zr,en);Se="title";io=0;requestAnimationFrame(kf);requestAnimationFrame(()=>{requestAnimationFrame(()=>{vr&&vr.classList.add("done"),mu.classList.remove("hidden"),setTimeout(()=>{vr&&vr.parentNode&&vr.parentNode.removeChild(vr)},900)})});
