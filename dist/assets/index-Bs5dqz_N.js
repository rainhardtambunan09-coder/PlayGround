(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ul="180",id=0,$l=1,sd=2,Uh=1,Nh=2,Ni=3,Bi=0,Rn=1,Xe=2,ts=0,cr=1,Ko=2,Yl=3,Zl=4,rd=5,vs=100,od=101,ad=102,cd=103,ld=104,ud=200,hd=201,fd=202,dd=203,lc=204,uc=205,pd=206,md=207,gd=208,xd=209,vd=210,_d=211,yd=212,Md=213,Sd=214,hc=0,fc=1,dc=2,hr=3,pc=4,mc=5,gc=6,xc=7,hl=0,wd=1,bd=2,es=0,Ed=1,Td=2,Ad=3,Fh=4,Cd=5,Rd=6,Pd=7,zh=300,fr=301,dr=302,Jo=303,vc=304,da=306,pr=1e3,en=1001,_c=1002,Xn=1003,Ld=1004,ro=1005,Jn=1006,ya=1007,ji=1008,bi=1009,Oh=1010,Bh=1011,Xr=1012,fl=1013,Cs=1014,_i=1015,to=1016,dl=1017,pl=1018,qr=1020,kh=35902,Gh=35899,Hh=1021,Vh=1022,oi=1023,$r=1026,Yr=1027,ml=1028,gl=1029,Wh=1030,xl=1031,vl=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,yc=35840,Mc=35841,Sc=35842,wc=35843,bc=36196,Ec=37492,Tc=37496,Ac=37808,Cc=37809,Rc=37810,Pc=37811,Lc=37812,Dc=37813,Ic=37814,Uc=37815,Nc=37816,Fc=37817,zc=37818,Oc=37819,Bc=37820,kc=37821,Gc=36492,Hc=36494,Vc=36495,Wc=36283,Xc=36284,qc=36285,$c=36286,Dd=3200,Id=3201,_l=0,Ud=1,Ki="",mn="srgb",mr="srgb-linear",jo="linear",Pe="srgb",Os=7680,Kl=519,Nd=512,Fd=513,zd=514,Xh=515,Od=516,Bd=517,kd=518,Gd=519,Yc=35044,Jl=35048,jl="300 es",yi=2e3,Qo=2001;class Mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ma=Math.PI/180,Zc=180/Math.PI;function zi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function Sa(i,t,e){return(1-e)*i+e*t}function gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ci{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==m){let g=1-a;const p=c*f+l*d+u*m+h*x,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const E=Math.sqrt(w),C=Math.atan2(E,p*b);g=Math.sin(g*C)/E,a=Math.sin(a*C)/E}const v=a*b;if(c=c*g+f*v,l=l*g+d*v,u=u*g+m*v,h=h*g+x*v,g===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-a*d,t[e+2]=l*m+u*d+a*f-c*h,t[e+3]=u*m-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new D,Ql=new ci;class he{constructor(t,e,n,s,r,o,a,c,l){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],w=s[4],v=s[7],E=s[2],C=s[5],A=s[8];return r[0]=o*x+a*b+c*E,r[3]=o*g+a*w+c*C,r[6]=o*p+a*v+c*A,r[1]=l*x+u*b+h*E,r[4]=l*g+u*w+h*C,r[7]=l*p+u*v+h*A,r[2]=f*x+d*b+m*E,r[5]=f*g+d*w+m*C,r[8]=f*p+d*v+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ba=new he;function qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=ta("canvas");return i.style.display="block",i}const tu={};function Zr(i){i in tu||(tu[i]=!0,console.warn(i))}function Wd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const eu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){const i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:jo,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const Te=Xd();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bs;class qd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=ta("canvas")),Bs.width=t.width,Bs.height=t.height;const s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ta("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $d=0;class yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ea(s[o].image)):r.push(Ea(s[o]))}else r=Ea(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const Ta=new D;class vn extends Mr{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=en,s=en,r=Jn,o=ji,a=oi,c=bi,l=vn.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=zi(),this.name="",this.source=new yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case en:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case en:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=zh;vn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,v=(d+1)/2,E=(p+1)/2,C=(u+f)/4,A=(h+x)/4,R=(m+g)/4;return w>v&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=A/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=R/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=R/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-x)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zd extends Mr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new vn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new yl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends Zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $h extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Is{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),ao.subVectors(this.max,Ar),ks.subVectors(t.a,Ar),Gs.subVectors(t.b,Ar),Hs.subVectors(t.c,Ar),Hi.subVectors(Gs,ks),Vi.subVectors(Hs,Gs),cs.subVectors(ks,Hs);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return!Aa(e,ks,Gs,Hs,ao)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,ks,Gs,Hs,ao))?!1:(co.crossVectors(Hi,Vi),e=[co.x,co.y,co.z],Aa(e,ks,Gs,Hs,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pi=[new D,new D,new D,new D,new D,new D,new D,new D],ei=new D,oo=new Is,ks=new D,Gs=new D,Hs=new D,Hi=new D,Vi=new D,cs=new D,Ar=new D,ao=new D,co=new D,ls=new D;function Aa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);const a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Jd=new Is,Cr=new D,Ca=new D;class Sr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Jd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);const e=Cr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Ca)),this.expandByPoint(Cr.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Li=new D,Ra=new D,lo=new D,Wi=new D,Pa=new D,uo=new D,La=new D;class Yh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ra.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Ra);const r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=Wi.dot(this.direction),c=-Wi.dot(lo),l=Wi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ra).addScaledVector(lo,f),d}intersectSphere(t,e){Li.subVectors(t.center,this.origin);const n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){Pa.subVectors(e,t),uo.subVectors(n,t),La.crossVectors(Pa,uo);let o=this.direction.dot(La),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);const c=a*this.direction.dot(uo.crossVectors(Wi,uo));if(c<0)return null;const l=a*this.direction.dot(Pa.cross(Wi));if(l<0||c+l>o)return null;const u=-a*Wi.dot(La);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,m,x,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,m=l*u,x=l*h;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,m=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,x=a*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Qd)}lookAt(t,e,n){const s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Xi.crossVectors(n,kn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Xi.crossVectors(n,kn)),Xi.normalize(),ho.crossVectors(kn,Xi),s[0]=Xi.x,s[4]=ho.x,s[8]=kn.x,s[1]=Xi.y,s[5]=ho.y,s[9]=kn.y,s[2]=Xi.z,s[6]=ho.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],w=n[7],v=n[11],E=n[15],C=s[0],A=s[4],R=s[8],S=s[12],M=s[1],I=s[5],H=s[9],Y=s[13],K=s[2],j=s[6],nt=s[10],it=s[14],J=s[3],yt=s[7],At=s[11],Ot=s[15];return r[0]=o*C+a*M+c*K+l*J,r[4]=o*A+a*I+c*j+l*yt,r[8]=o*R+a*H+c*nt+l*At,r[12]=o*S+a*Y+c*it+l*Ot,r[1]=u*C+h*M+f*K+d*J,r[5]=u*A+h*I+f*j+d*yt,r[9]=u*R+h*H+f*nt+d*At,r[13]=u*S+h*Y+f*it+d*Ot,r[2]=m*C+x*M+g*K+p*J,r[6]=m*A+x*I+g*j+p*yt,r[10]=m*R+x*H+g*nt+p*At,r[14]=m*S+x*Y+g*it+p*Ot,r[3]=b*C+w*M+v*K+E*J,r[7]=b*A+w*I+v*j+E*yt,r[11]=b*R+w*H+v*nt+E*At,r[15]=b*S+w*Y+v*it+E*Ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=h*g*l-x*f*l+x*c*d-a*g*d-h*c*p+a*f*p,w=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,v=u*x*l-m*h*l+m*a*d-o*x*d-u*a*p+o*h*p,E=m*h*c-u*x*c-m*a*f+o*x*f+u*a*g-o*h*g,C=e*b+n*w+s*v+r*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=b*A,t[1]=(x*f*r-h*g*r-x*s*d+n*g*d+h*s*p-n*f*p)*A,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*A,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*A,t[4]=w*A,t[5]=(u*g*r-m*f*r+m*s*d-e*g*d-u*s*p+e*f*p)*A,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*A,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=v*A,t[9]=(m*h*r-u*x*r-m*n*d+e*x*d+u*n*p-e*h*p)*A,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*A,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*A,t[12]=E*A,t[13]=(u*x*s-m*h*s+m*n*f-e*x*f-u*n*g+e*h*g)*A,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,b=c*l,w=c*u,v=c*h,E=n.x,C=n.y,A=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+v)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(d-v)*C,s[5]=(1-(f+p))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(m+w)*A,s[9]=(g-b)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Vs.set(s[0],s[1],s[2]).length();const o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);const l=1/r,u=1/o,h=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===yi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===yi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Vs=new D,ni=new Me,jd=new D(0,0,0),Qd=new D(1,1,1),Xi=new D,ho=new D,kn=new D,iu=new Me,su=new ci;class In{constructor(t=0,e=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let t0=0;const ru=new D,Ws=new ci,Di=new Me,fo=new D,Rr=new D,e0=new D,n0=new ci,ou=new D(1,0,0),au=new D(0,1,0),cu=new D(0,0,1),lu={type:"added"},i0={type:"removed"},Xs={type:"childadded",child:null},Da={type:"childremoved",child:null};class Ye extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new D,e=new In,n=new ci,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new he}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Rr,fo,this.up):Di.lookAt(fo,Rr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Di),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new D(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new D,Ii=new D,Ia=new D,Ui=new D,qs=new D,$s=new D,uu=new D,Ua=new D,Na=new D,Fa=new D,za=new De,Oa=new De,Ba=new De;class Kn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ii.subVectors(n,e),Ia.subVectors(t,e);const o=ii.dot(ii),a=ii.dot(Ii),c=ii.dot(Ia),l=Ii.dot(Ii),u=Ii.dot(Ia),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return za.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),za.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,n),Ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(Oa,r.y),o.addScaledVector(Ba,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ii.subVectors(t,e),ii.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;qs.subVectors(s,n),$s.subVectors(r,n),Ua.subVectors(t,n);const c=qs.dot(Ua),l=$s.dot(Ua);if(c<=0&&l<=0)return e.copy(n);Na.subVectors(t,s);const u=qs.dot(Na),h=$s.dot(Na);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(qs,o);Fa.subVectors(t,r);const d=qs.dot(Fa),m=$s.dot(Fa);if(m>=0&&d<=m)return e.copy(r);const x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector($s,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return uu.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(uu,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(qs,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},po={h:0,s:0,l:0};function ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Hd(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ka(o,r,t+1/3),this.g=ka(o,r,t),this.b=ka(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Te.workingToColorSpace(pn.copy(this),t),Math.round(xe(pn.r*255,0,255))*65536+Math.round(xe(pn.g*255,0,255))*256+Math.round(xe(pn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=mn){Te.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(po);const n=Sa(qi.h,po.h,e),s=Sa(qi.s,po.s,e),r=Sa(qi.l,po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Pt;Pt.NAMES=Kh;let s0=0;class rs extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=cr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=uc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lc&&(n.blendSrc=this.blendSrc),this.blendDst!==uc&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fi extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new D,mo=new wt;let r0=0;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}}class Jh extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jh extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ie extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let o0=0;const Zn=new Me,Ga=new Ye,Ys=new D,Gn=new Is,Pr=new Is,tn=new D;class qe extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?jh:Jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Gn.min,Pr.min),Gn.expandByPoint(tn),tn.addVectors(Gn.max,Pr.max),Gn.expandByPoint(tn)):(Gn.expandByPoint(Pr.min),Gn.expandByPoint(Pr.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(t,l),tn.add(Ys)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;const l=new D,u=new D,h=new D,f=new wt,d=new wt,m=new wt,x=new D,g=new D;function p(R,S,M){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),a[R].add(x),a[S].add(x),a[M].add(x),c[R].add(g),c[S].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,S=b.length;R<S;++R){const M=b[R],I=M.start,H=M.count;for(let Y=I,K=I+H;Y<K;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const w=new D,v=new D,E=new D,C=new D;function A(R){E.fromBufferAttribute(s,R),C.copy(E);const S=a[R];w.copy(S),w.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(C,S);const I=v.dot(c[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,I)}for(let R=0,S=b.length;R<S;++R){const M=b[R],I=M.start,H=M.count;for(let Y=I,K=I+H;Y<K;Y+=3)A(t.getX(Y+0)),A(t.getX(Y+1)),A(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new We(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hu=new Me,us=new Yh,go=new Sr,fu=new D,xo=new D,vo=new D,_o=new D,Ha=new D,yo=new D,du=new D,Mo=new D;class Tt extends Ye{constructor(t=new qe,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Ha.fromBufferAttribute(h,t),o?yo.addScaledVector(Ha,u):yo.addScaledVector(Ha.sub(e),u))}e.add(yo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(go.containsPoint(us.origin)===!1&&(us.intersectSphere(go,fu)===null||us.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),us.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,E=w;v<E;v+=3){const C=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=So(this,p,t,n,l,u,h,C,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=a.getX(g),w=a.getX(g+1),v=a.getX(g+2);s=So(this,o,t,n,l,u,h,b,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,E=w;v<E;v+=3){const C=v,A=v+1,R=v+2;s=So(this,p,t,n,l,u,h,C,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=g,w=g+1,v=g+2;s=So(this,o,t,n,l,u,h,b,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function a0(i,t,e,n,s,r,o,a){let c;if(t.side===Rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Bi,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Mo);return l<e.near||l>e.far?null:{distance:l,point:Mo.clone(),object:i}}function So(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,xo),i.getVertexPosition(c,vo),i.getVertexPosition(l,_o);const u=a0(i,t,e,n,xo,vo,_o,du);if(u){const h=new D;Kn.getBarycoord(du,xo,vo,_o,h),s&&(u.uv=Kn.getInterpolatedAttribute(s,a,c,l,h,new wt)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,a,c,l,h,new wt)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};Kn.getNormal(xo,vo,_o,f.normal),u.face=f,u.barycoord=h}return u}class gn extends qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(h,2));function m(x,g,p,b,w,v,E,C,A,R,S){const M=v/A,I=E/R,H=v/2,Y=E/2,K=C/2,j=A+1,nt=R+1;let it=0,J=0;const yt=new D;for(let At=0;At<nt;At++){const Ot=At*I-Y;for(let ee=0;ee<j;ee++){const pe=ee*M-H;yt[x]=pe*b,yt[g]=Ot*w,yt[p]=K,l.push(yt.x,yt.y,yt.z),yt[x]=0,yt[g]=0,yt[p]=C>0?1:-1,u.push(yt.x,yt.y,yt.z),h.push(ee/A),h.push(1-At/R),it+=1}}for(let At=0;At<R;At++)for(let Ot=0;Ot<A;Ot++){const ee=f+Ot+j*At,pe=f+Ot+j*(At+1),_e=f+(Ot+1)+j*(At+1),me=f+(Ot+1)+j*At;c.push(ee,pe,me),c.push(pe,_e,me),J+=6}a.addGroup(d,J,S),d+=J,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){const t={};for(let e=0;e<i.length;e++){const n=gr(i[e]);for(const s in n)t[s]=n[s]}return t}function c0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const l0={clone:gr,merge:bn};var u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ei extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class tf extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new D,pu=new wt,mu=new wt;class Vn extends tf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,pu,mu),e.subVectors(mu,pu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zs=-90,Ks=1;class f0 extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(Zs,Ks,t,e);s.layers=this.layers,this.add(s);const r=new Vn(Zs,Ks,t,e);r.layers=this.layers,this.add(r);const o=new Vn(Zs,Ks,t,e);o.layers=this.layers,this.add(o);const a=new Vn(Zs,Ks,t,e);a.layers=this.layers,this.add(a);const c=new Vn(Zs,Ks,t,e);c.layers=this.layers,this.add(c);const l=new Vn(Zs,Ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ef extends vn{constructor(t=[],e=fr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class d0 extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ef(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:ts});r.uniforms.tEquirect.value=e;const o=new Tt(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=Jn),new f0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Fe extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ml{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new Ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class m0 extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class g0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wn=new D;class ea{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nf extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Js;const Lr=new D,js=new D,Qs=new D,tr=new wt,Dr=new wt,sf=new Me,wo=new D,Ir=new D,bo=new D,gu=new wt,Wa=new wt,xu=new wt;class x0 extends Ye{constructor(t=new nf){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new g0(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new ea(n,3,0,!1)),Js.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Js,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),sf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Eo(wo.set(-.5,-.5,0),Qs,o,js,s,r),Eo(Ir.set(.5,-.5,0),Qs,o,js,s,r),Eo(bo.set(.5,.5,0),Qs,o,js,s,r),gu.set(0,0),Wa.set(1,0),xu.set(1,1);let a=t.ray.intersectTriangle(wo,Ir,bo,!1,Lr);if(a===null&&(Eo(Ir.set(-.5,.5,0),Qs,o,js,s,r),Wa.set(0,1),a=t.ray.intersectTriangle(wo,bo,Ir,!1,Lr),a===null))return;const c=t.ray.origin.distanceTo(Lr);c<t.near||c>t.far||e.push({distance:c,point:Lr.clone(),uv:Kn.getInterpolation(Lr,wo,Ir,bo,gu,Wa,xu,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Eo(i,t,e,n,s,r){tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Dr.x=r*tr.x-s*tr.y,Dr.y=s*tr.x+r*tr.y):Dr.copy(tr),i.copy(t),i.x+=Dr.x,i.y+=Dr.y,i.applyMatrix4(sf)}class v0 extends vn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Xn,u=Xn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vu extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const er=new Me,_u=new Me,To=[],yu=new Is,_0=new Me,Ur=new Tt,Nr=new Sr;class Ao extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),yu.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(yu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Nr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),_u.multiplyMatrices(n,er),Ur.matrixWorld=_u,Ur.raycast(t,To);for(let o=0,a=To.length;o<a;o++){const c=To[o];c.instanceId=r,c.object=this,e.push(c)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new v0(new Float32Array(s*this.count),s,this.count,ml,_i));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xa=new D,y0=new D,M0=new he;class gs{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Xa.subVectors(n,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||M0.getNormalMatrix(t),s=this.coplanarPoint(Xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new Sr,S0=new wt(.5,.5),Co=new D;class Sl{constructor(t=new gs,e=new gs,n=new gs,s=new gs,r=new gs,o=new gs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],w=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,d-u,p-m,E-b).normalize(),s[1].setComponents(l+o,d+u,p+m,E+b).normalize(),s[2].setComponents(l+a,d+h,p+x,E+w).normalize(),s[3].setComponents(l-a,d-h,p-x,E-w).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,p-g,E-v).normalize();else if(s[4].setComponents(l-c,d-f,p-g,E-v).normalize(),e===yi)s[5].setComponents(l+c,d+f,p+g,E+v).normalize();else if(e===Qo)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);const e=S0.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class na extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mu=new Me,Kc=new Yh,Ro=new Sr,Po=new D;class Jc extends Ye{constructor(t=new qe,e=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;Mu.copy(s).invert(),Kc.copy(t.ray).applyMatrix4(Mu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){const g=l.getX(m);Po.fromBufferAttribute(h,g),Su(Po,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Po.fromBufferAttribute(h,m),Su(Po,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Su(i,t,e,n,s,r,o){const a=Kc.distanceSqToPoint(i);if(a<e){const c=new D;Kc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class wl extends vn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rf extends vn{constructor(t,e,n=Cs,s,r,o,a=Xn,c=Xn,l,u=$r,h=1){if(u!==$r&&u!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class of extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class kr extends qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=n*2+r,x=s+1,g=new D,p=new D;for(let b=0;b<=m;b++){let w=0,v=0,E=0,C=0;if(b<=n){const S=b/n,M=S*Math.PI/2;v=-u-t*Math.cos(M),E=t*Math.sin(M),C=-t*Math.cos(M),w=S*h}else if(b<=n+r){const S=(b-n)/r;v=-u+S*e,E=t,C=0,w=h+S*f}else{const S=(b-n-r)/n,M=S*Math.PI/2;v=u+t*Math.sin(M),E=t*Math.cos(M),C=t*Math.sin(M),w=h+f+S*h}const A=Math.max(0,Math.min(1,w/d));let R=0;b===0?R=.5/s:b===m&&(R=-.5/s);for(let S=0;S<=s;S++){const M=S/s,I=M*Math.PI*2,H=Math.sin(I),Y=Math.cos(I);p.x=-E*Y,p.y=v,p.z=E*H,a.push(p.x,p.y,p.z),g.set(-E*Y,C,E*H),g.normalize(),c.push(g.x,g.y,g.z),l.push(M+R,A)}if(b>0){const S=(b-1)*x;for(let M=0;M<s;M++){const I=S+M,H=S+M+1,Y=b*x+M,K=b*x+M+1;o.push(I,H,Y),o.push(H,K,Y)}}}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xr extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,u=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ke extends qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ie(h,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2));function b(){const v=new D,E=new D;let C=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const S=[],M=R/r,I=M*(e-t)+t;for(let H=0;H<=s;H++){const Y=H/s,K=Y*c+a,j=Math.sin(K),nt=Math.cos(K);E.x=I*j,E.y=-M*n+g,E.z=I*nt,h.push(E.x,E.y,E.z),v.set(j,A,nt).normalize(),f.push(v.x,v.y,v.z),d.push(Y,1-M),S.push(m++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const M=x[S][R],I=x[S+1][R],H=x[S+1][R+1],Y=x[S][R+1];(t>0||S!==0)&&(u.push(M,I,Y),C+=3),(e>0||S!==r-1)&&(u.push(I,H,Y),C+=3)}l.addGroup(p,C,0),p+=C}function w(v){const E=m,C=new wt,A=new D;let R=0;const S=v===!0?t:e,M=v===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;const I=m;for(let H=0;H<=s;H++){const K=H/s*c+a,j=Math.cos(K),nt=Math.sin(K);A.x=S*nt,A.y=g*M,A.z=S*j,h.push(A.x,A.y,A.z),f.push(0,M,0),C.x=j*.5+.5,C.y=nt*.5*M+.5,d.push(C.x,C.y),m++}for(let H=0;H<s;H++){const Y=E+H,K=I+H;v===!0?u.push(K,K+1,Y):u.push(K+1,K,Y),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xi extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bl extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const w=new D,v=new D,E=new D;for(let C=0;C<e.length;C+=3)d(e[C+0],w),d(e[C+1],v),d(e[C+2],E),c(w,v,E,b)}function c(b,w,v,E){const C=E+1,A=[];for(let R=0;R<=C;R++){A[R]=[];const S=b.clone().lerp(v,R/C),M=w.clone().lerp(v,R/C),I=C-R;for(let H=0;H<=I;H++)H===0&&R===C?A[R][H]=S:A[R][H]=S.clone().lerp(M,H/I)}for(let R=0;R<C;R++)for(let S=0;S<2*(C-R)-1;S++){const M=Math.floor(S/2);S%2===0?(f(A[R][M+1]),f(A[R+1][M]),f(A[R][M])):(f(A[R][M+1]),f(A[R+1][M+1]),f(A[R+1][M]))}}function l(b){const w=new D;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(b),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function u(){const b=new D;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];const v=g(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;o.push(v,1-E)}m(),h()}function h(){for(let b=0;b<o.length;b+=6){const w=o[b+0],v=o[b+2],E=o[b+4],C=Math.max(w,v,E),A=Math.min(w,v,E);C>.9&&A<.1&&(w<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,w){const v=b*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function m(){const b=new D,w=new D,v=new D,E=new D,C=new wt,A=new wt,R=new wt;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),C.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),E.copy(b).add(w).add(v).divideScalar(3);const I=g(E);x(C,M+0,b,I),x(A,M+2,w,I),x(R,M+4,v,I)}}function x(b,w,v,E){E<0&&b.x===1&&(o[w]=b.x-1),v.x===0&&v.z===0&&(o[w]=E/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.vertices,t.indices,t.radius,t.details)}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,c=new Me;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class El extends Ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class w0 extends El{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Lo=new D,qa=new Tl,$a=new Tl,Ya=new Tl;class af extends Ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Lo.subVectors(s[0],s[1]).add(s[0]),l=Lo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),qa.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,x,g),$a.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,x,g),Ya.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),$a.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ya.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(qa.calc(c),$a.calc(c),Ya.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function b0(i,t){const e=1-i;return e*e*t}function E0(i,t){return 2*(1-i)*i*t}function T0(i,t){return i*i*t}function Gr(i,t,e,n){return b0(i,t)+E0(i,e)+T0(i,n)}function A0(i,t){const e=1-i;return e*e*e*t}function C0(i,t){const e=1-i;return 3*e*e*i*t}function R0(i,t){return 3*(1-i)*i*i*t}function P0(i,t){return i*i*i*t}function Hr(i,t,e,n,s){return A0(i,t)+C0(i,e)+R0(i,n)+P0(i,s)}class cf extends Ai{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class L0 extends Ai{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y),Hr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lf extends Ai{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D0 extends Ai{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uf extends Ai{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class I0 extends Ai{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hf extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(wu(a,c.x,l.x,u.x,h.x),wu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var jc=Object.freeze({__proto__:null,ArcCurve:w0,CatmullRomCurve3:af,CubicBezierCurve:cf,CubicBezierCurve3:L0,EllipseCurve:El,LineCurve:lf,LineCurve3:D0,QuadraticBezierCurve:uf,QuadraticBezierCurve3:I0,SplineCurve:hf});class U0 extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new jc[s.type]().fromJSON(s))}return this}}class bu extends U0{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new lf(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new uf(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new cf(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new hf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new El(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Al extends bu{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new bu().fromJSON(s))}return this}}function N0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ff(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=k0(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Kr(r,o,e,a,c,l,0),o}function ff(i,t,e,n,s){let r;if(s===J0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Eu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Eu(o/n|0,i[o],i[o+1],r);return r&&vr(r,r.next)&&(jr(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&X0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?z0(i,n,s,r):F0(i)){t.push(c.i,i.i,l.i),jr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=O0(Ps(i),t),Kr(i,t,e,n,s,r,2)):o===2&&B0(i,t,e,n,s,r):Kr(Ps(i),t,e,n,s,r,1);break}}}function F0(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&zr(s,a,r,c,o,l,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function z0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),p=Qc(d,m,t,e,n),b=Qc(x,g,t,e,n);let w=i.prevZ,v=i.nextZ;for(;w&&w.z>=p&&v&&v.z<=b;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&zr(a,u,c,h,l,f,w.x,w.y)&&Ve(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&zr(a,u,c,h,l,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&zr(a,u,c,h,l,f,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&zr(a,u,c,h,l,f,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function O0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!vr(n,s)&&pf(n,e,e.next,s)&&Jr(n,s)&&Jr(s,n)&&(t.push(n.i,e.i,s.i),jr(e),jr(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function B0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y0(o,a)){let c=mf(o,a);o=Ps(o,o.next),c=Ps(c,c.next),Kr(o,t,e,n,s,r,0),Kr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function k0(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ff(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push($0(l))}s.sort(G0);for(let r=0;r<s.length;r++)e=H0(s[r],e);return e}function G0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function H0(i,t){const e=V0(i,t);if(!e)return t;const n=mf(e,i);return Ps(n,n.next),Ps(e,e.next)}function V0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(vr(i,e))return e;do{if(vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&df(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Jr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&W0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function W0(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function X0(i,t,e,n){let s=i;do s.z===0&&(s.z=Qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,q0(s)}function q0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function df(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&df(i,t,e,n,s,r,o,a)}function Y0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Z0(i,t)&&(Jr(i,t)&&Jr(t,i)&&K0(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||vr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vr(i,t){return i.x===t.x&&i.y===t.y}function pf(i,t,e,n){const s=Io(Ve(i,t,e)),r=Io(Ve(i,t,n)),o=Io(Ve(e,n,i)),a=Io(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Do(i,e,t)||r===0&&Do(i,n,t)||o===0&&Do(e,i,n)||a===0&&Do(e,t,n))}function Do(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function Z0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function K0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mf(i,t){const e=tl(i.i,i.x,i.y),n=tl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(i,t,e,n){const s=tl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class j0{static triangulate(t,e,n=2){return N0(t,e,n)}}class sr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return sr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Tu(t),Au(n,t);let o=t.length;e.forEach(Tu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Au(n,e[c]);const a=j0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Tu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class pa extends qe{constructor(t=new Al([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Q0;let w,v=!1,E,C,A,R;p&&(w=p.getSpacedPoints(u),v=!0,f=!1,E=p.computeFrenetFrames(u,!1),C=new D,A=new D,R=new D),f||(g=0,d=0,m=0,x=0);const S=a.extractPoints(l);let M=S.shape;const I=S.holes;if(!sr.isClockWise(M)){M=M.reverse();for(let pt=0,ct=I.length;pt<ct;pt++){const ot=I[pt];sr.isClockWise(ot)&&(I[pt]=ot.reverse())}}function Y(pt){const ot=10000000000000001e-36;let st=pt[0];for(let bt=1;bt<=pt.length;bt++){const gt=bt%pt.length,Et=pt[gt],se=Et.x-st.x,ne=Et.y-st.y,T=se*se+ne*ne,_=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(st.x),Math.abs(st.y)),G=ot*_*_;if(T<=G){pt.splice(gt,1),bt--;continue}st=Et}}Y(M),I.forEach(Y);const K=I.length,j=M;for(let pt=0;pt<K;pt++){const ct=I[pt];M=M.concat(ct)}function nt(pt,ct,ot){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(ct,ot)}const it=M.length;function J(pt,ct,ot){let st,bt,gt;const Et=pt.x-ct.x,se=pt.y-ct.y,ne=ot.x-pt.x,T=ot.y-pt.y,_=Et*Et+se*se,G=Et*T-se*ne;if(Math.abs(G)>Number.EPSILON){const Z=Math.sqrt(_),rt=Math.sqrt(ne*ne+T*T),et=ct.x-se/Z,Ht=ct.y+Et/Z,xt=ot.x-T/rt,Nt=ot.y+ne/rt,qt=((xt-et)*T-(Nt-Ht)*ne)/(Et*T-se*ne);st=et+Et*qt-pt.x,bt=Ht+se*qt-pt.y;const mt=st*st+bt*bt;if(mt<=2)return new wt(st,bt);gt=Math.sqrt(mt/2)}else{let Z=!1;Et>Number.EPSILON?ne>Number.EPSILON&&(Z=!0):Et<-Number.EPSILON?ne<-Number.EPSILON&&(Z=!0):Math.sign(se)===Math.sign(T)&&(Z=!0),Z?(st=-se,bt=Et,gt=Math.sqrt(_)):(st=Et,bt=se,gt=Math.sqrt(_/2))}return new wt(st/gt,bt/gt)}const yt=[];for(let pt=0,ct=j.length,ot=ct-1,st=pt+1;pt<ct;pt++,ot++,st++)ot===ct&&(ot=0),st===ct&&(st=0),yt[pt]=J(j[pt],j[ot],j[st]);const At=[];let Ot,ee=yt.concat();for(let pt=0,ct=K;pt<ct;pt++){const ot=I[pt];Ot=[];for(let st=0,bt=ot.length,gt=bt-1,Et=st+1;st<bt;st++,gt++,Et++)gt===bt&&(gt=0),Et===bt&&(Et=0),Ot[st]=J(ot[st],ot[gt],ot[Et]);At.push(Ot),ee=ee.concat(Ot)}let pe;if(g===0)pe=sr.triangulateShape(j,I);else{const pt=[],ct=[];for(let ot=0;ot<g;ot++){const st=ot/g,bt=d*Math.cos(st*Math.PI/2),gt=m*Math.sin(st*Math.PI/2)+x;for(let Et=0,se=j.length;Et<se;Et++){const ne=nt(j[Et],yt[Et],gt);Xt(ne.x,ne.y,-bt),st===0&&pt.push(ne)}for(let Et=0,se=K;Et<se;Et++){const ne=I[Et];Ot=At[Et];const T=[];for(let _=0,G=ne.length;_<G;_++){const Z=nt(ne[_],Ot[_],gt);Xt(Z.x,Z.y,-bt),st===0&&T.push(Z)}st===0&&ct.push(T)}}pe=sr.triangulateShape(pt,ct)}const _e=pe.length,me=m+x;for(let pt=0;pt<it;pt++){const ct=f?nt(M[pt],ee[pt],me):M[pt];v?(A.copy(E.normals[0]).multiplyScalar(ct.x),C.copy(E.binormals[0]).multiplyScalar(ct.y),R.copy(w[0]).add(A).add(C),Xt(R.x,R.y,R.z)):Xt(ct.x,ct.y,0)}for(let pt=1;pt<=u;pt++)for(let ct=0;ct<it;ct++){const ot=f?nt(M[ct],ee[ct],me):M[ct];v?(A.copy(E.normals[pt]).multiplyScalar(ot.x),C.copy(E.binormals[pt]).multiplyScalar(ot.y),R.copy(w[pt]).add(A).add(C),Xt(R.x,R.y,R.z)):Xt(ot.x,ot.y,h/u*pt)}for(let pt=g-1;pt>=0;pt--){const ct=pt/g,ot=d*Math.cos(ct*Math.PI/2),st=m*Math.sin(ct*Math.PI/2)+x;for(let bt=0,gt=j.length;bt<gt;bt++){const Et=nt(j[bt],yt[bt],st);Xt(Et.x,Et.y,h+ot)}for(let bt=0,gt=I.length;bt<gt;bt++){const Et=I[bt];Ot=At[bt];for(let se=0,ne=Et.length;se<ne;se++){const T=nt(Et[se],Ot[se],st);v?Xt(T.x,T.y+w[u-1].y,w[u-1].x+ot):Xt(T.x,T.y,h+ot)}}}at(),ht();function at(){const pt=s.length/3;if(f){let ct=0,ot=it*ct;for(let st=0;st<_e;st++){const bt=pe[st];Gt(bt[2]+ot,bt[1]+ot,bt[0]+ot)}ct=u+g*2,ot=it*ct;for(let st=0;st<_e;st++){const bt=pe[st];Gt(bt[0]+ot,bt[1]+ot,bt[2]+ot)}}else{for(let ct=0;ct<_e;ct++){const ot=pe[ct];Gt(ot[2],ot[1],ot[0])}for(let ct=0;ct<_e;ct++){const ot=pe[ct];Gt(ot[0]+it*u,ot[1]+it*u,ot[2]+it*u)}}n.addGroup(pt,s.length/3-pt,0)}function ht(){const pt=s.length/3;let ct=0;Bt(j,ct),ct+=j.length;for(let ot=0,st=I.length;ot<st;ot++){const bt=I[ot];Bt(bt,ct),ct+=bt.length}n.addGroup(pt,s.length/3-pt,1)}function Bt(pt,ct){let ot=pt.length;for(;--ot>=0;){const st=ot;let bt=ot-1;bt<0&&(bt=pt.length-1);for(let gt=0,Et=u+g*2;gt<Et;gt++){const se=it*gt,ne=it*(gt+1),T=ct+st+se,_=ct+bt+se,G=ct+bt+ne,Z=ct+st+ne;le(T,_,G,Z)}}}function Xt(pt,ct,ot){c.push(pt),c.push(ct),c.push(ot)}function Gt(pt,ct,ot){Se(pt),Se(ct),Se(ot);const st=s.length/3,bt=b.generateTopUV(n,s,st-3,st-2,st-1);P(bt[0]),P(bt[1]),P(bt[2])}function le(pt,ct,ot,st){Se(pt),Se(ct),Se(st),Se(ct),Se(ot),Se(st);const bt=s.length/3,gt=b.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);P(gt[0]),P(gt[1]),P(gt[3]),P(gt[1]),P(gt[2]),P(gt[3])}function Se(pt){s.push(c[pt*3+0]),s.push(c[pt*3+1]),s.push(c[pt*3+2])}function P(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jc[s.type]().fromJSON(s)),new pa(n,t.options)}}const Q0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new wt(r,o),new wt(a,c),new wt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-h),new wt(f,1-m),new wt(x,1-p)]:[new wt(a,1-c),new wt(u,1-h),new wt(d,1-m),new wt(g,1-p)]}};function tp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ai extends bl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ai(t.radius,t.detail)}}class Hn extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){const b=p*f-o;for(let w=0;w<l;w++){const v=w*h-r;m.push(v,-b,0),x.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const w=b+l*p,v=b+l*(p+1),E=b+1+l*(p+1),C=b+1+l*p;d.push(w,v,C),d.push(v,E,C)}this.setIndex(d),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class jt extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new D,f=new D,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const b=[],w=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const C=E/e;h.x=-t*Math.cos(s+C*r)*Math.sin(o+w*a),h.y=t*Math.cos(o+w*a),h.z=t*Math.sin(s+C*r)*Math.sin(o+w*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(C+v,1-w),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const w=u[p][b+1],v=u[p][b],E=u[p+1][b],C=u[p+1][b+1];(p!==0||o>0)&&d.push(w,v,C),(p!==n-1||c<Math.PI)&&d.push(v,E,C)}this.setIndex(d),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class li extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const x=m/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ji extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ia extends rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ep extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class np extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ma extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ip extends ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Za=new Me,Cu=new D,Ru=new D;class gf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pu=new Me,Fr=new D,Ka=new D;class sp extends gf{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fr),Ka.copy(n.position),Ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ka),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu,n.coordinateSystem,n.reversedDepth)}}class Lu extends ma{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xf extends tf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rp extends gf{constructor(){super(new xf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class op extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new rp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ap extends ma{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class cp extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Du(i,t,e,n){const s=lp(n);switch(e){case Hh:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Vh:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case yc:case Sc:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Hc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lp(i){switch(i){case bi:case Oh:return{byteLength:1,components:1};case Xr:case Bh:case to:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case Cs:case fl:case _i:return{byteLength:4,components:1};case kh:case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);function vf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function up(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,lm=`struct PhysicalMaterial {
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
}`,um=`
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Gg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:hp,alphahash_pars_fragment:fp,alphamap_fragment:dp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:xp,aomap_pars_fragment:vp,batching_pars_vertex:_p,batching_vertex:yp,begin_vertex:Mp,beginnormal_vertex:Sp,bsdfs:wp,iridescence_fragment:bp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Rp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Ip,common:Up,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Fp,displacementmap_pars_vertex:zp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:kp,colorspace_fragment:Gp,colorspace_pars_fragment:Hp,envmap_fragment:Vp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:$p,fog_vertex:Yp,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:Jp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:om,lights_phong_pars_fragment:am,lights_physical_fragment:cm,lights_physical_pars_fragment:lm,lights_fragment_begin:um,lights_fragment_maps:hm,lights_fragment_end:fm,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:xm,map_pars_fragment:vm,map_particle_fragment:_m,map_particle_pars_fragment:ym,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:Sm,morphinstance_vertex:wm,morphcolor_vertex:bm,morphnormal_vertex:Em,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Cm,normal_fragment_maps:Rm,normal_pars_fragment:Pm,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:zm,opaque_fragment:Om,packing:Bm,premultiplied_alpha_fragment:km,project_vertex:Gm,dithering_fragment:Hm,dithering_pars_fragment:Vm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:$m,shadowmap_vertex:Ym,shadowmask_pars_fragment:Zm,skinbase_vertex:Km,skinning_pars_vertex:Jm,skinning_vertex:jm,skinnormal_vertex:Qm,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:cg,worldpos_vertex:lg,background_vert:ug,background_frag:hg,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distanceRGBA_vert:vg,distanceRGBA_frag:_g,equirect_vert:yg,equirect_frag:Mg,linedashed_vert:Sg,linedashed_frag:wg,meshbasic_vert:bg,meshbasic_frag:Eg,meshlambert_vert:Tg,meshlambert_frag:Ag,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ig,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:zg,points_vert:Og,points_frag:Bg,shadow_vert:kg,shadow_frag:Gg,sprite_vert:Hg,sprite_frag:Vg},Ut={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},di={basic:{uniforms:bn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:bn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:bn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:bn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:bn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Pt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:bn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:bn([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:bn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:bn([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:bn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:bn([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:bn([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:bn([Ut.lights,Ut.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};di.physical={uniforms:bn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Uo={r:0,b:0,g:0},fs=new In,Wg=new Me;function Xg(i,t,e,n,s,r,o){const a=new Pt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function x(w){let v=!1;const E=m(w);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,v){const E=m(v);E&&(E.isCubeTexture||E.mapping===da)?(u===void 0&&(u=new Tt(new gn(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:gr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fs.copy(v.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(fs)),u.material.toneMapped=Te.getTransfer(E.colorSpace)!==Pe,(h!==E||f!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Tt(new Hn(2,2),new Ei({name:"BackgroundMaterial",uniforms:gr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Te.getTransfer(E.colorSpace)!==Pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,v){w.getRGB(Uo,Qh(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:x,addToRenderList:g,dispose:b}}function qg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(M,I,H,Y,K){let j=!1;const nt=h(Y,H,I);r!==nt&&(r=nt,l(r.object)),j=d(M,Y,H,K),j&&m(M,Y,H,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(M,I,H,Y),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,I,H){const Y=H.wireframe===!0;let K=n[M.id];K===void 0&&(K={},n[M.id]=K);let j=K[I.id];j===void 0&&(j={},K[I.id]=j);let nt=j[Y];return nt===void 0&&(nt=f(c()),j[Y]=nt),nt}function f(M){const I=[],H=[],Y=[];for(let K=0;K<e;K++)I[K]=0,H[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:Y,object:M,attributes:{},index:null}}function d(M,I,H,Y){const K=r.attributes,j=I.attributes;let nt=0;const it=H.getAttributes();for(const J in it)if(it[J].location>=0){const At=K[J];let Ot=j[J];if(Ot===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Ot=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Ot=M.instanceColor)),At===void 0||At.attribute!==Ot||Ot&&At.data!==Ot.data)return!0;nt++}return r.attributesNum!==nt||r.index!==Y}function m(M,I,H,Y){const K={},j=I.attributes;let nt=0;const it=H.getAttributes();for(const J in it)if(it[J].location>=0){let At=j[J];At===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(At=M.instanceColor));const Ot={};Ot.attribute=At,At&&At.data&&(Ot.data=At.data),K[J]=Ot,nt++}r.attributes=K,r.attributesNum=nt,r.index=Y}function x(){const M=r.newAttributes;for(let I=0,H=M.length;I<H;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){const H=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;H[M]=1,Y[M]===0&&(i.enableVertexAttribArray(M),Y[M]=1),K[M]!==I&&(i.vertexAttribDivisor(M,I),K[M]=I)}function b(){const M=r.newAttributes,I=r.enabledAttributes;for(let H=0,Y=I.length;H<Y;H++)I[H]!==M[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function w(M,I,H,Y,K,j,nt){nt===!0?i.vertexAttribIPointer(M,I,H,K,j):i.vertexAttribPointer(M,I,H,Y,K,j)}function v(M,I,H,Y){x();const K=Y.attributes,j=H.getAttributes(),nt=I.defaultAttributeValues;for(const it in j){const J=j[it];if(J.location>=0){let yt=K[it];if(yt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),yt!==void 0){const At=yt.normalized,Ot=yt.itemSize,ee=t.get(yt);if(ee===void 0)continue;const pe=ee.buffer,_e=ee.type,me=ee.bytesPerElement,at=_e===i.INT||_e===i.UNSIGNED_INT||yt.gpuType===fl;if(yt.isInterleavedBufferAttribute){const ht=yt.data,Bt=ht.stride,Xt=yt.offset;if(ht.isInstancedInterleavedBuffer){for(let Gt=0;Gt<J.locationSize;Gt++)p(J.location+Gt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Gt=0;Gt<J.locationSize;Gt++)g(J.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Gt=0;Gt<J.locationSize;Gt++)w(J.location+Gt,Ot/J.locationSize,_e,At,Bt*me,(Xt+Ot/J.locationSize*Gt)*me,at)}else{if(yt.isInstancedBufferAttribute){for(let ht=0;ht<J.locationSize;ht++)p(J.location+ht,yt.meshPerAttribute);M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ht=0;ht<J.locationSize;ht++)g(J.location+ht);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ht=0;ht<J.locationSize;ht++)w(J.location+ht,Ot/J.locationSize,_e,At,Ot*me,Ot/J.locationSize*ht*me,at)}}else if(nt!==void 0){const At=nt[it];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(J.location,At);break;case 3:i.vertexAttrib3fv(J.location,At);break;case 4:i.vertexAttrib4fv(J.location,At);break;default:i.vertexAttrib1fv(J.location,At)}}}}b()}function E(){R();for(const M in n){const I=n[M];for(const H in I){const Y=I[H];for(const K in Y)u(Y[K].object),delete Y[K];delete I[H]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const H in I){const Y=I[H];for(const K in Y)u(Y[K].object),delete Y[K];delete I[H]}delete n[M.id]}function A(M){for(const I in n){const H=n[I];if(H[M.id]===void 0)continue;const Y=H[M.id];for(const K in Y)u(Y[K].object),delete Y[K];delete H[M.id]}}function R(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function $g(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==oi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===to&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==bi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_i&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:E,maxSamples:C}}function Zg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new gs,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{const b=r?0:n,w=b*4;let v=p.clippingState||null;c.value=v,v=u(m,f,w,d);for(let E=0;E!==w;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,v=d;w!==x;++w,v+=4)o.copy(h[w]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Kg(i){let t=new WeakMap;function e(o,a){return a===Jo?o.mapping=fr:a===vc&&(o.mapping=dr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Jo||a===vc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new d0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const rr=4,Iu=[.125,.215,.35,.446,.526,.582],_s=20,Ja=new xf,Uu=new Pt;let ja=null,Qa=0,tc=0,ec=!1;const xs=(1+Math.sqrt(5))/2,nr=1/xs,Nu=[new D(-xs,nr,0),new D(xs,nr,0),new D(-nr,0,xs),new D(nr,0,xs),new D(0,xs,-nr),new D(0,xs,nr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Jg=new D;class el{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Jg}=r;ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Qa,tc),this._renderer.xr.enabled=ec,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fr||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:to,format:oi,colorSpace:mr,depthBuffer:!1},s=Fu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(r)),this._blurMaterial=Qg(r,t,e)}return s}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Ja)}_sceneToCubeUV(t,e,n,s,r){const c=new Vn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Uu),h.toneMapping=es,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const x=new fi({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new Tt(new gn,x);let p=!1;const b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(Uu),p=!0);for(let w=0;w<6;w++){const v=w%3;v===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):v===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));const E=this._cubeSize;No(s,v*E,w>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===fr||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;No(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ja)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nu[(s-r-1)%Nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Tt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_s-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):_s;g>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_s}`);const p=[];let b=0;for(let A=0;A<_s;++A){const R=A/x,S=Math.exp(-R*R/2);p.push(S),A===0?b+=S:A<g&&(b+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:w}=this;f.dTheta.value=m,f.mipInt.value=w-n;const v=this._sizeLods[s],E=3*v*(s>w-rr?s-w+rr:0),C=4*(this._cubeSize-v);No(e,E,C,3*v,2*v),c.setRenderTarget(e),c.render(h,Ja)}}function jg(i){const t=[],e=[],n=[];let s=i;const r=i-rr+1+Iu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-rr?c=Iu[o-i+rr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),w=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let C=0;C<d;C++){const A=C%3*2/3-1,R=C>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];b.set(S,x*m*C),w.set(f,g*m*C);const M=[C,C,C,C,C,C];v.set(M,p*m*C)}const E=new qe;E.setAttribute("position",new We(b,x)),E.setAttribute("uv",new We(w,g)),E.setAttribute("faceIndex",new We(v,p)),t.push(E),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fu(i,t,e){const n=new Rs(i,t,e);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qg(i,t,e){const n=new Float32Array(_s),s=new D(0,1,0);return new Ei({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function zu(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Ou(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function tx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Jo||c===vc,u=c===fr||c===dr;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new el(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new el(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ex(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nx(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let x=0;if(d!==null){const b=d.array;x=d.version;for(let w=0,v=b.length;w<v;w+=3){const E=b[w+0],C=b[w+1],A=b[w+2];f.push(E,C,C,A,A,E)}}else if(m!==void 0){const b=m.array;x=m.version;for(let w=0,v=b.length/3-1;w<v;w+=3){const E=w+0,C=w+1,A=w+2;f.push(E,C,C,A,A,E)}}else return;const g=new(qh(f)?jh:Jh)(f,1);g.version=x;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ix(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rx(i,t,e){const n=new WeakMap,s=new De;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*C*4*h),R=new $h(A,E,C,h);R.type=_i,R.needsUpdate=!0;const S=v*4;for(let I=0;I<h;I++){const H=p[I],Y=b[I],K=w[I],j=E*C*4*I;for(let nt=0;nt<H.count;nt++){const it=nt*S;m===!0&&(s.fromBufferAttribute(H,nt),A[j+it+0]=s.x,A[j+it+1]=s.y,A[j+it+2]=s.z,A[j+it+3]=0),x===!0&&(s.fromBufferAttribute(Y,nt),A[j+it+4]=s.x,A[j+it+5]=s.y,A[j+it+6]=s.z,A[j+it+7]=0),g===!0&&(s.fromBufferAttribute(K,nt),A[j+it+8]=s.x,A[j+it+9]=s.y,A[j+it+10]=s.z,A[j+it+11]=K.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new wt(E,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ox(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const _f=new vn,Bu=new rf(1,1),yf=new $h,Mf=new Kd,Sf=new ef,ku=[],Gu=[],Hu=new Float32Array(16),Vu=new Float32Array(9),Wu=new Float32Array(4);function wr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ax(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function hx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Qe(e,n)}}function fx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),Qe(e,n)}}function dx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),Qe(e,n)}}function px(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function gx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function vx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Sx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=Xh,r=Bu):r=_f,e.setTexture2D(t||r,s)}function wx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mf,s)}function bx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sf,s)}function Ex(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yf,s)}function Tx(i){switch(i){case 5126:return ax;case 35664:return cx;case 35665:return lx;case 35666:return ux;case 35674:return hx;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return vx;case 36294:return _x;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Ax(i,t){i.uniform1fv(this.addr,t)}function Cx(i,t){const e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Rx(i,t){const e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Px(i,t){const e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Lx(i,t){const e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dx(i,t){const e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ix(i,t){const e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ux(i,t){i.uniform1iv(this.addr,t)}function Nx(i,t){i.uniform2iv(this.addr,t)}function Fx(i,t){i.uniform3iv(this.addr,t)}function zx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function kx(i,t){i.uniform3uiv(this.addr,t)}function Gx(i,t){i.uniform4uiv(this.addr,t)}function Hx(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_f,r[o])}function Vx(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mf,r[o])}function Wx(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sf,r[o])}function Xx(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yf,r[o])}function qx(i){switch(i){case 5126:return Ax;case 35664:return Cx;case 35665:return Rx;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Ix;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return zx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}class $x{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}}class Yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qx(e.type)}}class Zx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const nc=/(\w+)(\])?(\[|\.)?/g;function Xu(i,t){i.seq.push(t),i.map[t.id]=t}function Kx(i,t,e){const n=i.name,s=n.length;for(nc.lastIndex=0;;){const r=nc.exec(n),o=nc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xu(e,l===void 0?new $x(a,i,t):new Yx(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Zx(a),Xu(e,h)),e=h}}}class $o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function qu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jx=37297;let jx=0;function Qx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $u=new he;function tv(i){Te._getMatrix($u,Te.workingColorSpace,i);const t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case jo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qx(i.getShaderSource(t),a)}else return r}function ev(i,t){const e=tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nv(i,t){let e;switch(t){case Ed:e="Linear";break;case Td:e="Reinhard";break;case Ad:e="Cineon";break;case Fh:e="ACESFilmic";break;case Rd:e="AgX";break;case Pd:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new D;function iv(){Te.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function rv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Or(i){return i!==""}function Zu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const av=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(av,lv)}const cv=new Map;function lv(i,t){let e=fe[t];if(e===void 0){const n=cv.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}const uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(i){return i.replace(uv,hv)}function hv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fr:case dr:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===dr&&(t="ENVMAP_MODE_REFRACTION"),t}function mv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hl:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case bd:t="ENVMAP_BLENDING_ADD";break}return t}function gv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=fv(e),l=dv(e),u=pv(e),h=mv(e),f=gv(e),d=sv(e),m=rv(r),x=s.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(g=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?fe.tonemapping_pars_fragment:"",e.toneMapping!==es?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=nl(o),o=Zu(o,e),o=Ku(o,e),a=nl(a),a=Zu(a,e),a=Ku(a,e),o=Ju(o),a=Ju(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=b+g+o,v=b+p+a,E=qu(s,s.VERTEX_SHADER,w),C=qu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(E)||"",K=s.getShaderInfoLog(C)||"",j=H.trim(),nt=Y.trim(),it=K.trim();let J=!0,yt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,C);else{const At=Yu(s,E,"vertex"),Ot=Yu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+At+`
`+Ot)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(nt===""||it==="")&&(yt=!1);yt&&(I.diagnostics={runnable:J,programLog:j,vertexShader:{log:nt,prefix:g},fragmentShader:{log:it,prefix:p}})}s.deleteShader(E),s.deleteShader(C),R=new $o(s,x),S=ov(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Jx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}let vv=0;class _v{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yv(t),e.set(t,n)),n}}class yv{constructor(t){this.id=vv++,this.code=t,this.usedTimes=0}}function Mv(i,t,e,n,s,r,o){const a=new Zh,c=new _v,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,H,Y){const K=H.fog,j=Y.geometry,nt=S.isMeshStandardMaterial?H.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||nt),J=it&&it.mapping===da?it.image.height:null,yt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ot=At!==void 0?At.length:0;let ee=0;j.morphAttributes.position!==void 0&&(ee=1),j.morphAttributes.normal!==void 0&&(ee=2),j.morphAttributes.color!==void 0&&(ee=3);let pe,_e,me,at;if(yt){const we=di[yt];pe=we.vertexShader,_e=we.fragmentShader}else pe=S.vertexShader,_e=S.fragmentShader,c.update(S),me=c.getVertexShaderID(S),at=c.getFragmentShaderID(S);const ht=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Xt=Y.isInstancedMesh===!0,Gt=Y.isBatchedMesh===!0,le=!!S.map,Se=!!S.matcap,P=!!it,pt=!!S.aoMap,ct=!!S.lightMap,ot=!!S.bumpMap,st=!!S.normalMap,bt=!!S.displacementMap,gt=!!S.emissiveMap,Et=!!S.metalnessMap,se=!!S.roughnessMap,ne=S.anisotropy>0,T=S.clearcoat>0,_=S.dispersion>0,G=S.iridescence>0,Z=S.sheen>0,rt=S.transmission>0,et=ne&&!!S.anisotropyMap,Ht=T&&!!S.clearcoatMap,xt=T&&!!S.clearcoatNormalMap,Nt=T&&!!S.clearcoatRoughnessMap,qt=G&&!!S.iridescenceMap,mt=G&&!!S.iridescenceThicknessMap,Ft=Z&&!!S.sheenColorMap,Qt=Z&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,It=!!S.specularColorMap,ae=!!S.specularIntensityMap,O=rt&&!!S.transmissionMap,Mt=rt&&!!S.thicknessMap,Ct=!!S.gradientMap,Vt=!!S.alphaMap,vt=S.alphaTest>0,ft=!!S.alphaHash,Yt=!!S.extensions;let re=es;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(re=i.toneMapping);const Ce={shaderID:yt,shaderType:S.type,shaderName:S.name,vertexShader:pe,fragmentShader:_e,defines:S.defines,customVertexShaderID:me,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&Y._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&Y.instanceColor!==null,instancingMorph:Xt&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:mr,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:Se,envMap:P,envMapMode:P&&it.mapping,envMapCubeUVHeight:J,aoMap:pt,lightMap:ct,bumpMap:ot,normalMap:st,displacementMap:f&&bt,emissiveMap:gt,normalMapObjectSpace:st&&S.normalMapType===Ud,normalMapTangentSpace:st&&S.normalMapType===_l,metalnessMap:Et,roughnessMap:se,anisotropy:ne,anisotropyMap:et,clearcoat:T,clearcoatMap:Ht,clearcoatNormalMap:xt,clearcoatRoughnessMap:Nt,dispersion:_,iridescence:G,iridescenceMap:qt,iridescenceThicknessMap:mt,sheen:Z,sheenColorMap:Ft,sheenRoughnessMap:Qt,specularMap:Zt,specularColorMap:It,specularIntensityMap:ae,transmission:rt,transmissionMap:O,thicknessMap:Mt,gradientMap:Ct,opaque:S.transparent===!1&&S.blending===cr&&S.alphaToCoverage===!1,alphaMap:Vt,alphaTest:vt,alphaHash:ft,combine:S.combine,mapUv:le&&x(S.map.channel),aoMapUv:pt&&x(S.aoMap.channel),lightMapUv:ct&&x(S.lightMap.channel),bumpMapUv:ot&&x(S.bumpMap.channel),normalMapUv:st&&x(S.normalMap.channel),displacementMapUv:bt&&x(S.displacementMap.channel),emissiveMapUv:gt&&x(S.emissiveMap.channel),metalnessMapUv:Et&&x(S.metalnessMap.channel),roughnessMapUv:se&&x(S.roughnessMap.channel),anisotropyMapUv:et&&x(S.anisotropyMap.channel),clearcoatMapUv:Ht&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(S.sheenRoughnessMap.channel),specularMapUv:Zt&&x(S.specularMap.channel),specularColorMapUv:It&&x(S.specularColorMap.channel),specularIntensityMapUv:ae&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:Mt&&x(S.thicknessMap.channel),alphaMapUv:Vt&&x(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(st||ne),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!j.attributes.uv&&(le||Vt),fog:!!K,useFog:S.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Bt,skinning:Y.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&Te.getTransfer(S.map.colorSpace)===Pe,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&Te.getTransfer(S.emissiveMap.colorSpace)===Pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xe,flipSided:S.side===Rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=m[S.type];let I;if(M){const H=di[M];I=l0.clone(H.uniforms)}else I=S.uniforms;return I}function E(S,M){let I;for(let H=0,Y=u.length;H<Y;H++){const K=u[H];if(K.cacheKey===M){I=K,++I.usedTimes;break}}return I===void 0&&(I=new xv(i,M,S,r),u.push(I)),I}function C(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:R}}function Sv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function th(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function a(h,f,d,m,x,g){const p=o(h,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,m,x,g){const p=o(h,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||wv),n.length>1&&n.sort(f||Qu),s.length>1&&s.sort(f||Qu)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function bv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new th,i.set(n,[o])):s>=r.length?(o=new th,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ev(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Pt};break;case"SpotLight":e={position:new D,direction:new D,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Tv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Av=0;function Cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rv(i){const t=new Ev,e=Tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new Me,o=new Me;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,w=0,v=0,E=0,C=0,A=0;l.sort(Cv);for(let S=0,M=l.length;S<M;S++){const I=l[S],H=I.color,Y=I.intensity,K=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=H.r*Y,h+=H.g*Y,f+=H.b*Y;else if(I.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(I.sh.coefficients[nt],Y);A++}else if(I.isDirectionalLight){const nt=t.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const it=I.shadow,J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=I.shadow.matrix,b++}n.directional[d]=nt,d++}else if(I.isSpotLight){const nt=t.get(I);nt.position.setFromMatrixPosition(I.matrixWorld),nt.color.copy(H).multiplyScalar(Y),nt.distance=K,nt.coneCos=Math.cos(I.angle),nt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),nt.decay=I.decay,n.spot[x]=nt;const it=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,it.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=it.matrix,I.castShadow){const J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=j,v++}x++}else if(I.isRectAreaLight){const nt=t.get(I);nt.color.copy(H).multiplyScalar(Y),nt.halfWidth.set(I.width*.5,0,0),nt.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=nt,g++}else if(I.isPointLight){const nt=t.get(I);if(nt.color.copy(I.color).multiplyScalar(I.intensity),nt.distance=I.distance,nt.decay=I.decay,I.castShadow){const it=I.shadow,J=e.get(I);J.shadowIntensity=it.intensity,J.shadowBias=it.bias,J.shadowNormalBias=it.normalBias,J.shadowRadius=it.radius,J.shadowMapSize=it.mapSize,J.shadowCameraNear=it.camera.near,J.shadowCameraFar=it.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=nt,m++}else if(I.isHemisphereLight){const nt=t.get(I);nt.skyColor.copy(I.color).multiplyScalar(Y),nt.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[p]=nt,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=A,n.version=Av++)}function c(l,u){let h=0,f=0,d=0,m=0,x=0;const g=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const w=l[p];if(w.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(w.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(w.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function eh(i){const t=new Rv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Pv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new eh(i),t.set(s,[a])):r>=o.length?(a=new eh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`;function Iv(i,t,e){let n=new Sl;const s=new wt,r=new wt,o=new De,a=new ep({depthPacking:Id}),c=new np,l={},u=e.maxTextureSize,h={[Bi]:Rn,[Rn]:Bi,[Xe]:Xe},f=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new qe;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Tt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let p=this.type;this.render=function(C,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ts),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Y=p!==Ni&&this.type===Ni,K=p===Ni&&this.type!==Ni;for(let j=0,nt=C.length;j<nt;j++){const it=C[j],J=it.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const yt=J.getFrameExtents();if(s.multiply(yt),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/yt.x),s.x=r.x*yt.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/yt.y),s.y=r.y*yt.y,J.mapSize.y=r.y)),J.map===null||Y===!0||K===!0){const Ot=this.type!==Ni?{minFilter:Xn,magFilter:Xn}:{};J.map!==null&&J.map.dispose(),J.map=new Rs(s.x,s.y,Ot),J.map.texture.name=it.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();const At=J.getViewportCount();for(let Ot=0;Ot<At;Ot++){const ee=J.getViewport(Ot);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),H.viewport(o),J.updateMatrices(it,Ot),n=J.getFrustum(),v(A,R,J.camera,it,this.type)}J.isPointLightShadow!==!0&&this.type===Ni&&b(J,R),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,I)};function b(C,A){const R=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Rs(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,R,d,x,null)}function w(C,A,R,S){let M=null;const I=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const H=M.uuid,Y=A.uuid;let K=l[H];K===void 0&&(K={},l[H]=K);let j=K[Y];j===void 0&&(j=M.clone(),K[Y]=j,A.addEventListener("dispose",E)),M=j}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Ni?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=i.properties.get(M);H.light=R}return M}function v(C,A,R,S,M){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Ni)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const Y=t.update(C),K=C.material;if(Array.isArray(K)){const j=Y.groups;for(let nt=0,it=j.length;nt<it;nt++){const J=j[nt],yt=K[J.materialIndex];if(yt&&yt.visible){const At=w(C,yt,S,M);C.onBeforeShadow(i,C,A,R,Y,At,J),i.renderBufferDirect(R,null,Y,At,C,J),C.onAfterShadow(i,C,A,R,Y,At,J)}}}else if(K.visible){const j=w(C,K,S,M);C.onBeforeShadow(i,C,A,R,Y,j,null),i.renderBufferDirect(R,null,Y,j,C,null),C.onAfterShadow(i,C,A,R,Y,j,null)}}const H=C.children;for(let Y=0,K=H.length;Y<K;Y++)v(H[Y],A,R,S,M)}function E(C){C.target.removeEventListener("dispose",E);for(const R in l){const S=l[R],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Uv={[hc]:fc,[dc]:gc,[pc]:xc,[hr]:mc,[fc]:hc,[gc]:dc,[xc]:pc,[mc]:hr};function Nv(i,t){function e(){let O=!1;const Mt=new De;let Ct=null;const Vt=new De(0,0,0,0);return{setMask:function(vt){Ct!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),Ct=vt)},setLocked:function(vt){O=vt},setClear:function(vt,ft,Yt,re,Ce){Ce===!0&&(vt*=re,ft*=re,Yt*=re),Mt.set(vt,ft,Yt,re),Vt.equals(Mt)===!1&&(i.clearColor(vt,ft,Yt,re),Vt.copy(Mt))},reset:function(){O=!1,Ct=null,Vt.set(-1,0,0,0)}}}function n(){let O=!1,Mt=!1,Ct=null,Vt=null,vt=null;return{setReversed:function(ft){if(Mt!==ft){const Yt=t.get("EXT_clip_control");ft?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ft;const re=vt;vt=null,this.setClear(re)}},getReversed:function(){return Mt},setTest:function(ft){ft?ht(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(ft){Ct!==ft&&!O&&(i.depthMask(ft),Ct=ft)},setFunc:function(ft){if(Mt&&(ft=Uv[ft]),Vt!==ft){switch(ft){case hc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=ft}},setLocked:function(ft){O=ft},setClear:function(ft){vt!==ft&&(Mt&&(ft=1-ft),i.clearDepth(ft),vt=ft)},reset:function(){O=!1,Ct=null,Vt=null,vt=null,Mt=!1}}}function s(){let O=!1,Mt=null,Ct=null,Vt=null,vt=null,ft=null,Yt=null,re=null,Ce=null;return{setTest:function(we){O||(we?ht(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(we){Mt!==we&&!O&&(i.stencilMask(we),Mt=we)},setFunc:function(we,yn,Mn){(Ct!==we||Vt!==yn||vt!==Mn)&&(i.stencilFunc(we,yn,Mn),Ct=we,Vt=yn,vt=Mn)},setOp:function(we,yn,Mn){(ft!==we||Yt!==yn||re!==Mn)&&(i.stencilOp(we,yn,Mn),ft=we,Yt=yn,re=Mn)},setLocked:function(we){O=we},setClear:function(we){Ce!==we&&(i.clearStencil(we),Ce=we)},reset:function(){O=!1,Mt=null,Ct=null,Vt=null,vt=null,ft=null,Yt=null,re=null,Ce=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,w=null,v=null,E=null,C=null,A=new Pt(0,0,0),R=0,S=!1,M=null,I=null,H=null,Y=null,K=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let nt=!1,it=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(J)[1]),nt=it>=1):J.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),nt=it>=2);let yt=null,At={};const Ot=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),pe=new De().fromArray(Ot),_e=new De().fromArray(ee);function me(O,Mt,Ct,Vt){const vt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(O,ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<Ct;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Mt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ft}const at={};at[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(hr),ot(!1),st($l),ht(i.CULL_FACE),pt(ts);function ht(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Bt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Xt(O,Mt){return h[O]!==Mt?(i.bindFramebuffer(O,Mt),h[O]=Mt,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Mt),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Gt(O,Mt){let Ct=d,Vt=!1;if(O){Ct=f.get(Mt),Ct===void 0&&(Ct=[],f.set(Mt,Ct));const vt=O.textures;if(Ct.length!==vt.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Yt=vt.length;ft<Yt;ft++)Ct[ft]=i.COLOR_ATTACHMENT0+ft;Ct.length=vt.length,Vt=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Ct)}function le(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const Se={[vs]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};Se[cd]=i.MIN,Se[ld]=i.MAX;const P={[ud]:i.ZERO,[hd]:i.ONE,[fd]:i.SRC_COLOR,[lc]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(O,Mt,Ct,Vt,vt,ft,Yt,re,Ce,we){if(O===ts){x===!0&&(Bt(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),O!==rd){if(O!==g||we!==S){if((p!==vs||v!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,v=vs),we)switch(O){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,w=null,E=null,C=null,A.set(0,0,0),R=0,g=O,S=we}return}vt=vt||Mt,ft=ft||Ct,Yt=Yt||Vt,(Mt!==p||vt!==v)&&(i.blendEquationSeparate(Se[Mt],Se[vt]),p=Mt,v=vt),(Ct!==b||Vt!==w||ft!==E||Yt!==C)&&(i.blendFuncSeparate(P[Ct],P[Vt],P[ft],P[Yt]),b=Ct,w=Vt,E=ft,C=Yt),(re.equals(A)===!1||Ce!==R)&&(i.blendColor(re.r,re.g,re.b,Ce),A.copy(re),R=Ce),g=O,S=!1}function ct(O,Mt){O.side===Xe?Bt(i.CULL_FACE):ht(i.CULL_FACE);let Ct=O.side===Rn;Mt&&(Ct=!Ct),ot(Ct),O.blending===cr&&O.transparent===!1?pt(ts):pt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Vt=O.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function st(O){O!==id?(ht(i.CULL_FACE),O!==I&&(O===$l?i.cullFace(i.BACK):O===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),I=O}function bt(O){O!==H&&(nt&&i.lineWidth(O),H=O)}function gt(O,Mt,Ct){O?(ht(i.POLYGON_OFFSET_FILL),(Y!==Mt||K!==Ct)&&(i.polygonOffset(Mt,Ct),Y=Mt,K=Ct)):Bt(i.POLYGON_OFFSET_FILL)}function Et(O){O?ht(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function se(O){O===void 0&&(O=i.TEXTURE0+j-1),yt!==O&&(i.activeTexture(O),yt=O)}function ne(O,Mt,Ct){Ct===void 0&&(yt===null?Ct=i.TEXTURE0+j-1:Ct=yt);let Vt=At[Ct];Vt===void 0&&(Vt={type:void 0,texture:void 0},At[Ct]=Vt),(Vt.type!==O||Vt.texture!==Mt)&&(yt!==Ct&&(i.activeTexture(Ct),yt=Ct),i.bindTexture(O,Mt||at[O]),Vt.type=O,Vt.texture=Mt)}function T(){const O=At[yt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){pe.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),pe.copy(O))}function Qt(O){_e.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_e.copy(O))}function Zt(O,Mt){let Ct=l.get(Mt);Ct===void 0&&(Ct=new WeakMap,l.set(Mt,Ct));let Vt=Ct.get(O);Vt===void 0&&(Vt=i.getUniformBlockIndex(Mt,O.name),Ct.set(O,Vt))}function It(O,Mt){const Vt=l.get(Mt).get(O);c.get(Mt)!==Vt&&(i.uniformBlockBinding(Mt,Vt,O.__bindingPointIndex),c.set(Mt,Vt))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},yt=null,At={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,w=null,v=null,E=null,C=null,A=new Pt(0,0,0),R=0,S=!1,M=null,I=null,H=null,Y=null,K=null,pe.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Bt,bindFramebuffer:Xt,drawBuffers:Gt,useProgram:le,setBlending:pt,setMaterial:ct,setFlipSided:ot,setCullFace:st,setLineWidth:bt,setPolygonOffset:gt,setScissorTest:Et,activeTexture:se,bindTexture:ne,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:G,texImage2D:qt,texImage3D:mt,updateUBOMapping:Zt,uniformBlockBinding:It,texStorage2D:xt,texStorage3D:Nt,texSubImage2D:Z,texSubImage3D:rt,compressedTexSubImage2D:et,compressedTexSubImage3D:Ht,scissor:Ft,viewport:Qt,reset:ae}}function Fv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return d?new OffscreenCanvas(T,_):ta("canvas")}function x(T,_,G){let Z=1;const rt=ne(T);if((rt.width>G||rt.height>G)&&(Z=G/Math.max(rt.width,rt.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const et=Math.floor(Z*rt.width),Ht=Math.floor(Z*rt.height);h===void 0&&(h=m(et,Ht));const xt=_?m(et,Ht):h;return xt.width=et,xt.height=Ht,xt.getContext("2d").drawImage(T,0,0,et,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Ht+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,_,G,Z,rt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let et=_;if(_===i.RED&&(G===i.FLOAT&&(et=i.R32F),G===i.HALF_FLOAT&&(et=i.R16F),G===i.UNSIGNED_BYTE&&(et=i.R8)),_===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.R8UI),G===i.UNSIGNED_SHORT&&(et=i.R16UI),G===i.UNSIGNED_INT&&(et=i.R32UI),G===i.BYTE&&(et=i.R8I),G===i.SHORT&&(et=i.R16I),G===i.INT&&(et=i.R32I)),_===i.RG&&(G===i.FLOAT&&(et=i.RG32F),G===i.HALF_FLOAT&&(et=i.RG16F),G===i.UNSIGNED_BYTE&&(et=i.RG8)),_===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RG8UI),G===i.UNSIGNED_SHORT&&(et=i.RG16UI),G===i.UNSIGNED_INT&&(et=i.RG32UI),G===i.BYTE&&(et=i.RG8I),G===i.SHORT&&(et=i.RG16I),G===i.INT&&(et=i.RG32I)),_===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGB8UI),G===i.UNSIGNED_SHORT&&(et=i.RGB16UI),G===i.UNSIGNED_INT&&(et=i.RGB32UI),G===i.BYTE&&(et=i.RGB8I),G===i.SHORT&&(et=i.RGB16I),G===i.INT&&(et=i.RGB32I)),_===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),G===i.UNSIGNED_INT&&(et=i.RGBA32UI),G===i.BYTE&&(et=i.RGBA8I),G===i.SHORT&&(et=i.RGBA16I),G===i.INT&&(et=i.RGBA32I)),_===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),_===i.RGBA){const Ht=rt?jo:Te.getTransfer(Z);G===i.FLOAT&&(et=i.RGBA32F),G===i.HALF_FLOAT&&(et=i.RGBA16F),G===i.UNSIGNED_BYTE&&(et=Ht===Pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(T,_){let G;return T?_===null||_===Cs||_===qr?G=i.DEPTH24_STENCIL8:_===_i?G=i.DEPTH32F_STENCIL8:_===Xr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Cs||_===qr?G=i.DEPTH_COMPONENT24:_===_i?G=i.DEPTH_COMPONENT32F:_===Xr&&(G=i.DEPTH_COMPONENT16),G}function E(T,_){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xn&&T.minFilter!==Jn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function C(T){const _=T.target;_.removeEventListener("dispose",C),R(_),_.isVideoTexture&&u.delete(_)}function A(T){const _=T.target;_.removeEventListener("dispose",A),M(_)}function R(T){const _=n.get(T);if(_.__webglInit===void 0)return;const G=T.source,Z=f.get(G);if(Z){const rt=Z[_.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(T),Object.keys(Z).length===0&&f.delete(G)}n.remove(T)}function S(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const G=T.source,Z=f.get(G);delete Z[_.__cacheKey],o.memory.textures--}function M(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let rt=0;rt<_.__webglFramebuffer[Z].length;rt++)i.deleteFramebuffer(_.__webglFramebuffer[Z][rt]);else i.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[Z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const G=T.textures;for(let Z=0,rt=G.length;Z<rt;Z++){const et=n.get(G[Z]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(T)}let I=0;function H(){I=0}function Y(){const T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function K(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function j(T,_){const G=n.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,T,_);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+_)}function nt(T,_){const G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){at(G,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+_)}function it(T,_){const G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){at(G,T,_);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+_)}function J(T,_){const G=n.get(T);if(T.version>0&&G.__version!==T.version){ht(G,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+_)}const yt={[pr]:i.REPEAT,[en]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},At={[Xn]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Ot={[Nd]:i.NEVER,[Gd]:i.ALWAYS,[Fd]:i.LESS,[Xh]:i.LEQUAL,[zd]:i.EQUAL,[kd]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function ee(T,_){if(_.type===_i&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Jn||_.magFilter===ya||_.magFilter===ro||_.magFilter===ji||_.minFilter===Jn||_.minFilter===ya||_.minFilter===ro||_.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,yt[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,yt[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,yt[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,At[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,At[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xn||_.minFilter!==ro&&_.minFilter!==ji||_.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function pe(T,_){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",C));const Z=_.source;let rt=f.get(Z);rt===void 0&&(rt={},f.set(Z,rt));const et=K(_);if(et!==T.__cacheKey){rt[et]===void 0&&(rt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[et].usedTimes++;const Ht=rt[T.__cacheKey];Ht!==void 0&&(rt[T.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(_)),T.__cacheKey=et,T.__webglTexture=rt[et].texture}return G}function _e(T,_,G){return Math.floor(Math.floor(T/G)/_)}function me(T,_,G,Z){const et=T.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,G,Z,_.data);else{et.sort((mt,Ft)=>mt.start-Ft.start);let Ht=0;for(let mt=1;mt<et.length;mt++){const Ft=et[Ht],Qt=et[mt],Zt=Ft.start+Ft.count,It=_e(Qt.start,_.width,4),ae=_e(Ft.start,_.width,4);Qt.start<=Zt+1&&It===ae&&_e(Qt.start+Qt.count-1,_.width,4)===It?Ft.count=Math.max(Ft.count,Qt.start+Qt.count-Ft.start):(++Ht,et[Ht]=Qt)}et.length=Ht+1;const xt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let mt=0,Ft=et.length;mt<Ft;mt++){const Qt=et[mt],Zt=Math.floor(Qt.start/4),It=Math.ceil(Qt.count/4),ae=Zt%_.width,O=Math.floor(Zt/_.width),Mt=It,Ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,ae,O,Mt,Ct,G,Z,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function at(T,_,G){let Z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=i.TEXTURE_3D);const rt=pe(T,_),et=_.source;e.bindTexture(Z,T.__webglTexture,i.TEXTURE0+G);const Ht=n.get(et);if(et.version!==Ht.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);const xt=Te.getPrimaries(Te.workingColorSpace),Nt=_.colorSpace===Ki?null:Te.getPrimaries(_.colorSpace),qt=_.colorSpace===Ki||xt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let mt=x(_.image,!1,s.maxTextureSize);mt=se(_,mt);const Ft=r.convert(_.format,_.colorSpace),Qt=r.convert(_.type);let Zt=w(_.internalFormat,Ft,Qt,_.colorSpace,_.isVideoTexture);ee(Z,_);let It;const ae=_.mipmaps,O=_.isVideoTexture!==!0,Mt=Ht.__version===void 0||rt===!0,Ct=et.dataReady,Vt=E(_,mt);if(_.isDepthTexture)Zt=v(_.format===Yr,_.type),Mt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Zt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,mt.width,mt.height,0,Ft,Qt,null));else if(_.isDataTexture)if(ae.length>0){O&&Mt&&e.texStorage2D(i.TEXTURE_2D,Vt,Zt,ae[0].width,ae[0].height);for(let vt=0,ft=ae.length;vt<ft;vt++)It=ae[vt],O?Ct&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Ft,Qt,It.data):e.texImage2D(i.TEXTURE_2D,vt,Zt,It.width,It.height,0,Ft,Qt,It.data);_.generateMipmaps=!1}else O?(Mt&&e.texStorage2D(i.TEXTURE_2D,Vt,Zt,mt.width,mt.height),Ct&&me(_,mt,Ft,Qt)):e.texImage2D(i.TEXTURE_2D,0,Zt,mt.width,mt.height,0,Ft,Qt,mt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Zt,ae[0].width,ae[0].height,mt.depth);for(let vt=0,ft=ae.length;vt<ft;vt++)if(It=ae[vt],_.format!==oi)if(Ft!==null)if(O){if(Ct)if(_.layerUpdates.size>0){const Yt=Du(It.width,It.height,_.format,_.type);for(const re of _.layerUpdates){const Ce=It.data.subarray(re*Yt/It.data.BYTES_PER_ELEMENT,(re+1)*Yt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,re,It.width,It.height,1,Ft,Ce)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,mt.depth,Ft,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Zt,It.width,It.height,mt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,mt.depth,Ft,Qt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Zt,It.width,It.height,mt.depth,0,Ft,Qt,It.data)}else{O&&Mt&&e.texStorage2D(i.TEXTURE_2D,Vt,Zt,ae[0].width,ae[0].height);for(let vt=0,ft=ae.length;vt<ft;vt++)It=ae[vt],_.format!==oi?Ft!==null?O?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Ft,It.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Ct&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Ft,Qt,It.data):e.texImage2D(i.TEXTURE_2D,vt,Zt,It.width,It.height,0,Ft,Qt,It.data)}else if(_.isDataArrayTexture)if(O){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Zt,mt.width,mt.height,mt.depth),Ct)if(_.layerUpdates.size>0){const vt=Du(mt.width,mt.height,_.format,_.type);for(const ft of _.layerUpdates){const Yt=mt.data.subarray(ft*vt/mt.data.BYTES_PER_ELEMENT,(ft+1)*vt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,mt.width,mt.height,1,Ft,Qt,Yt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ft,Qt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,mt.width,mt.height,mt.depth,0,Ft,Qt,mt.data);else if(_.isData3DTexture)O?(Mt&&e.texStorage3D(i.TEXTURE_3D,Vt,Zt,mt.width,mt.height,mt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ft,Qt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,mt.width,mt.height,mt.depth,0,Ft,Qt,mt.data);else if(_.isFramebufferTexture){if(Mt)if(O)e.texStorage2D(i.TEXTURE_2D,Vt,Zt,mt.width,mt.height);else{let vt=mt.width,ft=mt.height;for(let Yt=0;Yt<Vt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Zt,vt,ft,0,Ft,Qt,null),vt>>=1,ft>>=1}}else if(ae.length>0){if(O&&Mt){const vt=ne(ae[0]);e.texStorage2D(i.TEXTURE_2D,Vt,Zt,vt.width,vt.height)}for(let vt=0,ft=ae.length;vt<ft;vt++)It=ae[vt],O?Ct&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ft,Qt,It):e.texImage2D(i.TEXTURE_2D,vt,Zt,Ft,Qt,It);_.generateMipmaps=!1}else if(O){if(Mt){const vt=ne(mt);e.texStorage2D(i.TEXTURE_2D,Vt,Zt,vt.width,vt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Qt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Ft,Qt,mt);g(_)&&p(Z),Ht.__version=et.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ht(T,_,G){if(_.image.length!==6)return;const Z=pe(T,_),rt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);const et=n.get(rt);if(rt.version!==et.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);const Ht=Te.getPrimaries(Te.workingColorSpace),xt=_.colorSpace===Ki?null:Te.getPrimaries(_.colorSpace),Nt=_.colorSpace===Ki||Ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const qt=_.isCompressedTexture||_.image[0].isCompressedTexture,mt=_.image[0]&&_.image[0].isDataTexture,Ft=[];for(let ft=0;ft<6;ft++)!qt&&!mt?Ft[ft]=x(_.image[ft],!0,s.maxCubemapSize):Ft[ft]=mt?_.image[ft].image:_.image[ft],Ft[ft]=se(_,Ft[ft]);const Qt=Ft[0],Zt=r.convert(_.format,_.colorSpace),It=r.convert(_.type),ae=w(_.internalFormat,Zt,It,_.colorSpace),O=_.isVideoTexture!==!0,Mt=et.__version===void 0||Z===!0,Ct=rt.dataReady;let Vt=E(_,Qt);ee(i.TEXTURE_CUBE_MAP,_);let vt;if(qt){O&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ae,Qt.width,Qt.height);for(let ft=0;ft<6;ft++){vt=Ft[ft].mipmaps;for(let Yt=0;Yt<vt.length;Yt++){const re=vt[Yt];_.format!==oi?Zt!==null?O?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt,0,0,re.width,re.height,Zt,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt,ae,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt,0,0,re.width,re.height,Zt,It,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt,ae,re.width,re.height,0,Zt,It,re.data)}}}else{if(vt=_.mipmaps,O&&Mt){vt.length>0&&Vt++;const ft=ne(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ae,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(mt){O?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ft[ft].width,Ft[ft].height,Zt,It,Ft[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,Ft[ft].width,Ft[ft].height,0,Zt,It,Ft[ft].data);for(let Yt=0;Yt<vt.length;Yt++){const Ce=vt[Yt].image[ft].image;O?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt+1,0,0,Ce.width,Ce.height,Zt,It,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt+1,ae,Ce.width,Ce.height,0,Zt,It,Ce.data)}}else{O?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Zt,It,Ft[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,Zt,It,Ft[ft]);for(let Yt=0;Yt<vt.length;Yt++){const re=vt[Yt];O?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt+1,0,0,Zt,It,re.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Yt+1,ae,Zt,It,re.image[ft])}}}g(_)&&p(i.TEXTURE_CUBE_MAP),et.__version=rt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Bt(T,_,G,Z,rt,et){const Ht=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),Nt=w(G.internalFormat,Ht,xt,G.colorSpace),qt=n.get(_),mt=n.get(G);if(mt.__renderTarget=_,!qt.__hasExternalTextures){const Ft=Math.max(1,_.width>>et),Qt=Math.max(1,_.height>>et);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,Nt,Ft,Qt,_.depth,0,Ht,xt,null):e.texImage2D(rt,et,Nt,Ft,Qt,0,Ht,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,rt,mt.__webglTexture,0,bt(_)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,rt,mt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(T,_,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const Z=_.depthTexture,rt=Z&&Z.isDepthTexture?Z.type:null,et=v(_.stencilBuffer,rt),Ht=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=bt(_);gt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,et,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,et,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,et,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,T)}else{const Z=_.textures;for(let rt=0;rt<Z.length;rt++){const et=Z[rt],Ht=r.convert(et.format,et.colorSpace),xt=r.convert(et.type),Nt=w(et.internalFormat,Ht,xt,et.colorSpace),qt=bt(_);G&&gt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Nt,_.width,_.height):gt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Nt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);const rt=Z.__webglTexture,et=bt(_);if(_.depthTexture.format===$r)gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(_.depthTexture.format===Yr)gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function le(T){const _=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){const rt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",rt)};Z.addEventListener("dispose",rt),_.__depthDisposeCallback=rt}_.__boundDepthTexture=Z}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=T.texture.mipmaps;Z&&Z.length>0?Gt(_.__webglFramebuffer[0],T):Gt(_.__webglFramebuffer,T)}else if(G){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=i.createRenderbuffer(),Xt(_.__webglDepthbuffer[Z],T,!1);else{const rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=_.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}else{const Z=T.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Xt(_.__webglDepthbuffer,T,!1);else{const rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(T,_,G){const Z=n.get(T);_!==void 0&&Bt(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&le(T)}function P(T){const _=T.texture,G=n.get(T),Z=n.get(_);T.addEventListener("dispose",A);const rt=T.textures,et=T.isWebGLCubeRenderTarget===!0,Ht=rt.length>1;if(Ht||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=_.version,o.memory.textures++),et){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Nt=0;Nt<_.mipmaps.length;Nt++)G.__webglFramebuffer[xt][Nt]=i.createFramebuffer()}else G.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<_.mipmaps.length;xt++)G.__webglFramebuffer[xt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let xt=0,Nt=rt.length;xt<Nt;xt++){const qt=n.get(rt[xt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&gt(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){const Nt=rt[xt];G.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);const qt=r.convert(Nt.format,Nt.colorSpace),mt=r.convert(Nt.type),Ft=w(Nt.internalFormat,qt,mt,Nt.colorSpace,T.isXRRenderTarget===!0),Qt=bt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ee(i.TEXTURE_CUBE_MAP,_);for(let xt=0;xt<6;xt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Nt=0;Nt<_.mipmaps.length;Nt++)Bt(G.__webglFramebuffer[xt][Nt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt);else Bt(G.__webglFramebuffer[xt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let xt=0,Nt=rt.length;xt<Nt;xt++){const qt=rt[xt],mt=n.get(qt);let Ft=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ft=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ft,mt.__webglTexture),ee(Ft,qt),Bt(G.__webglFramebuffer,T,qt,i.COLOR_ATTACHMENT0+xt,Ft,0),g(qt)&&p(Ft)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,Z.__webglTexture),ee(xt,_),_.mipmaps&&_.mipmaps.length>0)for(let Nt=0;Nt<_.mipmaps.length;Nt++)Bt(G.__webglFramebuffer[Nt],T,_,i.COLOR_ATTACHMENT0,xt,Nt);else Bt(G.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,xt,0);g(_)&&p(xt),e.unbindTexture()}T.depthBuffer&&le(T)}function pt(T){const _=T.textures;for(let G=0,Z=_.length;G<Z;G++){const rt=_[G];if(g(rt)){const et=b(T),Ht=n.get(rt).__webglTexture;e.bindTexture(et,Ht),p(et),e.unbindTexture()}}}const ct=[],ot=[];function st(T){if(T.samples>0){if(gt(T)===!1){const _=T.textures,G=T.width,Z=T.height;let rt=i.COLOR_BUFFER_BIT;const et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(T),xt=_.length>1;if(xt)for(let qt=0;qt<_.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);const Nt=T.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let qt=0;qt<_.length;qt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);const mt=n.get(_[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,rt,i.NEAREST),c===!0&&(ct.length=0,ot.length=0,ct.push(i.COLOR_ATTACHMENT0+qt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ct.push(et),ot.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let qt=0;qt<_.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);const mt=n.get(_[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function bt(T){return Math.min(s.maxSamples,T.samples)}function gt(T){const _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(T){const _=o.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function se(T,_){const G=T.colorSpace,Z=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==mr&&G!==Ki&&(Te.getTransfer(G)===Pe?(Z!==oi||rt!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),_}function ne(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=j,this.setTexture2DArray=nt,this.setTexture3D=it,this.setTextureCube=J,this.rebindTextures=Se,this.setupRenderTarget=P,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=gt}function zv(i,t){function e(n,s=Ki){let r;const o=Te.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===to)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===oi)return i.RGBA;if(n===$r)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===Mc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Ec||n===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Ec)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Cc||n===Rc||n===Pc||n===Lc||n===Dc||n===Ic||n===Uc||n===Nc||n===Fc||n===zc||n===Oc||n===Bc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Hc||n===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new of(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ei({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gv extends Mr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",g=new kv,p={},b=e.getContextAttributes();let w=null,v=null;const E=[],C=[],A=new wt;let R=null;const S=new Vn;S.viewport=new De;const M=new Vn;M.viewport=new De;const I=[S,M],H=new cp;let Y=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ht=E[at];return ht===void 0&&(ht=new Va,E[at]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(at){let ht=E[at];return ht===void 0&&(ht=new Va,E[at]=ht),ht.getGripSpace()},this.getHand=function(at){let ht=E[at];return ht===void 0&&(ht=new Va,E[at]=ht),ht.getHandSpace()};function j(at){const ht=C.indexOf(at.inputSource);if(ht===-1)return;const Bt=E[ht];Bt!==void 0&&(Bt.update(at.inputSource,at.frame,l||o),Bt.dispatchEvent({type:at.type,data:at.inputSource}))}function nt(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",it);for(let at=0;at<E.length;at++){const ht=C[at];ht!==null&&(C[at]=null,E[at].disconnect(ht))}Y=null,K=null,g.reset();for(const at in p)delete p[at];t.setRenderTarget(w),d=null,f=null,h=null,s=null,v=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(at){l=at},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",it),b.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Xt=null,Gt=null;b.depth&&(Gt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=b.stencil?Yr:$r,Xt=b.stencil?qr:Cs);const le={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(le),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Rs(f.textureWidth,f.textureHeight,{format:oi,type:bi,depthTexture:new rf(f.textureWidth,f.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Bt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Rs(d.framebufferWidth,d.framebufferHeight,{format:oi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(at){for(let ht=0;ht<at.removed.length;ht++){const Bt=at.removed[ht],Xt=C.indexOf(Bt);Xt>=0&&(C[Xt]=null,E[Xt].disconnect(Bt))}for(let ht=0;ht<at.added.length;ht++){const Bt=at.added[ht];let Xt=C.indexOf(Bt);if(Xt===-1){for(let le=0;le<E.length;le++)if(le>=C.length){C.push(Bt),Xt=le;break}else if(C[le]===null){C[le]=Bt,Xt=le;break}if(Xt===-1)break}const Gt=E[Xt];Gt&&Gt.connect(Bt)}}const J=new D,yt=new D;function At(at,ht,Bt){J.setFromMatrixPosition(ht.matrixWorld),yt.setFromMatrixPosition(Bt.matrixWorld);const Xt=J.distanceTo(yt),Gt=ht.projectionMatrix.elements,le=Bt.projectionMatrix.elements,Se=Gt[14]/(Gt[10]-1),P=Gt[14]/(Gt[10]+1),pt=(Gt[9]+1)/Gt[5],ct=(Gt[9]-1)/Gt[5],ot=(Gt[8]-1)/Gt[0],st=(le[8]+1)/le[0],bt=Se*ot,gt=Se*st,Et=Xt/(-ot+st),se=Et*-ot;if(ht.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(se),at.translateZ(Et),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Gt[10]===-1)at.projectionMatrix.copy(ht.projectionMatrix),at.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const ne=Se+Et,T=P+Et,_=bt-se,G=gt+(Xt-se),Z=pt*P/T*ne,rt=ct*P/T*ne;at.projectionMatrix.makePerspective(_,G,Z,rt,ne,T),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function Ot(at,ht){ht===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(ht.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let ht=at.near,Bt=at.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(Bt=g.depthFar)),H.near=M.near=S.near=ht,H.far=M.far=S.far=Bt,(Y!==H.near||K!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),Y=H.near,K=H.far),H.layers.mask=at.layers.mask|6,S.layers.mask=H.layers.mask&3,M.layers.mask=H.layers.mask&5;const Xt=at.parent,Gt=H.cameras;Ot(H,Xt);for(let le=0;le<Gt.length;le++)Ot(Gt[le],Xt);Gt.length===2?At(H,S,M):H.projectionMatrix.copy(S.projectionMatrix),ee(at,H,Xt)};function ee(at,ht,Bt){Bt===null?at.matrix.copy(ht.matrixWorld):(at.matrix.copy(Bt.matrixWorld),at.matrix.invert(),at.matrix.multiply(ht.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ht.projectionMatrix),at.projectionMatrixInverse.copy(ht.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Zc*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(at){c=at,f!==null&&(f.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(at){return p[at]};let pe=null;function _e(at,ht){if(u=ht.getViewerPose(l||o),m=ht,u!==null){const Bt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Xt=!1;Bt.length!==H.cameras.length&&(H.cameras.length=0,Xt=!0);for(let P=0;P<Bt.length;P++){const pt=Bt[P];let ct=null;if(d!==null)ct=d.getViewport(pt);else{const st=h.getViewSubImage(f,pt);ct=st.viewport,P===0&&(t.setRenderTargetTextures(v,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(v))}let ot=I[P];ot===void 0&&(ot=new Vn,ot.layers.enable(P),ot.viewport=new De,I[P]=ot),ot.matrix.fromArray(pt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(pt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ct.x,ct.y,ct.width,ct.height),P===0&&(H.matrix.copy(ot.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Xt===!0&&H.cameras.push(ot)}const Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const P=h.getDepthInformation(Bt[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Gt&&Gt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let P=0;P<Bt.length;P++){const pt=Bt[P].camera;if(pt){let ct=p[pt];ct||(ct=new of,p[pt]=ct);const ot=h.getCameraImage(pt);ct.sourceTexture=ot}}}}for(let Bt=0;Bt<E.length;Bt++){const Xt=C[Bt],Gt=E[Bt];Xt!==null&&Gt!==void 0&&Gt.update(Xt,ht,l||o)}pe&&pe(at,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const me=new vf;me.setAnimationLoop(_e),this.setAnimationLoop=function(at){pe=at},this.dispose=function(){}}}const ds=new In,Hv=new Me;function Vv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Qh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),w=b.envMap,v=b.envMapRotation;w&&(g.envMap.value=w,ds.copy(v),ds.x*=-1,ds.y*=-1,ds.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(ds)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){const v=w.program;n.uniformBlockBinding(b,v)}function l(b,w){let v=s[b.id];v===void 0&&(m(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",g));const E=w.program;n.updateUBOMapping(b,E);const C=t.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function u(b){const w=h();b.__bindingPointIndex=w;const v=i.createBuffer(),E=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const w=s[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,A=v.length;C<A;C++){const R=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,M=R.length;S<M;S++){const I=R[S];if(d(I,C,S,E)===!0){const H=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value];let K=0;for(let j=0;j<Y.length;j++){const nt=Y[j],it=x(nt);typeof nt=="number"||typeof nt=="boolean"?(I.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,H+K,I.__data)):nt.isMatrix3?(I.__data[0]=nt.elements[0],I.__data[1]=nt.elements[1],I.__data[2]=nt.elements[2],I.__data[3]=0,I.__data[4]=nt.elements[3],I.__data[5]=nt.elements[4],I.__data[6]=nt.elements[5],I.__data[7]=0,I.__data[8]=nt.elements[6],I.__data[9]=nt.elements[7],I.__data[10]=nt.elements[8],I.__data[11]=0):(nt.toArray(I.__data,K),K+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,w,v,E){const C=b.value,A=w+"_"+v;if(E[A]===void 0)return typeof C=="number"||typeof C=="boolean"?E[A]=C:E[A]=C.clone(),!0;{const R=E[A];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return E[A]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function m(b){const w=b.uniforms;let v=0;const E=16;for(let A=0,R=w.length;A<R;A++){const S=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,I=S.length;M<I;M++){const H=S[M],Y=Array.isArray(H.value)?H.value:[H.value];for(let K=0,j=Y.length;K<j;K++){const nt=Y[K],it=x(nt),J=v%E,yt=J%it.boundary,At=J+yt;v+=yt,At!==0&&E-At<it.storage&&(v+=E-At),H.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=it.storage}}}const C=v%E;return C>0&&(v+=E-C),b.__size=v,b.__cache={},this}function x(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function g(b){const w=b.target;w.removeEventListener("dispose",g);const v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Xv{constructor(t={}){const{canvas:e=Vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=mn;let C=0,A=0,R=null,S=-1,M=null;const I=new De,H=new De;let Y=null;const K=new Pt(0);let j=0,nt=e.width,it=e.height,J=1,yt=null,At=null;const Ot=new De(0,0,nt,it),ee=new De(0,0,nt,it);let pe=!1;const _e=new Sl;let me=!1,at=!1;const ht=new Me,Bt=new D,Xt=new De,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Se(){return R===null?J:1}let P=n;function pt(y,F){return e.getContext(y,F)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ul}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){const F="webgl2";if(P=pt(F,y),P===null)throw pt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let ct,ot,st,bt,gt,Et,se,ne,T,_,G,Z,rt,et,Ht,xt,Nt,qt,mt,Ft,Qt,Zt,It,ae;function O(){ct=new ex(P),ct.init(),Zt=new zv(P,ct),ot=new Yg(P,ct,t,Zt),st=new Nv(P,ct),ot.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),bt=new sx(P),gt=new Sv,Et=new Fv(P,ct,st,gt,ot,Zt,bt),se=new Kg(v),ne=new tx(v),T=new up(P),It=new qg(P,T),_=new nx(P,T,bt,It),G=new ox(P,_,T,bt),mt=new rx(P,ot,Et),xt=new Zg(gt),Z=new Mv(v,se,ne,ct,ot,It,xt),rt=new Vv(v,gt),et=new bv,Ht=new Pv(ct),qt=new Xg(v,se,ne,st,G,d,c),Nt=new Iv(v,G,ot),ae=new Wv(P,bt,ot,st),Ft=new $g(P,ct,bt),Qt=new ix(P,ct,bt),bt.programs=Z.programs,v.capabilities=ot,v.extensions=ct,v.properties=gt,v.renderLists=et,v.shadowMap=Nt,v.state=st,v.info=bt}O();const Mt=new Gv(v,P);this.xr=Mt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=ct.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ct.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(y){y!==void 0&&(J=y,this.setSize(nt,it,!1))},this.getSize=function(y){return y.set(nt,it)},this.setSize=function(y,F,X=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=y,it=F,e.width=Math.floor(y*J),e.height=Math.floor(F*J),X===!0&&(e.style.width=y+"px",e.style.height=F+"px"),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(nt*J,it*J).floor()},this.setDrawingBufferSize=function(y,F,X){nt=y,it=F,J=X,e.width=Math.floor(y*X),e.height=Math.floor(F*X),this.setViewport(0,0,y,F)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,F,X,$){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,F,X,$),st.viewport(I.copy(Ot).multiplyScalar(J).round())},this.getScissor=function(y){return y.copy(ee)},this.setScissor=function(y,F,X,$){y.isVector4?ee.set(y.x,y.y,y.z,y.w):ee.set(y,F,X,$),st.scissor(H.copy(ee).multiplyScalar(J).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(y){st.setScissorTest(pe=y)},this.setOpaqueSort=function(y){yt=y},this.setTransparentSort=function(y){At=y},this.getClearColor=function(y){return y.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,X=!0){let $=0;if(y){let B=!1;if(R!==null){const tt=R.texture.format;B=tt===vl||tt===xl||tt===gl}if(B){const tt=R.texture.type,dt=tt===bi||tt===Cs||tt===Xr||tt===qr||tt===dl||tt===pl,Dt=qt.getClearColor(),Lt=qt.getClearAlpha(),Wt=Dt.r,Kt=Dt.g,Jt=Dt.b;dt?(m[0]=Wt,m[1]=Kt,m[2]=Jt,m[3]=Lt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Wt,x[1]=Kt,x[2]=Jt,x[3]=Lt,P.clearBufferiv(P.COLOR,0,x))}else $|=P.COLOR_BUFFER_BIT}F&&($|=P.DEPTH_BUFFER_BIT),X&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),qt.dispose(),et.dispose(),Ht.dispose(),gt.dispose(),se.dispose(),ne.dispose(),G.dispose(),It.dispose(),ae.dispose(),Z.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Mn),Mt.removeEventListener("sessionend",so),Ri.stop()};function Ct(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const y=bt.autoReset,F=Nt.enabled,X=Nt.autoUpdate,$=Nt.needsUpdate,B=Nt.type;O(),bt.autoReset=y,Nt.enabled=F,Nt.autoUpdate=X,Nt.needsUpdate=$,Nt.type=B}function vt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ft(y){const F=y.target;F.removeEventListener("dispose",ft),Yt(F)}function Yt(y){re(y),gt.remove(y)}function re(y){const F=gt.get(y).programs;F!==void 0&&(F.forEach(function(X){Z.releaseProgram(X)}),y.isShaderMaterial&&Z.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,X,$,B,tt){F===null&&(F=Gt);const dt=B.isMesh&&B.matrixWorld.determinant()<0,Dt=Q(y,F,X,$,B);st.setMaterial($,dt);let Lt=X.index,Wt=1;if($.wireframe===!0){if(Lt=_.getWireframeAttribute(X),Lt===void 0)return;Wt=2}const Kt=X.drawRange,Jt=X.attributes.position;let ue=Kt.start*Wt,ye=(Kt.start+Kt.count)*Wt;tt!==null&&(ue=Math.max(ue,tt.start*Wt),ye=Math.min(ye,(tt.start+tt.count)*Wt)),Lt!==null?(ue=Math.max(ue,0),ye=Math.min(ye,Lt.count)):Jt!=null&&(ue=Math.max(ue,0),ye=Math.min(ye,Jt.count));const Re=ye-ue;if(Re<0||Re===1/0)return;It.setup(B,$,Dt,X,Lt);let Oe,Ue=Ft;if(Lt!==null&&(Oe=T.get(Lt),Ue=Qt,Ue.setIndex(Oe)),B.isMesh)$.wireframe===!0?(st.setLineWidth($.wireframeLinewidth*Se()),Ue.setMode(P.LINES)):Ue.setMode(P.TRIANGLES);else if(B.isLine){let ie=$.linewidth;ie===void 0&&(ie=1),st.setLineWidth(ie*Se()),B.isLineSegments?Ue.setMode(P.LINES):B.isLineLoop?Ue.setMode(P.LINE_LOOP):Ue.setMode(P.LINE_STRIP)}else B.isPoints?Ue.setMode(P.POINTS):B.isSprite&&Ue.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Ue.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ie=B._multiDrawStarts,Ge=B._multiDrawCounts,Ee=B._multiDrawCount,On=Lt?T.get(Lt).bytesPerElement:1,zs=gt.get($).currentProgram.getUniforms();for(let Bn=0;Bn<Ee;Bn++)zs.setValue(P,"_gl_DrawID",Bn),Ue.render(ie[Bn]/On,Ge[Bn])}else if(B.isInstancedMesh)Ue.renderInstances(ue,Re,B.count);else if(X.isInstancedBufferGeometry){const ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ge=Math.min(X.instanceCount,ie);Ue.renderInstances(ue,Re,Ge)}else Ue.render(ue,Re)};function Ce(y,F,X){y.transparent===!0&&y.side===Xe&&y.forceSinglePass===!1?(y.side=Rn,y.needsUpdate=!0,lt(y,F,X),y.side=Bi,y.needsUpdate=!0,lt(y,F,X),y.side=Xe):lt(y,F,X)}this.compile=function(y,F,X=null){X===null&&(X=y),p=Ht.get(X),p.init(F),w.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),y!==X&&y.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const $=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const tt=B.material;if(tt)if(Array.isArray(tt))for(let dt=0;dt<tt.length;dt++){const Dt=tt[dt];Ce(Dt,X,B),$.add(Dt)}else Ce(tt,X,B),$.add(tt)}),p=w.pop(),$},this.compileAsync=function(y,F,X=null){const $=this.compile(y,F,X);return new Promise(B=>{function tt(){if($.forEach(function(dt){gt.get(dt).currentProgram.isReady()&&$.delete(dt)}),$.size===0){B(y);return}setTimeout(tt,10)}ct.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let we=null;function yn(y){we&&we(y)}function Mn(){Ri.stop()}function so(){Ri.start()}const Ri=new vf;Ri.setAnimationLoop(yn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(y){we=y,Mt.setAnimationLoop(y),y===null?Ri.stop():Ri.start()},Mt.addEventListener("sessionstart",Mn),Mt.addEventListener("sessionend",so),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(F),F=Mt.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,F,R),p=Ht.get(y,w.length),p.init(F),w.push(p),ht.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),_e.setFromProjectionMatrix(ht,yi,F.reversedDepth),at=this.localClippingEnabled,me=xt.init(this.clippingPlanes,at),g=et.get(y,b.length),g.init(),b.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){const tt=v.xr.getDepthSensingMesh();tt!==null&&Er(tt,F,-1/0,v.sortObjects)}Er(y,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(yt,At),le=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,le&&qt.addToRenderList(g,y),this.info.render.frame++,me===!0&&xt.beginShadows();const X=p.state.shadowsArray;Nt.render(X,y,F),me===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){const tt=F.cameras;if(B.length>0)for(let dt=0,Dt=tt.length;dt<Dt;dt++){const Lt=tt[dt];U($,B,y,Lt)}le&&qt.render(y);for(let dt=0,Dt=tt.length;dt<Dt;dt++){const Lt=tt[dt];L(g,y,Lt,Lt.viewport)}}else B.length>0&&U($,B,y,F),le&&qt.render(y),L(g,y,F);R!==null&&A===0&&(Et.updateMultisampleRenderTarget(R),Et.updateRenderTargetMipmap(R)),y.isScene===!0&&y.onAfterRender(v,y,F),It.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],me===!0&&xt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Er(y,F,X,$){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||_e.intersectsSprite(y)){$&&Xt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ht);const dt=G.update(y),Dt=y.material;Dt.visible&&g.push(y,dt,Dt,X,Xt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||_e.intersectsObject(y))){const dt=G.update(y),Dt=y.material;if($&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Xt.copy(y.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Xt.copy(dt.boundingSphere.center)),Xt.applyMatrix4(y.matrixWorld).applyMatrix4(ht)),Array.isArray(Dt)){const Lt=dt.groups;for(let Wt=0,Kt=Lt.length;Wt<Kt;Wt++){const Jt=Lt[Wt],ue=Dt[Jt.materialIndex];ue&&ue.visible&&g.push(y,dt,ue,X,Xt.z,Jt)}}else Dt.visible&&g.push(y,dt,Dt,X,Xt.z,null)}}const tt=y.children;for(let dt=0,Dt=tt.length;dt<Dt;dt++)Er(tt[dt],F,X,$)}function L(y,F,X,$){const B=y.opaque,tt=y.transmissive,dt=y.transparent;p.setupLightsView(X),me===!0&&xt.setGlobalState(v.clippingPlanes,X),$&&st.viewport(I.copy($)),B.length>0&&q(B,F,X),tt.length>0&&q(tt,F,X),dt.length>0&&q(dt,F,X),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function U(y,F,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Rs(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?to:bi,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const tt=p.state.transmissionRenderTarget[$.id],dt=$.viewport||I;tt.setSize(dt.z*v.transmissionResolutionScale,dt.w*v.transmissionResolutionScale);const Dt=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(tt),v.getClearColor(K),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),le&&qt.render(X);const Kt=v.toneMapping;v.toneMapping=es;const Jt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),me===!0&&xt.setGlobalState(v.clippingPlanes,$),q(y,X,$),Et.updateMultisampleRenderTarget(tt),Et.updateRenderTargetMipmap(tt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let ye=0,Re=F.length;ye<Re;ye++){const Oe=F[ye],Ue=Oe.object,ie=Oe.geometry,Ge=Oe.material,Ee=Oe.group;if(Ge.side===Xe&&Ue.layers.test($.layers)){const On=Ge.side;Ge.side=Rn,Ge.needsUpdate=!0,k(Ue,X,$,ie,Ge,Ee),Ge.side=On,Ge.needsUpdate=!0,ue=!0}}ue===!0&&(Et.updateMultisampleRenderTarget(tt),Et.updateRenderTargetMipmap(tt))}v.setRenderTarget(Dt,Lt,Wt),v.setClearColor(K,j),Jt!==void 0&&($.viewport=Jt),v.toneMapping=Kt}function q(y,F,X){const $=F.isScene===!0?F.overrideMaterial:null;for(let B=0,tt=y.length;B<tt;B++){const dt=y[B],Dt=dt.object,Lt=dt.geometry,Wt=dt.group;let Kt=dt.material;Kt.allowOverride===!0&&$!==null&&(Kt=$),Dt.layers.test(X.layers)&&k(Dt,F,X,Lt,Kt,Wt)}}function k(y,F,X,$,B,tt){y.onBeforeRender(v,F,X,$,B,tt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(v,F,X,$,y,tt),B.transparent===!0&&B.side===Xe&&B.forceSinglePass===!1?(B.side=Rn,B.needsUpdate=!0,v.renderBufferDirect(X,F,$,B,y,tt),B.side=Bi,B.needsUpdate=!0,v.renderBufferDirect(X,F,$,B,y,tt),B.side=Xe):v.renderBufferDirect(X,F,$,B,y,tt),y.onAfterRender(v,F,X,$,B,tt)}function lt(y,F,X){F.isScene!==!0&&(F=Gt);const $=gt.get(y),B=p.state.lights,tt=p.state.shadowsArray,dt=B.state.version,Dt=Z.getParameters(y,B.state,tt,F,X),Lt=Z.getProgramCacheKey(Dt);let Wt=$.programs;$.environment=y.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(y.isMeshStandardMaterial?ne:se).get(y.envMap||$.environment),$.envMapRotation=$.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Wt===void 0&&(y.addEventListener("dispose",ft),Wt=new Map,$.programs=Wt);let Kt=Wt.get(Lt);if(Kt!==void 0){if($.currentProgram===Kt&&$.lightsStateVersion===dt)return W(y,Dt),Kt}else Dt.uniforms=Z.getUniforms(y),y.onBeforeCompile(Dt,v),Kt=Z.acquireProgram(Dt,Lt),Wt.set(Lt,Kt),$.uniforms=Dt.uniforms;const Jt=$.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Jt.clippingPlanes=xt.uniform),W(y,Dt),$.needsLights=St(y),$.lightsStateVersion=dt,$.needsLights&&(Jt.ambientLightColor.value=B.state.ambient,Jt.lightProbe.value=B.state.probe,Jt.directionalLights.value=B.state.directional,Jt.directionalLightShadows.value=B.state.directionalShadow,Jt.spotLights.value=B.state.spot,Jt.spotLightShadows.value=B.state.spotShadow,Jt.rectAreaLights.value=B.state.rectArea,Jt.ltc_1.value=B.state.rectAreaLTC1,Jt.ltc_2.value=B.state.rectAreaLTC2,Jt.pointLights.value=B.state.point,Jt.pointLightShadows.value=B.state.pointShadow,Jt.hemisphereLights.value=B.state.hemi,Jt.directionalShadowMap.value=B.state.directionalShadowMap,Jt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Jt.spotShadowMap.value=B.state.spotShadowMap,Jt.spotLightMatrix.value=B.state.spotLightMatrix,Jt.spotLightMap.value=B.state.spotLightMap,Jt.pointShadowMap.value=B.state.pointShadowMap,Jt.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=Kt,$.uniformsList=null,Kt}function V(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=$o.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function W(y,F){const X=gt.get(y);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Q(y,F,X,$,B){F.isScene!==!0&&(F=Gt),Et.resetTextureUnits();const tt=F.fog,dt=$.isMeshStandardMaterial?F.environment:null,Dt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:mr,Lt=($.isMeshStandardMaterial?ne:se).get($.envMap||dt),Wt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Jt=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,ye=!!X.morphAttributes.color;let Re=es;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Re=v.toneMapping);const Oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ue=Oe!==void 0?Oe.length:0,ie=gt.get($),Ge=p.state.lights;if(me===!0&&(at===!0||y!==M)){const Sn=y===M&&$.id===S;xt.setState($,y,Sn)}let Ee=!1;$.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Ge.state.version||ie.outputColorSpace!==Dt||B.isBatchedMesh&&ie.batching===!1||!B.isBatchedMesh&&ie.batching===!0||B.isBatchedMesh&&ie.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ie.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ie.instancing===!1||!B.isInstancedMesh&&ie.instancing===!0||B.isSkinnedMesh&&ie.skinning===!1||!B.isSkinnedMesh&&ie.skinning===!0||B.isInstancedMesh&&ie.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ie.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ie.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ie.instancingMorph===!1&&B.morphTexture!==null||ie.envMap!==Lt||$.fog===!0&&ie.fog!==tt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==xt.numPlanes||ie.numIntersection!==xt.numIntersection)||ie.vertexAlphas!==Wt||ie.vertexTangents!==Kt||ie.morphTargets!==Jt||ie.morphNormals!==ue||ie.morphColors!==ye||ie.toneMapping!==Re||ie.morphTargetsCount!==Ue)&&(Ee=!0):(Ee=!0,ie.__version=$.version);let On=ie.currentProgram;Ee===!0&&(On=lt($,F,B));let zs=!1,Bn=!1,Tr=!1;const He=On.getUniforms(),$n=ie.uniforms;if(st.useProgram(On.program)&&(zs=!0,Bn=!0,Tr=!0),$.id!==S&&(S=$.id,Bn=!0),zs||M!==y){st.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),He.setValue(P,"projectionMatrix",y.projectionMatrix),He.setValue(P,"viewMatrix",y.matrixWorldInverse);const Un=He.map.cameraPosition;Un!==void 0&&Un.setValue(P,Bt.setFromMatrixPosition(y.matrixWorld)),ot.logarithmicDepthBuffer&&He.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&He.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Bn=!0,Tr=!0)}if(B.isSkinnedMesh){He.setOptional(P,B,"bindMatrix"),He.setOptional(P,B,"bindMatrixInverse");const Sn=B.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),He.setValue(P,"boneTexture",Sn.boneTexture,Et))}B.isBatchedMesh&&(He.setOptional(P,B,"batchingTexture"),He.setValue(P,"batchingTexture",B._matricesTexture,Et),He.setOptional(P,B,"batchingIdTexture"),He.setValue(P,"batchingIdTexture",B._indirectTexture,Et),He.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&He.setValue(P,"batchingColorTexture",B._colorsTexture,Et));const Yn=X.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&mt.update(B,X,On),(Bn||ie.receiveShadow!==B.receiveShadow)&&(ie.receiveShadow=B.receiveShadow,He.setValue(P,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&($n.envMap.value=Lt,$n.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&($n.envMapIntensity.value=F.environmentIntensity),Bn&&(He.setValue(P,"toneMappingExposure",v.toneMappingExposure),ie.needsLights&&_t($n,Tr),tt&&$.fog===!0&&rt.refreshFogUniforms($n,tt),rt.refreshMaterialUniforms($n,$,J,it,p.state.transmissionRenderTarget[y.id]),$o.upload(P,V(ie),$n,Et)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&($o.upload(P,V(ie),$n,Et),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&He.setValue(P,"center",B.center),He.setValue(P,"modelViewMatrix",B.modelViewMatrix),He.setValue(P,"normalMatrix",B.normalMatrix),He.setValue(P,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Sn=$.uniformsGroups;for(let Un=0,_a=Sn.length;Un<_a;Un++){const as=Sn[Un];ae.update(as,On),ae.bind(as,On)}}return On}function _t(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function St(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(y,F,X){const $=gt.get(y);$.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),gt.get(y.texture).__webglTexture=F,gt.get(y.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:X,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const X=gt.get(y);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const zt=P.createFramebuffer();this.setRenderTarget=function(y,F=0,X=0){R=y,C=F,A=X;let $=!0,B=null,tt=!1,dt=!1;if(y){const Lt=gt.get(y);if(Lt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Lt.__webglFramebuffer===void 0)Et.setupRenderTarget(y);else if(Lt.__hasExternalTextures)Et.rebindTextures(y,gt.get(y.texture).__webglTexture,gt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Jt=y.depthTexture;if(Lt.__boundDepthTexture!==Jt){if(Jt!==null&&gt.has(Jt)&&(y.width!==Jt.image.width||y.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(y)}}const Wt=y.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(dt=!0);const Kt=gt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Kt[F])?B=Kt[F][X]:B=Kt[F],tt=!0):y.samples>0&&Et.useMultisampledRTT(y)===!1?B=gt.get(y).__webglMultisampledFramebuffer:Array.isArray(Kt)?B=Kt[X]:B=Kt,I.copy(y.viewport),H.copy(y.scissor),Y=y.scissorTest}else I.copy(Ot).multiplyScalar(J).floor(),H.copy(ee).multiplyScalar(J).floor(),Y=pe;if(X!==0&&(B=zt),st.bindFramebuffer(P.FRAMEBUFFER,B)&&$&&st.drawBuffers(y,B),st.viewport(I),st.scissor(H),st.setScissorTest(Y),tt){const Lt=gt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,X)}else if(dt){const Lt=F;for(let Wt=0;Wt<y.textures.length;Wt++){const Kt=gt.get(y.textures[Wt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Wt,Kt.__webglTexture,X,Lt)}}else if(y!==null&&X!==0){const Lt=gt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Lt.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(y,F,X,$,B,tt,dt,Dt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&dt!==void 0&&(Lt=Lt[dt]),Lt){st.bindFramebuffer(P.FRAMEBUFFER,Lt);try{const Wt=y.textures[Dt],Kt=Wt.format,Jt=Wt.type;if(!ot.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-$&&X>=0&&X<=y.height-B&&(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Dt),P.readPixels(F,X,$,B,Zt.convert(Kt),Zt.convert(Jt),tt))}finally{const Wt=R!==null?gt.get(R).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(y,F,X,$,B,tt,dt,Dt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&dt!==void 0&&(Lt=Lt[dt]),Lt)if(F>=0&&F<=y.width-$&&X>=0&&X<=y.height-B){st.bindFramebuffer(P.FRAMEBUFFER,Lt);const Wt=y.textures[Dt],Kt=Wt.format,Jt=Wt.type;if(!ot.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ue),P.bufferData(P.PIXEL_PACK_BUFFER,tt.byteLength,P.STREAM_READ),y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Dt),P.readPixels(F,X,$,B,Zt.convert(Kt),Zt.convert(Jt),0);const ye=R!==null?gt.get(R).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,ye);const Re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wd(P,Re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ue),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,tt),P.deleteBuffer(ue),P.deleteSync(Re),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,X=0){const $=Math.pow(2,-X),B=Math.floor(y.image.width*$),tt=Math.floor(y.image.height*$),dt=F!==null?F.x:0,Dt=F!==null?F.y:0;Et.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,dt,Dt,B,tt),st.unbindTexture()};const Rt=P.createFramebuffer(),ge=P.createFramebuffer();this.copyTextureToTexture=function(y,F,X=null,$=null,B=0,tt=null){tt===null&&(B!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=B,B=0):tt=0);let dt,Dt,Lt,Wt,Kt,Jt,ue,ye,Re;const Oe=y.isCompressedTexture?y.mipmaps[tt]:y.image;if(X!==null)dt=X.max.x-X.min.x,Dt=X.max.y-X.min.y,Lt=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,Kt=X.min.y,Jt=X.isBox3?X.min.z:0;else{const Yn=Math.pow(2,-B);dt=Math.floor(Oe.width*Yn),Dt=Math.floor(Oe.height*Yn),y.isDataArrayTexture?Lt=Oe.depth:y.isData3DTexture?Lt=Math.floor(Oe.depth*Yn):Lt=1,Wt=0,Kt=0,Jt=0}$!==null?(ue=$.x,ye=$.y,Re=$.z):(ue=0,ye=0,Re=0);const Ue=Zt.convert(F.format),ie=Zt.convert(F.type);let Ge;F.isData3DTexture?(Et.setTexture3D(F,0),Ge=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Et.setTexture2DArray(F,0),Ge=P.TEXTURE_2D_ARRAY):(Et.setTexture2D(F,0),Ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const Ee=P.getParameter(P.UNPACK_ROW_LENGTH),On=P.getParameter(P.UNPACK_IMAGE_HEIGHT),zs=P.getParameter(P.UNPACK_SKIP_PIXELS),Bn=P.getParameter(P.UNPACK_SKIP_ROWS),Tr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Oe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Oe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Jt);const He=y.isDataArrayTexture||y.isData3DTexture,$n=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const Yn=gt.get(y),Sn=gt.get(F),Un=gt.get(Yn.__renderTarget),_a=gt.get(Sn.__renderTarget);st.bindFramebuffer(P.READ_FRAMEBUFFER,Un.__webglFramebuffer),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let as=0;as<Lt;as++)He&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(y).__webglTexture,B,Jt+as),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(F).__webglTexture,tt,Re+as)),P.blitFramebuffer(Wt,Kt,dt,Dt,ue,ye,dt,Dt,P.DEPTH_BUFFER_BIT,P.NEAREST);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||gt.has(y)){const Yn=gt.get(y),Sn=gt.get(F);st.bindFramebuffer(P.READ_FRAMEBUFFER,Rt),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,ge);for(let Un=0;Un<Lt;Un++)He?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yn.__webglTexture,B,Jt+Un):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yn.__webglTexture,B),$n?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,tt,Re+Un):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,tt),B!==0?P.blitFramebuffer(Wt,Kt,dt,Dt,ue,ye,dt,Dt,P.COLOR_BUFFER_BIT,P.NEAREST):$n?P.copyTexSubImage3D(Ge,tt,ue,ye,Re+Un,Wt,Kt,dt,Dt):P.copyTexSubImage2D(Ge,tt,ue,ye,Wt,Kt,dt,Dt);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else $n?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Ge,tt,ue,ye,Re,dt,Dt,Lt,Ue,ie,Oe.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ge,tt,ue,ye,Re,dt,Dt,Lt,Ue,Oe.data):P.texSubImage3D(Ge,tt,ue,ye,Re,dt,Dt,Lt,Ue,ie,Oe):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,tt,ue,ye,dt,Dt,Ue,ie,Oe.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,tt,ue,ye,Oe.width,Oe.height,Ue,Oe.data):P.texSubImage2D(P.TEXTURE_2D,tt,ue,ye,dt,Dt,Ue,ie,Oe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,On),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zs),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Tr),tt===0&&F.generateMipmaps&&P.generateMipmap(Ge),st.unbindTexture()},this.initRenderTarget=function(y){gt.get(y).__webglFramebuffer===void 0&&Et.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Et.setTextureCube(y,0):y.isData3DTexture?Et.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Et.setTexture2DArray(y,0):Et.setTexture2D(y,0),st.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,st.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}function _r(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new qe;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=nh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);const m=nh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function nh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new We(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){const x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const ze=Math.PI*2;function hn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ui(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fn(i,{repeat:t=!0,aniso:e=4,wrapS:n=null,wrapT:s=null,mip:r=!0}={}){const o=new wl(i);return o.colorSpace=mn,o.wrapS=n??(t?pr:en),o.wrapT=s??(t?pr:en),o.anisotropy=e,o.generateMipmaps=r,o.minFilter=r?ji:Jn,o.magFilter=Jn,o.needsUpdate=!0,o}function Vr(i,t,e,n,s,r){for(let o=-t;o<=t;o+=t)for(let a=-t;a<=t;a+=t){const c=e+o,l=n+a;c+s<0||c-s>t||l+s<0||l-s>t||r(c,l)}}function qv(i){const e=hn(512,512),n=e.getContext("2d"),s=ui(1337);n.fillStyle="#7ea457",n.fillRect(0,0,512,512);const r=["#6a964a","#8ab15f","#96ba67","#5f8c46","#a6c273","#759d4d","#b0bd74"];for(let a=0;a<95;a++){const c=s()*512,l=s()*512,u=24+s()*70,h=r[Math.floor(s()*r.length)];n.globalAlpha=.12+s()*.12,n.fillStyle=h,Vr(n,512,c,l,u,(f,d)=>{n.beginPath(),n.ellipse(f,d,u,u*(.55+s()*.4),s()*ze,0,ze),n.fill()})}n.globalAlpha=1;const o=["#5b8644","#6f9a4e","#9bbd6c","#86ab5d","#4f7b3c","#c3cb82"];for(let a=0;a<2600;a++){const c=s()*512,l=s()*512,u=4+s()*9,h=-Math.PI/2+(s()-.5)*1.5,f=o[Math.floor(s()*o.length)];n.strokeStyle=f,n.globalAlpha=.32+s()*.34,n.lineWidth=1+s()*1.5,n.lineCap="round",Vr(n,512,c,l,16,(d,m)=>{n.beginPath(),n.moveTo(d,m),n.quadraticCurveTo(d+Math.cos(h)*u*.4+(s()-.5)*3,m+Math.sin(h)*u*.6,d+Math.cos(h)*u,m+Math.sin(h)*u),n.stroke()})}for(let a=0;a<180;a++){const c=s()*512,l=s()*512,u=1+s()*2.2;n.globalAlpha=.25+s()*.25,n.fillStyle=s()<.6?"#d5cf8b":"#e7e2ae",n.beginPath(),n.arc(c,l,u,0,ze),n.fill()}return n.globalAlpha=1,fn(e,{aniso:i})}function $v(i){const e=hn(256,256),n=e.getContext("2d"),s=ui(4242),r=n.createLinearGradient(0,0,256,0);r.addColorStop(0,"#b8976d"),r.addColorStop(.5,"#c4a37a"),r.addColorStop(1,"#b8976d"),n.fillStyle=r,n.fillRect(0,0,256,256);const o=["#a6855c","#cdae86","#b18f65","#d3b68e","#9f805b"];for(let c=0;c<80;c++){const l=s()*256,u=s()*256,h=8+s()*26;n.globalAlpha=.16+s()*.15,n.fillStyle=o[Math.floor(s()*o.length)],Vr(n,256,l,u,h,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*(.4+s()*.4),s()*.8,0,ze),n.fill()})}for(let c=0;c<70;c++){const l=30+s()*196,u=s()*256,h=14+s()*40;n.globalAlpha=.12+s()*.15,n.strokeStyle=s()<.5?"#866844":"#e2c9a3",n.lineWidth=1+s()*2.4,n.lineCap="round",Vr(n,256,l,u,60,(f,d)=>{n.beginPath(),n.moveTo(f,d),n.lineTo(f+(s()-.5)*6,d+h),n.stroke()})}for(let c=0;c<55;c++){const l=18+s()*220,u=s()*256,h=1.5+s()*3.6;n.globalAlpha=.72,n.fillStyle=["#dfd2ba","#a49a86","#efe4cf","#8e836f"][Math.floor(s()*4)],Vr(n,256,l,u,8,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*.72,s()*3,0,ze),n.fill()}),n.globalAlpha=.3,n.fillStyle="#5e5242",n.beginPath(),n.ellipse(l+1,u+h*.55,h,h*.35,0,0,ze),n.fill()}n.globalAlpha=1,n.globalCompositeOperation="destination-in";const a=n.createLinearGradient(0,0,256,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.16,"rgba(0,0,0,0.82)"),a.addColorStop(.3,"rgba(0,0,0,1)"),a.addColorStop(.7,"rgba(0,0,0,1)"),a.addColorStop(.84,"rgba(0,0,0,0.82)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.globalCompositeOperation="source-over",fn(e,{aniso:i,wrapS:en,wrapT:pr})}function Yv(i){const e=hn(256,256),n=e.getContext("2d"),s=ui(7171);n.fillStyle="#705038",n.fillRect(0,0,256,256);for(let o=0;o<70;o++){const a=s()*256,c=s()*256,l=8+s()*22;n.globalAlpha=.22,n.fillStyle=["#5e402c","#7d5a3f","#8a6547","#634631"][Math.floor(s()*4)],n.beginPath(),n.ellipse(a,c,l,l*.55,s()*.5-.25,0,ze),n.fill()}n.globalAlpha=1;const r=4;for(let o=0;o<r;o++){const a=(o+.5)*(256/r),c=n.createLinearGradient(0,a-32,0,a+32);c.addColorStop(0,"rgba(53,34,22,0)"),c.addColorStop(.42,"rgba(53,34,22,0.52)"),c.addColorStop(.5,"rgba(40,25,16,0.72)"),c.addColorStop(.58,"rgba(53,34,22,0.42)"),c.addColorStop(1,"rgba(53,34,22,0)"),n.fillStyle=c,n.fillRect(0,a-32,256,64);const l=n.createLinearGradient(0,a-28,0,a+28);l.addColorStop(0,"rgba(178,134,94,0)"),l.addColorStop(.5,"rgba(178,134,94,0.3)"),l.addColorStop(1,"rgba(178,134,94,0)"),n.fillStyle=l,n.fillRect(0,a-28,256,56),n.strokeStyle="rgba(48,30,19,0.55)",n.lineWidth=4,n.beginPath();for(let u=0;u<=256;u+=8){const h=a+Math.sin(u*.07+o*1.9)*3.5;u===0?n.moveTo(u,h):n.lineTo(u,h)}n.stroke()}for(let o=0;o<420;o++){const a=s()*256,c=s()*256,l=.8+s()*2.8;n.globalAlpha=.3+s()*.45,n.fillStyle=s()<.5?"#3f2a1b":s()<.8?"#9a7352":"#b08a66",n.beginPath(),n.ellipse(a,c,l,l*(.5+s()*.5),s()*3,0,ze),n.fill()}return n.globalAlpha=1,fn(e,{aniso:i,repeat:!1,wrapS:en,wrapT:en})}function Zv(i){const e=hn(256,256),n=e.getContext("2d"),s=ui(9001);n.fillStyle="#e1cfaf",n.fillRect(0,0,256,256);for(let r=0;r<4;r++){const o=r*64;n.fillStyle=["rgba(255,246,222,0.22)","rgba(142,104,60,0.10)","rgba(255,246,222,0.1)","rgba(110,80,45,0.12)"][r],n.fillRect(o,0,64,256);for(let a=0;a<16;a++){const c=o+6+s()*52;n.strokeStyle=s()<.55?"rgba(107,76,42,0.26)":"rgba(255,247,226,0.24)",n.lineWidth=.8+s()*1.6,n.beginPath(),n.moveTo(c,0);for(let l=0;l<=256;l+=16)n.lineTo(c+Math.sin(l*.045+s()*4)*2.2,l);n.stroke()}if(s()<.6){const a=o+18+s()*28,c=30+s()*196;n.strokeStyle="rgba(96,66,36,0.35)",n.lineWidth=1.3,n.beginPath(),n.ellipse(a,c,4.5,7.5,.2,0,ze),n.stroke(),n.beginPath(),n.ellipse(a,c,2,3.6,.2,0,ze),n.stroke()}n.fillStyle="rgba(82,56,30,0.34)",n.fillRect(o,0,2,256),n.fillStyle="rgba(255,247,228,0.3)",n.fillRect(o+2,0,1.5,256)}return fn(e,{aniso:i})}function Kv(i){const e=hn(256,256),n=e.getContext("2d"),s=ui(2211);n.fillStyle="#b96746",n.fillRect(0,0,256,256);const r=8,o=256/r,a=42;for(let c=0;c<r;c++){const l=c*o,u=c%2===0?0:-a/2;for(let h=u;h<256+a;h+=a){const f=["#c97450","#bd6545","#d2835c","#b25a3f","#c66f4d","#cf7c55"][Math.floor(s()*6)];n.fillStyle=f,n.beginPath(),n.roundRect(h+1.5,l+1,a-3,o-3,[1,1,7,7]),n.fill(),n.fillStyle="rgba(80,44,28,0.16)",n.fillRect(h+4,l+o-8,a-8,3),n.fillStyle="rgba(255,220,180,0.2)",n.fillRect(h+5,l+4,a-10,2.5)}n.fillStyle="rgba(70,35,22,0.36)",n.fillRect(0,l+o-2.5,256,3)}return fn(e,{aniso:i})}function Jv(i){const e=hn(256,256),n=e.getContext("2d"),s=ui(5555);n.fillStyle="#8d897e",n.fillRect(0,0,256,256);const r=5,o=256/r;for(let a=0;a<r;a++){const c=a*o,l=a%2===0?-10:-35;for(let u=l;u<306;u+=52+s()*10){const h=44+s()*8,f=o-8;n.fillStyle=["#b4ad9c","#a39d90","#c2b9a5","#98948a","#b9b09c","#a8a08f"][Math.floor(s()*6)],n.beginPath(),n.roundRect(u+3,c+4,h,f,9+s()*6),n.fill(),n.fillStyle="rgba(255,250,235,0.2)",n.beginPath(),n.roundRect(u+8,c+7,h-12,f*.3,6),n.fill()}}for(let a=0;a<350;a++)n.fillStyle=s()<.5?"rgba(70,68,62,0.16)":"rgba(255,250,238,0.18)",n.fillRect(s()*256,s()*256,1.5+s()*2.5,1.5+s()*2);return fn(e,{aniso:i})}function jv(i){const e=hn(256,256),n=e.getContext("2d"),s=ui(8123);n.fillStyle="#d8c6ab",n.fillRect(0,0,256,256);const r=21,o=52,a=5;let c=0;for(let l=0;l<256+r;l+=r+a,c++){const u=c%2===0?0:-28.5;for(let h=u;h<256+o;h+=o+a)n.fillStyle=["#b86a52","#a85c47","#c47a5f","#b1614a","#cf8a6e","#9e5541"][Math.floor(s()*6)],n.beginPath(),n.roundRect(h,l,o,r,3),n.fill(),n.fillStyle="rgba(255,220,190,0.16)",n.fillRect(h+3,l+3,o-6,3)}return fn(e,{aniso:i})}function Qv(i){const e=hn(256,256),n=e.getContext("2d"),s=ui(3311);n.fillStyle="#f2e6d1",n.fillRect(0,0,256,256);for(let r=0;r<55;r++){const o=s()*256,a=s()*256,c=15+s()*45;n.fillStyle=s()<.5?"rgba(212,190,155,0.16)":"rgba(255,250,238,0.3)",n.beginPath(),n.ellipse(o,a,c,c*.6,s()*3,0,ze),n.fill()}for(let r=0;r<850;r++)n.fillStyle=s()<.5?"rgba(150,125,90,0.13)":"rgba(255,255,250,0.3)",n.fillRect(s()*256,s()*256,1+s()*2.4,1+s()*2.4);return fn(e,{aniso:i})}function t_(i){const e=hn(128,128),n=e.getContext("2d"),s=ui(6060);n.fillStyle="#8d6b4e",n.fillRect(0,0,128,128);for(let r=0;r<46;r++){const o=s()*128,a=1.5+s()*4;n.strokeStyle=s()<.55?"rgba(68,47,32,0.45)":"rgba(190,156,116,0.36)",n.lineWidth=a,n.beginPath(),n.moveTo(o,-5);for(let c=0;c<=136;c+=12)n.lineTo(o+Math.sin(c*.08+r)*4,c);n.stroke()}return fn(e,{aniso:i})}function e_(i){const e=hn(128,128),n=e.getContext("2d"),s=ui(6161);n.fillStyle="#e9e1d1",n.fillRect(0,0,128,128);for(let r=0;r<34;r++){const o=s()*128,a=s()*128,c=5+s()*14,l=2+s()*4;n.fillStyle="rgba(55,48,40,0.72)",n.beginPath(),n.ellipse(o,a,c,l,0,0,ze),n.fill()}for(let r=0;r<14;r++)n.fillStyle="rgba(170,154,128,0.35)",n.fillRect(s()*128,s()*128,2+s()*3,20+s()*40);return fn(e,{aniso:i})}function n_(i){const e=hn(64,64),n=e.getContext("2d");for(let s=0;s<4;s++)n.fillStyle=s%2===0?"#f6ecd7":"#5d8a64",n.fillRect(s*16,0,16,64);n.fillStyle="rgba(60,70,50,0.05)";for(let s=0;s<64;s+=3)n.fillRect(0,s,64,1);return fn(e,{aniso:i})}function i_(i){const n=hn(128,128),s=n.getContext("2d"),r=ui(3030),o=["#5c8a3e","#6f9c49","#84ad56","#98bd64","#4f7c38","#a8c873"];s.lineCap="round";for(let a=0;a<13;a++){const c=64+(r()-.5)*42,l=c+(r()-.5)*78,u=8+r()*44,h=c+(l-c)*.2+(r()-.5)*16,f=128-(128-u)*.62;s.strokeStyle=o[Math.floor(r()*o.length)],s.lineWidth=3.5+r()*3.5,s.beginPath(),s.moveTo(c,132),s.quadraticCurveTo(h,f,l,u),s.stroke(),s.strokeStyle="rgba(210,230,150,0.35)",s.lineWidth=1.2,s.beginPath(),s.moveTo(c+1,124),s.quadraticCurveTo(h+1,f,l,u+3),s.stroke()}return fn(n,{aniso:i,repeat:!1,wrapS:en,wrapT:en})}function zo(i,t,e,n){const o=hn(64,96),a=o.getContext("2d");a.lineCap="round",a.strokeStyle="#5f8a48",a.lineWidth=3.2,a.beginPath(),a.moveTo(32,96),a.quadraticCurveTo(28,72,32,46),a.stroke(),a.fillStyle="#6d9850";for(const c of[-1,1])a.beginPath(),a.ellipse(32+c*10,72-(c>0?8:0),10,4.4,c*.6,0,ze),a.fill();a.fillStyle=i;for(let c=0;c<6;c++){const l=c/6*ze+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*11,36+Math.sin(l)*11,10,7,l,0,ze),a.fill()}a.fillStyle=t,a.globalAlpha=.35;for(let c=0;c<6;c++){const l=c/6*ze+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*15,36+Math.sin(l)*15,4,3,l,0,ze),a.fill()}return a.globalAlpha=1,a.fillStyle=e,a.beginPath(),a.arc(32,36,6.5,0,ze),a.fill(),a.fillStyle="rgba(255,255,255,0.45)",a.beginPath(),a.arc(30,34,2.4,0,ze),a.fill(),fn(o,{aniso:n,repeat:!1,wrapS:en,wrapT:en})}function s_(i){const e=hn(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,240,200,0.9)"),s.addColorStop(.6,"rgba(255,220,140,0.3)"),s.addColorStop(1,"rgba(255,220,140,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),fn(e,{aniso:i,repeat:!1,wrapS:en,wrapT:en})}function ic(i){const e=hn(128,128),n=e.getContext("2d");if(n.fillStyle="rgba(20,35,24,0.24)",n.beginPath(),n.ellipse(64,118,28,6,0,0,ze),n.fill(),n.fillStyle="#fff8e8",n.strokeStyle="#2f5135",n.lineWidth=7,n.beginPath(),n.arc(64,56,44,0,ze),n.fill(),n.stroke(),n.strokeStyle="rgba(233,181,84,0.8)",n.lineWidth=3,n.beginPath(),n.arc(64,56,35,0,ze),n.stroke(),i==="wheat")for(const[s,r]of[[-13,-.32],[0,0],[13,.32]]){n.save(),n.translate(64+s*.45,86),n.rotate(r),n.strokeStyle="#b38032",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-36),n.stroke();for(let o=0;o<4;o++)n.fillStyle=o%2?"#f1c45e":"#e7b247",n.strokeStyle="#b38032",n.lineWidth=2,n.beginPath(),n.ellipse(-6,-38-o*8,6,9,-.5,0,ze),n.fill(),n.stroke(),n.beginPath(),n.ellipse(6,-41-o*8,6,9,.5,0,ze),n.fill(),n.stroke();n.restore()}else if(i==="carrot"){n.save(),n.translate(64,62),n.strokeStyle="#5e9245",n.lineWidth=5,n.lineCap="round";for(const[s,r]of[[-.5,24],[0,30],[.5,24]])n.beginPath(),n.moveTo(0,4),n.quadraticCurveTo(Math.sin(s)*r*.5,-r*.55,Math.sin(s)*r,-r),n.stroke();n.fillStyle="#ef8b3a",n.strokeStyle="#b05a22",n.lineWidth=3.5,n.beginPath(),n.moveTo(-15,2),n.quadraticCurveTo(-14,16,0,36),n.quadraticCurveTo(14,16,15,2),n.quadraticCurveTo(0,-5,-15,2),n.fill(),n.stroke(),n.strokeStyle="rgba(160,75,25,0.6)",n.lineWidth=2.4;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(-8+s*1.2,8+s*7),n.lineTo(3+s*.8,7+s*7),n.stroke();n.restore()}else{n.fillStyle="#eb8b3c",n.strokeStyle="#a9541e",n.lineWidth=3.5;for(const[s,r,o]of[[-17,14,21],[17,14,21],[0,15,24]])n.beginPath(),n.ellipse(64+s,62,r,o,0,0,ze),n.fill(),n.stroke();n.fillStyle="#f5a553",n.beginPath(),n.ellipse(64,60,8,21,0,0,ze),n.fill(),n.strokeStyle="#4e7a3d",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(64,42),n.quadraticCurveTo(65,31,73,29),n.stroke()}return fn(e,{repeat:!1,mip:!1})}function r_(i,t={}){const{width:e=512,height:n=144,bg:s="#2d4a33",fg:r="#f8efdc",accent:o="#e9b554",border:a="#e9b554"}=t,c=hn(e,n),l=c.getContext("2d");return l.fillStyle=s,l.beginPath(),l.roundRect(3,3,e-6,n-6,22),l.fill(),l.strokeStyle=a,l.lineWidth=5,l.beginPath(),l.roundRect(12,12,e-24,n-24,15),l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle=r,l.font=`600 ${n*.46}px "Fraunces Variable", Georgia, serif`,l.fillText(i[0],e/2,i[1]?n*.42:n*.52),i[1]&&(l.fillStyle=o,l.font=`800 ${n*.17}px "Nunito Variable", system-ui, sans-serif`,l.fillText(i[1].toUpperCase(),e/2,n*.74)),fn(c,{repeat:!1,mip:!1})}function o_(){const e=hn(640,190),n=e.getContext("2d");n.fillStyle="#f6ecd8",n.beginPath(),n.roundRect(6,6,628,178,34),n.fill(),n.strokeStyle="#2f5135",n.lineWidth=8,n.beginPath(),n.roundRect(14,14,612,162,28),n.stroke(),n.textAlign="center",n.fillStyle="#2f5135",n.font='600 92px "Fraunces Variable", Georgia, serif',n.fillText("ReFarm",640/2,100),n.fillStyle="#b18036",n.font='800 24px "Nunito Variable", system-ui, sans-serif',n.fillText("GROWN WITH CARE",640/2,154),n.fillStyle="#6f9852";for(const s of[-1,1])n.save(),n.translate(640/2+s*185,72),n.rotate(s*.55),n.beginPath(),n.ellipse(0,0,24,11,0,0,ze),n.fill(),n.restore();return fn(e,{repeat:!1,mip:!1})}function a_(i){const t=Math.min(4,i.capabilities.getMaxAnisotropy?.()||1);return{grass:qv(t),path:$v(t),soil:Yv(t),wood:Zv(t),roof:Kv(t),stone:Jv(t),brick:jv(t),plaster:Qv(t),bark:t_(t),barkWhite:e_(t),awning:n_(t),tuft:i_(t),glow:s_(t),flowerWhite:zo("#fffdf4","#e8e1cf","#f0bf3f",t),flowerYellow:zo("#f5cd4f","#dba73c","#b87a2a",t),flowerPink:zo("#f3a6b8","#da7f98","#f2c84a",t),flowerLilac:zo("#b9a4e3","#927cc5","#f2cc58",t)}}const ve={START:{x:.8,z:10.4},BOUNDARY_RADIUS:32.5,FIELD:{xs:[-9.3,-6.2,-3.1],zs:[1.2,4.25,7.3],frameSize:2.62},POND:{x:13.5,z:-1.2,r:4.35},STAND:{x:5.4},WELL:{x:1.2,z:-2.8},BARN:{x:-10.6,z:-11.2},WINDMILL:{x:15.5,z:-18.5},GARDEN:{minX:1.2,maxX:4,minZ:-6.65,maxZ:-4.25},PATHS:[{name:"lane",width:2.3,surface:"gravel",pts:[[.95,16.2],[.8,11.4],[1.25,7.7],[2.3,4.7],[3.6,2.4],[4.75,1.45]]},{name:"cottage",width:1.9,surface:"dirt",pts:[[3.55,2.45],[4.45,.1],[5.25,-2.6],[5.55,-4.75]]},{name:"field",width:1.55,surface:"dirt",pts:[[2,5],[.4,5.05],[-1.3,4.9],[-2.2,4.3]]},{name:"pond",width:1.5,surface:"gravel",pts:[[4.75,1.45],[6.2,.85],[8,.25],[8.95,-.45]]}],STATIONS:[{id:"home",name:"Rosewood Cottage",x:5.5,z:-4.55,radius:2.35},{id:"stand",name:"Farm Stand",x:5.4,z:2.95,radius:2.55},{id:"well",name:"Old Stone Well",x:1.2,z:-2.8,radius:2.2},{id:"pond",name:"Willow Pond",x:13.5,z:-1.2,radius:6.6}]},Pn={wheat:{name:"Wheat",seedCost:4,sell:12,growTime:26,seedPack:3,color:"#e9b554",xp:8},carrot:{name:"Carrot",seedCost:6,sell:20,growTime:34,seedPack:3,color:"#ef8c3c",xp:12},pumpkin:{name:"Pumpkin",seedCost:11,sell:44,growTime:48,seedPack:2,color:"#ea8738",xp:20}},ki={egg:{name:"Fresh Egg",sell:10,icon:"egg",tone:"egg"},wool:{name:"Fluffy Wool",sell:28,icon:"wool",tone:"wool"},feather:{name:"Soft Feather",sell:7,icon:"feather",tone:"feather"}},Ln=[{id:"clucky",type:"chicken",kind:"Hen",name:"Clucky",product:"egg",color:16050127,accent:14254922,zone:{x:9.3,z:6.9,r:1.85}},{id:"nugget",type:"chicken",kind:"Hen",name:"Nugget",product:"egg",color:15185243,accent:12151615,zone:{x:9.2,z:6.8,r:1.9}},{id:"pip",type:"chicken",kind:"Hen",name:"Pip",product:"egg",color:13466448,accent:10112820,zone:{x:9.4,z:7,r:1.8}},{id:"clover",type:"sheep",kind:"Ewe",name:"Clover",product:"wool",color:15985368,accent:4931640,zone:{x:-6.1,z:11.7,r:2}},{id:"biscuit",type:"sheep",kind:"Ram",name:"Biscuit",product:"wool",color:15721421,accent:5325626,zone:{x:-4.3,z:13.2,r:1.75}},{id:"puddles",type:"duck",kind:"Duck",name:"Puddles",product:"feather",color:16249314,accent:15040826,zone:{x:11,z:-.8,r:.85}},{id:"daisy",type:"duck",kind:"Duck",name:"Daisy",product:"feather",color:15918792,accent:14513460,zone:{x:11.3,z:-1.7,r:.8}}],ws=["hoe","water","wheat","carrot","pumpkin"],zn=Math.PI*2;function Ci(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ih(i,t,e){const n=i.attributes.uv;if(!n)return i;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}class sh{constructor(){this.buckets=new Map}add(t,e,n){let s=this.buckets.get(t);s||(s=[],this.buckets.set(t,s));let r=e.index?e.toNonIndexed():e;if(r.attributes.normal||r.computeVertexNormals(),!r.attributes.uv){const o=r.attributes.position.count;r.setAttribute("uv",new We(new Float32Array(o*2),2))}for(const o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&r.deleteAttribute(o);r.morphAttributes={},r.clearGroups(),r.applyMatrix4(n),s.push(r)}build(t){let e=0;for(const[n,s]of this.buckets){if(!n||!n.isMaterial){console.warn("ReFarm: skipped a batch with a missing material");continue}const r=_r(s,!1);if(!r){console.warn("ReFarm: could not merge a batch for",n.name||n.uuid);continue}const o=new Tt(r,n);o.castShadow=!n.userData.noCast,o.receiveShadow=!n.userData.noReceive,o.matrixAutoUpdate=!1,o.updateMatrix(),t.add(o),s.forEach(a=>a.dispose()),e++}return this.buckets.clear(),e}}function c_(i,t,e,n=0,s=0,r=0,o=1,a=1,c=1){const l=new In(n,s,r,"YXZ");return new Me().compose(new D(i,t,e),new ci().setFromEuler(l),new D(o,a,c))}function Wn(i,t,e,n,s,r,o={}){const{rx:a=0,ry:c=0,rz:l=0,sx:u=1,sy:h=1,sz:f=1,uv:d=null}=o;d&&(Array.isArray(d)?ih(e,d[0],d[1]):ih(e,d,d)),i.add(t,e,c_(n,s,r,a,c,l,u,h,f))}function z(i,t,e,n,s,r,o,a,c={}){Wn(i,t,new gn(e,n,s),r,o,a,c)}function ce(i,t,e,n,s,r,o,a,c={}){const l=c.seg??10;Wn(i,t,new ke(e,n,s,l,1,!!c.open),r,o,a,c)}function on(i,t,e,n,s,r,o,a={}){const c=a.seg??10;Wn(i,t,new xi(e,n,c,1,!!a.open),s,r,o,a)}function Nn(i,t,e,n,s,r,o={}){Wn(i,t,new jt(e,o.ws??10,o.hs??7),n,s,r,o)}function _n(i,t,e,n,s,r,o={}){Wn(i,t,new ai(e,o.detail??1),n,s,r,o)}function wf(i,t,e,n,s,r,o,a={}){const c=new Hn(e,n),l=new Ji({map:t,roughness:.62,metalness:0,transparent:!!a.transparent,side:a.doubleSide?Xe:Bi}),u=new Tt(c,l);return u.position.set(s,r,o),u.rotation.set(a.rx??0,a.ry??0,a.rz??0),u.receiveShadow=!0,i.add(u),u}function rh(i,t,e,n,s,r,o={}){const{batch:a,mats:c}=i,{shutters:l=!0,flowerBox:u=!0}=o;if(z(a,c.woodCream,s+.34,.14,.18,t,e+r/2+.07,n,{uv:[1,.2]}),z(a,c.woodCream,s+.34,.14,.18,t,e-r/2-.07,n,{uv:[1,.2]}),z(a,c.woodCream,.14,r,.18,t-s/2-.07,e,n,{uv:[.2,1]}),z(a,c.woodCream,.14,r,.18,t+s/2+.07,e,n,{uv:[.2,1]}),z(a,c.glass,s,r,.06,t,e,n+.035),z(a,c.woodCream,.055,r,.08,t,e,n+.07),z(a,c.woodCream,s,.055,.08,t,e,n+.07),z(a,c.woodCream,s+.16,.07,.24,t,e-r/2-.15,n+.07),l)for(const h of[-1,1]){z(a,c.matShutter,.36,r+.14,.07,t+h*(s/2+.36),e,n+.05,{uv:[.5,1]});for(let f=-1;f<=1;f++)z(a,c.matShutterDark,.28,.045,.03,t+h*(s/2+.36),e+f*r*.28,n+.095)}if(u){z(a,c.woodDark,s+.2,.22,.28,t,e-r/2-.29,n+.2,{uv:[1,.3]}),z(a,c.soilBase,s+.12,.06,.2,t,e-r/2-.17,n+.2,{uv:[1,.25]});const h=Ci(Math.floor(t*37+e*11)),f=[c.blossomPink,c.blossomYellow,c.blossomWhite,c.blossomLilac,c.blossomRed];for(let d=0;d<6;d++){const m=t-s/2+.1+d/5*(s-.2)+(h()-.5)*.06;_n(a,c.foliageC,.11,m,e-r/2-.1+h()*.04,n+.22+(h()-.5)*.08,{detail:0,sx:1.15,sy:.8,sz:1}),_n(a,f[Math.floor(h()*f.length)],.075,m+(h()-.5)*.1,e-r/2-0+h()*.08,n+.27+(h()-.5)*.07,{detail:0})}}}function oh(i,t,e,n,s,r,o){const{batch:a,mats:c}=i,l=e+t*.05;z(a,c.woodCream,.18,.14,r+.34,l,n+o/2+.07,s,{uv:[.2,1]}),z(a,c.woodCream,.18,.14,r+.34,l,n-o/2-.07,s,{uv:[.2,1]}),z(a,c.woodCream,.18,o,.14,l,n,s-r/2-.07,{uv:[1,.2]}),z(a,c.woodCream,.18,o,.14,l,n,s+r/2+.07,{uv:[1,.2]}),z(a,c.glass,.06,o,r,e+t*.035,n,s),z(a,c.woodCream,.08,o,.055,e+t*.07,n,s),z(a,c.woodCream,.08,.055,r,e+t*.07,n,s);for(const u of[-1,1])z(a,c.matShutter,.07,o+.14,.36,e+t*.06,n,s+u*(r/2+.36),{uv:[.5,1]});z(a,c.woodCream,.26,.08,r+.16,e+t*.1,n-o/2-.15,s)}function l_(i){const{batch:t,mats:e,scene:n}=i,s=5.5,r=-7.2,o=-11.4,a=-9.3,c=6.4,l=3.45;z(t,e.stone,c+.34,.35,4.6,s,.175,a,{uv:[5,.8]}),z(t,e.plaster,c,3.1,4.2,s,.35+1.55,a,{uv:[3.2,1.6]});for(const v of[-1,1]){for(const E of[-1,1])z(t,e.woodDark,.17,3.16,.17,s+v*(c/2-.02),1.9,a+E*2.08,{uv:[.25,2.6]});z(t,e.woodDark,.14,.18,4.28,s+v*(c/2+.03),l-.03,a,{uv:[.25,2.8]}),z(t,e.woodDark,.14,.16,4.28,s+v*(c/2+.03),.43,a,{uv:[.25,2.8]})}z(t,e.woodDark,c+.12,.17,.14,s,l-.03,r+.03,{uv:[3.6,.25]}),z(t,e.woodDark,c+.12,.15,.14,s,.43,r+.03,{uv:[3.6,.25]}),z(t,e.woodDark,c+.12,.17,.14,s,l-.03,o-.03,{uv:[3.6,.25]});const u=new Al;u.moveTo(-c/2,0),u.lineTo(c/2,0),u.lineTo(0,2.42),u.closePath();const h=new pa(u,{depth:.16,bevelEnabled:!1});Wn(t,e.plaster,h,s,l,r-.1,{uv:[.28,.28]}),z(t,e.woodDark,.13,2.45,.1,s,l+1.18,r+.08),z(t,e.woodDark,2.9,.13,.1,s,l+.95,r+.08);for(const v of[-1,1])z(t,e.woodDark,2.25,.11,.09,s+v*1.45,l+.42,r+.07,{rz:v*-.56});z(t,e.woodCream,.86,.08,.14,s,l+1.26,r+.1),z(t,e.woodCream,.86,.08,.14,s,l+.6,r+.1),z(t,e.woodCream,.08,.74,.14,s-.39,l+.93,r+.1),z(t,e.woodCream,.08,.74,.14,s+.39,l+.93,r+.1),z(t,e.glass,.72,.6,.06,s,l+.93,r+.11),z(t,e.woodCream,.045,.62,.08,s,l+.93,r+.15),z(t,e.woodCream,.72,.045,.08,s,l+.93,r+.15);const f=Math.atan2(2.4,3.2),d=3.95,m=d/Math.cos(f);for(const v of[-1,1]){const E=s+v*d*.5,C=l+(3.2-d*.5)*Math.tan(f)+.11;z(t,e.roof,m,.2,5.35,E,C,a-.12,{rz:-v*f,uv:[4.2,4.4]})}z(t,e.roofRidge,.34,.16,5.42,s,l+2.42,a-.12,{uv:[.4,4]});for(const v of[-1,1])z(t,e.woodCream,.1,.2,5.4,s+v*3.92,l-.53,a-.12);z(t,e.brick,.74,3.3,.74,7.55,5.35,-9.95,{uv:[1.1,4.2]}),z(t,e.stone,.9,.16,.9,7.55,7.04,-9.95,{uv:[1.5,.3]}),z(t,e.stone,.54,.22,.54,7.55,7.2,-9.95,{uv:[.9,.4]}),rh(i,3.65,2,r+.06,1.08,1.02),rh(i,7.42,2,r+.06,1.02,1.02),oh(i,-1,s-c/2,1.95,-9.15,.95,.95),oh(i,1,s+c/2,1.95,-9.15,.95,.95),z(t,e.woodCream,.14,2.1,.16,s-.55,1.42,r+.06,{uv:[.2,1.8]}),z(t,e.woodCream,.14,2.1,.16,s+.55,1.42,r+.06,{uv:[.2,1.8]});const x=new li(.5,.07,6,22,Math.PI);Wn(t,e.woodCream,x,s,2.33,r+.06,{uv:[2.4,.3]}),z(t,e.matDoor,.96,1.98,.09,s,1.34,r+.03,{uv:[.8,1.7]});const g=new xr(.48,22,0,Math.PI);Wn(t,e.matDoor,g,s,2.33,r+.08);for(const v of[-.26,0,.26])z(t,e.matDoorDark,.035,1.95,.03,s+v,1.34,r+.085);const p=new li(.155,.038,6,16);Wn(t,e.brass,p,s,2.03,r+.1),Wn(t,e.glass,new xr(.135,16),s,2.03,r+.095),Nn(t,e.brass,.06,s+.34,1.38,r+.12,{ws:8,hs:6}),z(t,e.stone,1.36,.09,.55,s,.4,r+.3,{uv:[1.6,.5]}),z(t,e.wood,3.62,.2,1.55,s,.31,-6.43,{uv:[3.2,1.4]}),z(t,e.woodDark,3.7,.16,.16,s,.22,-5.68,{uv:[3.2,.2]}),z(t,e.wood,2.3,.14,.5,s,.25,-5.5,{uv:[2.2,.5]}),z(t,e.stone,2.5,.12,.5,s,.1,-5.08,{uv:[2.2,.5]});for(const v of[-1,1]){const E=s+v*1.64;z(t,e.woodCream,.15,2.46,.15,E,1.63,-5.86,{uv:[.25,2]}),z(t,e.woodCream,.2,.12,.2,E,2.86,-5.86),z(t,e.stone,.26,.22,.26,E,.31,-5.86,{uv:[.4,.4]}),z(t,e.woodCream,.07,.08,1.35,E,1.18,-6.5),z(t,e.woodCream,.06,.06,1.35,E,.66,-6.5);for(let A=0;A<4;A++)z(t,e.woodCream,.055,.5,.055,E,.92,-6-A*.34);const C=s+v*1.2;z(t,e.woodCream,.74,.08,.07,C,1.18,-5.86),z(t,e.woodCream,.74,.06,.06,C,.66,-5.86);for(let A=0;A<3;A++)z(t,e.woodCream,.055,.5,.055,s+v*(.86+A*.3),.92,-5.86)}z(t,e.woodCream,3.62,.16,.16,s,2.84,-5.86,{uv:[3.2,.25]});for(const v of[-1,1])z(t,e.woodCream,.14,.14,1.4,s+v*1.64,2.86,-6.52);z(t,e.roof,3.9,.13,1.9,s,3.03,-6.52,{rx:.14,uv:[3.2,1.5]}),z(t,e.woodCream,3.9,.1,.1,s,2.915,-5.59),z(t,e.woodDark,1.64,.54,.08,s,2.2,-5.86,{uv:[1.5,.5]});for(const v of[-1,1])ce(t,e.metalDark,.018,.018,.42,s+v*.62,2.7,-5.86,{seg:5});wf(n,o_(),1.56,.464,s,2.2,-5.81),z(t,e.metalDark,.06,.06,.3,6.86,2.9,r+.17),ce(t,e.metalDark,.018,.018,.28,6.86,2.75,r+.3,{seg:5}),z(t,e.lantern,.2,.28,.2,6.86,2.5,r+.3),z(t,e.metalDark,.27,.06,.27,6.86,2.67,r+.3),z(t,e.metalDark,.24,.05,.24,6.86,2.34,r+.3),ce(t,e.metalDark,.018,.018,.32,s-1.64,2.62,-5.62,{seg:5}),z(t,e.lantern,.2,.27,.2,s-1.64,2.36,-5.62),z(t,e.metalDark,.27,.06,.27,s-1.64,2.52,-5.62),z(t,e.metalDark,.23,.05,.23,s-1.64,2.2,-5.62);const b=Ci(1414),w=[e.foliageA,e.foliageB,e.foliageC];for(const[v,E,C,A]of[[8.95,.48,-6.85,.55],[8.45,.36,-6.55,.4],[2.05,.42,-6.9,.45]]){for(let R=0;R<4;R++)_n(t,w[R%3],A*(.7+b()*.4),v+(b()-.5)*A*1.2,E+(b()-.5)*A*.5,C+(b()-.5)*A*.9,{detail:1,sy:.85});for(let R=0;R<7;R++)_n(t,[e.blossomPink,e.blossomWhite,e.blossomLilac][R%3],.075+b()*.035,v+(b()-.5)*A*1.6,E+.15+b()*A*.7,C+.2+b()*A*.7,{detail:0})}return{smokeOrigin:new D(7.55,7.36,-9.95),porchLight:new D(5.5-1.64,2.36,-5.42),catSpot:new D(4.38,.41,-6.4)}}function u_(i){const{batch:t,mats:e}=i,n=ve.BARN.x,s=ve.BARN.z,r=6.2;z(t,e.stone,r+.34,.34,5.3,n,.17,s,{uv:[5,.8]}),z(t,e.barnRed,r,3.65,5,n,.3+1.825,s,{uv:[5.2,3.2]});for(const f of[-1,1])for(const d of[-1,1])z(t,e.woodCream,.17,3.7,.17,n+f*(r/2-.01),2.12,s+d*2.5,{uv:[.25,3]});for(const f of[s-2.53,s+2.53])z(t,e.woodCream,r+.2,.18,.12,n,3.94,f,{uv:[5,.25]});const o=new Al;o.moveTo(-r/2,0),o.lineTo(r/2,0),o.lineTo(2.55,.95),o.lineTo(1.55,1.9),o.lineTo(0,2.45),o.lineTo(-1.55,1.9),o.lineTo(-2.55,.95),o.closePath();for(const f of[s+2.43,s-2.56])Wn(t,e.barnRed,new pa(o,{depth:.14,bevelEnabled:!1}),n,3.6,f,{uv:[.3,.3]});const a=[[0,2.52],[1.55,1.95],[2.8,1],[3.48,-.12]];for(const f of[-1,1])for(let d=0;d<a.length-1;d++){const[m,x]=a[d],[g,p]=a[d+1],b=(m+g)/2,w=(x+p)/2,v=g-m,E=p-x,C=Math.hypot(v,E)+(d===a.length-2?.18:.04),A=Math.atan2(E,v);z(t,e.barnRoof,C,.2,5.72,n+f*b,3.6+w+.07,s-.06,{rz:f*A,uv:[C/1.2,4.6]})}z(t,e.roofRidgeBarn,.34,.15,5.74,n,6.2,s-.06,{uv:[.4,4.6]});const c=s+2.53;z(t,e.barnDoor,1.22,2.8,.1,n-.64,1.52,c,{uv:[1.1,2.5]}),z(t,e.barnDoor,1.22,2.8,.1,n+.64,1.52,c,{uv:[1.1,2.5]});for(const f of[-1,1]){z(t,e.woodCream,.18,3.02,.16,n+f*1.36,1.62,c+.02,{uv:[.25,2.4]});const d=n+f*.64;z(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:.41}),z(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:-.41}),z(t,e.woodCream,1.22,.13,.09,d,1.52,c+.085),z(t,e.woodCream,1.22,.13,.09,d,.2,c+.085),z(t,e.woodCream,1.22,.13,.09,d,2.86,c+.085)}z(t,e.woodCream,3.02,.18,.16,n,3.12,c+.02,{uv:[3,.25]}),z(t,e.woodCream,1.12,.1,.14,n,5.75,s+2.63),z(t,e.woodCream,1.12,.1,.14,n,4.75,s+2.63),z(t,e.woodCream,.1,1,.14,n-.51,5.25,s+2.63),z(t,e.woodCream,.1,1,.14,n+.51,5.25,s+2.63),z(t,e.barnDoor,.92,.9,.08,n,5.25,s+2.64,{uv:[.8,.8]}),z(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:.79}),z(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:-.79}),z(t,e.woodDark,.16,.15,1.2,n,6.02,s+3.02),ce(t,e.woodDark,.07,.07,.12,n,5.9,s+3.52,{rx:Math.PI/2,seg:8}),ce(t,e.rope,.022,.022,.72,n,5.55,s+3.56,{seg:5});for(const f of[-1,1])z(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),2.26,s+.2),z(t,e.woodCream,.72,.08,.12,n+f*(r/2+.04),1.62,s+.2),z(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s-.14),z(t,e.woodCream,.08,.76,.12,n+f*(r/2+.04),1.94,s+.54),z(t,e.glass,.06,.6,.62,n+f*(r/2+.04),1.94,s+.2),z(t,e.woodCream,.08,.62,.045,n+f*(r/2+.07),1.94,s+.2),z(t,e.woodCream,.08,.045,.62,n+f*(r/2+.07),1.94,s+.2);const l=n-4.15,u=s-1.1;ce(t,e.stone,1.35,1.42,1.3,l,.65,u,{seg:14,uv:[4,1]}),ce(t,e.silo,1.22,1.34,4.6,l,3.6,u,{seg:14,uv:[4,2]});for(let f=0;f<4;f++){const d=.95+f*1.15,m=1.34-f*.03,x=new li(m,.055,5,18);Wn(t,e.metalDark,x,l,d,u,{rx:Math.PI/2})}Nn(t,e.silo,1.3,l,5.9,u,{ws:14,hs:8,sy:.72}),ce(t,e.metalDark,.08,.08,.4,l,6.85,u,{seg:6});const h=[[-6.15,.3,-8.05,.15],[-5.35,.3,-8.25,-.1],[-5.8,.84,-8.15,.05]];for(const[f,d,m,x]of h){z(t,e.straw,.95,.52,.6,f,d,m,{ry:x,uv:[.9,.5]});for(const g of[-.25,.25])z(t,e.rope,.045,.54,.62,f+g,d,m,{ry:x})}}function h_(i){const{batch:t,mats:e}=i,{x:n,z:s}=ve.WINDMILL;ce(t,e.stone,1.55,1.75,2,n,1,s,{seg:12,uv:[5,.9]}),ce(t,e.plaster,.86,1.44,4.35,n,4.15,s,{seg:12,uv:[5,2.4]}),ce(t,e.woodDark,.94,.94,.2,n,6.38,s,{seg:12,uv:[3,.2]}),on(t,e.roof,1.18,1.3,n,7.1,s,{seg:12,uv:[3,1.3]}),Nn(t,e.brass,.12,n,7.82,s,{ws:8,hs:6}),z(t,e.matDoor,.72,1.55,.12,n,1.1,s+1.52,{uv:[.6,1.4]}),z(t,e.woodCream,.9,.12,.16,n,1.95,s+1.47),z(t,e.woodCream,.62,.7,.1,n,4.4,s+1.13,{rx:-.14}),z(t,e.glass,.5,.58,.08,n,4.4,s+1.16,{rx:-.14}),z(t,e.woodCream,.05,.6,.1,n,4.4,s+1.2,{rx:-.14}),z(t,e.woodCream,.52,.05,.1,n,4.4,s+1.2,{rx:-.14})}function f_(i){const{batch:t,mats:e,scene:n}=i,s=ve.STAND.x,r=1.68,o=2.48;z(t,e.wood,3.1,.16,.55,s,.42,r-.45,{uv:[3,.5]}),z(t,e.wood,3.1,2.1,.12,s,1.35,r-.72,{uv:[3,2]});for(const l of[s-1.5,s+1.5])z(t,e.woodDark,.12,2.1,1.05,l,1.35,r-.25,{uv:[.2,2]});for(const l of[1.22,1.85])z(t,e.woodCream,2.86,.09,.5,s,l,r-.4,{uv:[3,.5]});z(t,e.woodCream,3.32,.9,.16,s,.55,o-.12,{uv:[3.2,.9]}),z(t,e.woodDark,3.46,.11,.68,s,1.04,o-.2,{uv:[3.2,.6]});for(const l of[-1,1])z(t,e.woodCream,.16,.9,.75,s+l*1.58,.55,o-.55,{uv:[.9,.8]});for(let l=0;l<5;l++)z(t,e.wood,.05,.78,.05,s-1.3+l*.65,.55,o-.03,{uv:[.1,.8]});for(const l of[-1,1])z(t,e.woodDark,.14,2.72,.14,s+l*1.64,1.36,o-.02,{uv:[.2,2.4]}),z(t,e.woodDark,.14,3.05,.14,s+l*1.64,1.52,r-.72,{uv:[.2,2.6]});z(t,e.woodDark,3.48,.13,.13,s,2.63,o-.02),z(t,e.woodDark,3.48,.13,.13,s,3.02,r-.72),z(t,e.awning,3.88,.075,2.12,s,2.86,r+.22,{rx:.13,uv:[3.4,1.7]}),z(t,e.woodDark,3.92,.07,.08,s,2.7,o+.34);for(let l=0;l<10;l++){const u=s-1.78+l*.395;z(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.38,.26,.045,u,2.58,o+.265),ce(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.19,.19,.045,u,2.45,o+.265,{rx:Math.PI/2,seg:10,open:!1})}z(t,e.woodDark,1.86,.48,.07,s,2.16,o+.19,{uv:[1.8,.4]});for(const l of[-1,1])ce(t,e.metalDark,.018,.018,.25,s+l*.68,2.5,o+.19,{seg:5});wf(n,r_(["FARM STAND","fresh from the field"],{width:560,height:150,bg:"#2f5135",fg:"#f8efdc",accent:"#e9b554",border:"#e9b554"}),1.78,.477,s,2.16,o+.23);const a=1.16,c=o-.2;for(const[l,u]of[[s-1.08,"pumpkin"],[s-.32,"carrot"],[s+.46,"greens"],[s+1.16,"pumpkin"]]){z(t,e.wood,.62,.16,.48,l,a,c,{uv:[.6,.4]}),z(t,e.woodDark,.62,.1,.045,l,a+.04,c+.225),z(t,e.woodDark,.62,.1,.045,l,a+.04,c-.225);const h=Ci(Math.floor(l*100)+7);if(u==="pumpkin")for(const f of[-.14,.15])Nn(t,e.producePumpkin,.14,l+f,a+.2,c+(h()-.5)*.1,{ws:8,hs:6,sy:.82}),ce(t,e.stemGreen,.02,.028,.08,l+f+.01,a+.32,c,{seg:5,rz:.2});else if(u==="carrot")for(let f=0;f<6;f++)on(t,e.produceCarrot,.055,.34,l-.2+f*.08,a+.24,c+(f%2?.07:-.05),{rx:.25+(h()-.5)*.2,rz:.2+(h()-.5)*.3,seg:6}),on(t,e.stemGreen,.05,.16,l-.2+f*.08,a+.44,c+(f%2?.04:-.08),{rx:.25,rz:.2,seg:5});else for(let f=0;f<6;f++)_n(t,f%2?e.produceApple:e.produceGreen,.105,l-.18+f%3*.18,a+.19+Math.floor(f/3)*.11,c+(h()-.5)*.14,{detail:1})}for(let l=0;l<4;l++){const u=s-1.05+l*.7;ce(t,e.jarGlass,.1,.11,.22,u,1.36,r-.38,{seg:9}),ce(t,e.woodDark,.11,.11,.04,u,1.49,r-.38,{seg:9}),ce(t,e.producePumpkin,.085,.085,.12,u,1.33,r-.38,{seg:8})}z(t,e.wood,.8,.55,.7,7.55,.3,1.85,{ry:.2,uv:[.8,.5]}),z(t,e.wood,.7,.5,.62,7.52,.84,1.83,{ry:-.1,uv:[.7,.5]}),Nn(t,e.producePumpkin,.27,7.5,1.28,1.83,{ws:9,hs:7,sy:.8}),ce(t,e.stemGreen,.035,.045,.14,7.52,1.52,1.83,{rz:.2,seg:5});for(const l of[-1,1])z(t,e.lantern,.17,.23,.17,s+l*1.64,2.3,o+.12),z(t,e.metalDark,.23,.05,.23,s+l*1.64,2.44,o+.12),z(t,e.metalDark,.2,.05,.2,s+l*1.64,2.17,o+.12);return{lightPos:new D(s,2.28,o+.35)}}function d_(i){const{batch:t,mats:e}=i,{x:n,z:s}=ve.WELL;ce(t,e.stone,1,1.08,.9,n,.45,s,{seg:12,uv:[4,.8]}),ce(t,e.woodDark,1.08,1.12,.12,n,.92,s,{seg:12,uv:[4,.2]}),ce(t,e.wellWater,.76,.76,.05,n,.94,s,{seg:14});for(let a=0;a<8;a++){const c=a/8*zn+.2;z(t,e.stone,.34,.16,.3,n+Math.cos(c)*.87,1.03,s+Math.sin(c)*.87,{ry:-c+Math.PI/4,uv:[.5,.25]})}for(const a of[-1,1])z(t,e.woodDark,.14,2.15,.14,n+a*.98,1.08,s,{uv:[.2,2]});z(t,e.wood,2.1,.13,.13,n,2.14,s,{uv:[2,.2]}),ce(t,e.woodDark,.09,.09,1.72,n,1.62,s,{rz:Math.PI/2,seg:8}),ce(t,e.rope,.48,.48,.1,n,1.62,s,{rz:Math.PI/2,seg:10,open:!1}),ce(t,e.rope,.02,.02,.62,n+.14,1.28,s,{seg:5}),ce(t,e.wood,.19,.15,.29,n+.14,.83,s,{seg:9}),ce(t,e.metalDark,.2,.2,.045,n+.14,.93,s,{seg:9});for(const a of[-1,1])z(t,e.roof,1.26,.12,1.72,n+a*.43,2.46,s,{rz:-a*.72,uv:[1.3,1.5]});z(t,e.roofRidge,.16,.13,1.75,n,2.87,s,{uv:[.2,1.5]});const r=new li(.19,.022,5,12,Math.PI);Wn(t,e.metalDark,r,n+.14,.98,s,{uv:[1,.2]});const o=Ci(8282);for(let a=0;a<8;a++){const c=o()*zn,l=1.2+o()*.28;ce(t,e.stemGreen,.016,.02,.22,n+Math.cos(c)*l,.11,s+Math.sin(c)*l,{seg:4}),_n(t,a%2?e.blossomWhite:e.blossomYellow,.065,n+Math.cos(c)*l,.25,s+Math.sin(c)*l,{detail:0})}}function p_(i){const{batch:t,mats:e}=i,{minX:n,maxX:s,minZ:r,maxZ:o}=ve.GARDEN,a=Ci(2626);z(t,e.gardenSoil,2.26,.14,1.95,(n+s)/2,.09,(r+o)/2,{uv:[1,1]}),z(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,r+.24,{uv:[2.2,.15]}),z(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,o-.24,{uv:[2.2,.15]}),z(t,e.woodDark,.09,.13,1.85,n+.25,.1,(r+o)/2,{uv:[.15,1.8]}),z(t,e.woodDark,.09,.13,1.85,s-.25,.1,(r+o)/2,{uv:[.15,1.8]});const c=(d,m,x)=>{z(t,e.fence,x?.065:.04,.62,x?.04:.065,d,.42,m,{uv:[.08,.6]}),z(t,e.fence,x?.075:.04,.075,x?.04:.075,d,.76,m,{rz:Math.PI/4})},l=d=>{for(let m=n+.16;m<=s-.14;m+=.235)c(m,d,!0);z(t,e.fence,s-n,.065,.045,(n+s)/2,.26,d),z(t,e.fence,s-n,.065,.045,(n+s)/2,.58,d)},u=d=>{for(let m=r+.16;m<=o-.14;m+=.235)c(d,m,!1);z(t,e.fence,.045,.065,o-r,d,.26,(r+o)/2),z(t,e.fence,.045,.065,o-r,d,.58,(r+o)/2)};l(r),l(o),u(n),u(s);for(const d of[n,s])for(const m of[r,o])z(t,e.fence,.12,.88,.12,d,.44,m,{uv:[.15,.9]}),Nn(t,e.fence,.09,d,.92,m,{ws:8,hs:6});z(t,e.stone,.55,.06,.42,3.62,.06,o+.35,{uv:[.8,.6]});const h=(d,m,x,g,p)=>{ce(t,e.stemGreen,.038,.055,x,d,x/2+.1,m,{rz:g,seg:6});const b=d+Math.sin(g)*x*-.96,w=.1+x*.97;for(const[A,R,S]of[[-1,.42,1],[1,.62,-1],[-1,.78,1]])Nn(t,e.foliageC,.2*S,b+A*.28,.1+x*R-.1,m+.06,{ws:8,hs:5,rz:A*.45,sy:.22,sz:.8});const v=b,E=w,C=m+.03;Nn(t,e.sunflowerCenter,.23,v,E,C,{ws:12,hs:8,sz:.28});for(let A=0;A<14;A++){const R=A/14*zn,S=v+Math.cos(R)*.38,M=E+Math.sin(R)*.38;Nn(t,e.sunflowerPetal,.16,S,M,C-.02,{ws:8,hs:5,rz:R,sx:.52,sy:1,sz:.16})}for(let A=0;A<9;A++){const R=A/9*zn+.2;Nn(t,e.sunflowerPetalDark,.13,v+Math.cos(R)*.27,E+Math.sin(R)*.27,C+.03,{ws:7,hs:4,rz:R,sx:.5,sy:.86,sz:.14})}};h(3.35,-6.12,1.72,-.07),h(3.56,-5.62,1.4,.08),h(1.72,-6.02,1.32,-.06);const f=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac,e.blossomRed];for(let d=0;d<34;d++){const m=n+.55+a()*(s-n-1.1),x=r+.5+a()*(o-r-1);if(Math.hypot(m-3.4,x+5.9)<.35)continue;const g=.24+a()*.3;ce(t,e.stemGreen,.018,.024,g,m,.14+g/2,x,{seg:4,rz:(a()-.5)*.25}),_n(t,e.foliageB,.13+a()*.07,m+(a()-.5)*.1,.22,x,{detail:1,sy:.75}),_n(t,f[Math.floor(a()*f.length)],.075+a()*.045,m+(a()-.5)*.08,.14+g,x+(a()-.5)*.08,{detail:0})}}function m_(i){const{batch:t,mats:e}=i,n=Ci(3131);for(let o=0;o<6;o++){const a=-11.85+o*2.02;z(t,e.fenceRustic,.16,1.08,.16,a,.52,-.64,{rz:(o%2?1:-1)*.025,uv:[.2,1]}),on(t,e.fenceRustic,.11,.16,a,1.12,-.64,{rz:(o%2?-1:1)*.04,seg:4})}z(t,e.fenceRustic,10.25,.11,.09,-6.85,.44,-.59,{rz:.012,uv:[6,.12]}),z(t,e.fenceRustic,10.25,.11,.09,-6.85,.86,-.6,{rz:-.014,uv:[6,.12]});for(let o=0;o<6;o++){const a=-.64+o*1.92;z(t,e.fenceRustic,.16,1.1,.16,-11.86,.53,a,{rz:(o%2?-1:1)*.028,uv:[.2,1]}),on(t,e.fenceRustic,.11,.16,-11.86,1.14,a,{seg:4})}for(const[o,a]of[[.44,.01],[.88,-.012]])z(t,e.fenceRustic,10.2,.11,.09,-11.8,o,4.25,{ry:Math.PI/2,rz:a,uv:[6,.12]});const s=-11.65,r=.35;z(t,e.woodDark,.12,2.55,.12,s,1.27,r,{uv:[.2,2.4]}),z(t,e.woodDark,1.95,.1,.09,s,1.84,r+.08,{rz:.04}),z(t,e.scarecrowShirt,.72,.74,.34,s,1.62,r+.04,{rz:.02,uv:[.7,.7]});for(const o of[-1,1])z(t,e.scarecrowShirt,.56,.24,.24,s+o*.56,1.8,r+.08,{rz:o*.08,uv:[.5,.25]}),on(t,e.straw,.11,.34,s+o*.98,1.82,r+.08,{rz:-o*Math.PI/2,seg:6});z(t,e.scarecrowDenim,.44,.36,.36,s,1.36,r+.04,{uv:[.5,.4]}),z(t,e.straw,.2,.2,.03,s+.16,1.66,r+.22,{rz:.2}),z(t,e.straw,.16,.16,.03,s-.18,1.52,r+.22,{rz:-.2}),Nn(t,e.burlap,.32,s,2.25,r+.08,{ws:12,hs:9,sy:1.05}),Nn(t,e.ink,.045,s-.11,2.31,r+.36,{ws:6,hs:5}),Nn(t,e.ink,.045,s+.11,2.31,r+.36,{ws:6,hs:5}),z(t,e.strawDark,.22,.045,.04,s,2.13,r+.37,{rz:.08}),z(t,e.ink,.06,.03,.03,s-.07,2.15,r+.38,{rz:.5}),z(t,e.ink,.06,.03,.03,s+.07,2.15,r+.38,{rz:-.5}),ce(t,e.straw,.52,.56,.055,s,2.5,r+.08,{seg:14,rx:.06,rz:-.05}),on(t,e.straw,.3,.42,s,2.73,r+.08,{seg:12,rx:.06,rz:-.06}),ce(t,e.scarecrowDenim,.31,.31,.07,s,2.58,r+.08,{seg:12,rx:.06,rz:-.05});for(let o=0;o<5;o++)on(t,e.straw,.06,.26,s-.24+o*.12,1.25,r+.1,{rx:Math.PI+(n()-.5)*.5,seg:5})}function sc(i,t,e,n,s,r,o={}){const{batch:a,mats:c,heightAt:l}=i,u=(l?l(t,e):0)+(o.yOffset??0),h=Ci(r*131+7),f=s==="pine"?2.5:s==="birch"?3.1:2.9;if(s==="pine"){ce(a,c.bark,.17*n,.32*n,f*n,t,u+f*n*.5,e,{seg:7,uv:[1,2]});const d=4;for(let m=0;m<d;m++){const x=(1.75-m*.34)*n,g=(2.3-m*.18)*n,p=u+(2.25+m*1.02)*n;on(a,m%2?c.foliagePine:c.foliagePine2,x,g,t,p,e,{seg:8,ry:h()*zn})}}else{const d=s==="birch"?c.barkBirch:c.bark;ce(a,d,.2*n,.42*n,f*n,t,u+f*n*.5,e,{seg:8,uv:s==="birch"?[1,2.2]:[1.5,2]}),on(a,d,.55*n,.5*n,t,u+.2*n,e,{seg:8,ry:h()*3}),s==="oak"&&(ce(a,c.bark,.1*n,.2*n,1.7*n,t+.52*n,u+3.2*n,e+.1*n,{rz:-.8,seg:6}),ce(a,c.bark,.08*n,.17*n,1.5*n,t-.45*n,u+3.5*n,e-.18*n,{rz:.72,seg:6}));const m=s==="birch"?[c.foliageLight,c.foliageWarm,c.foliageC]:[c.foliageA,c.foliageB,c.foliageC,c.foliageB,c.foliageWarm],x=s==="birch"?6:8,g=s==="birch"?3.5:3.7,p=s==="birch"?.95:1.45;for(let b=0;b<x;b++){const w=b/x*zn+h()*.9,v=(b===0?0:(.45+h()*.65)*p)*n,E=(b===0?1.9:1.1+h()*.62)*n*(s==="birch"?.88:1),C=u+(b===0?g+1.75:g+h()*1.85)*n;_n(a,m[Math.floor(h()*m.length)],E,t+Math.cos(w)*v,C,e+Math.sin(w)*v,{detail:1,ry:h()*zn,sx:1.06+h()*.14,sy:.8+h()*.2,sz:1+h()*.14})}}}function g_(i){const t=[[-15.9,3.4,1.28,"oak",11],[-14.7,-4.6,1.08,"birch",17],[-2.6,-15.6,1.32,"oak",23],[11.3,8.6,1.16,"oak",31],[18.4,6.6,1.24,"birch",37],[.7,-18.2,1.1,"oak",41],[-18.2,11.4,1.24,"oak",53],[9.9,13.8,1.05,"oak",59],[-13.2,14.5,1.12,"birch",61],[17,14.6,1.18,"oak",67],[22.4,-9.6,1.3,"oak",71],[-6,17.8,1.2,"oak",73],[-4.8,-21.5,1.38,"pine",79],[7.6,-22.8,1.4,"pine",83],[22,-18.3,1.25,"pine",89],[-21.5,-12.5,1.42,"oak",97]];for(const[n,s,r,o,a]of t)sc(i,n,s,r,o,a);i.heroTrees=t;const e=Ci(424242);for(let n=0;n<54;n++){const s=n/54*zn+e()*.08,r=35.5+e()*12,o=Math.cos(s)*r,a=Math.sin(s)*r,c=e()<.42?"pine":e()<.85?"oak":"birch";sc(i,o,a,(c==="pine"?1.35:1.25)+e()*.55,c,500+n)}for(let n=0;n<36;n++){const s=n/36*zn+e()*.15+.05,r=52+e()*14;sc(i,Math.cos(s)*r,Math.sin(s)*r,1.5+e()*.6,e()<.55?"pine":"oak",900+n)}}function x_(i){const{batch:t,mats:e}=i,n=Ci(717171),s=[e.foliageA,e.foliageB,e.foliageC,e.foliageDark],r=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac],o=[[-13,.7,.8],[-13.2,8.6,.75],[-7.6,-7.5,.8],[-14.9,-8.2,1],[10.6,-7.2,.8],[9.9,3.9,.6],[3.3,-4,.55],[-1.5,-.8,.55],[17.8,2,.85],[9.5,-4.9,.6],[-12.7,12.3,.8],[5,13,.7],[-1.9,12.4,.65],[14.4,11.5,.85],[-18.6,-1.2,.9],[20.8,2.8,.9],[1.4,-13.6,.7],[-7,-16.2,.9],[9.8,-13.2,.7],[-2.9,-8.4,.6]];for(const[c,l,u]of o){const h=i.heightAt(c,l),f=3+Math.floor(n()*3);for(let d=0;d<f;d++){const m=(.42+n()*.32)*u*1.25;_n(t,s[Math.floor(n()*s.length)],m,c+(n()-.5)*u*1.3,h+m*.6,l+(n()-.5)*u*1.1,{detail:1,sy:.85+n()*.15,ry:n()*3})}if(n()<.65)for(let d=0;d<5;d++)_n(t,r[Math.floor(n()*r.length)],.075+n()*.03,c+(n()-.5)*u*1.5,h+.45*u+n()*.35,l+u*.35+n()*.3*u,{detail:0})}const a=[e.rock,e.rockLight,e.rockDark];for(let c=0;c<46;c++){let l=0,u=0,h=!1;for(let m=0;m<20&&!h;m++){const x=n()*zn,g=6+Math.sqrt(n())*32;l=Math.cos(x)*g,u=Math.sin(x)*g,h=i.isFreeGround(l,u,1)}if(!h)continue;const f=i.heightAt(l,u),d=.22+n()*.5;_n(t,a[Math.floor(n()*a.length)],d,l,f+d*.42,u,{detail:0,sy:.6+n()*.3,sx:.85+n()*.5,ry:n()*zn,rz:(n()-.5)*.4})}}function v_(i){const{batch:t,mats:e,heightAt:n}=i,s=Ci(999111);[[-115,-110,34,38,30],[-62,-150,42,48,36],[-12,-128,26,30,26],[48,-155,48,54,40],[96,-118,36,42,32],[135,-50,32,36,30],[-150,-40,30,34,28],[-88,-190,50,62,42],[12,-200,44,50,38],[112,-190,52,58,44],[160,20,34,38,32],[-170,40,38,40,34],[-90,140,34,38,32],[135,100,30,34,30]].forEach(([o,a,c,l,u],h)=>{const f=n(o,a)-4;on(t,h%2?e.mountainFar:e.mountain,c,l,o,f+l/2,a,{seg:6+h%3,ry:s()*zn,sz:u/c}),(h===1||h===3||h===7)&&on(t,e.snow,c*.3,l*.26,o,f+l*.9,a,{seg:6,ry:s()*zn,sz:u/c})})}function __(i){const{batch:t,mats:e}=i;z(t,e.woodDark,.12,1.15,.12,2.08,.57,5.62,{rz:-.04}),z(t,e.mailbox,.34,.28,.58,2.08,1.22,5.62,{uv:[.4,.3]}),ce(t,e.mailbox,.17,.17,.58,2.08,1.36,5.62,{rx:Math.PI/2,seg:10,open:!1}),z(t,e.terracotta,.06,.25,.06,2.28,1.46,5.5),z(t,e.terracotta,.16,.1,.05,2.36,1.55,5.5);for(const[r,o,a]of[[4.18,-5.15,1],[6.95,-5.2,.85]]){on(t,e.terracotta,.28*a,.46*a,r,.23*a+.06,o,{seg:9}),ce(t,e.terracotta,.31*a,.31*a,.08,r,.46*a+.06,o,{seg:9});for(let c=0;c<4;c++){const l=c/4*zn+.4;_n(t,c%2?e.foliageB:e.foliageC,.17*a,r+Math.cos(l)*.14*a,.66*a+.06,o+Math.sin(l)*.14*a,{detail:1,sy:.9}),_n(t,c%2?e.blossomPink:e.blossomYellow,.08*a,r+Math.cos(l)*.2*a,.82*a+.06,o+Math.sin(l)*.2*a,{detail:0})}}const n=-1.25,s=9.15;z(t,e.wood,.85,.3,.56,n,.55,s,{rx:.16,uv:[.8,.5]}),z(t,e.metalDark,.95,.07,.66,n,.42,s,{rx:.14}),ce(t,e.metalDark,.27,.27,.1,n+.15,.27,s+.5,{rz:Math.PI/2,seg:12}),z(t,e.woodDark,.08,.08,1.15,n-.55,.66,s-.42,{rx:-.42}),z(t,e.woodDark,.08,.08,.05,n-.55,.88,s-.95,{rx:0});for(let r=0;r<4;r++)on(t,e.produceCarrot,.075,.34,n-.22+r*.15,.72,s+(r%2?.08:-.07),{rx:.5,rz:1.1+r*.15,seg:6});z(t,e.wood,1.6,.1,.45,9.8,.48,-1.35,{ry:.35,uv:[1.5,.4]}),z(t,e.wood,1.6,.42,.09,10.05,.8,-1.62,{ry:.35,rx:-.16,uv:[1.5,.4]});for(const r of[-1,1])z(t,e.woodDark,.11,.46,.42,9.8+r*.62,.25,-1.35-r*.22,{ry:.35,uv:[.2,.5]}),z(t,e.woodDark,.1,1,.1,10.05+r*.62,.5,-1.62-r*.22,{ry:.35,rx:-.16,uv:[.2,.9]});ce(t,e.woodDark,.075,.1,2.65,2.82,1.32,4.15,{seg:8,uv:[.2,2.4]}),z(t,e.woodDark,.62,.08,.08,2.56,2.56,4.15),ce(t,e.metalDark,.014,.014,.22,2.32,2.42,4.15,{seg:5}),z(t,e.lantern,.19,.26,.19,2.32,2.22,4.15),z(t,e.metalDark,.27,.055,.27,2.32,2.38,4.15),z(t,e.metalDark,.23,.05,.23,2.32,2.06,4.15),z(t,e.wood,.9,.16,.5,-1.38,.08,4.35,{uv:[.9,.5]}),z(t,e.woodCream,.7,.2,.7,.75,.68,-5.55,{uv:[.8,.25]}),z(t,e.wood,.58,.42,.58,.75,.95,-5.55,{uv:[.7,.5]}),z(t,e.woodCream,.66,.14,.66,.75,1.21,-5.55,{uv:[.8,.2]}),on(t,e.beehiveRoof,.52,.32,.75,1.43,-5.55,{seg:4,ry:Math.PI/4});for(const r of[-1,1])z(t,e.woodDark,.08,.55,.08,.75+r*.28,.3,-5.55);z(t,e.ink,.16,.05,.03,.75,.86,-5.25)}const rc={wheat:1.5,carrot:1.12,pumpkin:1.08};function Mi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ah=new D,ch=new ci,lh=new In,uh=new D;function Tn(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,c=1,l=1){return lh.set(s,r,o,"YXZ"),ch.setFromEuler(lh),ah.set(t,e,n),uh.set(a,c,l),i.applyMatrix4(new Me().compose(ah,ch,uh)),i}function An(i,t){const e=i.index?i.toNonIndexed():i,n=new Pt(t),s=e.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=n.r,r[o*3+1]=n.g,r[o*3+2]=n.b;return e.setAttribute("color",new We(r,3)),e}function Si(i){const t=i.filter(Boolean),e=_r(t,!1);return e?(t.forEach(n=>n.dispose()),e):(console.warn("ReFarm: crop geometry merge failed"),t[0])}function sn(i,t,e,n,s,r,o=0,a=0,c=.06,l=0){const u=new Hn(t,i,1,3),h=u.attributes.position;for(let f=0;f<h.count;f++){const m=(h.getY(f)+i/2)/i;h.setX(f,h.getX(f)*(1-.86*m)+c*m*m)}return u.translate(0,i/2,0),Tn(u,n,s,r,l,o,a),An(u,e)}function y_(){const i=[];{const t=Mi(101),e=[],n=["#7ba94c","#90bd5b","#6d9d44","#a2c96b"];for(let s=0;s<4;s++)for(let r=0;r<4;r++){const o=-.82+r*.55+(t()-.5)*.18,a=-.78+s*.52+(t()-.5)*.18,c=.15+t()*.11,l=n[Math.floor(t()*n.length)];e.push(sn(c,.07,l,o,0,a,t()*6.28,.45+t()*.35,.03+t()*.04)),e.push(sn(c*.85,.06,l,o,0,a,t()*6.28,-(.4+t()*.4),-(.02+t()*.04))),t()<.55&&e.push(sn(c*.65,.055,"#a8cd70",o+.05,0,a-.03,t()*6.28,.15,.03))}i.push(Si(e))}{const t=Mi(202),e=[],n=["#7fa54a","#8fb658","#6f9942","#9bc15f"],s=["#8ab556","#77a449","#9dc565"];for(let r=0;r<4;r++)for(let o=0;o<5;o++){const a=-.84+o*.42+(t()-.5)*.14,c=-.78+r*.52+(t()-.5)*.14,l=.52+t()*.2,u=(t()-.5)*.22;e.push(sn(l,.06,n[Math.floor(t()*n.length)],a,0,c,t()*6.28,u,(t()-.5)*.08)),e.push(sn(.34+t()*.1,.07,s[Math.floor(t()*s.length)],a,l*.18,c,t()*6.28,.55+t()*.35,.08)),e.push(sn(.3+t()*.1,.065,s[Math.floor(t()*s.length)],a,l*.34,c,t()*6.28,-(.55+t()*.35),-.08))}i.push(Si(e))}{const t=Mi(303),e=[],n=["#c9a04b","#d4b05a","#bd9442"],s=["#edbf58","#f4cd6d","#e7b34b","#f0c45f"],r=["#d8b762","#c9a34e","#e3c06b"];for(let o=0;o<4;o++)for(let a=0;a<5;a++){const c=-.85+a*.425+(t()-.5)*.15,l=-.8+o*.53+(t()-.5)*.15,u=.74+t()*.16,h=(t()-.5)*.28,f=t()*6.28;e.push(sn(u,.06,n[Math.floor(t()*n.length)],c,0,l,f,h,(t()-.5)*.08)),e.push(sn(.32+t()*.1,.07,r[Math.floor(t()*r.length)],c,u*.26,l,t()*6.28,.5+t()*.4,.09)),e.push(sn(.28+t()*.08,.065,r[Math.floor(t()*r.length)],c,u*.46,l,t()*6.28,-(.5+t()*.4),-.08));const d=c+Math.sin(h)*u*.86,m=u*.97,x=new jt(1,6,5);x.scale(.082,.215,.082),Tn(x,d,m,l,0,f,h*1.35),e.push(An(x,s[Math.floor(t()*s.length)]));for(let g=0;g<2;g++){const p=new jt(1,5,4);p.scale(.055,.11,.055),Tn(p,d+Math.cos(f+g*1.5)*.055,m-.11-g*.08,l+Math.sin(f+g*1.5)*.055,0,f,h*1.35+(g?.25:-.25)),e.push(An(p,s[Math.floor(t()*s.length)]))}}i.push(Si(e))}return i}function M_(){const i=[],n=(s,r,o)=>[-.68+o*.68+(s()-.5)*.2,-.68+r*.46+(s()-.5)*.16];{const s=Mi(404),r=[],o=["#73a047","#88b558","#63903e","#9bc466"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=3;for(let f=0;f<h;f++){const d=.16+s()*.12;r.push(sn(d,.06,o[Math.floor(s()*o.length)],l+(s()-.5)*.08,0,u+(s()-.5)*.08,f/h*6.28+s(),.35+s()*.4,.04+s()*.03))}}i.push(Si(r))}{const s=Mi(505),r=[],o=["#5f9845","#75aa52","#8dbb61","#538a3b"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new jt(1,7,5);h.scale(.115,.085,.115),Tn(h,l,.09,u,0,s()*6.28,0),r.push(An(h,s()<.5?"#eb8a3b":"#f09440"));for(let f=0;f<4;f++){const d=.28+s()*.14;r.push(sn(d,.095,o[Math.floor(s()*o.length)],l,.04,u,f/4*6.28+s()*.5,.4+s()*.4,.07))}}i.push(Si(r))}{const s=Mi(606),r=[],o=["#4f8a3c","#639c47","#79ae54","#8bc063","#477e36"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new jt(1,8,6);h.scale(.155,.12,.155),Tn(h,l,.12,u,(s()-.5)*.25,s()*6.28,(s()-.5)*.25),r.push(An(h,s()<.45?"#ee8a38":s()<.8?"#f39845":"#e67e31"));const f=new ke(.17,.2,.035,8);Tn(f,l,.04,u),r.push(An(f,"#5a3f2b"));for(let d=0;d<6;d++){const m=.38+s()*.2;r.push(sn(m,.105,o[Math.floor(s()*o.length)],l+(s()-.5)*.06,.07,u+(s()-.5)*.06,d/6*6.28+s()*.5,.38+s()*.42,.07+s()*.04))}}i.push(Si(r))}return i}function S_(){const i=[],t=[[-.55,.45],[.5,.38],[.05,-.5],[-.58,-.45],[.62,-.35]],e=(n,s,r,o,a,c=.07)=>{const l=new jt(1,7,4);l.scale(o,.032,o*.82),Tn(l,s,c,r,0,0,0),n.push(An(l,a))};{const n=Mi(707),s=[],r=["#5b8d45","#6b9b4f","#7eaa5c"];for(const[o,a]of t){e(s,o+.1,a,.25+n()*.08,r[Math.floor(n()*r.length)]),e(s,o-.16,a+.08,.2+n()*.06,r[Math.floor(n()*r.length)],.085);for(let c=0;c<2;c++)s.push(sn(.12+n()*.08,.075,"#96bf63",o+(n()-.5)*.2,.05,a+(n()-.5)*.2,n()*6.28,(n()-.5)*.7,.04))}i.push(Si(s))}{const n=Mi(808),s=[],r=["#568942","#67984d","#7aa75a","#4d7e3b"];for(let o=0;o<4;o++){const a=new li(.42+n()*.28,.028,5,10,Math.PI*(.65+n()*.35));Tn(a,-.55+o*.38,.085,o%2?.2:-.18,Math.PI/2,n()*3+o,0),s.push(An(a,"#5d8f45"))}for(const[o,a]of t)if(e(s,o,a,.34+n()*.08,r[Math.floor(n()*r.length)],.09),e(s,o+.25*(n()-.3),a-.22,.27+n()*.07,r[Math.floor(n()*r.length)],.11),n()<.72){const c=new jt(1,6,4);c.scale(.095,.07,.095),Tn(c,o-.15+n()*.3,.2,a+(n()-.5)*.25),s.push(An(c,n()<.5?"#f4cc4f":"#f7d66d")),s.push(sn(.16,.05,"#7ba257",o-.15,.04,a+.1,n()*3,.1,.02))}i.push(Si(s))}{const n=Mi(909),s=[],r=["#4f833d","#629349","#76a356","#467638"],o=[[-.72,.05],[.72,.02],[0,.78],[-.38,-.7],[.42,-.72],[-.68,.72],[.7,.68]];for(const[l,u]of o)e(s,l+(n()-.5)*.1,u+(n()-.5)*.1,.3+n()*.1,r[Math.floor(n()*r.length)],.1+n()*.09);const a=[[-.42,.22,.36,"#eb8838"],[.4,.26,.33,"#f09242"],[-.02,-.42,.4,"#e98034"],[.58,-.4,.24,"#f39a47"]];for(const[l,u,h,f]of a){for(let p=0;p<6;p++){const b=p/6*Math.PI*2,w=new jt(1,7,6);w.scale(h*.5,h*.76,h*.34);const v=l+Math.cos(b)*h*.42,E=u+Math.sin(b)*h*.42;Tn(w,v,h*.62,E,0,-b-Math.PI/2,0),s.push(An(w,f))}const m=new jt(1,8,6);m.scale(h*.62,h*.8,h*.62),Tn(m,l,h*.63,u),s.push(An(m,f));const x=new ke(h*.11,h*.16,h*.42,6);Tn(x,l,h*1.38,u,.22,0,.16),s.push(An(x,"#5e7b3f"));const g=new li(h*.24,.022,4,8,Math.PI*1.3);Tn(g,l+h*.5,h*.95,u+h*.2,.5,n()*3,.4),s.push(An(g,"#6f984e"))}const c=new jt(1,6,4);c.scale(.1,.075,.1),Tn(c,.08,.27,.58),s.push(An(c,"#f6ce52")),i.push(Si(s))}return i}function oc(i=1){const t=Mi(i*977+13),e=[],n=["#6e9c4a","#81ac57","#5e8c41","#93bb66","#78a550"];for(let r=0;r<14;r++){const o=t()*Math.PI*2,a=Math.sqrt(t())*.86,c=Math.cos(o)*a,l=Math.sin(o)*a,u=.18+t()*.22,h=n[Math.floor(t()*n.length)];e.push(sn(u,.075,h,c,0,l,t()*6.28,.3+t()*.5,.04,0)),e.push(sn(u*.8,.07,h,c,0,l,t()*6.28,-(.3+t()*.5),-.04,0))}const s=["#f7efdc","#f6d45c","#f2b1c2"];for(let r=0;r<4;r++){const o=t()*6.28,a=.25+t()*.55,c=Math.cos(o)*a,l=Math.sin(o)*a;e.push(sn(.26,.03,"#6c9847",c,0,l,0,(t()-.5)*.3,.02,0));const u=new jt(1,5,4);u.scale(.065,.05,.065),Tn(u,c,.27,l),e.push(An(u,s[Math.floor(t()*s.length)]))}return Si(e)}function w_(){const i=y_(),t=M_(),e=S_();return{wheat:i,carrot:t,pumpkin:e}}const Ke=Math.PI*2,hi=(i,t,e)=>Math.max(t,Math.min(e,i)),hh=(i,t,e)=>i+(t-i)*e,b_=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),or=(i,t,e)=>{const n=hi((e-i)/(t-i),0,1);return n*n*(3-2*n)},E_=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-5*n));function Zi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ps(i,t){const e=Math.hypot(i,t);if(e<=25)return 0;const n=e-25,s=Math.atan2(t,i),r=1+.2*Math.sin(s*3+.8+n*.11)+.11*Math.sin(s*5-1.7+n*.07),o=n*n*.0185/(1+n*.056),a=Math.sin(i*.27+.3)*Math.cos(t*.23-.5)*.3*or(0,9,n);return o*r+a}function Oo(i){return 1+.075*Math.sin(3*i+.8)+.045*Math.cos(5*i-1.2)+.028*Math.sin(7*i+.3)}function T_(i,t,e,n,s,r){const o=s-e,a=r-n,c=i-e,l=t-n,u=o*o+a*a;let h=u>1e-9?(c*o+l*a)/u:0;h=hi(h,0,1);const f=c-o*h,d=l-a*h;return{d2:f*f+d*d,t:h}}function A_(i){const t=s=>new Ji({roughness:.86,metalness:0,...s}),e=s=>t({flatShading:!0,...s}),n={grassGround:t({map:i.grass,vertexColors:!0,roughness:1,envMapIntensity:.1}),path:t({map:i.path,transparent:!0,depthWrite:!1,roughness:1,alphaTest:.01,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Xe,envMapIntensity:.1}),soilBase:t({map:i.soil,roughness:.95,envMapIntensity:.08}),wildGround:t({map:i.grass,color:12900002,roughness:1,envMapIntensity:.08}),wildPlant:e({vertexColors:!0,roughness:.9,side:Xe,envMapIntensity:.08}),crop:e({vertexColors:!0,roughness:.82,side:Xe,envMapIntensity:.1}),tuft:new ia({map:i.tuft,alphaTest:.42,side:Xe,transparent:!1}),flower:new ia({alphaTest:.4,side:Xe,transparent:!1}),wood:t({map:i.wood,color:14200962}),woodDark:t({map:i.wood,color:9398088}),woodCream:t({map:i.wood,color:16181971}),fence:t({map:i.wood,color:16511455,roughness:.8}),fenceRustic:t({map:i.wood,color:10779221,roughness:.92}),barnRed:t({map:i.wood,color:11881530,roughness:.9}),barnDoor:t({map:i.wood,color:10043695,roughness:.9}),matDoor:t({map:i.wood,color:5210245,roughness:.7}),matDoorDark:t({map:i.wood,color:3892072,roughness:.75}),matShutter:t({map:i.wood,color:6129765,roughness:.8}),matShutterDark:t({map:i.wood,color:4353100,roughness:.85}),awningValanceCream:t({color:16182487,roughness:.9}),awningValanceGreen:t({color:6130276,roughness:.9}),awning:t({map:i.awning,roughness:.92,side:Xe}),plaster:t({map:i.plaster,roughness:.95}),stone:t({map:i.stone,roughness:.96}),brick:t({map:i.brick,roughness:.95}),roof:t({map:i.roof,roughness:.86}),roofRidge:t({color:10247235,roughness:.88}),roofRidgeBarn:t({color:7760742,roughness:.9}),barnRoof:t({map:i.roof,color:10260618,roughness:.9}),silo:t({map:i.plaster,color:14865080,roughness:.88}),terracotta:t({color:13004615,roughness:.85}),wellWater:t({color:3037291,roughness:.18,metalness:.25}),gardenSoil:t({map:i.soil,color:11047551,roughness:1}),bark:t({map:i.bark,color:13480599,roughness:1}),barkBirch:t({map:i.barkWhite,roughness:.95}),foliageA:e({color:5012794}),foliageB:e({color:6263365}),foliageC:e({color:7972437}),foliageDark:e({color:3893308}),foliageLight:e({color:9878116}),foliageWarm:e({color:11452521}),foliagePine:e({color:3499078}),foliagePine2:e({color:4486997}),rock:e({color:9670533,roughness:.96}),rockLight:e({color:11841184,roughness:.96}),rockDark:e({color:7894382,roughness:.96}),mountain:e({color:7311230,roughness:1}),mountainFar:e({color:8494743,roughness:1}),snow:e({color:15397098,roughness:1}),blossomPink:e({color:15836856,roughness:.8}),blossomYellow:e({color:15911768,roughness:.8}),blossomWhite:e({color:16512487,roughness:.8}),blossomLilac:e({color:11969503,roughness:.8}),blossomRed:e({color:14446170,roughness:.8}),sunflowerPetal:e({color:15976780,roughness:.8}),sunflowerPetalDark:e({color:15051068,roughness:.8}),sunflowerCenter:e({color:6176807,roughness:.95}),stemGreen:t({color:6262598,roughness:.9}),reed:e({color:7904076,roughness:.9}),cattail:t({color:7030574,roughness:.95}),lilyPad:t({color:6066514,roughness:.7}),lotusPink:e({color:15968701,roughness:.75}),lotusWhite:e({color:16511970,roughness:.75}),straw:t({map:i.wood,color:14793571,roughness:1}),strawDark:t({color:11964744,roughness:1}),burlap:t({map:i.wood,color:14204044,roughness:1}),scarecrowShirt:t({map:i.wood,color:12210493,roughness:.95}),scarecrowDenim:t({map:i.wood,color:5470093,roughness:.95}),rope:t({color:12624241,roughness:1}),burlapSack:t({color:12820590,roughness:1}),whiteCloth:t({color:16183261,roughness:.96,side:Xe}),ink:t({color:2763560,roughness:.9}),producePumpkin:t({color:15371067,roughness:.72}),produceCarrot:t({color:15699002,roughness:.75}),produceApple:t({color:13587776,roughness:.6}),produceGreen:t({color:8169043,roughness:.72}),jarGlass:t({color:13097938,roughness:.2,metalness:.05}),beehiveRoof:t({color:9067071,roughness:.9}),mailbox:t({color:7246480,roughness:.55,metalness:.25}),boat:t({map:i.wood,color:7183003,roughness:.75}),boatTrim:t({map:i.wood,color:15984333,roughness:.8}),pondShore:t({color:13218178,roughness:1}),metalDark:t({color:5002836,roughness:.5,metalness:.55}),brass:t({color:13803852,roughness:.32,metalness:.7}),glass:t({color:10403780,roughness:.12,metalness:.25,emissive:16760678,emissiveIntensity:0}),lantern:t({color:16771504,emissive:16757327,emissiveIntensity:.2,roughness:.4})};for(const s of["glass","lantern","path","grassGround","soilBase","wildGround","wildPlant","crop","tuft","flower","mountain","mountainFar","snow","sunflowerPetal","blossomPink"])n[s]&&(n[s].userData.noCast=!0);return n.path.userData.noReceive=!1,n.grassGround.userData.noCast=!0,n.tuft.userData.noCast=!0,n.flower.userData.noCast=!0,n.glass.name="glass",n.lantern.name="lantern",n.wood.name="wood",n}function C_(){const i={top:"#0b1a33",horizon:"#233653",bottom:"#08111c",sun:"#a9bce4",sunI:.4,hemiSky:"#3b5077",hemiGround:"#1b2820",hemiI:.62,amb:"#1b2a40",ambI:.25,exposure:.96,night:1,glow:.15,fog:"#1d2c41"},t=[{hour:0,...i},{hour:5,...i},{hour:6,top:"#456a9f",horizon:"#f6b27e",bottom:"#827771",sun:"#ffb277",sunI:1.5,hemiSky:"#9ba5c5",hemiGround:"#5a4d3f",hemiI:.85,amb:"#b58c76",ambI:.2,exposure:1,night:.42,glow:1.15,fog:"#e4b391"},{hour:7.6,top:"#5d9ade",horizon:"#fbe2ba",bottom:"#ccd4b7",sun:"#ffdfae",sunI:2.5,hemiSky:"#c5e2ff",hemiGround:"#7d8d61",hemiI:1.05,amb:"#ffe4c2",ambI:.18,exposure:1.02,night:0,glow:.95,fog:"#eadfc8"},{hour:12.5,top:"#4a8fdf",horizon:"#c8e4fa",bottom:"#c6d5bf",sun:"#fff6e4",sunI:3.05,hemiSky:"#d3ebff",hemiGround:"#85936b",hemiI:1.12,amb:"#fff0dc",ambI:.16,exposure:1,night:0,glow:.85,fog:"#d6e6ed"},{hour:16.5,top:"#5b97d6",horizon:"#f7dfb6",bottom:"#cfd3b3",sun:"#ffe2b2",sunI:2.75,hemiSky:"#c9e0f8",hemiGround:"#8b8c66",hemiI:1.02,amb:"#ffe2c0",ambI:.16,exposure:1,night:0,glow:.95,fog:"#eee1c7"},{hour:18.2,top:"#587fbd",horizon:"#ffc27f",bottom:"#b7a68c",sun:"#ffb568",sunI:2.35,hemiSky:"#c9cada",hemiGround:"#8a7658",hemiI:.9,amb:"#ffc99c",ambI:.15,exposure:1.02,night:.06,glow:1.25,fog:"#f5c596"},{hour:19.3,top:"#3d5489",horizon:"#f58a5e",bottom:"#6e5c63",sun:"#ff9058",sunI:1.35,hemiSky:"#9d99b8",hemiGround:"#5f4b45",hemiI:.76,amb:"#e29a80",ambI:.14,exposure:1,night:.36,glow:1.38,fog:"#e99b7a"},{hour:20.4,top:"#1f3159",horizon:"#6e5274",bottom:"#272e42",sun:"#d18b79",sunI:.5,hemiSky:"#5c6892",hemiGround:"#33322f",hemiI:.66,amb:"#6c6488",ambI:.15,exposure:.96,night:.82,glow:.7,fog:"#584f6c"},{hour:21.4,...i},{hour:24,...i}],e=["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"];return t.map(n=>{const s={...n};for(const r of e)s[r]=new Pt(n[r]);return s})}const bf=new D(-.42,.58,-.72).normalize();function R_(i){const e=hi((i-5.6)/14.4,0,1)*Math.PI,n=Math.sin(e);return n<=.035?bf.clone():new D(Math.cos(e)*.82,Math.max(n,.07),.34+.22*n).normalize()}function P_(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"#5d9de4"),n.addColorStop(.46,"#d4e8f7"),n.addColorStop(.54,"#f3e4c8"),n.addColorStop(.58,"#8ea26e"),n.addColorStop(1,"#5e6f49"),e.fillStyle=n,e.fillRect(0,0,256,128);const s=e.createRadialGradient(74,34,0,74,34,30);s.addColorStop(0,"rgba(255,250,230,1)"),s.addColorStop(.25,"rgba(255,235,190,0.8)"),s.addColorStop(1,"rgba(255,235,190,0)"),e.fillStyle=s,e.fillRect(30,0,90,80);const r=new wl(t);r.mapping=Jo,r.colorSpace=mn;const o=new el(i),a=o.fromEquirectangular(r);return r.dispose(),o.dispose(),a.texture}function L_(i){const t={topColor:{value:new Pt("#4a8fdf")},horizonColor:{value:new Pt("#c8e4fa")},bottomColor:{value:new Pt("#c6d5bf")},sunColor:{value:new Pt("#fff6e4")},sunDir:{value:new D(.5,.6,.5)},glow:{value:1}},e=new Ei({uniforms:t,side:Rn,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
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
    `}),n=new Tt(new jt(320,32,20),e);return n.renderOrder=-100,n.frustumCulled=!1,i.add(n),{uniforms:t,mesh:n}}function D_(i){const t=Zi(8181),e=420,n=new Float32Array(e*3);for(let l=0;l<e;l++){const u=t()*Ke,h=.08+t()*.92,f=Math.sqrt(Math.max(0,1-h*h)),d=300;n[l*3]=Math.cos(u)*f*d,n[l*3+1]=h*d,n[l*3+2]=Math.sin(u)*f*d}const s=new qe;s.setAttribute("position",new We(n,3));const r=new na({color:16774367,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),o=new Jc(s,r);o.renderOrder=-95,o.frustumCulled=!1,i.add(o);const a=new fi({color:16313032,transparent:!0,opacity:0,fog:!1,toneMapped:!1,depthWrite:!1}),c=new Tt(new jt(8.5,20,14),a);return c.position.copy(bf).multiplyScalar(280),c.renderOrder=-94,i.add(c),{stars:o,starMat:r,moon:c,moonMat:a}}function I_(i){const e=[[0,0,0,2.3,1.35,1.3],[-2.3,-.28,.1,1.55,1.05,1.2],[2.4,-.35,.15,1.75,1.15,1.3],[.9,.7,-.35,1.45,1,1.05],[-1.15,.8,.3,1.25,.95,1.05],[3.7,-.5,0,1.05,.7,.95]].map(([m,x,g,p,b,w])=>{const v=new ai(1,1);return v.index&&v.toNonIndexed(),v.applyMatrix4(new Me().compose(new D(m,x,g),new ci,new D(p,b,w))),v}),n=_r(e,!1),s=n.attributes.position;let r=1/0,o=-1/0;for(let m=0;m<s.count;m++)r=Math.min(r,s.getY(m)),o=Math.max(o,s.getY(m));const a=new Pt("#c6d3e2"),c=new Pt("#fffbf2"),l=new Float32Array(s.count*3),u=new Pt;for(let m=0;m<s.count;m++){const x=or(-.35,.7,(s.getY(m)-r)/(o-r)*2.2-.6);u.copy(a).lerp(c,x),l[m*3]=u.r,l[m*3+1]=u.g,l[m*3+2]=u.b}n.setAttribute("color",new We(l,3)),n.computeVertexNormals();const h=new fi({vertexColors:!0,transparent:!0,opacity:.96,depthWrite:!1,fog:!1,toneMapped:!1});return{clouds:[[-52,37,-98,6.4,.9],[22,45,-126,8.2,.65],[78,35,-86,5.4,.8],[-10,51,-148,7.2,.55],[-96,39,-58,6.2,.75],[104,43,-132,7,.6],[6,32,-68,4.2,1],[146,38,-40,5.2,.7]].map(([m,x,g,p,b],w)=>{const v=new Tt(n,h);return v.position.set(m,x,g),v.scale.set(p,p*.8,p),v.rotation.y=w*.7,v.renderOrder=-50,i.add(v),{mesh:v,speed:b}}),mat:h}}function U_(i,t,e){return ve.PATHS.map((s,r)=>{const o=new af(s.pts.map(([p,b])=>new D(p,0,b)),!1,"centripetal",.5),a=o.getLength(),c=Math.max(18,Math.round(a*2.4)),l=o.getSpacedPoints(c),u=l.map(p=>[p.x,p.z]),h=new Float32Array((c+1)*2*3),f=new Float32Array((c+1)*2*2),d=[];let m=0;for(let p=0;p<=c;p++){const b=l[p],w=l[Math.min(p+1,c)],v=l[Math.max(p-1,0)];let E=w.x-v.x,C=w.z-v.z;const A=Math.hypot(E,C)||1;E/=A,C/=A;const R=-C,S=E;p>0&&(m+=Math.hypot(b.x-l[p-1].x,b.z-l[p-1].z));const M=1+.07*Math.sin(p*1.3+r*2.1)+.04*Math.sin(p*.57+r),I=s.width*.5*M,H=.032+.006*Math.sin(p*.8+r),Y=b.x+R*I,K=b.z+S*I,j=b.x-R*I,nt=b.z-S*I;if(h.set([Y,H,K,j,H,nt],p*6),f.set([0,m/2.6,1,m/2.6],p*4),p<c){const it=p*2;d.push(it,it+2,it+1,it+1,it+2,it+3)}}const x=new qe;x.setAttribute("position",new We(h,3)),x.setAttribute("uv",new We(f,2)),x.setIndex(d),x.computeVertexNormals();const g=new Tt(x,t.path);return g.receiveShadow=!0,g.renderOrder=1,i.add(g),{...s,curve:o,samples:u,len:a,mesh:g}})}function N_(i){const t=[],e=(a,c,l,u,h,f={})=>{const{rx:d=0,ry:m=0,rz:x=0,sx:g=1,sy:p=1,sz:b=1}=f,w=a.index?a.toNonIndexed():a;w!==a&&a.dispose();const v=c&&c.isColor?c:new Pt(c),E=w.attributes.position,C=new Float32Array(E.count*3);for(let A=0;A<E.count;A++)C[A*3]=v.r,C[A*3+1]=v.g,C[A*3+2]=v.b;w.setAttribute("color",new We(C,3)),w.applyMatrix4(new Me().compose(new D(l,u,h),new ci().setFromEuler(new In(d,m,x,"YXZ")),new D(g,p,b))),t.push(w)},n=new Pt(i.color||16050127),s=new Pt(i.accent||14254922),r=new Pt(3155230);if(i.type==="chicken"){const a=n.clone().multiplyScalar(.82),c=new Pt(16774369),l=new Pt(13916734),u=new Pt(15245627);for(const h of[-1,1])e(new ke(.018,.023,.17,6),s,h*.085,.085,.01),e(new gn(.075,.022,.125),s,h*.085,.018,.055),e(new jt(.026,6,5),r,h*.083,.65,.285),e(new jt(.055,6,5),l,h*.05,.555,.33,{sy:1.15});e(new jt(.26,10,8),n,0,.35,-.03,{sx:.92,sy:.88,sz:1.16}),e(new jt(.155,8,6),c,0,.35,.15,{sy:.95,sz:.72});for(const h of[-1,1])e(new jt(.13,8,6),a,h*.225,.35,-.03,{sx:.34,sy:.75,sz:1.05});e(new xi(.115,.34,7),s,0,.48,-.34,{rx:-1.05,sx:.9,sz:.6});for(const h of[-1,1])e(new xi(.075,.25,6),s,h*.085,.49,-.32,{rx:-1,rz:-h*.28,sz:.6});e(new jt(.145,10,8),n,0,.62,.18,{sx:.92,sy:.95}),e(new xi(.048,.13,6),u,0,.62,.365,{rx:Math.PI/2,sx:.82}),e(new jt(.04,6,5),l,0,.555,.315,{sx:.85,sy:1.1});for(const h of[.13,.2,.27])e(new jt(.045,6,5),l,0,.75+(h===.2?.025:0),h,{sy:1.35,sz:.9})}else if(i.type==="sheep"){const a=n,c=n.clone().multiplyScalar(.94),l=n.clone().lerp(new Pt(16777215),.16),u=s.clone().multiplyScalar(.72);for(const f of[-1,1])for(const d of[-1,1])e(new ke(.05,.056,.34,7),s,f*.22,.17,d*.25),e(new ke(.06,.062,.07,7),u,f*.22,.035,d*.25+.008);e(new ai(.41,1),a,0,.64,0,{sx:.95,sy:.86,sz:1.2});const h=[[0,.83,-.06,.25,l],[.24,.72,.17,.23,c],[-.24,.72,.17,.23,l],[.22,.7,-.28,.23,c],[-.22,.7,-.28,.23,a],[0,.67,.38,.22,l],[0,.7,-.44,.22,c]];for(const[f,d,m,x,g]of h)e(new ai(x,1),g,f,d,m,{sy:.9});e(new jt(.19,10,8),s,0,.73,.5,{sx:.88,sy:.92,sz:1.08}),e(new ai(.17,1),l,0,.87,.42,{sx:1.15,sy:.72,sz:1});for(const f of[-1,1])e(new jt(.09,7,5),s,f*.205,.77,.46,{rx:.1,ry:f*.3,rz:-f*.55,sx:.52,sy:1,sz:.8}),e(new jt(.026,6,5),r,f*.09,.765,.66);if(e(new jt(.045,6,5),r,0,.675,.675,{sx:1.15,sy:.72,sz:.7}),e(new ai(.1,1),l,0,.66,-.5),i.kind==="Ram"){const f=new Pt(13151618);for(const d of[-1,1])e(new li(.085,.028,5,9),f,d*.19,.85,.48,{rx:.3,ry:d*.35,rz:d*.25})}}else{const a=n.clone().multiplyScalar(.84),c=new Pt(16774108);e(new jt(.2,12,9),n,0,.15,-.03,{sx:.95,sy:.76,sz:1.28}),e(new jt(.13,8,6),c,0,.16,.13,{sy:.9,sz:.76});for(const l of[-1,1])e(new jt(.13,8,6),a,l*.185,.17,-.04,{sx:.32,sy:.65,sz:.95});e(new xi(.09,.22,7),a,0,.24,-.31,{rx:-1.15,sx:.9,sz:.55}),e(new jt(.095,8,6),n,0,.32,.17,{sy:1.1}),e(new jt(.12,10,8),n,0,.44,.23,{sy:.95,sz:1.05}),e(new jt(.04,6,5),c,0,.47,.215,{sx:.9,sy:.8,sz:1.15}),e(new xi(.07,.17,7),s,0,.41,.385,{rx:Math.PI/2,sz:.5});for(const l of[-1,1])e(new jt(.021,6,5),r,l*.08,.475,.315)}const o=_r(t,!1);return t.forEach(a=>a.dispose()),o.computeBoundingSphere(),o}function F_(i,t,e){const n=a_(t),s=A_(n),r=new sh,o={boxes:[],circles:[]},a=new ip(14085375,8819564,1.05);i.add(a);const c=new ap(16773340,.16);i.add(c);const l=new op(16773850,2.9);l.castShadow=!!e.shadows;const u=e.shadowSize||2048;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-25,l.shadow.camera.right=25,l.shadow.camera.top=25,l.shadow.camera.bottom=-25,l.shadow.camera.near=1,l.shadow.camera.far=120,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.target.position.set(0,0,0),i.add(l),i.add(l.target);const h=new Lu(16758629,0,10,2);h.position.set(3.86,2.36,-5.42),i.add(h);const f=new Lu(16760436,0,9,2);f.position.set(5.4,2.25,2.85),i.add(f),i.fog=new Ml(14083821,.0052),i.environment=P_(t),i.environmentIntensity=.55;const d=L_(i),m=D_(i),x=I_(i),g=C_(),p={};for(const L of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[L]=new Pt;const b=new Pt;{const q=new Hn(240,240,104,104);q.rotateX(-Math.PI/2);const k=q.attributes.position,lt=new Float32Array(k.count*3),V=new Pt("#ffffff"),W=new Pt("#e3edcc"),Q=new Pt("#f1e7c9"),_t=new Pt("#d6e3b8"),St=new Pt;for(let Rt=0;Rt<k.count;Rt++){const ge=k.getX(Rt),y=k.getZ(Rt);k.setY(Rt,ps(ge,y));const F=.5+.5*Math.sin(ge*.085+1.3)*Math.cos(y*.072-.6),X=.5+.5*Math.sin(ge*.17-y*.13+.9),$=.5+.5*Math.cos(ge*.055+y*.09+2.2);St.copy(V).lerp(W,hi(F*.7,0,1)),St.lerp(Q,hi($*.3,0,.35)),St.lerp(_t,hi((X-.45)*.6,0,.35)),lt[Rt*3]=St.r,lt[Rt*3+1]=St.g,lt[Rt*3+2]=St.b}q.setAttribute("color",new We(lt,3)),q.computeVertexNormals(),n.grass.repeat.set(44,44),s.grassGround.map=n.grass;const zt=new Tt(q,s.grassGround);zt.receiveShadow=!0,zt.matrixAutoUpdate=!1,i.add(zt)}const w=U_(i,s);function v(L,U){let q={dist:1/0,halfWidth:1,surface:"grass",name:""};for(const k of w){const lt=k.width*.5,V=k.samples;for(let W=0;W<V.length-1;W++){const{d2:Q,t:_t}=T_(L,U,V[W][0],V[W][1],V[W+1][0],V[W+1][1]),St=Math.sqrt(Q)-lt*(1-.06*_t);St<q.dist&&(q={dist:St,halfWidth:lt,surface:k.surface,name:k.name})}}return q}const E={scene:i,batch:r,mats:s,tex:n,heightAt:ps,isFreeGround:(L,U,q=.6)=>!(Math.hypot(L,U)>33.5||L>-11.2-q&&L<-1.3+q&&U>-.5-q&&U<8.9+q||Math.hypot(L-ve.POND.x,U-ve.POND.z)<5.5+q||v(L,U).dist<.1+q||L>1.9-q&&L<9.1+q&&U>-11.8-q&&U<-5.2+q||L>3.4-q&&L<7.4+q&&U>.5-q&&U<3.2+q||L>-14.2-q&&L<-7.1+q&&U>-14.2-q&&U<-8.2+q)},C=l_(E);u_(E),h_(E),f_(E),d_(E),p_(E),m_(E),g_(E),x_(E),v_(E),__(E);const A=ve.FIELD;for(let L=0;L<3;L++)for(let U=0;U<3;U++){const q=A.xs[U],k=A.zs[L],lt=A.frameSize/2;for(const[V,W,Q,_t]of[[A.frameSize+.16,.2,0,lt],[A.frameSize+.16,.2,0,-lt],[.2,A.frameSize+.16,lt,0],[.2,A.frameSize+.16,-lt,0]])z(r,s.wood,V,.28,W,q+Q,.14,k+_t,{uv:[2.4,.3]});for(const V of[-1,1])for(const W of[-1,1])z(r,s.woodDark,.22,.42,.22,q+V*lt,.21,k+W*lt,{uv:[.25,.45]})}r.build(i);const R={x:ve.POND.x,z:ve.POND.z,r:ve.POND.r},S=new sh;let M,I;{const L=R,U=56,q=[],k=[];for(let tt=0;tt<=U;tt++){const dt=tt/U*Ke,Dt=L.r*Oo(dt),Lt=Dt+.03,Wt=Dt+1.05+.22*Math.sin(dt*9+.6)+.12*Math.sin(dt*4);if(q.push(Math.cos(dt)*Lt,.028,Math.sin(dt)*Lt,Math.cos(dt)*Wt,.036,Math.sin(dt)*Wt),tt<U){const Kt=tt*2;k.push(Kt,Kt+1,Kt+2,Kt+1,Kt+3,Kt+2)}}const lt=new qe;lt.setAttribute("position",new Ie(q,3)),lt.setIndex(k),lt.computeVertexNormals();const V=new Tt(lt,s.pondShore);V.receiveShadow=!0,V.renderOrder=0,i.add(V);const W=new xr(L.r,64).toNonIndexed(),Q=W.attributes.position;for(let tt=0;tt<Q.count;tt++){const dt=Q.getX(tt),Dt=Q.getY(tt),Lt=Math.atan2(Dt,dt),Wt=Oo(Lt);Q.setXY(tt,dt*Wt,Dt*Wt)}W.computeVertexNormals(),I={uTime:{value:0},uDeep:{value:new Pt("#2f6b7a")},uShallow:{value:new Pt("#74aaa4")},uSkyColor:{value:new Pt("#4a8fdf").lerp(new Pt("#c8e4fa"),.55)},uHorizon:{value:new Pt("#c8e4fa")},uSunColor:{value:new Pt("#fff6e4")},uSunDir:{value:new D(.4,.7,.5).normalize()},uNight:{value:0}};const _t=new Ei({uniforms:I,transparent:!0,depthWrite:!1,vertexShader:`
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
      `});M=new Tt(W,_t),M.rotation.x=-Math.PI/2,M.position.set(L.x,.075,L.z),M.renderOrder=2,i.add(M);const St=Zi(60606);for(let tt=0;tt<22;tt++){const dt=St()*Ke;if(Math.abs(Math.atan2(Math.sin(dt-2.98),Math.cos(dt-2.98)))<.4)continue;const Lt=L.r*Oo(dt)+(St()*1.1-.1),Wt=.2+St()*.42;_n(S,[s.rock,s.rockLight,s.rockDark][Math.floor(St()*3)],Wt,L.x+Math.cos(dt)*Lt,.08+Wt*.25,L.z+Math.sin(dt)*Lt,{detail:0,sy:.55+St()*.25,sx:.9+St()*.4,ry:St()*6,sz:.9})}for(const tt of[.35,1.55,2.45,-2.55,-1.9,-.75]){const dt=L.r*Oo(tt)-.25,Dt=L.x+Math.cos(tt)*dt,Lt=L.z+Math.sin(tt)*dt;for(let Wt=0;Wt<8;Wt++){const Kt=St()*Ke,Jt=St()*.42,ue=.9+St()*.75,ye=Dt+Math.cos(Kt)*Jt,Re=Lt+Math.sin(Kt)*Jt;ce(S,s.reed,.022,.038,ue,ye,.05+ue/2,Re,{rz:(St()-.5)*.2,rx:(St()-.5)*.16,seg:5}),on(S,s.reed,.075,.6,ye+(St()-.5)*.15,.38,Re+(St()-.5)*.15,{rz:(St()-.5)*.75,rx:(St()-.5)*.5,seg:4}),Wt<3&&(ce(S,s.cattail,.065,.065,.3,ye,.08+ue+.02,Re,{rz:(St()-.5)*.1,seg:6}),ce(S,s.cattail,.012,.012,.18,ye,.08+ue+.26,Re,{seg:4}))}}const zt=[[-1.1,.9,.36],[.5,1.6,.3],[-1.9,-.3,.32],[1.2,.2,.27],[.2,-1.7,.34],[-.2,2.2,.25],[2.35,-.65,.28],[-2.1,1.3,.24]];for(const[tt,dt,Dt]of zt)ce(S,s.lilyPad,Dt,Dt,.028,L.x+tt,.105,L.z+dt,{seg:12}),Dt>.27&&(_n(S,St()<.5?s.lotusPink:s.lotusWhite,.1,L.x+tt+.06,.15,L.z+dt-.04,{detail:1,sy:.75}),Nn(S,s.blossomYellow,.045,L.x+tt+.06,.21,L.z+dt-.04,{ws:6,hs:4}));const Rt=15.45,ge=1.65,y=-.62,F=Math.cos(y),X=Math.sin(y),$=(tt,dt)=>[Rt+tt*F+dt*X,ge-tt*X+dt*F],B=(tt,dt,Dt,Lt,Wt,Kt,Jt,ue={})=>{const[ye,Re]=$(Wt,Jt);z(S,tt,dt,Dt,Lt,ye,Kt,Re,{ry:y,...ue})};B(s.boat,2.7,.13,.72,0,.11,0,{uv:[2.4,.7]});for(const tt of[-1,1])B(s.boat,2.85,.42,.09,0,.29,tt*.47,{rx:-tt*.28,uv:[2.5,.4]}),B(s.boatTrim,2.88,.075,.1,0,.49,tt*.55,{rx:-tt*.28});B(s.boat,.12,.42,1.02,-1.38,.29,0);{const[tt,dt]=$(1.48,0);on(S,s.boat,.5,.72,tt,.3,dt,{rz:-Math.PI/2,ry:y,sx:.5,sy:1,sz:1.08,uv:[1,1]});const[Dt,Lt]=$(1.48,0);z(S,s.boatTrim,.07,.07,.9,Dt,.48,Lt,{ry:y})}for(const tt of[-.55,.35])B(s.boatTrim,.26,.06,.92,tt,.39,0,{uv:[.3,.9]});B(s.wood,2.15,.055,.055,.05,.51,.22,{ry:0,rz:.02});{const[tt,dt]=$(1.02,.34);z(S,s.wood,.58,.035,.2,tt,.5,dt,{ry:y+.18,uv:[.5,.2]})}B(s.blossomWhite,.42,.08,.48,-.3,.37,0,{ry:0,uv:[.4,.4]})}S.build(i);const H={x:ve.WINDMILL.x,z:ve.WINDMILL.z,rotor:null,speed:.42};{const L=new Fe;L.position.set(H.x,6.32,H.z+1.02);const U=s.woodDark,q=s.woodCream;s.whiteCloth||s.woodCream;const k=new Tt(new ke(.3,.34,.42,12),U);k.rotation.x=Math.PI/2,k.castShadow=!0,L.add(k);const lt=new Tt(new jt(.19,10,7),s.brass);lt.position.z=.24,L.add(lt);const V=new Ji({color:15984592,roughness:.95,side:Xe});for(let W=0;W<4;W++){const Q=new Fe;Q.rotation.z=W*Math.PI/2;const _t=new Tt(new gn(.13,4.5,.11),q);_t.position.y=2.2,_t.castShadow=!0,Q.add(_t);const St=new Tt(new gn(.95,2.95,.045),V);St.position.set(.56,2.88,.02),St.castShadow=!0,Q.add(St);for(const zt of[1.45,2.45,3.45,4.3]){const Rt=new Tt(new gn(1.1,.07,.07),s.wood);Rt.position.set(.52,zt,.05),Q.add(Rt)}L.add(Q)}i.add(L),H.rotor=L}const Y=[];{const L=Zi(4747);for(let U=0;U<7;U++){const q=new fi({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),k=new Tt(new ai(.3,1),q);k.userData={age:U/7*6.2,life:6.2,phase:L()*6.28,drift:.22+L()*.2,baseScale:.7+L()*.5},k.frustumCulled=!1,i.add(k),Y.push(k)}}const K=new Fe;let j=null;{K.position.copy(C.catSpot);const L=new Ji({color:14257994,roughness:.85}),U=new Ji({color:16115405,roughness:.9}),q=new Ji({color:3943973,roughness:.8}),k=new Tt(new jt(1,12,9),L);k.scale.set(.25,.23,.38),k.position.set(0,.22,0),K.add(k);const lt=new Tt(new jt(1,10,7),U);lt.scale.set(.17,.19,.2),lt.position.set(0,.25,.22),K.add(lt);const V=new Tt(new jt(.19,12,9),L);V.position.set(0,.47,.27),K.add(V);const W=new Tt(new jt(1,9,7),U);W.scale.set(.1,.075,.085),W.position.set(0,.42,.42),K.add(W);const Q=new Tt(new jt(.032,6,5),q);Q.position.set(0,.44,.495),K.add(Q);for(const zt of[-1,1]){const Rt=new Tt(new xi(.07,.13,5),L);Rt.position.set(zt*.105,.64,.25),Rt.rotation.z=-zt*.18,K.add(Rt);const ge=new Tt(new jt(.027,6,5),q);ge.position.set(zt*.075,.5,.43),K.add(ge);const y=new Tt(new jt(1,8,6),U);y.scale.set(.07,.055,.1),y.position.set(zt*.12,.06,.3),K.add(y)}j=new Fe,j.position.set(.08,.13,-.32);const _t=new Tt(new ke(.045,.06,.62,7),L);_t.position.set(.2,.17,-.14),_t.rotation.set(.9,0,-.85),j.add(_t);const St=new Tt(new jt(.07,7,6),U);St.position.set(.43,.34,-.38),j.add(St),K.add(j),K.traverse(zt=>{zt.isMesh&&(zt.castShadow=!0,zt.receiveShadow=!0)}),K.rotation.y=.45,i.add(K)}const nt=[];{const L=[[2.6,-5.2],[-1.4,9.6],[8.4,-3.6],[-12.8,5.4],[10.7,.1],[4,10.2]],U=[15971149,16183519,14711381,15846485,10405864,15971149];for(let q=0;q<L.length;q++){const k=new Fe,lt=new fi({color:U[q],side:Xe,toneMapped:!1}),V=new xr(.12,5),W=new Fe,Q=new Fe,_t=new Tt(V,lt);_t.rotation.x=-Math.PI/2,_t.position.z=0,_t.scale.set(1,1.45,1);const St=new Tt(V,lt);St.rotation.x=-Math.PI/2,St.scale.set(1,1.45,1),W.add(_t),Q.add(St),k.add(W,Q),k.userData={wl:W,wr:Q,ax:L[q][0],az:L[q][1],phase:q*1.71,i:q},k.visible=!1,i.add(k),nt.push(k)}}const it=[];{const L=new fi({color:3753795,side:Xe,toneMapped:!0}),U=new Hn(.42,.14);for(let q=0;q<6;q++){const k=new Fe,lt=new Tt(U,L);lt.position.x=-.2;const V=new Tt(U,L);V.position.x=.2,lt.rotation.x=-Math.PI/2,V.rotation.x=-Math.PI/2,k.add(lt,V),k.userData={wl:lt,wr:V,radius:20+q*4.5,height:17+q%3*3.2,speed:.1+q%4*.025,phase:q*1.3,cx:-4+q%3*8,cz:-8-q%2*10},i.add(k),it.push(k)}}const J={points:null,bases:[],mat:null};{const U=Zi(1212),q=new Float32Array(330);for(let lt=0;lt<110;lt++){const V=U()*Ke,W=2+Math.sqrt(U())*20,Q=Math.cos(V)*W,_t=Math.sin(V)*W,St=.5+U()*3.4;J.bases.push([Q,St,_t,U()*Ke,.5+U()*.8]),q.set([Q,St,_t],lt*3)}const k=new qe;k.setAttribute("position",new We(q,3)),J.mat=new na({map:n.glow,size:.11,sizeAttenuation:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:Ko,color:16773316,fog:!1,toneMapped:!1}),J.points=new Jc(k,J.mat),J.points.frustumCulled=!1,i.add(J.points)}const yt={points:null,bases:[],mat:null};{const U=Zi(3434),q=new Float32Array(126);for(let lt=0;lt<42;lt++){const V=U()*Ke,W=4+Math.sqrt(U())*24;let Q=Math.cos(V)*W,_t=Math.sin(V)*W;if(U()<.35){const zt=U()*Ke,Rt=4.6+U()*4.5;Q=ve.POND.x+Math.cos(zt)*Rt,_t=ve.POND.z+Math.sin(zt)*Rt}const St=.5+U()*2.6;yt.bases.push([Q,St,_t,U()*Ke,.7+U()*1.1,.2+U()*.35]),q.set([Q,St,_t],lt*3)}const k=new qe;k.setAttribute("position",new We(q,3)),yt.mat=new na({map:n.glow,size:.5,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ko,color:16769162,fog:!1,toneMapped:!1}),yt.points=new Jc(k,yt.mat),yt.points.frustumCulled=!1,i.add(yt.points)}const At=[],Ot=(()=>{const L=new ai(.09,0),U=new fi({color:16777215,toneMapped:!1}),q=new Ao(L,U,72);q.instanceMatrix.setUsage(Jl),q.frustumCulled=!1;const k=new Me().makeScale(0,0,0),lt=new Pt(1,1,1);for(let V=0;V<72;V++)q.setMatrixAt(V,k),q.setColorAt(V,lt),At.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:.1,gravity:9});return q.instanceColor.needsUpdate=!0,i.add(q),q})(),ee=new Me,pe=new ci,_e=new D,me=new D,at=new Pt;let ht=0;function Bt(L,U,q,k,lt,V,W,Q,_t,St){let zt=0;for(;At[ht].active&&zt++<72;)ht=(ht+1)%72;const Rt=At[ht];Rt.active=!0,Rt.x=L,Rt.y=U,Rt.z=q,Rt.vx=k,Rt.vy=lt,Rt.vz=V,Rt.life=_t,Rt.maxLife=_t,Rt.size=Q,Rt.gravity=St,Ot.setColorAt(ht,at.set(W)),Ot.instanceColor.needsUpdate=!0,ht=(ht+1)%72}const Xt={soil:["#6e4d35","#87613f","#553a27","#9a7450"],water:["#8fc6d8","#6db0cb","#c3e6ef","#5a9fbe"],harvest:["#f5cf72","#f7e2a1","#eab458","#fff2c9"],leaf:["#7ca653","#98bd68","#5f9147"],dust:["#d9c9ab","#c5b696","#e8dcc4"],magic:["#f3cf76","#fff2c0","#efb35a"]};function Gt(L,U,q,k,lt={}){const V=Xt[L]||Xt.soil,W={soil:{n:10,speed:1.5,up:2.1,size:.095,life:.55,gravity:10},water:{n:14,speed:1.15,up:2.3,size:.075,life:.68,gravity:8},harvest:{n:16,speed:1.9,up:2.9,size:.085,life:.9,gravity:4.2},leaf:{n:9,speed:1.2,up:1.7,size:.1,life:1,gravity:2.4},dust:{n:3,speed:.5,up:.5,size:.085,life:.55,gravity:.6},magic:{n:12,speed:1.3,up:2.2,size:.07,life:1.1,gravity:1.2}}[L]||{},Q=lt.n??W.n??8;for(let _t=0;_t<Q;_t++){const St=Math.random()*Ke,zt=(W.speed||1)*(.35+Math.random()*.8);Bt(U+(Math.random()-.5)*(lt.spread??.5),q+Math.random()*.1,k+(Math.random()-.5)*(lt.spread??.5),Math.cos(St)*zt,(W.up||2)*(.5+Math.random()*.75),Math.sin(St)*zt,V[Math.floor(Math.random()*V.length)],(W.size||.08)*(.65+Math.random()*.8),(W.life||.6)*(.7+Math.random()*.55),W.gravity??8)}}const le={value:0},Se={boxes:[{minX:-11,maxX:-1.4,minZ:-.35,maxZ:8.95,pad:.12},{minX:1.9,maxX:9.2,minZ:-11.9,maxZ:-4.9,pad:.25},{minX:3.3,maxX:7.4,minZ:.5,maxZ:3.1,pad:.3},{minX:-14.3,maxX:-6.9,minZ:-14.3,maxZ:-8,pad:.3},{minX:.35,maxX:1.15,minZ:-5.95,maxZ:-5.15,pad:.2}],circles:[[ve.WELL.x,ve.WELL.z,1.45],[ve.WINDMILL.x,ve.WINDMILL.z,2.1],[2.08,5.62,.35],[2.82,4.15,.3],[7.5,1.85,.8],[9.8,-1.35,1],[-1.25,9.15,.85],[-5.8,-8.15,1.5],[4.18,-5.15,.4],[6.95,-5.2,.4],[-11.65,.35,.45]]};for(const[L,U,q]of E.heroTrees)Se.circles.push([L,U,.7+q*.45]);function P(L,U,q=0){if(Math.hypot(L,U)>33.2||Math.hypot(L-R.x,U-R.z)<5.6+q)return!1;for(const lt of Se.boxes)if(L>lt.minX-q&&L<lt.maxX+q&&U>lt.minZ-q&&U<lt.maxZ+q)return!1;for(const[lt,V,W]of Se.circles)if((L-lt)**2+(U-V)**2<(W+.15+q)**2)return!1;return!(v(L,U).dist<.12+q)}function pt(L){return L.onBeforeCompile=U=>{U.uniforms.uWindTime=le,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float windPhase = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.8;
            float windAmt = sin(uWindTime * 1.55 + windPhase) + 0.45 * sin(uWindTime * 3.25 + windPhase * 1.6);
            float windBend = uv.y * uv.y;
            transformed.x += windAmt * 0.07 * windBend;
            transformed.z += windAmt * 0.035 * windBend;
          #endif
        `)},L.customProgramCacheKey=()=>"refarm-wind",L}{const L=Zi(5150);{const q=new Hn(.68,.56);q.translate(0,.28,0);const k=q.clone();k.rotateY(Math.PI/2);const lt=_r([q,k],!1),V=pt(new ia({map:n.tuft,alphaTest:.42,side:Xe})),W=e.tufts??820,Q=new Ao(lt,V,W),_t=new Ye,St=new Pt;let zt=0,Rt=0;for(;zt<W&&Rt++<W*14;){const ge=L()*Ke,y=Math.sqrt(L())*33,F=Math.cos(ge)*y,X=Math.sin(ge)*y;if(!P(F,X,.02))continue;const $=ps(F,X);_t.position.set(F,$+.01,X),_t.rotation.set(0,L()*Ke,0);const B=.62+L()*.72;_t.scale.set(B,B*(.8+L()*.35),B),_t.updateMatrix(),Q.setMatrixAt(zt,_t.matrix);const tt=.78+L()*.28;St.setRGB(tt*(.94+L()*.08),tt,tt*(.86+L()*.1)),Q.setColorAt(zt,St),zt++}Q.count=zt,Q.instanceMatrix.needsUpdate=!0,Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),Q.frustumCulled=!1,Q.receiveShadow=!1,Q.castShadow=!1,i.add(Q)}const U=[["flowerWhite",n.flowerWhite,e.flowers??64],["flowerYellow",n.flowerYellow,e.flowers??64],["flowerPink",n.flowerPink,e.flowers??52],["flowerLilac",n.flowerLilac,e.flowers??44]];for(const[q,k,lt]of U){const V=new Hn(.5,.64);V.translate(0,.32,0);const W=V.clone();W.rotateY(Math.PI/2);const Q=_r([V,W],!1),_t=pt(new ia({map:k,alphaTest:.4,side:Xe})),St=new Ao(Q,_t,lt),zt=new Ye,Rt=new Pt;let ge=0,y=0;for(;ge<lt&&y++<lt*24;){const F=L()*Ke,X=Math.sqrt(L())*32,$=Math.cos(F)*X,B=Math.sin(F)*X;if(!P($,B,.15))continue;zt.position.set($,ps($,B)+.015,B),zt.rotation.set(0,L()*Ke,0);const tt=.7+L()*.5;zt.scale.set(tt,tt,tt),zt.updateMatrix(),St.setMatrixAt(ge,zt.matrix);const dt=.9+L()*.15;Rt.setRGB(dt,dt,dt),St.setColorAt(ge,Rt),ge++}St.count=ge,St.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0),St.frustumCulled=!1,i.add(St)}}const ct=w_(),ot={wheat:ic("wheat"),carrot:ic("carrot"),pumpkin:ic("pumpkin")},st={};for(const L of Object.keys(ot))st[L]=new nf({map:ot[L],transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const bt=[oc(1),oc(2),oc(3)],gt=new Hn(2.14,2.14).rotateX(-Math.PI/2),Et=(()=>{const L=new Hn(2.16,2.16,10,10);L.rotateX(-Math.PI/2);const U=L.attributes.position;for(let q=0;q<U.count;q++){const k=U.getX(q),lt=U.getZ(q),W=.028*Math.abs(Math.sin((lt+1.08)/2.16*Math.PI*4))+.012*Math.sin(k*3.1+lt*2.3)*Math.cos(lt*2.7);U.setY(q,W-.02)}return L.computeVertexNormals(),L})(),se=new Pt("#ffffff"),ne=new Pt("#82766c"),T=[],_=Zi(8080);for(let L=0;L<3;L++)for(let U=0;U<3;U++){const q=L*3+U,k=A.xs[U],lt=A.zs[L],V=new Fe;V.position.set(k,0,lt);const W=new Fe,Q=new Tt(gt,s.wildGround);Q.position.y=.105,Q.receiveShadow=!0,W.add(Q);const _t=new Tt(bt[q%3],s.wildPlant);_t.position.y=.1,_t.rotation.y=_()*Ke,_t.castShadow=!1,_t.receiveShadow=!0,W.add(_t),V.add(W);const St=s.soilBase.clone(),zt=new Tt(Et,St);zt.position.y=.105,zt.receiveShadow=!0,zt.castShadow=!1,zt.visible=!1,V.add(zt);const Rt=new Fe;Rt.position.y=.1;const ge={};for(const F of["wheat","carrot","pumpkin"])ge[F]=ct[F].map((X,$)=>{const B=new Tt(X,s.crop);return B.position.y=.04,B.visible=!1,B.castShadow=!0,B.receiveShadow=!1,B.frustumCulled=!0,Rt.add(B),B});Rt.visible=!1,V.add(Rt),i.add(V);const y=new x0(st.wheat);y.position.set(k,rc.wheat+.5,lt),y.scale.set(.62,.62,1),y.visible=!1,y.renderOrder=8,i.add(y),T.push({id:q,col:U,row:L,x:k,z:lt,group:V,wildGroup:W,soilMesh:zt,soilMat:St,cropGroup:Rt,cropMeshes:ge,sprite:y,state:"wild",crop:null,progress:0,moisture:0,popT:0,wet:0,visibleStage:-1,visibleCrop:null,readyPulse:0})}const G=(()=>{const L=document.createElement("canvas");L.width=256,L.height=256;const U=L.getContext("2d");U.clearRect(0,0,256,256),U.strokeStyle="rgba(255,244,214,0.98)",U.lineWidth=10,U.shadowColor="rgba(255,206,110,0.95)",U.shadowBlur=20,U.beginPath(),U.roundRect(16,16,224,224,42),U.stroke(),U.strokeStyle="#f3c766",U.lineWidth=4,U.beginPath(),U.roundRect(28,28,200,200,32),U.stroke(),U.fillStyle="#fff6dc";for(const[k,lt]of[[28,28],[228,28],[28,228],[228,228]])U.beginPath(),U.arc(k,lt,7,0,Ke),U.fill();const q=new wl(L);return q.colorSpace=mn,q})(),Z=new fi({map:G,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}),rt=new Tt(new Hn(3.12,3.12),Z);rt.rotation.x=-Math.PI/2,rt.position.y=.06,rt.visible=!1,rt.renderOrder=4,i.add(rt);function et(L,U=!1){const q=L.state==="wild";L.wildGroup.visible=q,L.soilMesh.visible=!q;const k=!q&&!!L.crop;L.cropGroup.visible=k;let lt=0;k&&(lt=L.progress>=1?2:L.progress>=.34?1:0);for(const V of["wheat","carrot","pumpkin"])L.cropMeshes[V].forEach((W,Q)=>{W.visible=k&&L.crop===V&&Q===lt});k?(L.sprite.material=st[L.crop],L.sprite.visible=L.progress>=1,L.sprite.position.set(L.x,rc[L.crop]+.48,L.z)):L.sprite.visible=!1,L.visibleStage=lt,L.visibleCrop=L.crop,U&&(L.popT=1)}o.boxes.push({minX:2,maxX:9,minZ:-11.85,maxZ:-5.58},{minX:1.12,maxX:4.08,minZ:-6.75,maxZ:-4.15},{minX:-14.05,maxX:-7.22,minZ:-14.05,maxZ:-8.42},{minX:-16.35,maxX:-13.15,minZ:-13.8,maxZ:-10.8},{minX:3.62,maxX:7.22,minZ:.82,maxZ:2.62},{minX:-12.08,maxX:-11.68,minZ:-.82,maxZ:9.45},{minX:-12.08,maxX:-1.6,minZ:-.82,maxZ:-.46}),o.circles.push({x:ve.WELL.x,z:ve.WELL.z,r:1.22},{x:ve.WINDMILL.x,z:ve.WINDMILL.z,r:1.95},{x:R.x,z:R.z,r:R.r*1.085+.05},{x:2.08,z:5.62,r:.28},{x:2.82,z:4.15,r:.22},{x:7.5,z:1.85,r:.72},{x:9.8,z:-1.35,r:.85},{x:-1.25,z:9.15,r:.65},{x:.75,z:-5.55,r:.58},{x:-5.8,z:-8.15,r:1.3},{x:4.18,z:-5.15,r:.32},{x:6.95,z:-5.2,r:.3},{x:-11.65,z:.35,r:.36});for(const[L,U,q]of E.heroTrees)o.circles.push({x:L,z:U,r:.5+q*.3});const Ht=new Ji({vertexColors:!0,roughness:.84,metalness:0}),xt=Zi(77221),Nt=[];for(let L=0;L<Ln.length;L++){const U=Ln[L],q=new Tt(N_(U),Ht);q.castShadow=!0,q.receiveShadow=!1;const k=new Fe;k.add(q);const lt=L/Ln.length*Ke+.6,V=Math.min(U.zone.r*.5,.85)*(.4+xt()*.5),W=U.type==="duck",Q={def:U,group:k,mesh:q,x:U.zone.x+Math.cos(lt)*V,z:U.zone.z+Math.sin(lt)*V,y:0,yaw:lt+1.2,targetYaw:0,tx:0,tz:0,wait:.3+xt()*2.2,moving:!1,walkT:xt()*6,speed:U.type==="chicken"?.58:U.type==="sheep"?.4:.3,phase:xt()*Ke,peck:0,hop:0,ready:!1,markerH:U.type==="sheep"?1.45:W?.98:1.16};if(W)Q.x=U.zone.x+Math.cos(lt)*V*.6,Q.z=U.zone.z+Math.sin(lt)*V*.6,Q.y=.075;else{const _t={x:Q.x,z:Q.z};vt(_t,.32),Q.x=_t.x,Q.z=_t.z,Q.y=ps(Q.x,Q.z)}Q.tx=Q.x,Q.tz=Q.z,k.position.set(Q.x,Q.y,Q.z),k.rotation.y=Q.yaw,i.add(k),Nt.push(Q)}function qt(L){const U=L.def.zone,q=L.def.type==="duck";for(let k=0;k<10;k++){const lt=xt()*Ke,V=Math.sqrt(xt())*U.r,W=U.x+Math.cos(lt)*V,Q=U.z+Math.sin(lt)*V;if(q){const St=Math.atan2(U.z-R.z,U.x-R.x)+(xt()-.5)*1.15,zt=R.r*(.59+xt()*.18);L.tx=R.x+Math.cos(St)*zt,L.tz=R.z+Math.sin(St)*zt;return}else{if(Math.hypot(W-R.x,Q-R.z)<R.r+.5)continue;const _t={x:W,z:Q};if(vt(_t,.34),Math.hypot(_t.x-W,_t.z-Q)<.22){L.tx=_t.x,L.tz=_t.z;return}}}L.tx=L.def.zone.x,L.tz=L.def.zone.z}for(const L of Nt)L.tx=L.x,L.tz=L.z,qt(L);const mt=new Ao(new ai(.095,0),new fi({color:16777215,toneMapped:!1,transparent:!0,opacity:.95}),Nt.length);mt.instanceMatrix.setUsage(Jl),mt.frustumCulled=!1;const Ft={egg:16770723,wool:14479359,feather:14286816};for(let L=0;L<Nt.length;L++)mt.setColorAt(L,at.set(Ft[Nt[L].def.product]||16777215));mt.instanceColor&&(mt.instanceColor.needsUpdate=!0),i.add(mt);const Qt=new Me,Zt=new ci,It=new In,ae=new D,O=new D;function Mt(L,U){for(const q of Nt)if(q.def.id===L){q.ready=!!U;return}}function Ct(L){for(const U of Nt)if(U.def.id===L){U.hop=.52,U.wait=Math.min(U.wait,.45),U.moving=!1;return}}function Vt(L,U){for(let q=0;q<Nt.length;q++){const k=Nt[q],lt=k.def.type==="duck";if(L>0){if(k.hop>0&&(k.hop=Math.max(0,k.hop-L)),k.peck>0&&(k.peck=Math.max(0,k.peck-L)),k.wait>0)k.wait=Math.max(0,k.wait-L),k.moving=!1;else{const Rt=k.tx-k.x,ge=k.tz-k.z,y=Math.hypot(Rt,ge);if(y<.1)k.moving=!1,k.wait=1.2+xt()*3.2,xt()<.64&&(k.peck=.65+xt()*.55),qt(k);else{const F=k.speed*(lt?.86+.18*Math.sin(U*.7+k.phase):1),X=Math.min(y,F*L);k.x+=Rt/y*X,k.z+=ge/y*X,k.targetYaw=Math.atan2(Rt,ge),k.moving=!0,k.walkT+=L*(lt?3.2:6.2+F*3)}}for(let Rt=0;Rt<Nt.length;Rt++){if(q===Rt)continue;const ge=Nt[Rt],y=k.x-ge.x,F=k.z-ge.z,X=Math.hypot(y,F);if(X>1e-4&&X<.58){const $=(.58-X)*(lt?.25:.55)*Math.min(1,L*9);k.x+=y/X*$,k.z+=F/X*$}}if(lt){const Rt=k.x-R.x,ge=k.z-R.z,y=Math.hypot(Rt,ge)||1e-4,F=R.r*.56,X=R.r*.82,$=hi(y,F,X);$!==y&&(k.x=R.x+Rt/y*$,k.z=R.z+ge/y*$),k.y=.075}else{const Rt={x:k.x,z:k.z};vt(Rt,.3),k.x=Rt.x,k.z=Rt.z,k.y=ps(k.x,k.z)}k.moving&&(k.yaw+=b_(k.yaw,k.targetYaw)*(1-Math.exp(-6*L)))}const V=k.hop>0?1-k.hop/.52:1,W=k.hop>0?Math.sin(V*Math.PI)*.24:0,Q=k.hop>0?Math.sin(V*Math.PI*2)*.055:0;let _t=0,St=0,zt=0;if(lt)_t=Math.sin(U*1.9+k.phase)*.014,St=Math.sin(U*1.25+k.phase)*.035,zt=Math.sin(U*1.55+k.phase*1.3)*.05,k.moving&&(zt+=Math.sin(k.walkT)*.035,_t+=Math.abs(Math.sin(k.walkT*1.2))*.012);else if(_t=Math.abs(Math.sin(U*1.8+k.phase))*.006,k.moving)_t+=Math.abs(Math.sin(k.walkT))*.035,zt+=Math.sin(k.walkT)*(k.def.type==="sheep"?.035:.075),St+=Math.sin(k.walkT)*.02;else if(k.peck>0){const Rt=Math.abs(Math.sin(k.peck*12))*.36;St+=Rt,_t-=Rt*.05}if(k.group.position.set(k.x,k.y+W,k.z),k.group.rotation.y=k.yaw,k.mesh.position.y=_t,k.mesh.rotation.x=St+Q,k.mesh.rotation.z=zt,k.ready){const Rt=1+Math.sin(U*3.1+k.phase)*.13;ae.set(k.x,k.y+k.markerH+Math.sin(U*2.2+k.phase)*.055+W*.35,k.z),O.setScalar(Rt),Zt.setFromEuler(It.set(0,U*1.2+k.phase,0)),Qt.compose(ae,Zt,O),mt.setMatrixAt(q,Qt)}else Qt.makeScale(0,0,0),mt.setMatrixAt(q,Qt)}mt.instanceMatrix.needsUpdate=!0}function vt(L,U){const q=ve.BOUNDARY_RADIUS,k=Math.hypot(L.x,L.z);if(k>q){const V=q/k;return L.x*=V,L.z*=V,!0}let lt=!1;for(const V of o.boxes){const W=hi(L.x,V.minX,V.maxX),Q=hi(L.z,V.minZ,V.maxZ);let _t=L.x-W,St=L.z-Q;const zt=_t*_t+St*St;if(zt<U*U)if(lt=!0,zt>1e-8){const Rt=Math.sqrt(zt),ge=U-Rt;L.x+=_t/Rt*ge,L.z+=St/Rt*ge}else{const Rt=L.x-V.minX,ge=V.maxX-L.x,y=L.z-V.minZ,F=V.maxZ-L.z,X=Math.min(Rt,ge,y,F);X===Rt?L.x=V.minX-U:X===ge?L.x=V.maxX+U:X===y?L.z=V.minZ-U:L.z=V.maxZ+U}}for(const V of o.circles){const W=L.x-V.x,Q=L.z-V.z,_t=V.r+U,St=W*W+Q*Q;if(St<_t*_t){lt=!0;const zt=Math.sqrt(St)||1e-4,Rt=_t-zt;L.x+=W/zt*Rt,L.z+=Q/zt*Rt}}return lt}function ft(L,U){if(L>3.6&&L<7.4&&U>-6.5&&U<-4.75)return"wood";for(const k of T)if(Math.abs(L-k.x)<A.frameSize/2+.05&&Math.abs(U-k.z)<A.frameSize/2+.05)return"soil";const q=v(L,U);return q.dist<.08?q.surface:Math.hypot(L-R.x,U-R.z)<R.r+1.15?"sand":"grass"}function Yt(L){const U=(L%24+24)%24;let q=0;for(;q<g.length-2&&U>=g[q+1].hour;)q++;const k=g[q],lt=g[q+1],V=hi((U-k.hour)/(lt.hour-k.hour),0,1);for(const zt of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[zt].copy(k[zt]).lerp(lt[zt],V);const W={};for(const zt of["sunI","hemiI","ambI","exposure","night","glow"])W[zt]=hh(k[zt],lt[zt],V);const Q=R_(U);d.uniforms.topColor.value.copy(p.top),d.uniforms.horizonColor.value.copy(p.horizon),d.uniforms.bottomColor.value.copy(p.bottom),d.uniforms.sunColor.value.copy(p.sun),d.uniforms.sunDir.value.copy(Q),d.uniforms.glow.value=W.glow,l.position.copy(Q).multiplyScalar(56),l.color.copy(p.sun),l.intensity=W.sunI,a.color.copy(p.hemiSky),a.groundColor.copy(p.hemiGround),a.intensity=W.hemiI,c.color.copy(p.amb),c.intensity=W.ambI,i.fog.color.copy(p.fog),i.fog.density=.0052+W.night*.0013,t.toneMappingExposure=W.exposure,s.glass.emissiveIntensity=W.night*1.9,s.lantern.emissiveIntensity=.2+W.night*2.6,h.intensity=W.night*24,f.intensity=W.night*16,i.environmentIntensity=.55*(1-W.night*.62),x.mat.color.setRGB(1,1,1).lerp(new Pt("#5f7097"),W.night*.9),m.starMat.opacity=or(.45,.95,W.night)*.95,m.moonMat.opacity=or(.35,.85,W.night);const _t=M.material.uniforms;_t.uTime.value=re,_t.uDeep.value.copy(new Pt("#2f6b7a")).lerp(new Pt("#12283a"),W.night*.85),_t.uShallow.value.copy(new Pt("#74aaa4")).lerp(new Pt("#27445a"),W.night*.85),b.copy(p.top).lerp(p.horizon,.55),_t.uSkyColor.value.copy(b),_t.uHorizon.value.copy(p.horizon),_t.uSunColor.value.copy(p.sun),_t.uSunDir.value.copy(Q),_t.uNight.value=W.night,M.material.needsUpdate=!1;const St=or(.35,.95,W.night);return yt.mat.opacity=St*.95,J.mat.opacity=.55*(1-W.night*.75),yn=W.night,Ce=W.night,we=U,{night:W.night,hour:U,sunDir:Q}}let re=0,Ce=0,we=9,yn=0,Mn=-1;new Pt;function so(L,U,q){re=U,le.value=U,H.rotor&&(H.rotor.rotation.z=-U*H.speed);for(const V of x.clouds)V.mesh.position.x+=V.speed*L,V.mesh.position.x>150&&(V.mesh.position.x=-150);for(const V of T){if(V.state!=="wild"){const Q=or(.06,.55,V.moisture);V.wet=E_(V.wet,Q,5,L),V.soilMat.color.copy(se).lerp(ne,V.wet),V.soilMat.roughness=hh(.96,.54,V.wet)}else V.wet=0;if(V.crop){V.popT>0&&(V.popT=Math.max(0,V.popT-L*3.1));const Q=V.popT>0?1+Math.sin((1-V.popT)*Math.PI)*.15:1;if(V.cropGroup.scale.setScalar(Q),V.cropGroup.rotation.z=Math.sin(U*1.25+V.id*1.7)*.011,V.cropGroup.rotation.x=Math.cos(U*1.05+V.id*.9)*.007,V.progress>=1){V.sprite.position.y=rc[V.crop]+.48+Math.sin(U*2.1+V.id)*.065;const _t=.62+Math.sin(U*2.6+V.id)*.025;V.sprite.scale.set(_t,_t,1)}}((V.crop?V.progress>=1?2:V.progress>=.34?1:0:0)!==V.visibleStage||V.crop!==V.visibleCrop)&&et(V,!0)}if(Mn>=0&&T[Mn]){const V=T[Mn];rt.visible=!0,rt.position.set(V.x,.065,V.z),Z.opacity=.72+Math.sin(U*4.2)*.18}else rt.visible=!1;if(M.material.uniforms.uTime.value=U,q)for(const V of Y){const W=V.userData;W.age+=L,W.age>W.life&&(W.age-=W.life);const Q=W.age/W.life,_t=C.smokeOrigin.y+Q*4.2,St=C.smokeOrigin.x+Q*1.5+Math.sin(Q*5+W.phase)*.28*Q,zt=C.smokeOrigin.z-Q*.8+Math.cos(Q*4+W.phase)*.22*Q;V.position.set(St,_t,zt);const Rt=(.35+Q*1.7)*W.baseScale;V.scale.setScalar(Rt),V.material.opacity=Math.sin(Math.min(1,Q*6)*Math.PI*.5)*(1-Q)*.34*(1-yn*.35),V.material.color.setRGB(1-yn*.35,1-yn*.32,1-yn*.24),V.rotation.y=Q*1.5+W.phase}j&&(j.rotation.z=Math.sin(U*1.7)*.18+Math.sin(U*.5)*.06),K.position.y=C.catSpot.y+Math.sin(U*1.5)*.004,Vt(L,U);const k=Ce<.5;for(const V of nt){if(V.visible=k,!k)continue;const W=V.userData,Q=U*.42+W.phase,_t=W.ax+Math.sin(Q*1.15)*2.3+Math.sin(Q*2.7)*.45,St=W.az+Math.cos(Q*.93+1.2)*1.9+Math.sin(Q*2.2)*.4,zt=.9+Math.sin(Q*2.5+W.i)*.32+.15;V.position.set(_t,zt,St),V.rotation.y=Math.sin(Q*2.1)*.8;const Rt=.25+Math.sin(U*18+W.i*1.7)*.9;W.wl.rotation.z=Rt,W.wr.rotation.z=-Rt}const lt=Ce<.6;for(const V of it){if(V.visible=lt,!lt)continue;const W=V.userData,Q=U*W.speed+W.phase;V.position.set(W.cx+Math.cos(Q)*W.radius,W.height+Math.sin(Q*2.3)*1.4,W.cz+Math.sin(Q)*W.radius*.75),V.rotation.y=-Q;const _t=Math.sin(U*6.5+W.phase*2)*.45;W.wl.rotation.z=_t,W.wr.rotation.z=-_t}if(J.points){const V=J.points.geometry.attributes.position;for(let W=0;W<J.bases.length;W++){const Q=J.bases[W];V.array[W*3]=Q[0]+Math.sin(U*.25*Q[4]+Q[3])*.9+Math.sin(U*.7+W)*.1,V.array[W*3+1]=Q[1]+Math.sin(U*.5*Q[4]+Q[3]*2)*.45,V.array[W*3+2]=Q[2]+Math.cos(U*.22*Q[4]+Q[3])*.9}V.needsUpdate=!0}if(yt.points){const V=yt.points.geometry.attributes.position;for(let W=0;W<yt.bases.length;W++){const Q=yt.bases[W];V.array[W*3]=Q[0]+Math.sin(U*.35*Q[4]+Q[3])*.95,V.array[W*3+1]=Q[1]+Math.sin(U*.62*Q[4]+Q[3]*1.7)*.42,V.array[W*3+2]=Q[2]+Math.cos(U*.31*Q[4]+Q[3]*.8)*.95}V.needsUpdate=!0}for(let V=0;V<At.length;V++){const W=At[V];if(!W.active){ee.makeScale(0,0,0),Ot.setMatrixAt(V,ee);continue}if(W.life-=L,W.life<=0){W.active=!1,ee.makeScale(0,0,0),Ot.setMatrixAt(V,ee);continue}W.vy-=W.gravity*L,W.x+=W.vx*L,W.y+=W.vy*L,W.z+=W.vz*L,W.y<.04&&(W.y=.04,W.vy*=-.28,W.vx*=.55,W.vz*=.55);const Q=W.life/W.maxLife,_t=W.size*(.35+.65*Math.sqrt(Q))*(10/7);_e.set(W.x,W.y,W.z),me.setScalar(_t),ee.compose(_e,pe,me),Ot.setMatrixAt(V,ee)}Ot.instanceMatrix.needsUpdate=!0}function Ri(L){let U=null;for(const q of T){const k=Math.hypot(L.x-q.x,L.z-q.z);k<=3&&(!U||k<U.dist)&&(U={type:"plot",plot:q,dist:k,score:k})}for(const q of ve.STATIONS){const k=Math.hypot(L.x-q.x,L.z-q.z);if(k<=q.radius){const lt=k-.35;(!U||lt<U.score)&&(U={type:"station",station:q,dist:k,score:lt})}}for(const q of Nt){const k=Math.hypot(L.x-q.x,L.z-q.z),lt=q.def.type==="duck"?3:2.25;if(k<=lt){const V=k-.5;(!U||V<U.score)&&(U={type:"animal",animal:q,dist:k,score:V})}}return U}function Er(L){Mn=L}return{tex:n,mats:s,paths:w,plots:T,colliders:o,stations:ve.STATIONS,pond:R,sun:l,hemi:a,sky:d,water:M,pitcher:null,heightAt:ps,nearestPath:v,surfaceAt:ft,resolve:vt,isFreeScatter:P,applyTime:Yt,update:so,refreshPlot:et,findFocus:Ri,setHoveredPlot:Er,burst:Gt,selector:rt,windmill:H,cottage:C,get nightFactor(){return Ce},get hourState(){return we},get smoke(){return Y},animals:Nt,setAnimalReady:Mt,hopAnimal:Ct}}const ac=(i,t,e)=>Math.max(t,Math.min(e,i)),kt=(i,t)=>i+Math.random()*(t-i),Yi=i=>440*Math.pow(2,(i-69)/12),fh=[[48,52,55,60,64,67],[45,48,52,57,60,64],[41,48,53,57,60,64],[43,47,50,55,59,62]],z_=[1,3,2,4,3,2,5,4],dh=[72,74,76,79,81,84,86];class O_{constructor(){this.ctx=null,this.started=!1,this.enabled=!0,this.musicEnabled=!0,this.master=null,this.sfxBus=null,this.musicBus=null,this.ambientBus=null,this.noiseBuffer=null,this.brownBuffer=null,this.pluckCache=new Map,this.musicTimer=null,this.nextNoteTime=0,this.beat=0,this.windGain=null,this.pondGain=null,this.pondSearch=0,this.ambientState={hour:9,pondDist:30},this.birdTimer=3,this.cricketTimer=1,this.frogTimer=4,this.stepSide=1}async start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch(r){console.warn("ReFarm: Web Audio unavailable",r);return}const e=this.ctx;this.started=!0;const n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=24,n.ratio.value=3,n.attack.value=.004,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=this.enabled?.86:1e-4,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicEnabled?.4:1e-4;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3400,s.Q.value=.4,this.musicBus.connect(s),s.connect(this.master),this.ambientBus=e.createGain(),this.ambientBus.gain.value=.7,this.ambientBus.connect(this.master),this.noiseBuffer=this.makeNoise(2.2,"white"),this.brownBuffer=this.makeNoise(3.5,"brown"),this.buildAmbience(),this.nextNoteTime=e.currentTime+.35,this.musicTimer=setInterval(()=>this.scheduleMusic(),90),e.state==="suspended"&&await e.resume().catch(()=>{})}resume(){this.ctx&&this.ctx.state==="suspended"&&this.enabled&&this.ctx.resume().catch(()=>{})}setEnabled(t){if(this.enabled=!!t,!this.master)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.enabled?.86:1e-4,e,.04),this.enabled&&this.resume()}setMusicEnabled(t){if(this.musicEnabled=!!t,!this.musicBus)return;const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(this.musicEnabled?.4:1e-4,e,.12),this.musicEnabled&&this.nextNoteTime<e&&(this.nextNoteTime=e+.2)}makeNoise(t,e="white"){const n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0);if(e==="brown"){let a=0;for(let c=0;c<s;c++){const l=Math.random()*2-1;a=(a+.02*l)/1.02,o[c]=a*3.2}}else for(let a=0;a<s;a++)o[a]=Math.random()*2-1;return r}panner(t=0){const e=this.ctx;if(e.createStereoPanner){const n=e.createStereoPanner();return n.pan.value=ac(t,-1,1),n}return e.createGain()}tone({type:t="sine",f0:e=440,f1:n=null,dur:s=.2,gain:r=.1,attack:o=.005,pan:a=0,when:c=0,bus:l=null,curve:u="exp"}){if(!this.started)return;const h=this.ctx,f=h.currentTime+c,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(20,e),f),n!==null&&(u==="exp"?d.frequency.exponentialRampToValueAtTime(Math.max(20,n),f+s):d.frequency.linearRampToValueAtTime(Math.max(20,n),f+s));const m=h.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),f+Math.max(.002,o)),m.gain.exponentialRampToValueAtTime(1e-4,f+s);const x=this.panner(a);d.connect(m),m.connect(x),x.connect(l||this.sfxBus),d.start(f),d.stop(f+s+.03),d.onended=()=>{try{d.disconnect(),m.disconnect(),x.disconnect()}catch{}}}noise({dur:t=.15,gain:e=.1,attack:n=.005,type:s="bandpass",freq:r=900,q:o=.9,freqEnd:a=null,pan:c=0,when:l=0,offset:u=null,rate:h=1,bus:f=null,buffer:d=null}){if(!this.started)return;const m=this.ctx,x=m.currentTime+l,g=m.createBufferSource(),p=d||this.noiseBuffer;g.buffer=p,g.playbackRate.value=h;const b=u!==null?u:Math.random()*Math.max(.01,p.duration-t*h-.05),w=m.createBiquadFilter();w.type=s,w.frequency.setValueAtTime(r,x),a!==null&&w.frequency.exponentialRampToValueAtTime(Math.max(30,a),x+t),w.Q.value=o;const v=m.createGain();v.gain.setValueAtTime(1e-4,x),v.gain.exponentialRampToValueAtTime(Math.max(3e-4,e),x+Math.max(.002,n)),v.gain.exponentialRampToValueAtTime(1e-4,x+t);const E=this.panner(c);g.connect(w),w.connect(v),v.connect(E),E.connect(f||this.sfxBus),g.start(x,b,t*h+.08),g.stop(x+t+.05),g.onended=()=>{try{g.disconnect(),w.disconnect(),v.disconnect(),E.disconnect()}catch{}}}footstep(t="grass",e=!1){if(!this.started||!this.enabled)return;const n=e?1:0,s=kt(.88,1.12)*(e?1.22:.92);this.stepSide*=-1;const r=this.stepSide*.18,o=.004,a=r,c={grass:.11,dirt:.17,soil:.16,gravel:.1,wood:.15,stone:.1,sand:.1}[t]??.12;switch(this.tone({type:"sine",f0:kt(74,92)+n*6,f1:kt(38,48),dur:.12,gain:c*s,attack:.006,pan:a*.4,when:o}),t){case"grass":{this.noise({dur:.2,gain:.1*s,attack:.012,type:"bandpass",freq:kt(950,1350),freqEnd:kt(600,850),q:.55,pan:a,when:o}),this.noise({dur:.12,gain:.038*s,attack:.008,type:"highpass",freq:kt(2800,3800),q:.4,pan:a*.8,when:o+.012}),e&&this.noise({dur:.1,gain:.05*s,attack:.01,type:"bandpass",freq:kt(1700,2300),q:.7,pan:-a*.5,when:o+.045});break}case"dirt":case"soil":{const l=t==="soil"?520:760;this.noise({dur:t==="soil"?.2:.17,gain:.135*s,attack:.006,type:"lowpass",freq:kt(l,l+230),freqEnd:l*.55,q:1.1,pan:a,when:o}),this.noise({dur:.09,gain:.062*s,attack:.004,type:"bandpass",freq:kt(1900,2600),freqEnd:kt(1100,1500),q:.9,pan:a*.7,when:o+.008});for(let u=0;u<(e?3:2);u++)this.noise({dur:kt(.022,.04),gain:kt(.028,.052)*s,attack:.002,type:"bandpass",freq:kt(2400,4600),q:1.6,pan:kt(-.35,.35),when:o+kt(.025,.085)});t==="soil"&&this.noise({dur:.16,gain:.035*s,attack:.03,type:"bandpass",freq:320,q:.8,pan:a,when:o+.03});break}case"gravel":{this.noise({dur:.09,gain:.08*s,attack:.005,type:"bandpass",freq:kt(1e3,1400),freqEnd:550,q:.7,pan:a,when:o});const l=e?4:3;for(let u=0;u<l;u++)this.noise({dur:kt(.018,.035),gain:kt(.04,.075)*s,attack:.0015,type:"bandpass",freq:kt(2200,4400),q:2.4,pan:kt(-.4,.4),when:o+kt(0,.075)});break}case"wood":{this.tone({type:"triangle",f0:kt(150,185),f1:kt(112,130),dur:.1,gain:.12*s,attack:.004,pan:a*.5,when:o}),this.tone({type:"sine",f0:kt(320,390),f1:300,dur:.07,gain:.035*s,attack:.003,pan:a*.5,when:o}),this.noise({dur:.055,gain:.085*s,attack:.002,type:"bandpass",freq:kt(620,900),q:1.4,pan:a,when:o}),this.noise({dur:.14,gain:.022*s,attack:.02,type:"bandpass",freq:kt(1300,1900),q:1.2,pan:-a*.4,when:o+.02});break}case"stone":{this.noise({dur:.045,gain:.09*s,attack:.002,type:"bandpass",freq:kt(1500,2300),q:1.8,pan:a,when:o}),this.noise({dur:.11,gain:.05*s,attack:.004,type:"lowpass",freq:700,q:.8,pan:a*.5,when:o});break}default:this.noise({dur:.16,gain:.1*s,attack:.01,type:"bandpass",freq:kt(700,1e3),q:.6,pan:a,when:o})}}hoe(){if(!(!this.started||!this.enabled)){this.tone({type:"sine",f0:96,f1:42,dur:.17,gain:.3,attack:.004}),this.noise({dur:.15,gain:.21,attack:.004,type:"lowpass",freq:1100,freqEnd:380,q:.9,when:.008}),this.noise({dur:.075,gain:.09,attack:.004,type:"bandpass",freq:2500,freqEnd:1200,q:.8,when:.02});for(let t=0;t<3;t++)this.noise({dur:kt(.025,.045),gain:kt(.035,.065),attack:.002,type:"bandpass",freq:kt(1800,3800),q:1.8,pan:kt(-.3,.3),when:kt(.07,.17)});this.tone({type:"triangle",f0:520,f1:300,dur:.06,gain:.03,when:.005,pan:-.15})}}plant(){!this.started||!this.enabled||(this.noise({dur:.12,gain:.075,attack:.01,type:"bandpass",freq:700,freqEnd:1500,q:.8}),this.tone({type:"sine",f0:330,f1:560,dur:.1,gain:.075,attack:.006,when:.045}),this.tone({type:"sine",f0:720,f1:900,dur:.07,gain:.028,attack:.005,when:.08}))}water(){if(!(!this.started||!this.enabled)){this.noise({dur:.62,gain:.145,attack:.07,type:"bandpass",freq:1450,freqEnd:900,q:.75}),this.noise({dur:.58,gain:.06,attack:.08,type:"highpass",freq:3600,q:.5,when:.02});for(let t=0;t<7;t++){const e=kt(.06,.58);this.tone({type:"sine",f0:kt(600,1e3),f1:kt(1200,1900),dur:kt(.035,.07),gain:kt(.022,.05),attack:.005,when:e,pan:kt(-.35,.35)})}}}refill(){if(!(!this.started||!this.enabled)){this.noise({dur:.55,gain:.12,attack:.08,type:"bandpass",freq:520,freqEnd:820,q:1.2});for(let t=0;t<6;t++)this.tone({type:"sine",f0:kt(280,420),f1:kt(620,900),dur:kt(.06,.12),gain:kt(.035,.065),attack:.01,when:kt(.05,.5),pan:kt(-.25,.25)})}}harvest(t="wheat"){if(!this.started||!this.enabled)return;this.noise({dur:.18,gain:.115,attack:.015,type:"bandpass",freq:1500,freqEnd:900,q:.7}),this.noise({dur:.11,gain:.05,attack:.01,type:"highpass",freq:3200,q:.5,when:.03}),(t==="pumpkin"?[67,71,74,79]:t==="carrot"?[72,76,79]:[69,72,76]).forEach((n,s)=>{const r=Yi(n),o=.08+s*.075;this.tone({type:"sine",f0:r,dur:.42,gain:.11,attack:.006,when:o,pan:(s-1)*.22}),this.tone({type:"triangle",f0:r*2,dur:.22,gain:.035,attack:.004,when:o,pan:(s-1)*.22})})}coins(t=1){if(!this.started||!this.enabled)return;const e=Math.min(8,Math.max(1,t));for(let n=0;n<e;n++){const s=n*.055+kt(0,.012),r=n%2===0?1318.5:1568;this.tone({type:"triangle",f0:r,f1:r*1.003,dur:.2,gain:.075,attack:.003,when:s,pan:kt(-.35,.35)}),this.tone({type:"sine",f0:r*1.5,dur:.12,gain:.03,attack:.002,when:s,pan:kt(-.3,.3)})}}purchase(){!this.started||!this.enabled||(this.noise({dur:.13,gain:.055,attack:.02,type:"bandpass",freq:1300,q:.8}),this.tone({type:"sine",f0:784,dur:.22,gain:.085,attack:.005,when:.02}),this.tone({type:"sine",f0:1046.5,dur:.3,gain:.075,attack:.005,when:.1}))}uiClick(){!this.started||!this.enabled||this.tone({type:"sine",f0:660,f1:780,dur:.055,gain:.055,attack:.003})}uiOpen(){!this.started||!this.enabled||(this.tone({type:"sine",f0:420,f1:640,dur:.14,gain:.055,attack:.01}),this.tone({type:"sine",f0:640,f1:840,dur:.16,gain:.04,attack:.01,when:.07}))}nope(){!this.started||!this.enabled||this.tone({type:"triangle",f0:220,f1:170,dur:.14,gain:.07,attack:.008})}step(){!this.started||!this.enabled||(this.noise({dur:.07,gain:.06,attack:.004,type:"bandpass",freq:500,freqEnd:340,q:.8}),this.tone({type:"sine",f0:120,f1:70,dur:.08,gain:.055,attack:.004}))}questDone(){!this.started||!this.enabled||[72,76,79].forEach((t,e)=>{this.tone({type:"sine",f0:Yi(t),dur:.5,gain:.09,attack:.006,when:e*.1}),this.tone({type:"triangle",f0:Yi(t+12),dur:.3,gain:.025,attack:.004,when:e*.1})})}levelUp(){!this.started||!this.enabled||[60,64,67,72,76].forEach((t,e)=>{const n=Yi(t),s=e*.11;this.tone({type:"triangle",f0:n,dur:.7,gain:.1,attack:.008,when:s,pan:(e-2)*.16}),this.tone({type:"sine",f0:n*2,dur:.5,gain:.04,attack:.006,when:s,pan:(e-2)*.16})})}buildAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.brownBuffer,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.5,this.windGain=t.createGain(),this.windGain.gain.value=.11,e.connect(n),n.connect(this.windGain),this.windGain.connect(this.ambientBus);const s=t.createOscillator();s.frequency.value=.09;const r=t.createGain();r.gain.value=.045,s.connect(r),r.connect(this.windGain.gain),s.start(),e.start();const o=t.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1600,a.Q.value=.55;const c=t.createGain();c.gain.value=.014,o.connect(a),a.connect(c),c.connect(this.ambientBus);const l=t.createOscillator();l.frequency.value=.13;const u=t.createGain();u.gain.value=.009,l.connect(u),u.connect(c.gain),l.start(),o.start();const h=t.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=620,f.Q.value=.7,this.pondGain=t.createGain(),this.pondGain.gain.value=0,h.connect(f),f.connect(this.pondGain),this.pondGain.connect(this.ambientBus);const d=t.createOscillator();d.frequency.value=.24;const m=t.createGain();m.gain.value=.03,d.connect(m),m.connect(this.pondGain.gain),d.start(),h.start()}chirpBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.05,n=2+Math.floor(Math.random()*4),s=kt(2100,3400),r=kt(-.75,.75),o=this.panner(r);o.connect(this.ambientBus);for(let a=0;a<n;a++){const c=e+a*kt(.085,.14),l=t.createOscillator();l.type="sine";const u=s*kt(.9,1.25);l.frequency.setValueAtTime(u,c),l.frequency.exponentialRampToValueAtTime(u*kt(1.18,1.55),c+.035),l.frequency.exponentialRampToValueAtTime(u*kt(.9,1.05),c+.08);const h=t.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(kt(.016,.036),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+kt(.07,.11)),l.connect(h),h.connect(o),l.start(c),l.stop(c+.14)}setTimeout(()=>{try{o.disconnect()}catch{}},1400)}cricketBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.03,n=kt(-.15,.15)+(Math.random()<.4?kt(-.5,.5):0),s=this.panner(n);s.connect(this.ambientBus);const r=kt(4050,4550),o=4+Math.floor(Math.random()*4);for(let a=0;a<o;a++){const c=e+a*.052,l=t.createOscillator();l.type="triangle",l.frequency.value=r;const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(.018,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+.036),l.connect(u),u.connect(s),l.start(c),l.stop(c+.06)}setTimeout(()=>{try{s.disconnect()}catch{}},900)}frogCall(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=kt(.15,.65),n=this.panner(e);n.connect(this.ambientBus);const s=t.currentTime+.04;for(let r=0;r<2;r++){const o=t.createOscillator();o.type="sawtooth";const a=s+r*.24;o.frequency.setValueAtTime(kt(105,130),a),o.frequency.linearRampToValueAtTime(kt(150,178),a+.1);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=3;const l=t.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.035,a+.03),l.gain.exponentialRampToValueAtTime(1e-4,a+.16),o.connect(c),c.connect(l),l.connect(n),o.start(a),o.stop(a+.2)}setTimeout(()=>{try{n.disconnect()}catch{}},1e3)}update(t,e={}){if(!this.started)return;e.hour!==void 0&&(this.ambientState.hour=e.hour),e.pondDist!==void 0&&(this.ambientState.pondDist=e.pondDist);const{hour:n,pondDist:s}=this.ambientState,r=n>=20.5||n<5.2,o=n>=18.5&&n<20.5;if(this.pondGain){const a=ac(1-(s-5)/15,0,1);this.pondGain.gain.setTargetAtTime(a*.17,this.ctx.currentTime,.4)}this.windGain&&this.windGain.gain.setTargetAtTime(r?.075:.105,this.ctx.currentTime,.8),!r&&!o?(this.birdTimer-=t,this.birdTimer<=0&&(this.birdTimer=kt(2.4,6.5),this.chirpBurst(),Math.random()<.28&&setTimeout(()=>this.chirpBurst(),kt(350,800)))):this.birdTimer=Math.max(this.birdTimer,1.5),(r||o)&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=kt(.55,1.5),this.cricketBurst(),Math.random()<.3&&setTimeout(()=>this.cricketBurst(),kt(160,380))),this.frogTimer-=t,this.frogTimer<=0&&(this.frogTimer=kt(4,10),s<19&&this.frogCall()))}makePluck(t){const e=t;if(this.pluckCache.has(e))return this.pluckCache.get(e);const n=this.ctx,s=n.sampleRate,r=Yi(t),a=Math.floor(s*2.4),c=Math.max(2,Math.round(s/r)),l=n.createBuffer(1,a,s),u=l.getChannelData(0);let h=0;for(let x=0;x<c;x++){const g=Math.random()*2-1;h=h*.55+g*.45,u[x]=h*.9}const f=.9945-ac((t-48)/48,0,1)*.003,d=Math.pow(f,1/c);for(let x=c+1;x<a;x++)u[x]=d*.5*(u[x-c]+u[x-c-1]);const m=Math.floor(s*.08);for(let x=0;x<m;x++)u[a-1-x]*=x/m;return this.pluckCache.set(e,l),l}playPluck(t,e,n=.2,s=0){const r=this.ctx,o=e,a=r.createBufferSource();a.buffer=this.makePluck(t);const c=r.createGain();c.gain.setValueAtTime(n,o);const l=this.panner(s);a.connect(c),c.connect(l),l.connect(this.musicBus),a.start(o),a.stop(o+2.45),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect()}catch{}}}playPad(t,e){const n=this.ctx,s=n.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.055,e+1.3),s.gain.linearRampToValueAtTime(.04,e+2.6),s.gain.linearRampToValueAtTime(1e-4,e+4.4);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=780,r.Q.value=.4,s.connect(r),r.connect(this.musicBus),[t[1],t[2],t[3]].forEach((a,c)=>{for(const l of[-5,6]){const u=n.createOscillator();u.type="triangle",u.frequency.value=Yi(a),u.detune.value=l+c*1.5;const h=n.createGain();h.gain.value=.28,u.connect(h),h.connect(s),u.start(e),u.stop(e+4.6)}});const o=setTimeout(()=>{try{s.disconnect(),r.disconnect()}catch{}},(e-n.currentTime+5)*1e3);o.unref&&o.unref()}goodie(t="egg"){if(!this.started||!this.enabled)return;const e=t==="wool"?60:t==="feather"?76:72;this.noise({dur:.13,gain:.06,attack:.01,type:"bandpass",freq:1250,freqEnd:760,q:.9}),[e,e+4,e+7].forEach((n,s)=>{const r=Yi(n);this.tone({type:"sine",f0:r,dur:.36,gain:.085,attack:.006,when:.03+s*.075,pan:(s-1)*.2}),this.tone({type:"triangle",f0:r*2,dur:.16,gain:.024,attack:.006,when:.04+s*.075,pan:(s-1)*.2})})}pet(t="chicken"){!this.started||!this.enabled||(t==="duck"?(this.tone({type:"triangle",f0:520,f1:370,dur:.11,gain:.075,attack:.012}),this.tone({type:"triangle",f0:480,f1:335,dur:.1,gain:.058,attack:.012,when:.13}),this.tone({type:"sine",f0:760,f1:880,dur:.16,gain:.022,attack:.02,when:.27})):t==="sheep"?(this.noise({dur:.3,gain:.045,attack:.04,type:"bandpass",freq:760,freqEnd:520,q:2.2}),this.tone({type:"triangle",f0:270,f1:235,dur:.36,gain:.068,attack:.05,pan:0}),this.tone({type:"sine",f0:540,f1:470,dur:.32,gain:.038,attack:.05,when:.01}),this.tone({type:"sine",f0:790,f1:880,dur:.18,gain:.024,attack:.02,when:.3})):(this.tone({type:"triangle",f0:690,f1:520,dur:.07,gain:.07,attack:.004}),this.tone({type:"triangle",f0:630,f1:500,dur:.08,gain:.056,attack:.004,when:.12}),this.tone({type:"sine",f0:880,f1:1040,dur:.18,gain:.024,attack:.02,when:.24})))}playBass(t,e){const n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.value=Yi(t);const r=n.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.17,e+.04),r.gain.exponentialRampToValueAtTime(1e-4,e+1.5),s.connect(r),r.connect(this.musicBus),s.start(e),s.stop(e+1.6),s.onended=()=>{try{s.disconnect(),r.disconnect()}catch{}}}scheduleMusic(){if(!this.ctx||!this.musicEnabled||!this.enabled)return;const t=this.ctx;if(t.state!=="running")return;const e=60/70/2,n=t.currentTime+.3;this.nextNoteTime<t.currentTime-.2&&(this.nextNoteTime=t.currentTime+.08);let s=0;for(;this.nextNoteTime<n&&s++<8;){const r=this.beat,o=Math.floor(r/8)%fh.length,a=r%8,c=fh[o],l=this.nextNoteTime;if(a===0&&(this.playPad(c,l),this.playBass(c[0]-12,l),o%2===0&&Math.random()<.85&&(o===0?[76,79,76,72]:o===2?[76,74,72,69]:[72,76,79,81]).forEach((h,f)=>this.playPluck(h,l+(f+1.5)*e,.075,.18+f*.04))),a===4&&this.playBass(c[0],l+.012),a!==7){const u=c[z_[a]%c.length]+12,h=(Math.random()-.5)*.014;if(this.playPluck(u,l+h,a===0||a===4?.16:.12,-.28+a%2*.56),(a===3||a===6)&&Math.random()<.35){const f=dh[Math.floor(Math.random()*dh.length)];this.playPluck(f,l+e*.5,.06,kt(-.4,.4))}}this.nextNoteTime+=e,this.beat++}}}const $t=(i,t=document)=>t.querySelector(i),Ti=(i,t=document)=>Array.from(t.querySelectorAll(i)),Dn=(i,t,e)=>Math.max(t,Math.min(e,i)),il=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),ph=i=>String(i).padStart(2,"0"),Es=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ne=(i,t="")=>`<svg${t?` class="${t}"`:""}><use href="#i-${i}"/></svg>`,$e=(i,t)=>{i&&i.textContent!==String(t)&&(i.textContent=String(t))},mh=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),En=(i,t,e=-1/0,n=1/0)=>{const s=typeof i=="number"&&Number.isFinite(i)?i:t;return Dn(s,e,n)},Rl="refarm.save.v1",B_=1/30,Ef=.46,gh=["Spring","Late Spring","Early Summer","High Summer","Late Summer","Harvest Time"],xh={hoe:"hoe",water:"water",wheat:"wheat",carrot:"carrot",pumpkin:"pumpkin"},k_={hoe:"Hoe in hand — till wild soil into soft beds",water:"Watering can — keep thirsty sprouts happy",wheat:"Wheat seeds — golden stalks in no time",carrot:"Carrot seeds — sweet, crunchy and quick to sell",pumpkin:"Pumpkin seeds — slow growers, big rewards"},Tf=[{id:"can",name:"Copper Watering Can",desc:"Holds 4 more splashes of water.",icon:"water",maxLevel:2,cost:i=>70+i*50},{id:"boots",name:"Springy Garden Boots",desc:"Walk 15% faster around the farm.",icon:"sparkle",maxLevel:1,cost:()=>55},{id:"basket",name:"Woven Harvest Basket",desc:"Every harvest gives +1 extra crop.",icon:"bag",maxLevel:1,cost:()=>95},{id:"satchel",name:"Forager Satchel",desc:"Animal goodies sell for 30% more coins.",icon:"egg",maxLevel:1,cost:()=>115}],Af=[{id:"treats",name:"Bag of Farm Treats",icon:"treat",tone:"treat",cost:16,desc:"A crunchy snack that makes every resting friend ready to share right now."},{id:"cozy",name:"Deep Straw Nest",icon:"home",tone:"compost",cost:70,maxLevel:1,upgrade:!0,desc:"Cozy naps help friends share eggs, wool & feathers 30% sooner."}],Pl={egg:24,wool:52,feather:32},G_={egg:3,wool:7,feather:2},sa=["wheat","carrot","pumpkin"],Ll=Object.keys(ki),vh=["Sprouting Farmer","Seed Keeper","Field Tender","Harvest Hand","Meadow Steward","Homestead Heart","Golden Harvester"];function H_(i){return i<=vh.length?vh[Math.max(0,i-1)]:"Country Legend"}function Dl(){const i={};return Ln.forEach((t,e)=>{i[t.id]=e<3?{ready:!0,t:0}:{ready:!1,t:10+e*4}}),i}function os(i){return N.animals||(N.animals=Dl()),N.animals[i]||(N.animals[i]={ready:!1,t:Pl[(Ln.find(t=>t.id===i)||{}).product]||24}),N.animals[i]}function V_(i){return(Pl[i]||24)*(N.upgrades.cozy?.7:1)}function Il(i){const t=ki[i]?ki[i].sell:0;return Math.round(t*(N.upgrades.satchel?1.3:1))}function Cf(){for(const i of te.animals){const t=os(i.def.id);te.setAnimalReady(i.def.id,!!t.ready)}}const _h=[{type:"till",targets:[2,3],rewards:[12,16],text:i=>`Till ${i} wild beds`},{type:"sow",targets:[3,4],rewards:[16,20],text:i=>`Sow ${i} seeds`},{type:"water",targets:[2,3],rewards:[10,14],text:i=>`Water ${i} beds`},{type:"harvest",targets:[2,3],rewards:[20,26],text:i=>`Harvest ${i} crops`}];function Ul(i=N.day){return gh[Math.floor((i-1)/4)%gh.length]}function W_(i){return i<5?"Night":i<8?"Morning":i<12?"Late morning":i<15?"Afternoon":i<18?"Golden afternoon":i<20?"Dusk":"Night"}function ra(i){if(i<=1)return[{id:"d1-till",type:"till",target:2,reward:12,label:"Till 2 wild beds",claimed:!1},{id:"d1-sow",type:"sow",target:3,reward:16,label:"Sow 3 seeds",claimed:!1},{id:"d1-harvest",type:"harvest",target:1,reward:20,label:"Harvest your first crop",claimed:!1}];let t=i*2654435761>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=_h.slice(),s=[];for(;s.length<3&&n.length;)s.push(n.splice(Math.floor(e()*n.length),1)[0]);s.some(o=>o.type==="harvest")||(s[2]=_h.find(o=>o.type==="harvest"));const r=i>3?Math.min(8,Math.floor(i/2)):0;return s.map((o,a)=>{const c=Math.floor(e()*o.targets.length),l=o.targets[c];return{id:`d${i}-${o.type}-${a}`,type:o.type,target:l,reward:o.rewards[c]+r,label:o.text(l),claimed:!1}})}function oa(i){return 36+(i-1)*28}function ns(){return 8+4*(N.upgrades.can||0)}function X_(){return 1+(N.upgrades.boots?.15:0)}function Nl(){let i=sa.reduce((t,e)=>t+(N.inventory[e]||0)*Pn[e].sell,0);for(const t of Ll)i+=(N.inventory[t]||0)*Il(t);return i}function Fl(){const i={day:1,time:8.25,coins:60,xp:0,level:1,seeds:{wheat:6,carrot:4,pumpkin:2},inventory:{wheat:0,carrot:0,pumpkin:0,egg:0,wool:0,feather:0},water:8,upgrades:{can:0,boots:0,basket:0,satchel:0,cozy:0},tool:"hoe",animals:Dl(),daily:{till:0,sow:0,water:0,harvest:0},quests:ra(1),stats:{harvested:0,sold:0,earned:0,tilled:0,planted:0,watered:0,goodies:0},settings:{sound:!0,music:!0,quality:"auto"},player:{x:ve.START.x,z:ve.START.z}};return i.water=sl(i),i}function sl(i){return 8+4*(i.upgrades&&i.upgrades.can||0)}function q_(){try{const i=localStorage.getItem(Rl);if(!i)return null;const t=JSON.parse(i);return!t||typeof t!="object"||!t.state?null:t}catch{return null}}function $_(){try{const i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"",s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}const yh=$_();function Rf(i){const t=window.devicePixelRatio||1,e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),n=navigator.hardwareConcurrency||4,s=navigator.deviceMemory||4,r=e||n<=4||s<=4||yh;return i==="high"?{shadows:!0,shadowSize:2048,tufts:960,flowers:76,pixelRatio:Math.min(t,2),antialias:!0,label:"High"}:i==="low"||yh&&i!=="high"?{shadows:!1,shadowSize:512,tufts:330,flowers:28,pixelRatio:Math.min(t,1),antialias:!1,label:"Lite"}:r?{shadows:!1,shadowSize:1024,tufts:460,flowers:38,pixelRatio:Math.min(t,1.45),antialias:!0,label:"Auto · Lite"}:{shadows:!0,shadowSize:2048,tufts:820,flowers:64,pixelRatio:Math.min(t,1.75),antialias:!0,label:"Auto · Balanced"}}const ir=$t("#loader"),zl=$t("#title-screen"),Pf=$t("#hud"),qn=$t("#game-canvas"),Y_=$t("#start-sub"),Z_=$t("#day-label"),K_=$t("#time-label"),J_=$t("#day-progress-fill"),Mh=$t("#weather-icon"),Sh=$t("#coins-label"),Lf=$t("#shop-coins"),j_=$t("#level-badge"),wh=$t("#xp-fill"),rl=$t("#btn-sound"),Q_=$t("#sound-icon"),t1=$t("#btn-menu"),Df=$t("#quest-card"),ol=$t("#quest-toggle"),e1=$t("#quest-list"),n1=$t("#hint-text"),Bo=$t("#toast-stack"),bs=$t("#world-label"),i1=$t("#wl-name"),s1=$t("#wl-status"),r1=$t("#wl-action");$t("#hotbar");const o1=$t("#hotbar-caption"),a1=$t("#water-count"),bh=$t("#water-fill"),aa=$t("#joystick"),Ts=$t(".joystick-ring",aa),al=$t("#joystick-knob"),Yo=$t("#action-btn"),c1=$t("#action-icon"),l1=$t("#action-name"),nn=$t("#modal-shop"),un=$t("#modal-menu"),u1=$t("#crate-list"),h1=$t("#crate-total"),If=$t("#btn-sell"),f1=$t("#seed-list"),d1=$t("#upgrade-list"),Uf=$t("#toggle-sound"),Nf=$t("#toggle-music"),Ff=$t("#quality-seg"),p1=$t("#menu-stats"),Eh=$t("#menu-chips"),m1=$t("#menu-level-badge"),g1=$t("#menu-level-title"),x1=$t("#menu-level-sub"),Th=$t("#menu-xp-fill"),Ah=$t("#menu-friends"),v1=$t("#menu-friends-note"),Ch=$t("#care-list"),_1=$t("#btn-to-title"),vi=$t("#btn-reset"),y1=$t("#btn-resume"),pi=$t("#sleep-overlay"),M1=$t("#sleep-text"),Wr=q_(),ca=Wr&&Wr.state&&Wr.state.settings||{};let N=Fl();ca.sound===!1&&(N.settings.sound=!1);ca.music===!1&&(N.settings.music=!1);["auto","high","low"].includes(ca.quality)&&(N.settings.quality=ca.quality);let jn=Rf(N.settings.quality),ln;try{ln=new Xv({canvas:qn,antialias:jn.antialias,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(i){const t=$t("#loader p");throw t&&(t.textContent="ReFarm needs WebGL to run — please enable hardware acceleration or try another browser."),i}ln.setPixelRatio(Math.min(window.devicePixelRatio||1,jn.pixelRatio));ln.setSize(window.innerWidth,window.innerHeight,!1);ln.outputColorSpace=mn;ln.toneMapping=Fh;ln.toneMappingExposure=1;ln.shadowMap.enabled=!0;ln.shadowMap.type=Nh;const Qr=new m0,Qn=new Vn(50,window.innerWidth/window.innerHeight,.12,260);Qn.position.set(14.5,7.2,13.5);Qn.lookAt(-1.8,1.6,-2.6);const te=F_(Qr,ln,jn),oe=new O_;function S1(){const i=new Fe,t=new Fe;i.add(t);const e=(_,G={})=>new Ji({color:_,roughness:.88,metalness:0,flatShading:!0,...G}),n=e(15777170),s=e(16181970),r=e(4419710),o=e(3364448),a=e(7030320),c=e(15254396),l=e(12950098),u=e(11095859),h=e(5913126),f=e(2892059),d=e(15246732),m=e(11451329,{metalness:.35,roughness:.55}),x=e(11566925),g=e(7316389,{metalness:.25,roughness:.5}),p=e(5078915,{metalness:.25,roughness:.55}),b=e(14203012),w=e(15316308),v=e(7181906),E=_=>(_.traverse(G=>{G.isMesh&&(G.castShadow=!0,G.receiveShadow=!1)}),_),C=[];for(const _ of[-1,1]){const G=new Fe;G.position.set(_*.15,.72,0);const Z=new Tt(new kr(.105,.32,3,8),r);Z.position.y=-.3;const rt=new Tt(new ke(.115,.112,.08,8),o);rt.position.y=-.55;const et=new Tt(new gn(.2,.19,.31),a);et.position.set(0,-.625,.045);const Ht=new Tt(new jt(.1,8,6),a);Ht.scale.set(1,.72,1.15),Ht.position.set(0,-.67,.2),G.add(Z,rt,et,Ht),E(G),t.add(G),C.push(G)}const A=new Fe;A.position.y=1.02,t.add(A);const R=new Tt(new kr(.26,.24,4,10),r);R.position.y=.05;const S=new Tt(new jt(.25,10,8),s);S.scale.set(1.06,.82,.86),S.position.y=.32;const M=new Tt(new gn(.3,.3,.08),r);M.position.set(0,.2,.225);const I=new Tt(new gn(.16,.1,.03),o);I.position.set(0,.1,.27),A.add(R,S,M,I);for(const _ of[-1,1]){const G=new Tt(new gn(.065,.3,.05),o);G.position.set(_*.12,.4,.205),G.rotation.x=-.15;const Z=new Tt(new jt(.032,6,5),c);Z.position.set(_*.11,.31,.27),A.add(G,Z)}E(A);const H=new Tt(new ke(.09,.1,.14,8),n);H.position.y=1.41;const Y=new Tt(new li(.14,.055,6,12),e(13597253));Y.rotation.x=Math.PI/2,Y.position.set(0,1.42,.01),t.add(H,Y),E(H),E(Y);const K=new Fe;K.position.set(0,1.62,0),t.add(K);const j=new Tt(new jt(.23,14,11),n);j.scale.set(1,1.03,.98);const nt=new Tt(new jt(.236,12,9,0,Math.PI*2,0,Math.PI*.58),h);nt.position.set(0,.035,-.018),nt.rotation.x=-.22;const it=new Tt(new jt(.09,8,6),h);it.scale.set(1.6,.6,.7),it.position.set(0,.15,.145),K.add(j,nt,it);for(const _ of[-1,1]){const G=new Tt(new jt(.027,7,6),f);G.position.set(_*.085,.02,.205);const Z=new Tt(new jt(.009,5,4),e(16777215));Z.position.set(_*.085+.012,.033,.228);const rt=new Tt(new jt(.042,7,5),d);rt.scale.set(1,.62,.32),rt.position.set(_*.135,-.05,.17),K.add(G,Z,rt)}const J=new Tt(new jt(.03,6,5),e(15115900));J.position.set(0,-.015,.235);const yt=new Tt(new jt(.028,7,5),e(11101005));yt.scale.set(1.5,.48,.4),yt.position.set(0,-.095,.205),K.add(J,yt);const At=new Fe;At.position.set(0,.21,0),At.rotation.z=-.05;const Ot=new Tt(new ke(.42,.45,.05,16),c),ee=new Tt(new ke(.2,.27,.2,12),c);ee.position.y=.11;const pe=new Tt(new ke(.235,.275,.065,12),u);pe.position.y=.045;const _e=new Tt(new ke(.21,.2,.03,12),l);_e.position.y=.22,At.add(Ot,ee,pe,_e),K.add(At),E(K);const me=_=>{const G=new Fe;G.position.set(_*.34,1.36,0);const Z=new Tt(new jt(.125,8,7),s);Z.scale.set(1,.9,1);const rt=new Tt(new kr(.085,.28,3,8),s);rt.position.y=-.21;const et=new Tt(new jt(.085,8,7),n);return et.position.y=-.46,G.add(Z,rt,et),E(G),t.add(G),G},at=me(1),ht=me(-1),Bt=new Fe;Bt.position.set(0,-.48,.07),ht.add(Bt);const Xt=new Fe,Gt=new Tt(new ke(.024,.028,1.25,7),x);Gt.position.set(0,.26,.3),Gt.rotation.x=.7;const le=new Tt(new gn(.07,.16,.07),m);le.position.set(0,.79,.76),le.rotation.x=.7;const Se=new Tt(new gn(.32,.05,.26),m);Se.position.set(0,.66,.86),Se.rotation.x=.22,Xt.add(Gt,le,Se),E(Xt),Bt.add(Xt);const P=new Fe;P.position.set(0,-.26,.18);const pt=new Tt(new ke(.14,.165,.28,10),g),ct=new Tt(new ke(.152,.152,.035,10),p);ct.position.y=.14;const ot=new Tt(new ke(.028,.055,.36,7),g);ot.position.set(0,.06,.22),ot.rotation.x=1.05;const st=new Tt(new ke(.075,.035,.06,8),p);st.position.set(0,.17,.36),st.rotation.x=1.05;const bt=new Tt(new li(.12,.026,6,12,Math.PI),p);bt.position.set(0,.14,-.06),P.add(pt,ct,ot,st,bt),E(P),Bt.add(P);const gt=new Fe;gt.position.set(0,-.28,.18);const Et=new Tt(new jt(.17,9,7),b);Et.scale.set(.95,1.05,.78);const se=new Tt(new ke(.07,.1,.09,8),p);se.position.y=.17;const ne=new Tt(new ke(.172,.168,.1,10),w);ne.position.y=0,ne.scale.set(.95,1,.78);const T=new Tt(new xi(.06,.14,5),v);return T.position.set(.04,.26,0),T.rotation.z=-.35,gt.add(Et,se,ne,T),E(gt),Bt.add(gt),i.scale.setScalar(.9),i.traverse(_=>{_.isMesh&&(_.frustumCulled=!0)}),{root:i,visual:t,torso:A,legs:C,armL:at,armR:ht,head:K,tools:{hoe:Xt,can:P,pouch:gt},seedBandMat:w}}const an=S1();Qr.add(an.root);an.root.visible=!1;const ut={x:ve.START.x,z:ve.START.z,y:0,heading:Math.PI,speed:0,vx:0,vz:0,faceYaw:0,faceTimer:0};let ys=0,si=0,wi=0,Qi=0;function Ol(){const i=N.tool;an.tools.hoe.visible=i==="hoe",an.tools.can.visible=i==="water";const t=i==="wheat"||i==="carrot"||i==="pumpkin";an.tools.pouch.visible=t,t&&an.seedBandMat.color.set(Pn[i].color)}let As=!1;function zf(){for(const i of te.plots)i.state="wild",i.crop=null,i.progress=0,i.moisture=0,i.popT=0,i.visibleStage=-1,i.visibleCrop=null,te.refreshPlot(i,!1)}function w1(i){for(let t=0;t<te.plots.length;t++){const e=te.plots[t],n=Array.isArray(i)?i[t]:null;n&&n.state==="tilled"?(e.state="tilled",e.crop=Pn[n.crop]?n.crop:null,e.progress=e.crop?En(n.progress,0,0,1):0,e.moisture=e.crop?En(n.moisture,0,0,1):0):(e.state="wild",e.crop=null,e.progress=0,e.moisture=0),e.popT=0,e.visibleStage=-1,e.visibleCrop=null,te.refreshPlot(e,!1)}}function b1(i){const t=Fl();if(!i||typeof i!="object"){N=t,As=!1;return}const e=t.seeds,n=t.inventory,s=t.upgrades,r=t.stats,o=t.daily;t.day=Math.floor(En(i.day,1,1,9999)),t.time=En(i.time,8.25,5.5,23.99),t.coins=Math.floor(En(i.coins,60,0,9999999)),t.level=Math.floor(En(i.level,1,1,999)),t.xp=Math.max(0,Math.floor(En(i.xp,0,0,999999)));for(const c of Object.keys(e))t.seeds[c]=Math.floor(En(i.seeds&&i.seeds[c],e[c],0,9999));for(const c of Object.keys(n))t.inventory[c]=Math.floor(En(i.inventory&&i.inventory[c],n[c],0,99999));for(const c of Object.keys(s))t.upgrades[c]=Math.floor(En(i.upgrades&&i.upgrades[c],s[c],0,2));t.upgrades.can=Math.min(2,t.upgrades.can),t.upgrades.boots=Math.min(1,t.upgrades.boots),t.upgrades.basket=Math.min(1,t.upgrades.basket),t.upgrades.satchel=Math.min(1,t.upgrades.satchel),t.upgrades.cozy=Math.min(1,t.upgrades.cozy);for(const c of Object.keys(r))t.stats[c]=Math.floor(En(i.stats&&i.stats[c],r[c],0,99999999));for(const c of Object.keys(o))t.daily[c]=Math.floor(En(i.daily&&i.daily[c],0,0,99999));t.animals=Dl();const a=i.animalCare&&typeof i.animalCare=="object"?i.animalCare:i.animals&&typeof i.animals=="object"?i.animals:null;if(a&&Ln.forEach((c,l)=>{const u=a[c.id];if(u&&typeof u=="object"){const h=u.ready!==!1,f=h?0:Math.max(0,En(u.t,Pl[c.product]||24,0,9999));t.animals[c.id]=h||f<=0?{ready:!0,t:0}:{ready:!1,t:f}}else t.animals[c.id]=l<3?{ready:!0,t:0}:{ready:!1,t:10+l*4}}),t.tool=ws.includes(i.tool)?i.tool:"hoe",t.settings={sound:i.settings?i.settings.sound!==!1:!0,music:i.settings?i.settings.music!==!1:!0,quality:i.settings&&["auto","high","low"].includes(i.settings.quality)?i.settings.quality:"auto"},t.water=Math.floor(En(i.water,sl(t),0,sl(t))),Array.isArray(i.quests)&&i.quests.length){const c=i.quests.filter(l=>l&&typeof l=="object"&&typeof l.type=="string"&&typeof l.label=="string"&&typeof l.target=="number").slice(0,4).map((l,u)=>({id:String(l.id||`q${u}`),type:l.type,target:Math.max(1,Math.floor(l.target)),reward:Math.max(0,Math.floor(En(l.reward,10,0))),label:l.label,claimed:!!l.claimed}));t.quests=c.length?c:ra(t.day)}else t.quests=ra(t.day);i.player&&Number.isFinite(i.player.x)&&Number.isFinite(i.player.z)&&(t.player.x=Dn(i.player.x,-31,31),t.player.z=Dn(i.player.z,-31,31)),N=t,i.plots?(w1(i.plots),As=!0):(zf(),As=!1)}let Ae="loading",cn=!1,Bl=!1,Zo=0,cc=0,ur=0,mi={key:"",pct:-1,weather:""},la="",ua="",ar="",yr="",Rh="",ti="",Ph="",Of="seeds";function Bf(i){const t=["seeds","care","upgrades"].includes(i)?i:"seeds";Of=t,Ti(".shop-tab",nn).forEach(e=>{const n=e.dataset.shopTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Ti(".shop-panel",nn).forEach(e=>e.classList.toggle("hidden",e.dataset.shopPanel!==t))}function kf(i){const t=["settings","journal","guide"].includes(i)?i:"settings";Ti(".menu-tab",un).forEach(e=>{const n=e.dataset.menuTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Ti(".menu-panel",un).forEach(e=>e.classList.toggle("hidden",e.dataset.menuPanel!==t))}function Us(){return Ae!=="playing"||cn||!nn.classList.contains("hidden")||!un.classList.contains("hidden")}function be(i,{sub:t="",icon:e="leaf",tone:n=""}={}){if(!Bo)return;const s=document.createElement("div");for(s.className="toast"+(n?" "+n:""),s.innerHTML=`<span class="toast-icon">${Ne(e)}</span><div class="toast-copy"><span>${Es(i)}</span>${t?`<small>${Es(t)}</small>`:""}</div>`,Bo.appendChild(s);Bo.children.length>3;)Bo.firstElementChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),360)},2900)}function eo(){const i=N.settings;Uf.setAttribute("aria-checked",String(!!i.sound)),Nf.setAttribute("aria-checked",String(!!i.music)),Ti("button",Ff).forEach(e=>e.classList.toggle("active",e.dataset.quality===i.quality)),rl.classList.toggle("muted",!i.sound),rl.setAttribute("aria-label",i.sound?"Mute sound":"Unmute sound"),Q_.innerHTML=`<use href="#i-${i.sound?"sound":"mute"}"/>`;const t=$t("#quality-note");t&&$e(t,jn.label.startsWith("Auto")?`${jn.label} · chosen for this device`:`${jn.label} quality`),oe.setEnabled(!!i.sound),oe.setMusicEnabled(!!i.music)}function xa(){const i=As?`Continue your farm · Day ${N.day}`:"Begin a fresh farm";Ph!==i&&(Ph=i,$e(Y_,i))}function Ls(i=!1){if($e(Sh,N.coins),$e(Lf,N.coins),i){const t=Sh.closest(".coin-pill");t&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"),setTimeout(()=>t.classList.remove("pop"),450))}}function ha(){const i=ns();N.water=Dn(N.water,0,i),$e(a1,`${N.water}/${i}`),bh&&(bh.style.width=`${N.water/i*100}%`)}function kl(){for(const i of["wheat","carrot","pumpkin"]){const t=$t("#count-"+i);t&&($e(t,N.seeds[i]||0),t.classList.toggle("empty",(N.seeds[i]||0)<=0))}}function Gf(){Ti("#hotbar .slot").forEach(i=>{const t=i.dataset.slot===N.tool;i.classList.toggle("selected",t),i.setAttribute("aria-pressed",String(t))}),$e(o1,k_[N.tool]||""),Ol(),yr=""}function Hf(){$e(j_,N.level);const i=oa(N.level);wh&&(wh.style.width=`${Dn(N.xp/i,0,1)*100}%`)}function cl(i=!1){const t=(N.time%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60),s=`Day ${N.day} · ${Ul()}`,r=`${ph(e)}:${ph(n)} · ${W_(t)}`,o=s+"|"+r;(i||o!==mi.key)&&(mi.key=o,$e(Z_,s),$e(K_,r));const a=Math.round(Dn((t-6)/18,0,1)*1e3)/10;(i||a!==mi.pct)&&(mi.pct=a,J_.style.width=`${a}%`);let c="sun",l="";t>=20||t<5.2?(c="moon",l=" night"):t>=18&&(c="moon",l=" dusk");const u=c+l;(i||u!==mi.weather)&&(mi.weather=u,Mh.className="weather-icon"+l,Mh.innerHTML=Ne(c))}function Vf(){let i="";for(const t of N.quests){const e=Math.min(t.target,N.daily[t.type]||0),n=e>=t.target,s=Math.round(e/t.target*100);i+=`<div class="quest-item${n?" done":""}"><span class="quest-check">${Ne("check")}</span><div class="quest-info"><span class="quest-name">${Es(t.label)}</span><div class="quest-meta">${n?"Complete!":`${e} / ${t.target}`}</div><div class="quest-bar"><i style="width:${s}%"></i></div></div><span class="quest-reward">${Ne("coin")}${t.reward}</span></div>`}la!==i&&(la=i,e1.innerHTML=i)}function E1(){return document.body.classList.contains("touch-ui")}function Cn(i,t){return E1()?t:i}function xn(){const i=te.plots;let t=0,e=0,n=0,s=0,r=0;for(const a of i)a.state==="wild"?t++:a.crop?(n++,a.progress>=1?s++:a.moisture<.08&&r++):e++;let o;t>0&&N.stats.tilled===0?o=Cn("Press 1 for the hoe, walk up to a wild bed and press E to till it.","Tap the hoe in the hotbar, walk up to a wild bed and tap the action button to till it."):e>0&&n===0&&N.stats.planted===0?o=Cn("Lovely soil! Pick a seed (3–5) and press E on your tilled bed to sow it.","Lovely soil! Pick a seed in the hotbar and tap the action button on your tilled bed to sow it."):s>0?o=Cn("Something is ripe! Stand beside it and press E to harvest.","Something is ripe! Stand beside it and tap the action button to harvest."):n>0&&r>0&&N.water>0?o=Cn("Select the watering can (2) and press E on your thirsty sprouts.","Pick the watering can in the hotbar and tap the action button on your thirsty sprouts."):n>0&&r>0&&N.water<=0?o="Your watering can is empty — refill it at the old well or the pond.":e>0&&n===0?o=(N.seeds.wheat||0)+(N.seeds.carrot||0)+(N.seeds.pumpkin||0)>0?Cn("Choose a seed (3–5) and press E on the soft tilled soil to sow it.","Choose a seed in the hotbar and tap the action button on the soft tilled soil to sow it."):"Out of seeds! Visit the farm stand to buy a few seed packs.":Nl()>0&&t===0&&n===0?o="Your crate is full of produce — sell it at the farm stand for coins and upgrades.":n>0?o="Crops grow while their soil is damp. Come back when the sparkle appears.":t>0?o=Cn("There are still wild beds to till — grab the hoe (1) and get your hands in the soil.","There are still wild beds to till — grab the hoe and get your hands in the soil."):Ln.some(a=>N.animals[a.id]&&N.animals[a.id].ready)?o=Cn("A farm friend has a fresh goodie to share — walk over and press E to collect it.","A farm friend has a fresh goodie to share — walk over and tap the action button to collect it."):o="Take a slow stroll, say hello to the porch cat, and enjoy the morning.",ua!==o&&(ua=o,$e(n1,o))}function ss(){const i=N.inventory;let t="",e=0;for(const a of sa){const c=i[a]||0;if(!c)continue;const l=Pn[a].sell,u=c*l;e+=u,t+=`<div class="crate-row"><span class="crate-icon ${a}">${Ne(a)}</span><div class="crate-info"><strong>${Pn[a].name} × ${c}</strong><small>${l} coins each</small></div><span class="crate-value">${Ne("coin","coin-icon")}${u}</span></div>`}for(const a of Ll){const c=i[a]||0;if(!c)continue;const l=ki[a],u=Il(a),h=c*u;e+=h,t+=`<div class="crate-row"><span class="crate-icon ${l.tone}">${Ne(l.icon)}</span><div class="crate-info"><strong>${l.name} × ${c}</strong><small>${u} coins each${N.upgrades.satchel?" · satchel bonus":""}</small></div><span class="crate-value">${Ne("coin","coin-icon")}${h}</span></div>`}t||(t=`<div class="crate-empty">${Ne("seed")}<strong>Your crate is empty</strong><span>Harvest ripe crops or collect goodies from farm friends and they'll appear here, ready for market.</span></div>`);let n="";for(const a of sa){const c=Pn[a],l=N.coins<c.seedCost;n+=`<div class="seed-row"><span class="seed-icon ${a}">${Ne(a)}</span><div class="seed-info"><strong>${c.name} <span class="seed-tag">pack of ${c.seedPack}</span></strong><small>Sells for ${c.sell}c · ripens in ${c.growTime}s · you have ${N.seeds[a]||0}</small></div><button class="buy-btn${l?" cant":""}" data-buy-seed="${a}" type="button" aria-label="Buy ${c.name} seeds for ${c.seedCost} coins">${Ne("coin","coin-icon")}${c.seedCost}</button></div>`}let s="";for(const a of Af)if(a.upgrade){const l=(N.upgrades[a.id]||0)>=a.maxLevel,u=N.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ne(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${l?"All tucked in — friends share goodies sooner every day.":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${u?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Ne("coin","coin-icon")}${a.cost}</button>`}</div>`}else{const c=Ln.filter(l=>!(N.animals[l.id]&&N.animals[l.id].ready)).length;if(c===0)s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ne(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${a.desc}</small></div><button class="buy-btn owned" type="button" disabled>All ready</button></div>`;else{const l=N.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ne(a.icon)}</span><div class="crate-info"><strong>${a.name} <span class="seed-tag">wakes ${c}</span></strong><small>${a.desc}</small></div><button class="buy-btn${l?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Ne("coin","coin-icon")}${a.cost}</button></div>`}}let r="";for(const a of Tf){const c=N.upgrades[a.id]||0,l=c>=a.maxLevel,u=a.cost(c),h=N.coins<u,f=a.maxLevel>1?` · Lv ${c}/${a.maxLevel}`:"";r+=`<div class="upgrade-row"><span class="upgrade-icon">${Ne(a.icon)}</span><div class="crate-info"><strong>${a.name}${f}</strong><small>${l?"All upgraded — enjoy!":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${h?" cant":""}" data-buy-upgrade="${a.id}" type="button" aria-label="Buy ${a.name} for ${u} coins">${Ne("coin","coin-icon")}${u}</button>`}</div>`}const o=t+"||"+e+"||"+n+"||"+s+"||"+r+"||"+N.coins;ti!==o&&(ti=o,u1.innerHTML=t,$e(h1,e),If.disabled=e<=0,f1.innerHTML=n,Ch&&(Ch.innerHTML=s),d1.innerHTML=r,$e(Lf,N.coins))}function Wf(){eo(),Eh&&(Eh.innerHTML=`<span class="menu-chip">${Ne("sun")} Day ${N.day} · ${Ul()}</span><span class="menu-chip">${Ne("coin")} ${N.coins}</span><span class="menu-chip">${Ne("star")} Level ${N.level}</span>`);const i=oa(N.level);$e(m1,N.level),$e(g1,H_(N.level)),$e(x1,`${N.xp} / ${i} XP to next level`),Th&&(Th.style.width=`${Dn(N.xp/i,0,1)*100}%`);const t=[["Harvested",N.stats.harvested],["Goodies gathered",N.stats.goodies||0],["Coins earned",N.stats.earned],["Plots tilled",N.stats.tilled],["Seeds sown",N.stats.planted],["Crops watered",N.stats.watered]];p1.innerHTML=t.map(([s,r])=>`<div class="menu-stat"><span>${s}</span><strong>${r}</strong></div>`).join("");let e="",n=0;for(const s of Ln){const r=ki[s.product],o=os(s.id);o.ready&&n++;const a=o.ready?"Goodie ready":`${Math.max(1,Math.ceil(o.t))}s`;e+=`<div class="friend-row"><span class="friend-avatar ${r.tone}">${Ne(r.icon)}</span><div class="friend-info"><strong>${Es(s.name)} <span class="friend-kind">the ${Es(s.kind)}</span></strong><small>${Es(r.name)} · ${Il(s.product)} coins${N.upgrades.satchel?" · satchel":""}</small></div><span class="friend-status${o.ready?" ready":""}">${a}</span></div>`}Ah&&(Ah.innerHTML=e),$e(v1,`${Ln.length} companions · ${n} ready`),clearTimeout(ur),vi.classList.remove("armed"),vi.innerHTML=`${Ne("reset")} Reset farm`}function va(i=!1){Ls(i),ha(),kl(),Gf(),Hf(),cl(!0),Vf(),xn(),eo(),xa()}function T1(i){let t,e,n=!1;i?(t=i.icon||xh[N.tool],i.action?(e=i.action,n=!0):e=i.status):(t=xh[N.tool],e="Nothing nearby");const s=`${t}|${e}|${n}|${N.tool}`;s!==yr&&(yr=s,Rh!==t&&(Rh=t,c1.innerHTML=Ne(t)),$e(l1,e),Yo.classList.toggle("inactive",!n),Yo.classList.toggle("pulse",n),Yo.setAttribute("aria-label",n?e:"Interact"))}function Ns(i){if(!i){ar!==""&&(ar="",bs.classList.remove("visible"));return}const t=i.action?`<kbd>E</kbd> ${Es(i.action)}`:"",e=`${i.name}|${i.status}|${t}`;e!==ar&&(ar=e,$e(i1,i.name),$e(s1,i.status),r1.innerHTML=t,bs.classList.toggle("no-action",!i.action)),bs.classList.add("visible")}const ms=new D;function A1(i){if(!i||!i.pos)return;if(ms.set(i.pos[0],i.pos[1],i.pos[2]).project(Qn),ms.z>1||ms.z<-1||Math.abs(ms.x)>1.08||Math.abs(ms.y)>1.12){bs.classList.remove("visible");return}bs.classList.add("visible");const t=window.innerWidth,e=window.innerHeight,n=t<=760,s=(ms.x*.5+.5)*t,r=(-ms.y*.5+.5)*e,o=n?Dn(s,t*.48,t*.52):Dn(s,118,t-118),a=n&&e>t,c=a?110:150,l=a?252:150,u=Dn(r,Math.min(c,e*.3),Math.max(c,e-l));bs.style.left=`${Math.round(o)}px`,bs.style.top=`${Math.round(u)}px`}function no(){const i=te.findFocus(ut);te.setHoveredPlot(i&&i.type==="plot"?i.plot.id:-1);const t=Xf(i);Ns(t),A1(t),T1(t)}function io(){te.setHoveredPlot(-1),Ns(null)}function C1(){return{v:1,state:{day:N.day,time:N.time,coins:N.coins,xp:N.xp,level:N.level,seeds:{...N.seeds},inventory:{...N.inventory},water:N.water,upgrades:{...N.upgrades},animalCare:Object.fromEntries(Ln.map(i=>{const t=os(i.id);return[i.id,{ready:!!t.ready,t:Math.round((t.t||0)*10)/10}]})),tool:N.tool,daily:{...N.daily},quests:N.quests.map(i=>({...i})),stats:{...N.stats},settings:{...N.settings},player:{x:ut.x,z:ut.z},plots:te.plots.map(i=>({state:i.state,crop:i.crop,progress:i.progress,moisture:i.moisture}))}}}function Fs(){try{localStorage.setItem(Rl,JSON.stringify(C1())),As=!0,Bl=!1,Zo=0}catch{}}function Je(){Bl=!0}const Fi={x:0,y:0,run:!1};let Ms=0;function Xf(i){if(!i)return null;const t=N.tool;if(i.type==="animal"){const n=i.animal,s=n.def,r=ki[s.product],o=os(s.id),a=s.type==="sheep"?1.52:s.type==="duck"?1.02:1.24,c=[n.x,n.y+a,n.z],l=`${s.name} the ${s.kind}`;return o.ready?{name:l,status:`Ready to share ${r.name.toLowerCase()}`,action:`Collect ${r.name.toLowerCase()}`,icon:r.icon,pos:c,usable:!0}:{name:l,status:`Resting · ${Math.max(1,Math.ceil(o.t))}s until ${r.name.toLowerCase()}`,action:"Give a cuddle",icon:"paw",pos:c,usable:!0}}if(i.type==="plot"){const n=i.plot,s=[n.x,1.15,n.z];if(n.state==="wild")return t==="hoe"?{name:"Wild meadow bed",status:"Overgrown",action:"Till soil",icon:"hoe",pos:s,usable:!0}:{name:"Wild meadow bed",status:"Needs tilling",action:"",icon:"hoe",pos:s,blocked:"needHoe"};if(!n.crop){if(t==="hoe")return{name:"Soft tilled soil",status:"Ready to sow",action:"",icon:"hoe",pos:s,blocked:"readyToSow"};if(t==="water")return{name:"Soft tilled soil",status:"Nothing planted yet",action:"",icon:"water",pos:s,blocked:"nothingPlanted"};const l=Pn[t],u=N.seeds[t]||0;return u>0?{name:"Soft tilled soil",status:`${l.name} · ${u} seeds left`,action:`Sow ${l.name}`,icon:t,pos:s,usable:!0}:{name:"Soft tilled soil",status:`Out of ${l.name} seeds`,action:"",icon:t,pos:s,blocked:"noSeeds",seed:t}}const r=Pn[n.crop];if(n.progress>=1)return{name:`${r.name} · ripe`,status:"Ready to harvest",action:"Harvest",icon:n.crop,pos:[n.x,1.5,n.z],usable:!0};const o=Math.floor(n.progress*100),a=n.moisture>.45?"Watered":n.moisture>.08?"Damp":"Thirsty",c=[n.x,1.25,n.z];return t==="water"?N.water<=0?{name:r.name,status:`${a} · can empty`,action:"",icon:"water",pos:c,blocked:"canEmpty"}:n.moisture>.82?{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:"water",pos:c,blocked:"alreadyWet"}:{name:r.name,status:`${a} · ${o}% grown`,action:"Water",icon:"water",pos:c,usable:!0}:{name:r.name,status:`${a} · ${o}% grown`,action:"",icon:n.crop,pos:c,blocked:a==="Thirsty"?"thirsty":"growing",pct:o}}const e=i.station;if(e.id==="home")return{name:e.name,status:N.time>=18.5||N.time<5?"Lights are on":"Warm & cozy",action:"Rest until morning",icon:"home",pos:[e.x,1.9,e.z],usable:!0};if(e.id==="stand"){const n=Nl(),s=n>0?`Your crate: ${n} coins`:"Open for trade";return{name:e.name,status:s,action:"Browse the farm stand",icon:"bag",pos:[e.x,2.1,e.z],usable:!0}}if(e.id==="well"||e.id==="pond"){const n=N.water>=ns(),s=e.id==="well"?"Old Stone Well":"Willow Pond",r=[e.x,e.id==="well"?1.95:1.1,e.z];return n?{name:s,status:`Can is full · ${N.water}/${ns()}`,action:"",icon:"water",pos:r,blocked:"canFull"}:{name:s,status:`Refill can · ${N.water}/${ns()}`,action:e.id==="well"?"Refill watering can":"Fill at the pond",icon:"water",pos:r,usable:!0}}return null}function R1(i){if(i)switch(oe.nope(),i.blocked){case"needHoe":be("Use the hoe to till",{sub:Cn("Press 1 to hold the hoe, then press E on a wild bed.","Tap the hoe in the hotbar, then tap the action button on a wild bed."),icon:"hoe"});break;case"readyToSow":be("Pick a seed first",{sub:Cn("Press 3, 4 or 5 to hold seeds, then press E on this bed.","Pick a seed in the hotbar, then tap the action button on this bed."),icon:"seed"});break;case"nothingPlanted":be("Nothing planted yet",{sub:Cn("Pick a seed (3–5) and press E on this soft soil.","Pick a seed in the hotbar and tap the action button on this soft soil."),icon:"seed"});break;case"noSeeds":{const t=Pn[i.seed];be(`No ${t.name} seeds left`,{sub:"Buy a seed pack at the farm stand.",icon:i.seed});break}case"canEmpty":be("Watering can is empty",{sub:"Refill it at the old well or the pond.",icon:"water"});break;case"alreadyWet":be("Already nicely watered",{sub:"It will keep growing — come back when it is ripe.",icon:"water"});break;case"thirsty":be("This crop is thirsty",{sub:Cn("Press 2 for the watering can, then press E to water it.","Pick the watering can, then tap the action button to water it."),icon:"water"});break;case"growing":be("Still growing…",{sub:`It is ${i.pct||0}% grown. Keep it watered and be patient.`,icon:"leaf"});break;case"canFull":be("Your watering can is full",{sub:"Plenty of water for the garden.",icon:"water"});break}}function P1(i,t){if(!i||!t||!i.usable)return;wi=Ef;const e=(n,s)=>{ut.faceYaw=Math.atan2(n-ut.x,s-ut.z),ut.faceTimer=.6};if(t.type==="animal"){const n=t.animal,s=n.def,r=ki[s.product],o=os(s.id);if(o.ready)o.ready=!1,o.t=V_(s.product),N.inventory[s.product]=(N.inventory[s.product]||0)+1,N.stats.goodies=(N.stats.goodies||0)+1,te.setAnimalReady(s.id,!1),te.hopAnimal(s.id),te.burst("magic",n.x,n.y+.85,n.z,{n:11,spread:.55}),oe.goodie(s.product),e(n.x,n.z),Ss(G_[s.product]||2),xn(),Je(),nn.classList.contains("hidden")||(ti="",ss()),be(`+1 ${r.name}`,{sub:`From ${s.name} the ${s.kind.toLowerCase()} · tucked into your crate`,icon:r.icon,tone:"gold"});else{te.hopAnimal(s.id),te.burst("magic",n.x,n.y+.7,n.z,{n:5,spread:.35}),oe.pet(s.type),e(n.x,n.z);const a={chicken:[`${s.name} fluffs up with a happy little cluck.`,"A soft warm featherball."],sheep:[`${s.name} leans right into the cuddle.`,"Woolly, warm and content."],duck:[`${s.name} gives a cheerful little quack.`,"A splash of joy from the pond."]}[s.type]||[`${s.name} enjoys the company.`,"A gentle moment on the farm."];be(`${s.name} says hello`,{sub:a[0],icon:"paw"})}return}if(t.type==="plot"){const n=t.plot;if(n.state==="wild"&&N.tool==="hoe"){n.state="tilled",n.crop=null,n.progress=0,n.moisture=0,n.popT=0,te.refreshPlot(n,!0),oe.hoe(),te.burst("soil",n.x,.22,n.z,{n:13,spread:1.5}),N.stats.tilled+=1,e(n.x,n.z),ko("till",1),Ss(2),xn(),Je(),be("Bed tilled",{sub:Cn("Pick a seed (3–5) and press E to sow it.","Pick a seed in the hotbar, then tap the action button to sow it."),icon:"hoe"});return}if(n.state==="tilled"&&!n.crop&&Pn[N.tool]&&(N.seeds[N.tool]||0)>0){const s=N.tool,r=Pn[s];N.seeds[s]-=1,n.crop=s,n.progress=0,n.moisture=.12,te.refreshPlot(n,!0),oe.plant(),te.burst("leaf",n.x,.32,n.z,{n:8,spread:1.1}),N.stats.planted+=1,e(n.x,n.z),kl(),ko("sow",1),Ss(3),xn(),Je(),be(`${r.name} sown`,{sub:Cn("Select the watering can (2) and press E to water it.","Pick the watering can and tap the action button to water it."),icon:s});return}if(n.crop&&n.progress>=1){const s=n.crop,r=Pn[s],o=1+(N.upgrades.basket?1:0);N.inventory[s]=(N.inventory[s]||0)+o,N.stats.harvested+=o,n.crop=null,n.progress=0,n.moisture=0,n.state="tilled",te.refreshPlot(n,!0),oe.harvest(s),te.burst("harvest",n.x,1,n.z,{n:18,spread:1.4}),e(n.x,n.z),ko("harvest",o),Ss(r.xp),xn(),Je(),nn.classList.contains("hidden")||(ti="",ss()),be(`+${o} ${r.name}`,{sub:`+${r.xp} XP · tucked into your crate`,icon:s,tone:"gold"});return}if(n.crop&&n.progress<1&&N.tool==="water"&&N.water>0&&n.moisture<=.82){N.water-=1,n.moisture=1,oe.water(),te.burst("water",n.x,.9,n.z,{n:16,spread:1.3}),N.stats.watered+=1,e(n.x,n.z),ko("water",1),Ss(1),ha(),xn(),Je();return}}else if(t.type==="station"){const n=t.station;if(n.id==="home"){Zf();return}if(n.id==="stand"){N1();return}if(n.id==="well"||n.id==="pond"){N.water=ns(),oe.refill();const s=n.id==="pond"?ut.x+Math.sin(ut.heading)*.5:n.x,r=n.id==="pond"?ut.z+Math.cos(ut.heading)*.5:n.z;te.burst("water",s,1,r,{n:14,spread:1.1}),ha(),xn(),Je(),be("Watering can refilled",{sub:`${N.water}/${ns()} splashes ready${n.id==="pond"?" from Willow Pond":""}`,icon:"water"});return}}}function Gl(){if(Ae!=="playing"||Us()||Qi>.001)return;const i=te.findFocus(ut),t=Xf(i);t&&t.usable?P1(t,i):t&&(Qi=.55,R1(t)),no()}function ko(i,t){if(!t)return;N.daily[i]=(N.daily[i]||0)+t;let e=!1;for(const n of N.quests)n.claimed||(N.daily[n.type]||0)>=n.target&&(n.claimed=!0,e=!0,N.coins+=n.reward,N.stats.earned+=n.reward,oe.questDone(),be("Little list complete!",{sub:`${n.label} · +${n.reward} coins`,icon:"check",tone:"gold"}),Ss(5));Vf(),e&&(Ls(!0),xn(),Je())}function Ss(i){N.xp+=i;let t=!1;for(;N.xp>=oa(N.level)&&(N.xp-=oa(N.level),N.level+=1,t=!0,!(N.level>999)););t&&(oe.levelUp(),be(`Farm level ${N.level}!`,{sub:"Your little homestead is flourishing.",icon:"sparkle",tone:"gold"}),te.burst("magic",ut.x,1.2,ut.z,{n:18,spread:1.2})),Hf(),Je()}function Hl(i){!ws.includes(i)||N.tool===i||(N.tool=i,Gf(),oe.uiClick(),xn(),yr="",Je(),Ae==="playing"&&!Us()&&no())}function ll(i){const t=ws.indexOf(N.tool);Hl(ws[(t+i+ws.length)%ws.length])}function L1(i){const t=Pn[i];if(t){if(N.coins<t.seedCost){oe.nope(),be("Not enough coins yet",{sub:`${t.name} seeds cost ${t.seedCost} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=t.seedCost,N.seeds[i]=(N.seeds[i]||0)+t.seedPack,oe.purchase(),ti="",Ls(!0),kl(),ss(),xn(),Je(),be(`+${t.seedPack} ${t.name} seeds`,{sub:`-${t.seedCost} coins · ready to sow`,icon:i})}}function D1(i){const t=Tf.find(s=>s.id===i);if(!t)return;const e=N.upgrades[i]||0;if(e>=t.maxLevel)return;const n=t.cost(e);if(N.coins<n){oe.nope(),be("Not enough coins yet",{sub:`${t.name} costs ${n} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=n,N.upgrades[i]=e+1,oe.purchase(),i==="can"&&(N.water=ns()),ti="",Ls(!0),ha(),ss(),xn(),Je(),be(`${t.name} acquired`,{sub:t.desc,icon:t.icon,tone:"gold"})}function I1(i){const t=Af.find(n=>n.id===i);if(!t)return;if(t.upgrade){const n=N.upgrades[t.id]||0;if(n>=t.maxLevel)return;if(N.coins<t.cost){oe.nope(),be("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=t.cost,N.upgrades[t.id]=n+1,oe.purchase(),ti="",Ls(!0),ss(),Je(),be(`${t.name} ready`,{sub:t.desc,icon:t.icon,tone:"gold"});return}const e=Ln.filter(n=>!(N.animals[n.id]&&N.animals[n.id].ready));if(!e.length){oe.nope(),be("Everyone is already ready",{sub:"Save your coins — your friends still have goodies to share.",icon:"paw"});return}if(N.coins<t.cost){oe.nope(),be("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}N.coins-=t.cost,oe.purchase();for(const n of Ln){const s=os(n.id);if(s.ready)continue;s.ready=!0,s.t=0,te.setAnimalReady(n.id,!0);const r=te.animals.find(o=>o.def.id===n.id);r&&(te.hopAnimal(n.id),te.burst("magic",r.x,r.y+.9,r.z,{n:8,spread:.5}))}ti="",Ls(!0),ss(),xn(),Je(),be("Treats shared!",{sub:`${e.length} friend${e.length===1?"":"s"} now have goodies ready.`,icon:t.icon,tone:"gold"})}function U1(){const i=Nl();if(i<=0){oe.nope();return}let t=0;for(const e of sa)t+=N.inventory[e]||0,N.inventory[e]=0;for(const e of Ll)t+=N.inventory[e]||0,N.inventory[e]=0;N.coins+=i,N.stats.earned+=i,N.stats.sold+=t,oe.coins(Math.min(8,Math.max(2,Math.round(t/2)))),ti="",Ls(!0),ss(),Ss(4),xn(),Je(),be("Market day!",{sub:`+${i} coins from ${t} item${t===1?"":"s"}`,icon:"coin",tone:"gold"})}function Gi(i,t=!1){!i||i.classList.contains("hidden")||(i.classList.add("hidden"),i===un&&(clearTimeout(ur),vi.classList.remove("armed"),vi.innerHTML=`${Ne("reset")} Reset farm`),t&&oe.uiClick(),Je())}function qf(){nn.classList.contains("hidden")?un.classList.contains("hidden")||Gi(un,!0):Gi(nn,!0)}function fa(){Ae!=="playing"||cn||(nn.classList.contains("hidden")||Gi(nn,!1),Wf(),kf("settings"),un.classList.remove("hidden"),oe.uiOpen(),io(),Ns(null),rn.clear(),br())}function N1(){Ae!=="playing"||cn||(ti="",ss(),Bf(Of),nn.classList.remove("hidden"),oe.uiOpen(),io(),Ns(null),rn.clear(),br())}function $f(i){jn=Rf(i),ln.setPixelRatio(Math.min(window.devicePixelRatio||1,jn.pixelRatio)),ln.setSize(window.innerWidth,window.innerHeight,!1);const t=te.sun;t.castShadow=!!jn.shadows;const e=jn.shadowSize||2048;t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),ln.shadowMap.needsUpdate=!0}function Yf(){const i=window.innerWidth,t=window.innerHeight;Qn.aspect=i/t,Qn.updateProjectionMatrix(),ln.setPixelRatio(Math.min(window.devicePixelRatio||1,jn.pixelRatio)),ln.setSize(i,t,!1)}let Lh=-999;function Ds(i=!1){const t=Ae==="title"?8.2:N.time;!i&&Math.abs(t-Lh)<.004||(Lh=t,te.applyTime(t))}function F1(){clearTimeout(ur);const i={...N.settings};try{localStorage.removeItem(Rl)}catch{}N=Fl(),N.settings=i,zf(),Cf(),ut.x=ve.START.x,ut.z=ve.START.z,ut.vx=0,ut.vz=0,ut.speed=0,ut.faceTimer=0,ut.heading=Math.PI,ut.y=te.heightAt(ut.x,ut.z),de.yaw=0,de.pitch=.3,de.dist=8.4,de.tx=ut.x,de.tz=ut.z,de.ty=ut.y+1.35,an.root.visible=Ae==="playing",an.root.position.set(ut.x,ut.y,ut.z),an.root.rotation.y=ut.heading,wi=0,Qi=0,Ms=0,si=0,ys=0,cn=!1,pi.classList.remove("show"),pi.setAttribute("aria-hidden","true"),mi={key:"",pct:-1,weather:""},la="",ua="",ti="",ar="",yr="",va(),Ae==="playing"&&Jf(),Ds(!0),Fs(),As=!0,xa(),be("A fresh farm awaits",{sub:"Day 1 · clear skies and a pocketful of seeds.",icon:"leaf",tone:"gold"})}const Dh=[];function Zf(){if(cn||Ae!=="playing")return;cn=!0,ut.vx=0,ut.vz=0,ut.speed=0,io(),Ns(null);const i=N.time%24;$e(M1,i>=19||i<5?"Sweet dreams…":"A cozy nap until morning…"),pi.classList.add("show"),pi.setAttribute("aria-hidden","false"),oe.uiOpen(),Dh.push(setTimeout(()=>{if(Ae!=="playing"){cn=!1,pi.classList.remove("show"),pi.setAttribute("aria-hidden","true");return}z1()},1150)),Dh.push(setTimeout(()=>{pi.classList.remove("show"),pi.setAttribute("aria-hidden","true"),cn=!1,Ae==="playing"&&(be(`Day ${N.day} · ${Ul()}`,{sub:"A fresh morning. The farm is waking up.",icon:"sun",tone:"gold"}),no())},2350))}function z1(){N.day+=1,N.time=6.5,N.water=ns();for(const i of te.plots)if(i.crop&&i.progress<1){i.moisture=Math.min(1,Math.max(i.moisture,.35)+.45);const t=i.progress;i.progress=Math.min(1,i.progress+.12),t<1&&i.progress>=1&&Qf(i,!0)}for(const i of Ln){const t=os(i.id);t.ready=!0,t.t=0,te.setAnimalReady(i.id,!0)}N.daily={till:0,sow:0,water:0,harvest:0},N.quests=ra(N.day),mi={key:"",pct:-1,weather:""},Ds(!0),va(),Fs(),oe.uiOpen()}const de={yaw:0,pitch:.3,dist:8.4,tx:ut.x,ty:1.35,tz:ut.z},Ih={t:0};function Kf(i,t=!1){const e=t?1:1-Math.exp(-10*i);de.tx+=(ut.x-de.tx)*e,de.tz+=(ut.z-de.tz)*e,de.ty+=(ut.y+1.35-de.ty)*e;const n=Math.cos(de.pitch),s=Math.sin(de.pitch),r=de.tx+Math.sin(de.yaw)*n*de.dist,o=de.tz+Math.cos(de.yaw)*n*de.dist;let a=de.ty+s*de.dist;const c=te.heightAt(r,o)+.5;a<c&&(a=c),Qn.position.set(r,a,o),Qn.lookAt(de.tx,de.ty,de.tz)}function Jf(){de.tx=ut.x,de.tz=ut.z,de.ty=ut.y+1.35,Kf(0,!0)}function jf(i){Ih.t+=i;const t=Ih.t,e=-3.1+Math.sin(t*.07)*.45,n=-2.2+Math.cos(t*.06)*.35;Qn.position.set(1.7+Math.sin(t*.11)*.9,6.7+Math.sin(t*.19)*.2,21.6+Math.cos(t*.09)*.7),Qn.lookAt(e,1.55,n)}function O1(i){if(N.time+=i*B_,N.time>=24){N.time=24,cl(),Zf();return}cl()}function Qf(i,t=!1){t||(te.burst("magic",i.x,1.25,i.z,{n:10,spread:1}),be(`${Pn[i.crop].name} is ready!`,{sub:Cn("Head over and press E to harvest it.","Head over and tap the action button to harvest it."),icon:i.crop,tone:"gold"}),xn())}function B1(i){for(const t of te.plots)if(t.moisture>0&&(t.moisture=Math.max(0,t.moisture-i/78)),t.crop&&t.progress<1&&t.moisture>.05){const e=t.progress;t.progress=Math.min(1,t.progress+i/Pn[t.crop].growTime),e<1&&t.progress>=1&&Qf(t)}}function k1(i){const t=N.upgrades.cozy?1.3:1;for(const e of Ln){const n=os(e.id);if(n.ready||(n.t-=i*t,n.t>0))continue;n.t=0,n.ready=!0,te.setAnimalReady(e.id,!0);const s=te.animals.find(r=>r.def.id===e.id);s&&(te.hopAnimal(e.id),te.burst("magic",s.x,s.y+.9,s.z,{n:8,spread:.5}),Math.hypot(ut.x-s.x,ut.z-s.z)<12&&be(`${e.name} has something for you`,{sub:`Fresh ${ki[e.product].name.toLowerCase()} is ready to collect.`,icon:ki[e.product].icon,tone:"gold"})),xn()}}function G1(){let i=0,t=0;(rn.has("KeyD")||rn.has("ArrowRight"))&&(i+=1),(rn.has("KeyA")||rn.has("ArrowLeft"))&&(i-=1),(rn.has("KeyW")||rn.has("ArrowUp"))&&(t+=1),(rn.has("KeyS")||rn.has("ArrowDown"))&&(t-=1),Be.active&&(i+=Be.x,t-=Be.y),i+=Fi.x,t-=Fi.y;const e=Math.hypot(i,t);return e>1&&(i/=e,t/=e),{ix:i,iz:t,mag:Math.min(1,e)}}function H1(i,t,e){const n=an,s=ut.speed||0,r=s>.25,o=r?Dn(s/4,0,1.12)*(.78+e*.32):0;si=il(si,o,11,i),r&&(ys+=i*(7.8+e*3.3));const a=Math.sin(ys)*si;n.legs[0].rotation.x=a*.72,n.legs[1].rotation.x=-a*.72;const c=wi>0?Math.sin((1-wi/Ef)*Math.PI):0;n.armL.rotation.x=.05-a*.58+c*.5,n.armL.rotation.z=.09;const l=N.tool==="water"?.85:2.1;n.armR.rotation.x=-.24+a*.5-c*l,n.armR.rotation.z=-.07-(N.tool==="water"?c*.22:0),n.visual.position.y=Math.abs(Math.sin(ys))*.055*si+Math.sin(t*1.5)*.008*(1-Math.min(1,si*2)),n.visual.rotation.x=.085*e*Math.min(1,si)+c*.07,n.visual.rotation.z=Math.sin(ys)*.028*si;const u=1-Math.min(1,si*2.2);n.head.rotation.y=Math.sin(t*.55)*.13*u+Math.sin(t*.27)*.05,n.head.rotation.x=c*.14-.02,n.torso.rotation.y=a*.1,n.torso.rotation.z=Math.sin(ys)*.02*si}function V1(i){Qi=Math.max(0,Qi-i),Qi<.001&&(Qi=0),wi=Math.max(0,wi-i),ut.faceTimer=Math.max(0,ut.faceTimer-i);const{ix:t,iz:e,mag:n}=G1(),s=n>.55&&(rn.has("ShiftLeft")||rn.has("ShiftRight")||Fi.run),r=(s?6.5:4)*X_(),o=Math.sin(de.yaw),a=Math.cos(de.yaw),c=-o*e+a*t,l=-a*e-o*t;ut.vx=il(ut.vx,c*r,n>.04?13:16,i),ut.vz=il(ut.vz,l*r,n>.04?13:16,i),Math.abs(ut.vx)<.01&&Math.abs(ut.vz)<.01&&(ut.vx=0,ut.vz=0);const u=ut.x,h=ut.z;ut.x+=ut.vx*i,ut.z+=ut.vz*i,te.resolve(ut,.42);const f=ut.x-u,d=ut.z-h,m=i>0?Math.hypot(f,d)/i:0;ut.y=te.heightAt(ut.x,ut.z),ut.speed=m,n>.08&&m>.25?(ut.faceTimer=0,ut.heading+=mh(ut.heading,Math.atan2(c,l))*(1-Math.exp(-13*i))):ut.faceTimer>0&&(ut.heading+=mh(ut.heading,ut.faceYaw)*(1-Math.exp(-11*i)));const x=s?1.8:1.32;if(m>.6){if(Ms+=m*i,Ms>=x){Ms-=x;const p=te.surfaceAt(ut.x,ut.z);oe.footstep(p,s),s&&p!=="wood"&&p!=="sand"&&te.burst("dust",ut.x,.08,ut.z,{n:1,spread:.28})}}else Ms=Math.min(Ms,x*.45);an.root.position.set(ut.x,ut.y,ut.z),an.root.rotation.y=ut.heading;const g=Dn((m-4)/2.5,0,1);H1(i,performance.now()/1e3,g)}function Vl(){if(Ae!=="title")return;Ae="playing";try{oe.setEnabled(!!N.settings.sound),oe.setMusicEnabled(!!N.settings.music),oe.start().catch(()=>{})}catch{}oe.resume(),oe.uiOpen(),zl.classList.add("hidden"),Pf.classList.remove("hidden"),un.classList.add("hidden"),nn.classList.add("hidden");const i=ed||window.innerWidth<=760||window.innerHeight<=560;Df.classList.toggle("collapsed",i),ol.setAttribute("aria-expanded",String(!i)),pi.classList.remove("show"),pi.setAttribute("aria-hidden","true"),cn=!1,ut.x=N.player.x,ut.z=N.player.z,te.resolve(ut,.42),ut.vx=0,ut.vz=0,ut.speed=0,ut.faceTimer=0,ut.y=te.heightAt(ut.x,ut.z),ut.heading=Math.PI,de.yaw=0,de.pitch=.3,de.dist=8.4,an.root.visible=!0,Ol(),wi=0,Qi=0,Ms=0,si=0,ys=0,mi={key:"",pct:-1,weather:""},ti="",la="",ua="",ar="",yr="",Jf(),Ds(!0),va(),no();const t=As;Fs(),be(t?"Welcome back to ReFarm":"Welcome to ReFarm",{sub:t?`Day ${N.day} · ${N.coins} coins in your pocket`:"Start by tilling a wild bed with your hoe.",icon:"leaf",tone:"gold"})}function W1(){Ae==="playing"&&(N.player.x=ut.x,N.player.z=ut.z,Gi(nn,!1),Gi(un,!1),Fs(),Ae="title",Pf.classList.add("hidden"),zl.classList.remove("hidden"),io(),Ns(null),an.root.visible=!1,rn.clear(),br(),oe.uiClick(),xa(),mi={key:"",pct:-1,weather:""},Ds(!0))}const rn=new Set;window.addEventListener("keydown",i=>{const t=i.target&&i.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;if(i.code==="Escape"){Ae==="playing"&&!cn&&(!nn.classList.contains("hidden")||!un.classList.contains("hidden")?qf():fa(),i.preventDefault());return}if(Ae==="title"){(i.code==="Enter"||i.code==="Space")&&(i.preventDefault(),Vl());return}if(Ae!=="playing"||cn||!nn.classList.contains("hidden")||!un.classList.contains("hidden"))return;(i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="Space"||i.code==="Tab")&&i.preventDefault();const e=/^(?:Digit|Numpad)([1-5])$/.exec(i.code);if(e){Hl(ws[Number(e[1])-1]),i.preventDefault();return}if(i.code==="KeyE"||i.code==="Enter"){i.repeat||Gl(),i.preventDefault();return}if(i.code==="KeyQ"||i.code==="Tab"){i.repeat||ll(i.shiftKey?-1:1),i.preventDefault();return}if(i.code==="KeyP"||i.code==="KeyM"){i.repeat||fa(),i.preventDefault();return}rn.add(i.code)});window.addEventListener("keyup",i=>{rn.delete(i.code)});const Be={active:!1,id:null,x:0,y:0,cx:0,cy:0,max:32};function td(i){let t=i.clientX-Be.cx,e=i.clientY-Be.cy;const n=Math.hypot(t,e);n>Be.max&&(t*=Be.max/n,e*=Be.max/n),al.style.transform=`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px)`,Be.x=t/Be.max,Be.y=e/Be.max}function br(){Be.active=!1,Be.id=null,Be.x=0,Be.y=0,al&&(al.style.transform="translate(0px, 0px)"),aa&&aa.classList.remove("active")}Ts.addEventListener("pointerdown",i=>{if(Ae!=="playing"||Us())return;i.preventDefault(),i.stopPropagation();try{Ts.setPointerCapture(i.pointerId)}catch{}const t=Ts.getBoundingClientRect();Be.active=!0,Be.id=i.pointerId,Be.cx=t.left+t.width/2,Be.cy=t.top+t.height/2,Be.max=Math.max(20,t.width*.31),aa.classList.add("active"),td(i)});Ts.addEventListener("pointermove",i=>{!Be.active||i.pointerId!==Be.id||(i.preventDefault(),td(i))});function Wl(i){Be.active&&i.pointerId===Be.id&&br()}Ts.addEventListener("pointerup",Wl);Ts.addEventListener("pointercancel",Wl);Ts.addEventListener("lostpointercapture",Wl);const Fn=new Map;let ri=null,is=null;function Xl(){const i=Array.from(Fn.values());return i.length<2?1:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1}function ql(i){if(Fn.has(i.pointerId))if(Fn.delete(i.pointerId),Fn.size===1){const t=Fn.entries().next().value;ri={id:t[0],x:t[1].x,y:t[1].y},is=null}else Fn.size===0?(ri=null,is=null,qn.classList.remove("dragging")):is=Xl()}qn.addEventListener("pointerdown",i=>{if(!(Ae!=="playing"||Us())&&!(i.pointerType==="mouse"&&i.button!==0)){try{qn.setPointerCapture(i.pointerId)}catch{}Fn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Fn.size===1?(ri={id:i.pointerId,x:i.clientX,y:i.clientY},qn.classList.add("dragging")):Fn.size===2&&(ri=null,is=Xl())}});qn.addEventListener("pointermove",i=>{const t=Fn.get(i.pointerId);if(t){if(t.x=i.clientX,t.y=i.clientY,Fn.size===1&&ri&&ri.id===i.pointerId){const e=i.clientX-ri.x,n=i.clientY-ri.y;ri.x=i.clientX,ri.y=i.clientY,de.yaw-=e*.0048,de.pitch=Dn(de.pitch+n*.0036,.06,.92)}else if(Fn.size===2&&is){const e=Xl();de.dist=Dn(de.dist*(is/e),4.6,13),is=e}}});qn.addEventListener("pointerup",ql);qn.addEventListener("pointercancel",ql);qn.addEventListener("lostpointercapture",i=>{Fn.has(i.pointerId)&&ql(i)});qn.addEventListener("wheel",i=>{Ae!=="playing"||Us()||(i.preventDefault(),de.dist=Dn(de.dist+i.deltaY*.0045,4.6,13))},{passive:!1});qn.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("blur",()=>{rn.clear(),br(),Fn.clear(),ri=null,is=null,qn.classList.remove("dragging")});const Go={};function X1(){Fi.x=0,Fi.y=0,Fi.run=!1;const i=navigator.getGamepads?navigator.getGamepads():null;let t=null;if(i){for(let p=0;p<i.length;p++)if(i[p]&&i[p].connected){t=i[p];break}}if(!t){for(const p in Go)Go[p]=!1;return}const e=p=>!!(t.buttons[p]&&t.buttons[p].pressed),n=p=>{const b=e(p),w=!!Go[p];return Go[p]=b,b&&!w},s=p=>{const b=Math.abs(p||0);return b<.2?0:Math.sign(p)*((b-.2)/.8)},r=n(0),o=n(1),a=n(4),c=n(5),l=n(9),u=n(12),h=n(13),f=n(14),d=n(15);if(Ae==="title"){(r||l)&&Vl();return}if(Ae!=="playing"||cn)return;const m=un.classList.contains("hidden")?nn.classList.contains("hidden")?null:nn:un;if(m){if(o||l){qf();return}const p=Ti("button:not([disabled])",m).filter(C=>C.getClientRects().length>0),b=p.filter(C=>!C.classList.contains("modal-close")),w=b.length?b:p;if(!w.length)return;let v=w.indexOf(document.activeElement);const E=(h||d?1:0)-(u||f?1:0);if(E){const C=v<0?E>0?0:w.length-1:(v+E+w.length)%w.length;w[C].focus(),oe.uiClick();return}if(r){const C=w[v>=0?v:0];C&&(C.click(),requestAnimationFrame(()=>{if(!m.classList.contains("hidden")&&!m.contains(document.activeElement)){const A=Ti("button:not([disabled])",m).filter(R=>R.getClientRects().length>0&&!R.classList.contains("modal-close"));A[0]&&A[0].focus()}}))}return}r&&Gl(),(o||l)&&fa(),a&&ll(-1),c&&ll(1);let x=t.axes[0]||0,g=t.axes[1]||0;e(14)?x=-1:e(15)&&(x=1),e(12)?g=-1:e(13)&&(g=1),Fi.x=s(x),Fi.y=s(g),Fi.run=e(7)||e(6)||e(10)||e(11)}const ed=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),q1=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);(ed||navigator.maxTouchPoints>0&&!q1)&&document.body.classList.add("touch-ui");window.addEventListener("touchstart",()=>{document.body.classList.contains("touch-ui")||document.body.classList.add("touch-ui")},{passive:!0,once:!0});function $1(){Ae!=="playing"||cn||(vi.classList.contains("armed")?(clearTimeout(ur),Gi(un,!1),F1()):(vi.classList.add("armed"),vi.innerHTML=`${Ne("reset")} ${Cn("Click again to reset","Tap again to reset")}`,clearTimeout(ur),ur=setTimeout(()=>{vi.classList.remove("armed"),vi.innerHTML=`${Ne("reset")} Reset farm`},3e3),oe.uiClick()))}function Y1(i){if(!["auto","high","low"].includes(i))return;N.settings.quality=i,$f(i),Wf(),oe.uiClick(),Je();const t={auto:`Graphics: ${jn.label}`,high:"Graphics: High",low:"Graphics: Lite"},e={auto:"Balanced automatically for this device.",high:"Shadows and crisp pixels enabled.",low:"Lighter effects for smoother play."};be(t[i],{sub:e[i],icon:"sparkle"})}$t("#btn-start").addEventListener("click",()=>Vl());Ti("#hotbar .slot").forEach(i=>i.addEventListener("click",()=>{Ae==="playing"&&!Us()&&Hl(i.dataset.slot)}));Yo.addEventListener("click",()=>Gl());rl.addEventListener("click",()=>{N.settings.sound=!N.settings.sound,eo(),N.settings.sound&&oe.uiClick(),Je()});t1.addEventListener("click",()=>{Ae==="playing"&&!cn&&fa()});ol.addEventListener("click",()=>{const i=Df.classList.toggle("collapsed");ol.setAttribute("aria-expanded",String(!i)),oe.uiClick()});Ti("[data-close]").forEach(i=>i.addEventListener("click",()=>Gi(document.getElementById(i.dataset.close),!0)));[nn,un].forEach(i=>i.addEventListener("pointerdown",t=>{t.target===i&&Gi(i,!0)}));y1.addEventListener("click",()=>Gi(un,!0));_1.addEventListener("click",()=>W1());vi.addEventListener("click",$1);Uf.addEventListener("click",()=>{N.settings.sound=!N.settings.sound,eo(),N.settings.sound&&oe.uiClick(),Je()});Nf.addEventListener("click",()=>{N.settings.music=!N.settings.music,eo(),oe.uiClick(),Je()});Ff.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("button[data-quality]"):null;t&&Y1(t.dataset.quality)});If.addEventListener("click",()=>{Ae==="playing"&&!cn&&U1()});nn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-shop-tab]");if(e){Bf(e.dataset.shopTab),oe.uiClick();return}const n=t.closest("[data-buy-seed]");if(n){L1(n.dataset.buySeed);return}const s=t.closest("[data-buy-care]");if(s){I1(s.dataset.buyCare);return}const r=t.closest("[data-buy-upgrade]");r&&D1(r.dataset.buyUpgrade)});un.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-menu-tab]");e&&(kf(e.dataset.menuTab),oe.uiClick())});window.addEventListener("resize",Yf);window.addEventListener("orientationchange",()=>setTimeout(Yf,120));window.addEventListener("pagehide",()=>{Ae==="playing"&&Fs()});document.addEventListener("visibilitychange",()=>{document.hidden&&(rn.clear(),br(),Ae==="playing"&&Fs())});qn.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("ReFarm: WebGL context lost")},!1);let Br=0,Ho=0;function nd(i){requestAnimationFrame(nd),Br||(Br=i);const t=(i-Br)/1e3;if(Br=i,document.hidden)return;const e=Math.min(.05,Math.max(1e-4,t));if(X1(),Ae==="title"||Ae==="loading"){Ho+=e,jf(e),Ds(),te.update(e,Ho,{}),ln.render(Qr,Qn);return}const n=Us(),s=n?0:e;n?(ut.vx=0,ut.vz=0,ut.speed=0,wi>0&&(wi=Math.max(0,wi-e))):(Ho+=e,O1(e),cn||(B1(e),k1(e),V1(e))),Kf(e),!n&&!cn?(no(),cc+=e,cc>.8&&(cc=0,xn()),Zo+=e,Bl&&Zo>.8&&(Zo=0,Fs())):(io(),Ns(null)),Ds(),te.update(s,Ho,{x:ut.x,z:ut.z}),oe.update(n?0:e,{hour:(N.time%24+24)%24,pondDist:Math.hypot(ut.x-ve.POND.x,ut.z-ve.POND.z)}),ln.render(Qr,Qn)}b1(Wr?Wr.state:null);Cf();$f(N.settings.quality);ut.x=N.player.x;ut.z=N.player.z;te.resolve(ut,.42);ut.y=te.heightAt(ut.x,ut.z);an.root.position.set(ut.x,ut.y,ut.z);an.root.rotation.y=ut.heading;an.root.visible=!1;Ol();va();xa();Ds(!0);jf(0);ln.render(Qr,Qn);Ae="title";Br=0;requestAnimationFrame(nd);requestAnimationFrame(()=>{requestAnimationFrame(()=>{ir&&ir.classList.add("done"),zl.classList.remove("hidden"),setTimeout(()=>{ir&&ir.parentNode&&ir.parentNode.removeChild(ir)},900)})});
