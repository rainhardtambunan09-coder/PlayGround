(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ol="180",zf=0,zl=1,Bf=2,xh=1,yh=2,Ei=3,Di=0,wn=1,Oe=2,Yi=0,tr=1,Xo=2,Bl=3,kl=4,kf=5,us=100,Gf=101,Hf=102,Vf=103,Wf=104,Xf=200,qf=201,Yf=202,$f=203,sc=204,rc=205,Zf=206,Jf=207,Kf=208,jf=209,Qf=210,td=211,ed=212,nd=213,id=214,oc=0,ac=1,cc=2,ir=3,lc=4,uc=5,hc=6,fc=7,al=0,sd=1,rd=2,$i=0,od=1,ad=2,cd=3,Mh=4,ld=5,ud=6,hd=7,Sh=300,sr=301,rr=302,qo=303,dc=304,aa=306,or=1e3,Je=1001,pc=1002,Vn=1003,fd=1004,eo=1005,Jn=1006,pa=1007,Xi=1008,mi=1009,bh=1010,wh=1011,zr=1012,cl=1013,xs=1014,ui=1015,$r=1016,ll=1017,ul=1018,Br=1020,Eh=35902,Th=35899,Ah=1021,Ch=1022,ii=1023,kr=1026,Gr=1027,hl=1028,fl=1029,Rh=1030,dl=1031,pl=1033,zo=33776,Bo=33777,ko=33778,Go=33779,mc=35840,gc=35841,vc=35842,_c=35843,xc=36196,yc=37492,Mc=37496,Sc=37808,bc=37809,wc=37810,Ec=37811,Tc=37812,Ac=37813,Cc=37814,Rc=37815,Pc=37816,Lc=37817,Dc=37818,Ic=37819,Uc=37820,Nc=37821,Fc=36492,Oc=36494,zc=36495,Bc=36283,kc=36284,Gc=36285,Hc=36286,dd=3200,pd=3201,ml=0,md=1,Wi="",un="srgb",ar="srgb-linear",Yo="linear",Se="srgb",Rs=7680,Gl=519,gd=512,vd=513,_d=514,Ph=515,xd=516,yd=517,Md=518,Sd=519,Vc=35044,bd=35048,Hl="300 es",hi=2e3,$o=2001;class pr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ma=Math.PI/180,Wc=180/Math.PI;function Pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function wd(i,t){return(i%t+t)%t}function ga(i,t,e){return(1-e)*i+e*t}function ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ni{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a;const p=c*f+l*d+u*m+h*v,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const T=Math.sqrt(S),R=Math.atan2(T,p*w);g=Math.sin(g*R)/T,a=Math.sin(a*R)/T}const _=a*w;if(c=c*g+f*_,l=l*g+d*_,u=u*g+m*_,h=h*g+v*_,g===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-a*d,t[e+2]=l*m+u*d+a*f-c*h,t[e+3]=u*m-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new U,Vl=new Ni;class ee{constructor(t,e,n,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],w=s[1],S=s[4],_=s[7],T=s[2],R=s[5],C=s[8];return r[0]=o*v+a*w+c*T,r[3]=o*g+a*S+c*R,r[6]=o*p+a*_+c*C,r[1]=l*v+u*w+h*T,r[4]=l*g+u*S+h*R,r[7]=l*p+u*_+h*C,r[2]=f*v+d*w+m*T,r[5]=f*g+d*S+m*R,r[8]=f*p+d*_+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new ee;function Lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){const i=Zo("canvas");return i.style.display="block",i}const Wl={};function Hr(i){i in Wl||(Wl[i]=!0,console.warn(i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Xl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){const i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:t,whitePoint:n,transfer:Yo,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const xe=Ad();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class Cd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Zo("canvas")),Ps.width=t.width,Ps.height=t.height;const s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rd=0;class gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pd=0;const ya=new U;class pn extends pr{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,n=Je,s=Je,r=Jn,o=Xi,a=ii,c=mi,l=pn.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Pi(),this.name="",this.source=new gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Je:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Je:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Sh;pn.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,_=(d+1)/2,T=(p+1)/2,R=(u+f)/4,C=(h+v)/4,L=(m+g)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=C/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(h-v)/w,this.z=(f-u)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ld extends pr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new pn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new gl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ys extends Ld{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dh extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dd extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),io.subVectors(this.max,xr),Ls.subVectors(t.a,xr),Ds.subVectors(t.b,xr),Is.subVectors(t.c,xr),zi.subVectors(Ds,Ls),Bi.subVectors(Is,Ds),Qi.subVectors(Ls,Is);let e=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-Qi.z,Qi.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,Qi.z,0,-Qi.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-Qi.y,Qi.x,0];return!Ma(e,Ls,Ds,Is,io)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Ls,Ds,Is,io))?!1:(so.crossVectors(zi,Bi),e=[so.x,so.y,so.z],Ma(e,Ls,Ds,Is,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const yi=[new U,new U,new U,new U,new U,new U,new U,new U],jn=new U,no=new bs,Ls=new U,Ds=new U,Is=new U,zi=new U,Bi=new U,Qi=new U,xr=new U,io=new U,so=new U,ts=new U;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);const a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Id=new bs,yr=new U,Sa=new U;class mr{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);const e=yr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Sa)),this.expandByPoint(yr.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Mi=new U,ba=new U,ro=new U,ki=new U,wa=new U,oo=new U,Ea=new U;class Ih{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ba.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(ba);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=ki.dot(this.direction),c=-ki.dot(ro),l=ki.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ba).addScaledVector(ro,f),d}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){wa.subVectors(e,t),oo.subVectors(n,t),Ea.crossVectors(wa,oo);let o=this.direction.dot(Ea),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);const c=a*this.direction.dot(oo.crossVectors(ki,oo));if(c<0)return null;const l=a*this.direction.dot(wa.cross(ki));if(l<0||c+l>o)return null;const u=-a*ki.dot(Ea);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,m,v,g){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,v,g)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,m=l*u,v=l*h;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,m=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,v=a*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Nd)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Gi.crossVectors(n,On),Gi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Gi.crossVectors(n,On)),Gi.normalize(),ao.crossVectors(On,Gi),s[0]=Gi.x,s[4]=ao.x,s[8]=On.x,s[1]=Gi.y,s[5]=ao.y,s[9]=On.y,s[2]=Gi.z,s[6]=ao.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],w=n[3],S=n[7],_=n[11],T=n[15],R=s[0],C=s[4],L=s[8],M=s[12],y=s[1],I=s[5],V=s[9],Y=s[13],Z=s[2],K=s[6],nt=s[10],it=s[14],J=s[3],mt=s[7],bt=s[11],Ct=s[15];return r[0]=o*R+a*y+c*Z+l*J,r[4]=o*C+a*I+c*K+l*mt,r[8]=o*L+a*V+c*nt+l*bt,r[12]=o*M+a*Y+c*it+l*Ct,r[1]=u*R+h*y+f*Z+d*J,r[5]=u*C+h*I+f*K+d*mt,r[9]=u*L+h*V+f*nt+d*bt,r[13]=u*M+h*Y+f*it+d*Ct,r[2]=m*R+v*y+g*Z+p*J,r[6]=m*C+v*I+g*K+p*mt,r[10]=m*L+v*V+g*nt+p*bt,r[14]=m*M+v*Y+g*it+p*Ct,r[3]=w*R+S*y+_*Z+T*J,r[7]=w*C+S*I+_*K+T*mt,r[11]=w*L+S*V+_*nt+T*bt,r[15]=w*M+S*Y+_*it+T*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],w=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,S=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,_=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,T=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,R=e*w+n*S+s*_+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=w*C,t[1]=(v*f*r-h*g*r-v*s*d+n*g*d+h*s*p-n*f*p)*C,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*C,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*C,t[4]=S*C,t[5]=(u*g*r-m*f*r+m*s*d-e*g*d-u*s*p+e*f*p)*C,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*C,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*C,t[8]=_*C,t[9]=(m*h*r-u*v*r-m*n*d+e*v*d+u*n*p-e*h*p)*C,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*C,t[12]=T*C,t[13]=(u*v*s-m*h*s+m*n*f-e*v*f-u*n*g+e*h*g)*C,t[14]=(m*a*s-o*v*s-m*n*c+e*v*c+o*n*g-e*a*g)*C,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,v=o*u,g=o*h,p=a*h,w=c*l,S=c*u,_=c*h,T=n.x,R=n.y,C=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+_)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-_)*R,s[5]=(1-(f+p))*R,s[6]=(g+w)*R,s[7]=0,s[8]=(m+S)*C,s[9]=(g-w)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);const l=1/r,u=1/o,h=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===$o)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===hi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===$o)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Us=new U,Qn=new ve,Ud=new U(0,0,0),Nd=new U(1,1,1),Gi=new U,ao=new U,On=new U,Yl=new ve,$l=new Ni;class Xn{constructor(t=0,e=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fd=0;const Zl=new U,Ns=new Ni,Si=new ve,co=new U,Mr=new U,Od=new U,zd=new Ni,Jl=new U(1,0,0),Kl=new U(0,1,0),jl=new U(0,0,1),Ql={type:"added"},Bd={type:"removed"},Fs={type:"childadded",child:null},Ta={type:"childremoved",child:null};class Ge extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new U,e=new Xn,n=new Ni,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ee}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Mr,co,this.up):Si.lookAt(co,Mr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Si),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new U(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new U,bi=new U,Aa=new U,wi=new U,Os=new U,zs=new U,tu=new U,Ca=new U,Ra=new U,Pa=new U,La=new we,Da=new we,Ia=new we;class Zn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),bi.subVectors(n,e),Aa.subVectors(t,e);const o=ti.dot(ti),a=ti.dot(bi),c=ti.dot(Aa),l=bi.dot(bi),u=bi.dot(Aa),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return La.setScalar(0),Da.setScalar(0),Ia.setScalar(0),La.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,n),Ia.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(La,r.x),o.addScaledVector(Da,r.y),o.addScaledVector(Ia,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),bi.subVectors(t,e),ti.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ti.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Zn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Os.subVectors(s,n),zs.subVectors(r,n),Ca.subVectors(t,n);const c=Os.dot(Ca),l=zs.dot(Ca);if(c<=0&&l<=0)return e.copy(n);Ra.subVectors(t,s);const u=Os.dot(Ra),h=zs.dot(Ra);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Os,o);Pa.subVectors(t,r);const d=Os.dot(Pa),m=zs.dot(Pa);if(m>=0&&d<=m)return e.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(zs,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return tu.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(tu,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(Os,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=wd(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return xe.workingToColorSpace(cn.copy(this),t),Math.round(ce(cn.r*255,0,255))*65536+Math.round(ce(cn.g*255,0,255))*256+Math.round(ce(cn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(cn.copy(this),e);const n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=un){xe.workingToColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,s=cn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(lo);const n=ga(Hi.h,lo.h,e),s=ga(Hi.s,lo.s,e),r=ga(Hi.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Lt;Lt.NAMES=Nh;let kd=0;class Ki extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=tr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ci extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new U,uo=new xt;let Gd=0;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}}class Fh extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oh extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hd=0;const $n=new ve,Na=new Ge,Bs=new U,zn=new bs,Sr=new bs,Ze=new U;class Be extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?Oh:Fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(zn.min,Sr.min),zn.expandByPoint(Ze),Ze.addVectors(zn.max,Sr.max),zn.expandByPoint(Ze)):(zn.expandByPoint(Sr.min),zn.expandByPoint(Sr.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ze.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(t,l),Ze.add(Bs)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new U,c[L]=new U;const l=new U,u=new U,h=new U,f=new xt,d=new xt,m=new xt,v=new U,g=new U;function p(L,M,y){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),a[L].add(v),a[M].add(v),a[y].add(v),c[L].add(g),c[M].add(g),c[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,M=w.length;L<M;++L){const y=w[L],I=y.start,V=y.count;for(let Y=I,Z=I+V;Y<Z;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const S=new U,_=new U,T=new U,R=new U;function C(L){T.fromBufferAttribute(s,L),R.copy(T);const M=a[L];S.copy(M),S.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(R,M);const I=_.dot(c[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,I)}for(let L=0,M=w.length;L<M;++L){const y=w[L],I=y.start,V=y.count;for(let Y=I,Z=I+V;Y<Z;Y+=3)C(t.getX(Y+0)),C(t.getX(Y+1)),C(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new ze(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eu=new ve,es=new Ih,ho=new mr,nu=new U,fo=new U,po=new U,mo=new U,Fa=new U,go=new U,iu=new U,vo=new U;class St extends Ge{constructor(t=new Be,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Fa.fromBufferAttribute(h,t),o?go.addScaledVector(Fa,u):go.addScaledVector(Fa.sub(e),u))}e.add(go)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ho.containsPoint(es.origin)===!1&&(es.intersectSphere(ho,nu)===null||es.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),es.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,T=S;_<T;_+=3){const R=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);s=_o(this,p,t,n,l,u,h,R,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const w=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);s=_o(this,o,t,n,l,u,h,w,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,T=S;_<T;_+=3){const R=_,C=_+1,L=_+2;s=_o(this,p,t,n,l,u,h,R,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const w=g,S=g+1,_=g+2;s=_o(this,o,t,n,l,u,h,w,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Vd(i,t,e,n,s,r,o,a){let c;if(t.side===wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Di,a),c===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:i}}function _o(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,fo),i.getVertexPosition(c,po),i.getVertexPosition(l,mo);const u=Vd(i,t,e,n,fo,po,mo,iu);if(u){const h=new U;Zn.getBarycoord(iu,fo,po,mo,h),s&&(u.uv=Zn.getInterpolatedAttribute(s,a,c,l,h,new xt)),r&&(u.uv1=Zn.getInterpolatedAttribute(r,a,c,l,h,new xt)),o&&(u.normal=Zn.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};Zn.getNormal(fo,po,mo,f.normal),u.face=f,u.barycoord=h}return u}class bn extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(h,2));function m(v,g,p,w,S,_,T,R,C,L,M){const y=_/C,I=T/L,V=_/2,Y=T/2,Z=R/2,K=C+1,nt=L+1;let it=0,J=0;const mt=new U;for(let bt=0;bt<nt;bt++){const Ct=bt*I-Y;for(let Xt=0;Xt<K;Xt++){const se=Xt*y-V;mt[v]=se*w,mt[g]=Ct*S,mt[p]=Z,l.push(mt.x,mt.y,mt.z),mt[v]=0,mt[g]=0,mt[p]=R>0?1:-1,u.push(mt.x,mt.y,mt.z),h.push(Xt/C),h.push(1-bt/L),it+=1}}for(let bt=0;bt<L;bt++)for(let Ct=0;Ct<C;Ct++){const Xt=f+Ct+K*bt,se=f+Ct+K*(bt+1),de=f+(Ct+1)+K*(bt+1),re=f+(Ct+1)+K*bt;c.push(Xt,se,re),c.push(se,de,re),J+=6}a.addGroup(d,J,M),d+=J,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){const t={};for(let e=0;e<i.length;e++){const n=cr(i[e]);for(const s in n)t[s]=n[s]}return t}function Wd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Xd={clone:cr,merge:yn};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bh extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new U,su=new xt,ru=new xt;class kn extends Bh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ks=-90,Gs=1;class $d extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(ks,Gs,t,e);s.layers=this.layers,this.add(s);const r=new kn(ks,Gs,t,e);r.layers=this.layers,this.add(r);const o=new kn(ks,Gs,t,e);o.layers=this.layers,this.add(o);const a=new kn(ks,Gs,t,e);a.layers=this.layers,this.add(a);const c=new kn(ks,Gs,t,e);c.layers=this.layers,this.add(c);const l=new kn(ks,Gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class kh extends pn{constructor(t=[],e=sr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zd extends ys{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Yi});r.uniforms.tEquirect.value=e;const o=new St(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Jn),new $d(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Re extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jd={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class vl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new vl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kd extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new U;class Jo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Jo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gh extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hs;const br=new U,Vs=new U,Ws=new U,Xs=new xt,wr=new xt,Hh=new ve,xo=new U,Er=new U,yo=new U,ou=new xt,za=new xt,au=new xt;class Qd extends Ge{constructor(t=new Gh){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jd(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new Jo(n,3,0,!1)),Hs.setAttribute("uv",new Jo(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Mo(xo.set(-.5,-.5,0),Ws,o,Vs,s,r),Mo(Er.set(.5,-.5,0),Ws,o,Vs,s,r),Mo(yo.set(.5,.5,0),Ws,o,Vs,s,r),ou.set(0,0),za.set(1,0),au.set(1,1);let a=t.ray.intersectTriangle(xo,Er,yo,!1,br);if(a===null&&(Mo(Er.set(-.5,.5,0),Ws,o,Vs,s,r),za.set(0,1),a=t.ray.intersectTriangle(xo,yo,Er,!1,br),a===null))return;const c=t.ray.origin.distanceTo(br);c<t.near||c>t.far||e.push({distance:c,point:br.clone(),uv:Zn.getInterpolation(br,xo,Er,yo,ou,za,au,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Mo(i,t,e,n,s,r){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Xs.x-s*Xs.y,wr.y=s*Xs.x+r*Xs.y):wr.copy(Xs),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Hh)}class tp extends pn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Vn,u=Vn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cu extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qs=new ve,lu=new ve,So=[],uu=new bs,ep=new ve,Tr=new St,Ar=new mr;class Ba extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),uu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(uu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Ar.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),lu.multiplyMatrices(n,qs),Tr.matrixWorld=lu,Tr.raycast(t,So);for(let o=0,a=So.length;o<a;o++){const c=So[o];c.instanceId=r,c.object=this,e.push(c)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tp(new Float32Array(s*this.count),s,this.count,hl,ui));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ka=new U,np=new U,ip=new ee;class as{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ka.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new mr,sp=new xt(.5,.5),bo=new U;class _l{constructor(t=new as,e=new as,n=new as,s=new as,r=new as,o=new as){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],w=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,p-m,T-w).normalize(),s[1].setComponents(l+o,d+u,p+m,T+w).normalize(),s[2].setComponents(l+a,d+h,p+v,T+S).normalize(),s[3].setComponents(l-a,d-h,p-v,T-S).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,p-g,T-_).normalize();else if(s[4].setComponents(l-c,d-f,p-g,T-_).normalize(),e===hi)s[5].setComponents(l+c,d+f,p+g,T+_).normalize();else if(e===$o)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);const e=sp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ko extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const hu=new ve,Xc=new Ih,wo=new mr,Eo=new U;class qc extends Ge{constructor(t=new Be,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;hu.copy(s).invert(),Xc.copy(t.ray).applyMatrix4(hu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){const g=l.getX(m);Eo.fromBufferAttribute(h,g),fu(Eo,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Eo.fromBufferAttribute(h,m),fu(Eo,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fu(i,t,e,n,s,r,o){const a=Xc.distanceSqToPoint(i);if(a<e){const c=new U;Xc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class xl extends pn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vh extends pn{constructor(t,e,n=xs,s,r,o,a=Vn,c=Vn,l,u=kr,h=1){if(u!==kr&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Wh extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ir extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=n*2+r,v=s+1,g=new U,p=new U;for(let w=0;w<=m;w++){let S=0,_=0,T=0,R=0;if(w<=n){const M=w/n,y=M*Math.PI/2;_=-u-t*Math.cos(y),T=t*Math.sin(y),R=-t*Math.cos(y),S=M*h}else if(w<=n+r){const M=(w-n)/r;_=-u+M*e,T=t,R=0,S=h+M*f}else{const M=(w-n-r)/n,y=M*Math.PI/2;_=u+t*Math.sin(y),T=t*Math.cos(y),R=t*Math.sin(y),S=h+f+M*h}const C=Math.max(0,Math.min(1,S/d));let L=0;w===0?L=.5/s:w===m&&(L=-.5/s);for(let M=0;M<=s;M++){const y=M/s,I=y*Math.PI*2,V=Math.sin(I),Y=Math.cos(I);p.x=-T*Y,p.y=_,p.z=T*V,a.push(p.x,p.y,p.z),g.set(-T*Y,R,T*V),g.normalize(),c.push(g.x,g.y,g.z),l.push(y+L,C)}if(w>0){const M=(w-1)*v;for(let y=0;y<s;y++){const I=M+y,V=M+y+1,Y=w*v+y,Z=w*v+y+1;o.push(I,V,Y),o.push(V,Z,Y)}}}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class lr extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,u=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ke extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function w(){const _=new U,T=new U;let R=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const M=[],y=L/r,I=y*(e-t)+t;for(let V=0;V<=s;V++){const Y=V/s,Z=Y*c+a,K=Math.sin(Z),nt=Math.cos(Z);T.x=I*K,T.y=-y*n+g,T.z=I*nt,h.push(T.x,T.y,T.z),_.set(K,C,nt).normalize(),f.push(_.x,_.y,_.z),d.push(Y,1-y),M.push(m++)}v.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){const y=v[M][L],I=v[M+1][L],V=v[M+1][L+1],Y=v[M][L+1];(t>0||M!==0)&&(u.push(y,I,Y),R+=3),(e>0||M!==r-1)&&(u.push(I,V,Y),R+=3)}l.addGroup(p,R,0),p+=R}function S(_){const T=m,R=new xt,C=new U;let L=0;const M=_===!0?t:e,y=_===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const I=m;for(let V=0;V<=s;V++){const Z=V/s*c+a,K=Math.cos(Z),nt=Math.sin(Z);C.x=M*nt,C.y=g*y,C.z=M*K,h.push(C.x,C.y,C.z),f.push(0,y,0),R.x=K*.5+.5,R.y=nt*.5*y+.5,d.push(R.x,R.y),m++}for(let V=0;V<s;V++){const Y=T+V,Z=I+V;_===!0?u.push(Z,Z+1,Y):u.push(Z+1,Z,Y),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zr extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Zr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yl extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const S=new U,_=new U,T=new U;for(let R=0;R<e.length;R+=3)d(e[R+0],S),d(e[R+1],_),d(e[R+2],T),c(S,_,T,w)}function c(w,S,_,T){const R=T+1,C=[];for(let L=0;L<=R;L++){C[L]=[];const M=w.clone().lerp(_,L/R),y=S.clone().lerp(_,L/R),I=R-L;for(let V=0;V<=I;V++)V===0&&L===R?C[L][V]=M:C[L][V]=M.clone().lerp(y,V/I)}for(let L=0;L<R;L++)for(let M=0;M<2*(R-L)-1;M++){const y=Math.floor(M/2);M%2===0?(f(C[L][y+1]),f(C[L+1][y]),f(C[L][y])):(f(C[L][y+1]),f(C[L+1][y+1]),f(C[L+1][y]))}}function l(w){const S=new U;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(w),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){const w=new U;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];const _=g(w)/2/Math.PI+.5,T=p(w)/Math.PI+.5;o.push(_,1-T)}m(),h()}function h(){for(let w=0;w<o.length;w+=6){const S=o[w+0],_=o[w+2],T=o[w+4],R=Math.max(S,_,T),C=Math.min(S,_,T);R>.9&&C<.1&&(S<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),T<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,S){const _=w*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function m(){const w=new U,S=new U,_=new U,T=new U,R=new xt,C=new xt,L=new xt;for(let M=0,y=0;M<r.length;M+=9,y+=6){w.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),R.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),T.copy(w).add(S).add(_).divideScalar(3);const I=g(T);v(R,y+0,w,I),v(C,y+2,S,I),v(L,y+4,_,I)}}function v(w,S,_,T){T<0&&w.x===1&&(o[S]=w.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.vertices,t.indices,t.radius,t.details)}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],o=[],a=new U,c=new ve;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ml extends _i{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class rp extends Ml{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const To=new U,Ga=new Sl,Ha=new Sl,Va=new Sl;class Xh extends _i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),l=To);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=To),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ga.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),Ha.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),Va.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Ga.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Ha.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Va.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ga.calc(c),Ha.calc(c),Va.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function du(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function op(i,t){const e=1-i;return e*e*t}function ap(i,t){return 2*(1-i)*i*t}function cp(i,t){return i*i*t}function Ur(i,t,e,n){return op(i,t)+ap(i,e)+cp(i,n)}function lp(i,t){const e=1-i;return e*e*e*t}function up(i,t){const e=1-i;return 3*e*e*i*t}function hp(i,t){return 3*(1-i)*i*i*t}function fp(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return lp(i,t)+up(i,e)+hp(i,n)+fp(i,s)}class qh extends _i{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dp extends _i{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yh extends _i{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pp extends _i{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends _i{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mp extends _i{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y),Ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(du(a,c.x,l.x,u.x,h.x),du(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var Yc=Object.freeze({__proto__:null,ArcCurve:rp,CatmullRomCurve3:Xh,CubicBezierCurve:qh,CubicBezierCurve3:dp,EllipseCurve:Ml,LineCurve:Yh,LineCurve3:pp,QuadraticBezierCurve:$h,QuadraticBezierCurve3:mp,SplineCurve:Zh});class gp extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Yc[s.type]().fromJSON(s))}return this}}class pu extends gp{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yh(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new $h(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new qh(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Ml(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bl extends pu{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new pu().fromJSON(s))}return this}}function vp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Jh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Sp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Vr(r,o,e,a,c,l,0),o}function Jh(i,t,e,n,s){let r;if(s===Ip(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=mu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=mu(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(Xr(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ap(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?xp(i,n,s,r):_p(i)){t.push(c.i,i.i,l.i),Xr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=yp(Ms(i),t),Vr(i,t,e,n,s,r,2)):o===2&&Mp(i,t,e,n,s,r):Vr(Ms(i),t,e,n,s,r,1);break}}}function _p(i){const t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Pr(s,a,r,c,o,l,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),v=Math.max(a,c,l),g=Math.max(u,h,f),p=$c(d,m,t,e,n),w=$c(v,g,t,e,n);let S=i.prevZ,_=i.nextZ;for(;S&&S.z>=p&&_&&_.z<=w;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Pr(a,u,c,h,l,f,S.x,S.y)&&Ne(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pr(a,u,c,h,l,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Pr(a,u,c,h,l,f,S.x,S.y)&&Ne(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Pr(a,u,c,h,l,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ur(n,s)&&jh(n,e,e.next,s)&&Wr(n,s)&&Wr(s,n)&&(t.push(n.i,e.i,s.i),Xr(e),Xr(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function Mp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pp(o,a)){let c=Qh(o,a);o=Ms(o,o.next),c=Ms(c,c.next),Vr(o,t,e,n,s,r,0),Vr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Jh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Rp(l))}s.sort(bp);for(let r=0;r<s.length;r++)e=wp(s[r],e);return e}function bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wp(i,t){const e=Ep(i,t);if(!e)return t;const n=Qh(e,i);return Ms(n,n.next),Ms(e,e.next)}function Ep(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Kh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Wr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Tp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Tp(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Ap(i,t,e,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cp(s)}function Cp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function $c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Pr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Kh(i,t,e,n,s,r,o,a)}function Pp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lp(i,t)&&(Wr(i,t)&&Wr(t,i)&&Dp(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||ur(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function jh(i,t,e,n){const s=Co(Ne(i,t,e)),r=Co(Ne(i,t,n)),o=Co(Ne(e,n,i)),a=Co(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&Ao(i,e,t)||r===0&&Ao(i,n,t)||o===0&&Ao(e,i,n)||a===0&&Ao(e,t,n))}function Ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Co(i){return i>0?1:i<0?-1:0}function Lp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Dp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qh(i,t){const e=Zc(i.i,i.x,i.y),n=Zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mu(i,t,e,n){const s=Zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ip(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Up{static triangulate(t,e,n=2){return vp(t,e,n)}}class Zs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Zs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];gu(t),vu(n,t);let o=t.length;e.forEach(gu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,vu(n,e[c]);const a=Up.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function gu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ca extends Be{constructor(t=new bl([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Np;let S,_=!1,T,R,C,L;p&&(S=p.getSpacedPoints(u),_=!0,f=!1,T=p.computeFrenetFrames(u,!1),R=new U,C=new U,L=new U),f||(g=0,d=0,m=0,v=0);const M=a.extractPoints(l);let y=M.shape;const I=M.holes;if(!Zs.isClockWise(y)){y=y.reverse();for(let ft=0,ct=I.length;ft<ct;ft++){const ot=I[ft];Zs.isClockWise(ot)&&(I[ft]=ot.reverse())}}function Y(ft){const ot=10000000000000001e-36;let st=ft[0];for(let yt=1;yt<=ft.length;yt++){const dt=yt%ft.length,Mt=ft[dt],Jt=Mt.x-st.x,qt=Mt.y-st.y,E=Jt*Jt+qt*qt,x=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(st.x),Math.abs(st.y)),G=ot*x*x;if(E<=G){ft.splice(dt,1),yt--;continue}st=Mt}}Y(y),I.forEach(Y);const Z=I.length,K=y;for(let ft=0;ft<Z;ft++){const ct=I[ft];y=y.concat(ct)}function nt(ft,ct,ot){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(ct,ot)}const it=y.length;function J(ft,ct,ot){let st,yt,dt;const Mt=ft.x-ct.x,Jt=ft.y-ct.y,qt=ot.x-ft.x,E=ot.y-ft.y,x=Mt*Mt+Jt*Jt,G=Mt*E-Jt*qt;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(x),rt=Math.sqrt(qt*qt+E*E),et=ct.x-Jt/$,Ut=ct.y+Mt/$,_t=ot.x-E/rt,zt=ot.y+qt/rt,Ot=((_t-et)*E-(zt-Ut)*qt)/(Mt*E-Jt*qt);st=et+Mt*Ot-ft.x,yt=Ut+Jt*Ot-ft.y;const pt=st*st+yt*yt;if(pt<=2)return new xt(st,yt);dt=Math.sqrt(pt/2)}else{let $=!1;Mt>Number.EPSILON?qt>Number.EPSILON&&($=!0):Mt<-Number.EPSILON?qt<-Number.EPSILON&&($=!0):Math.sign(Jt)===Math.sign(E)&&($=!0),$?(st=-Jt,yt=Mt,dt=Math.sqrt(x)):(st=Mt,yt=Jt,dt=Math.sqrt(x/2))}return new xt(st/dt,yt/dt)}const mt=[];for(let ft=0,ct=K.length,ot=ct-1,st=ft+1;ft<ct;ft++,ot++,st++)ot===ct&&(ot=0),st===ct&&(st=0),mt[ft]=J(K[ft],K[ot],K[st]);const bt=[];let Ct,Xt=mt.concat();for(let ft=0,ct=Z;ft<ct;ft++){const ot=I[ft];Ct=[];for(let st=0,yt=ot.length,dt=yt-1,Mt=st+1;st<yt;st++,dt++,Mt++)dt===yt&&(dt=0),Mt===yt&&(Mt=0),Ct[st]=J(ot[st],ot[dt],ot[Mt]);bt.push(Ct),Xt=Xt.concat(Ct)}let se;if(g===0)se=Zs.triangulateShape(K,I);else{const ft=[],ct=[];for(let ot=0;ot<g;ot++){const st=ot/g,yt=d*Math.cos(st*Math.PI/2),dt=m*Math.sin(st*Math.PI/2)+v;for(let Mt=0,Jt=K.length;Mt<Jt;Mt++){const qt=nt(K[Mt],mt[Mt],dt);Ft(qt.x,qt.y,-yt),st===0&&ft.push(qt)}for(let Mt=0,Jt=Z;Mt<Jt;Mt++){const qt=I[Mt];Ct=bt[Mt];const E=[];for(let x=0,G=qt.length;x<G;x++){const $=nt(qt[x],Ct[x],dt);Ft($.x,$.y,-yt),st===0&&E.push($)}st===0&&ct.push(E)}}se=Zs.triangulateShape(ft,ct)}const de=se.length,re=m+v;for(let ft=0;ft<it;ft++){const ct=f?nt(y[ft],Xt[ft],re):y[ft];_?(C.copy(T.normals[0]).multiplyScalar(ct.x),R.copy(T.binormals[0]).multiplyScalar(ct.y),L.copy(S[0]).add(C).add(R),Ft(L.x,L.y,L.z)):Ft(ct.x,ct.y,0)}for(let ft=1;ft<=u;ft++)for(let ct=0;ct<it;ct++){const ot=f?nt(y[ct],Xt[ct],re):y[ct];_?(C.copy(T.normals[ft]).multiplyScalar(ot.x),R.copy(T.binormals[ft]).multiplyScalar(ot.y),L.copy(S[ft]).add(C).add(R),Ft(L.x,L.y,L.z)):Ft(ot.x,ot.y,h/u*ft)}for(let ft=g-1;ft>=0;ft--){const ct=ft/g,ot=d*Math.cos(ct*Math.PI/2),st=m*Math.sin(ct*Math.PI/2)+v;for(let yt=0,dt=K.length;yt<dt;yt++){const Mt=nt(K[yt],mt[yt],st);Ft(Mt.x,Mt.y,h+ot)}for(let yt=0,dt=I.length;yt<dt;yt++){const Mt=I[yt];Ct=bt[yt];for(let Jt=0,qt=Mt.length;Jt<qt;Jt++){const E=nt(Mt[Jt],Ct[Jt],st);_?Ft(E.x,E.y+S[u-1].y,S[u-1].x+ot):Ft(E.x,E.y,h+ot)}}}at(),ut();function at(){const ft=s.length/3;if(f){let ct=0,ot=it*ct;for(let st=0;st<de;st++){const yt=se[st];It(yt[2]+ot,yt[1]+ot,yt[0]+ot)}ct=u+g*2,ot=it*ct;for(let st=0;st<de;st++){const yt=se[st];It(yt[0]+ot,yt[1]+ot,yt[2]+ot)}}else{for(let ct=0;ct<de;ct++){const ot=se[ct];It(ot[2],ot[1],ot[0])}for(let ct=0;ct<de;ct++){const ot=se[ct];It(ot[0]+it*u,ot[1]+it*u,ot[2]+it*u)}}n.addGroup(ft,s.length/3-ft,0)}function ut(){const ft=s.length/3;let ct=0;Rt(K,ct),ct+=K.length;for(let ot=0,st=I.length;ot<st;ot++){const yt=I[ot];Rt(yt,ct),ct+=yt.length}n.addGroup(ft,s.length/3-ft,1)}function Rt(ft,ct){let ot=ft.length;for(;--ot>=0;){const st=ot;let yt=ot-1;yt<0&&(yt=ft.length-1);for(let dt=0,Mt=u+g*2;dt<Mt;dt++){const Jt=it*dt,qt=it*(dt+1),E=ct+st+Jt,x=ct+yt+Jt,G=ct+yt+qt,$=ct+st+qt;Qt(E,x,G,$)}}}function Ft(ft,ct,ot){c.push(ft),c.push(ct),c.push(ot)}function It(ft,ct,ot){me(ft),me(ct),me(ot);const st=s.length/3,yt=w.generateTopUV(n,s,st-3,st-2,st-1);D(yt[0]),D(yt[1]),D(yt[2])}function Qt(ft,ct,ot,st){me(ft),me(ct),me(st),me(ct),me(ot),me(st);const yt=s.length/3,dt=w.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);D(dt[0]),D(dt[1]),D(dt[3]),D(dt[1]),D(dt[2]),D(dt[3])}function me(ft){s.push(c[ft*3+0]),s.push(c[ft*3+1]),s.push(c[ft*3+2])}function D(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yc[s.type]().fromJSON(s)),new ca(n,t.options)}}const Np={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-h),new xt(f,1-m),new xt(v,1-p)]:[new xt(a,1-c),new xt(u,1-h),new xt(d,1-m),new xt(g,1-p)]}};function Fp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class hr extends yl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hr(t.radius,t.detail)}}class Bn extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const w=p*f-o;for(let S=0;S<l;S++){const _=S*h-r;m.push(_,-w,0),v.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const S=w+l*p,_=w+l*(p+1),T=w+1+l*(p+1),R=w+1+l*p;d.push(S,_,R),d.push(_,T,R)}this.setIndex(d),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ae extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new U,f=new U,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const w=[],S=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const R=T/e;h.x=-t*Math.cos(s+R*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+R*r)*Math.sin(o+S*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(R+_,1-S),w.push(l++)}u.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const S=u[p][w+1],_=u[p][w],T=u[p+1][w],R=u[p+1][w+1];(p!==0||o>0)&&d.push(S,_,R),(p!==n-1||c<Math.PI)&&d.push(_,T,R)}this.setIndex(d),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vi extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new U,h=new U,f=new U;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,w=(s+1)*d+m;o.push(v,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ps extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jo extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Op extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zp extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class la extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bp extends la{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wa=new ve,_u=new U,xu=new U;class tf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_u.setFromMatrixPosition(t.matrixWorld),e.position.copy(_u),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yu=new ve,Cr=new U,Xa=new U;class kp extends tf{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cr),Xa.copy(n.position),Xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xa),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu,n.coordinateSystem,n.reversedDepth)}}class Mu extends la{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ef extends Bh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gp extends tf{constructor(){super(new ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hp extends la{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Gp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Vp extends la{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Wp extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Su(i,t,e,n){const s=Xp(n);switch(e){case Ah:return i*t;case hl:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case Rh:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case _c:return Math.max(i,16)*Math.max(t,8)/4;case mc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case xc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Oc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xp(i){switch(i){case mi:case bh:return{byteLength:1,components:1};case zr:case wh:case $r:return{byteLength:2,components:1};case ll:case ul:return{byteLength:2,components:4};case xs:case cl:case ui:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);function nf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`struct PhysicalMaterial {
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,xg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Yp,alphahash_pars_fragment:$p,alphamap_fragment:Zp,alphamap_pars_fragment:Jp,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Qp,aomap_pars_fragment:t0,batching_pars_vertex:e0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:o0,bumpmap_pars_fragment:a0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:h0,color_fragment:f0,color_pars_fragment:d0,color_pars_vertex:p0,color_vertex:m0,common:g0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:_0,displacementmap_pars_vertex:x0,displacementmap_vertex:y0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:b0,colorspace_pars_fragment:w0,envmap_fragment:E0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:I0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:N0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:z0,lights_toon_fragment:k0,lights_toon_pars_fragment:G0,lights_phong_fragment:H0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:$0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:j0,map_fragment:Q0,map_pars_fragment:tm,map_particle_fragment:em,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:cm,morphtarget_vertex:lm,normal_fragment_begin:um,normal_fragment_maps:hm,normal_pars_fragment:fm,normal_pars_vertex:dm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:xm,opaque_fragment:ym,packing:Mm,premultiplied_alpha_fragment:Sm,project_vertex:bm,dithering_fragment:wm,dithering_pars_fragment:Em,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Rm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Dm,skinning_pars_vertex:Im,skinning_vertex:Um,skinnormal_vertex:Nm,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:zm,tonemapping_pars_fragment:Bm,transmission_fragment:km,transmission_pars_fragment:Gm,uv_pars_fragment:Hm,uv_pars_vertex:Vm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:$m,backgroundCube_frag:Zm,cube_vert:Jm,cube_frag:Km,depth_vert:jm,depth_frag:Qm,distanceRGBA_vert:tg,distanceRGBA_frag:eg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:og,meshbasic_frag:ag,meshlambert_vert:cg,meshlambert_frag:lg,meshmatcap_vert:ug,meshmatcap_frag:hg,meshnormal_vert:fg,meshnormal_frag:dg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:vg,meshtoon_vert:_g,meshtoon_frag:xg,points_vert:yg,points_frag:Mg,shadow_vert:Sg,shadow_frag:bg,sprite_vert:wg,sprite_frag:Eg},Et={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ri={basic:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:yn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:yn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:yn([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:yn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:yn([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:yn([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:yn([Et.common,Et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:yn([Et.lights,Et.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ri.physical={uniforms:yn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Ro={r:0,b:0,g:0},is=new Xn,Tg=new ve;function Ag(i,t,e,n,s,r,o){const a=new Lt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const T=m(S);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,_){const T=m(_);T&&(T.isCubeTexture||T.mapping===aa)?(u===void 0&&(u=new St(new bn(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:cr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(_.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(is)),u.material.toneMapped=xe.getTransfer(T.colorSpace)!==Se,(h!==T||f!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new St(new Bn(2,2),new gi({name:"BackgroundMaterial",uniforms:cr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(T.colorSpace)!==Se,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(Ro,zh(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,_,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:g,dispose:w}}function Cg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,I,V,Y,Z){let K=!1;const nt=h(Y,V,I);r!==nt&&(r=nt,l(r.object)),K=d(y,Y,V,Z),K&&m(y,Y,V,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(y,I,V,Y),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,I,V){const Y=V.wireframe===!0;let Z=n[y.id];Z===void 0&&(Z={},n[y.id]=Z);let K=Z[I.id];K===void 0&&(K={},Z[I.id]=K);let nt=K[Y];return nt===void 0&&(nt=f(c()),K[Y]=nt),nt}function f(y){const I=[],V=[],Y=[];for(let Z=0;Z<e;Z++)I[Z]=0,V[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:Y,object:y,attributes:{},index:null}}function d(y,I,V,Y){const Z=r.attributes,K=I.attributes;let nt=0;const it=V.getAttributes();for(const J in it)if(it[J].location>=0){const bt=Z[J];let Ct=K[J];if(Ct===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(Ct=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(Ct=y.instanceColor)),bt===void 0||bt.attribute!==Ct||Ct&&bt.data!==Ct.data)return!0;nt++}return r.attributesNum!==nt||r.index!==Y}function m(y,I,V,Y){const Z={},K=I.attributes;let nt=0;const it=V.getAttributes();for(const J in it)if(it[J].location>=0){let bt=K[J];bt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor));const Ct={};Ct.attribute=bt,bt&&bt.data&&(Ct.data=bt.data),Z[J]=Ct,nt++}r.attributes=Z,r.attributesNum=nt,r.index=Y}function v(){const y=r.newAttributes;for(let I=0,V=y.length;I<V;I++)y[I]=0}function g(y){p(y,0)}function p(y,I){const V=r.newAttributes,Y=r.enabledAttributes,Z=r.attributeDivisors;V[y]=1,Y[y]===0&&(i.enableVertexAttribArray(y),Y[y]=1),Z[y]!==I&&(i.vertexAttribDivisor(y,I),Z[y]=I)}function w(){const y=r.newAttributes,I=r.enabledAttributes;for(let V=0,Y=I.length;V<Y;V++)I[V]!==y[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function S(y,I,V,Y,Z,K,nt){nt===!0?i.vertexAttribIPointer(y,I,V,Z,K):i.vertexAttribPointer(y,I,V,Y,Z,K)}function _(y,I,V,Y){v();const Z=Y.attributes,K=V.getAttributes(),nt=I.defaultAttributeValues;for(const it in K){const J=K[it];if(J.location>=0){let mt=Z[it];if(mt===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor)),mt!==void 0){const bt=mt.normalized,Ct=mt.itemSize,Xt=t.get(mt);if(Xt===void 0)continue;const se=Xt.buffer,de=Xt.type,re=Xt.bytesPerElement,at=de===i.INT||de===i.UNSIGNED_INT||mt.gpuType===cl;if(mt.isInterleavedBufferAttribute){const ut=mt.data,Rt=ut.stride,Ft=mt.offset;if(ut.isInstancedInterleavedBuffer){for(let It=0;It<J.locationSize;It++)p(J.location+It,ut.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let It=0;It<J.locationSize;It++)g(J.location+It);i.bindBuffer(i.ARRAY_BUFFER,se);for(let It=0;It<J.locationSize;It++)S(J.location+It,Ct/J.locationSize,de,bt,Rt*re,(Ft+Ct/J.locationSize*It)*re,at)}else{if(mt.isInstancedBufferAttribute){for(let ut=0;ut<J.locationSize;ut++)p(J.location+ut,mt.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ut=0;ut<J.locationSize;ut++)g(J.location+ut);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ut=0;ut<J.locationSize;ut++)S(J.location+ut,Ct/J.locationSize,de,bt,Ct*re,Ct/J.locationSize*ut*re,at)}}else if(nt!==void 0){const bt=nt[it];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(J.location,bt);break;case 3:i.vertexAttrib3fv(J.location,bt);break;case 4:i.vertexAttrib4fv(J.location,bt);break;default:i.vertexAttrib1fv(J.location,bt)}}}}w()}function T(){L();for(const y in n){const I=n[y];for(const V in I){const Y=I[V];for(const Z in Y)u(Y[Z].object),delete Y[Z];delete I[V]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const V in I){const Y=I[V];for(const Z in Y)u(Y[Z].object),delete Y[Z];delete I[V]}delete n[y.id]}function C(y){for(const I in n){const V=n[I];if(V[y.id]===void 0)continue;const Y=V[y.id];for(const Z in Y)u(Y[Z].object),delete Y[Z];delete V[y.id]}}function L(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function Rg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ii&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==mi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ui&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:T,maxSamples:R}}function Lg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new as,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{const w=r?0:n,S=w*4;let _=p.clippingState||null;c.value=_,_=u(m,f,S,d);for(let T=0;T!==S;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)o.copy(h[S]).applyMatrix4(w,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Dg(i){let t=new WeakMap;function e(o,a){return a===qo?o.mapping=sr:a===dc&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===qo||a===dc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Zd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Js=4,bu=[.125,.215,.35,.446,.526,.582],hs=20,qa=new ef,wu=new Lt;let Ya=null,$a=0,Za=0,Ja=!1;const cs=(1+Math.sqrt(5))/2,Ys=1/cs,Eu=[new U(-cs,Ys,0),new U(cs,Ys,0),new U(-Ys,0,cs),new U(Ys,0,cs),new U(0,cs,-Ys),new U(0,cs,Ys),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ig=new U;class Jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Ig}=r;Ya=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ya,$a,Za),this._renderer.xr.enabled=Ja,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ya=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:$r,format:ii,colorSpace:ar,depthBuffer:!1},s=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(r)),this._blurMaterial=Ng(r,t,e)}return s}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,n,s,r){const c=new kn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(wu),h.toneMapping=$i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new Ci({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new St(new bn,v);let p=!1;const w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,p=!0):(v.color.copy(wu),p=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));const T=this._cubeSize;Po(s,_*T,S>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(s-r-1)%Eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new St(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);const p=[];let w=0;for(let C=0;C<hs;++C){const L=C/v,M=Math.exp(-L*L/2);p.push(M),C===0?w+=M:C<g&&(w+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;const _=this._sizeLods[s],T=3*_*(s>S-Js?s-S+Js:0),R=4*(this._cubeSize-_);Po(e,T,R,3*_,2*_),c.setRenderTarget(e),c.render(h,qa)}}function Ug(i){const t=[],e=[],n=[];let s=i;const r=i-Js+1+bu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Js?c=bu[o-i+Js-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,w=new Float32Array(v*m*d),S=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let R=0;R<d;R++){const C=R%3*2/3-1,L=R>2?0:-1,M=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];w.set(M,v*m*R),S.set(f,g*m*R);const y=[R,R,R,R,R,R];_.set(y,p*m*R)}const T=new Be;T.setAttribute("position",new ze(w,v)),T.setAttribute("uv",new ze(S,g)),T.setAttribute("faceIndex",new ze(_,p)),t.push(T),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tu(i,t,e){const n=new ys(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ng(i,t,e){const n=new Float32Array(hs),s=new U(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Au(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Cu(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function Fg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===qo||c===dc,u=c===sr||c===rr;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Jc(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Jc(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Og(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zg(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let S=0,_=w.length;S<_;S+=3){const T=w[S+0],R=w[S+1],C=w[S+2];f.push(T,R,R,C,C,T)}}else if(m!==void 0){const w=m.array;v=m.version;for(let S=0,_=w.length/3-1;S<_;S+=3){const T=S+0,R=S+1,C=S+2;f.push(T,R,R,C,C,T)}}else return;const g=new(Lh(f)?Oh:Fh)(f,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Bg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function kg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,t,e){const n=new WeakMap,s=new we;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let T=a.attributes.position.count*_,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*R*4*h),L=new Dh(C,T,R,h);L.type=ui,L.needsUpdate=!0;const M=_*4;for(let I=0;I<h;I++){const V=p[I],Y=w[I],Z=S[I],K=T*R*4*I;for(let nt=0;nt<V.count;nt++){const it=nt*M;m===!0&&(s.fromBufferAttribute(V,nt),C[K+it+0]=s.x,C[K+it+1]=s.y,C[K+it+2]=s.z,C[K+it+3]=0),v===!0&&(s.fromBufferAttribute(Y,nt),C[K+it+4]=s.x,C[K+it+5]=s.y,C[K+it+6]=s.z,C[K+it+7]=0),g===!0&&(s.fromBufferAttribute(Z,nt),C[K+it+8]=s.x,C[K+it+9]=s.y,C[K+it+10]=s.z,C[K+it+11]=Z.itemSize===4?s.w:1)}}f={count:h,texture:L,size:new xt(T,R)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Hg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const sf=new pn,Ru=new Vh(1,1),rf=new Dh,of=new Dd,af=new kh,Pu=[],Lu=[],Du=new Float32Array(16),Iu=new Float32Array(9),Uu=new Float32Array(4);function gr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ua(i,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),Ye(e,n)}}function $g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),Ye(e,n)}}function Zg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),Ye(e,n)}}function Jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function tv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function sv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=Ph,r=Ru):r=sf,e.setTexture2D(t||r,s)}function rv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||of,s)}function ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||af,s)}function av(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rf,s)}function cv(i){switch(i){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}function lv(i,t){i.uniform1fv(this.addr,t)}function uv(i,t){const e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function hv(i,t){const e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function fv(i,t){const e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function dv(i,t){const e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pv(i,t){const e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mv(i,t){const e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gv(i,t){i.uniform1iv(this.addr,t)}function vv(i,t){i.uniform2iv(this.addr,t)}function _v(i,t){i.uniform3iv(this.addr,t)}function xv(i,t){i.uniform4iv(this.addr,t)}function yv(i,t){i.uniform1uiv(this.addr,t)}function Mv(i,t){i.uniform2uiv(this.addr,t)}function Sv(i,t){i.uniform3uiv(this.addr,t)}function bv(i,t){i.uniform4uiv(this.addr,t)}function wv(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sf,r[o])}function Ev(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||of,r[o])}function Tv(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||af,r[o])}function Av(i,t,e){const n=this.cache,s=t.length,r=ua(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rf,r[o])}function Cv(i){switch(i){case 5126:return lv;case 35664:return uv;case 35665:return hv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return xv;case 5125:return yv;case 36294:return Mv;case 36295:return Sv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}class Rv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}}class Pv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cv(e.type)}}class Lv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function Dv(i,t,e){const n=i.name,s=n.length;for(Ka.lastIndex=0;;){const r=Ka.exec(n),o=Ka.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nu(e,l===void 0?new Rv(a,i,t):new Pv(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Lv(a),Nu(e,h)),e=h}}}class Ho{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Iv=37297;let Uv=0;function Nv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ou=new ee;function Fv(i){xe._getMatrix(Ou,xe.workingColorSpace,i);const t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Yo:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nv(i.getShaderSource(t),a)}else return r}function Ov(i,t){const e=Fv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zv(i,t){let e;switch(t){case od:e="Linear";break;case ad:e="Reinhard";break;case cd:e="Cineon";break;case Mh:e="ACESFilmic";break;case ud:e="AgX";break;case hd:e="Neutral";break;case ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lo=new U;function Bv(){xe.getLuminanceCoefficients(Lo);const i=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Gv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lr(i){return i!==""}function Bu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(Vv,Xv)}const Wv=new Map;function Xv(i,t){let e=ne[t];if(e===void 0){const n=Wv.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}const qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(i){return i.replace(qv,Yv)}function Yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Zv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function Kv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case sd:t="ENVMAP_BLENDING_MIX";break;case rd:t="ENVMAP_BLENDING_ADD";break}return t}function jv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=$v(e),l=Zv(e),u=Jv(e),h=Kv(e),f=jv(e),d=kv(e),m=Gv(r),v=s.createProgram();let g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Lr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Lr).join(`
`),p.length>0&&(p+=`
`)):(g=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),p=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?ne.tonemapping_pars_fragment:"",e.toneMapping!==$i?zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),o=Kc(o),o=Bu(o,e),o=ku(o,e),a=Kc(a),a=Bu(a,e),a=ku(a,e),o=Gu(o),a=Gu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+g+o,_=w+p+a,T=Fu(s,s.VERTEX_SHADER,S),R=Fu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(I){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(v)||"",Y=s.getShaderInfoLog(T)||"",Z=s.getShaderInfoLog(R)||"",K=V.trim(),nt=Y.trim(),it=Z.trim();let J=!0,mt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,R);else{const bt=zu(s,T,"vertex"),Ct=zu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+K+`
`+bt+`
`+Ct)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(nt===""||it==="")&&(mt=!1);mt&&(I.diagnostics={runnable:J,programLog:K,vertexShader:{log:nt,prefix:g},fragmentShader:{log:it,prefix:p}})}s.deleteShader(T),s.deleteShader(R),L=new Ho(s,v),M=Hv(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Iv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=R,this}let t_=0;class e_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new n_(t),e.set(t,n)),n}}class n_{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}}function i_(i,t,e,n,s,r,o){const a=new Uh,c=new e_,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,I,V,Y){const Z=V.fog,K=Y.geometry,nt=M.isMeshStandardMaterial?V.environment:null,it=(M.isMeshStandardMaterial?e:t).get(M.envMap||nt),J=it&&it.mapping===aa?it.image.height:null,mt=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ct=bt!==void 0?bt.length:0;let Xt=0;K.morphAttributes.position!==void 0&&(Xt=1),K.morphAttributes.normal!==void 0&&(Xt=2),K.morphAttributes.color!==void 0&&(Xt=3);let se,de,re,at;if(mt){const ht=ri[mt];se=ht.vertexShader,de=ht.fragmentShader}else se=M.vertexShader,de=M.fragmentShader,c.update(M),re=c.getVertexShaderID(M),at=c.getFragmentShaderID(M);const ut=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Ft=Y.isInstancedMesh===!0,It=Y.isBatchedMesh===!0,Qt=!!M.map,me=!!M.matcap,D=!!it,ft=!!M.aoMap,ct=!!M.lightMap,ot=!!M.bumpMap,st=!!M.normalMap,yt=!!M.displacementMap,dt=!!M.emissiveMap,Mt=!!M.metalnessMap,Jt=!!M.roughnessMap,qt=M.anisotropy>0,E=M.clearcoat>0,x=M.dispersion>0,G=M.iridescence>0,$=M.sheen>0,rt=M.transmission>0,et=qt&&!!M.anisotropyMap,Ut=E&&!!M.clearcoatMap,_t=E&&!!M.clearcoatNormalMap,zt=E&&!!M.clearcoatRoughnessMap,Ot=G&&!!M.iridescenceMap,pt=G&&!!M.iridescenceThicknessMap,Tt=$&&!!M.sheenColorMap,Ht=$&&!!M.sheenRoughnessMap,Bt=!!M.specularMap,wt=!!M.specularColorMap,te=!!M.specularIntensityMap,k=rt&&!!M.transmissionMap,A=rt&&!!M.thicknessMap,P=!!M.gradientMap,B=!!M.alphaMap,H=M.alphaTest>0,O=!!M.alphaHash,N=!!M.extensions;let F=$i;M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(F=i.toneMapping);const j={shaderID:mt,shaderType:M.type,shaderName:M.name,vertexShader:se,fragmentShader:de,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:It,batchingColor:It&&Y._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&Y.instanceColor!==null,instancingMorph:Ft&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ar,alphaToCoverage:!!M.alphaToCoverage,map:Qt,matcap:me,envMap:D,envMapMode:D&&it.mapping,envMapCubeUVHeight:J,aoMap:ft,lightMap:ct,bumpMap:ot,normalMap:st,displacementMap:f&&yt,emissiveMap:dt,normalMapObjectSpace:st&&M.normalMapType===md,normalMapTangentSpace:st&&M.normalMapType===ml,metalnessMap:Mt,roughnessMap:Jt,anisotropy:qt,anisotropyMap:et,clearcoat:E,clearcoatMap:Ut,clearcoatNormalMap:_t,clearcoatRoughnessMap:zt,dispersion:x,iridescence:G,iridescenceMap:Ot,iridescenceThicknessMap:pt,sheen:$,sheenColorMap:Tt,sheenRoughnessMap:Ht,specularMap:Bt,specularColorMap:wt,specularIntensityMap:te,transmission:rt,transmissionMap:k,thicknessMap:A,gradientMap:P,opaque:M.transparent===!1&&M.blending===tr&&M.alphaToCoverage===!1,alphaMap:B,alphaTest:H,alphaHash:O,combine:M.combine,mapUv:Qt&&v(M.map.channel),aoMapUv:ft&&v(M.aoMap.channel),lightMapUv:ct&&v(M.lightMap.channel),bumpMapUv:ot&&v(M.bumpMap.channel),normalMapUv:st&&v(M.normalMap.channel),displacementMapUv:yt&&v(M.displacementMap.channel),emissiveMapUv:dt&&v(M.emissiveMap.channel),metalnessMapUv:Mt&&v(M.metalnessMap.channel),roughnessMapUv:Jt&&v(M.roughnessMap.channel),anisotropyMapUv:et&&v(M.anisotropyMap.channel),clearcoatMapUv:Ut&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:_t&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&v(M.sheenRoughnessMap.channel),specularMapUv:Bt&&v(M.specularMap.channel),specularColorMapUv:wt&&v(M.specularColorMap.channel),specularIntensityMapUv:te&&v(M.specularIntensityMap.channel),transmissionMapUv:k&&v(M.transmissionMap.channel),thicknessMapUv:A&&v(M.thicknessMap.channel),alphaMapUv:B&&v(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(st||qt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!K.attributes.uv&&(Qt||B),fog:!!Z,useFog:M.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Rt,skinning:Y.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:F,decodeVideoTexture:Qt&&M.map.isVideoTexture===!0&&xe.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:dt&&M.emissiveMap.isVideoTexture===!0&&xe.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Oe,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:N&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&M.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return j.vertexUv1s=l.has(1),j.vertexUv2s=l.has(2),j.vertexUv3s=l.has(3),l.clear(),j}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(w(y,M),S(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const y=m[M.type];let I;if(y){const V=ri[y];I=Xd.clone(V.uniforms)}else I=M.uniforms;return I}function T(M,y){let I;for(let V=0,Y=u.length;V<Y;V++){const Z=u[V];if(Z.cacheKey===y){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new Qv(i,y,M,r),u.push(I)),I}function R(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function C(M){c.remove(M)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:L}}function s_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function a(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,m,v,g){const p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||r_),n.length>1&&n.sort(f||Vu),s.length>1&&s.sort(f||Vu)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function o_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Wu,i.set(n,[o])):s>=r.length?(o=new Wu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function a_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Lt};break;case"SpotLight":e={position:new U,direction:new U,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function c_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let l_=0;function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h_(i){const t=new a_,e=c_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new ve,o=new ve;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,w=0,S=0,_=0,T=0,R=0,C=0;l.sort(u_);for(let M=0,y=l.length;M<y;M++){const I=l[M],V=I.color,Y=I.intensity,Z=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=V.r*Y,h+=V.g*Y,f+=V.b*Y;else if(I.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(I.sh.coefficients[nt],Y);C++}else if(I.isDirectionalLight){const nt=t.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const it=I.shadow,J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=I.shadow.matrix,w++}n.directional[d]=nt,d++}else if(I.isSpotLight){const nt=t.get(I);nt.position.setFromMatrixPosition(I.matrixWorld),nt.color.copy(V).multiplyScalar(Y),nt.distance=Z,nt.coneCos=Math.cos(I.angle),nt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),nt.decay=I.decay,n.spot[v]=nt;const it=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,it.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=it.matrix,I.castShadow){const J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=K,_++}v++}else if(I.isRectAreaLight){const nt=t.get(I);nt.color.copy(V).multiplyScalar(Y),nt.halfWidth.set(I.width*.5,0,0),nt.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=nt,g++}else if(I.isPointLight){const nt=t.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity),nt.distance=I.distance,nt.decay=I.decay,I.castShadow){const it=I.shadow,J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,J.shadowCameraNear=it.camera.near,J.shadowCameraFar=it.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=nt,m++}else if(I.isHemisphereLight){const nt=t.get(I);nt.skyColor.copy(I.color).multiplyScalar(Y),nt.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[p]=nt,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,L.directionalLength=d,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=C,n.version=l_++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const S=l[p];if(S.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(S.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Xu(i){const t=new h_(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function f_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Xu(i),t.set(s,[a])):r>=o.length?(a=new Xu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(i,t,e){let n=new _l;const s=new xt,r=new xt,o=new we,a=new Op({depthPacking:pd}),c=new zp,l={},u=e.maxTextureSize,h={[Di]:wn,[wn]:Di,[Oe]:Oe},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Be;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new St(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let p=this.type;this.render=function(R,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Yi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Y=p!==Ei&&this.type===Ei,Z=p===Ei&&this.type!==Ei;for(let K=0,nt=R.length;K<nt;K++){const it=R[K],J=it.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const mt=J.getFrameExtents();if(s.multiply(mt),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/mt.x),s.x=r.x*mt.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/mt.y),s.y=r.y*mt.y,J.mapSize.y=r.y)),J.map===null||Y===!0||Z===!0){const Ct=this.type!==Ei?{minFilter:Vn,magFilter:Vn}:{};J.map!==null&&J.map.dispose(),J.map=new ys(s.x,s.y,Ct),J.map.texture.name=it.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();const bt=J.getViewportCount();for(let Ct=0;Ct<bt;Ct++){const Xt=J.getViewport(Ct);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),V.viewport(o),J.updateMatrices(it,Ct),n=J.getFrustum(),_(C,L,J.camera,it,this.type)}J.isPointLightShadow!==!0&&this.type===Ei&&w(J,L),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,y,I)};function w(R,C){const L=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ys(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,L,d,v,null)}function S(R,C,L,M){let y=null;const I=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)y=I;else if(y=L.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const V=y.uuid,Y=C.uuid;let Z=l[V];Z===void 0&&(Z={},l[V]=Z);let K=Z[Y];K===void 0&&(K=y.clone(),Z[Y]=K,C.addEventListener("dispose",T)),y=K}if(y.visible=C.visible,y.wireframe=C.wireframe,M===Ei?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const V=i.properties.get(y);V.light=L}return y}function _(R,C,L,M,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Ei)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const Y=t.update(R),Z=R.material;if(Array.isArray(Z)){const K=Y.groups;for(let nt=0,it=K.length;nt<it;nt++){const J=K[nt],mt=Z[J.materialIndex];if(mt&&mt.visible){const bt=S(R,mt,M,y);R.onBeforeShadow(i,R,C,L,Y,bt,J),i.renderBufferDirect(L,null,Y,bt,R,J),R.onAfterShadow(i,R,C,L,Y,bt,J)}}}else if(Z.visible){const K=S(R,Z,M,y);R.onBeforeShadow(i,R,C,L,Y,K,null),i.renderBufferDirect(L,null,Y,K,R,null),R.onAfterShadow(i,R,C,L,Y,K,null)}}const V=R.children;for(let Y=0,Z=V.length;Y<Z;Y++)_(V[Y],C,L,M,y)}function T(R){R.target.removeEventListener("dispose",T);for(const L in l){const M=l[L],y=R.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const g_={[oc]:ac,[cc]:hc,[lc]:fc,[ir]:uc,[ac]:oc,[hc]:cc,[fc]:lc,[uc]:ir};function v_(i,t){function e(){let k=!1;const A=new we;let P=null;const B=new we(0,0,0,0);return{setMask:function(H){P!==H&&!k&&(i.colorMask(H,H,H,H),P=H)},setLocked:function(H){k=H},setClear:function(H,O,N,F,j){j===!0&&(H*=F,O*=F,N*=F),A.set(H,O,N,F),B.equals(A)===!1&&(i.clearColor(H,O,N,F),B.copy(A))},reset:function(){k=!1,P=null,B.set(-1,0,0,0)}}}function n(){let k=!1,A=!1,P=null,B=null,H=null;return{setReversed:function(O){if(A!==O){const N=t.get("EXT_clip_control");O?N.clipControlEXT(N.LOWER_LEFT_EXT,N.ZERO_TO_ONE_EXT):N.clipControlEXT(N.LOWER_LEFT_EXT,N.NEGATIVE_ONE_TO_ONE_EXT),A=O;const F=H;H=null,this.setClear(F)}},getReversed:function(){return A},setTest:function(O){O?ut(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(O){P!==O&&!k&&(i.depthMask(O),P=O)},setFunc:function(O){if(A&&(O=g_[O]),B!==O){switch(O){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}B=O}},setLocked:function(O){k=O},setClear:function(O){H!==O&&(A&&(O=1-O),i.clearDepth(O),H=O)},reset:function(){k=!1,P=null,B=null,H=null,A=!1}}}function s(){let k=!1,A=null,P=null,B=null,H=null,O=null,N=null,F=null,j=null;return{setTest:function(ht){k||(ht?ut(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(ht){A!==ht&&!k&&(i.stencilMask(ht),A=ht)},setFunc:function(ht,vt,At){(P!==ht||B!==vt||H!==At)&&(i.stencilFunc(ht,vt,At),P=ht,B=vt,H=At)},setOp:function(ht,vt,At){(O!==ht||N!==vt||F!==At)&&(i.stencilOp(ht,vt,At),O=ht,N=vt,F=At)},setLocked:function(ht){k=ht},setClear:function(ht){j!==ht&&(i.clearStencil(ht),j=ht)},reset:function(){k=!1,A=null,P=null,B=null,H=null,O=null,N=null,F=null,j=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,S=null,_=null,T=null,R=null,C=new Lt(0,0,0),L=0,M=!1,y=null,I=null,V=null,Y=null,Z=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let nt=!1,it=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(J)[1]),nt=it>=1):J.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),nt=it>=2);let mt=null,bt={};const Ct=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),se=new we().fromArray(Ct),de=new we().fromArray(Xt);function re(k,A,P,B){const H=new Uint8Array(4),O=i.createTexture();i.bindTexture(k,O),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let N=0;N<P;N++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(A,0,i.RGBA,1,1,B,0,i.RGBA,i.UNSIGNED_BYTE,H):i.texImage2D(A+N,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,H);return O}const at={};at[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(ir),ot(!1),st(zl),ut(i.CULL_FACE),ft(Yi);function ut(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Rt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ft(k,A){return h[k]!==A?(i.bindFramebuffer(k,A),h[k]=A,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=A),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=A),!0):!1}function It(k,A){let P=d,B=!1;if(k){P=f.get(A),P===void 0&&(P=[],f.set(A,P));const H=k.textures;if(P.length!==H.length||P[0]!==i.COLOR_ATTACHMENT0){for(let O=0,N=H.length;O<N;O++)P[O]=i.COLOR_ATTACHMENT0+O;P.length=H.length,B=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,B=!0);B&&i.drawBuffers(P)}function Qt(k){return m!==k?(i.useProgram(k),m=k,!0):!1}const me={[us]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};me[Vf]=i.MIN,me[Wf]=i.MAX;const D={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(k,A,P,B,H,O,N,F,j,ht){if(k===Yi){v===!0&&(Rt(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),k!==kf){if(k!==g||ht!==M){if((p!==us||_!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,_=us),ht)switch(k){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,S=null,T=null,R=null,C.set(0,0,0),L=0,g=k,M=ht}return}H=H||A,O=O||P,N=N||B,(A!==p||H!==_)&&(i.blendEquationSeparate(me[A],me[H]),p=A,_=H),(P!==w||B!==S||O!==T||N!==R)&&(i.blendFuncSeparate(D[P],D[B],D[O],D[N]),w=P,S=B,T=O,R=N),(F.equals(C)===!1||j!==L)&&(i.blendColor(F.r,F.g,F.b,j),C.copy(F),L=j),g=k,M=!1}function ct(k,A){k.side===Oe?Rt(i.CULL_FACE):ut(i.CULL_FACE);let P=k.side===wn;A&&(P=!P),ot(P),k.blending===tr&&k.transparent===!1?ft(Yi):ft(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const B=k.stencilWrite;a.setTest(B),B&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function st(k){k!==zf?(ut(i.CULL_FACE),k!==I&&(k===zl?i.cullFace(i.BACK):k===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),I=k}function yt(k){k!==V&&(nt&&i.lineWidth(k),V=k)}function dt(k,A,P){k?(ut(i.POLYGON_OFFSET_FILL),(Y!==A||Z!==P)&&(i.polygonOffset(A,P),Y=A,Z=P)):Rt(i.POLYGON_OFFSET_FILL)}function Mt(k){k?ut(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Jt(k){k===void 0&&(k=i.TEXTURE0+K-1),mt!==k&&(i.activeTexture(k),mt=k)}function qt(k,A,P){P===void 0&&(mt===null?P=i.TEXTURE0+K-1:P=mt);let B=bt[P];B===void 0&&(B={type:void 0,texture:void 0},bt[P]=B),(B.type!==k||B.texture!==A)&&(mt!==P&&(i.activeTexture(P),mt=P),i.bindTexture(k,A||at[k]),B.type=k,B.texture=A)}function E(){const k=bt[mt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(k){se.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),se.copy(k))}function Ht(k){de.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),de.copy(k))}function Bt(k,A){let P=l.get(A);P===void 0&&(P=new WeakMap,l.set(A,P));let B=P.get(k);B===void 0&&(B=i.getUniformBlockIndex(A,k.name),P.set(k,B))}function wt(k,A){const B=l.get(A).get(k);c.get(A)!==B&&(i.uniformBlockBinding(A,B,k.__bindingPointIndex),c.set(A,B))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},mt=null,bt={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,S=null,_=null,T=null,R=null,C=new Lt(0,0,0),L=0,M=!1,y=null,I=null,V=null,Y=null,Z=null,se.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Rt,bindFramebuffer:Ft,drawBuffers:It,useProgram:Qt,setBlending:ft,setMaterial:ct,setFlipSided:ot,setCullFace:st,setLineWidth:yt,setPolygonOffset:dt,setScissorTest:Mt,activeTexture:Jt,bindTexture:qt,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:G,texImage2D:Ot,texImage3D:pt,updateUBOMapping:Bt,uniformBlockBinding:wt,texStorage2D:_t,texStorage3D:zt,texSubImage2D:$,texSubImage3D:rt,compressedTexSubImage2D:et,compressedTexSubImage3D:Ut,scissor:Tt,viewport:Ht,reset:te}}function __(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,x){return d?new OffscreenCanvas(E,x):Zo("canvas")}function v(E,x,G){let $=1;const rt=qt(E);if((rt.width>G||rt.height>G)&&($=G/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const et=Math.floor($*rt.width),Ut=Math.floor($*rt.height);h===void 0&&(h=m(et,Ut));const _t=x?m(et,Ut):h;return _t.width=et,_t.height=Ut,_t.getContext("2d").drawImage(E,0,0,et,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Ut+")."),_t}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,G,$,rt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let et=x;if(x===i.RED&&(G===i.FLOAT&&(et=i.R32F),G===i.HALF_FLOAT&&(et=i.R16F),G===i.UNSIGNED_BYTE&&(et=i.R8)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.R8UI),G===i.UNSIGNED_SHORT&&(et=i.R16UI),G===i.UNSIGNED_INT&&(et=i.R32UI),G===i.BYTE&&(et=i.R8I),G===i.SHORT&&(et=i.R16I),G===i.INT&&(et=i.R32I)),x===i.RG&&(G===i.FLOAT&&(et=i.RG32F),G===i.HALF_FLOAT&&(et=i.RG16F),G===i.UNSIGNED_BYTE&&(et=i.RG8)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RG8UI),G===i.UNSIGNED_SHORT&&(et=i.RG16UI),G===i.UNSIGNED_INT&&(et=i.RG32UI),G===i.BYTE&&(et=i.RG8I),G===i.SHORT&&(et=i.RG16I),G===i.INT&&(et=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGB8UI),G===i.UNSIGNED_SHORT&&(et=i.RGB16UI),G===i.UNSIGNED_INT&&(et=i.RGB32UI),G===i.BYTE&&(et=i.RGB8I),G===i.SHORT&&(et=i.RGB16I),G===i.INT&&(et=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),G===i.UNSIGNED_INT&&(et=i.RGBA32UI),G===i.BYTE&&(et=i.RGBA8I),G===i.SHORT&&(et=i.RGBA16I),G===i.INT&&(et=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),x===i.RGBA){const Ut=rt?Yo:xe.getTransfer($);G===i.FLOAT&&(et=i.RGBA32F),G===i.HALF_FLOAT&&(et=i.RGBA16F),G===i.UNSIGNED_BYTE&&(et=Ut===Se?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(E,x){let G;return E?x===null||x===xs||x===Br?G=i.DEPTH24_STENCIL8:x===ui?G=i.DEPTH32F_STENCIL8:x===zr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xs||x===Br?G=i.DEPTH_COMPONENT24:x===ui?G=i.DEPTH_COMPONENT32F:x===zr&&(G=i.DEPTH_COMPONENT16),G}function T(E,x){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vn&&E.minFilter!==Jn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function R(E){const x=E.target;x.removeEventListener("dispose",R),L(x),x.isVideoTexture&&u.delete(x)}function C(E){const x=E.target;x.removeEventListener("dispose",C),y(x)}function L(E){const x=n.get(E);if(x.__webglInit===void 0)return;const G=E.source,$=f.get(G);if($){const rt=$[x.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(E),Object.keys($).length===0&&f.delete(G)}n.remove(E)}function M(E){const x=n.get(E);i.deleteTexture(x.__webglTexture);const G=E.source,$=f.get(G);delete $[x.__cacheKey],o.memory.textures--}function y(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let rt=0;rt<x.__webglFramebuffer[$].length;rt++)i.deleteFramebuffer(x.__webglFramebuffer[$][rt]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const G=E.textures;for(let $=0,rt=G.length;$<rt;$++){const et=n.get(G[$]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(E)}let I=0;function V(){I=0}function Y(){const E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function Z(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function K(E,x){const G=n.get(E);if(E.isVideoTexture&&Mt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){const $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,E,x);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function nt(E,x){const G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){at(G,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function it(E,x){const G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){at(G,E,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function J(E,x){const G=n.get(E);if(E.version>0&&G.__version!==E.version){ut(G,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}const mt={[or]:i.REPEAT,[Je]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},bt={[Vn]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ct={[gd]:i.NEVER,[Sd]:i.ALWAYS,[vd]:i.LESS,[Ph]:i.LEQUAL,[_d]:i.EQUAL,[Md]:i.GEQUAL,[xd]:i.GREATER,[yd]:i.NOTEQUAL};function Xt(E,x){if(x.type===ui&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Jn||x.magFilter===pa||x.magFilter===eo||x.magFilter===Xi||x.minFilter===Jn||x.minFilter===pa||x.minFilter===eo||x.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,mt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,mt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,mt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,bt[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,bt[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ct[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Vn||x.minFilter!==eo&&x.minFilter!==Xi||x.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function se(E,x){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",R));const $=x.source;let rt=f.get($);rt===void 0&&(rt={},f.set($,rt));const et=Z(x);if(et!==E.__cacheKey){rt[et]===void 0&&(rt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[et].usedTimes++;const Ut=rt[E.__cacheKey];Ut!==void 0&&(rt[E.__cacheKey].usedTimes--,Ut.usedTimes===0&&M(x)),E.__cacheKey=et,E.__webglTexture=rt[et].texture}return G}function de(E,x,G){return Math.floor(Math.floor(E/G)/x)}function re(E,x,G,$){const et=E.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,$,x.data);else{et.sort((pt,Tt)=>pt.start-Tt.start);let Ut=0;for(let pt=1;pt<et.length;pt++){const Tt=et[Ut],Ht=et[pt],Bt=Tt.start+Tt.count,wt=de(Ht.start,x.width,4),te=de(Tt.start,x.width,4);Ht.start<=Bt+1&&wt===te&&de(Ht.start+Ht.count-1,x.width,4)===wt?Tt.count=Math.max(Tt.count,Ht.start+Ht.count-Tt.start):(++Ut,et[Ut]=Ht)}et.length=Ut+1;const _t=i.getParameter(i.UNPACK_ROW_LENGTH),zt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ot=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let pt=0,Tt=et.length;pt<Tt;pt++){const Ht=et[pt],Bt=Math.floor(Ht.start/4),wt=Math.ceil(Ht.count/4),te=Bt%x.width,k=Math.floor(Bt/x.width),A=wt,P=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,te,k,A,P,G,$,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_t),i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function at(E,x,G){let $=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=i.TEXTURE_3D);const rt=se(E,x),et=x.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+G);const Ut=n.get(et);if(et.version!==Ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);const _t=xe.getPrimaries(xe.workingColorSpace),zt=x.colorSpace===Wi?null:xe.getPrimaries(x.colorSpace),Ot=x.colorSpace===Wi||_t===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let pt=v(x.image,!1,s.maxTextureSize);pt=Jt(x,pt);const Tt=r.convert(x.format,x.colorSpace),Ht=r.convert(x.type);let Bt=S(x.internalFormat,Tt,Ht,x.colorSpace,x.isVideoTexture);Xt($,x);let wt;const te=x.mipmaps,k=x.isVideoTexture!==!0,A=Ut.__version===void 0||rt===!0,P=et.dataReady,B=T(x,pt);if(x.isDepthTexture)Bt=_(x.format===Gr,x.type),A&&(k?e.texStorage2D(i.TEXTURE_2D,1,Bt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,pt.width,pt.height,0,Tt,Ht,null));else if(x.isDataTexture)if(te.length>0){k&&A&&e.texStorage2D(i.TEXTURE_2D,B,Bt,te[0].width,te[0].height);for(let H=0,O=te.length;H<O;H++)wt=te[H],k?P&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,wt.width,wt.height,Tt,Ht,wt.data):e.texImage2D(i.TEXTURE_2D,H,Bt,wt.width,wt.height,0,Tt,Ht,wt.data);x.generateMipmaps=!1}else k?(A&&e.texStorage2D(i.TEXTURE_2D,B,Bt,pt.width,pt.height),P&&re(x,pt,Tt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Bt,pt.width,pt.height,0,Tt,Ht,pt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){k&&A&&e.texStorage3D(i.TEXTURE_2D_ARRAY,B,Bt,te[0].width,te[0].height,pt.depth);for(let H=0,O=te.length;H<O;H++)if(wt=te[H],x.format!==ii)if(Tt!==null)if(k){if(P)if(x.layerUpdates.size>0){const N=Su(wt.width,wt.height,x.format,x.type);for(const F of x.layerUpdates){const j=wt.data.subarray(F*N/wt.data.BYTES_PER_ELEMENT,(F+1)*N/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,F,wt.width,wt.height,1,Tt,j)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,wt.width,wt.height,pt.depth,Tt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,Bt,wt.width,wt.height,pt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,wt.width,wt.height,pt.depth,Tt,Ht,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,H,Bt,wt.width,wt.height,pt.depth,0,Tt,Ht,wt.data)}else{k&&A&&e.texStorage2D(i.TEXTURE_2D,B,Bt,te[0].width,te[0].height);for(let H=0,O=te.length;H<O;H++)wt=te[H],x.format!==ii?Tt!==null?k?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,wt.width,wt.height,Tt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,H,Bt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?P&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,wt.width,wt.height,Tt,Ht,wt.data):e.texImage2D(i.TEXTURE_2D,H,Bt,wt.width,wt.height,0,Tt,Ht,wt.data)}else if(x.isDataArrayTexture)if(k){if(A&&e.texStorage3D(i.TEXTURE_2D_ARRAY,B,Bt,pt.width,pt.height,pt.depth),P)if(x.layerUpdates.size>0){const H=Su(pt.width,pt.height,x.format,x.type);for(const O of x.layerUpdates){const N=pt.data.subarray(O*H/pt.data.BYTES_PER_ELEMENT,(O+1)*H/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,pt.width,pt.height,1,Tt,Ht,N)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Ht,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,pt.width,pt.height,pt.depth,0,Tt,Ht,pt.data);else if(x.isData3DTexture)k?(A&&e.texStorage3D(i.TEXTURE_3D,B,Bt,pt.width,pt.height,pt.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Ht,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,pt.width,pt.height,pt.depth,0,Tt,Ht,pt.data);else if(x.isFramebufferTexture){if(A)if(k)e.texStorage2D(i.TEXTURE_2D,B,Bt,pt.width,pt.height);else{let H=pt.width,O=pt.height;for(let N=0;N<B;N++)e.texImage2D(i.TEXTURE_2D,N,Bt,H,O,0,Tt,Ht,null),H>>=1,O>>=1}}else if(te.length>0){if(k&&A){const H=qt(te[0]);e.texStorage2D(i.TEXTURE_2D,B,Bt,H.width,H.height)}for(let H=0,O=te.length;H<O;H++)wt=te[H],k?P&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,Tt,Ht,wt):e.texImage2D(i.TEXTURE_2D,H,Bt,Tt,Ht,wt);x.generateMipmaps=!1}else if(k){if(A){const H=qt(pt);e.texStorage2D(i.TEXTURE_2D,B,Bt,H.width,H.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ht,pt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Tt,Ht,pt);g(x)&&p($),Ut.__version=et.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ut(E,x,G){if(x.image.length!==6)return;const $=se(E,x),rt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);const et=n.get(rt);if(rt.version!==et.__version||$===!0){e.activeTexture(i.TEXTURE0+G);const Ut=xe.getPrimaries(xe.workingColorSpace),_t=x.colorSpace===Wi?null:xe.getPrimaries(x.colorSpace),zt=x.colorSpace===Wi||Ut===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const Ot=x.isCompressedTexture||x.image[0].isCompressedTexture,pt=x.image[0]&&x.image[0].isDataTexture,Tt=[];for(let O=0;O<6;O++)!Ot&&!pt?Tt[O]=v(x.image[O],!0,s.maxCubemapSize):Tt[O]=pt?x.image[O].image:x.image[O],Tt[O]=Jt(x,Tt[O]);const Ht=Tt[0],Bt=r.convert(x.format,x.colorSpace),wt=r.convert(x.type),te=S(x.internalFormat,Bt,wt,x.colorSpace),k=x.isVideoTexture!==!0,A=et.__version===void 0||$===!0,P=rt.dataReady;let B=T(x,Ht);Xt(i.TEXTURE_CUBE_MAP,x);let H;if(Ot){k&&A&&e.texStorage2D(i.TEXTURE_CUBE_MAP,B,te,Ht.width,Ht.height);for(let O=0;O<6;O++){H=Tt[O].mipmaps;for(let N=0;N<H.length;N++){const F=H[N];x.format!==ii?Bt!==null?k?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,0,0,F.width,F.height,Bt,F.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,te,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,0,0,F.width,F.height,Bt,wt,F.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N,te,F.width,F.height,0,Bt,wt,F.data)}}}else{if(H=x.mipmaps,k&&A){H.length>0&&B++;const O=qt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,B,te,O.width,O.height)}for(let O=0;O<6;O++)if(pt){k?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Tt[O].width,Tt[O].height,Bt,wt,Tt[O].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,te,Tt[O].width,Tt[O].height,0,Bt,wt,Tt[O].data);for(let N=0;N<H.length;N++){const j=H[N].image[O].image;k?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,0,0,j.width,j.height,Bt,wt,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,te,j.width,j.height,0,Bt,wt,j.data)}}else{k?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Bt,wt,Tt[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,te,Bt,wt,Tt[O]);for(let N=0;N<H.length;N++){const F=H[N];k?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,0,0,Bt,wt,F.image[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N+1,te,Bt,wt,F.image[O])}}}g(x)&&p(i.TEXTURE_CUBE_MAP),et.__version=rt.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Rt(E,x,G,$,rt,et){const Ut=r.convert(G.format,G.colorSpace),_t=r.convert(G.type),zt=S(G.internalFormat,Ut,_t,G.colorSpace),Ot=n.get(x),pt=n.get(G);if(pt.__renderTarget=x,!Ot.__hasExternalTextures){const Tt=Math.max(1,x.width>>et),Ht=Math.max(1,x.height>>et);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,zt,Tt,Ht,x.depth,0,Ut,_t,null):e.texImage2D(rt,et,zt,Tt,Ht,0,Ut,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),dt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,pt.__webglTexture,0,yt(x)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,pt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(E,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){const $=x.depthTexture,rt=$&&$.isDepthTexture?$.type:null,et=_(x.stencilBuffer,rt),Ut=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=yt(x);dt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,et,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,E)}else{const $=x.textures;for(let rt=0;rt<$.length;rt++){const et=$[rt],Ut=r.convert(et.format,et.colorSpace),_t=r.convert(et.type),zt=S(et.internalFormat,Ut,_t,et.colorSpace),Ot=yt(x);G&&dt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,zt,x.width,x.height):dt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,zt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,zt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const rt=$.__webglTexture,et=yt(x);if(x.depthTexture.format===kr)dt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(x.depthTexture.format===Gr)dt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Qt(E){const x=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const $=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const rt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),x.__depthDisposeCallback=rt}x.__boundDepthTexture=$}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const $=E.texture.mipmaps;$&&$.length>0?It(x.__webglFramebuffer[0],E):It(x.__webglFramebuffer,E)}else if(G){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[$],E,!1);else{const rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}else{const $=E.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,E,!1);else{const rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(E,x,G){const $=n.get(E);x!==void 0&&Rt($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Qt(E)}function D(E){const x=E.texture,G=n.get(E),$=n.get(x);E.addEventListener("dispose",C);const rt=E.textures,et=E.isWebGLCubeRenderTarget===!0,Ut=rt.length>1;if(Ut||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=x.version,o.memory.textures++),et){G.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer[_t]=[];for(let zt=0;zt<x.mipmaps.length;zt++)G.__webglFramebuffer[_t][zt]=i.createFramebuffer()}else G.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer=[];for(let _t=0;_t<x.mipmaps.length;_t++)G.__webglFramebuffer[_t]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let _t=0,zt=rt.length;_t<zt;_t++){const Ot=n.get(rt[_t]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&dt(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _t=0;_t<rt.length;_t++){const zt=rt[_t];G.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[_t]);const Ot=r.convert(zt.format,zt.colorSpace),pt=r.convert(zt.type),Tt=S(zt.internalFormat,Ot,pt,zt.colorSpace,E.isXRRenderTarget===!0),Ht=yt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Tt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,G.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,x);for(let _t=0;_t<6;_t++)if(x.mipmaps&&x.mipmaps.length>0)for(let zt=0;zt<x.mipmaps.length;zt++)Rt(G.__webglFramebuffer[_t][zt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt);else Rt(G.__webglFramebuffer[_t],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let _t=0,zt=rt.length;_t<zt;_t++){const Ot=rt[_t],pt=n.get(Ot);let Tt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Tt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),Xt(Tt,Ot),Rt(G.__webglFramebuffer,E,Ot,i.COLOR_ATTACHMENT0+_t,Tt,0),g(Ot)&&p(Tt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(_t=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,$.__webglTexture),Xt(_t,x),x.mipmaps&&x.mipmaps.length>0)for(let zt=0;zt<x.mipmaps.length;zt++)Rt(G.__webglFramebuffer[zt],E,x,i.COLOR_ATTACHMENT0,_t,zt);else Rt(G.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,_t,0);g(x)&&p(_t),e.unbindTexture()}E.depthBuffer&&Qt(E)}function ft(E){const x=E.textures;for(let G=0,$=x.length;G<$;G++){const rt=x[G];if(g(rt)){const et=w(E),Ut=n.get(rt).__webglTexture;e.bindTexture(et,Ut),p(et),e.unbindTexture()}}}const ct=[],ot=[];function st(E){if(E.samples>0){if(dt(E)===!1){const x=E.textures,G=E.width,$=E.height;let rt=i.COLOR_BUFFER_BIT;const et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(E),_t=x.length>1;if(_t)for(let Ot=0;Ot<x.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const zt=E.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ot=0;Ot<x.length;Ot++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);const pt=n.get(x[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,rt,i.NEAREST),c===!0&&(ct.length=0,ot.length=0,ct.push(i.COLOR_ATTACHMENT0+Ot),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ct.push(et),ot.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Ot=0;Ot<x.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);const pt=n.get(x[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function yt(E){return Math.min(s.maxSamples,E.samples)}function dt(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Mt(E){const x=o.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function Jt(E,x){const G=E.colorSpace,$=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==ar&&G!==Wi&&(xe.getTransfer(G)===Se?($!==ii||rt!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),x}function qt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=nt,this.setTexture3D=it,this.setTextureCube=J,this.rebindTextures=me,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=dt}function x_(i,t){function e(n,s=Wi){let r;const o=xe.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Ch)return i.RGB;if(n===ii)return i.RGBA;if(n===kr)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===Rh)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===zo||n===Bo||n===ko||n===Go)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===vc||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===yc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Lc||n===Dc||n===Ic||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Oc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===kc||n===Gc||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`;class S_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Wh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gi({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b_ extends pr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new S_,p={},w=e.getContextAttributes();let S=null,_=null;const T=[],R=[],C=new xt;let L=null;const M=new kn;M.viewport=new we;const y=new kn;y.viewport=new we;const I=[M,y],V=new Wp;let Y=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ut=T[at];return ut===void 0&&(ut=new Oa,T[at]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(at){let ut=T[at];return ut===void 0&&(ut=new Oa,T[at]=ut),ut.getGripSpace()},this.getHand=function(at){let ut=T[at];return ut===void 0&&(ut=new Oa,T[at]=ut),ut.getHandSpace()};function K(at){const ut=R.indexOf(at.inputSource);if(ut===-1)return;const Rt=T[ut];Rt!==void 0&&(Rt.update(at.inputSource,at.frame,l||o),Rt.dispatchEvent({type:at.type,data:at.inputSource}))}function nt(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",it);for(let at=0;at<T.length;at++){const ut=R[at];ut!==null&&(R[at]=null,T[at].disconnect(ut))}Y=null,Z=null,g.reset();for(const at in p)delete p[at];t.setRenderTarget(S),d=null,f=null,h=null,s=null,_=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(at){l=at},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",it),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,It=null;w.depth&&(It=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=w.stencil?Gr:kr,Ft=w.stencil?Br:xs);const Qt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ys(f.textureWidth,f.textureHeight,{format:ii,type:mi,depthTexture:new Vh(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ys(d.framebufferWidth,d.framebufferHeight,{format:ii,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(at){for(let ut=0;ut<at.removed.length;ut++){const Rt=at.removed[ut],Ft=R.indexOf(Rt);Ft>=0&&(R[Ft]=null,T[Ft].disconnect(Rt))}for(let ut=0;ut<at.added.length;ut++){const Rt=at.added[ut];let Ft=R.indexOf(Rt);if(Ft===-1){for(let Qt=0;Qt<T.length;Qt++)if(Qt>=R.length){R.push(Rt),Ft=Qt;break}else if(R[Qt]===null){R[Qt]=Rt,Ft=Qt;break}if(Ft===-1)break}const It=T[Ft];It&&It.connect(Rt)}}const J=new U,mt=new U;function bt(at,ut,Rt){J.setFromMatrixPosition(ut.matrixWorld),mt.setFromMatrixPosition(Rt.matrixWorld);const Ft=J.distanceTo(mt),It=ut.projectionMatrix.elements,Qt=Rt.projectionMatrix.elements,me=It[14]/(It[10]-1),D=It[14]/(It[10]+1),ft=(It[9]+1)/It[5],ct=(It[9]-1)/It[5],ot=(It[8]-1)/It[0],st=(Qt[8]+1)/Qt[0],yt=me*ot,dt=me*st,Mt=Ft/(-ot+st),Jt=Mt*-ot;if(ut.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Jt),at.translateZ(Mt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),It[10]===-1)at.projectionMatrix.copy(ut.projectionMatrix),at.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const qt=me+Mt,E=D+Mt,x=yt-Jt,G=dt+(Ft-Jt),$=ft*D/E*qt,rt=ct*D/E*qt;at.projectionMatrix.makePerspective(x,G,$,rt,qt,E),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function Ct(at,ut){ut===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(ut.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let ut=at.near,Rt=at.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),V.near=y.near=M.near=ut,V.far=y.far=M.far=Rt,(Y!==V.near||Z!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),Y=V.near,Z=V.far),V.layers.mask=at.layers.mask|6,M.layers.mask=V.layers.mask&3,y.layers.mask=V.layers.mask&5;const Ft=at.parent,It=V.cameras;Ct(V,Ft);for(let Qt=0;Qt<It.length;Qt++)Ct(It[Qt],Ft);It.length===2?bt(V,M,y):V.projectionMatrix.copy(M.projectionMatrix),Xt(at,V,Ft)};function Xt(at,ut,Rt){Rt===null?at.matrix.copy(ut.matrixWorld):(at.matrix.copy(Rt.matrixWorld),at.matrix.invert(),at.matrix.multiply(ut.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ut.projectionMatrix),at.projectionMatrixInverse.copy(ut.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Wc*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(at){c=at,f!==null&&(f.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(at){return p[at]};let se=null;function de(at,ut){if(u=ut.getViewerPose(l||o),m=ut,u!==null){const Rt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ft=!1;Rt.length!==V.cameras.length&&(V.cameras.length=0,Ft=!0);for(let D=0;D<Rt.length;D++){const ft=Rt[D];let ct=null;if(d!==null)ct=d.getViewport(ft);else{const st=h.getViewSubImage(f,ft);ct=st.viewport,D===0&&(t.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(_))}let ot=I[D];ot===void 0&&(ot=new kn,ot.layers.enable(D),ot.viewport=new we,I[D]=ot),ot.matrix.fromArray(ft.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ft.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ct.x,ct.y,ct.width,ct.height),D===0&&(V.matrix.copy(ot.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ft===!0&&V.cameras.push(ot)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const D=h.getDepthInformation(Rt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<Rt.length;D++){const ft=Rt[D].camera;if(ft){let ct=p[ft];ct||(ct=new Wh,p[ft]=ct);const ot=h.getCameraImage(ft);ct.sourceTexture=ot}}}}for(let Rt=0;Rt<T.length;Rt++){const Ft=R[Rt],It=T[Rt];Ft!==null&&It!==void 0&&It.update(Ft,ut,l||o)}se&&se(at,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}const re=new nf;re.setAnimationLoop(de),this.setAnimationLoop=function(at){se=at},this.dispose=function(){}}}const ss=new Xn,w_=new ve;function E_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,zh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,w,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===wn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===wn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,_=w.envMapRotation;S&&(g.envMap.value=S,ss.copy(_),ss.x*=-1,ss.y*=-1,ss.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(ss)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,w,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){const _=S.program;n.uniformBlockBinding(w,_)}function l(w,S){let _=s[w.id];_===void 0&&(m(w),_=u(w),s[w.id]=_,w.addEventListener("dispose",g));const T=S.program;n.updateUBOMapping(w,T);const R=t.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function u(w){const S=h();w.__bindingPointIndex=S;const _=i.createBuffer(),T=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const S=s[w.id],_=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,C=_.length;R<C;R++){const L=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,y=L.length;M<y;M++){const I=L[M];if(d(I,R,M,T)===!0){const V=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value];let Z=0;for(let K=0;K<Y.length;K++){const nt=Y[K],it=v(nt);typeof nt=="number"||typeof nt=="boolean"?(I.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,V+Z,I.__data)):nt.isMatrix3?(I.__data[0]=nt.elements[0],I.__data[1]=nt.elements[1],I.__data[2]=nt.elements[2],I.__data[3]=0,I.__data[4]=nt.elements[3],I.__data[5]=nt.elements[4],I.__data[6]=nt.elements[5],I.__data[7]=0,I.__data[8]=nt.elements[6],I.__data[9]=nt.elements[7],I.__data[10]=nt.elements[8],I.__data[11]=0):(nt.toArray(I.__data,Z),Z+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,S,_,T){const R=w.value,C=S+"_"+_;if(T[C]===void 0)return typeof R=="number"||typeof R=="boolean"?T[C]=R:T[C]=R.clone(),!0;{const L=T[C];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return T[C]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function m(w){const S=w.uniforms;let _=0;const T=16;for(let C=0,L=S.length;C<L;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,I=M.length;y<I;y++){const V=M[y],Y=Array.isArray(V.value)?V.value:[V.value];for(let Z=0,K=Y.length;Z<K;Z++){const nt=Y[Z],it=v(nt),J=_%T,mt=J%it.boundary,bt=J+mt;_+=mt,bt!==0&&T-bt<it.storage&&(_+=T-bt),V.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=it.storage}}}const R=_%T;return R>0&&(_+=T-R),w.__size=_,w.__cache={},this}function v(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){const S=w.target;S.removeEventListener("dispose",g);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class A_{constructor(t={}){const{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=un;let R=0,C=0,L=null,M=-1,y=null;const I=new we,V=new we;let Y=null;const Z=new Lt(0);let K=0,nt=e.width,it=e.height,J=1,mt=null,bt=null;const Ct=new we(0,0,nt,it),Xt=new we(0,0,nt,it);let se=!1;const de=new _l;let re=!1,at=!1;const ut=new ve,Rt=new U,Ft=new we,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function me(){return L===null?J:1}let D=n;function ft(b,W){return e.getContext(b,W)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ol}`),e.addEventListener("webglcontextlost",P,!1),e.addEventListener("webglcontextrestored",B,!1),e.addEventListener("webglcontextcreationerror",H,!1),D===null){const W="webgl2";if(D=ft(W,b),D===null)throw ft(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ct,ot,st,yt,dt,Mt,Jt,qt,E,x,G,$,rt,et,Ut,_t,zt,Ot,pt,Tt,Ht,Bt,wt,te;function k(){ct=new Og(D),ct.init(),Bt=new x_(D,ct),ot=new Pg(D,ct,t,Bt),st=new v_(D,ct),ot.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),yt=new kg(D),dt=new s_,Mt=new __(D,ct,st,dt,ot,Bt,yt),Jt=new Dg(_),qt=new Fg(_),E=new qp(D),wt=new Cg(D,E),x=new zg(D,E,yt,wt),G=new Hg(D,x,E,yt),pt=new Gg(D,ot,Mt),_t=new Lg(dt),$=new i_(_,Jt,qt,ct,ot,wt,_t),rt=new E_(_,dt),et=new o_,Ut=new f_(ct),Ot=new Ag(_,Jt,qt,st,G,d,c),zt=new m_(_,G,ot),te=new T_(D,yt,ot,st),Tt=new Rg(D,ct,yt),Ht=new Bg(D,ct,yt),yt.programs=$.programs,_.capabilities=ot,_.extensions=ct,_.properties=dt,_.renderLists=et,_.shadowMap=zt,_.state=st,_.info=yt}k();const A=new b_(_,D);this.xr=A,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(nt,it,!1))},this.getSize=function(b){return b.set(nt,it)},this.setSize=function(b,W,Q=!0){if(A.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=b,it=W,e.width=Math.floor(b*J),e.height=Math.floor(W*J),Q===!0&&(e.style.width=b+"px",e.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(nt*J,it*J).floor()},this.setDrawingBufferSize=function(b,W,Q){nt=b,it=W,J=Q,e.width=Math.floor(b*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Ct)},this.setViewport=function(b,W,Q,tt){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,W,Q,tt),st.viewport(I.copy(Ct).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(Xt)},this.setScissor=function(b,W,Q,tt){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,W,Q,tt),st.scissor(V.copy(Xt).multiplyScalar(J).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){st.setScissorTest(se=b)},this.setOpaqueSort=function(b){mt=b},this.setTransparentSort=function(b){bt=b},this.getClearColor=function(b){return b.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,Q=!0){let tt=0;if(b){let X=!1;if(L!==null){const gt=L.texture.format;X=gt===pl||gt===dl||gt===fl}if(X){const gt=L.texture.type,Pt=gt===mi||gt===xs||gt===zr||gt===Br||gt===ll||gt===ul,Gt=Ot.getClearColor(),Nt=Ot.getClearAlpha(),Zt=Gt.r,Kt=Gt.g,Wt=Gt.b;Pt?(m[0]=Zt,m[1]=Kt,m[2]=Wt,m[3]=Nt,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=Zt,v[1]=Kt,v[2]=Wt,v[3]=Nt,D.clearBufferiv(D.COLOR,0,v))}else tt|=D.COLOR_BUFFER_BIT}W&&(tt|=D.DEPTH_BUFFER_BIT),Q&&(tt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",P,!1),e.removeEventListener("webglcontextrestored",B,!1),e.removeEventListener("webglcontextcreationerror",H,!1),Ot.dispose(),et.dispose(),Ut.dispose(),dt.dispose(),Jt.dispose(),qt.dispose(),G.dispose(),wt.dispose(),te.dispose(),$.dispose(),A.dispose(),A.removeEventListener("sessionstart",At),A.removeEventListener("sessionend",kt),pe.stop()};function P(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=yt.autoReset,W=zt.enabled,Q=zt.autoUpdate,tt=zt.needsUpdate,X=zt.type;k(),yt.autoReset=b,zt.enabled=W,zt.autoUpdate=Q,zt.needsUpdate=tt,zt.type=X}function H(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function O(b){const W=b.target;W.removeEventListener("dispose",O),N(W)}function N(b){F(b),dt.remove(b)}function F(b){const W=dt.get(b).programs;W!==void 0&&(W.forEach(function(Q){$.releaseProgram(Q)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,Q,tt,X,gt){W===null&&(W=It);const Pt=X.isMesh&&X.matrixWorld.determinant()<0,Gt=vn(b,W,Q,tt,X);st.setMaterial(tt,Pt);let Nt=Q.index,Zt=1;if(tt.wireframe===!0){if(Nt=x.getWireframeAttribute(Q),Nt===void 0)return;Zt=2}const Kt=Q.drawRange,Wt=Q.attributes.position;let he=Kt.start*Zt,Me=(Kt.start+Kt.count)*Zt;gt!==null&&(he=Math.max(he,gt.start*Zt),Me=Math.min(Me,(gt.start+gt.count)*Zt)),Nt!==null?(he=Math.max(he,0),Me=Math.min(Me,Nt.count)):Wt!=null&&(he=Math.max(he,0),Me=Math.min(Me,Wt.count));const Fe=Me-he;if(Fe<0||Fe===1/0)return;wt.setup(X,tt,Gt,Q,Nt);let Pe,Te=Tt;if(Nt!==null&&(Pe=E.get(Nt),Te=Ht,Te.setIndex(Pe)),X.isMesh)tt.wireframe===!0?(st.setLineWidth(tt.wireframeLinewidth*me()),Te.setMode(D.LINES)):Te.setMode(D.TRIANGLES);else if(X.isLine){let $t=tt.linewidth;$t===void 0&&($t=1),st.setLineWidth($t*me()),X.isLineSegments?Te.setMode(D.LINES):X.isLineLoop?Te.setMode(D.LINE_LOOP):Te.setMode(D.LINE_STRIP)}else X.isPoints?Te.setMode(D.POINTS):X.isSprite&&Te.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Te.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const $t=X._multiDrawStarts,Ie=X._multiDrawCounts,_e=X._multiDrawCount,Nn=Nt?E.get(Nt).bytesPerElement:1,Cs=dt.get(tt).currentProgram.getUniforms();for(let Fn=0;Fn<_e;Fn++)Cs.setValue(D,"_gl_DrawID",Fn),Te.render($t[Fn]/Nn,Ie[Fn])}else if(X.isInstancedMesh)Te.renderInstances(he,Fe,X.count);else if(Q.isInstancedBufferGeometry){const $t=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ie=Math.min(Q.instanceCount,$t);Te.renderInstances(he,Fe,Ie)}else Te.render(he,Fe)};function j(b,W,Q){b.transparent===!0&&b.side===Oe&&b.forceSinglePass===!1?(b.side=wn,b.needsUpdate=!0,Yt(b,W,Q),b.side=Di,b.needsUpdate=!0,Yt(b,W,Q),b.side=Oe):Yt(b,W,Q)}this.compile=function(b,W,Q=null){Q===null&&(Q=b),p=Ut.get(Q),p.init(W),S.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),b!==Q&&b.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const tt=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const gt=X.material;if(gt)if(Array.isArray(gt))for(let Pt=0;Pt<gt.length;Pt++){const Gt=gt[Pt];j(Gt,Q,X),tt.add(Gt)}else j(gt,Q,X),tt.add(gt)}),p=S.pop(),tt},this.compileAsync=function(b,W,Q=null){const tt=this.compile(b,W,Q);return new Promise(X=>{function gt(){if(tt.forEach(function(Pt){dt.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){X(b);return}setTimeout(gt,10)}ct.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let ht=null;function vt(b){ht&&ht(b)}function At(){pe.stop()}function kt(){pe.start()}const pe=new nf;pe.setAnimationLoop(vt),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(b){ht=b,A.setAnimationLoop(b),b===null?pe.stop():pe.start()},A.addEventListener("sessionstart",At),A.addEventListener("sessionend",kt),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(A.cameraAutoUpdate===!0&&A.updateCamera(W),W=A.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,W,L),p=Ut.get(b,S.length),p.init(W),S.push(p),ut.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),de.setFromProjectionMatrix(ut,hi,W.reversedDepth),at=this.localClippingEnabled,re=_t.init(this.clippingPlanes,at),g=et.get(b,w.length),g.init(),w.push(g),A.enabled===!0&&A.isPresenting===!0){const gt=_.xr.getDepthSensingMesh();gt!==null&&ge(gt,W,-1/0,_.sortObjects)}ge(b,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(mt,bt),Qt=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,Qt&&Ot.addToRenderList(g,b),this.info.render.frame++,re===!0&&_t.beginShadows();const Q=p.state.shadowsArray;zt.render(Q,b,W),re===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=g.opaque,X=g.transmissive;if(p.setupLights(),W.isArrayCamera){const gt=W.cameras;if(X.length>0)for(let Pt=0,Gt=gt.length;Pt<Gt;Pt++){const Nt=gt[Pt];He(tt,X,b,Nt)}Qt&&Ot.render(b);for(let Pt=0,Gt=gt.length;Pt<Gt;Pt++){const Nt=gt[Pt];We(g,b,Nt,Nt.viewport)}}else X.length>0&&He(tt,X,b,W),Qt&&Ot.render(b),We(g,b,W);L!==null&&C===0&&(Mt.updateMultisampleRenderTarget(L),Mt.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(_,b,W),wt.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],re===!0&&_t.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function ge(b,W,Q,tt){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||de.intersectsSprite(b)){tt&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ut);const Pt=G.update(b),Gt=b.material;Gt.visible&&g.push(b,Pt,Gt,Q,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||de.intersectsObject(b))){const Pt=G.update(b),Gt=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ft.copy(Pt.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(ut)),Array.isArray(Gt)){const Nt=Pt.groups;for(let Zt=0,Kt=Nt.length;Zt<Kt;Zt++){const Wt=Nt[Zt],he=Gt[Wt.materialIndex];he&&he.visible&&g.push(b,Pt,he,Q,Ft.z,Wt)}}else Gt.visible&&g.push(b,Pt,Gt,Q,Ft.z,null)}}const gt=b.children;for(let Pt=0,Gt=gt.length;Pt<Gt;Pt++)ge(gt[Pt],W,Q,tt)}function We(b,W,Q,tt){const X=b.opaque,gt=b.transmissive,Pt=b.transparent;p.setupLightsView(Q),re===!0&&_t.setGlobalState(_.clippingPlanes,Q),tt&&st.viewport(I.copy(tt)),X.length>0&&$e(X,W,Q),gt.length>0&&$e(gt,W,Q),Pt.length>0&&$e(Pt,W,Q),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function He(b,W,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new ys(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?$r:mi,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const gt=p.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||I;gt.setSize(Pt.z*_.transmissionResolutionScale,Pt.w*_.transmissionResolutionScale);const Gt=_.getRenderTarget(),Nt=_.getActiveCubeFace(),Zt=_.getActiveMipmapLevel();_.setRenderTarget(gt),_.getClearColor(Z),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Qt&&Ot.render(Q);const Kt=_.toneMapping;_.toneMapping=$i;const Wt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),re===!0&&_t.setGlobalState(_.clippingPlanes,tt),$e(b,Q,tt),Mt.updateMultisampleRenderTarget(gt),Mt.updateRenderTargetMipmap(gt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Me=0,Fe=W.length;Me<Fe;Me++){const Pe=W[Me],Te=Pe.object,$t=Pe.geometry,Ie=Pe.material,_e=Pe.group;if(Ie.side===Oe&&Te.layers.test(tt.layers)){const Nn=Ie.side;Ie.side=wn,Ie.needsUpdate=!0,Ce(Te,Q,tt,$t,Ie,_e),Ie.side=Nn,Ie.needsUpdate=!0,he=!0}}he===!0&&(Mt.updateMultisampleRenderTarget(gt),Mt.updateRenderTargetMipmap(gt))}_.setRenderTarget(Gt,Nt,Zt),_.setClearColor(Z,K),Wt!==void 0&&(tt.viewport=Wt),_.toneMapping=Kt}function $e(b,W,Q){const tt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,gt=b.length;X<gt;X++){const Pt=b[X],Gt=Pt.object,Nt=Pt.geometry,Zt=Pt.group;let Kt=Pt.material;Kt.allowOverride===!0&&tt!==null&&(Kt=tt),Gt.layers.test(Q.layers)&&Ce(Gt,W,Q,Nt,Kt,Zt)}}function Ce(b,W,Q,tt,X,gt){b.onBeforeRender(_,W,Q,tt,X,gt),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(_,W,Q,tt,b,gt),X.transparent===!0&&X.side===Oe&&X.forceSinglePass===!1?(X.side=wn,X.needsUpdate=!0,_.renderBufferDirect(Q,W,tt,X,b,gt),X.side=Di,X.needsUpdate=!0,_.renderBufferDirect(Q,W,tt,X,b,gt),X.side=Oe):_.renderBufferDirect(Q,W,tt,X,b,gt),b.onAfterRender(_,W,Q,tt,X,gt)}function Yt(b,W,Q){W.isScene!==!0&&(W=It);const tt=dt.get(b),X=p.state.lights,gt=p.state.shadowsArray,Pt=X.state.version,Gt=$.getParameters(b,X.state,gt,W,Q),Nt=$.getProgramCacheKey(Gt);let Zt=tt.programs;tt.environment=b.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(b.isMeshStandardMaterial?qt:Jt).get(b.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,Zt===void 0&&(b.addEventListener("dispose",O),Zt=new Map,tt.programs=Zt);let Kt=Zt.get(Nt);if(Kt!==void 0){if(tt.currentProgram===Kt&&tt.lightsStateVersion===Pt)return Xe(b,Gt),Kt}else Gt.uniforms=$.getUniforms(b),b.onBeforeCompile(Gt,_),Kt=$.acquireProgram(Gt,Nt),Zt.set(Nt,Kt),tt.uniforms=Gt.uniforms;const Wt=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Wt.clippingPlanes=_t.uniform),Xe(b,Gt),tt.needsLights=Un(b),tt.lightsStateVersion=Pt,tt.needsLights&&(Wt.ambientLightColor.value=X.state.ambient,Wt.lightProbe.value=X.state.probe,Wt.directionalLights.value=X.state.directional,Wt.directionalLightShadows.value=X.state.directionalShadow,Wt.spotLights.value=X.state.spot,Wt.spotLightShadows.value=X.state.spotShadow,Wt.rectAreaLights.value=X.state.rectArea,Wt.ltc_1.value=X.state.rectAreaLTC1,Wt.ltc_2.value=X.state.rectAreaLTC2,Wt.pointLights.value=X.state.point,Wt.pointLightShadows.value=X.state.pointShadow,Wt.hemisphereLights.value=X.state.hemi,Wt.directionalShadowMap.value=X.state.directionalShadowMap,Wt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Wt.spotShadowMap.value=X.state.spotShadowMap,Wt.spotLightMatrix.value=X.state.spotLightMatrix,Wt.spotLightMap.value=X.state.spotLightMap,Wt.pointShadowMap.value=X.state.pointShadowMap,Wt.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=Kt,tt.uniformsList=null,Kt}function oe(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=Ho.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Xe(b,W){const Q=dt.get(b);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function vn(b,W,Q,tt,X){W.isScene!==!0&&(W=It),Mt.resetTextureUnits();const gt=W.fog,Pt=tt.isMeshStandardMaterial?W.environment:null,Gt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ar,Nt=(tt.isMeshStandardMaterial?qt:Jt).get(tt.envMap||Pt),Zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Kt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Wt=!!Q.morphAttributes.position,he=!!Q.morphAttributes.normal,Me=!!Q.morphAttributes.color;let Fe=$i;tt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Fe=_.toneMapping);const Pe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Te=Pe!==void 0?Pe.length:0,$t=dt.get(tt),Ie=p.state.lights;if(re===!0&&(at===!0||b!==y)){const _n=b===y&&tt.id===M;_t.setState(tt,b,_n)}let _e=!1;tt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ie.state.version||$t.outputColorSpace!==Gt||X.isBatchedMesh&&$t.batching===!1||!X.isBatchedMesh&&$t.batching===!0||X.isBatchedMesh&&$t.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&$t.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&$t.instancing===!1||!X.isInstancedMesh&&$t.instancing===!0||X.isSkinnedMesh&&$t.skinning===!1||!X.isSkinnedMesh&&$t.skinning===!0||X.isInstancedMesh&&$t.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&$t.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&$t.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&$t.instancingMorph===!1&&X.morphTexture!==null||$t.envMap!==Nt||tt.fog===!0&&$t.fog!==gt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==_t.numPlanes||$t.numIntersection!==_t.numIntersection)||$t.vertexAlphas!==Zt||$t.vertexTangents!==Kt||$t.morphTargets!==Wt||$t.morphNormals!==he||$t.morphColors!==Me||$t.toneMapping!==Fe||$t.morphTargetsCount!==Te)&&(_e=!0):(_e=!0,$t.__version=tt.version);let Nn=$t.currentProgram;_e===!0&&(Nn=Yt(tt,W,X));let Cs=!1,Fn=!1,_r=!1;const Ue=Nn.getUniforms(),qn=$t.uniforms;if(st.useProgram(Nn.program)&&(Cs=!0,Fn=!0,_r=!0),tt.id!==M&&(M=tt.id,Fn=!0),Cs||y!==b){st.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ue.setValue(D,"projectionMatrix",b.projectionMatrix),Ue.setValue(D,"viewMatrix",b.matrixWorldInverse);const Tn=Ue.map.cameraPosition;Tn!==void 0&&Tn.setValue(D,Rt.setFromMatrixPosition(b.matrixWorld)),ot.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Fn=!0,_r=!0)}if(X.isSkinnedMesh){Ue.setOptional(D,X,"bindMatrix"),Ue.setOptional(D,X,"bindMatrixInverse");const _n=X.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ue.setValue(D,"boneTexture",_n.boneTexture,Mt))}X.isBatchedMesh&&(Ue.setOptional(D,X,"batchingTexture"),Ue.setValue(D,"batchingTexture",X._matricesTexture,Mt),Ue.setOptional(D,X,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",X._indirectTexture,Mt),Ue.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",X._colorsTexture,Mt));const Yn=Q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&pt.update(X,Q,Nn),(Fn||$t.receiveShadow!==X.receiveShadow)&&($t.receiveShadow=X.receiveShadow,Ue.setValue(D,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(qn.envMap.value=Nt,qn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(qn.envMapIntensity.value=W.environmentIntensity),Fn&&(Ue.setValue(D,"toneMappingExposure",_.toneMappingExposure),$t.needsLights&&on(qn,_r),gt&&tt.fog===!0&&rt.refreshFogUniforms(qn,gt),rt.refreshMaterialUniforms(qn,tt,J,it,p.state.transmissionRenderTarget[b.id]),Ho.upload(D,oe($t),qn,Mt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ho.upload(D,oe($t),qn,Mt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ue.setValue(D,"center",X.center),Ue.setValue(D,"modelViewMatrix",X.modelViewMatrix),Ue.setValue(D,"normalMatrix",X.normalMatrix),Ue.setValue(D,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const _n=tt.uniformsGroups;for(let Tn=0,da=_n.length;Tn<da;Tn++){const ji=_n[Tn];te.update(ji,Nn),te.bind(ji,Nn)}}return Nn}function on(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function Un(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,W,Q){const tt=dt.get(b);tt.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),dt.get(b.texture).__webglTexture=W,dt.get(b.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){const Q=dt.get(b);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const As=D.createFramebuffer();this.setRenderTarget=function(b,W=0,Q=0){L=b,R=W,C=Q;let tt=!0,X=null,gt=!1,Pt=!1;if(b){const Nt=dt.get(b);if(Nt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(D.FRAMEBUFFER,null),tt=!1;else if(Nt.__webglFramebuffer===void 0)Mt.setupRenderTarget(b);else if(Nt.__hasExternalTextures)Mt.rebindTextures(b,dt.get(b.texture).__webglTexture,dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Wt=b.depthTexture;if(Nt.__boundDepthTexture!==Wt){if(Wt!==null&&dt.has(Wt)&&(b.width!==Wt.image.width||b.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(b)}}const Zt=b.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Pt=!0);const Kt=dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?X=Kt[W][Q]:X=Kt[W],gt=!0):b.samples>0&&Mt.useMultisampledRTT(b)===!1?X=dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Kt)?X=Kt[Q]:X=Kt,I.copy(b.viewport),V.copy(b.scissor),Y=b.scissorTest}else I.copy(Ct).multiplyScalar(J).floor(),V.copy(Xt).multiplyScalar(J).floor(),Y=se;if(Q!==0&&(X=As),st.bindFramebuffer(D.FRAMEBUFFER,X)&&tt&&st.drawBuffers(b,X),st.viewport(I),st.scissor(V),st.setScissorTest(Y),gt){const Nt=dt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,Q)}else if(Pt){const Nt=W;for(let Zt=0;Zt<b.textures.length;Zt++){const Kt=dt.get(b.textures[Zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Zt,Kt.__webglTexture,Q,Nt)}}else if(b!==null&&Q!==0){const Nt=dt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(b,W,Q,tt,X,gt,Pt,Gt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){st.bindFramebuffer(D.FRAMEBUFFER,Nt);try{const Zt=b.textures[Gt],Kt=Zt.format,Wt=Zt.type;if(!ot.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-tt&&Q>=0&&Q<=b.height-X&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Gt),D.readPixels(W,Q,tt,X,Bt.convert(Kt),Bt.convert(Wt),gt))}finally{const Zt=L!==null?dt.get(L).__webglFramebuffer:null;st.bindFramebuffer(D.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(b,W,Q,tt,X,gt,Pt,Gt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt)if(W>=0&&W<=b.width-tt&&Q>=0&&Q<=b.height-X){st.bindFramebuffer(D.FRAMEBUFFER,Nt);const Zt=b.textures[Gt],Kt=Zt.format,Wt=Zt.type;if(!ot.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,he),D.bufferData(D.PIXEL_PACK_BUFFER,gt.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Gt),D.readPixels(W,Q,tt,X,Bt.convert(Kt),Bt.convert(Wt),0);const Me=L!==null?dt.get(L).__webglFramebuffer:null;st.bindFramebuffer(D.FRAMEBUFFER,Me);const Fe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Td(D,Fe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,he),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,gt),D.deleteBuffer(he),D.deleteSync(Fe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,Q=0){const tt=Math.pow(2,-Q),X=Math.floor(b.image.width*tt),gt=Math.floor(b.image.height*tt),Pt=W!==null?W.x:0,Gt=W!==null?W.y:0;Mt.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,Pt,Gt,X,gt),st.unbindTexture()};const Fi=D.createFramebuffer(),Oi=D.createFramebuffer();this.copyTextureToTexture=function(b,W,Q=null,tt=null,X=0,gt=null){gt===null&&(X!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=X,X=0):gt=0);let Pt,Gt,Nt,Zt,Kt,Wt,he,Me,Fe;const Pe=b.isCompressedTexture?b.mipmaps[gt]:b.image;if(Q!==null)Pt=Q.max.x-Q.min.x,Gt=Q.max.y-Q.min.y,Nt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,Kt=Q.min.y,Wt=Q.isBox3?Q.min.z:0;else{const Yn=Math.pow(2,-X);Pt=Math.floor(Pe.width*Yn),Gt=Math.floor(Pe.height*Yn),b.isDataArrayTexture?Nt=Pe.depth:b.isData3DTexture?Nt=Math.floor(Pe.depth*Yn):Nt=1,Zt=0,Kt=0,Wt=0}tt!==null?(he=tt.x,Me=tt.y,Fe=tt.z):(he=0,Me=0,Fe=0);const Te=Bt.convert(W.format),$t=Bt.convert(W.type);let Ie;W.isData3DTexture?(Mt.setTexture3D(W,0),Ie=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Mt.setTexture2DArray(W,0),Ie=D.TEXTURE_2D_ARRAY):(Mt.setTexture2D(W,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);const _e=D.getParameter(D.UNPACK_ROW_LENGTH),Nn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Cs=D.getParameter(D.UNPACK_SKIP_PIXELS),Fn=D.getParameter(D.UNPACK_SKIP_ROWS),_r=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt);const Ue=b.isDataArrayTexture||b.isData3DTexture,qn=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const Yn=dt.get(b),_n=dt.get(W),Tn=dt.get(Yn.__renderTarget),da=dt.get(_n.__renderTarget);st.bindFramebuffer(D.READ_FRAMEBUFFER,Tn.__webglFramebuffer),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,da.__webglFramebuffer);for(let ji=0;ji<Nt;ji++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(b).__webglTexture,X,Wt+ji),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(W).__webglTexture,gt,Fe+ji)),D.blitFramebuffer(Zt,Kt,Pt,Gt,he,Me,Pt,Gt,D.DEPTH_BUFFER_BIT,D.NEAREST);st.bindFramebuffer(D.READ_FRAMEBUFFER,null),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||dt.has(b)){const Yn=dt.get(b),_n=dt.get(W);st.bindFramebuffer(D.READ_FRAMEBUFFER,Fi),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oi);for(let Tn=0;Tn<Nt;Tn++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Yn.__webglTexture,X,Wt+Tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Yn.__webglTexture,X),qn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_n.__webglTexture,gt,Fe+Tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_n.__webglTexture,gt),X!==0?D.blitFramebuffer(Zt,Kt,Pt,Gt,he,Me,Pt,Gt,D.COLOR_BUFFER_BIT,D.NEAREST):qn?D.copyTexSubImage3D(Ie,gt,he,Me,Fe+Tn,Zt,Kt,Pt,Gt):D.copyTexSubImage2D(Ie,gt,he,Me,Zt,Kt,Pt,Gt);st.bindFramebuffer(D.READ_FRAMEBUFFER,null),st.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ie,gt,he,Me,Fe,Pt,Gt,Nt,Te,$t,Pe.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,gt,he,Me,Fe,Pt,Gt,Nt,Te,Pe.data):D.texSubImage3D(Ie,gt,he,Me,Fe,Pt,Gt,Nt,Te,$t,Pe):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,gt,he,Me,Pt,Gt,Te,$t,Pe.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,gt,he,Me,Pe.width,Pe.height,Te,Pe.data):D.texSubImage2D(D.TEXTURE_2D,gt,he,Me,Pt,Gt,Te,$t,Pe);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Cs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_r),gt===0&&W.generateMipmaps&&D.generateMipmap(Ie),st.unbindTexture()},this.initRenderTarget=function(b){dt.get(b).__webglFramebuffer===void 0&&Mt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Mt.setTextureCube(b,0):b.isData3DTexture?Mt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Mt.setTexture2DArray(b,0):Mt.setTexture2D(b,0),st.unbindTexture()},this.resetState=function(){R=0,C=0,L=null,st.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}function qr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Be;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=qu(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const m=qu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function qu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new ze(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){const v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const Ae=Math.PI*2;function sn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function si(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function rn(i,{repeat:t=!0,aniso:e=4,wrapS:n=null,wrapT:s=null,mip:r=!0}={}){const o=new xl(i);return o.colorSpace=un,o.wrapS=n??(t?or:Je),o.wrapT=s??(t?or:Je),o.anisotropy=e,o.generateMipmaps=r,o.minFilter=r?Xi:Jn,o.magFilter=Jn,o.needsUpdate=!0,o}function Fr(i,t,e,n,s,r){for(let o=-t;o<=t;o+=t)for(let a=-t;a<=t;a+=t){const c=e+o,l=n+a;c+s<0||c-s>t||l+s<0||l-s>t||r(c,l)}}function C_(i){const e=sn(512,512),n=e.getContext("2d"),s=si(1337);n.fillStyle="#7ea457",n.fillRect(0,0,512,512);const r=["#6a964a","#8ab15f","#96ba67","#5f8c46","#a6c273","#759d4d","#b0bd74"];for(let a=0;a<95;a++){const c=s()*512,l=s()*512,u=24+s()*70,h=r[Math.floor(s()*r.length)];n.globalAlpha=.12+s()*.12,n.fillStyle=h,Fr(n,512,c,l,u,(f,d)=>{n.beginPath(),n.ellipse(f,d,u,u*(.55+s()*.4),s()*Ae,0,Ae),n.fill()})}n.globalAlpha=1;const o=["#5b8644","#6f9a4e","#9bbd6c","#86ab5d","#4f7b3c","#c3cb82"];for(let a=0;a<2600;a++){const c=s()*512,l=s()*512,u=4+s()*9,h=-Math.PI/2+(s()-.5)*1.5,f=o[Math.floor(s()*o.length)];n.strokeStyle=f,n.globalAlpha=.32+s()*.34,n.lineWidth=1+s()*1.5,n.lineCap="round",Fr(n,512,c,l,16,(d,m)=>{n.beginPath(),n.moveTo(d,m),n.quadraticCurveTo(d+Math.cos(h)*u*.4+(s()-.5)*3,m+Math.sin(h)*u*.6,d+Math.cos(h)*u,m+Math.sin(h)*u),n.stroke()})}for(let a=0;a<180;a++){const c=s()*512,l=s()*512,u=1+s()*2.2;n.globalAlpha=.25+s()*.25,n.fillStyle=s()<.6?"#d5cf8b":"#e7e2ae",n.beginPath(),n.arc(c,l,u,0,Ae),n.fill()}return n.globalAlpha=1,rn(e,{aniso:i})}function R_(i){const e=sn(256,256),n=e.getContext("2d"),s=si(4242),r=n.createLinearGradient(0,0,256,0);r.addColorStop(0,"#b8976d"),r.addColorStop(.5,"#c4a37a"),r.addColorStop(1,"#b8976d"),n.fillStyle=r,n.fillRect(0,0,256,256);const o=["#a6855c","#cdae86","#b18f65","#d3b68e","#9f805b"];for(let c=0;c<80;c++){const l=s()*256,u=s()*256,h=8+s()*26;n.globalAlpha=.16+s()*.15,n.fillStyle=o[Math.floor(s()*o.length)],Fr(n,256,l,u,h,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*(.4+s()*.4),s()*.8,0,Ae),n.fill()})}for(let c=0;c<70;c++){const l=30+s()*196,u=s()*256,h=14+s()*40;n.globalAlpha=.12+s()*.15,n.strokeStyle=s()<.5?"#866844":"#e2c9a3",n.lineWidth=1+s()*2.4,n.lineCap="round",Fr(n,256,l,u,60,(f,d)=>{n.beginPath(),n.moveTo(f,d),n.lineTo(f+(s()-.5)*6,d+h),n.stroke()})}for(let c=0;c<55;c++){const l=18+s()*220,u=s()*256,h=1.5+s()*3.6;n.globalAlpha=.72,n.fillStyle=["#dfd2ba","#a49a86","#efe4cf","#8e836f"][Math.floor(s()*4)],Fr(n,256,l,u,8,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*.72,s()*3,0,Ae),n.fill()}),n.globalAlpha=.3,n.fillStyle="#5e5242",n.beginPath(),n.ellipse(l+1,u+h*.55,h,h*.35,0,0,Ae),n.fill()}n.globalAlpha=1,n.globalCompositeOperation="destination-in";const a=n.createLinearGradient(0,0,256,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.16,"rgba(0,0,0,0.82)"),a.addColorStop(.3,"rgba(0,0,0,1)"),a.addColorStop(.7,"rgba(0,0,0,1)"),a.addColorStop(.84,"rgba(0,0,0,0.82)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.globalCompositeOperation="source-over",rn(e,{aniso:i,wrapS:Je,wrapT:or})}function P_(i){const e=sn(256,256),n=e.getContext("2d"),s=si(7171);n.fillStyle="#705038",n.fillRect(0,0,256,256);for(let o=0;o<70;o++){const a=s()*256,c=s()*256,l=8+s()*22;n.globalAlpha=.22,n.fillStyle=["#5e402c","#7d5a3f","#8a6547","#634631"][Math.floor(s()*4)],n.beginPath(),n.ellipse(a,c,l,l*.55,s()*.5-.25,0,Ae),n.fill()}n.globalAlpha=1;const r=4;for(let o=0;o<r;o++){const a=(o+.5)*(256/r),c=n.createLinearGradient(0,a-32,0,a+32);c.addColorStop(0,"rgba(53,34,22,0)"),c.addColorStop(.42,"rgba(53,34,22,0.52)"),c.addColorStop(.5,"rgba(40,25,16,0.72)"),c.addColorStop(.58,"rgba(53,34,22,0.42)"),c.addColorStop(1,"rgba(53,34,22,0)"),n.fillStyle=c,n.fillRect(0,a-32,256,64);const l=n.createLinearGradient(0,a-28,0,a+28);l.addColorStop(0,"rgba(178,134,94,0)"),l.addColorStop(.5,"rgba(178,134,94,0.3)"),l.addColorStop(1,"rgba(178,134,94,0)"),n.fillStyle=l,n.fillRect(0,a-28,256,56),n.strokeStyle="rgba(48,30,19,0.55)",n.lineWidth=4,n.beginPath();for(let u=0;u<=256;u+=8){const h=a+Math.sin(u*.07+o*1.9)*3.5;u===0?n.moveTo(u,h):n.lineTo(u,h)}n.stroke()}for(let o=0;o<420;o++){const a=s()*256,c=s()*256,l=.8+s()*2.8;n.globalAlpha=.3+s()*.45,n.fillStyle=s()<.5?"#3f2a1b":s()<.8?"#9a7352":"#b08a66",n.beginPath(),n.ellipse(a,c,l,l*(.5+s()*.5),s()*3,0,Ae),n.fill()}return n.globalAlpha=1,rn(e,{aniso:i,repeat:!1,wrapS:Je,wrapT:Je})}function L_(i){const e=sn(256,256),n=e.getContext("2d"),s=si(9001);n.fillStyle="#e1cfaf",n.fillRect(0,0,256,256);for(let r=0;r<4;r++){const o=r*64;n.fillStyle=["rgba(255,246,222,0.22)","rgba(142,104,60,0.10)","rgba(255,246,222,0.1)","rgba(110,80,45,0.12)"][r],n.fillRect(o,0,64,256);for(let a=0;a<16;a++){const c=o+6+s()*52;n.strokeStyle=s()<.55?"rgba(107,76,42,0.26)":"rgba(255,247,226,0.24)",n.lineWidth=.8+s()*1.6,n.beginPath(),n.moveTo(c,0);for(let l=0;l<=256;l+=16)n.lineTo(c+Math.sin(l*.045+s()*4)*2.2,l);n.stroke()}if(s()<.6){const a=o+18+s()*28,c=30+s()*196;n.strokeStyle="rgba(96,66,36,0.35)",n.lineWidth=1.3,n.beginPath(),n.ellipse(a,c,4.5,7.5,.2,0,Ae),n.stroke(),n.beginPath(),n.ellipse(a,c,2,3.6,.2,0,Ae),n.stroke()}n.fillStyle="rgba(82,56,30,0.34)",n.fillRect(o,0,2,256),n.fillStyle="rgba(255,247,228,0.3)",n.fillRect(o+2,0,1.5,256)}return rn(e,{aniso:i})}function D_(i){const e=sn(256,256),n=e.getContext("2d"),s=si(2211);n.fillStyle="#b96746",n.fillRect(0,0,256,256);const r=8,o=256/r,a=42;for(let c=0;c<r;c++){const l=c*o,u=c%2===0?0:-a/2;for(let h=u;h<256+a;h+=a){const f=["#c97450","#bd6545","#d2835c","#b25a3f","#c66f4d","#cf7c55"][Math.floor(s()*6)];n.fillStyle=f,n.beginPath(),n.roundRect(h+1.5,l+1,a-3,o-3,[1,1,7,7]),n.fill(),n.fillStyle="rgba(80,44,28,0.16)",n.fillRect(h+4,l+o-8,a-8,3),n.fillStyle="rgba(255,220,180,0.2)",n.fillRect(h+5,l+4,a-10,2.5)}n.fillStyle="rgba(70,35,22,0.36)",n.fillRect(0,l+o-2.5,256,3)}return rn(e,{aniso:i})}function I_(i){const e=sn(256,256),n=e.getContext("2d"),s=si(5555);n.fillStyle="#8d897e",n.fillRect(0,0,256,256);const r=5,o=256/r;for(let a=0;a<r;a++){const c=a*o,l=a%2===0?-10:-35;for(let u=l;u<306;u+=52+s()*10){const h=44+s()*8,f=o-8;n.fillStyle=["#b4ad9c","#a39d90","#c2b9a5","#98948a","#b9b09c","#a8a08f"][Math.floor(s()*6)],n.beginPath(),n.roundRect(u+3,c+4,h,f,9+s()*6),n.fill(),n.fillStyle="rgba(255,250,235,0.2)",n.beginPath(),n.roundRect(u+8,c+7,h-12,f*.3,6),n.fill()}}for(let a=0;a<350;a++)n.fillStyle=s()<.5?"rgba(70,68,62,0.16)":"rgba(255,250,238,0.18)",n.fillRect(s()*256,s()*256,1.5+s()*2.5,1.5+s()*2);return rn(e,{aniso:i})}function U_(i){const e=sn(256,256),n=e.getContext("2d"),s=si(8123);n.fillStyle="#d8c6ab",n.fillRect(0,0,256,256);const r=21,o=52,a=5;let c=0;for(let l=0;l<256+r;l+=r+a,c++){const u=c%2===0?0:-28.5;for(let h=u;h<256+o;h+=o+a)n.fillStyle=["#b86a52","#a85c47","#c47a5f","#b1614a","#cf8a6e","#9e5541"][Math.floor(s()*6)],n.beginPath(),n.roundRect(h,l,o,r,3),n.fill(),n.fillStyle="rgba(255,220,190,0.16)",n.fillRect(h+3,l+3,o-6,3)}return rn(e,{aniso:i})}function N_(i){const e=sn(256,256),n=e.getContext("2d"),s=si(3311);n.fillStyle="#f2e6d1",n.fillRect(0,0,256,256);for(let r=0;r<55;r++){const o=s()*256,a=s()*256,c=15+s()*45;n.fillStyle=s()<.5?"rgba(212,190,155,0.16)":"rgba(255,250,238,0.3)",n.beginPath(),n.ellipse(o,a,c,c*.6,s()*3,0,Ae),n.fill()}for(let r=0;r<850;r++)n.fillStyle=s()<.5?"rgba(150,125,90,0.13)":"rgba(255,255,250,0.3)",n.fillRect(s()*256,s()*256,1+s()*2.4,1+s()*2.4);return rn(e,{aniso:i})}function F_(i){const e=sn(128,128),n=e.getContext("2d"),s=si(6060);n.fillStyle="#8d6b4e",n.fillRect(0,0,128,128);for(let r=0;r<46;r++){const o=s()*128,a=1.5+s()*4;n.strokeStyle=s()<.55?"rgba(68,47,32,0.45)":"rgba(190,156,116,0.36)",n.lineWidth=a,n.beginPath(),n.moveTo(o,-5);for(let c=0;c<=136;c+=12)n.lineTo(o+Math.sin(c*.08+r)*4,c);n.stroke()}return rn(e,{aniso:i})}function O_(i){const e=sn(128,128),n=e.getContext("2d"),s=si(6161);n.fillStyle="#e9e1d1",n.fillRect(0,0,128,128);for(let r=0;r<34;r++){const o=s()*128,a=s()*128,c=5+s()*14,l=2+s()*4;n.fillStyle="rgba(55,48,40,0.72)",n.beginPath(),n.ellipse(o,a,c,l,0,0,Ae),n.fill()}for(let r=0;r<14;r++)n.fillStyle="rgba(170,154,128,0.35)",n.fillRect(s()*128,s()*128,2+s()*3,20+s()*40);return rn(e,{aniso:i})}function z_(i){const e=sn(64,64),n=e.getContext("2d");for(let s=0;s<4;s++)n.fillStyle=s%2===0?"#f6ecd7":"#5d8a64",n.fillRect(s*16,0,16,64);n.fillStyle="rgba(60,70,50,0.05)";for(let s=0;s<64;s+=3)n.fillRect(0,s,64,1);return rn(e,{aniso:i})}function B_(i){const n=sn(128,128),s=n.getContext("2d"),r=si(3030),o=["#5c8a3e","#6f9c49","#84ad56","#98bd64","#4f7c38","#a8c873"];s.lineCap="round";for(let a=0;a<13;a++){const c=64+(r()-.5)*42,l=c+(r()-.5)*78,u=8+r()*44,h=c+(l-c)*.2+(r()-.5)*16,f=128-(128-u)*.62;s.strokeStyle=o[Math.floor(r()*o.length)],s.lineWidth=3.5+r()*3.5,s.beginPath(),s.moveTo(c,132),s.quadraticCurveTo(h,f,l,u),s.stroke(),s.strokeStyle="rgba(210,230,150,0.35)",s.lineWidth=1.2,s.beginPath(),s.moveTo(c+1,124),s.quadraticCurveTo(h+1,f,l,u+3),s.stroke()}return rn(n,{aniso:i,repeat:!1,wrapS:Je,wrapT:Je})}function Do(i,t,e,n){const o=sn(64,96),a=o.getContext("2d");a.lineCap="round",a.strokeStyle="#5f8a48",a.lineWidth=3.2,a.beginPath(),a.moveTo(32,96),a.quadraticCurveTo(28,72,32,46),a.stroke(),a.fillStyle="#6d9850";for(const c of[-1,1])a.beginPath(),a.ellipse(32+c*10,72-(c>0?8:0),10,4.4,c*.6,0,Ae),a.fill();a.fillStyle=i;for(let c=0;c<6;c++){const l=c/6*Ae+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*11,36+Math.sin(l)*11,10,7,l,0,Ae),a.fill()}a.fillStyle=t,a.globalAlpha=.35;for(let c=0;c<6;c++){const l=c/6*Ae+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*15,36+Math.sin(l)*15,4,3,l,0,Ae),a.fill()}return a.globalAlpha=1,a.fillStyle=e,a.beginPath(),a.arc(32,36,6.5,0,Ae),a.fill(),a.fillStyle="rgba(255,255,255,0.45)",a.beginPath(),a.arc(30,34,2.4,0,Ae),a.fill(),rn(o,{aniso:n,repeat:!1,wrapS:Je,wrapT:Je})}function k_(i){const e=sn(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,240,200,0.9)"),s.addColorStop(.6,"rgba(255,220,140,0.3)"),s.addColorStop(1,"rgba(255,220,140,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),rn(e,{aniso:i,repeat:!1,wrapS:Je,wrapT:Je})}function ja(i){const e=sn(128,128),n=e.getContext("2d");if(n.fillStyle="rgba(20,35,24,0.24)",n.beginPath(),n.ellipse(64,118,28,6,0,0,Ae),n.fill(),n.fillStyle="#fff8e8",n.strokeStyle="#2f5135",n.lineWidth=7,n.beginPath(),n.arc(64,56,44,0,Ae),n.fill(),n.stroke(),n.strokeStyle="rgba(233,181,84,0.8)",n.lineWidth=3,n.beginPath(),n.arc(64,56,35,0,Ae),n.stroke(),i==="wheat")for(const[s,r]of[[-13,-.32],[0,0],[13,.32]]){n.save(),n.translate(64+s*.45,86),n.rotate(r),n.strokeStyle="#b38032",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-36),n.stroke();for(let o=0;o<4;o++)n.fillStyle=o%2?"#f1c45e":"#e7b247",n.strokeStyle="#b38032",n.lineWidth=2,n.beginPath(),n.ellipse(-6,-38-o*8,6,9,-.5,0,Ae),n.fill(),n.stroke(),n.beginPath(),n.ellipse(6,-41-o*8,6,9,.5,0,Ae),n.fill(),n.stroke();n.restore()}else if(i==="carrot"){n.save(),n.translate(64,62),n.strokeStyle="#5e9245",n.lineWidth=5,n.lineCap="round";for(const[s,r]of[[-.5,24],[0,30],[.5,24]])n.beginPath(),n.moveTo(0,4),n.quadraticCurveTo(Math.sin(s)*r*.5,-r*.55,Math.sin(s)*r,-r),n.stroke();n.fillStyle="#ef8b3a",n.strokeStyle="#b05a22",n.lineWidth=3.5,n.beginPath(),n.moveTo(-15,2),n.quadraticCurveTo(-14,16,0,36),n.quadraticCurveTo(14,16,15,2),n.quadraticCurveTo(0,-5,-15,2),n.fill(),n.stroke(),n.strokeStyle="rgba(160,75,25,0.6)",n.lineWidth=2.4;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(-8+s*1.2,8+s*7),n.lineTo(3+s*.8,7+s*7),n.stroke();n.restore()}else{n.fillStyle="#eb8b3c",n.strokeStyle="#a9541e",n.lineWidth=3.5;for(const[s,r,o]of[[-17,14,21],[17,14,21],[0,15,24]])n.beginPath(),n.ellipse(64+s,62,r,o,0,0,Ae),n.fill(),n.stroke();n.fillStyle="#f5a553",n.beginPath(),n.ellipse(64,60,8,21,0,0,Ae),n.fill(),n.strokeStyle="#4e7a3d",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(64,42),n.quadraticCurveTo(65,31,73,29),n.stroke()}return rn(e,{repeat:!1,mip:!1})}function G_(i,t={}){const{width:e=512,height:n=144,bg:s="#2d4a33",fg:r="#f8efdc",accent:o="#e9b554",border:a="#e9b554"}=t,c=sn(e,n),l=c.getContext("2d");return l.fillStyle=s,l.beginPath(),l.roundRect(3,3,e-6,n-6,22),l.fill(),l.strokeStyle=a,l.lineWidth=5,l.beginPath(),l.roundRect(12,12,e-24,n-24,15),l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle=r,l.font=`600 ${n*.46}px "Fraunces Variable", Georgia, serif`,l.fillText(i[0],e/2,i[1]?n*.42:n*.52),i[1]&&(l.fillStyle=o,l.font=`800 ${n*.17}px "Nunito Variable", system-ui, sans-serif`,l.fillText(i[1].toUpperCase(),e/2,n*.74)),rn(c,{repeat:!1,mip:!1})}function H_(){const e=sn(640,190),n=e.getContext("2d");n.fillStyle="#f6ecd8",n.beginPath(),n.roundRect(6,6,628,178,34),n.fill(),n.strokeStyle="#2f5135",n.lineWidth=8,n.beginPath(),n.roundRect(14,14,612,162,28),n.stroke(),n.textAlign="center",n.fillStyle="#2f5135",n.font='600 92px "Fraunces Variable", Georgia, serif',n.fillText("ReFarm",640/2,100),n.fillStyle="#b18036",n.font='800 24px "Nunito Variable", system-ui, sans-serif',n.fillText("GROWN WITH CARE",640/2,154),n.fillStyle="#6f9852";for(const s of[-1,1])n.save(),n.translate(640/2+s*185,72),n.rotate(s*.55),n.beginPath(),n.ellipse(0,0,24,11,0,0,Ae),n.fill(),n.restore();return rn(e,{repeat:!1,mip:!1})}function V_(i){const t=Math.min(4,i.capabilities.getMaxAnisotropy?.()||1);return{grass:C_(t),path:R_(t),soil:P_(t),wood:L_(t),roof:D_(t),stone:I_(t),brick:U_(t),plaster:N_(t),bark:F_(t),barkWhite:O_(t),awning:z_(t),tuft:B_(t),glow:k_(t),flowerWhite:Do("#fffdf4","#e8e1cf","#f0bf3f",t),flowerYellow:Do("#f5cd4f","#dba73c","#b87a2a",t),flowerPink:Do("#f3a6b8","#da7f98","#f2c84a",t),flowerLilac:Do("#b9a4e3","#927cc5","#f2cc58",t)}}const fe={START:{x:.8,z:10.4},BOUNDARY_RADIUS:32.5,FIELD:{xs:[-9.3,-6.2,-3.1],zs:[1.2,4.25,7.3],frameSize:2.62},POND:{x:13.5,z:-1.2,r:4.35},STAND:{x:5.4},WELL:{x:1.2,z:-2.8},BARN:{x:-10.6,z:-11.2},WINDMILL:{x:15.5,z:-18.5},GARDEN:{minX:1.2,maxX:4,minZ:-6.65,maxZ:-4.25},PATHS:[{name:"lane",width:2.3,surface:"gravel",pts:[[.95,16.2],[.8,11.4],[1.25,7.7],[2.3,4.7],[3.6,2.4],[4.75,1.45]]},{name:"cottage",width:1.9,surface:"dirt",pts:[[3.55,2.45],[4.45,.1],[5.25,-2.6],[5.55,-4.75]]},{name:"field",width:1.55,surface:"dirt",pts:[[2,5],[.4,5.05],[-1.3,4.9],[-2.2,4.3]]},{name:"pond",width:1.5,surface:"gravel",pts:[[4.75,1.45],[6.2,.85],[8,.25],[8.95,-.45]]}],STATIONS:[{id:"home",name:"Rosewood Cottage",x:5.5,z:-4.55,radius:2.35},{id:"stand",name:"Farm Stand",x:5.4,z:2.95,radius:2.55},{id:"well",name:"Old Stone Well",x:1.2,z:-2.8,radius:2.2},{id:"pond",name:"Willow Pond",x:13.5,z:-1.2,radius:6.6}]},dn={wheat:{name:"Wheat",seedCost:4,sell:12,growTime:26,seedPack:3,color:"#e9b554",xp:8},carrot:{name:"Carrot",seedCost:6,sell:20,growTime:34,seedPack:3,color:"#ef8c3c",xp:12},pumpkin:{name:"Pumpkin",seedCost:11,sell:44,growTime:48,seedPack:2,color:"#ea8738",xp:20}},ms=["hoe","water","wheat","carrot","pumpkin"],Ln=Math.PI*2;function xi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yu(i,t,e){const n=i.attributes.uv;if(!n)return i;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}class $u{constructor(){this.buckets=new Map}add(t,e,n){let s=this.buckets.get(t);s||(s=[],this.buckets.set(t,s));let r=e.index?e.toNonIndexed():e;if(r.attributes.normal||r.computeVertexNormals(),!r.attributes.uv){const o=r.attributes.position.count;r.setAttribute("uv",new ze(new Float32Array(o*2),2))}for(const o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.morphAttributes={},r.clearGroups(),r.applyMatrix4(n),s.push(r)}build(t){let e=0;for(const[n,s]of this.buckets){if(!n||!n.isMaterial){console.warn("ReFarm: skipped a batch with a missing material");continue}const r=qr(s,!1);if(!r){console.warn("ReFarm: could not merge a batch for",n.name||n.uuid);continue}const o=new St(r,n);o.castShadow=!n.userData.noCast,o.receiveShadow=!n.userData.noReceive,o.matrixAutoUpdate=!1,o.updateMatrix(),t.add(o),s.forEach(a=>a.dispose()),e++}return this.buckets.clear(),e}}function W_(i,t,e,n=0,s=0,r=0,o=1,a=1,c=1){const l=new Xn(n,s,r,"YXZ");return new ve().compose(new U(i,t,e),new Ni().setFromEuler(l),new U(o,a,c))}function Gn(i,t,e,n,s,r,o={}){const{rx:a=0,ry:c=0,rz:l=0,sx:u=1,sy:h=1,sz:f=1,uv:d=null}=o;d&&(Array.isArray(d)?Yu(e,d[0],d[1]):Yu(e,d,d)),i.add(t,e,W_(n,s,r,a,c,l,u,h,f))}function z(i,t,e,n,s,r,o,a,c={}){Gn(i,t,new bn(e,n,s),r,o,a,c)}function jt(i,t,e,n,s,r,o,a,c={}){const l=c.seg??10;Gn(i,t,new ke(e,n,s,l,1,!!c.open),r,o,a,c)}function Qe(i,t,e,n,s,r,o,a={}){const c=a.seg??10;Gn(i,t,new Zr(e,n,c,1,!!a.open),s,r,o,a)}function Rn(i,t,e,n,s,r,o={}){Gn(i,t,new ae(e,o.ws??10,o.hs??7),n,s,r,o)}function mn(i,t,e,n,s,r,o={}){Gn(i,t,new hr(e,o.detail??1),n,s,r,o)}function cf(i,t,e,n,s,r,o,a={}){const c=new Bn(e,n),l=new ps({map:t,roughness:.62,metalness:0,transparent:!!a.transparent,side:a.doubleSide?Oe:Di}),u=new St(c,l);return u.position.set(s,r,o),u.rotation.set(a.rx??0,a.ry??0,a.rz??0),u.receiveShadow=!0,i.add(u),u}function Zu(i,t,e,n,s,r,o={}){const{batch:a,mats:c}=i,{shutters:l=!0,flowerBox:u=!0}=o;if(z(a,c.woodCream,s+.34,.14,.18,t,e+r/2+.07,n,{uv:[1,.2]}),z(a,c.woodCream,s+.34,.14,.18,t,e-r/2-.07,n,{uv:[1,.2]}),z(a,c.woodCream,.14,r,.18,t-s/2-.07,e,n,{uv:[.2,1]}),z(a,c.woodCream,.14,r,.18,t+s/2+.07,e,n,{uv:[.2,1]}),z(a,c.glass,s,r,.06,t,e,n+.035),z(a,c.woodCream,.055,r,.08,t,e,n+.07),z(a,c.woodCream,s,.055,.08,t,e,n+.07),z(a,c.woodCream,s+.16,.07,.24,t,e-r/2-.15,n+.07),l)for(const h of[-1,1]){z(a,c.matShutter,.36,r+.14,.07,t+h*(s/2+.36),e,n+.05,{uv:[.5,1]});for(let f=-1;f<=1;f++)z(a,c.matShutterDark,.28,.045,.03,t+h*(s/2+.36),e+f*r*.28,n+.095)}if(u){z(a,c.woodDark,s+.2,.22,.28,t,e-r/2-.29,n+.2,{uv:[1,.3]}),z(a,c.soilBase,s+.12,.06,.2,t,e-r/2-.17,n+.2,{uv:[1,.25]});const h=xi(Math.floor(t*37+e*11)),f=[c.blossomPink,c.blossomYellow,c.blossomWhite,c.blossomLilac,c.blossomRed];for(let d=0;d<6;d++){const m=t-s/2+.1+d/5*(s-.2)+(h()-.5)*.06;mn(a,c.foliageC,.11,m,e-r/2-.1+h()*.04,n+.22+(h()-.5)*.08,{detail:0,sx:1.15,sy:.8,sz:1}),mn(a,f[Math.floor(h()*f.length)],.075,m+(h()-.5)*.1,e-r/2-0+h()*.08,n+.27+(h()-.5)*.07,{detail:0})}}}function Ju(i,t,e,n,s,r,o){const{batch:a,mats:c}=i,l=e+t*.05;z(a,c.woodCream,.18,.14,r+.34,l,n+o/2+.07,s,{uv:[.2,1]}),z(a,c.woodCream,.18,.14,r+.34,l,n-o/2-.07,s,{uv:[.2,1]}),z(a,c.woodCream,.18,o,.14,l,n,s-r/2-.07,{uv:[1,.2]}),z(a,c.woodCream,.18,o,.14,l,n,s+r/2+.07,{uv:[1,.2]}),z(a,c.glass,.06,o,r,e+t*.035,n,s),z(a,c.woodCream,.08,o,.055,e+t*.07,n,s),z(a,c.woodCream,.08,.055,r,e+t*.07,n,s);for(const u of[-1,1])z(a,c.matShutter,.07,o+.14,.36,e+t*.06,n,s+u*(r/2+.36),{uv:[.5,1]});z(a,c.woodCream,.26,.08,r+.16,e+t*.1,n-o/2-.15,s)}function X_(i){const{batch:t,mats:e,scene:n}=i,s=5.5,r=-7.2,o=-11.4,a=-9.3,c=6.4,l=3.45;z(t,e.stone,c+.34,.35,4.6,s,.175,a,{uv:[5,.8]}),z(t,e.plaster,c,3.1,4.2,s,.35+1.55,a,{uv:[3.2,1.6]});for(const _ of[-1,1]){for(const T of[-1,1])z(t,e.woodDark,.17,3.16,.17,s+_*(c/2-.02),1.9,a+T*2.08,{uv:[.25,2.6]});z(t,e.woodDark,.14,.18,4.28,s+_*(c/2+.03),l-.03,a,{uv:[.25,2.8]}),z(t,e.woodDark,.14,.16,4.28,s+_*(c/2+.03),.43,a,{uv:[.25,2.8]})}z(t,e.woodDark,c+.12,.17,.14,s,l-.03,r+.03,{uv:[3.6,.25]}),z(t,e.woodDark,c+.12,.15,.14,s,.43,r+.03,{uv:[3.6,.25]}),z(t,e.woodDark,c+.12,.17,.14,s,l-.03,o-.03,{uv:[3.6,.25]});const u=new bl;u.moveTo(-c/2,0),u.lineTo(c/2,0),u.lineTo(0,2.42),u.closePath();const h=new ca(u,{depth:.16,bevelEnabled:!1});Gn(t,e.plaster,h,s,l,r-.1,{uv:[.28,.28]}),z(t,e.woodDark,.13,2.45,.1,s,l+1.18,r+.08),z(t,e.woodDark,2.9,.13,.1,s,l+.95,r+.08);for(const _ of[-1,1])z(t,e.woodDark,2.25,.11,.09,s+_*1.45,l+.42,r+.07,{rz:_*-.56});z(t,e.woodCream,.86,.08,.14,s,l+1.26,r+.1),z(t,e.woodCream,.86,.08,.14,s,l+.6,r+.1),z(t,e.woodCream,.08,.74,.14,s-.39,l+.93,r+.1),z(t,e.woodCream,.08,.74,.14,s+.39,l+.93,r+.1),z(t,e.glass,.72,.6,.06,s,l+.93,r+.11),z(t,e.woodCream,.045,.62,.08,s,l+.93,r+.15),z(t,e.woodCream,.72,.045,.08,s,l+.93,r+.15);const f=Math.atan2(2.4,3.2),d=3.95,m=d/Math.cos(f);for(const _ of[-1,1]){const T=s+_*d*.5,R=l+(3.2-d*.5)*Math.tan(f)+.11;z(t,e.roof,m,.2,5.35,T,R,a-.12,{rz:-_*f,uv:[4.2,4.4]})}z(t,e.roofRidge,.34,.16,5.42,s,l+2.42,a-.12,{uv:[.4,4]});for(const _ of[-1,1])z(t,e.woodCream,.1,.2,5.4,s+_*3.92,l-.53,a-.12);z(t,e.brick,.74,3.3,.74,7.55,5.35,-9.95,{uv:[1.1,4.2]}),z(t,e.stone,.9,.16,.9,7.55,7.04,-9.95,{uv:[1.5,.3]}),z(t,e.stone,.54,.22,.54,7.55,7.2,-9.95,{uv:[.9,.4]}),Zu(i,3.65,2,r+.06,1.08,1.02),Zu(i,7.42,2,r+.06,1.02,1.02),Ju(i,-1,s-c/2,1.95,-9.15,.95,.95),Ju(i,1,s+c/2,1.95,-9.15,.95,.95),z(t,e.woodCream,.14,2.1,.16,s-.55,1.42,r+.06,{uv:[.2,1.8]}),z(t,e.woodCream,.14,2.1,.16,s+.55,1.42,r+.06,{uv:[.2,1.8]});const v=new vi(.5,.07,6,22,Math.PI);Gn(t,e.woodCream,v,s,2.33,r+.06,{uv:[2.4,.3]}),z(t,e.matDoor,.96,1.98,.09,s,1.34,r+.03,{uv:[.8,1.7]});const g=new lr(.48,22,0,Math.PI);Gn(t,e.matDoor,g,s,2.33,r+.08);for(const _ of[-.26,0,.26])z(t,e.matDoorDark,.035,1.95,.03,s+_,1.34,r+.085);const p=new vi(.155,.038,6,16);Gn(t,e.brass,p,s,2.03,r+.1),Gn(t,e.glass,new lr(.135,16),s,2.03,r+.095),Rn(t,e.brass,.06,s+.34,1.38,r+.12,{ws:8,hs:6}),z(t,e.stone,1.36,.09,.55,s,.4,r+.3,{uv:[1.6,.5]}),z(t,e.wood,3.62,.2,1.55,s,.31,-6.43,{uv:[3.2,1.4]}),z(t,e.woodDark,3.7,.16,.16,s,.22,-5.68,{uv:[3.2,.2]}),z(t,e.wood,2.3,.14,.5,s,.25,-5.5,{uv:[2.2,.5]}),z(t,e.stone,2.5,.12,.5,s,.1,-5.08,{uv:[2.2,.5]});for(const _ of[-1,1]){const T=s+_*1.64;z(t,e.woodCream,.15,2.46,.15,T,1.63,-5.86,{uv:[.25,2]}),z(t,e.woodCream,.2,.12,.2,T,2.86,-5.86),z(t,e.stone,.26,.22,.26,T,.31,-5.86,{uv:[.4,.4]}),z(t,e.woodCream,.07,.08,1.35,T,1.18,-6.5),z(t,e.woodCream,.06,.06,1.35,T,.66,-6.5);for(let C=0;C<4;C++)z(t,e.woodCream,.055,.5,.055,T,.92,-6-C*.34);const R=s+_*1.2;z(t,e.woodCream,.74,.08,.07,R,1.18,-5.86),z(t,e.woodCream,.74,.06,.06,R,.66,-5.86);for(let C=0;C<3;C++)z(t,e.woodCream,.055,.5,.055,s+_*(.86+C*.3),.92,-5.86)}z(t,e.woodCream,3.62,.16,.16,s,2.84,-5.86,{uv:[3.2,.25]});for(const _ of[-1,1])z(t,e.woodCream,.14,.14,1.4,s+_*1.64,2.86,-6.52);z(t,e.roof,3.9,.13,1.9,s,3.03,-6.52,{rx:.14,uv:[3.2,1.5]}),z(t,e.woodCream,3.9,.1,.1,s,2.915,-5.59),z(t,e.woodDark,1.64,.54,.08,s,2.2,-5.86,{uv:[1.5,.5]});for(const _ of[-1,1])jt(t,e.metalDark,.018,.018,.42,s+_*.62,2.7,-5.86,{seg:5});cf(n,H_(),1.56,.464,s,2.2,-5.81),z(t,e.metalDark,.06,.06,.3,6.86,2.9,r+.17),jt(t,e.metalDark,.018,.018,.28,6.86,2.75,r+.3,{seg:5}),z(t,e.lantern,.2,.28,.2,6.86,2.5,r+.3),z(t,e.metalDark,.27,.06,.27,6.86,2.67,r+.3),z(t,e.metalDark,.24,.05,.24,6.86,2.34,r+.3),jt(t,e.metalDark,.018,.018,.32,s-1.64,2.62,-5.62,{seg:5}),z(t,e.lantern,.2,.27,.2,s-1.64,2.36,-5.62),z(t,e.metalDark,.27,.06,.27,s-1.64,2.52,-5.62),z(t,e.metalDark,.23,.05,.23,s-1.64,2.2,-5.62);const w=xi(1414),S=[e.foliageA,e.foliageB,e.foliageC];for(const[_,T,R,C]of[[8.95,.48,-6.85,.55],[8.45,.36,-6.55,.4],[2.05,.42,-6.9,.45]]){for(let L=0;L<4;L++)mn(t,S[L%3],C*(.7+w()*.4),_+(w()-.5)*C*1.2,T+(w()-.5)*C*.5,R+(w()-.5)*C*.9,{detail:1,sy:.85});for(let L=0;L<7;L++)mn(t,[e.blossomPink,e.blossomWhite,e.blossomLilac][L%3],.075+w()*.035,_+(w()-.5)*C*1.6,T+.15+w()*C*.7,R+.2+w()*C*.7,{detail:0})}return{smokeOrigin:new U(7.55,7.36,-9.95),porchLight:new U(5.5-1.64,2.36,-5.42),catSpot:new U(4.38,.41,-6.4)}}function q_(i){const{batch:t,mats:e}=i,n=fe.BARN.x,s=fe.BARN.z,r=6.2;z(t,e.stone,r+.34,.34,5.3,n,.17,s,{uv:[5,.8]}),z(t,e.barnRed,r,3.65,5,n,.3+1.825,s,{uv:[5.2,3.2]});for(const f of[-1,1])for(const d of[-1,1])z(t,e.woodCream,.17,3.7,.17,n+f*(r/2-.01),2.12,s+d*2.5,{uv:[.25,3]});for(const f of[s-2.53,s+2.53])z(t,e.woodCream,r+.2,.18,.12,n,3.94,f,{uv:[5,.25]});const o=new bl;o.moveTo(-r/2,0),o.lineTo(r/2,0),o.lineTo(2.55,.95),o.lineTo(1.55,1.9),o.lineTo(0,2.45),o.lineTo(-1.55,1.9),o.lineTo(-2.55,.95),o.closePath();for(const f of[s+2.43,s-2.56])Gn(t,e.barnRed,new ca(o,{depth:.14,bevelEnabled:!1}),n,3.6,f,{uv:[.3,.3]});const a=[[0,2.52],[1.55,1.95],[2.8,1],[3.48,-.12]];for(const f of[-1,1])for(let d=0;d<a.length-1;d++){const[m,v]=a[d],[g,p]=a[d+1],w=(m+g)/2,S=(v+p)/2,_=g-m,T=p-v,R=Math.hypot(_,T)+(d===a.length-2?.18:.04),C=Math.atan2(T,_);z(t,e.barnRoof,R,.2,5.72,n+f*w,3.6+S+.07,s-.06,{rz:f*C,uv:[R/1.2,4.6]})}z(t,e.roofRidgeBarn,.34,.15,5.74,n,6.2,s-.06,{uv:[.4,4.6]});const c=s+2.53;z(t,e.barnDoor,1.22,2.8,.1,n-.64,1.52,c,{uv:[1.1,2.5]}),z(t,e.barnDoor,1.22,2.8,.1,n+.64,1.52,c,{uv:[1.1,2.5]});for(const f of[-1,1]){z(t,e.woodCream,.18,3.02,.16,n+f*1.36,1.62,c+.02,{uv:[.25,2.4]});const d=n+f*.64;z(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:.41}),z(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:-.41}),z(t,e.woodCream,1.22,.13,.09,d,1.52,c+.085),z(t,e.woodCream,1.22,.13,.09,d,.2,c+.085),z(t,e.woodCream,1.22,.13,.09,d,2.86,c+.085)}z(t,e.woodCream,3.02,.18,.16,n,3.12,c+.02,{uv:[3,.25]}),z(t,e.woodCream,1.12,.1,.14,n,5.75,s+2.63),z(t,e.woodCream,1.12,.1,.14,n,4.75,s+2.63),z(t,e.woodCream,.1,1,.14,n-.51,5.25,s+2.63),z(t,e.woodCream,.1,1,.14,n+.51,5.25,s+2.63),z(t,e.barnDoor,.92,.9,.08,n,5.25,s+2.64,{uv:[.8,.8]}),z(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:.79}),z(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:-.79}),z(t,e.woodDark,.16,.15,1.2,n,6.02,s+3.02),jt(t,e.woodDark,.07,.07,.12,n,5.9,s+3.52,{rx:Math.PI/2,seg:8}),jt(t,e.rope,.022,.022,.72,n,5.55,s+3.56,{seg:5});for(const f of[-1,1])z(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),2.26,s+.2),z(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),1.62,s+.2),z(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s-.14),z(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s+.54),z(t,e.glass,.06,.6,.62,n+f*(r/2+.04),1.94,s+.2),z(t,e.woodCream,.08,.62,.045,n+f*(r/2+.07),1.94,s+.2),z(t,e.woodCream,.08,.045,.62,n+f*(r/2+.07),1.94,s+.2);const l=n-4.15,u=s-1.1;jt(t,e.stone,1.35,1.42,1.3,l,.65,u,{seg:14,uv:[4,1]}),jt(t,e.silo,1.22,1.34,4.6,l,3.6,u,{seg:14,uv:[4,2]});for(let f=0;f<4;f++){const d=.95+f*1.15,m=1.34-f*.03,v=new vi(m,.055,5,18);Gn(t,e.metalDark,v,l,d,u,{rx:Math.PI/2})}Rn(t,e.silo,1.3,l,5.9,u,{ws:14,hs:8,sy:.72}),jt(t,e.metalDark,.08,.08,.4,l,6.85,u,{seg:6});const h=[[-6.15,.3,-8.05,.15],[-5.35,.3,-8.25,-.1],[-5.8,.84,-8.15,.05]];for(const[f,d,m,v]of h){z(t,e.straw,.95,.52,.6,f,d,m,{ry:v,uv:[.9,.5]});for(const g of[-.25,.25])z(t,e.rope,.045,.54,.62,f+g,d,m,{ry:v})}}function Y_(i){const{batch:t,mats:e}=i,{x:n,z:s}=fe.WINDMILL;jt(t,e.stone,1.55,1.75,2,n,1,s,{seg:12,uv:[5,.9]}),jt(t,e.plaster,.86,1.44,4.35,n,4.15,s,{seg:12,uv:[5,2.4]}),jt(t,e.woodDark,.94,.94,.2,n,6.38,s,{seg:12,uv:[3,.2]}),Qe(t,e.roof,1.18,1.3,n,7.1,s,{seg:12,uv:[3,1.3]}),Rn(t,e.brass,.12,n,7.82,s,{ws:8,hs:6}),z(t,e.matDoor,.72,1.55,.12,n,1.1,s+1.52,{uv:[.6,1.4]}),z(t,e.woodCream,.9,.12,.16,n,1.95,s+1.47),z(t,e.woodCream,.62,.7,.1,n,4.4,s+1.13,{rx:-.14}),z(t,e.glass,.5,.58,.08,n,4.4,s+1.16,{rx:-.14}),z(t,e.woodCream,.05,.6,.1,n,4.4,s+1.2,{rx:-.14}),z(t,e.woodCream,.52,.05,.1,n,4.4,s+1.2,{rx:-.14})}function $_(i){const{batch:t,mats:e,scene:n}=i,s=fe.STAND.x,r=1.68,o=2.48;z(t,e.wood,3.1,.16,.55,s,.42,r-.45,{uv:[3,.5]}),z(t,e.wood,3.1,2.1,.12,s,1.35,r-.72,{uv:[3,2]});for(const l of[s-1.5,s+1.5])z(t,e.woodDark,.12,2.1,1.05,l,1.35,r-.25,{uv:[.2,2]});for(const l of[1.22,1.85])z(t,e.woodCream,2.86,.09,.5,s,l,r-.4,{uv:[3,.5]});z(t,e.woodCream,3.32,.9,.16,s,.55,o-.12,{uv:[3.2,.9]}),z(t,e.woodDark,3.46,.11,.68,s,1.04,o-.2,{uv:[3.2,.6]});for(const l of[-1,1])z(t,e.woodCream,.16,.9,.75,s+l*1.58,.55,o-.55,{uv:[.9,.8]});for(let l=0;l<5;l++)z(t,e.wood,.05,.78,.05,s-1.3+l*.65,.55,o-.03,{uv:[.1,.8]});for(const l of[-1,1])z(t,e.woodDark,.14,2.72,.14,s+l*1.64,1.36,o-.02,{uv:[.2,2.4]}),z(t,e.woodDark,.14,3.05,.14,s+l*1.64,1.52,r-.72,{uv:[.2,2.6]});z(t,e.woodDark,3.48,.13,.13,s,2.63,o-.02),z(t,e.woodDark,3.48,.13,.13,s,3.02,r-.72),z(t,e.awning,3.88,.075,2.12,s,2.86,r+.22,{rx:.13,uv:[3.4,1.7]}),z(t,e.woodDark,3.92,.07,.08,s,2.7,o+.34);for(let l=0;l<10;l++){const u=s-1.78+l*.395;z(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.38,.26,.045,u,2.58,o+.265),jt(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.19,.19,.045,u,2.45,o+.265,{rx:Math.PI/2,seg:10,open:!1})}z(t,e.woodDark,1.86,.48,.07,s,2.16,o+.19,{uv:[1.8,.4]});for(const l of[-1,1])jt(t,e.metalDark,.018,.018,.25,s+l*.68,2.5,o+.19,{seg:5});cf(n,G_(["FARM STAND","fresh from the field"],{width:560,height:150,bg:"#2f5135",fg:"#f8efdc",accent:"#e9b554",border:"#e9b554"}),1.78,.477,s,2.16,o+.23);const a=1.16,c=o-.2;for(const[l,u]of[[s-1.08,"pumpkin"],[s-.32,"carrot"],[s+.46,"greens"],[s+1.16,"pumpkin"]]){z(t,e.wood,.62,.16,.48,l,a,c,{uv:[.6,.4]}),z(t,e.woodDark,.62,.1,.045,l,a+.04,c+.225),z(t,e.woodDark,.62,.1,.045,l,a+.04,c-.225);const h=xi(Math.floor(l*100)+7);if(u==="pumpkin")for(const f of[-.14,.15])Rn(t,e.producePumpkin,.14,l+f,a+.2,c+(h()-.5)*.1,{ws:8,hs:6,sy:.82}),jt(t,e.stemGreen,.02,.028,.08,l+f+.01,a+.32,c,{seg:5,rz:.2});else if(u==="carrot")for(let f=0;f<6;f++)Qe(t,e.produceCarrot,.055,.34,l-.2+f*.08,a+.24,c+(f%2?.07:-.05),{rx:.25+(h()-.5)*.2,rz:.2+(h()-.5)*.3,seg:6}),Qe(t,e.stemGreen,.05,.16,l-.2+f*.08,a+.44,c+(f%2?.04:-.08),{rx:.25,rz:.2,seg:5});else for(let f=0;f<6;f++)mn(t,f%2?e.produceApple:e.produceGreen,.105,l-.18+f%3*.18,a+.19+Math.floor(f/3)*.11,c+(h()-.5)*.14,{detail:1})}for(let l=0;l<4;l++){const u=s-1.05+l*.7;jt(t,e.jarGlass,.1,.11,.22,u,1.36,r-.38,{seg:9}),jt(t,e.woodDark,.11,.11,.04,u,1.49,r-.38,{seg:9}),jt(t,e.producePumpkin,.085,.085,.12,u,1.33,r-.38,{seg:8})}z(t,e.wood,.8,.55,.7,7.55,.3,1.85,{ry:.2,uv:[.8,.5]}),z(t,e.wood,.7,.5,.62,7.52,.84,1.83,{ry:-.1,uv:[.7,.5]}),Rn(t,e.producePumpkin,.27,7.5,1.28,1.83,{ws:9,hs:7,sy:.8}),jt(t,e.stemGreen,.035,.045,.14,7.52,1.52,1.83,{rz:.2,seg:5});for(const l of[-1,1])z(t,e.lantern,.17,.23,.17,s+l*1.64,2.3,o+.12),z(t,e.metalDark,.23,.05,.23,s+l*1.64,2.44,o+.12),z(t,e.metalDark,.2,.05,.2,s+l*1.64,2.17,o+.12);return{lightPos:new U(s,2.28,o+.35)}}function Z_(i){const{batch:t,mats:e}=i,{x:n,z:s}=fe.WELL;jt(t,e.stone,1,1.08,.9,n,.45,s,{seg:12,uv:[4,.8]}),jt(t,e.woodDark,1.08,1.12,.12,n,.92,s,{seg:12,uv:[4,.2]}),jt(t,e.wellWater,.76,.76,.05,n,.94,s,{seg:14});for(let a=0;a<8;a++){const c=a/8*Ln+.2;z(t,e.stone,.34,.16,.3,n+Math.cos(c)*.87,1.03,s+Math.sin(c)*.87,{ry:-c+Math.PI/4,uv:[.5,.25]})}for(const a of[-1,1])z(t,e.woodDark,.14,2.15,.14,n+a*.98,1.08,s,{uv:[.2,2]});z(t,e.wood,2.1,.13,.13,n,2.14,s,{uv:[2,.2]}),jt(t,e.woodDark,.09,.09,1.72,n,1.62,s,{rz:Math.PI/2,seg:8}),jt(t,e.rope,.48,.48,.1,n,1.62,s,{rz:Math.PI/2,seg:10,open:!1}),jt(t,e.rope,.02,.02,.62,n+.14,1.28,s,{seg:5}),jt(t,e.wood,.19,.15,.29,n+.14,.83,s,{seg:9}),jt(t,e.metalDark,.2,.2,.045,n+.14,.93,s,{seg:9});for(const a of[-1,1])z(t,e.roof,1.26,.12,1.72,n+a*.43,2.46,s,{rz:-a*.72,uv:[1.3,1.5]});z(t,e.roofRidge,.16,.13,1.75,n,2.87,s,{uv:[.2,1.5]});const r=new vi(.19,.022,5,12,Math.PI);Gn(t,e.metalDark,r,n+.14,.98,s,{uv:[1,.2]});const o=xi(8282);for(let a=0;a<8;a++){const c=o()*Ln,l=1.2+o()*.28;jt(t,e.stemGreen,.016,.02,.22,n+Math.cos(c)*l,.11,s+Math.sin(c)*l,{seg:4}),mn(t,a%2?e.blossomWhite:e.blossomYellow,.065,n+Math.cos(c)*l,.25,s+Math.sin(c)*l,{detail:0})}}function J_(i){const{batch:t,mats:e}=i,{minX:n,maxX:s,minZ:r,maxZ:o}=fe.GARDEN,a=xi(2626);z(t,e.gardenSoil,2.26,.14,1.95,(n+s)/2,.09,(r+o)/2,{uv:[1,1]}),z(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,r+.24,{uv:[2.2,.15]}),z(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,o-.24,{uv:[2.2,.15]}),z(t,e.woodDark,.09,.13,1.85,n+.25,.1,(r+o)/2,{uv:[.15,1.8]}),z(t,e.woodDark,.09,.13,1.85,s-.25,.1,(r+o)/2,{uv:[.15,1.8]});const c=(d,m,v)=>{z(t,e.fence,v?.065:.04,.62,v?.04:.065,d,.42,m,{uv:[.08,.6]}),z(t,e.fence,v?.075:.04,.075,v?.04:.075,d,.76,m,{rz:Math.PI/4})},l=d=>{for(let m=n+.16;m<=s-.14;m+=.235)c(m,d,!0);z(t,e.fence,s-n,.065,.045,(n+s)/2,.26,d),z(t,e.fence,s-n,.065,.045,(n+s)/2,.58,d)},u=d=>{for(let m=r+.16;m<=o-.14;m+=.235)c(d,m,!1);z(t,e.fence,.045,.065,o-r,d,.26,(r+o)/2),z(t,e.fence,.045,.065,o-r,d,.58,(r+o)/2)};l(r),l(o),u(n),u(s);for(const d of[n,s])for(const m of[r,o])z(t,e.fence,.12,.88,.12,d,.44,m,{uv:[.15,.9]}),Rn(t,e.fence,.09,d,.92,m,{ws:8,hs:6});z(t,e.stone,.55,.06,.42,3.62,.06,o+.35,{uv:[.8,.6]});const h=(d,m,v,g,p)=>{jt(t,e.stemGreen,.038,.055,v,d,v/2+.1,m,{rz:g,seg:6});const w=d+Math.sin(g)*v*-.96,S=.1+v*.97;for(const[C,L,M]of[[-1,.42,1],[1,.62,-1],[-1,.78,1]])Rn(t,e.foliageC,.2*M,w+C*.28,.1+v*L-.1,m+.06,{ws:8,hs:5,rz:C*.45,sy:.22,sz:.8});const _=w,T=S,R=m+.03;Rn(t,e.sunflowerCenter,.23,_,T,R,{ws:12,hs:8,sz:.28});for(let C=0;C<14;C++){const L=C/14*Ln,M=_+Math.cos(L)*.38,y=T+Math.sin(L)*.38;Rn(t,e.sunflowerPetal,.16,M,y,R-.02,{ws:8,hs:5,rz:L,sx:.52,sy:1,sz:.16})}for(let C=0;C<9;C++){const L=C/9*Ln+.2;Rn(t,e.sunflowerPetalDark,.13,_+Math.cos(L)*.27,T+Math.sin(L)*.27,R+.03,{ws:7,hs:4,rz:L,sx:.5,sy:.86,sz:.14})}};h(3.35,-6.12,1.72,-.07),h(3.56,-5.62,1.4,.08),h(1.72,-6.02,1.32,-.06);const f=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac,e.blossomRed];for(let d=0;d<34;d++){const m=n+.55+a()*(s-n-1.1),v=r+.5+a()*(o-r-1);if(Math.hypot(m-3.4,v+5.9)<.35)continue;const g=.24+a()*.3;jt(t,e.stemGreen,.018,.024,g,m,.14+g/2,v,{seg:4,rz:(a()-.5)*.25}),mn(t,e.foliageB,.13+a()*.07,m+(a()-.5)*.1,.22,v,{detail:1,sy:.75}),mn(t,f[Math.floor(a()*f.length)],.075+a()*.045,m+(a()-.5)*.08,.14+g,v+(a()-.5)*.08,{detail:0})}}function K_(i){const{batch:t,mats:e}=i,n=xi(3131);for(let o=0;o<6;o++){const a=-11.85+o*2.02;z(t,e.fenceRustic,.16,1.08,.16,a,.52,-.64,{rz:(o%2?1:-1)*.025,uv:[.2,1]}),Qe(t,e.fenceRustic,.11,.16,a,1.12,-.64,{rz:(o%2?-1:1)*.04,seg:4})}z(t,e.fenceRustic,10.25,.11,.09,-6.85,.44,-.59,{rz:.012,uv:[6,.12]}),z(t,e.fenceRustic,10.25,.11,.09,-6.85,.86,-.6,{rz:-.014,uv:[6,.12]});for(let o=0;o<6;o++){const a=-.64+o*1.92;z(t,e.fenceRustic,.16,1.1,.16,-11.86,.53,a,{rz:(o%2?-1:1)*.028,uv:[.2,1]}),Qe(t,e.fenceRustic,.11,.16,-11.86,1.14,a,{seg:4})}for(const[o,a]of[[.44,.01],[.88,-.012]])z(t,e.fenceRustic,10.2,.11,.09,-11.8,o,4.25,{ry:Math.PI/2,rz:a,uv:[6,.12]});const s=-11.65,r=.35;z(t,e.woodDark,.12,2.55,.12,s,1.27,r,{uv:[.2,2.4]}),z(t,e.woodDark,1.95,.1,.09,s,1.84,r+.08,{rz:.04}),z(t,e.scarecrowShirt,.72,.74,.34,s,1.62,r+.04,{rz:.02,uv:[.7,.7]});for(const o of[-1,1])z(t,e.scarecrowShirt,.56,.24,.24,s+o*.56,1.8,r+.08,{rz:o*.08,uv:[.5,.25]}),Qe(t,e.straw,.11,.34,s+o*.98,1.82,r+.08,{rz:-o*Math.PI/2,seg:6});z(t,e.scarecrowDenim,.44,.36,.36,s,1.36,r+.04,{uv:[.5,.4]}),z(t,e.straw,.2,.2,.03,s+.16,1.66,r+.22,{rz:.2}),z(t,e.straw,.16,.16,.03,s-.18,1.52,r+.22,{rz:-.2}),Rn(t,e.burlap,.32,s,2.25,r+.08,{ws:12,hs:9,sy:1.05}),Rn(t,e.ink,.045,s-.11,2.31,r+.36,{ws:6,hs:5}),Rn(t,e.ink,.045,s+.11,2.31,r+.36,{ws:6,hs:5}),z(t,e.strawDark,.22,.045,.04,s,2.13,r+.37,{rz:.08}),z(t,e.ink,.06,.03,.03,s-.07,2.15,r+.38,{rz:.5}),z(t,e.ink,.06,.03,.03,s+.07,2.15,r+.38,{rz:-.5}),jt(t,e.straw,.52,.56,.055,s,2.5,r+.08,{seg:14,rx:.06,rz:-.05}),Qe(t,e.straw,.3,.42,s,2.73,r+.08,{seg:12,rx:.06,rz:-.06}),jt(t,e.scarecrowDenim,.31,.31,.07,s,2.58,r+.08,{seg:12,rx:.06,rz:-.05});for(let o=0;o<5;o++)Qe(t,e.straw,.06,.26,s-.24+o*.12,1.25,r+.1,{rx:Math.PI+(n()-.5)*.5,seg:5})}function Qa(i,t,e,n,s,r,o={}){const{batch:a,mats:c,heightAt:l}=i,u=(l?l(t,e):0)+(o.yOffset??0),h=xi(r*131+7),f=s==="pine"?2.5:s==="birch"?3.1:2.9;if(s==="pine"){jt(a,c.bark,.17*n,.32*n,f*n,t,u+f*n*.5,e,{seg:7,uv:[1,2]});const d=4;for(let m=0;m<d;m++){const v=(1.75-m*.34)*n,g=(2.3-m*.18)*n,p=u+(2.25+m*1.02)*n;Qe(a,m%2?c.foliagePine:c.foliagePine2,v,g,t,p,e,{seg:8,ry:h()*Ln})}}else{const d=s==="birch"?c.barkBirch:c.bark;jt(a,d,.2*n,.42*n,f*n,t,u+f*n*.5,e,{seg:8,uv:s==="birch"?[1,2.2]:[1.5,2]}),Qe(a,d,.55*n,.5*n,t,u+.2*n,e,{seg:8,ry:h()*3}),s==="oak"&&(jt(a,c.bark,.1*n,.2*n,1.7*n,t+.52*n,u+3.2*n,e+.1*n,{rz:-.8,seg:6}),jt(a,c.bark,.08*n,.17*n,1.5*n,t-.45*n,u+3.5*n,e-.18*n,{rz:.72,seg:6}));const m=s==="birch"?[c.foliageLight,c.foliageWarm,c.foliageC]:[c.foliageA,c.foliageB,c.foliageC,c.foliageB,c.foliageWarm],v=s==="birch"?6:8,g=s==="birch"?3.5:3.7,p=s==="birch"?.95:1.45;for(let w=0;w<v;w++){const S=w/v*Ln+h()*.9,_=(w===0?0:(.45+h()*.65)*p)*n,T=(w===0?1.9:1.1+h()*.62)*n*(s==="birch"?.88:1),R=u+(w===0?g+1.75:g+h()*1.85)*n;mn(a,m[Math.floor(h()*m.length)],T,t+Math.cos(S)*_,R,e+Math.sin(S)*_,{detail:1,ry:h()*Ln,sx:1.06+h()*.14,sy:.8+h()*.2,sz:1+h()*.14})}}}function j_(i){const t=[[-15.9,3.4,1.28,"oak",11],[-14.7,-4.6,1.08,"birch",17],[-2.6,-15.6,1.32,"oak",23],[11.3,8.6,1.16,"oak",31],[18.4,6.6,1.24,"birch",37],[.7,-18.2,1.1,"oak",41],[-18.2,11.4,1.24,"oak",53],[9.9,13.8,1.05,"oak",59],[-13.2,14.5,1.12,"birch",61],[17,14.6,1.18,"oak",67],[22.4,-9.6,1.3,"oak",71],[-6,17.8,1.2,"oak",73],[-4.8,-21.5,1.38,"pine",79],[7.6,-22.8,1.4,"pine",83],[22,-18.3,1.25,"pine",89],[-21.5,-12.5,1.42,"oak",97]];for(const[n,s,r,o,a]of t)Qa(i,n,s,r,o,a);i.heroTrees=t;const e=xi(424242);for(let n=0;n<54;n++){const s=n/54*Ln+e()*.08,r=35.5+e()*12,o=Math.cos(s)*r,a=Math.sin(s)*r,c=e()<.42?"pine":e()<.85?"oak":"birch";Qa(i,o,a,(c==="pine"?1.35:1.25)+e()*.55,c,500+n)}for(let n=0;n<36;n++){const s=n/36*Ln+e()*.15+.05,r=52+e()*14;Qa(i,Math.cos(s)*r,Math.sin(s)*r,1.5+e()*.6,e()<.55?"pine":"oak",900+n)}}function Q_(i){const{batch:t,mats:e}=i,n=xi(717171),s=[e.foliageA,e.foliageB,e.foliageC,e.foliageDark],r=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac],o=[[-13,.7,.8],[-13.2,8.6,.75],[-7.6,-7.5,.8],[-14.9,-8.2,1],[10.6,-7.2,.8],[9.9,3.9,.6],[3.3,-4,.55],[-1.5,-.8,.55],[17.8,2,.85],[9.5,-4.9,.6],[-12.7,12.3,.8],[5,13,.7],[-1.9,12.4,.65],[14.4,11.5,.85],[-18.6,-1.2,.9],[20.8,2.8,.9],[1.4,-13.6,.7],[-7,-16.2,.9],[9.8,-13.2,.7],[-2.9,-8.4,.6]];for(const[c,l,u]of o){const h=i.heightAt(c,l),f=3+Math.floor(n()*3);for(let d=0;d<f;d++){const m=(.42+n()*.32)*u*1.25;mn(t,s[Math.floor(n()*s.length)],m,c+(n()-.5)*u*1.3,h+m*.6,l+(n()-.5)*u*1.1,{detail:1,sy:.85+n()*.15,ry:n()*3})}if(n()<.65)for(let d=0;d<5;d++)mn(t,r[Math.floor(n()*r.length)],.075+n()*.03,c+(n()-.5)*u*1.5,h+.45*u+n()*.35,l+u*.35+n()*.3*u,{detail:0})}const a=[e.rock,e.rockLight,e.rockDark];for(let c=0;c<46;c++){let l=0,u=0,h=!1;for(let m=0;m<20&&!h;m++){const v=n()*Ln,g=6+Math.sqrt(n())*32;l=Math.cos(v)*g,u=Math.sin(v)*g,h=i.isFreeGround(l,u,1)}if(!h)continue;const f=i.heightAt(l,u),d=.22+n()*.5;mn(t,a[Math.floor(n()*a.length)],d,l,f+d*.42,u,{detail:0,sy:.6+n()*.3,sx:.85+n()*.5,ry:n()*Ln,rz:(n()-.5)*.4})}}function tx(i){const{batch:t,mats:e,heightAt:n}=i,s=xi(999111);[[-115,-110,34,38,30],[-62,-150,42,48,36],[-12,-128,26,30,26],[48,-155,48,54,40],[96,-118,36,42,32],[135,-50,32,36,30],[-150,-40,30,34,28],[-88,-190,50,62,42],[12,-200,44,50,38],[112,-190,52,58,44],[160,20,34,38,32],[-170,40,38,40,34],[-90,140,34,38,32],[135,100,30,34,30]].forEach(([o,a,c,l,u],h)=>{const f=n(o,a)-4;Qe(t,h%2?e.mountainFar:e.mountain,c,l,o,f+l/2,a,{seg:6+h%3,ry:s()*Ln,sz:u/c}),(h===1||h===3||h===7)&&Qe(t,e.snow,c*.3,l*.26,o,f+l*.9,a,{seg:6,ry:s()*Ln,sz:u/c})})}function ex(i){const{batch:t,mats:e}=i;z(t,e.woodDark,.12,1.15,.12,2.08,.57,5.62,{rz:-.04}),z(t,e.mailbox,.34,.28,.58,2.08,1.22,5.62,{uv:[.4,.3]}),jt(t,e.mailbox,.17,.17,.58,2.08,1.36,5.62,{rx:Math.PI/2,seg:10,open:!1}),z(t,e.terracotta,.06,.25,.06,2.28,1.46,5.5),z(t,e.terracotta,.16,.1,.05,2.36,1.55,5.5);for(const[r,o,a]of[[4.18,-5.15,1],[6.95,-5.2,.85]]){Qe(t,e.terracotta,.28*a,.46*a,r,.23*a+.06,o,{seg:9}),jt(t,e.terracotta,.31*a,.31*a,.08,r,.46*a+.06,o,{seg:9});for(let c=0;c<4;c++){const l=c/4*Ln+.4;mn(t,c%2?e.foliageB:e.foliageC,.17*a,r+Math.cos(l)*.14*a,.66*a+.06,o+Math.sin(l)*.14*a,{detail:1,sy:.9}),mn(t,c%2?e.blossomPink:e.blossomYellow,.08*a,r+Math.cos(l)*.2*a,.82*a+.06,o+Math.sin(l)*.2*a,{detail:0})}}const n=-1.25,s=9.15;z(t,e.wood,.85,.3,.56,n,.55,s,{rx:.16,uv:[.8,.5]}),z(t,e.metalDark,.95,.07,.66,n,.42,s,{rx:.14}),jt(t,e.metalDark,.27,.27,.1,n+.15,.27,s+.5,{rz:Math.PI/2,seg:12}),z(t,e.woodDark,.08,.08,1.15,n-.55,.66,s-.42,{rx:-.42}),z(t,e.woodDark,.08,.08,.05,n-.55,.88,s-.95,{rx:0});for(let r=0;r<4;r++)Qe(t,e.produceCarrot,.075,.34,n-.22+r*.15,.72,s+(r%2?.08:-.07),{rx:.5,rz:1.1+r*.15,seg:6});z(t,e.wood,1.6,.1,.45,9.8,.48,-1.35,{ry:.35,uv:[1.5,.4]}),z(t,e.wood,1.6,.42,.09,10.05,.8,-1.62,{ry:.35,rx:-.16,uv:[1.5,.4]});for(const r of[-1,1])z(t,e.woodDark,.11,.46,.42,9.8+r*.62,.25,-1.35-r*.22,{ry:.35,uv:[.2,.5]}),z(t,e.woodDark,.1,1,.1,10.05+r*.62,.5,-1.62-r*.22,{ry:.35,rx:-.16,uv:[.2,.9]});jt(t,e.woodDark,.075,.1,2.65,2.82,1.32,4.15,{seg:8,uv:[.2,2.4]}),z(t,e.woodDark,.62,.08,.08,2.56,2.56,4.15),jt(t,e.metalDark,.014,.014,.22,2.32,2.42,4.15,{seg:5}),z(t,e.lantern,.19,.26,.19,2.32,2.22,4.15),z(t,e.metalDark,.27,.055,.27,2.32,2.38,4.15),z(t,e.metalDark,.23,.05,.23,2.32,2.06,4.15),z(t,e.wood,.9,.16,.5,-1.38,.08,4.35,{uv:[.9,.5]}),z(t,e.woodCream,.7,.2,.7,.75,.68,-5.55,{uv:[.8,.25]}),z(t,e.wood,.58,.42,.58,.75,.95,-5.55,{uv:[.7,.5]}),z(t,e.woodCream,.66,.14,.66,.75,1.21,-5.55,{uv:[.8,.2]}),Qe(t,e.beehiveRoof,.52,.32,.75,1.43,-5.55,{seg:4,ry:Math.PI/4});for(const r of[-1,1])z(t,e.woodDark,.08,.55,.08,.75+r*.28,.3,-5.55);z(t,e.ink,.16,.05,.03,.75,.86,-5.25)}const tc={wheat:1.5,carrot:1.12,pumpkin:1.08};function fi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Ku=new U,ju=new Ni,Qu=new Xn,th=new U;function Mn(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,c=1,l=1){return Qu.set(s,r,o,"YXZ"),ju.setFromEuler(Qu),Ku.set(t,e,n),th.set(a,c,l),i.applyMatrix4(new ve().compose(Ku,ju,th)),i}function Sn(i,t){const e=i.index?i.toNonIndexed():i,n=new Lt(t),s=e.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=n.r,r[o*3+1]=n.g,r[o*3+2]=n.b;return e.setAttribute("color",new ze(r,3)),e}function di(i){const t=i.filter(Boolean),e=qr(t,!1);return e?(t.forEach(n=>n.dispose()),e):(console.warn("ReFarm: crop geometry merge failed"),t[0])}function Ke(i,t,e,n,s,r,o=0,a=0,c=.06,l=0){const u=new Bn(t,i,1,3),h=u.attributes.position;for(let f=0;f<h.count;f++){const m=(h.getY(f)+i/2)/i;h.setX(f,h.getX(f)*(1-.86*m)+c*m*m)}return u.translate(0,i/2,0),Mn(u,n,s,r,l,o,a),Sn(u,e)}function nx(){const i=[];{const t=fi(101),e=[],n=["#7ba94c","#90bd5b","#6d9d44","#a2c96b"];for(let s=0;s<4;s++)for(let r=0;r<4;r++){const o=-.82+r*.55+(t()-.5)*.18,a=-.78+s*.52+(t()-.5)*.18,c=.15+t()*.11,l=n[Math.floor(t()*n.length)];e.push(Ke(c,.07,l,o,0,a,t()*6.28,.45+t()*.35,.03+t()*.04)),e.push(Ke(c*.85,.06,l,o,0,a,t()*6.28,-(.4+t()*.4),-(.02+t()*.04))),t()<.55&&e.push(Ke(c*.65,.055,"#a8cd70",o+.05,0,a-.03,t()*6.28,.15,.03))}i.push(di(e))}{const t=fi(202),e=[],n=["#7fa54a","#8fb658","#6f9942","#9bc15f"],s=["#8ab556","#77a449","#9dc565"];for(let r=0;r<4;r++)for(let o=0;o<5;o++){const a=-.84+o*.42+(t()-.5)*.14,c=-.78+r*.52+(t()-.5)*.14,l=.52+t()*.2,u=(t()-.5)*.22;e.push(Ke(l,.06,n[Math.floor(t()*n.length)],a,0,c,t()*6.28,u,(t()-.5)*.08)),e.push(Ke(.34+t()*.1,.07,s[Math.floor(t()*s.length)],a,l*.18,c,t()*6.28,.55+t()*.35,.08)),e.push(Ke(.3+t()*.1,.065,s[Math.floor(t()*s.length)],a,l*.34,c,t()*6.28,-(.55+t()*.35),-.08))}i.push(di(e))}{const t=fi(303),e=[],n=["#c9a04b","#d4b05a","#bd9442"],s=["#edbf58","#f4cd6d","#e7b34b","#f0c45f"],r=["#d8b762","#c9a34e","#e3c06b"];for(let o=0;o<4;o++)for(let a=0;a<5;a++){const c=-.85+a*.425+(t()-.5)*.15,l=-.8+o*.53+(t()-.5)*.15,u=.74+t()*.16,h=(t()-.5)*.28,f=t()*6.28;e.push(Ke(u,.06,n[Math.floor(t()*n.length)],c,0,l,f,h,(t()-.5)*.08)),e.push(Ke(.32+t()*.1,.07,r[Math.floor(t()*r.length)],c,u*.26,l,t()*6.28,.5+t()*.4,.09)),e.push(Ke(.28+t()*.08,.065,r[Math.floor(t()*r.length)],c,u*.46,l,t()*6.28,-(.5+t()*.4),-.08));const d=c+Math.sin(h)*u*.86,m=u*.97,v=new ae(1,6,5);v.scale(.082,.215,.082),Mn(v,d,m,l,0,f,h*1.35),e.push(Sn(v,s[Math.floor(t()*s.length)]));for(let g=0;g<2;g++){const p=new ae(1,5,4);p.scale(.055,.11,.055),Mn(p,d+Math.cos(f+g*1.5)*.055,m-.11-g*.08,l+Math.sin(f+g*1.5)*.055,0,f,h*1.35+(g?.25:-.25)),e.push(Sn(p,s[Math.floor(t()*s.length)]))}}i.push(di(e))}return i}function ix(){const i=[],n=(s,r,o)=>[-.68+o*.68+(s()-.5)*.2,-.68+r*.46+(s()-.5)*.16];{const s=fi(404),r=[],o=["#73a047","#88b558","#63903e","#9bc466"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=3;for(let f=0;f<h;f++){const d=.16+s()*.12;r.push(Ke(d,.06,o[Math.floor(s()*o.length)],l+(s()-.5)*.08,0,u+(s()-.5)*.08,f/h*6.28+s(),.35+s()*.4,.04+s()*.03))}}i.push(di(r))}{const s=fi(505),r=[],o=["#5f9845","#75aa52","#8dbb61","#538a3b"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new ae(1,7,5);h.scale(.115,.085,.115),Mn(h,l,.09,u,0,s()*6.28,0),r.push(Sn(h,s()<.5?"#eb8a3b":"#f09440"));for(let f=0;f<4;f++){const d=.28+s()*.14;r.push(Ke(d,.095,o[Math.floor(s()*o.length)],l,.04,u,f/4*6.28+s()*.5,.4+s()*.4,.07))}}i.push(di(r))}{const s=fi(606),r=[],o=["#4f8a3c","#639c47","#79ae54","#8bc063","#477e36"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new ae(1,8,6);h.scale(.155,.12,.155),Mn(h,l,.12,u,(s()-.5)*.25,s()*6.28,(s()-.5)*.25),r.push(Sn(h,s()<.45?"#ee8a38":s()<.8?"#f39845":"#e67e31"));const f=new ke(.17,.2,.035,8);Mn(f,l,.04,u),r.push(Sn(f,"#5a3f2b"));for(let d=0;d<6;d++){const m=.38+s()*.2;r.push(Ke(m,.105,o[Math.floor(s()*o.length)],l+(s()-.5)*.06,.07,u+(s()-.5)*.06,d/6*6.28+s()*.5,.38+s()*.42,.07+s()*.04))}}i.push(di(r))}return i}function sx(){const i=[],t=[[-.55,.45],[.5,.38],[.05,-.5],[-.58,-.45],[.62,-.35]],e=(n,s,r,o,a,c=.07)=>{const l=new ae(1,7,4);l.scale(o,.032,o*.82),Mn(l,s,c,r,0,0,0),n.push(Sn(l,a))};{const n=fi(707),s=[],r=["#5b8d45","#6b9b4f","#7eaa5c"];for(const[o,a]of t){e(s,o+.1,a,.25+n()*.08,r[Math.floor(n()*r.length)]),e(s,o-.16,a+.08,.2+n()*.06,r[Math.floor(n()*r.length)],.085);for(let c=0;c<2;c++)s.push(Ke(.12+n()*.08,.075,"#96bf63",o+(n()-.5)*.2,.05,a+(n()-.5)*.2,n()*6.28,(n()-.5)*.7,.04))}i.push(di(s))}{const n=fi(808),s=[],r=["#568942","#67984d","#7aa75a","#4d7e3b"];for(let o=0;o<4;o++){const a=new vi(.42+n()*.28,.028,5,10,Math.PI*(.65+n()*.35));Mn(a,-.55+o*.38,.085,o%2?.2:-.18,Math.PI/2,n()*3+o,0),s.push(Sn(a,"#5d8f45"))}for(const[o,a]of t)if(e(s,o,a,.34+n()*.08,r[Math.floor(n()*r.length)],.09),e(s,o+.25*(n()-.3),a-.22,.27+n()*.07,r[Math.floor(n()*r.length)],.11),n()<.72){const c=new ae(1,6,4);c.scale(.095,.07,.095),Mn(c,o-.15+n()*.3,.2,a+(n()-.5)*.25),s.push(Sn(c,n()<.5?"#f4cc4f":"#f7d66d")),s.push(Ke(.16,.05,"#7ba257",o-.15,.04,a+.1,n()*3,.1,.02))}i.push(di(s))}{const n=fi(909),s=[],r=["#4f833d","#629349","#76a356","#467638"],o=[[-.72,.05],[.72,.02],[0,.78],[-.38,-.7],[.42,-.72],[-.68,.72],[.7,.68]];for(const[l,u]of o)e(s,l+(n()-.5)*.1,u+(n()-.5)*.1,.3+n()*.1,r[Math.floor(n()*r.length)],.1+n()*.09);const a=[[-.42,.22,.36,"#eb8838"],[.4,.26,.33,"#f09242"],[-.02,-.42,.4,"#e98034"],[.58,-.4,.24,"#f39a47"]];for(const[l,u,h,f]of a){for(let p=0;p<6;p++){const w=p/6*Math.PI*2,S=new ae(1,7,6);S.scale(h*.5,h*.76,h*.34);const _=l+Math.cos(w)*h*.42,T=u+Math.sin(w)*h*.42;Mn(S,_,h*.62,T,0,-w-Math.PI/2,0),s.push(Sn(S,f))}const m=new ae(1,8,6);m.scale(h*.62,h*.8,h*.62),Mn(m,l,h*.63,u),s.push(Sn(m,f));const v=new ke(h*.11,h*.16,h*.42,6);Mn(v,l,h*1.38,u,.22,0,.16),s.push(Sn(v,"#5e7b3f"));const g=new vi(h*.24,.022,4,8,Math.PI*1.3);Mn(g,l+h*.5,h*.95,u+h*.2,.5,n()*3,.4),s.push(Sn(g,"#6f984e"))}const c=new ae(1,6,4);c.scale(.1,.075,.1),Mn(c,.08,.27,.58),s.push(Sn(c,"#f6ce52")),i.push(di(s))}return i}function ec(i=1){const t=fi(i*977+13),e=[],n=["#6e9c4a","#81ac57","#5e8c41","#93bb66","#78a550"];for(let r=0;r<14;r++){const o=t()*Math.PI*2,a=Math.sqrt(t())*.86,c=Math.cos(o)*a,l=Math.sin(o)*a,u=.18+t()*.22,h=n[Math.floor(t()*n.length)];e.push(Ke(u,.075,h,c,0,l,t()*6.28,.3+t()*.5,.04,0)),e.push(Ke(u*.8,.07,h,c,0,l,t()*6.28,-(.3+t()*.5),-.04,0))}const s=["#f7efdc","#f6d45c","#f2b1c2"];for(let r=0;r<4;r++){const o=t()*6.28,a=.25+t()*.55,c=Math.cos(o)*a,l=Math.sin(o)*a;e.push(Ke(.26,.03,"#6c9847",c,0,l,0,(t()-.5)*.3,.02,0));const u=new ae(1,5,4);u.scale(.065,.05,.065),Mn(u,c,.27,l),e.push(Sn(u,s[Math.floor(t()*s.length)]))}return di(e)}function rx(){const i=nx(),t=ix(),e=sx();return{wheat:i,carrot:t,pumpkin:e}}const ln=Math.PI*2,Ti=(i,t,e)=>Math.max(t,Math.min(e,i)),eh=(i,t,e)=>i+(t-i)*e,Ks=(i,t,e)=>{const n=Ti((e-i)/(t-i),0,1);return n*n*(3-2*n)},ox=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-5*n));function ls(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Rr(i,t){const e=Math.hypot(i,t);if(e<=25)return 0;const n=e-25,s=Math.atan2(t,i),r=1+.2*Math.sin(s*3+.8+n*.11)+.11*Math.sin(s*5-1.7+n*.07),o=n*n*.0185/(1+n*.056),a=Math.sin(i*.27+.3)*Math.cos(t*.23-.5)*.3*Ks(0,9,n);return o*r+a}function Io(i){return 1+.075*Math.sin(3*i+.8)+.045*Math.cos(5*i-1.2)+.028*Math.sin(7*i+.3)}function ax(i,t,e,n,s,r){const o=s-e,a=r-n,c=i-e,l=t-n,u=o*o+a*a;let h=u>1e-9?(c*o+l*a)/u:0;h=Ti(h,0,1);const f=c-o*h,d=l-a*h;return{d2:f*f+d*d,t:h}}function cx(i){const t=s=>new ps({roughness:.86,metalness:0,...s}),e=s=>t({flatShading:!0,...s}),n={grassGround:t({map:i.grass,vertexColors:!0,roughness:1,envMapIntensity:.1}),path:t({map:i.path,transparent:!0,depthWrite:!1,roughness:1,alphaTest:.01,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Oe,envMapIntensity:.1}),soilBase:t({map:i.soil,roughness:.95,envMapIntensity:.08}),wildGround:t({map:i.grass,color:12900002,roughness:1,envMapIntensity:.08}),wildPlant:e({vertexColors:!0,roughness:.9,side:Oe,envMapIntensity:.08}),crop:e({vertexColors:!0,roughness:.82,side:Oe,envMapIntensity:.1}),tuft:new jo({map:i.tuft,alphaTest:.42,side:Oe,transparent:!1}),flower:new jo({alphaTest:.4,side:Oe,transparent:!1}),wood:t({map:i.wood,color:14200962}),woodDark:t({map:i.wood,color:9398088}),woodCream:t({map:i.wood,color:16181971}),fence:t({map:i.wood,color:16511455,roughness:.8}),fenceRustic:t({map:i.wood,color:10779221,roughness:.92}),barnRed:t({map:i.wood,color:11881530,roughness:.9}),barnDoor:t({map:i.wood,color:10043695,roughness:.9}),matDoor:t({map:i.wood,color:5210245,roughness:.7}),matDoorDark:t({map:i.wood,color:3892072,roughness:.75}),matShutter:t({map:i.wood,color:6129765,roughness:.8}),matShutterDark:t({map:i.wood,color:4353100,roughness:.85}),awningValanceCream:t({color:16182487,roughness:.9}),awningValanceGreen:t({color:6130276,roughness:.9}),awning:t({map:i.awning,roughness:.92,side:Oe}),plaster:t({map:i.plaster,roughness:.95}),stone:t({map:i.stone,roughness:.96}),brick:t({map:i.brick,roughness:.95}),roof:t({map:i.roof,roughness:.86}),roofRidge:t({color:10247235,roughness:.88}),roofRidgeBarn:t({color:7760742,roughness:.9}),barnRoof:t({map:i.roof,color:10260618,roughness:.9}),silo:t({map:i.plaster,color:14865080,roughness:.88}),terracotta:t({color:13004615,roughness:.85}),wellWater:t({color:3037291,roughness:.18,metalness:.25}),gardenSoil:t({map:i.soil,color:11047551,roughness:1}),bark:t({map:i.bark,color:13480599,roughness:1}),barkBirch:t({map:i.barkWhite,roughness:.95}),foliageA:e({color:5012794}),foliageB:e({color:6263365}),foliageC:e({color:7972437}),foliageDark:e({color:3893308}),foliageLight:e({color:9878116}),foliageWarm:e({color:11452521}),foliagePine:e({color:3499078}),foliagePine2:e({color:4486997}),rock:e({color:9670533,roughness:.96}),rockLight:e({color:11841184,roughness:.96}),rockDark:e({color:7894382,roughness:.96}),mountain:e({color:7311230,roughness:1}),mountainFar:e({color:8494743,roughness:1}),snow:e({color:15397098,roughness:1}),blossomPink:e({color:15836856,roughness:.8}),blossomYellow:e({color:15911768,roughness:.8}),blossomWhite:e({color:16512487,roughness:.8}),blossomLilac:e({color:11969503,roughness:.8}),blossomRed:e({color:14446170,roughness:.8}),sunflowerPetal:e({color:15976780,roughness:.8}),sunflowerPetalDark:e({color:15051068,roughness:.8}),sunflowerCenter:e({color:6176807,roughness:.95}),stemGreen:t({color:6262598,roughness:.9}),reed:e({color:7904076,roughness:.9}),cattail:t({color:7030574,roughness:.95}),lilyPad:t({color:6066514,roughness:.7}),lotusPink:e({color:15968701,roughness:.75}),lotusWhite:e({color:16511970,roughness:.75}),straw:t({map:i.wood,color:14793571,roughness:1}),strawDark:t({color:11964744,roughness:1}),burlap:t({map:i.wood,color:14204044,roughness:1}),scarecrowShirt:t({map:i.wood,color:12210493,roughness:.95}),scarecrowDenim:t({map:i.wood,color:5470093,roughness:.95}),rope:t({color:12624241,roughness:1}),burlapSack:t({color:12820590,roughness:1}),whiteCloth:t({color:16183261,roughness:.96,side:Oe}),ink:t({color:2763560,roughness:.9}),producePumpkin:t({color:15371067,roughness:.72}),produceCarrot:t({color:15699002,roughness:.75}),produceApple:t({color:13587776,roughness:.6}),produceGreen:t({color:8169043,roughness:.72}),jarGlass:t({color:13097938,roughness:.2,metalness:.05}),beehiveRoof:t({color:9067071,roughness:.9}),mailbox:t({color:7246480,roughness:.55,metalness:.25}),boat:t({map:i.wood,color:7183003,roughness:.75}),boatTrim:t({map:i.wood,color:15984333,roughness:.8}),pondShore:t({color:13218178,roughness:1}),metalDark:t({color:5002836,roughness:.5,metalness:.55}),brass:t({color:13803852,roughness:.32,metalness:.7}),glass:t({color:10403780,roughness:.12,metalness:.25,emissive:16760678,emissiveIntensity:0}),lantern:t({color:16771504,emissive:16757327,emissiveIntensity:.2,roughness:.4})};for(const s of["glass","lantern","path","grassGround","soilBase","wildGround","wildPlant","crop","tuft","flower","mountain","mountainFar","snow","sunflowerPetal","blossomPink"])n[s]&&(n[s].userData.noCast=!0);return n.path.userData.noReceive=!1,n.grassGround.userData.noCast=!0,n.tuft.userData.noCast=!0,n.flower.userData.noCast=!0,n.glass.name="glass",n.lantern.name="lantern",n.wood.name="wood",n}function lx(){const i={top:"#0b1a33",horizon:"#233653",bottom:"#08111c",sun:"#a9bce4",sunI:.4,hemiSky:"#3b5077",hemiGround:"#1b2820",hemiI:.62,amb:"#1b2a40",ambI:.25,exposure:.96,night:1,glow:.15,fog:"#1d2c41"},t=[{hour:0,...i},{hour:5,...i},{hour:6,top:"#456a9f",horizon:"#f6b27e",bottom:"#827771",sun:"#ffb277",sunI:1.5,hemiSky:"#9ba5c5",hemiGround:"#5a4d3f",hemiI:.85,amb:"#b58c76",ambI:.2,exposure:1,night:.42,glow:1.15,fog:"#e4b391"},{hour:7.6,top:"#5d9ade",horizon:"#fbe2ba",bottom:"#ccd4b7",sun:"#ffdfae",sunI:2.5,hemiSky:"#c5e2ff",hemiGround:"#7d8d61",hemiI:1.05,amb:"#ffe4c2",ambI:.18,exposure:1.02,night:0,glow:.95,fog:"#eadfc8"},{hour:12.5,top:"#4a8fdf",horizon:"#c8e4fa",bottom:"#c6d5bf",sun:"#fff6e4",sunI:3.05,hemiSky:"#d3ebff",hemiGround:"#85936b",hemiI:1.12,amb:"#fff0dc",ambI:.16,exposure:1,night:0,glow:.85,fog:"#d6e6ed"},{hour:16.5,top:"#5b97d6",horizon:"#f7dfb6",bottom:"#cfd3b3",sun:"#ffe2b2",sunI:2.75,hemiSky:"#c9e0f8",hemiGround:"#8b8c66",hemiI:1.02,amb:"#ffe2c0",ambI:.16,exposure:1,night:0,glow:.95,fog:"#eee1c7"},{hour:18.2,top:"#587fbd",horizon:"#ffc27f",bottom:"#b7a68c",sun:"#ffb568",sunI:2.35,hemiSky:"#c9cada",hemiGround:"#8a7658",hemiI:.9,amb:"#ffc99c",ambI:.15,exposure:1.02,night:.06,glow:1.25,fog:"#f5c596"},{hour:19.3,top:"#3d5489",horizon:"#f58a5e",bottom:"#6e5c63",sun:"#ff9058",sunI:1.35,hemiSky:"#9d99b8",hemiGround:"#5f4b45",hemiI:.76,amb:"#e29a80",ambI:.14,exposure:1,night:.36,glow:1.38,fog:"#e99b7a"},{hour:20.4,top:"#1f3159",horizon:"#6e5274",bottom:"#272e42",sun:"#d18b79",sunI:.5,hemiSky:"#5c6892",hemiGround:"#33322f",hemiI:.66,amb:"#6c6488",ambI:.15,exposure:.96,night:.82,glow:.7,fog:"#584f6c"},{hour:21.4,...i},{hour:24,...i}],e=["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"];return t.map(n=>{const s={...n};for(const r of e)s[r]=new Lt(n[r]);return s})}const lf=new U(-.42,.58,-.72).normalize();function ux(i){const e=Ti((i-5.6)/14.4,0,1)*Math.PI,n=Math.sin(e);return n<=.035?lf.clone():new U(Math.cos(e)*.82,Math.max(n,.07),.34+.22*n).normalize()}function hx(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"#5d9de4"),n.addColorStop(.46,"#d4e8f7"),n.addColorStop(.54,"#f3e4c8"),n.addColorStop(.58,"#8ea26e"),n.addColorStop(1,"#5e6f49"),e.fillStyle=n,e.fillRect(0,0,256,128);const s=e.createRadialGradient(74,34,0,74,34,30);s.addColorStop(0,"rgba(255,250,230,1)"),s.addColorStop(.25,"rgba(255,235,190,0.8)"),s.addColorStop(1,"rgba(255,235,190,0)"),e.fillStyle=s,e.fillRect(30,0,90,80);const r=new xl(t);r.mapping=qo,r.colorSpace=un;const o=new Jc(i),a=o.fromEquirectangular(r);return r.dispose(),o.dispose(),a.texture}function fx(i){const t={topColor:{value:new Lt("#4a8fdf")},horizonColor:{value:new Lt("#c8e4fa")},bottomColor:{value:new Lt("#c6d5bf")},sunColor:{value:new Lt("#fff6e4")},sunDir:{value:new U(.5,.6,.5)},glow:{value:1}},e=new gi({uniforms:t,side:wn,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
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
    `}),n=new St(new ae(320,32,20),e);return n.renderOrder=-100,n.frustumCulled=!1,i.add(n),{uniforms:t,mesh:n}}function dx(i){const t=ls(8181),e=420,n=new Float32Array(e*3);for(let l=0;l<e;l++){const u=t()*ln,h=.08+t()*.92,f=Math.sqrt(Math.max(0,1-h*h)),d=300;n[l*3]=Math.cos(u)*f*d,n[l*3+1]=h*d,n[l*3+2]=Math.sin(u)*f*d}const s=new Be;s.setAttribute("position",new ze(n,3));const r=new Ko({color:16774367,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),o=new qc(s,r);o.renderOrder=-95,o.frustumCulled=!1,i.add(o);const a=new Ci({color:16313032,transparent:!0,opacity:0,fog:!1,toneMapped:!1,depthWrite:!1}),c=new St(new ae(8.5,20,14),a);return c.position.copy(lf).multiplyScalar(280),c.renderOrder=-94,i.add(c),{stars:o,starMat:r,moon:c,moonMat:a}}function px(i){const e=[[0,0,0,2.3,1.35,1.3],[-2.3,-.28,.1,1.55,1.05,1.2],[2.4,-.35,.15,1.75,1.15,1.3],[.9,.7,-.35,1.45,1,1.05],[-1.15,.8,.3,1.25,.95,1.05],[3.7,-.5,0,1.05,.7,.95]].map(([m,v,g,p,w,S])=>{const _=new hr(1,1);return _.index&&_.toNonIndexed(),_.applyMatrix4(new ve().compose(new U(m,v,g),new Ni,new U(p,w,S))),_}),n=qr(e,!1),s=n.attributes.position;let r=1/0,o=-1/0;for(let m=0;m<s.count;m++)r=Math.min(r,s.getY(m)),o=Math.max(o,s.getY(m));const a=new Lt("#c6d3e2"),c=new Lt("#fffbf2"),l=new Float32Array(s.count*3),u=new Lt;for(let m=0;m<s.count;m++){const v=Ks(-.35,.7,(s.getY(m)-r)/(o-r)*2.2-.6);u.copy(a).lerp(c,v),l[m*3]=u.r,l[m*3+1]=u.g,l[m*3+2]=u.b}n.setAttribute("color",new ze(l,3)),n.computeVertexNormals();const h=new Ci({vertexColors:!0,transparent:!0,opacity:.96,depthWrite:!1,fog:!1,toneMapped:!1});return{clouds:[[-52,37,-98,6.4,.9],[22,45,-126,8.2,.65],[78,35,-86,5.4,.8],[-10,51,-148,7.2,.55],[-96,39,-58,6.2,.75],[104,43,-132,7,.6],[6,32,-68,4.2,1],[146,38,-40,5.2,.7]].map(([m,v,g,p,w],S)=>{const _=new St(n,h);return _.position.set(m,v,g),_.scale.set(p,p*.8,p),_.rotation.y=S*.7,_.renderOrder=-50,i.add(_),{mesh:_,speed:w}}),mat:h}}function mx(i,t,e){return fe.PATHS.map((s,r)=>{const o=new Xh(s.pts.map(([p,w])=>new U(p,0,w)),!1,"centripetal",.5),a=o.getLength(),c=Math.max(18,Math.round(a*2.4)),l=o.getSpacedPoints(c),u=l.map(p=>[p.x,p.z]),h=new Float32Array((c+1)*2*3),f=new Float32Array((c+1)*2*2),d=[];let m=0;for(let p=0;p<=c;p++){const w=l[p],S=l[Math.min(p+1,c)],_=l[Math.max(p-1,0)];let T=S.x-_.x,R=S.z-_.z;const C=Math.hypot(T,R)||1;T/=C,R/=C;const L=-R,M=T;p>0&&(m+=Math.hypot(w.x-l[p-1].x,w.z-l[p-1].z));const y=1+.07*Math.sin(p*1.3+r*2.1)+.04*Math.sin(p*.57+r),I=s.width*.5*y,V=.032+.006*Math.sin(p*.8+r),Y=w.x+L*I,Z=w.z+M*I,K=w.x-L*I,nt=w.z-M*I;if(h.set([Y,V,Z,K,V,nt],p*6),f.set([0,m/2.6,1,m/2.6],p*4),p<c){const it=p*2;d.push(it,it+2,it+1,it+1,it+2,it+3)}}const v=new Be;v.setAttribute("position",new ze(h,3)),v.setAttribute("uv",new ze(f,2)),v.setIndex(d),v.computeVertexNormals();const g=new St(v,t.path);return g.receiveShadow=!0,g.renderOrder=1,i.add(g),{...s,curve:o,samples:u,len:a,mesh:g}})}function gx(i,t,e){const n=V_(t),s=cx(n),r=new $u,o={boxes:[],circles:[]},a=new Bp(14085375,8819564,1.05);i.add(a);const c=new Vp(16773340,.16);i.add(c);const l=new Hp(16773850,2.9);l.castShadow=!!e.shadows;const u=e.shadowSize||2048;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-25,l.shadow.camera.right=25,l.shadow.camera.top=25,l.shadow.camera.bottom=-25,l.shadow.camera.near=1,l.shadow.camera.far=120,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.target.position.set(0,0,0),i.add(l),i.add(l.target);const h=new Mu(16758629,0,10,2);h.position.set(3.86,2.36,-5.42),i.add(h);const f=new Mu(16760436,0,9,2);f.position.set(5.4,2.25,2.85),i.add(f),i.fog=new vl(14083821,.0052),i.environment=hx(t),i.environmentIntensity=.55;const d=fx(i),m=dx(i),v=px(i),g=lx(),p={};for(const A of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[A]=new Lt;const w=new Lt;{const B=new Bn(240,240,104,104);B.rotateX(-Math.PI/2);const H=B.attributes.position,O=new Float32Array(H.count*3),N=new Lt("#ffffff"),F=new Lt("#e3edcc"),j=new Lt("#f1e7c9"),ht=new Lt("#d6e3b8"),vt=new Lt;for(let kt=0;kt<H.count;kt++){const pe=H.getX(kt),ge=H.getZ(kt);H.setY(kt,Rr(pe,ge));const We=.5+.5*Math.sin(pe*.085+1.3)*Math.cos(ge*.072-.6),He=.5+.5*Math.sin(pe*.17-ge*.13+.9),$e=.5+.5*Math.cos(pe*.055+ge*.09+2.2);vt.copy(N).lerp(F,Ti(We*.7,0,1)),vt.lerp(j,Ti($e*.3,0,.35)),vt.lerp(ht,Ti((He-.45)*.6,0,.35)),O[kt*3]=vt.r,O[kt*3+1]=vt.g,O[kt*3+2]=vt.b}B.setAttribute("color",new ze(O,3)),B.computeVertexNormals(),n.grass.repeat.set(44,44),s.grassGround.map=n.grass;const At=new St(B,s.grassGround);At.receiveShadow=!0,At.matrixAutoUpdate=!1,i.add(At)}const S=mx(i,s);function _(A,P){let B={dist:1/0,halfWidth:1,surface:"grass",name:""};for(const H of S){const O=H.width*.5,N=H.samples;for(let F=0;F<N.length-1;F++){const{d2:j,t:ht}=ax(A,P,N[F][0],N[F][1],N[F+1][0],N[F+1][1]),vt=Math.sqrt(j)-O*(1-.06*ht);vt<B.dist&&(B={dist:vt,halfWidth:O,surface:H.surface,name:H.name})}}return B}const T={scene:i,batch:r,mats:s,tex:n,heightAt:Rr,isFreeGround:(A,P,B=.6)=>!(Math.hypot(A,P)>33.5||A>-11.2-B&&A<-1.3+B&&P>-.5-B&&P<8.9+B||Math.hypot(A-fe.POND.x,P-fe.POND.z)<5.5+B||_(A,P).dist<.1+B||A>1.9-B&&A<9.1+B&&P>-11.8-B&&P<-5.2+B||A>3.4-B&&A<7.4+B&&P>.5-B&&P<3.2+B||A>-14.2-B&&A<-7.1+B&&P>-14.2-B&&P<-8.2+B)},R=X_(T);q_(T),Y_(T),$_(T),Z_(T),J_(T),K_(T),j_(T),Q_(T),tx(T),ex(T);const C=fe.FIELD;for(let A=0;A<3;A++)for(let P=0;P<3;P++){const B=C.xs[P],H=C.zs[A],O=C.frameSize/2;for(const[N,F,j,ht]of[[C.frameSize+.16,.2,0,O],[C.frameSize+.16,.2,0,-O],[.2,C.frameSize+.16,O,0],[.2,C.frameSize+.16,-O,0]])z(r,s.wood,N,.28,F,B+j,.14,H+ht,{uv:[2.4,.3]});for(const N of[-1,1])for(const F of[-1,1])z(r,s.woodDark,.22,.42,.22,B+N*O,.21,H+F*O,{uv:[.25,.45]})}r.build(i);const L={x:fe.POND.x,z:fe.POND.z,r:fe.POND.r},M=new $u;let y,I;{const A=L,P=56,B=[],H=[];for(let Yt=0;Yt<=P;Yt++){const oe=Yt/P*ln,Xe=A.r*Io(oe),vn=Xe+.03,on=Xe+1.05+.22*Math.sin(oe*9+.6)+.12*Math.sin(oe*4);if(B.push(Math.cos(oe)*vn,.028,Math.sin(oe)*vn,Math.cos(oe)*on,.036,Math.sin(oe)*on),Yt<P){const Un=Yt*2;H.push(Un,Un+1,Un+2,Un+1,Un+3,Un+2)}}const O=new Be;O.setAttribute("position",new Ee(B,3)),O.setIndex(H),O.computeVertexNormals();const N=new St(O,s.pondShore);N.receiveShadow=!0,N.renderOrder=0,i.add(N);const F=new lr(A.r,64).toNonIndexed(),j=F.attributes.position;for(let Yt=0;Yt<j.count;Yt++){const oe=j.getX(Yt),Xe=j.getY(Yt),vn=Math.atan2(Xe,oe),on=Io(vn);j.setXY(Yt,oe*on,Xe*on)}F.computeVertexNormals(),I={uTime:{value:0},uDeep:{value:new Lt("#2f6b7a")},uShallow:{value:new Lt("#74aaa4")},uSkyColor:{value:new Lt("#4a8fdf").lerp(new Lt("#c8e4fa"),.55)},uHorizon:{value:new Lt("#c8e4fa")},uSunColor:{value:new Lt("#fff6e4")},uSunDir:{value:new U(.4,.7,.5).normalize()},uNight:{value:0}};const ht=new gi({uniforms:I,transparent:!0,depthWrite:!1,vertexShader:`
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
      `});y=new St(F,ht),y.rotation.x=-Math.PI/2,y.position.set(A.x,.075,A.z),y.renderOrder=2,i.add(y);const vt=ls(60606);for(let Yt=0;Yt<22;Yt++){const oe=vt()*ln;if(Math.abs(Math.atan2(Math.sin(oe-2.98),Math.cos(oe-2.98)))<.4)continue;const vn=A.r*Io(oe)+(vt()*1.1-.1),on=.2+vt()*.42;mn(M,[s.rock,s.rockLight,s.rockDark][Math.floor(vt()*3)],on,A.x+Math.cos(oe)*vn,.08+on*.25,A.z+Math.sin(oe)*vn,{detail:0,sy:.55+vt()*.25,sx:.9+vt()*.4,ry:vt()*6,sz:.9})}for(const Yt of[.35,1.55,2.45,-2.55,-1.9,-.75]){const oe=A.r*Io(Yt)-.25,Xe=A.x+Math.cos(Yt)*oe,vn=A.z+Math.sin(Yt)*oe;for(let on=0;on<8;on++){const Un=vt()*ln,As=vt()*.42,Fi=.9+vt()*.75,Oi=Xe+Math.cos(Un)*As,b=vn+Math.sin(Un)*As;jt(M,s.reed,.022,.038,Fi,Oi,.05+Fi/2,b,{rz:(vt()-.5)*.2,rx:(vt()-.5)*.16,seg:5}),Qe(M,s.reed,.075,.6,Oi+(vt()-.5)*.15,.38,b+(vt()-.5)*.15,{rz:(vt()-.5)*.75,rx:(vt()-.5)*.5,seg:4}),on<3&&(jt(M,s.cattail,.065,.065,.3,Oi,.08+Fi+.02,b,{rz:(vt()-.5)*.1,seg:6}),jt(M,s.cattail,.012,.012,.18,Oi,.08+Fi+.26,b,{seg:4}))}}const At=[[-1.1,.9,.36],[.5,1.6,.3],[-1.9,-.3,.32],[1.2,.2,.27],[.2,-1.7,.34],[-.2,2.2,.25],[2.35,-.65,.28],[-2.1,1.3,.24]];for(const[Yt,oe,Xe]of At)jt(M,s.lilyPad,Xe,Xe,.028,A.x+Yt,.105,A.z+oe,{seg:12}),Xe>.27&&(mn(M,vt()<.5?s.lotusPink:s.lotusWhite,.1,A.x+Yt+.06,.15,A.z+oe-.04,{detail:1,sy:.75}),Rn(M,s.blossomYellow,.045,A.x+Yt+.06,.21,A.z+oe-.04,{ws:6,hs:4}));const kt=15.45,pe=1.65,ge=-.62,We=Math.cos(ge),He=Math.sin(ge),$e=(Yt,oe)=>[kt+Yt*We+oe*He,pe-Yt*He+oe*We],Ce=(Yt,oe,Xe,vn,on,Un,As,Fi={})=>{const[Oi,b]=$e(on,As);z(M,Yt,oe,Xe,vn,Oi,Un,b,{ry:ge,...Fi})};Ce(s.boat,2.7,.13,.72,0,.11,0,{uv:[2.4,.7]});for(const Yt of[-1,1])Ce(s.boat,2.85,.42,.09,0,.29,Yt*.47,{rx:-Yt*.28,uv:[2.5,.4]}),Ce(s.boatTrim,2.88,.075,.1,0,.49,Yt*.55,{rx:-Yt*.28});Ce(s.boat,.12,.42,1.02,-1.38,.29,0);{const[Yt,oe]=$e(1.48,0);Qe(M,s.boat,.5,.72,Yt,.3,oe,{rz:-Math.PI/2,ry:ge,sx:.5,sy:1,sz:1.08,uv:[1,1]});const[Xe,vn]=$e(1.48,0);z(M,s.boatTrim,.07,.07,.9,Xe,.48,vn,{ry:ge})}for(const Yt of[-.55,.35])Ce(s.boatTrim,.26,.06,.92,Yt,.39,0,{uv:[.3,.9]});Ce(s.wood,2.15,.055,.055,.05,.51,.22,{ry:0,rz:.02});{const[Yt,oe]=$e(1.02,.34);z(M,s.wood,.58,.035,.2,Yt,.5,oe,{ry:ge+.18,uv:[.5,.2]})}Ce(s.blossomWhite,.42,.08,.48,-.3,.37,0,{ry:0,uv:[.4,.4]})}M.build(i);const V={x:fe.WINDMILL.x,z:fe.WINDMILL.z,rotor:null,speed:.42};{const A=new Re;A.position.set(V.x,6.32,V.z+1.02);const P=s.woodDark,B=s.woodCream;s.whiteCloth||s.woodCream;const H=new St(new ke(.3,.34,.42,12),P);H.rotation.x=Math.PI/2,H.castShadow=!0,A.add(H);const O=new St(new ae(.19,10,7),s.brass);O.position.z=.24,A.add(O);const N=new ps({color:15984592,roughness:.95,side:Oe});for(let F=0;F<4;F++){const j=new Re;j.rotation.z=F*Math.PI/2;const ht=new St(new bn(.13,4.5,.11),B);ht.position.y=2.2,ht.castShadow=!0,j.add(ht);const vt=new St(new bn(.95,2.95,.045),N);vt.position.set(.56,2.88,.02),vt.castShadow=!0,j.add(vt);for(const At of[1.45,2.45,3.45,4.3]){const kt=new St(new bn(1.1,.07,.07),s.wood);kt.position.set(.52,At,.05),j.add(kt)}A.add(j)}i.add(A),V.rotor=A}const Y=[];{const A=ls(4747);for(let P=0;P<7;P++){const B=new Ci({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),H=new St(new hr(.3,1),B);H.userData={age:P/7*6.2,life:6.2,phase:A()*6.28,drift:.22+A()*.2,baseScale:.7+A()*.5},H.frustumCulled=!1,i.add(H),Y.push(H)}}const Z=new Re;let K=null;{Z.position.copy(R.catSpot);const A=new ps({color:14257994,roughness:.85}),P=new ps({color:16115405,roughness:.9}),B=new ps({color:3943973,roughness:.8}),H=new St(new ae(1,12,9),A);H.scale.set(.25,.23,.38),H.position.set(0,.22,0),Z.add(H);const O=new St(new ae(1,10,7),P);O.scale.set(.17,.19,.2),O.position.set(0,.25,.22),Z.add(O);const N=new St(new ae(.19,12,9),A);N.position.set(0,.47,.27),Z.add(N);const F=new St(new ae(1,9,7),P);F.scale.set(.1,.075,.085),F.position.set(0,.42,.42),Z.add(F);const j=new St(new ae(.032,6,5),B);j.position.set(0,.44,.495),Z.add(j);for(const At of[-1,1]){const kt=new St(new Zr(.07,.13,5),A);kt.position.set(At*.105,.64,.25),kt.rotation.z=-At*.18,Z.add(kt);const pe=new St(new ae(.027,6,5),B);pe.position.set(At*.075,.5,.43),Z.add(pe);const ge=new St(new ae(1,8,6),P);ge.scale.set(.07,.055,.1),ge.position.set(At*.12,.06,.3),Z.add(ge)}K=new Re,K.position.set(.08,.13,-.32);const ht=new St(new ke(.045,.06,.62,7),A);ht.position.set(.2,.17,-.14),ht.rotation.set(.9,0,-.85),K.add(ht);const vt=new St(new ae(.07,7,6),P);vt.position.set(.43,.34,-.38),K.add(vt),Z.add(K),Z.traverse(At=>{At.isMesh&&(At.castShadow=!0,At.receiveShadow=!0)}),Z.rotation.y=.45,i.add(Z)}const nt=[];{const A=[[2.6,-5.2],[-1.4,9.6],[8.4,-3.6],[-12.8,5.4],[10.7,.1],[4,10.2]],P=[15971149,16183519,14711381,15846485,10405864,15971149];for(let B=0;B<A.length;B++){const H=new Re,O=new Ci({color:P[B],side:Oe,toneMapped:!1}),N=new lr(.12,5),F=new Re,j=new Re,ht=new St(N,O);ht.rotation.x=-Math.PI/2,ht.position.z=0,ht.scale.set(1,1.45,1);const vt=new St(N,O);vt.rotation.x=-Math.PI/2,vt.scale.set(1,1.45,1),F.add(ht),j.add(vt),H.add(F,j),H.userData={wl:F,wr:j,ax:A[B][0],az:A[B][1],phase:B*1.71,i:B},H.visible=!1,i.add(H),nt.push(H)}}const it=[];{const A=new Ci({color:3753795,side:Oe,toneMapped:!0}),P=new Bn(.42,.14);for(let B=0;B<6;B++){const H=new Re,O=new St(P,A);O.position.x=-.2;const N=new St(P,A);N.position.x=.2,O.rotation.x=-Math.PI/2,N.rotation.x=-Math.PI/2,H.add(O,N),H.userData={wl:O,wr:N,radius:20+B*4.5,height:17+B%3*3.2,speed:.1+B%4*.025,phase:B*1.3,cx:-4+B%3*8,cz:-8-B%2*10},i.add(H),it.push(H)}}const J={points:null,bases:[],mat:null};{const P=ls(1212),B=new Float32Array(330);for(let O=0;O<110;O++){const N=P()*ln,F=2+Math.sqrt(P())*20,j=Math.cos(N)*F,ht=Math.sin(N)*F,vt=.5+P()*3.4;J.bases.push([j,vt,ht,P()*ln,.5+P()*.8]),B.set([j,vt,ht],O*3)}const H=new Be;H.setAttribute("position",new ze(B,3)),J.mat=new Ko({map:n.glow,size:.11,sizeAttenuation:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:Xo,color:16773316,fog:!1,toneMapped:!1}),J.points=new qc(H,J.mat),J.points.frustumCulled=!1,i.add(J.points)}const mt={points:null,bases:[],mat:null};{const P=ls(3434),B=new Float32Array(126);for(let O=0;O<42;O++){const N=P()*ln,F=4+Math.sqrt(P())*24;let j=Math.cos(N)*F,ht=Math.sin(N)*F;if(P()<.35){const At=P()*ln,kt=4.6+P()*4.5;j=fe.POND.x+Math.cos(At)*kt,ht=fe.POND.z+Math.sin(At)*kt}const vt=.5+P()*2.6;mt.bases.push([j,vt,ht,P()*ln,.7+P()*1.1,.2+P()*.35]),B.set([j,vt,ht],O*3)}const H=new Be;H.setAttribute("position",new ze(B,3)),mt.mat=new Ko({map:n.glow,size:.5,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Xo,color:16769162,fog:!1,toneMapped:!1}),mt.points=new qc(H,mt.mat),mt.points.frustumCulled=!1,i.add(mt.points)}const bt=[],Ct=(()=>{const A=new hr(.09,0),P=new Ci({color:16777215,toneMapped:!1}),B=new Ba(A,P,72);B.instanceMatrix.setUsage(bd),B.frustumCulled=!1;const H=new ve().makeScale(0,0,0),O=new Lt(1,1,1);for(let N=0;N<72;N++)B.setMatrixAt(N,H),B.setColorAt(N,O),bt.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:.1,gravity:9});return B.instanceColor.needsUpdate=!0,i.add(B),B})(),Xt=new ve,se=new Ni,de=new U,re=new U,at=new Lt;let ut=0;function Rt(A,P,B,H,O,N,F,j,ht,vt){let At=0;for(;bt[ut].active&&At++<72;)ut=(ut+1)%72;const kt=bt[ut];kt.active=!0,kt.x=A,kt.y=P,kt.z=B,kt.vx=H,kt.vy=O,kt.vz=N,kt.life=ht,kt.maxLife=ht,kt.size=j,kt.gravity=vt,Ct.setColorAt(ut,at.set(F)),Ct.instanceColor.needsUpdate=!0,ut=(ut+1)%72}const Ft={soil:["#6e4d35","#87613f","#553a27","#9a7450"],water:["#8fc6d8","#6db0cb","#c3e6ef","#5a9fbe"],harvest:["#f5cf72","#f7e2a1","#eab458","#fff2c9"],leaf:["#7ca653","#98bd68","#5f9147"],dust:["#d9c9ab","#c5b696","#e8dcc4"],magic:["#f3cf76","#fff2c0","#efb35a"]};function It(A,P,B,H,O={}){const N=Ft[A]||Ft.soil,F={soil:{n:10,speed:1.5,up:2.1,size:.095,life:.55,gravity:10},water:{n:14,speed:1.15,up:2.3,size:.075,life:.68,gravity:8},harvest:{n:16,speed:1.9,up:2.9,size:.085,life:.9,gravity:4.2},leaf:{n:9,speed:1.2,up:1.7,size:.1,life:1,gravity:2.4},dust:{n:3,speed:.5,up:.5,size:.085,life:.55,gravity:.6},magic:{n:12,speed:1.3,up:2.2,size:.07,life:1.1,gravity:1.2}}[A]||{},j=O.n??F.n??8;for(let ht=0;ht<j;ht++){const vt=Math.random()*ln,At=(F.speed||1)*(.35+Math.random()*.8);Rt(P+(Math.random()-.5)*(O.spread??.5),B+Math.random()*.1,H+(Math.random()-.5)*(O.spread??.5),Math.cos(vt)*At,(F.up||2)*(.5+Math.random()*.75),Math.sin(vt)*At,N[Math.floor(Math.random()*N.length)],(F.size||.08)*(.65+Math.random()*.8),(F.life||.6)*(.7+Math.random()*.55),F.gravity??8)}}const Qt={value:0},me={boxes:[{minX:-11,maxX:-1.4,minZ:-.35,maxZ:8.95,pad:.12},{minX:1.9,maxX:9.2,minZ:-11.9,maxZ:-4.9,pad:.25},{minX:3.3,maxX:7.4,minZ:.5,maxZ:3.1,pad:.3},{minX:-14.3,maxX:-6.9,minZ:-14.3,maxZ:-8,pad:.3},{minX:.35,maxX:1.15,minZ:-5.95,maxZ:-5.15,pad:.2}],circles:[[fe.WELL.x,fe.WELL.z,1.45],[fe.WINDMILL.x,fe.WINDMILL.z,2.1],[2.08,5.62,.35],[2.82,4.15,.3],[7.5,1.85,.8],[9.8,-1.35,1],[-1.25,9.15,.85],[-5.8,-8.15,1.5],[4.18,-5.15,.4],[6.95,-5.2,.4],[-11.65,.35,.45]]};for(const[A,P,B]of T.heroTrees)me.circles.push([A,P,.7+B*.45]);function D(A,P,B=0){if(Math.hypot(A,P)>33.2||Math.hypot(A-L.x,P-L.z)<5.6+B)return!1;for(const O of me.boxes)if(A>O.minX-B&&A<O.maxX+B&&P>O.minZ-B&&P<O.maxZ+B)return!1;for(const[O,N,F]of me.circles)if((A-O)**2+(P-N)**2<(F+.15+B)**2)return!1;return!(_(A,P).dist<.12+B)}function ft(A){return A.onBeforeCompile=P=>{P.uniforms.uWindTime=Qt,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float windPhase = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.8;
            float windAmt = sin(uWindTime * 1.55 + windPhase) + 0.45 * sin(uWindTime * 3.25 + windPhase * 1.6);
            float windBend = uv.y * uv.y;
            transformed.x += windAmt * 0.07 * windBend;
            transformed.z += windAmt * 0.035 * windBend;
          #endif
        `)},A.customProgramCacheKey=()=>"refarm-wind",A}{const A=ls(5150);{const B=new Bn(.68,.56);B.translate(0,.28,0);const H=B.clone();H.rotateY(Math.PI/2);const O=qr([B,H],!1),N=ft(new jo({map:n.tuft,alphaTest:.42,side:Oe})),F=e.tufts??820,j=new Ba(O,N,F),ht=new Ge,vt=new Lt;let At=0,kt=0;for(;At<F&&kt++<F*14;){const pe=A()*ln,ge=Math.sqrt(A())*33,We=Math.cos(pe)*ge,He=Math.sin(pe)*ge;if(!D(We,He,.02))continue;const $e=Rr(We,He);ht.position.set(We,$e+.01,He),ht.rotation.set(0,A()*ln,0);const Ce=.62+A()*.72;ht.scale.set(Ce,Ce*(.8+A()*.35),Ce),ht.updateMatrix(),j.setMatrixAt(At,ht.matrix);const Yt=.78+A()*.28;vt.setRGB(Yt*(.94+A()*.08),Yt,Yt*(.86+A()*.1)),j.setColorAt(At,vt),At++}j.count=At,j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),j.frustumCulled=!1,j.receiveShadow=!1,j.castShadow=!1,i.add(j)}const P=[["flowerWhite",n.flowerWhite,e.flowers??64],["flowerYellow",n.flowerYellow,e.flowers??64],["flowerPink",n.flowerPink,e.flowers??52],["flowerLilac",n.flowerLilac,e.flowers??44]];for(const[B,H,O]of P){const N=new Bn(.5,.64);N.translate(0,.32,0);const F=N.clone();F.rotateY(Math.PI/2);const j=qr([N,F],!1),ht=ft(new jo({map:H,alphaTest:.4,side:Oe})),vt=new Ba(j,ht,O),At=new Ge,kt=new Lt;let pe=0,ge=0;for(;pe<O&&ge++<O*24;){const We=A()*ln,He=Math.sqrt(A())*32,$e=Math.cos(We)*He,Ce=Math.sin(We)*He;if(!D($e,Ce,.15))continue;At.position.set($e,Rr($e,Ce)+.015,Ce),At.rotation.set(0,A()*ln,0);const Yt=.7+A()*.5;At.scale.set(Yt,Yt,Yt),At.updateMatrix(),vt.setMatrixAt(pe,At.matrix);const oe=.9+A()*.15;kt.setRGB(oe,oe,oe),vt.setColorAt(pe,kt),pe++}vt.count=pe,vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0),vt.frustumCulled=!1,i.add(vt)}}const ct=rx(),ot={wheat:ja("wheat"),carrot:ja("carrot"),pumpkin:ja("pumpkin")},st={};for(const A of Object.keys(ot))st[A]=new Gh({map:ot[A],transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const yt=[ec(1),ec(2),ec(3)],dt=new Bn(2.14,2.14).rotateX(-Math.PI/2),Mt=(()=>{const A=new Bn(2.16,2.16,10,10);A.rotateX(-Math.PI/2);const P=A.attributes.position;for(let B=0;B<P.count;B++){const H=P.getX(B),O=P.getZ(B),F=.028*Math.abs(Math.sin((O+1.08)/2.16*Math.PI*4))+.012*Math.sin(H*3.1+O*2.3)*Math.cos(O*2.7);P.setY(B,F-.02)}return A.computeVertexNormals(),A})(),Jt=new Lt("#ffffff"),qt=new Lt("#82766c"),E=[],x=ls(8080);for(let A=0;A<3;A++)for(let P=0;P<3;P++){const B=A*3+P,H=C.xs[P],O=C.zs[A],N=new Re;N.position.set(H,0,O);const F=new Re,j=new St(dt,s.wildGround);j.position.y=.105,j.receiveShadow=!0,F.add(j);const ht=new St(yt[B%3],s.wildPlant);ht.position.y=.1,ht.rotation.y=x()*ln,ht.castShadow=!1,ht.receiveShadow=!0,F.add(ht),N.add(F);const vt=s.soilBase.clone(),At=new St(Mt,vt);At.position.y=.105,At.receiveShadow=!0,At.castShadow=!1,At.visible=!1,N.add(At);const kt=new Re;kt.position.y=.1;const pe={};for(const We of["wheat","carrot","pumpkin"])pe[We]=ct[We].map((He,$e)=>{const Ce=new St(He,s.crop);return Ce.position.y=.04,Ce.visible=!1,Ce.castShadow=!0,Ce.receiveShadow=!1,Ce.frustumCulled=!0,kt.add(Ce),Ce});kt.visible=!1,N.add(kt),i.add(N);const ge=new Qd(st.wheat);ge.position.set(H,tc.wheat+.5,O),ge.scale.set(.62,.62,1),ge.visible=!1,ge.renderOrder=8,i.add(ge),E.push({id:B,col:P,row:A,x:H,z:O,group:N,wildGroup:F,soilMesh:At,soilMat:vt,cropGroup:kt,cropMeshes:pe,sprite:ge,state:"wild",crop:null,progress:0,moisture:0,popT:0,wet:0,visibleStage:-1,visibleCrop:null,readyPulse:0})}const G=(()=>{const A=document.createElement("canvas");A.width=256,A.height=256;const P=A.getContext("2d");P.clearRect(0,0,256,256),P.strokeStyle="rgba(255,244,214,0.98)",P.lineWidth=10,P.shadowColor="rgba(255,206,110,0.95)",P.shadowBlur=20,P.beginPath(),P.roundRect(16,16,224,224,42),P.stroke(),P.strokeStyle="#f3c766",P.lineWidth=4,P.beginPath(),P.roundRect(28,28,200,200,32),P.stroke(),P.fillStyle="#fff6dc";for(const[H,O]of[[28,28],[228,28],[28,228],[228,228]])P.beginPath(),P.arc(H,O,7,0,ln),P.fill();const B=new xl(A);return B.colorSpace=un,B})(),$=new Ci({map:G,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}),rt=new St(new Bn(3.12,3.12),$);rt.rotation.x=-Math.PI/2,rt.position.y=.06,rt.visible=!1,rt.renderOrder=4,i.add(rt);function et(A,P=!1){const B=A.state==="wild";A.wildGroup.visible=B,A.soilMesh.visible=!B;const H=!B&&!!A.crop;A.cropGroup.visible=H;let O=0;H&&(O=A.progress>=1?2:A.progress>=.34?1:0);for(const N of["wheat","carrot","pumpkin"])A.cropMeshes[N].forEach((F,j)=>{F.visible=H&&A.crop===N&&j===O});H?(A.sprite.material=st[A.crop],A.sprite.visible=A.progress>=1,A.sprite.position.set(A.x,tc[A.crop]+.48,A.z)):A.sprite.visible=!1,A.visibleStage=O,A.visibleCrop=A.crop,P&&(A.popT=1)}o.boxes.push({minX:2,maxX:9,minZ:-11.85,maxZ:-5.58},{minX:1.12,maxX:4.08,minZ:-6.75,maxZ:-4.15},{minX:-14.05,maxX:-7.22,minZ:-14.05,maxZ:-8.42},{minX:-16.35,maxX:-13.15,minZ:-13.8,maxZ:-10.8},{minX:3.62,maxX:7.22,minZ:.82,maxZ:2.62},{minX:-12.08,maxX:-11.68,minZ:-.82,maxZ:9.45},{minX:-12.08,maxX:-1.6,minZ:-.82,maxZ:-.46}),o.circles.push({x:fe.WELL.x,z:fe.WELL.z,r:1.22},{x:fe.WINDMILL.x,z:fe.WINDMILL.z,r:1.95},{x:L.x,z:L.z,r:L.r*1.085+.05},{x:2.08,z:5.62,r:.28},{x:2.82,z:4.15,r:.22},{x:7.5,z:1.85,r:.72},{x:9.8,z:-1.35,r:.85},{x:-1.25,z:9.15,r:.65},{x:.75,z:-5.55,r:.58},{x:-5.8,z:-8.15,r:1.3},{x:4.18,z:-5.15,r:.32},{x:6.95,z:-5.2,r:.3},{x:-11.65,z:.35,r:.36});for(const[A,P,B]of T.heroTrees)o.circles.push({x:A,z:P,r:.5+B*.3});function Ut(A,P){const B=fe.BOUNDARY_RADIUS,H=Math.hypot(A.x,A.z);if(H>B){const N=B/H;return A.x*=N,A.z*=N,!0}let O=!1;for(const N of o.boxes){const F=Ti(A.x,N.minX,N.maxX),j=Ti(A.z,N.minZ,N.maxZ);let ht=A.x-F,vt=A.z-j;const At=ht*ht+vt*vt;if(At<P*P)if(O=!0,At>1e-8){const kt=Math.sqrt(At),pe=P-kt;A.x+=ht/kt*pe,A.z+=vt/kt*pe}else{const kt=A.x-N.minX,pe=N.maxX-A.x,ge=A.z-N.minZ,We=N.maxZ-A.z,He=Math.min(kt,pe,ge,We);He===kt?A.x=N.minX-P:He===pe?A.x=N.maxX+P:He===ge?A.z=N.minZ-P:A.z=N.maxZ+P}}for(const N of o.circles){const F=A.x-N.x,j=A.z-N.z,ht=N.r+P,vt=F*F+j*j;if(vt<ht*ht){O=!0;const At=Math.sqrt(vt)||1e-4,kt=ht-At;A.x+=F/At*kt,A.z+=j/At*kt}}return O}function _t(A,P){if(A>3.6&&A<7.4&&P>-6.5&&P<-4.75)return"wood";for(const H of E)if(Math.abs(A-H.x)<C.frameSize/2+.05&&Math.abs(P-H.z)<C.frameSize/2+.05)return"soil";const B=_(A,P);return B.dist<.08?B.surface:Math.hypot(A-L.x,P-L.z)<L.r+1.15?"sand":"grass"}function zt(A){const P=(A%24+24)%24;let B=0;for(;B<g.length-2&&P>=g[B+1].hour;)B++;const H=g[B],O=g[B+1],N=Ti((P-H.hour)/(O.hour-H.hour),0,1);for(const At of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[At].copy(H[At]).lerp(O[At],N);const F={};for(const At of["sunI","hemiI","ambI","exposure","night","glow"])F[At]=eh(H[At],O[At],N);const j=ux(P);d.uniforms.topColor.value.copy(p.top),d.uniforms.horizonColor.value.copy(p.horizon),d.uniforms.bottomColor.value.copy(p.bottom),d.uniforms.sunColor.value.copy(p.sun),d.uniforms.sunDir.value.copy(j),d.uniforms.glow.value=F.glow,l.position.copy(j).multiplyScalar(56),l.color.copy(p.sun),l.intensity=F.sunI,a.color.copy(p.hemiSky),a.groundColor.copy(p.hemiGround),a.intensity=F.hemiI,c.color.copy(p.amb),c.intensity=F.ambI,i.fog.color.copy(p.fog),i.fog.density=.0052+F.night*.0013,t.toneMappingExposure=F.exposure,s.glass.emissiveIntensity=F.night*1.9,s.lantern.emissiveIntensity=.2+F.night*2.6,h.intensity=F.night*24,f.intensity=F.night*16,i.environmentIntensity=.55*(1-F.night*.62),v.mat.color.setRGB(1,1,1).lerp(new Lt("#5f7097"),F.night*.9),m.starMat.opacity=Ks(.45,.95,F.night)*.95,m.moonMat.opacity=Ks(.35,.85,F.night);const ht=y.material.uniforms;ht.uTime.value=Ot,ht.uDeep.value.copy(new Lt("#2f6b7a")).lerp(new Lt("#12283a"),F.night*.85),ht.uShallow.value.copy(new Lt("#74aaa4")).lerp(new Lt("#27445a"),F.night*.85),w.copy(p.top).lerp(p.horizon,.55),ht.uSkyColor.value.copy(w),ht.uHorizon.value.copy(p.horizon),ht.uSunColor.value.copy(p.sun),ht.uSunDir.value.copy(j),ht.uNight.value=F.night,y.material.needsUpdate=!1;const vt=Ks(.35,.95,F.night);return mt.mat.opacity=vt*.95,J.mat.opacity=.55*(1-F.night*.75),Ht=F.night,pt=F.night,Tt=P,{night:F.night,hour:P,sunDir:j}}let Ot=0,pt=0,Tt=9,Ht=0,Bt=-1;new Lt;function wt(A,P,B){Ot=P,Qt.value=P,V.rotor&&(V.rotor.rotation.z=-P*V.speed);for(const N of v.clouds)N.mesh.position.x+=N.speed*A,N.mesh.position.x>150&&(N.mesh.position.x=-150);for(const N of E){if(N.state!=="wild"){const j=Ks(.06,.55,N.moisture);N.wet=ox(N.wet,j,5,A),N.soilMat.color.copy(Jt).lerp(qt,N.wet),N.soilMat.roughness=eh(.96,.54,N.wet)}else N.wet=0;if(N.crop){N.popT>0&&(N.popT=Math.max(0,N.popT-A*3.1));const j=N.popT>0?1+Math.sin((1-N.popT)*Math.PI)*.15:1;if(N.cropGroup.scale.setScalar(j),N.cropGroup.rotation.z=Math.sin(P*1.25+N.id*1.7)*.011,N.cropGroup.rotation.x=Math.cos(P*1.05+N.id*.9)*.007,N.progress>=1){N.sprite.position.y=tc[N.crop]+.48+Math.sin(P*2.1+N.id)*.065;const ht=.62+Math.sin(P*2.6+N.id)*.025;N.sprite.scale.set(ht,ht,1)}}((N.crop?N.progress>=1?2:N.progress>=.34?1:0:0)!==N.visibleStage||N.crop!==N.visibleCrop)&&et(N,!0)}if(Bt>=0&&E[Bt]){const N=E[Bt];rt.visible=!0,rt.position.set(N.x,.065,N.z),$.opacity=.72+Math.sin(P*4.2)*.18}else rt.visible=!1;if(y.material.uniforms.uTime.value=P,B)for(const N of Y){const F=N.userData;F.age+=A,F.age>F.life&&(F.age-=F.life);const j=F.age/F.life,ht=R.smokeOrigin.y+j*4.2,vt=R.smokeOrigin.x+j*1.5+Math.sin(j*5+F.phase)*.28*j,At=R.smokeOrigin.z-j*.8+Math.cos(j*4+F.phase)*.22*j;N.position.set(vt,ht,At);const kt=(.35+j*1.7)*F.baseScale;N.scale.setScalar(kt),N.material.opacity=Math.sin(Math.min(1,j*6)*Math.PI*.5)*(1-j)*.34*(1-Ht*.35),N.material.color.setRGB(1-Ht*.35,1-Ht*.32,1-Ht*.24),N.rotation.y=j*1.5+F.phase}K&&(K.rotation.z=Math.sin(P*1.7)*.18+Math.sin(P*.5)*.06),Z.position.y=R.catSpot.y+Math.sin(P*1.5)*.004;const H=pt<.5;for(const N of nt){if(N.visible=H,!H)continue;const F=N.userData,j=P*.42+F.phase,ht=F.ax+Math.sin(j*1.15)*2.3+Math.sin(j*2.7)*.45,vt=F.az+Math.cos(j*.93+1.2)*1.9+Math.sin(j*2.2)*.4,At=.9+Math.sin(j*2.5+F.i)*.32+.15;N.position.set(ht,At,vt),N.rotation.y=Math.sin(j*2.1)*.8;const kt=.25+Math.sin(P*18+F.i*1.7)*.9;F.wl.rotation.z=kt,F.wr.rotation.z=-kt}const O=pt<.6;for(const N of it){if(N.visible=O,!O)continue;const F=N.userData,j=P*F.speed+F.phase;N.position.set(F.cx+Math.cos(j)*F.radius,F.height+Math.sin(j*2.3)*1.4,F.cz+Math.sin(j)*F.radius*.75),N.rotation.y=-j;const ht=Math.sin(P*6.5+F.phase*2)*.45;F.wl.rotation.z=ht,F.wr.rotation.z=-ht}if(J.points){const N=J.points.geometry.attributes.position;for(let F=0;F<J.bases.length;F++){const j=J.bases[F];N.array[F*3]=j[0]+Math.sin(P*.25*j[4]+j[3])*.9+Math.sin(P*.7+F)*.1,N.array[F*3+1]=j[1]+Math.sin(P*.5*j[4]+j[3]*2)*.45,N.array[F*3+2]=j[2]+Math.cos(P*.22*j[4]+j[3])*.9}N.needsUpdate=!0}if(mt.points){const N=mt.points.geometry.attributes.position;for(let F=0;F<mt.bases.length;F++){const j=mt.bases[F];N.array[F*3]=j[0]+Math.sin(P*.35*j[4]+j[3])*.95,N.array[F*3+1]=j[1]+Math.sin(P*.62*j[4]+j[3]*1.7)*.42,N.array[F*3+2]=j[2]+Math.cos(P*.31*j[4]+j[3]*.8)*.95}N.needsUpdate=!0}for(let N=0;N<bt.length;N++){const F=bt[N];if(!F.active){Xt.makeScale(0,0,0),Ct.setMatrixAt(N,Xt);continue}if(F.life-=A,F.life<=0){F.active=!1,Xt.makeScale(0,0,0),Ct.setMatrixAt(N,Xt);continue}F.vy-=F.gravity*A,F.x+=F.vx*A,F.y+=F.vy*A,F.z+=F.vz*A,F.y<.04&&(F.y=.04,F.vy*=-.28,F.vx*=.55,F.vz*=.55);const j=F.life/F.maxLife,ht=F.size*(.35+.65*Math.sqrt(j))*(10/7);de.set(F.x,F.y,F.z),re.setScalar(ht),Xt.compose(de,se,re),Ct.setMatrixAt(N,Xt)}Ct.instanceMatrix.needsUpdate=!0}function te(A){let P=null;for(const B of E){const H=Math.hypot(A.x-B.x,A.z-B.z);H<=3&&(!P||H<P.dist)&&(P={type:"plot",plot:B,dist:H,score:H})}for(const B of fe.STATIONS){const H=Math.hypot(A.x-B.x,A.z-B.z);if(H<=B.radius){const O=H-.35;(!P||O<P.score)&&(P={type:"station",station:B,dist:H,score:O})}}return P}function k(A){Bt=A}return{tex:n,mats:s,paths:S,plots:E,colliders:o,stations:fe.STATIONS,pond:L,sun:l,hemi:a,sky:d,water:y,pitcher:null,heightAt:Rr,nearestPath:_,surfaceAt:_t,resolve:Ut,isFreeScatter:D,applyTime:zt,update:wt,refreshPlot:et,findFocus:te,setHoveredPlot:k,burst:It,selector:rt,windmill:V,cottage:R,get nightFactor(){return pt},get hourState(){return Tt},get smoke(){return Y}}}const nc=(i,t,e)=>Math.max(t,Math.min(e,i)),Dt=(i,t)=>i+Math.random()*(t-i),rs=i=>440*Math.pow(2,(i-69)/12),nh=[[48,52,55,60,64,67],[45,48,52,57,60,64],[41,48,53,57,60,64],[43,47,50,55,59,62]],vx=[1,3,2,4,3,2,5,4],ih=[72,74,76,79,81,84,86];class _x{constructor(){this.ctx=null,this.started=!1,this.enabled=!0,this.musicEnabled=!0,this.master=null,this.sfxBus=null,this.musicBus=null,this.ambientBus=null,this.noiseBuffer=null,this.brownBuffer=null,this.pluckCache=new Map,this.musicTimer=null,this.nextNoteTime=0,this.beat=0,this.windGain=null,this.pondGain=null,this.pondSearch=0,this.ambientState={hour:9,pondDist:30},this.birdTimer=3,this.cricketTimer=1,this.frogTimer=4,this.stepSide=1}async start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch(r){console.warn("ReFarm: Web Audio unavailable",r);return}const e=this.ctx;this.started=!0;const n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=24,n.ratio.value=3,n.attack.value=.004,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=this.enabled?.86:1e-4,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicEnabled?.4:1e-4;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3400,s.Q.value=.4,this.musicBus.connect(s),s.connect(this.master),this.ambientBus=e.createGain(),this.ambientBus.gain.value=.7,this.ambientBus.connect(this.master),this.noiseBuffer=this.makeNoise(2.2,"white"),this.brownBuffer=this.makeNoise(3.5,"brown"),this.buildAmbience(),this.nextNoteTime=e.currentTime+.35,this.musicTimer=setInterval(()=>this.scheduleMusic(),90),e.state==="suspended"&&await e.resume().catch(()=>{})}resume(){this.ctx&&this.ctx.state==="suspended"&&this.enabled&&this.ctx.resume().catch(()=>{})}setEnabled(t){if(this.enabled=!!t,!this.master)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.enabled?.86:1e-4,e,.04),this.enabled&&this.resume()}setMusicEnabled(t){if(this.musicEnabled=!!t,!this.musicBus)return;const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(this.musicEnabled?.4:1e-4,e,.12),this.musicEnabled&&this.nextNoteTime<e&&(this.nextNoteTime=e+.2)}makeNoise(t,e="white"){const n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0);if(e==="brown"){let a=0;for(let c=0;c<s;c++){const l=Math.random()*2-1;a=(a+.02*l)/1.02,o[c]=a*3.2}}else for(let a=0;a<s;a++)o[a]=Math.random()*2-1;return r}panner(t=0){const e=this.ctx;if(e.createStereoPanner){const n=e.createStereoPanner();return n.pan.value=nc(t,-1,1),n}return e.createGain()}tone({type:t="sine",f0:e=440,f1:n=null,dur:s=.2,gain:r=.1,attack:o=.005,pan:a=0,when:c=0,bus:l=null,curve:u="exp"}){if(!this.started)return;const h=this.ctx,f=h.currentTime+c,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(20,e),f),n!==null&&(u==="exp"?d.frequency.exponentialRampToValueAtTime(Math.max(20,n),f+s):d.frequency.linearRampToValueAtTime(Math.max(20,n),f+s));const m=h.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),f+Math.max(.002,o)),m.gain.exponentialRampToValueAtTime(1e-4,f+s);const v=this.panner(a);d.connect(m),m.connect(v),v.connect(l||this.sfxBus),d.start(f),d.stop(f+s+.03),d.onended=()=>{try{d.disconnect(),m.disconnect(),v.disconnect()}catch{}}}noise({dur:t=.15,gain:e=.1,attack:n=.005,type:s="bandpass",freq:r=900,q:o=.9,freqEnd:a=null,pan:c=0,when:l=0,offset:u=null,rate:h=1,bus:f=null,buffer:d=null}){if(!this.started)return;const m=this.ctx,v=m.currentTime+l,g=m.createBufferSource(),p=d||this.noiseBuffer;g.buffer=p,g.playbackRate.value=h;const w=u!==null?u:Math.random()*Math.max(.01,p.duration-t*h-.05),S=m.createBiquadFilter();S.type=s,S.frequency.setValueAtTime(r,v),a!==null&&S.frequency.exponentialRampToValueAtTime(Math.max(30,a),v+t),S.Q.value=o;const _=m.createGain();_.gain.setValueAtTime(1e-4,v),_.gain.exponentialRampToValueAtTime(Math.max(3e-4,e),v+Math.max(.002,n)),_.gain.exponentialRampToValueAtTime(1e-4,v+t);const T=this.panner(c);g.connect(S),S.connect(_),_.connect(T),T.connect(f||this.sfxBus),g.start(v,w,t*h+.08),g.stop(v+t+.05),g.onended=()=>{try{g.disconnect(),S.disconnect(),_.disconnect(),T.disconnect()}catch{}}}footstep(t="grass",e=!1){if(!this.started||!this.enabled)return;const n=e?1:0,s=Dt(.88,1.12)*(e?1.22:.92);this.stepSide*=-1;const r=this.stepSide*.18,o=.004,a=r,c={grass:.11,dirt:.17,soil:.16,gravel:.1,wood:.15,stone:.1,sand:.1}[t]??.12;switch(this.tone({type:"sine",f0:Dt(74,92)+n*6,f1:Dt(38,48),dur:.12,gain:c*s,attack:.006,pan:a*.4,when:o}),t){case"grass":{this.noise({dur:.2,gain:.1*s,attack:.012,type:"bandpass",freq:Dt(950,1350),freqEnd:Dt(600,850),q:.55,pan:a,when:o}),this.noise({dur:.12,gain:.038*s,attack:.008,type:"highpass",freq:Dt(2800,3800),q:.4,pan:a*.8,when:o+.012}),e&&this.noise({dur:.1,gain:.05*s,attack:.01,type:"bandpass",freq:Dt(1700,2300),q:.7,pan:-a*.5,when:o+.045});break}case"dirt":case"soil":{const l=t==="soil"?520:760;this.noise({dur:t==="soil"?.2:.17,gain:.135*s,attack:.006,type:"lowpass",freq:Dt(l,l+230),freqEnd:l*.55,q:1.1,pan:a,when:o}),this.noise({dur:.09,gain:.062*s,attack:.004,type:"bandpass",freq:Dt(1900,2600),freqEnd:Dt(1100,1500),q:.9,pan:a*.7,when:o+.008});for(let u=0;u<(e?3:2);u++)this.noise({dur:Dt(.022,.04),gain:Dt(.028,.052)*s,attack:.002,type:"bandpass",freq:Dt(2400,4600),q:1.6,pan:Dt(-.35,.35),when:o+Dt(.025,.085)});t==="soil"&&this.noise({dur:.16,gain:.035*s,attack:.03,type:"bandpass",freq:320,q:.8,pan:a,when:o+.03});break}case"gravel":{this.noise({dur:.09,gain:.08*s,attack:.005,type:"bandpass",freq:Dt(1e3,1400),freqEnd:550,q:.7,pan:a,when:o});const l=e?4:3;for(let u=0;u<l;u++)this.noise({dur:Dt(.018,.035),gain:Dt(.04,.075)*s,attack:.0015,type:"bandpass",freq:Dt(2200,4400),q:2.4,pan:Dt(-.4,.4),when:o+Dt(0,.075)});break}case"wood":{this.tone({type:"triangle",f0:Dt(150,185),f1:Dt(112,130),dur:.1,gain:.12*s,attack:.004,pan:a*.5,when:o}),this.tone({type:"sine",f0:Dt(320,390),f1:300,dur:.07,gain:.035*s,attack:.003,pan:a*.5,when:o}),this.noise({dur:.055,gain:.085*s,attack:.002,type:"bandpass",freq:Dt(620,900),q:1.4,pan:a,when:o}),this.noise({dur:.14,gain:.022*s,attack:.02,type:"bandpass",freq:Dt(1300,1900),q:1.2,pan:-a*.4,when:o+.02});break}case"stone":{this.noise({dur:.045,gain:.09*s,attack:.002,type:"bandpass",freq:Dt(1500,2300),q:1.8,pan:a,when:o}),this.noise({dur:.11,gain:.05*s,attack:.004,type:"lowpass",freq:700,q:.8,pan:a*.5,when:o});break}default:this.noise({dur:.16,gain:.1*s,attack:.01,type:"bandpass",freq:Dt(700,1e3),q:.6,pan:a,when:o})}}hoe(){if(!(!this.started||!this.enabled)){this.tone({type:"sine",f0:96,f1:42,dur:.17,gain:.3,attack:.004}),this.noise({dur:.15,gain:.21,attack:.004,type:"lowpass",freq:1100,freqEnd:380,q:.9,when:.008}),this.noise({dur:.075,gain:.09,attack:.004,type:"bandpass",freq:2500,freqEnd:1200,q:.8,when:.02});for(let t=0;t<3;t++)this.noise({dur:Dt(.025,.045),gain:Dt(.035,.065),attack:.002,type:"bandpass",freq:Dt(1800,3800),q:1.8,pan:Dt(-.3,.3),when:Dt(.07,.17)});this.tone({type:"triangle",f0:520,f1:300,dur:.06,gain:.03,when:.005,pan:-.15})}}plant(){!this.started||!this.enabled||(this.noise({dur:.12,gain:.075,attack:.01,type:"bandpass",freq:700,freqEnd:1500,q:.8}),this.tone({type:"sine",f0:330,f1:560,dur:.1,gain:.075,attack:.006,when:.045}),this.tone({type:"sine",f0:720,f1:900,dur:.07,gain:.028,attack:.005,when:.08}))}water(){if(!(!this.started||!this.enabled)){this.noise({dur:.62,gain:.145,attack:.07,type:"bandpass",freq:1450,freqEnd:900,q:.75}),this.noise({dur:.58,gain:.06,attack:.08,type:"highpass",freq:3600,q:.5,when:.02});for(let t=0;t<7;t++){const e=Dt(.06,.58);this.tone({type:"sine",f0:Dt(600,1e3),f1:Dt(1200,1900),dur:Dt(.035,.07),gain:Dt(.022,.05),attack:.005,when:e,pan:Dt(-.35,.35)})}}}refill(){if(!(!this.started||!this.enabled)){this.noise({dur:.55,gain:.12,attack:.08,type:"bandpass",freq:520,freqEnd:820,q:1.2});for(let t=0;t<6;t++)this.tone({type:"sine",f0:Dt(280,420),f1:Dt(620,900),dur:Dt(.06,.12),gain:Dt(.035,.065),attack:.01,when:Dt(.05,.5),pan:Dt(-.25,.25)})}}harvest(t="wheat"){if(!this.started||!this.enabled)return;this.noise({dur:.18,gain:.115,attack:.015,type:"bandpass",freq:1500,freqEnd:900,q:.7}),this.noise({dur:.11,gain:.05,attack:.01,type:"highpass",freq:3200,q:.5,when:.03}),(t==="pumpkin"?[67,71,74,79]:t==="carrot"?[72,76,79]:[69,72,76]).forEach((n,s)=>{const r=rs(n),o=.08+s*.075;this.tone({type:"sine",f0:r,dur:.42,gain:.11,attack:.006,when:o,pan:(s-1)*.22}),this.tone({type:"triangle",f0:r*2,dur:.22,gain:.035,attack:.004,when:o,pan:(s-1)*.22})})}coins(t=1){if(!this.started||!this.enabled)return;const e=Math.min(8,Math.max(1,t));for(let n=0;n<e;n++){const s=n*.055+Dt(0,.012),r=n%2===0?1318.5:1568;this.tone({type:"triangle",f0:r,f1:r*1.003,dur:.2,gain:.075,attack:.003,when:s,pan:Dt(-.35,.35)}),this.tone({type:"sine",f0:r*1.5,dur:.12,gain:.03,attack:.002,when:s,pan:Dt(-.3,.3)})}}purchase(){!this.started||!this.enabled||(this.noise({dur:.13,gain:.055,attack:.02,type:"bandpass",freq:1300,q:.8}),this.tone({type:"sine",f0:784,dur:.22,gain:.085,attack:.005,when:.02}),this.tone({type:"sine",f0:1046.5,dur:.3,gain:.075,attack:.005,when:.1}))}uiClick(){!this.started||!this.enabled||this.tone({type:"sine",f0:660,f1:780,dur:.055,gain:.055,attack:.003})}uiOpen(){!this.started||!this.enabled||(this.tone({type:"sine",f0:420,f1:640,dur:.14,gain:.055,attack:.01}),this.tone({type:"sine",f0:640,f1:840,dur:.16,gain:.04,attack:.01,when:.07}))}nope(){!this.started||!this.enabled||this.tone({type:"triangle",f0:220,f1:170,dur:.14,gain:.07,attack:.008})}step(){!this.started||!this.enabled||(this.noise({dur:.07,gain:.06,attack:.004,type:"bandpass",freq:500,freqEnd:340,q:.8}),this.tone({type:"sine",f0:120,f1:70,dur:.08,gain:.055,attack:.004}))}questDone(){!this.started||!this.enabled||[72,76,79].forEach((t,e)=>{this.tone({type:"sine",f0:rs(t),dur:.5,gain:.09,attack:.006,when:e*.1}),this.tone({type:"triangle",f0:rs(t+12),dur:.3,gain:.025,attack:.004,when:e*.1})})}levelUp(){!this.started||!this.enabled||[60,64,67,72,76].forEach((t,e)=>{const n=rs(t),s=e*.11;this.tone({type:"triangle",f0:n,dur:.7,gain:.1,attack:.008,when:s,pan:(e-2)*.16}),this.tone({type:"sine",f0:n*2,dur:.5,gain:.04,attack:.006,when:s,pan:(e-2)*.16})})}buildAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.brownBuffer,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.5,this.windGain=t.createGain(),this.windGain.gain.value=.11,e.connect(n),n.connect(this.windGain),this.windGain.connect(this.ambientBus);const s=t.createOscillator();s.frequency.value=.09;const r=t.createGain();r.gain.value=.045,s.connect(r),r.connect(this.windGain.gain),s.start(),e.start();const o=t.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1600,a.Q.value=.55;const c=t.createGain();c.gain.value=.014,o.connect(a),a.connect(c),c.connect(this.ambientBus);const l=t.createOscillator();l.frequency.value=.13;const u=t.createGain();u.gain.value=.009,l.connect(u),u.connect(c.gain),l.start(),o.start();const h=t.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=620,f.Q.value=.7,this.pondGain=t.createGain(),this.pondGain.gain.value=0,h.connect(f),f.connect(this.pondGain),this.pondGain.connect(this.ambientBus);const d=t.createOscillator();d.frequency.value=.24;const m=t.createGain();m.gain.value=.03,d.connect(m),m.connect(this.pondGain.gain),d.start(),h.start()}chirpBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.05,n=2+Math.floor(Math.random()*4),s=Dt(2100,3400),r=Dt(-.75,.75),o=this.panner(r);o.connect(this.ambientBus);for(let a=0;a<n;a++){const c=e+a*Dt(.085,.14),l=t.createOscillator();l.type="sine";const u=s*Dt(.9,1.25);l.frequency.setValueAtTime(u,c),l.frequency.exponentialRampToValueAtTime(u*Dt(1.18,1.55),c+.035),l.frequency.exponentialRampToValueAtTime(u*Dt(.9,1.05),c+.08);const h=t.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Dt(.016,.036),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+Dt(.07,.11)),l.connect(h),h.connect(o),l.start(c),l.stop(c+.14)}setTimeout(()=>{try{o.disconnect()}catch{}},1400)}cricketBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.03,n=Dt(-.15,.15)+(Math.random()<.4?Dt(-.5,.5):0),s=this.panner(n);s.connect(this.ambientBus);const r=Dt(4050,4550),o=4+Math.floor(Math.random()*4);for(let a=0;a<o;a++){const c=e+a*.052,l=t.createOscillator();l.type="triangle",l.frequency.value=r;const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(.018,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+.036),l.connect(u),u.connect(s),l.start(c),l.stop(c+.06)}setTimeout(()=>{try{s.disconnect()}catch{}},900)}frogCall(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=Dt(.15,.65),n=this.panner(e);n.connect(this.ambientBus);const s=t.currentTime+.04;for(let r=0;r<2;r++){const o=t.createOscillator();o.type="sawtooth";const a=s+r*.24;o.frequency.setValueAtTime(Dt(105,130),a),o.frequency.linearRampToValueAtTime(Dt(150,178),a+.1);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=3;const l=t.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.035,a+.03),l.gain.exponentialRampToValueAtTime(1e-4,a+.16),o.connect(c),c.connect(l),l.connect(n),o.start(a),o.stop(a+.2)}setTimeout(()=>{try{n.disconnect()}catch{}},1e3)}update(t,e={}){if(!this.started)return;e.hour!==void 0&&(this.ambientState.hour=e.hour),e.pondDist!==void 0&&(this.ambientState.pondDist=e.pondDist);const{hour:n,pondDist:s}=this.ambientState,r=n>=20.5||n<5.2,o=n>=18.5&&n<20.5;if(this.pondGain){const a=nc(1-(s-5)/15,0,1);this.pondGain.gain.setTargetAtTime(a*.17,this.ctx.currentTime,.4)}this.windGain&&this.windGain.gain.setTargetAtTime(r?.075:.105,this.ctx.currentTime,.8),!r&&!o?(this.birdTimer-=t,this.birdTimer<=0&&(this.birdTimer=Dt(2.4,6.5),this.chirpBurst(),Math.random()<.28&&setTimeout(()=>this.chirpBurst(),Dt(350,800)))):this.birdTimer=Math.max(this.birdTimer,1.5),(r||o)&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=Dt(.55,1.5),this.cricketBurst(),Math.random()<.3&&setTimeout(()=>this.cricketBurst(),Dt(160,380))),this.frogTimer-=t,this.frogTimer<=0&&(this.frogTimer=Dt(4,10),s<19&&this.frogCall()))}makePluck(t){const e=t;if(this.pluckCache.has(e))return this.pluckCache.get(e);const n=this.ctx,s=n.sampleRate,r=rs(t),a=Math.floor(s*2.4),c=Math.max(2,Math.round(s/r)),l=n.createBuffer(1,a,s),u=l.getChannelData(0);let h=0;for(let v=0;v<c;v++){const g=Math.random()*2-1;h=h*.55+g*.45,u[v]=h*.9}const f=.9945-nc((t-48)/48,0,1)*.003,d=Math.pow(f,1/c);for(let v=c+1;v<a;v++)u[v]=d*.5*(u[v-c]+u[v-c-1]);const m=Math.floor(s*.08);for(let v=0;v<m;v++)u[a-1-v]*=v/m;return this.pluckCache.set(e,l),l}playPluck(t,e,n=.2,s=0){const r=this.ctx,o=e,a=r.createBufferSource();a.buffer=this.makePluck(t);const c=r.createGain();c.gain.setValueAtTime(n,o);const l=this.panner(s);a.connect(c),c.connect(l),l.connect(this.musicBus),a.start(o),a.stop(o+2.45),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect()}catch{}}}playPad(t,e){const n=this.ctx,s=n.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.055,e+1.3),s.gain.linearRampToValueAtTime(.04,e+2.6),s.gain.linearRampToValueAtTime(1e-4,e+4.4);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=780,r.Q.value=.4,s.connect(r),r.connect(this.musicBus),[t[1],t[2],t[3]].forEach((a,c)=>{for(const l of[-5,6]){const u=n.createOscillator();u.type="triangle",u.frequency.value=rs(a),u.detune.value=l+c*1.5;const h=n.createGain();h.gain.value=.28,u.connect(h),h.connect(s),u.start(e),u.stop(e+4.6)}});const o=setTimeout(()=>{try{s.disconnect(),r.disconnect()}catch{}},(e-n.currentTime+5)*1e3);o.unref&&o.unref()}playBass(t,e){const n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.value=rs(t);const r=n.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.17,e+.04),r.gain.exponentialRampToValueAtTime(1e-4,e+1.5),s.connect(r),r.connect(this.musicBus),s.start(e),s.stop(e+1.6),s.onended=()=>{try{s.disconnect(),r.disconnect()}catch{}}}scheduleMusic(){if(!this.ctx||!this.musicEnabled||!this.enabled)return;const t=this.ctx;if(t.state!=="running")return;const e=60/70/2,n=t.currentTime+.3;this.nextNoteTime<t.currentTime-.2&&(this.nextNoteTime=t.currentTime+.08);let s=0;for(;this.nextNoteTime<n&&s++<8;){const r=this.beat,o=Math.floor(r/8)%nh.length,a=r%8,c=nh[o],l=this.nextNoteTime;if(a===0&&(this.playPad(c,l),this.playBass(c[0]-12,l),o%2===0&&Math.random()<.85&&(o===0?[76,79,76,72]:o===2?[76,74,72,69]:[72,76,79,81]).forEach((h,f)=>this.playPluck(h,l+(f+1.5)*e,.075,.18+f*.04))),a===4&&this.playBass(c[0],l+.012),a!==7){const u=c[vx[a]%c.length]+12,h=(Math.random()-.5)*.014;if(this.playPluck(u,l+h,a===0||a===4?.16:.12,-.28+a%2*.56),(a===3||a===6)&&Math.random()<.35){const f=ih[Math.floor(Math.random()*ih.length)];this.playPluck(f,l+e*.5,.06,Dt(-.4,.4))}}this.nextNoteTime+=e,this.beat++}}}const Vt=(i,t=document)=>t.querySelector(i),fr=(i,t=document)=>Array.from(t.querySelectorAll(i)),Dn=(i,t,e)=>Math.max(t,Math.min(e,i)),jc=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),sh=i=>String(i).padStart(2,"0"),Qo=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),hn=(i,t="")=>`<svg${t?` class="${t}"`:""}><use href="#i-${i}"/></svg>`,gn=(i,t)=>{i&&i.textContent!==String(t)&&(i.textContent=String(t))},rh=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),An=(i,t,e=-1/0,n=1/0)=>{const s=typeof i=="number"&&Number.isFinite(i)?i:t;return Dn(s,e,n)},El="refarm.save.v1",xx=1/30,uf=.46,oh=["Spring","Late Spring","Early Summer","High Summer","Late Summer","Harvest Time"],ah={hoe:"hoe",water:"water",wheat:"wheat",carrot:"carrot",pumpkin:"pumpkin"},yx={hoe:"Hoe in hand — till wild soil into soft beds",water:"Watering can — keep thirsty sprouts happy",wheat:"Wheat seeds — golden stalks in no time",carrot:"Carrot seeds — sweet, crunchy and quick to sell",pumpkin:"Pumpkin seeds — slow growers, big rewards"},hf=[{id:"can",name:"Copper Watering Can",desc:"Holds 4 more splashes of water.",icon:"water",maxLevel:2,cost:i=>70+i*50},{id:"boots",name:"Springy Garden Boots",desc:"Walk 15% faster around the farm.",icon:"sparkle",maxLevel:1,cost:()=>55},{id:"basket",name:"Woven Harvest Basket",desc:"Every harvest gives +1 extra crop.",icon:"bag",maxLevel:1,cost:()=>95}],ch=[{type:"till",targets:[2,3],rewards:[12,16],text:i=>`Till ${i} wild beds`},{type:"sow",targets:[3,4],rewards:[16,20],text:i=>`Sow ${i} seeds`},{type:"water",targets:[2,3],rewards:[10,14],text:i=>`Water ${i} beds`},{type:"harvest",targets:[2,3],rewards:[20,26],text:i=>`Harvest ${i} crops`}];function ff(i=q.day){return oh[Math.floor((i-1)/4)%oh.length]}function Mx(i){return i<5?"Night":i<8?"Morning":i<12?"Late morning":i<15?"Afternoon":i<18?"Golden afternoon":i<20?"Dusk":"Night"}function ta(i){if(i<=1)return[{id:"d1-till",type:"till",target:2,reward:12,label:"Till 2 wild beds",claimed:!1},{id:"d1-sow",type:"sow",target:3,reward:16,label:"Sow 3 seeds",claimed:!1},{id:"d1-harvest",type:"harvest",target:1,reward:20,label:"Harvest your first crop",claimed:!1}];let t=i*2654435761>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=ch.slice(),s=[];for(;s.length<3&&n.length;)s.push(n.splice(Math.floor(e()*n.length),1)[0]);s.some(o=>o.type==="harvest")||(s[2]=ch.find(o=>o.type==="harvest"));const r=i>3?Math.min(8,Math.floor(i/2)):0;return s.map((o,a)=>{const c=Math.floor(e()*o.targets.length),l=o.targets[c];return{id:`d${i}-${o.type}-${a}`,type:o.type,target:l,reward:o.rewards[c]+r,label:o.text(l),claimed:!1}})}function Qc(i){return 36+(i-1)*28}function Zi(){return 8+4*(q.upgrades.can||0)}function Sx(){return 1+(q.upgrades.boots?.15:0)}function Tl(){return["wheat","carrot","pumpkin"].reduce((i,t)=>i+(q.inventory[t]||0)*dn[t].sell,0)}function Al(){const i={day:1,time:8.25,coins:60,xp:0,level:1,seeds:{wheat:6,carrot:4,pumpkin:2},inventory:{wheat:0,carrot:0,pumpkin:0},water:8,upgrades:{can:0,boots:0,basket:0},tool:"hoe",daily:{till:0,sow:0,water:0,harvest:0},quests:ta(1),stats:{harvested:0,sold:0,earned:0,tilled:0,planted:0,watered:0},settings:{sound:!0,music:!0,quality:"auto"},player:{x:fe.START.x,z:fe.START.z}};return i.water=tl(i),i}function tl(i){return 8+4*(i.upgrades&&i.upgrades.can||0)}function bx(){try{const i=localStorage.getItem(El);if(!i)return null;const t=JSON.parse(i);return!t||typeof t!="object"||!t.state?null:t}catch{return null}}function wx(){try{const i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"",s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}const lh=wx();function df(i){const t=window.devicePixelRatio||1,e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),n=navigator.hardwareConcurrency||4,s=navigator.deviceMemory||4,r=e||n<=4||s<=4||lh;return i==="high"?{shadows:!0,shadowSize:2048,tufts:960,flowers:76,pixelRatio:Math.min(t,2),antialias:!0,label:"High"}:i==="low"||lh&&i!=="high"?{shadows:!1,shadowSize:512,tufts:330,flowers:28,pixelRatio:Math.min(t,1),antialias:!1,label:"Lite"}:r?{shadows:!1,shadowSize:1024,tufts:460,flowers:38,pixelRatio:Math.min(t,1.45),antialias:!0,label:"Auto · Lite"}:{shadows:!0,shadowSize:2048,tufts:820,flowers:64,pixelRatio:Math.min(t,1.75),antialias:!0,label:"Auto · Balanced"}}const $s=Vt("#loader"),Cl=Vt("#title-screen"),pf=Vt("#hud"),Wn=Vt("#game-canvas"),Ex=Vt("#start-sub"),Tx=Vt("#day-label"),Ax=Vt("#time-label"),Cx=Vt("#day-progress-fill"),uh=Vt("#weather-icon"),hh=Vt("#coins-label"),mf=Vt("#shop-coins"),Rx=Vt("#level-badge"),fh=Vt("#xp-fill"),el=Vt("#btn-sound"),Px=Vt("#sound-icon"),Lx=Vt("#btn-menu"),gf=Vt("#quest-card"),nl=Vt("#quest-toggle"),Dx=Vt("#quest-list"),Ix=Vt("#hint-text"),Uo=Vt("#toast-stack"),gs=Vt("#world-label"),Ux=Vt("#wl-name"),Nx=Vt("#wl-status"),Fx=Vt("#wl-action");Vt("#hotbar");const Ox=Vt("#hotbar-caption"),zx=Vt("#water-count"),dh=Vt("#water-fill"),ea=Vt("#joystick"),vs=Vt(".joystick-ring",ea),il=Vt("#joystick-knob"),Vo=Vt("#action-btn"),Bx=Vt("#action-icon"),kx=Vt("#action-name"),En=Vt("#modal-shop"),In=Vt("#modal-menu"),Gx=Vt("#crate-list"),Hx=Vt("#crate-total"),vf=Vt("#btn-sell"),Vx=Vt("#seed-list"),Wx=Vt("#upgrade-list"),_f=Vt("#toggle-sound"),xf=Vt("#toggle-music"),yf=Vt("#quality-seg"),Xx=Vt("#menu-stats"),qx=Vt("#btn-to-title"),li=Vt("#btn-reset"),Yx=Vt("#btn-resume"),oi=Vt("#sleep-overlay"),$x=Vt("#sleep-text"),Or=bx(),na=Or&&Or.state&&Or.state.settings||{};let q=Al();na.sound===!1&&(q.settings.sound=!1);na.music===!1&&(q.settings.music=!1);["auto","high","low"].includes(na.quality)&&(q.settings.quality=na.quality);let Ri=df(q.settings.quality),nn;try{nn=new A_({canvas:Wn,antialias:Ri.antialias,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(i){const t=Vt("#loader p");throw t&&(t.textContent="ReFarm needs WebGL to run — please enable hardware acceleration or try another browser."),i}nn.setPixelRatio(Math.min(window.devicePixelRatio||1,Ri.pixelRatio));nn.setSize(window.innerWidth,window.innerHeight,!1);nn.outputColorSpace=un;nn.toneMapping=Mh;nn.toneMappingExposure=1;nn.shadowMap.enabled=!0;nn.shadowMap.type=yh;const Yr=new Kd,Kn=new kn(50,window.innerWidth/window.innerHeight,.12,260);Kn.position.set(14.5,7.2,13.5);Kn.lookAt(-1.8,1.6,-2.6);const le=gx(Yr,nn,Ri),ue=new _x;function Zx(){const i=new Re,t=new Re;i.add(t);const e=(x,G={})=>new ps({color:x,roughness:.88,metalness:0,flatShading:!0,...G}),n=e(15777170),s=e(16181970),r=e(4419710),o=e(3364448),a=e(7030320),c=e(15254396),l=e(12950098),u=e(11095859),h=e(5913126),f=e(2892059),d=e(15246732),m=e(11451329,{metalness:.35,roughness:.55}),v=e(11566925),g=e(7316389,{metalness:.25,roughness:.5}),p=e(5078915,{metalness:.25,roughness:.55}),w=e(14203012),S=e(15316308),_=e(7181906),T=x=>(x.traverse(G=>{G.isMesh&&(G.castShadow=!0,G.receiveShadow=!1)}),x),R=[];for(const x of[-1,1]){const G=new Re;G.position.set(x*.15,.72,0);const $=new St(new Ir(.105,.32,3,8),r);$.position.y=-.3;const rt=new St(new ke(.115,.112,.08,8),o);rt.position.y=-.55;const et=new St(new bn(.2,.19,.31),a);et.position.set(0,-.625,.045);const Ut=new St(new ae(.1,8,6),a);Ut.scale.set(1,.72,1.15),Ut.position.set(0,-.67,.2),G.add($,rt,et,Ut),T(G),t.add(G),R.push(G)}const C=new Re;C.position.y=1.02,t.add(C);const L=new St(new Ir(.26,.24,4,10),r);L.position.y=.05;const M=new St(new ae(.25,10,8),s);M.scale.set(1.06,.82,.86),M.position.y=.32;const y=new St(new bn(.3,.3,.08),r);y.position.set(0,.2,.225);const I=new St(new bn(.16,.1,.03),o);I.position.set(0,.1,.27),C.add(L,M,y,I);for(const x of[-1,1]){const G=new St(new bn(.065,.3,.05),o);G.position.set(x*.12,.4,.205),G.rotation.x=-.15;const $=new St(new ae(.032,6,5),c);$.position.set(x*.11,.31,.27),C.add(G,$)}T(C);const V=new St(new ke(.09,.1,.14,8),n);V.position.y=1.41;const Y=new St(new vi(.14,.055,6,12),e(13597253));Y.rotation.x=Math.PI/2,Y.position.set(0,1.42,.01),t.add(V,Y),T(V),T(Y);const Z=new Re;Z.position.set(0,1.62,0),t.add(Z);const K=new St(new ae(.23,14,11),n);K.scale.set(1,1.03,.98);const nt=new St(new ae(.236,12,9,0,Math.PI*2,0,Math.PI*.58),h);nt.position.set(0,.035,-.018),nt.rotation.x=-.22;const it=new St(new ae(.09,8,6),h);it.scale.set(1.6,.6,.7),it.position.set(0,.15,.145),Z.add(K,nt,it);for(const x of[-1,1]){const G=new St(new ae(.027,7,6),f);G.position.set(x*.085,.02,.205);const $=new St(new ae(.009,5,4),e(16777215));$.position.set(x*.085+.012,.033,.228);const rt=new St(new ae(.042,7,5),d);rt.scale.set(1,.62,.32),rt.position.set(x*.135,-.05,.17),Z.add(G,$,rt)}const J=new St(new ae(.03,6,5),e(15115900));J.position.set(0,-.015,.235);const mt=new St(new ae(.028,7,5),e(11101005));mt.scale.set(1.5,.48,.4),mt.position.set(0,-.095,.205),Z.add(J,mt);const bt=new Re;bt.position.set(0,.21,0),bt.rotation.z=-.05;const Ct=new St(new ke(.42,.45,.05,16),c),Xt=new St(new ke(.2,.27,.2,12),c);Xt.position.y=.11;const se=new St(new ke(.235,.275,.065,12),u);se.position.y=.045;const de=new St(new ke(.21,.2,.03,12),l);de.position.y=.22,bt.add(Ct,Xt,se,de),Z.add(bt),T(Z);const re=x=>{const G=new Re;G.position.set(x*.34,1.36,0);const $=new St(new ae(.125,8,7),s);$.scale.set(1,.9,1);const rt=new St(new Ir(.085,.28,3,8),s);rt.position.y=-.21;const et=new St(new ae(.085,8,7),n);return et.position.y=-.46,G.add($,rt,et),T(G),t.add(G),G},at=re(1),ut=re(-1),Rt=new Re;Rt.position.set(0,-.48,.07),ut.add(Rt);const Ft=new Re,It=new St(new ke(.024,.028,1.25,7),v);It.position.set(0,.26,.3),It.rotation.x=.7;const Qt=new St(new bn(.07,.16,.07),m);Qt.position.set(0,.79,.76),Qt.rotation.x=.7;const me=new St(new bn(.32,.05,.26),m);me.position.set(0,.66,.86),me.rotation.x=.22,Ft.add(It,Qt,me),T(Ft),Rt.add(Ft);const D=new Re;D.position.set(0,-.26,.18);const ft=new St(new ke(.14,.165,.28,10),g),ct=new St(new ke(.152,.152,.035,10),p);ct.position.y=.14;const ot=new St(new ke(.028,.055,.36,7),g);ot.position.set(0,.06,.22),ot.rotation.x=1.05;const st=new St(new ke(.075,.035,.06,8),p);st.position.set(0,.17,.36),st.rotation.x=1.05;const yt=new St(new vi(.12,.026,6,12,Math.PI),p);yt.position.set(0,.14,-.06),D.add(ft,ct,ot,st,yt),T(D),Rt.add(D);const dt=new Re;dt.position.set(0,-.28,.18);const Mt=new St(new ae(.17,9,7),w);Mt.scale.set(.95,1.05,.78);const Jt=new St(new ke(.07,.1,.09,8),p);Jt.position.y=.17;const qt=new St(new ke(.172,.168,.1,10),S);qt.position.y=0,qt.scale.set(.95,1,.78);const E=new St(new Zr(.06,.14,5),_);return E.position.set(.04,.26,0),E.rotation.z=-.35,dt.add(Mt,Jt,qt,E),T(dt),Rt.add(dt),i.scale.setScalar(.9),i.traverse(x=>{x.isMesh&&(x.frustumCulled=!0)}),{root:i,visual:t,torso:C,legs:R,armL:at,armR:ut,head:Z,tools:{hoe:Ft,can:D,pouch:dt},seedBandMat:S}}const tn=Zx();Yr.add(tn.root);tn.root.visible=!1;const lt={x:fe.START.x,z:fe.START.z,y:0,heading:Math.PI,speed:0,vx:0,vz:0,faceYaw:0,faceTimer:0};let fs=0,ei=0,pi=0,qi=0;function Rl(){const i=q.tool;tn.tools.hoe.visible=i==="hoe",tn.tools.can.visible=i==="water";const t=i==="wheat"||i==="carrot"||i==="pumpkin";tn.tools.pouch.visible=t,t&&tn.seedBandMat.color.set(dn[i].color)}let _s=!1;function Mf(){for(const i of le.plots)i.state="wild",i.crop=null,i.progress=0,i.moisture=0,i.popT=0,i.visibleStage=-1,i.visibleCrop=null,le.refreshPlot(i,!1)}function Jx(i){for(let t=0;t<le.plots.length;t++){const e=le.plots[t],n=Array.isArray(i)?i[t]:null;n&&n.state==="tilled"?(e.state="tilled",e.crop=dn[n.crop]?n.crop:null,e.progress=e.crop?An(n.progress,0,0,1):0,e.moisture=e.crop?An(n.moisture,0,0,1):0):(e.state="wild",e.crop=null,e.progress=0,e.moisture=0),e.popT=0,e.visibleStage=-1,e.visibleCrop=null,le.refreshPlot(e,!1)}}function Kx(i){const t=Al();if(!i||typeof i!="object"){q=t,_s=!1;return}const e=t.seeds,n=t.inventory,s=t.upgrades,r=t.stats,o=t.daily;t.day=Math.floor(An(i.day,1,1,9999)),t.time=An(i.time,8.25,5.5,23.99),t.coins=Math.floor(An(i.coins,60,0,9999999)),t.level=Math.floor(An(i.level,1,1,999)),t.xp=Math.max(0,Math.floor(An(i.xp,0,0,999999)));for(const a of Object.keys(e))t.seeds[a]=Math.floor(An(i.seeds&&i.seeds[a],e[a],0,9999));for(const a of Object.keys(n))t.inventory[a]=Math.floor(An(i.inventory&&i.inventory[a],n[a],0,99999));for(const a of Object.keys(s))t.upgrades[a]=Math.floor(An(i.upgrades&&i.upgrades[a],s[a],0,2));t.upgrades.can=Math.min(2,t.upgrades.can),t.upgrades.boots=Math.min(1,t.upgrades.boots),t.upgrades.basket=Math.min(1,t.upgrades.basket);for(const a of Object.keys(r))t.stats[a]=Math.floor(An(i.stats&&i.stats[a],r[a],0,99999999));for(const a of Object.keys(o))t.daily[a]=Math.floor(An(i.daily&&i.daily[a],0,0,99999));if(t.tool=ms.includes(i.tool)?i.tool:"hoe",t.settings={sound:i.settings?i.settings.sound!==!1:!0,music:i.settings?i.settings.music!==!1:!0,quality:i.settings&&["auto","high","low"].includes(i.settings.quality)?i.settings.quality:"auto"},t.water=Math.floor(An(i.water,tl(t),0,tl(t))),Array.isArray(i.quests)&&i.quests.length){const a=i.quests.filter(c=>c&&typeof c=="object"&&typeof c.type=="string"&&typeof c.label=="string"&&typeof c.target=="number").slice(0,4).map((c,l)=>({id:String(c.id||`q${l}`),type:c.type,target:Math.max(1,Math.floor(c.target)),reward:Math.max(0,Math.floor(An(c.reward,10,0))),label:c.label,claimed:!!c.claimed}));t.quests=a.length?a:ta(t.day)}else t.quests=ta(t.day);i.player&&Number.isFinite(i.player.x)&&Number.isFinite(i.player.z)&&(t.player.x=Dn(i.player.x,-31,31),t.player.z=Dn(i.player.z,-31,31)),q=t,i.plots?(Jx(i.plots),_s=!0):(Mf(),_s=!1)}let ye="loading",en=!1,Pl=!1,Wo=0,ic=0,nr=0,ai={key:"",pct:-1,weather:""},ia="",sa="",js="",dr="",ph="",Ii="",mh="";function ws(){return ye!=="playing"||en||!En.classList.contains("hidden")||!In.classList.contains("hidden")}function Le(i,{sub:t="",icon:e="leaf",tone:n=""}={}){if(!Uo)return;const s=document.createElement("div");for(s.className="toast"+(n?" "+n:""),s.innerHTML=`<span class="toast-icon">${hn(e)}</span><div class="toast-copy"><span>${Qo(i)}</span>${t?`<small>${Qo(t)}</small>`:""}</div>`,Uo.appendChild(s);Uo.children.length>3;)Uo.firstElementChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),360)},2900)}function Jr(){const i=q.settings;_f.setAttribute("aria-checked",String(!!i.sound)),xf.setAttribute("aria-checked",String(!!i.music)),fr("button",yf).forEach(t=>t.classList.toggle("active",t.dataset.quality===i.quality)),el.classList.toggle("muted",!i.sound),el.setAttribute("aria-label",i.sound?"Mute sound":"Unmute sound"),Px.innerHTML=`<use href="#i-${i.sound?"sound":"mute"}"/>`,ue.setEnabled(!!i.sound),ue.setMusicEnabled(!!i.music)}function ha(){const i=_s?`Continue your farm · Day ${q.day}`:"Begin a fresh farm";mh!==i&&(mh=i,gn(Ex,i))}function Kr(i=!1){if(gn(hh,q.coins),gn(mf,q.coins),i){const t=hh.closest(".coin-pill");t&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"),setTimeout(()=>t.classList.remove("pop"),450))}}function ra(){const i=Zi();q.water=Dn(q.water,0,i),gn(zx,`${q.water}/${i}`),dh&&(dh.style.width=`${q.water/i*100}%`)}function Ll(){for(const i of["wheat","carrot","pumpkin"]){const t=Vt("#count-"+i);t&&(gn(t,q.seeds[i]||0),t.classList.toggle("empty",(q.seeds[i]||0)<=0))}}function Sf(){fr("#hotbar .slot").forEach(i=>{const t=i.dataset.slot===q.tool;i.classList.toggle("selected",t),i.setAttribute("aria-pressed",String(t))}),gn(Ox,yx[q.tool]||""),Rl(),dr=""}function bf(){gn(Rx,q.level);const i=Qc(q.level);fh&&(fh.style.width=`${Dn(q.xp/i,0,1)*100}%`)}function sl(i=!1){const t=(q.time%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60),s=`Day ${q.day} · ${ff()}`,r=`${sh(e)}:${sh(n)} · ${Mx(t)}`,o=s+"|"+r;(i||o!==ai.key)&&(ai.key=o,gn(Tx,s),gn(Ax,r));const a=Math.round(Dn((t-6)/18,0,1)*1e3)/10;(i||a!==ai.pct)&&(ai.pct=a,Cx.style.width=`${a}%`);let c="sun",l="";t>=20||t<5.2?(c="moon",l=" night"):t>=18&&(c="moon",l=" dusk");const u=c+l;(i||u!==ai.weather)&&(ai.weather=u,uh.className="weather-icon"+l,uh.innerHTML=hn(c))}function wf(){let i="";for(const t of q.quests){const e=Math.min(t.target,q.daily[t.type]||0),n=e>=t.target,s=Math.round(e/t.target*100);i+=`<div class="quest-item${n?" done":""}"><span class="quest-check">${hn("check")}</span><div class="quest-info"><span class="quest-name">${Qo(t.label)}</span><div class="quest-meta">${n?"Complete!":`${e} / ${t.target}`}</div><div class="quest-bar"><i style="width:${s}%"></i></div></div><span class="quest-reward">${hn("coin")}${t.reward}</span></div>`}ia!==i&&(ia=i,Dx.innerHTML=i)}function jx(){return document.body.classList.contains("touch-ui")}function Cn(i,t){return jx()?t:i}function Hn(){const i=le.plots;let t=0,e=0,n=0,s=0,r=0;for(const a of i)a.state==="wild"?t++:a.crop?(n++,a.progress>=1?s++:a.moisture<.08&&r++):e++;let o;t>0&&q.stats.tilled===0?o=Cn("Press 1 for the hoe, walk up to a wild bed and press E to till it.","Tap the hoe in the hotbar, walk up to a wild bed and tap the action button to till it."):e>0&&n===0&&q.stats.planted===0?o=Cn("Lovely soil! Pick a seed (3–5) and press E on your tilled bed to sow it.","Lovely soil! Pick a seed in the hotbar and tap the action button on your tilled bed to sow it."):s>0?o=Cn("Something is ripe! Stand beside it and press E to harvest.","Something is ripe! Stand beside it and tap the action button to harvest."):n>0&&r>0&&q.water>0?o=Cn("Select the watering can (2) and press E on your thirsty sprouts.","Pick the watering can in the hotbar and tap the action button on your thirsty sprouts."):n>0&&r>0&&q.water<=0?o="Your watering can is empty — refill it at the old well or the pond.":e>0&&n===0?o=(q.seeds.wheat||0)+(q.seeds.carrot||0)+(q.seeds.pumpkin||0)>0?Cn("Choose a seed (3–5) and press E on the soft tilled soil to sow it.","Choose a seed in the hotbar and tap the action button on the soft tilled soil to sow it."):"Out of seeds! Visit the farm stand to buy a few seed packs.":Tl()>0&&t===0&&n===0?o="Your crate is full of produce — sell it at the farm stand for coins and upgrades.":n>0?o="Crops grow while their soil is damp. Come back when the sparkle appears.":t>0?o=Cn("There are still wild beds to till — grab the hoe (1) and get your hands in the soil.","There are still wild beds to till — grab the hoe and get your hands in the soil."):o="Take a slow stroll, say hello to the porch cat, and enjoy the morning.",sa!==o&&(sa=o,gn(Ix,o))}function jr(){const i=q.inventory;let t="",e=0;for(const o of["wheat","carrot","pumpkin"]){const a=i[o]||0;if(!a)continue;const c=a*dn[o].sell;e+=c,t+=`<div class="crate-row"><span class="crate-icon ${o}">${hn(o)}</span><div class="crate-info"><strong>${dn[o].name} × ${a}</strong><small>${dn[o].sell} coins each</small></div><span class="crate-value">${hn("coin","coin-icon")}${c}</span></div>`}t||(t=`<div class="crate-empty">${hn("seed")}<strong>Your crate is empty</strong><span>Harvest ripe crops in the field and they'll appear here, ready for market.</span></div>`);let n="";for(const o of["wheat","carrot","pumpkin"]){const a=dn[o],c=q.coins<a.seedCost;n+=`<div class="seed-row"><span class="seed-icon ${o}">${hn(o)}</span><div class="seed-info"><strong>${a.name} <span class="seed-tag">pack of ${a.seedPack}</span></strong><small>Sells for ${a.sell}c · ripens in ${a.growTime}s · you have ${q.seeds[o]||0}</small></div><button class="buy-btn${c?" cant":""}" data-buy-seed="${o}" type="button" aria-label="Buy ${a.name} seeds for ${a.seedCost} coins">${hn("coin","coin-icon")}${a.seedCost}</button></div>`}let s="";for(const o of hf){const a=q.upgrades[o.id]||0,c=a>=o.maxLevel,l=o.cost(a),u=q.coins<l,h=o.maxLevel>1?` · Lv ${a}/${o.maxLevel}`:"";s+=`<div class="upgrade-row"><span class="upgrade-icon">${hn(o.icon)}</span><div class="crate-info"><strong>${o.name}${h}</strong><small>${c?"All upgraded — enjoy!":o.desc}</small></div>${c?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${u?" cant":""}" data-buy-upgrade="${o.id}" type="button" aria-label="Buy ${o.name} for ${l} coins">${hn("coin","coin-icon")}${l}</button>`}</div>`}const r=t+"||"+e+"||"+n+"||"+s+"||"+q.coins;Ii!==r&&(Ii=r,Gx.innerHTML=t,gn(Hx,e),vf.disabled=e<=0,Vx.innerHTML=n,Wx.innerHTML=s,gn(mf,q.coins))}function Ef(){Jr();const i=[["Day",q.day],["Harvested",q.stats.harvested],["Coins earned",q.stats.earned],["Plots tilled",q.stats.tilled]];Xx.innerHTML=i.map(([t,e])=>`<div class="menu-stat"><span>${t}</span><strong>${e}</strong></div>`).join(""),clearTimeout(nr),li.classList.remove("armed"),li.innerHTML=`${hn("reset")} Reset farm`}function fa(i=!1){Kr(i),ra(),Ll(),Sf(),bf(),sl(!0),wf(),Hn(),Jr(),ha()}function Qx(i){let t,e,n=!1;i?(t=i.icon||ah[q.tool],i.action?(e=i.action,n=!0):e=i.status):(t=ah[q.tool],e="Nothing nearby");const s=`${t}|${e}|${n}|${q.tool}`;s!==dr&&(dr=s,ph!==t&&(ph=t,Bx.innerHTML=hn(t)),gn(kx,e),Vo.classList.toggle("inactive",!n),Vo.classList.toggle("pulse",n),Vo.setAttribute("aria-label",n?e:"Interact"))}function Es(i){if(!i){js!==""&&(js="",gs.classList.remove("visible"));return}const t=i.action?`<kbd>E</kbd> ${Qo(i.action)}`:"",e=`${i.name}|${i.status}|${t}`;e!==js&&(js=e,gn(Ux,i.name),gn(Nx,i.status),Fx.innerHTML=t,gs.classList.toggle("no-action",!i.action)),gs.classList.add("visible")}const os=new U;function t1(i){if(!i||!i.pos)return;if(os.set(i.pos[0],i.pos[1],i.pos[2]).project(Kn),os.z>1||os.z<-1||Math.abs(os.x)>1.08||Math.abs(os.y)>1.12){gs.classList.remove("visible");return}gs.classList.add("visible");const t=window.innerWidth,e=window.innerHeight,n=t<=760,s=(os.x*.5+.5)*t,r=(-os.y*.5+.5)*e,o=n?Dn(s,t*.48,t*.52):Dn(s,118,t-118),a=n&&e>t,c=a?110:150,l=a?252:150,u=Dn(r,Math.min(c,e*.3),Math.max(c,e-l));gs.style.left=`${Math.round(o)}px`,gs.style.top=`${Math.round(u)}px`}function Qr(){const i=le.findFocus(lt);le.setHoveredPlot(i&&i.type==="plot"?i.plot.id:-1);const t=Tf(i);Es(t),t1(t),Qx(t)}function to(){le.setHoveredPlot(-1),Es(null)}function e1(){return{v:1,state:{day:q.day,time:q.time,coins:q.coins,xp:q.xp,level:q.level,seeds:{...q.seeds},inventory:{...q.inventory},water:q.water,upgrades:{...q.upgrades},tool:q.tool,daily:{...q.daily},quests:q.quests.map(i=>({...i})),stats:{...q.stats},settings:{...q.settings},player:{x:lt.x,z:lt.z},plots:le.plots.map(i=>({state:i.state,crop:i.crop,progress:i.progress,moisture:i.moisture}))}}}function Ts(){try{localStorage.setItem(El,JSON.stringify(e1())),_s=!0,Pl=!1,Wo=0}catch{}}function fn(){Pl=!0}const Ai={x:0,y:0,run:!1};let ds=0;function Tf(i){if(!i)return null;const t=q.tool;if(i.type==="plot"){const n=i.plot,s=[n.x,1.15,n.z];if(n.state==="wild")return t==="hoe"?{name:"Wild meadow bed",status:"Overgrown",action:"Till soil",icon:"hoe",pos:s,usable:!0}:{name:"Wild meadow bed",status:"Needs tilling",action:"",icon:"hoe",pos:s,blocked:"needHoe"};if(!n.crop){if(t==="hoe")return{name:"Soft tilled soil",status:"Ready to sow",action:"",icon:"hoe",pos:s,blocked:"readyToSow"};if(t==="water")return{name:"Soft tilled soil",status:"Nothing planted yet",action:"",icon:"water",pos:s,blocked:"nothingPlanted"};const l=dn[t],u=q.seeds[t]||0;return u>0?{name:"Soft tilled soil",status:`${l.name} · ${u} seeds left`,action:`Sow ${l.name}`,icon:t,pos:s,usable:!0}:{name:"Soft tilled soil",status:`Out of ${l.name} seeds`,action:"",icon:t,pos:s,blocked:"noSeeds",seed:t}}const r=dn[n.crop];if(n.progress>=1)return{name:`${r.name} · ripe`,status:"Ready to harvest",action:"Harvest",icon:n.crop,pos:[n.x,1.5,n.z],usable:!0};const o=Math.floor(n.progress*100),a=n.moisture>.45?"Watered":n.moisture>.08?"Damp":"Thirsty",c=[n.x,1.25,n.z];return t==="water"?q.water<=0?{name:r.name,status:`${a} · can empty`,action:"",icon:"water",pos:c,blocked:"canEmpty"}:n.moisture>.82?{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:"water",pos:c,blocked:"alreadyWet"}:{name:r.name,status:`${a} · ${o}% grown`,action:"Water",icon:"water",pos:c,usable:!0}:{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:n.crop,pos:c,blocked:a==="Thirsty"?"thirsty":"growing",pct:o}}const e=i.station;if(e.id==="home")return{name:e.name,status:q.time>=18.5||q.time<5?"Lights are on":"Warm & cozy",action:"Rest until morning",icon:"home",pos:[e.x,1.9,e.z],usable:!0};if(e.id==="stand"){const n=Tl(),s=n>0?`Your crate: ${n} coins`:"Open for trade";return{name:e.name,status:s,action:"Browse the farm stand",icon:"bag",pos:[e.x,2.1,e.z],usable:!0}}if(e.id==="well"||e.id==="pond"){const n=q.water>=Zi(),s=e.id==="well"?"Old Stone Well":"Willow Pond",r=[e.x,e.id==="well"?1.95:1.1,e.z];return n?{name:s,status:`Can is full · ${q.water}/${Zi()}`,action:"",icon:"water",pos:r,blocked:"canFull"}:{name:s,status:`Refill can · ${q.water}/${Zi()}`,action:e.id==="well"?"Refill watering can":"Fill at the pond",icon:"water",pos:r,usable:!0}}return null}function n1(i){if(i)switch(ue.nope(),i.blocked){case"needHoe":Le("Use the hoe to till",{sub:Cn("Press 1 to hold the hoe, then press E on a wild bed.","Tap the hoe in the hotbar, then tap the action button on a wild bed."),icon:"hoe"});break;case"readyToSow":Le("Pick a seed first",{sub:Cn("Press 3, 4 or 5 to hold seeds, then press E on this bed.","Pick a seed in the hotbar, then tap the action button on this bed."),icon:"seed"});break;case"nothingPlanted":Le("Nothing planted yet",{sub:Cn("Pick a seed (3–5) and press E on this soft soil.","Pick a seed in the hotbar and tap the action button on this soft soil."),icon:"seed"});break;case"noSeeds":{const t=dn[i.seed];Le(`No ${t.name} seeds left`,{sub:"Buy a seed pack at the farm stand.",icon:i.seed});break}case"canEmpty":Le("Watering can is empty",{sub:"Refill it at the old well or the pond.",icon:"water"});break;case"alreadyWet":Le("Already nicely watered",{sub:"It will keep growing — come back when it is ripe.",icon:"water"});break;case"thirsty":Le("This crop is thirsty",{sub:Cn("Press 2 for the watering can, then press E to water it.","Pick the watering can, then tap the action button to water it."),icon:"water"});break;case"growing":Le("Still growing…",{sub:`It is ${i.pct||0}% grown. Keep it watered and be patient.`,icon:"leaf"});break;case"canFull":Le("Your watering can is full",{sub:"Plenty of water for the garden.",icon:"water"});break}}function i1(i,t){if(!i||!t||!i.usable)return;pi=uf;const e=(n,s)=>{lt.faceYaw=Math.atan2(n-lt.x,s-lt.z),lt.faceTimer=.6};if(t.type==="plot"){const n=t.plot;if(n.state==="wild"&&q.tool==="hoe"){n.state="tilled",n.crop=null,n.progress=0,n.moisture=0,n.popT=0,le.refreshPlot(n,!0),ue.hoe(),le.burst("soil",n.x,.22,n.z,{n:13,spread:1.5}),q.stats.tilled+=1,e(n.x,n.z),No("till",1),Qs(2),Hn(),fn(),Le("Bed tilled",{sub:Cn("Pick a seed (3–5) and press E to sow it.","Pick a seed in the hotbar, then tap the action button to sow it."),icon:"hoe"});return}if(n.state==="tilled"&&!n.crop&&dn[q.tool]&&(q.seeds[q.tool]||0)>0){const s=q.tool,r=dn[s];q.seeds[s]-=1,n.crop=s,n.progress=0,n.moisture=.12,le.refreshPlot(n,!0),ue.plant(),le.burst("leaf",n.x,.32,n.z,{n:8,spread:1.1}),q.stats.planted+=1,e(n.x,n.z),Ll(),No("sow",1),Qs(3),Hn(),fn(),Le(`${r.name} sown`,{sub:Cn("Select the watering can (2) and press E to water it.","Pick the watering can and tap the action button to water it."),icon:s});return}if(n.crop&&n.progress>=1){const s=n.crop,r=dn[s],o=1+(q.upgrades.basket?1:0);q.inventory[s]=(q.inventory[s]||0)+o,q.stats.harvested+=o,n.crop=null,n.progress=0,n.moisture=0,n.state="tilled",le.refreshPlot(n,!0),ue.harvest(s),le.burst("harvest",n.x,1,n.z,{n:18,spread:1.4}),e(n.x,n.z),No("harvest",o),Qs(r.xp),Hn(),fn(),En.classList.contains("hidden")||(Ii="",jr()),Le(`+${o} ${r.name}`,{sub:`+${r.xp} XP · tucked into your crate`,icon:s,tone:"gold"});return}if(n.crop&&n.progress<1&&q.tool==="water"&&q.water>0&&n.moisture<=.82){q.water-=1,n.moisture=1,ue.water(),le.burst("water",n.x,.9,n.z,{n:16,spread:1.3}),q.stats.watered+=1,e(n.x,n.z),No("water",1),Qs(1),ra(),Hn(),fn();return}}else if(t.type==="station"){const n=t.station;if(n.id==="home"){Pf();return}if(n.id==="stand"){a1();return}if(n.id==="well"||n.id==="pond"){q.water=Zi(),ue.refill();const s=n.id==="pond"?lt.x+Math.sin(lt.heading)*.5:n.x,r=n.id==="pond"?lt.z+Math.cos(lt.heading)*.5:n.z;le.burst("water",s,1,r,{n:14,spread:1.1}),ra(),Hn(),fn(),Le("Watering can refilled",{sub:`${q.water}/${Zi()} splashes ready${n.id==="pond"?" from Willow Pond":""}`,icon:"water"});return}}}function Dl(){if(ye!=="playing"||ws()||qi>.001)return;const i=le.findFocus(lt),t=Tf(i);t&&t.usable?i1(t,i):t&&(qi=.55,n1(t)),Qr()}function No(i,t){if(!t)return;q.daily[i]=(q.daily[i]||0)+t;let e=!1;for(const n of q.quests)n.claimed||(q.daily[n.type]||0)>=n.target&&(n.claimed=!0,e=!0,q.coins+=n.reward,q.stats.earned+=n.reward,ue.questDone(),Le("Little list complete!",{sub:`${n.label} · +${n.reward} coins`,icon:"check",tone:"gold"}),Qs(5));wf(),e&&(Kr(!0),Hn(),fn())}function Qs(i){q.xp+=i;let t=!1;for(;q.xp>=Qc(q.level)&&(q.xp-=Qc(q.level),q.level+=1,t=!0,!(q.level>999)););t&&(ue.levelUp(),Le(`Farm level ${q.level}!`,{sub:"Your little homestead is flourishing.",icon:"sparkle",tone:"gold"}),le.burst("magic",lt.x,1.2,lt.z,{n:18,spread:1.2})),bf(),fn()}function Il(i){!ms.includes(i)||q.tool===i||(q.tool=i,Sf(),ue.uiClick(),Hn(),dr="",fn(),ye==="playing"&&!ws()&&Qr())}function rl(i){const t=ms.indexOf(q.tool);Il(ms[(t+i+ms.length)%ms.length])}function s1(i){const t=dn[i];if(t){if(q.coins<t.seedCost){ue.nope(),Le("Not enough coins yet",{sub:`${t.name} seeds cost ${t.seedCost} coins.`,icon:"coin",tone:"terracotta"});return}q.coins-=t.seedCost,q.seeds[i]=(q.seeds[i]||0)+t.seedPack,ue.purchase(),Ii="",Kr(!0),Ll(),jr(),Hn(),fn(),Le(`+${t.seedPack} ${t.name} seeds`,{sub:`-${t.seedCost} coins · ready to sow`,icon:i})}}function r1(i){const t=hf.find(s=>s.id===i);if(!t)return;const e=q.upgrades[i]||0;if(e>=t.maxLevel)return;const n=t.cost(e);if(q.coins<n){ue.nope(),Le("Not enough coins yet",{sub:`${t.name} costs ${n} coins.`,icon:"coin",tone:"terracotta"});return}q.coins-=n,q.upgrades[i]=e+1,ue.purchase(),i==="can"&&(q.water=Zi()),Ii="",Kr(!0),ra(),jr(),Hn(),fn(),Le(`${t.name} acquired`,{sub:t.desc,icon:t.icon,tone:"gold"})}function o1(){const i=Tl();if(i<=0){ue.nope();return}let t=0;for(const e of["wheat","carrot","pumpkin"])t+=q.inventory[e]||0,q.inventory[e]=0;q.coins+=i,q.stats.earned+=i,q.stats.sold+=t,ue.coins(Math.min(8,Math.max(2,Math.round(t/2)))),Ii="",Kr(!0),jr(),Qs(4),Hn(),fn(),Le("Market day!",{sub:`+${i} coins from ${t} crop${t===1?"":"s"}`,icon:"coin",tone:"gold"})}function Ui(i,t=!1){!i||i.classList.contains("hidden")||(i.classList.add("hidden"),i===In&&(clearTimeout(nr),li.classList.remove("armed"),li.innerHTML=`${hn("reset")} Reset farm`),t&&ue.uiClick(),fn())}function Af(){En.classList.contains("hidden")?In.classList.contains("hidden")||Ui(In,!0):Ui(En,!0)}function oa(){ye!=="playing"||en||(En.classList.contains("hidden")||Ui(En,!1),Ef(),In.classList.remove("hidden"),ue.uiOpen(),to(),Es(null),je.clear(),vr())}function a1(){ye!=="playing"||en||(Ii="",jr(),En.classList.remove("hidden"),ue.uiOpen(),to(),Es(null),je.clear(),vr())}function Cf(i){Ri=df(i),nn.setPixelRatio(Math.min(window.devicePixelRatio||1,Ri.pixelRatio)),nn.setSize(window.innerWidth,window.innerHeight,!1);const t=le.sun;t.castShadow=!!Ri.shadows;const e=Ri.shadowSize||2048;t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),nn.shadowMap.needsUpdate=!0}function Rf(){const i=window.innerWidth,t=window.innerHeight;Kn.aspect=i/t,Kn.updateProjectionMatrix(),nn.setPixelRatio(Math.min(window.devicePixelRatio||1,Ri.pixelRatio)),nn.setSize(i,t,!1)}let gh=-999;function Ss(i=!1){const t=ye==="title"?8.2:q.time;!i&&Math.abs(t-gh)<.004||(gh=t,le.applyTime(t))}function c1(){clearTimeout(nr);const i={...q.settings};try{localStorage.removeItem(El)}catch{}q=Al(),q.settings=i,Mf(),lt.x=fe.START.x,lt.z=fe.START.z,lt.vx=0,lt.vz=0,lt.speed=0,lt.faceTimer=0,lt.heading=Math.PI,lt.y=le.heightAt(lt.x,lt.z),ie.yaw=0,ie.pitch=.3,ie.dist=8.4,ie.tx=lt.x,ie.tz=lt.z,ie.ty=lt.y+1.35,tn.root.visible=ye==="playing",tn.root.position.set(lt.x,lt.y,lt.z),tn.root.rotation.y=lt.heading,pi=0,qi=0,ds=0,ei=0,fs=0,en=!1,oi.classList.remove("show"),oi.setAttribute("aria-hidden","true"),ai={key:"",pct:-1,weather:""},ia="",sa="",Ii="",js="",dr="",fa(),ye==="playing"&&Df(),Ss(!0),Ts(),_s=!0,ha(),Le("A fresh farm awaits",{sub:"Day 1 · clear skies and a pocketful of seeds.",icon:"leaf",tone:"gold"})}const vh=[];function Pf(){if(en||ye!=="playing")return;en=!0,lt.vx=0,lt.vz=0,lt.speed=0,to(),Es(null);const i=q.time%24;gn($x,i>=19||i<5?"Sweet dreams…":"A cozy nap until morning…"),oi.classList.add("show"),oi.setAttribute("aria-hidden","false"),ue.uiOpen(),vh.push(setTimeout(()=>{if(ye!=="playing"){en=!1,oi.classList.remove("show"),oi.setAttribute("aria-hidden","true");return}l1()},1150)),vh.push(setTimeout(()=>{oi.classList.remove("show"),oi.setAttribute("aria-hidden","true"),en=!1,ye==="playing"&&(Le(`Day ${q.day} · ${ff()}`,{sub:"A fresh morning. The farm is waking up.",icon:"sun",tone:"gold"}),Qr())},2350))}function l1(){q.day+=1,q.time=6.5,q.water=Zi();for(const i of le.plots)if(i.crop&&i.progress<1){i.moisture=Math.min(1,Math.max(i.moisture,.35)+.45);const t=i.progress;i.progress=Math.min(1,i.progress+.12),t<1&&i.progress>=1&&Uf(i,!0)}q.daily={till:0,sow:0,water:0,harvest:0},q.quests=ta(q.day),ai={key:"",pct:-1,weather:""},Ss(!0),fa(),Ts(),ue.uiOpen()}const ie={yaw:0,pitch:.3,dist:8.4,tx:lt.x,ty:1.35,tz:lt.z},_h={t:0};function Lf(i,t=!1){const e=t?1:1-Math.exp(-10*i);ie.tx+=(lt.x-ie.tx)*e,ie.tz+=(lt.z-ie.tz)*e,ie.ty+=(lt.y+1.35-ie.ty)*e;const n=Math.cos(ie.pitch),s=Math.sin(ie.pitch),r=ie.tx+Math.sin(ie.yaw)*n*ie.dist,o=ie.tz+Math.cos(ie.yaw)*n*ie.dist;let a=ie.ty+s*ie.dist;const c=le.heightAt(r,o)+.5;a<c&&(a=c),Kn.position.set(r,a,o),Kn.lookAt(ie.tx,ie.ty,ie.tz)}function Df(){ie.tx=lt.x,ie.tz=lt.z,ie.ty=lt.y+1.35,Lf(0,!0)}function If(i){_h.t+=i;const t=_h.t,e=-3.1+Math.sin(t*.07)*.45,n=-2.2+Math.cos(t*.06)*.35;Kn.position.set(1.7+Math.sin(t*.11)*.9,6.7+Math.sin(t*.19)*.2,21.6+Math.cos(t*.09)*.7),Kn.lookAt(e,1.55,n)}function u1(i){if(q.time+=i*xx,q.time>=24){q.time=24,sl(),Pf();return}sl()}function Uf(i,t=!1){t||(le.burst("magic",i.x,1.25,i.z,{n:10,spread:1}),Le(`${dn[i.crop].name} is ready!`,{sub:Cn("Head over and press E to harvest it.","Head over and tap the action button to harvest it."),icon:i.crop,tone:"gold"}),Hn())}function h1(i){for(const t of le.plots)if(t.moisture>0&&(t.moisture=Math.max(0,t.moisture-i/78)),t.crop&&t.progress<1&&t.moisture>.05){const e=t.progress;t.progress=Math.min(1,t.progress+i/dn[t.crop].growTime),e<1&&t.progress>=1&&Uf(t)}}function f1(){let i=0,t=0;(je.has("KeyD")||je.has("ArrowRight"))&&(i+=1),(je.has("KeyA")||je.has("ArrowLeft"))&&(i-=1),(je.has("KeyW")||je.has("ArrowUp"))&&(t+=1),(je.has("KeyS")||je.has("ArrowDown"))&&(t-=1),De.active&&(i+=De.x,t-=De.y),i+=Ai.x,t-=Ai.y;const e=Math.hypot(i,t);return e>1&&(i/=e,t/=e),{ix:i,iz:t,mag:Math.min(1,e)}}function d1(i,t,e){const n=tn,s=lt.speed||0,r=s>.25,o=r?Dn(s/4,0,1.12)*(.78+e*.32):0;ei=jc(ei,o,11,i),r&&(fs+=i*(7.8+e*3.3));const a=Math.sin(fs)*ei;n.legs[0].rotation.x=a*.72,n.legs[1].rotation.x=-a*.72;const c=pi>0?Math.sin((1-pi/uf)*Math.PI):0;n.armL.rotation.x=.05-a*.58+c*.5,n.armL.rotation.z=.09;const l=q.tool==="water"?.85:2.1;n.armR.rotation.x=-.24+a*.5-c*l,n.armR.rotation.z=-.07-(q.tool==="water"?c*.22:0),n.visual.position.y=Math.abs(Math.sin(fs))*.055*ei+Math.sin(t*1.5)*.008*(1-Math.min(1,ei*2)),n.visual.rotation.x=.085*e*Math.min(1,ei)+c*.07,n.visual.rotation.z=Math.sin(fs)*.028*ei;const u=1-Math.min(1,ei*2.2);n.head.rotation.y=Math.sin(t*.55)*.13*u+Math.sin(t*.27)*.05,n.head.rotation.x=c*.14-.02,n.torso.rotation.y=a*.1,n.torso.rotation.z=Math.sin(fs)*.02*ei}function p1(i){qi=Math.max(0,qi-i),qi<.001&&(qi=0),pi=Math.max(0,pi-i),lt.faceTimer=Math.max(0,lt.faceTimer-i);const{ix:t,iz:e,mag:n}=f1(),s=n>.55&&(je.has("ShiftLeft")||je.has("ShiftRight")||Ai.run),r=(s?6.5:4)*Sx(),o=Math.sin(ie.yaw),a=Math.cos(ie.yaw),c=-o*e+a*t,l=-a*e-o*t;lt.vx=jc(lt.vx,c*r,n>.04?13:16,i),lt.vz=jc(lt.vz,l*r,n>.04?13:16,i),Math.abs(lt.vx)<.01&&Math.abs(lt.vz)<.01&&(lt.vx=0,lt.vz=0);const u=lt.x,h=lt.z;lt.x+=lt.vx*i,lt.z+=lt.vz*i,le.resolve(lt,.42);const f=lt.x-u,d=lt.z-h,m=i>0?Math.hypot(f,d)/i:0;lt.y=le.heightAt(lt.x,lt.z),lt.speed=m,n>.08&&m>.25?(lt.faceTimer=0,lt.heading+=rh(lt.heading,Math.atan2(c,l))*(1-Math.exp(-13*i))):lt.faceTimer>0&&(lt.heading+=rh(lt.heading,lt.faceYaw)*(1-Math.exp(-11*i)));const v=s?1.8:1.32;if(m>.6){if(ds+=m*i,ds>=v){ds-=v;const p=le.surfaceAt(lt.x,lt.z);ue.footstep(p,s),s&&p!=="wood"&&p!=="sand"&&le.burst("dust",lt.x,.08,lt.z,{n:1,spread:.28})}}else ds=Math.min(ds,v*.45);tn.root.position.set(lt.x,lt.y,lt.z),tn.root.rotation.y=lt.heading;const g=Dn((m-4)/2.5,0,1);d1(i,performance.now()/1e3,g)}function Ul(){if(ye!=="title")return;ye="playing";try{ue.setEnabled(!!q.settings.sound),ue.setMusicEnabled(!!q.settings.music),ue.start().catch(()=>{})}catch{}ue.resume(),ue.uiOpen(),Cl.classList.add("hidden"),pf.classList.remove("hidden"),In.classList.add("hidden"),En.classList.add("hidden");const i=Ff||window.innerWidth<=760||window.innerHeight<=560;gf.classList.toggle("collapsed",i),nl.setAttribute("aria-expanded",String(!i)),oi.classList.remove("show"),oi.setAttribute("aria-hidden","true"),en=!1,lt.x=q.player.x,lt.z=q.player.z,le.resolve(lt,.42),lt.vx=0,lt.vz=0,lt.speed=0,lt.faceTimer=0,lt.y=le.heightAt(lt.x,lt.z),lt.heading=Math.PI,ie.yaw=0,ie.pitch=.3,ie.dist=8.4,tn.root.visible=!0,Rl(),pi=0,qi=0,ds=0,ei=0,fs=0,ai={key:"",pct:-1,weather:""},Ii="",ia="",sa="",js="",dr="",Df(),Ss(!0),fa(),Qr();const t=_s;Ts(),Le(t?"Welcome back to ReFarm":"Welcome to ReFarm",{sub:t?`Day ${q.day} · ${q.coins} coins in your pocket`:"Start by tilling a wild bed with your hoe.",icon:"leaf",tone:"gold"})}function m1(){ye==="playing"&&(q.player.x=lt.x,q.player.z=lt.z,Ui(En,!1),Ui(In,!1),Ts(),ye="title",pf.classList.add("hidden"),Cl.classList.remove("hidden"),to(),Es(null),tn.root.visible=!1,je.clear(),vr(),ue.uiClick(),ha(),ai={key:"",pct:-1,weather:""},Ss(!0))}const je=new Set;window.addEventListener("keydown",i=>{const t=i.target&&i.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;if(i.code==="Escape"){ye==="playing"&&!en&&(!En.classList.contains("hidden")||!In.classList.contains("hidden")?Af():oa(),i.preventDefault());return}if(ye==="title"){(i.code==="Enter"||i.code==="Space")&&(i.preventDefault(),Ul());return}if(ye!=="playing"||en||!En.classList.contains("hidden")||!In.classList.contains("hidden"))return;(i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="Space"||i.code==="Tab")&&i.preventDefault();const e=/^(?:Digit|Numpad)([1-5])$/.exec(i.code);if(e){Il(ms[Number(e[1])-1]),i.preventDefault();return}if(i.code==="KeyE"||i.code==="Enter"){i.repeat||Dl(),i.preventDefault();return}if(i.code==="KeyQ"||i.code==="Tab"){i.repeat||rl(i.shiftKey?-1:1),i.preventDefault();return}if(i.code==="KeyP"||i.code==="KeyM"){i.repeat||oa(),i.preventDefault();return}je.add(i.code)});window.addEventListener("keyup",i=>{je.delete(i.code)});const De={active:!1,id:null,x:0,y:0,cx:0,cy:0,max:32};function Nf(i){let t=i.clientX-De.cx,e=i.clientY-De.cy;const n=Math.hypot(t,e);n>De.max&&(t*=De.max/n,e*=De.max/n),il.style.transform=`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px)`,De.x=t/De.max,De.y=e/De.max}function vr(){De.active=!1,De.id=null,De.x=0,De.y=0,il&&(il.style.transform="translate(0px, 0px)"),ea&&ea.classList.remove("active")}vs.addEventListener("pointerdown",i=>{if(ye!=="playing"||ws())return;i.preventDefault(),i.stopPropagation();try{vs.setPointerCapture(i.pointerId)}catch{}const t=vs.getBoundingClientRect();De.active=!0,De.id=i.pointerId,De.cx=t.left+t.width/2,De.cy=t.top+t.height/2,De.max=Math.max(20,t.width*.31),ea.classList.add("active"),Nf(i)});vs.addEventListener("pointermove",i=>{!De.active||i.pointerId!==De.id||(i.preventDefault(),Nf(i))});function Nl(i){De.active&&i.pointerId===De.id&&vr()}vs.addEventListener("pointerup",Nl);vs.addEventListener("pointercancel",Nl);vs.addEventListener("lostpointercapture",Nl);const Pn=new Map;let ni=null,Ji=null;function Fl(){const i=Array.from(Pn.values());return i.length<2?1:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1}function Ol(i){if(Pn.has(i.pointerId))if(Pn.delete(i.pointerId),Pn.size===1){const t=Pn.entries().next().value;ni={id:t[0],x:t[1].x,y:t[1].y},Ji=null}else Pn.size===0?(ni=null,Ji=null,Wn.classList.remove("dragging")):Ji=Fl()}Wn.addEventListener("pointerdown",i=>{if(!(ye!=="playing"||ws())&&!(i.pointerType==="mouse"&&i.button!==0)){try{Wn.setPointerCapture(i.pointerId)}catch{}Pn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Pn.size===1?(ni={id:i.pointerId,x:i.clientX,y:i.clientY},Wn.classList.add("dragging")):Pn.size===2&&(ni=null,Ji=Fl())}});Wn.addEventListener("pointermove",i=>{const t=Pn.get(i.pointerId);if(t){if(t.x=i.clientX,t.y=i.clientY,Pn.size===1&&ni&&ni.id===i.pointerId){const e=i.clientX-ni.x,n=i.clientY-ni.y;ni.x=i.clientX,ni.y=i.clientY,ie.yaw-=e*.0048,ie.pitch=Dn(ie.pitch+n*.0036,.06,.92)}else if(Pn.size===2&&Ji){const e=Fl();ie.dist=Dn(ie.dist*(Ji/e),4.6,13),Ji=e}}});Wn.addEventListener("pointerup",Ol);Wn.addEventListener("pointercancel",Ol);Wn.addEventListener("lostpointercapture",i=>{Pn.has(i.pointerId)&&Ol(i)});Wn.addEventListener("wheel",i=>{ye!=="playing"||ws()||(i.preventDefault(),ie.dist=Dn(ie.dist+i.deltaY*.0045,4.6,13))},{passive:!1});Wn.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("blur",()=>{je.clear(),vr(),Pn.clear(),ni=null,Ji=null,Wn.classList.remove("dragging")});const Fo={};function g1(){Ai.x=0,Ai.y=0,Ai.run=!1;const i=navigator.getGamepads?navigator.getGamepads():null;let t=null;if(i){for(let p=0;p<i.length;p++)if(i[p]&&i[p].connected){t=i[p];break}}if(!t){for(const p in Fo)Fo[p]=!1;return}const e=p=>!!(t.buttons[p]&&t.buttons[p].pressed),n=p=>{const w=e(p),S=!!Fo[p];return Fo[p]=w,w&&!S},s=p=>{const w=Math.abs(p||0);return w<.2?0:Math.sign(p)*((w-.2)/.8)},r=n(0),o=n(1),a=n(4),c=n(5),l=n(9),u=n(12),h=n(13),f=n(14),d=n(15);if(ye==="title"){(r||l)&&Ul();return}if(ye!=="playing"||en)return;const m=In.classList.contains("hidden")?En.classList.contains("hidden")?null:En:In;if(m){if(o||l){Af();return}const p=fr("button:not([disabled])",m).filter(R=>R.getClientRects().length>0),w=p.filter(R=>!R.classList.contains("modal-close")),S=w.length?w:p;if(!S.length)return;let _=S.indexOf(document.activeElement);const T=(h||d?1:0)-(u||f?1:0);if(T){const R=_<0?T>0?0:S.length-1:(_+T+S.length)%S.length;S[R].focus(),ue.uiClick();return}if(r){const R=S[_>=0?_:0];R&&(R.click(),requestAnimationFrame(()=>{if(!m.classList.contains("hidden")&&!m.contains(document.activeElement)){const C=fr("button:not([disabled])",m).filter(L=>L.getClientRects().length>0&&!L.classList.contains("modal-close"));C[0]&&C[0].focus()}}))}return}r&&Dl(),(o||l)&&oa(),a&&rl(-1),c&&rl(1);let v=t.axes[0]||0,g=t.axes[1]||0;e(14)?v=-1:e(15)&&(v=1),e(12)?g=-1:e(13)&&(g=1),Ai.x=s(v),Ai.y=s(g),Ai.run=e(7)||e(6)||e(10)||e(11)}const Ff=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),v1=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);(Ff||navigator.maxTouchPoints>0&&!v1)&&document.body.classList.add("touch-ui");window.addEventListener("touchstart",()=>{document.body.classList.contains("touch-ui")||document.body.classList.add("touch-ui")},{passive:!0,once:!0});function _1(){ye!=="playing"||en||(li.classList.contains("armed")?(clearTimeout(nr),Ui(In,!1),c1()):(li.classList.add("armed"),li.innerHTML=`${hn("reset")} ${Cn("Click again to reset","Tap again to reset")}`,clearTimeout(nr),nr=setTimeout(()=>{li.classList.remove("armed"),li.innerHTML=`${hn("reset")} Reset farm`},3e3),ue.uiClick()))}function x1(i){if(!["auto","high","low"].includes(i))return;q.settings.quality=i,Cf(i),Ef(),ue.uiClick(),fn();const t={auto:`Graphics: ${Ri.label}`,high:"Graphics: High",low:"Graphics: Lite"},e={auto:"Balanced automatically for this device.",high:"Shadows and crisp pixels enabled.",low:"Lighter effects for smoother play."};Le(t[i],{sub:e[i],icon:"sparkle"})}Vt("#btn-start").addEventListener("click",()=>Ul());fr("#hotbar .slot").forEach(i=>i.addEventListener("click",()=>{ye==="playing"&&!ws()&&Il(i.dataset.slot)}));Vo.addEventListener("click",()=>Dl());el.addEventListener("click",()=>{q.settings.sound=!q.settings.sound,Jr(),q.settings.sound&&ue.uiClick(),fn()});Lx.addEventListener("click",()=>{ye==="playing"&&!en&&oa()});nl.addEventListener("click",()=>{const i=gf.classList.toggle("collapsed");nl.setAttribute("aria-expanded",String(!i)),ue.uiClick()});fr("[data-close]").forEach(i=>i.addEventListener("click",()=>Ui(document.getElementById(i.dataset.close),!0)));[En,In].forEach(i=>i.addEventListener("pointerdown",t=>{t.target===i&&Ui(i,!0)}));Yx.addEventListener("click",()=>Ui(In,!0));qx.addEventListener("click",()=>m1());li.addEventListener("click",_1);_f.addEventListener("click",()=>{q.settings.sound=!q.settings.sound,Jr(),q.settings.sound&&ue.uiClick(),fn()});xf.addEventListener("click",()=>{q.settings.music=!q.settings.music,Jr(),ue.uiClick(),fn()});yf.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("button[data-quality]"):null;t&&x1(t.dataset.quality)});vf.addEventListener("click",()=>{ye==="playing"&&!en&&o1()});En.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-buy-seed]");if(e){s1(e.dataset.buySeed);return}const n=t.closest("[data-buy-upgrade]");n&&r1(n.dataset.buyUpgrade)});window.addEventListener("resize",Rf);window.addEventListener("orientationchange",()=>setTimeout(Rf,120));window.addEventListener("pagehide",()=>{ye==="playing"&&Ts()});document.addEventListener("visibilitychange",()=>{document.hidden&&(je.clear(),vr(),ye==="playing"&&Ts())});Wn.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("ReFarm: WebGL context lost")},!1);let Dr=0,Oo=0;function Of(i){requestAnimationFrame(Of),Dr||(Dr=i);const t=(i-Dr)/1e3;if(Dr=i,document.hidden)return;const e=Math.min(.05,Math.max(1e-4,t));if(g1(),ye==="title"||ye==="loading"){Oo+=e,If(e),Ss(),le.update(e,Oo,{}),nn.render(Yr,Kn);return}const n=ws(),s=n?0:e;n?(lt.vx=0,lt.vz=0,lt.speed=0,pi>0&&(pi=Math.max(0,pi-e))):(Oo+=e,u1(e),en||(h1(e),p1(e))),Lf(e),!n&&!en?(Qr(),ic+=e,ic>.8&&(ic=0,Hn()),Wo+=e,Pl&&Wo>.8&&(Wo=0,Ts())):(to(),Es(null)),Ss(),le.update(s,Oo,{x:lt.x,z:lt.z}),ue.update(n?0:e,{hour:(q.time%24+24)%24,pondDist:Math.hypot(lt.x-fe.POND.x,lt.z-fe.POND.z)}),nn.render(Yr,Kn)}Kx(Or?Or.state:null);Cf(q.settings.quality);lt.x=q.player.x;lt.z=q.player.z;le.resolve(lt,.42);lt.y=le.heightAt(lt.x,lt.z);tn.root.position.set(lt.x,lt.y,lt.z);tn.root.rotation.y=lt.heading;tn.root.visible=!1;Rl();fa();ha();Ss(!0);If(0);nn.render(Yr,Kn);ye="title";Dr=0;requestAnimationFrame(Of);requestAnimationFrame(()=>{requestAnimationFrame(()=>{$s&&$s.classList.add("done"),Cl.classList.remove("hidden"),setTimeout(()=>{$s&&$s.parentNode&&$s.parentNode.removeChild($s)},900)})});
