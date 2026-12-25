(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const nu="180",id=0,Vu=1,sd=2,L0=1,D0=2,Gi=3,Xi=0,kn=1,ke=2,fs=0,To=1,Ta=2,Wu=3,Xu=4,od=5,Is=100,rd=101,ad=102,cd=103,ld=104,ud=200,hd=201,fd=202,dd=203,jc=204,Qc=205,pd=206,md=207,gd=208,xd=209,vd=210,_d=211,yd=212,Md=213,wd=214,tl=0,el=1,nl=2,Po=3,il=4,sl=5,ol=6,rl=7,iu=0,bd=1,Sd=2,ds=0,Ed=1,Td=2,Ad=3,I0=4,Cd=5,Rd=6,Pd=7,U0=300,Lo=301,Do=302,Aa=303,al=304,Xa=306,Io=1e3,mn=1001,cl=1002,Yn=1003,Ld=1004,zr=1005,ni=1006,cc=1007,cs=1008,Ci=1009,z0=1010,N0=1011,gr=1012,su=1013,Vs=1014,bi=1015,Cr=1016,ou=1017,ru=1018,xr=1020,k0=35902,F0=35899,O0=1021,B0=1022,pi=1023,vr=1026,_r=1027,au=1028,cu=1029,G0=1030,lu=1031,uu=1033,va=33776,_a=33777,ya=33778,Ma=33779,ll=35840,ul=35841,hl=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37808,xl=37809,vl=37810,_l=37811,yl=37812,Ml=37813,wl=37814,bl=37815,Sl=37816,El=37817,Tl=37818,Al=37819,Cl=37820,Rl=37821,Pl=36492,Ll=36494,Dl=36495,Il=36283,Ul=36284,zl=36285,Nl=36286,Dd=3200,Id=3201,hu=0,Ud=1,rs="",Cn="srgb",Uo="srgb-linear",Ca="linear",Re="srgb",no=7680,qu=519,zd=512,Nd=513,kd=514,H0=515,Fd=516,Od=517,Bd=518,Gd=519,kl=35044,$u=35048,Yu="300 es",Si=2e3,Ra=2001;class Bo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lc=Math.PI/180,Fl=180/Math.PI;function Vi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function uc(i,t,e){return(1-e)*i+e*t}function Mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=o[r+0],d=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),P=Math.atan2(A,p*y);m=Math.sin(m*P)/A,a=Math.sin(a*P)/A}const v=a*y;if(c=c*m+f*v,l=l*m+d*v,u=u*m+g*v,h=h*m+x*v,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=o[r],f=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(o/2),f=c(n/2),d=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hc=new F,Zu=new Kn;class ge{constructor(t,e,n,s,o,r,a,c,l){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],v=s[7],A=s[2],P=s[5],L=s[8];return o[0]=r*x+a*y+c*A,o[3]=r*m+a*M+c*P,o[6]=r*p+a*v+c*L,o[1]=l*x+u*y+h*A,o[4]=l*m+u*M+h*P,o[7]=l*p+u*v+h*L,o[2]=f*x+d*y+g*A,o[5]=f*m+d*M+g*P,o[8]=f*p+d*v+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,f=a*c-u*o,d=l*o-r*c,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*r)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fc.makeScale(t,e)),this}rotate(t){return this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fc=new ge;function V0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=Pa("canvas");return i.style.display="block",i}const Ku={};function yr(i){i in Ku||(Ku[i]=!0,console.warn(i))}function Wd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Ju=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){const i={enabled:!0,workingColorSpace:Uo,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Re&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Re&&(s.r=Ao(s.r),s.g=Ao(s.g),s.b=Ao(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Uo]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:Ju,fromXYZ:ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Ju,fromXYZ:ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}const be=Xd();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let io;class qd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{io===void 0&&(io=Pa("canvas")),io.width=t.width,io.height=t.height;const s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Wi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $d=0;class fu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(dc(s[r].image)):o.push(dc(s[r]))}else o=dc(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yd=0;const pc=new F;class Pn extends Bo{constructor(t=Pn.DEFAULT_IMAGE,e=Pn.DEFAULT_MAPPING,n=mn,s=mn,o=ni,r=cs,a=pi,c=Ci,l=Pn.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Vi(),this.name="",this.source=new fu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==U0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=U0;Pn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(d+1)/2,A=(p+1)/2,P=(u+f)/4,L=(h+x)/4,N=(g+m)/4;return M>v&&M>A?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=P/n,o=L/n):v>A?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=P/s,o=N/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=L/o,s=N/o),this.set(n,s,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zd extends Bo{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:n.depth},o=new Pn(s);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new fu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends Zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class W0 extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ci):ci.fromBufferAttribute(o,r),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($o),kr.subVectors(this.max,$o),so.subVectors(t.a,$o),oo.subVectors(t.b,$o),ro.subVectors(t.c,$o),ji.subVectors(oo,so),Qi.subVectors(ro,oo),Ms.subVectors(so,ro);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return!mc(e,so,oo,ro,kr)||(e=[1,0,0,0,1,0,0,0,1],!mc(e,so,oo,ro,kr))?!1:(Fr.crossVectors(ji,Qi),e=[Fr.x,Fr.y,Fr.z],mc(e,so,oo,ro,kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ni=[new F,new F,new F,new F,new F,new F,new F,new F],ci=new F,Nr=new Zs,so=new F,oo=new F,ro=new F,ji=new F,Qi=new F,Ms=new F,$o=new F,kr=new F,Fr=new F,ws=new F;function mc(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ws.fromArray(i,o);const a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),l=e.dot(ws),u=n.dot(ws);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Jd=new Zs,Yo=new F,gc=new F;class Ks{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Jd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);const e=Yo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(gc)),this.expandByPoint(Yo.copy(t.center).sub(gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ki=new F,xc=new F,Or=new F,ts=new F,vc=new F,Br=new F,_c=new F;class du{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xc.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(xc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Or),a=ts.dot(this.direction),c=-ts.dot(Or),l=ts.lengthSq(),u=Math.abs(1-r*r);let h,f,d,g;if(u>0)if(h=r*c-a,f=r*a-c,g=o*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,d=h*(h+r*f+2*a)+f*(r*h+f+2*c)+l}else f=o,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f=-o,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-r*o+a)),f=h>0?-o:Math.min(Math.max(-o,-c),o),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(h=Math.max(0,-(r*o+a)),f=h>0?o:Math.min(Math.max(-o,-c),o),d=-h*h+f*(f+2*c)+l);else f=r>0?-o:o,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xc).addScaledVector(Or,f),d}intersectSphere(t,e){ki.subVectors(t.center,this.origin);const n=ki.dot(this.direction),s=ki.dot(ki)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(o=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(o=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,o){vc.subVectors(e,t),Br.subVectors(n,t),_c.crossVectors(vc,Br);let r=this.direction.dot(_c),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ts.subVectors(this.origin,t);const c=a*this.direction.dot(Br.crossVectors(ts,Br));if(c<0)return null;const l=a*this.direction.dot(vc.cross(ts));if(l<0||c+l>r)return null;const u=-a*ts.dot(_c);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,n,s,o,r,a,c,l,u,h,f,d,g,x,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,u,h,f,d,g,x,m)}set(t,e,n,s,o,r,a,c,l,u,h,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ao.setFromMatrixColumn(t,0).length(),o=1/ao.setFromMatrixColumn(t,1).length(),r=1/ao.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const f=r*u,d=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f-x*a,e[4]=-r*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*u,e[9]=x-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*u,d=r*h,g=a*u,x=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){const f=r*c,d=r*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Qd)}lookAt(t,e,n){const s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),es.crossVectors(n,Hn),es.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),es.crossVectors(n,Hn)),es.normalize(),Gr.crossVectors(Hn,es),s[0]=es.x,s[4]=Gr.x,s[8]=Hn.x,s[1]=es.y,s[5]=Gr.y,s[9]=Hn.y,s[2]=es.z,s[6]=Gr.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],A=n[15],P=s[0],L=s[4],N=s[8],E=s[12],S=s[1],O=s[5],Z=s[9],et=s[13],rt=s[2],ot=s[6],Q=s[10],at=s[14],st=s[3],Dt=s[7],z=s[11],ct=s[15];return o[0]=r*P+a*S+c*rt+l*st,o[4]=r*L+a*O+c*ot+l*Dt,o[8]=r*N+a*Z+c*Q+l*z,o[12]=r*E+a*et+c*at+l*ct,o[1]=u*P+h*S+f*rt+d*st,o[5]=u*L+h*O+f*ot+d*Dt,o[9]=u*N+h*Z+f*Q+d*z,o[13]=u*E+h*et+f*at+d*ct,o[2]=g*P+x*S+m*rt+p*st,o[6]=g*L+x*O+m*ot+p*Dt,o[10]=g*N+x*Z+m*Q+p*z,o[14]=g*E+x*et+m*at+p*ct,o[3]=y*P+M*S+v*rt+A*st,o[7]=y*L+M*O+v*ot+A*Dt,o[11]=y*N+M*Z+v*Q+A*z,o[15]=y*E+M*et+v*at+A*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*c*h-s*l*h-o*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+o*r*f-s*r*d+s*l*u-o*c*u)+m*(+e*l*h-e*a*d-o*r*h+n*r*d+o*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*r*h-n*r*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,M=g*f*l-u*m*l-g*c*d+r*m*d+u*c*p-r*f*p,v=u*x*l-g*h*l+g*a*d-r*x*d-u*a*p+r*h*p,A=g*h*c-u*x*c-g*a*f+r*x*f+u*a*m-r*h*m,P=e*y+n*M+s*v+o*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=y*L,t[1]=(x*f*o-h*m*o-x*s*d+n*m*d+h*s*p-n*f*p)*L,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*p+n*c*p)*L,t[3]=(h*c*o-a*f*o-h*s*l+n*f*l+a*s*d-n*c*d)*L,t[4]=M*L,t[5]=(u*m*o-g*f*o+g*s*d-e*m*d-u*s*p+e*f*p)*L,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*p-e*c*p)*L,t[7]=(r*f*o-u*c*o+u*s*l-e*f*l-r*s*d+e*c*d)*L,t[8]=v*L,t[9]=(g*h*o-u*x*o-g*n*d+e*x*d+u*n*p-e*h*p)*L,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*p+e*a*p)*L,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*d-e*a*d)*L,t[12]=A*L,t[13]=(u*x*s-g*h*s+g*n*f-e*x*f-u*n*m+e*h*m)*L,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*L,t[15]=(r*h*s-u*a*s+u*n*c-e*h*c-r*n*f+e*a*f)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,f=o*l,d=o*u,g=o*h,x=r*u,m=r*h,p=a*h,y=c*l,M=c*u,v=c*h,A=n.x,P=n.y,L=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+v)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+p))*P,s[6]=(m+y)*P,s[7]=0,s[8]=(g+M)*L,s[9]=(m-y)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ao.set(s[0],s[1],s[2]).length();const r=ao.set(s[4],s[5],s[6]).length(),a=ao.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);const l=1/o,u=1/r,h=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,e.setFromRotationMatrix(li),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Si,c=!1){const l=this.elements,u=2*o/(e-t),h=2*o/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,x;if(c)g=o/(r-o),x=r*o/(r-o);else if(a===Si)g=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Ra)g=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Si,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,x;if(c)g=1/(r-o),x=r/(r-o);else if(a===Si)g=-2/(r-o),x=-(r+o)/(r-o);else if(a===Ra)g=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ao=new F,li=new ye,jd=new F(0,0,0),Qd=new F(1,1,1),es=new F,Gr=new F,Hn=new F,Qu=new ye,th=new Kn;class Dn{constructor(t=0,e=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class X0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tp=0;const eh=new F,co=new Kn,Fi=new ye,Hr=new F,Zo=new F,ep=new F,np=new Kn,nh=new F(1,0,0),ih=new F(0,1,0),sh=new F(0,0,1),oh={type:"added"},ip={type:"removed"},lo={type:"childadded",child:null},yc={type:"childremoved",child:null};class $e extends Bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new F,e=new Dn,n=new Kn,s=new F(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ge}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new X0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.multiply(co),this}rotateOnWorldAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.premultiply(co),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Zo,Hr,this.up):Fi.lookAt(Hr,Zo,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),co.setFromRotationMatrix(Fi),this.quaternion.premultiply(co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),lo.child=t,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}$e.DEFAULT_UP=new F(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new F,Oi=new F,Mc=new F,Bi=new F,uo=new F,ho=new F,rh=new F,wc=new F,bc=new F,Sc=new F,Ec=new De,Tc=new De,Ac=new De;class ei{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ui.subVectors(s,e),Oi.subVectors(n,e),Mc.subVectors(t,e);const r=ui.dot(ui),a=ui.dot(Oi),c=ui.dot(Mc),l=Oi.dot(Oi),u=Oi.dot(Mc),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(r*u-a*c)*f;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Bi.x),c.addScaledVector(r,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ec.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),Ec.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,n),Ac.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ec,o.x),r.addScaledVector(Tc,o.y),r.addScaledVector(Ac,o.z),r}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Oi.subVectors(t,e),ui.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ui.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;uo.subVectors(s,n),ho.subVectors(o,n),wc.subVectors(t,n);const c=uo.dot(wc),l=ho.dot(wc);if(c<=0&&l<=0)return e.copy(n);bc.subVectors(t,s);const u=uo.dot(bc),h=ho.dot(bc);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(uo,r);Sc.subVectors(t,o);const d=uo.dot(Sc),g=ho.dot(Sc);if(g>=0&&d<=g)return e.copy(o);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ho,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return rh.subVectors(o,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(rh,a);const p=1/(m+x+f);return r=x*p,a=f*p,e.copy(n).addScaledVector(uo,r).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Hd(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Cc(r,o,t+1/3),this.g=Cc(r,o,t),this.b=Cc(r,o,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){const n=q0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return be.workingToColorSpace(En.copy(this),t),Math.round(_e(En.r*255,0,255))*65536+Math.round(_e(En.g*255,0,255))*256+Math.round(_e(En.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(En.copy(this),e);const n=En.r,s=En.g,o=En.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Cn){be.workingToColorSpace(En.copy(this),t);const e=En.r,n=En.g,s=En.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Vr);const n=uc(ns.h,Vr.h,e),s=uc(ns.s,Vr.s,e),o=uc(ns.l,Vr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new zt;zt.NAMES=q0;let sp=0;class Ki extends Bo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=To,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Qc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==To&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jc&&(n.blendSrc=this.blendSrc),this.blendDst!==Qc&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==no&&(n.stencilFail=this.stencilFail),this.stencilZFail!==no&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==no&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fn extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new F,Wr=new Ft;let op=0;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}}class $0 extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Y0 extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Se extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let rp=0;const ti=new ye,Rc=new $e,fo=new F,Vn=new Zs,Ko=new Zs,ln=new F;class He extends Bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(V0(t)?Y0:$0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ge().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Vn.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Vn.min,Ko.min),Vn.expandByPoint(ln),ln.addVectors(Vn.max,Ko.max),Vn.expandByPoint(ln)):(Vn.expandByPoint(Ko.min),Vn.expandByPoint(Ko.max))}Vn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)ln.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ln.fromBufferAttribute(a,l),c&&(fo.fromBufferAttribute(t,l),ln.add(fo)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new F,c[N]=new F;const l=new F,u=new F,h=new F,f=new Ft,d=new Ft,g=new Ft,x=new F,m=new F;function p(N,E,S){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),f.fromBufferAttribute(o,N),d.fromBufferAttribute(o,E),g.fromBufferAttribute(o,S),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const O=1/(d.x*g.y-g.x*d.y);isFinite(O)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(O),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(O),a[N].add(x),a[E].add(x),a[S].add(x),c[N].add(m),c[E].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,E=y.length;N<E;++N){const S=y[N],O=S.start,Z=S.count;for(let et=O,rt=O+Z;et<rt;et+=3)p(t.getX(et+0),t.getX(et+1),t.getX(et+2))}const M=new F,v=new F,A=new F,P=new F;function L(N){A.fromBufferAttribute(s,N),P.copy(A);const E=a[N];M.copy(E),M.sub(A.multiplyScalar(A.dot(E))).normalize(),v.crossVectors(P,E);const O=v.dot(c[N])<0?-1:1;r.setXYZW(N,M.x,M.y,M.z,O)}for(let N=0,E=y.length;N<E;++N){const S=y[N],O=S.start,Z=S.count;for(let et=O,rt=O+Z;et<rt;et+=3)L(t.getX(et+0)),L(t.getX(et+1)),L(t.getX(et+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new F,o=new F,r=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new We(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new ye,bs=new du,Xr=new Ks,ch=new F,qr=new F,$r=new F,Yr=new F,Pc=new F,Zr=new F,lh=new F,Kr=new F;class ht extends $e{constructor(t=new He,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Zr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(Pc.fromBufferAttribute(h,t),r?Zr.addScaledVector(Pc,u):Zr.addScaledVector(Pc.sub(e),u))}e.add(Zr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(o),bs.copy(t.ray).recast(t.near),!(Xr.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Xr,ch)===null||bs.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(ah.copy(o).invert(),bs.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=r[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=M;v<A;v+=3){const P=a.getX(v),L=a.getX(v+1),N=a.getX(v+2);s=Jr(this,p,t,n,l,u,h,P,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Jr(this,r,t,n,l,u,h,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=r[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=M;v<A;v+=3){const P=v,L=v+1,N=v+2;s=Jr(this,p,t,n,l,u,h,P,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=m,M=m+1,v=m+2;s=Jr(this,r,t,n,l,u,h,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ap(i,t,e,n,s,o,r,a){let c;if(t.side===kn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Xi,a),c===null)return null;Kr.copy(a),Kr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Kr);return l<e.near||l>e.far?null:{distance:l,point:Kr.clone(),object:i}}function Jr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,qr),i.getVertexPosition(c,$r),i.getVertexPosition(l,Yr);const u=ap(i,t,e,n,qr,$r,Yr,lh);if(u){const h=new F;ei.getBarycoord(lh,qr,$r,Yr,h),s&&(u.uv=ei.getInterpolatedAttribute(s,a,c,l,h,new Ft)),o&&(u.uv1=ei.getInterpolatedAttribute(o,a,c,l,h,new Ft)),r&&(u.normal=ei.getInterpolatedAttribute(r,a,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new F,materialIndex:0};ei.getNormal(qr,$r,Yr,f.normal),u.face=f,u.barycoord=h}return u}class nn extends He{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function g(x,m,p,y,M,v,A,P,L,N,E){const S=v/L,O=A/N,Z=v/2,et=A/2,rt=P/2,ot=L+1,Q=N+1;let at=0,st=0;const Dt=new F;for(let z=0;z<Q;z++){const ct=z*O-et;for(let Mt=0;Mt<ot;Mt++){const Xt=Mt*S-Z;Dt[x]=Xt*y,Dt[m]=ct*M,Dt[p]=rt,l.push(Dt.x,Dt.y,Dt.z),Dt[x]=0,Dt[m]=0,Dt[p]=P>0?1:-1,u.push(Dt.x,Dt.y,Dt.z),h.push(Mt/L),h.push(1-z/N),at+=1}}for(let z=0;z<N;z++)for(let ct=0;ct<L;ct++){const Mt=f+ct+ot*z,Xt=f+ct+ot*(z+1),Bt=f+(ct+1)+ot*(z+1),Ot=f+(ct+1)+ot*z;c.push(Mt,Xt,Ot),c.push(Xt,Bt,Ot),st+=6}a.addGroup(d,st,E),d+=st,f+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Un(i){const t={};for(let e=0;e<i.length;e++){const n=zo(i[e]);for(const s in n)t[s]=n[s]}return t}function cp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Z0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const lp={clone:zo,merge:Un};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zo(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class K0 extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new F,uh=new Ft,hh=new Ft;class qn extends K0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,uh,hh),e.subVectors(hh,uh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const po=-90,mo=1;class fp extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(po,mo,t,e);s.layers=this.layers,this.add(s);const o=new qn(po,mo,t,e);o.layers=this.layers,this.add(o);const r=new qn(po,mo,t,e);r.layers=this.layers,this.add(r);const a=new qn(po,mo,t,e);a.layers=this.layers,this.add(a);const c=new qn(po,mo,t,e);c.layers=this.layers,this.add(c);const l=new qn(po,mo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class J0 extends Pn{constructor(t=[],e=Lo,n,s,o,r,a,c,l,u){super(t,e,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dp extends Ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new J0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),o=new Ri({name:"CubemapFromEquirect",uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:fs});o.uniforms.tEquirect.value=e;const r=new ht(s,o),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=ni),new fp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class de extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pp={type:"move"};class Lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new pu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mp extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new F;class La{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),o=Pe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new La(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class j0 extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let go;const Jo=new F,xo=new F,vo=new F,_o=new Ft,jo=new Ft,Q0=new ye,jr=new F,Qo=new F,Qr=new F,fh=new Ft,Dc=new Ft,dh=new Ft;class xp extends $e{constructor(t=new j0){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new He;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gp(e,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new La(n,3,0,!1)),go.setAttribute("uv",new La(n,2,3,!1))}this.geometry=go,this.material=t,this.center=new Ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xo.setFromMatrixScale(this.matrixWorld),Q0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xo.multiplyScalar(-vo.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ta(jr.set(-.5,-.5,0),vo,r,xo,s,o),ta(Qo.set(.5,-.5,0),vo,r,xo,s,o),ta(Qr.set(.5,.5,0),vo,r,xo,s,o),fh.set(0,0),Dc.set(1,0),dh.set(1,1);let a=t.ray.intersectTriangle(jr,Qo,Qr,!1,Jo);if(a===null&&(ta(Qo.set(-.5,.5,0),vo,r,xo,s,o),Dc.set(0,1),a=t.ray.intersectTriangle(jr,Qr,Qo,!1,Jo),a===null))return;const c=t.ray.origin.distanceTo(Jo);c<t.near||c>t.far||e.push({distance:c,point:Jo.clone(),uv:ei.getInterpolation(Jo,jr,Qo,Qr,fh,Dc,dh,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ta(i,t,e,n,s,o){_o.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(jo.x=o*_o.x-s*_o.y,jo.y=s*_o.x+o*_o.y):jo.copy(_o),i.copy(t),i.x+=jo.x,i.y+=jo.y,i.applyMatrix4(Q0)}class vp extends Pn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Yn,u=Yn,h,f){super(null,r,a,c,l,u,s,o,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ph extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yo=new ye,mh=new ye,ea=[],gh=new Zs,_p=new ye,tr=new ht,er=new Ks;class na extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ph(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yo),gh.copy(t.boundingBox).applyMatrix4(yo),this.boundingBox.union(gh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yo),er.copy(t.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,yo),mh.multiplyMatrices(n,yo),tr.matrixWorld=mh,tr.raycast(t,ea);for(let r=0,a=ea.length;r<a;r++){const c=ea[r];c.instanceId=o,c.object=this,e.push(c)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ph(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vp(new Float32Array(s*this.count),s,this.count,au,bi));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ic=new F,yp=new F,Mp=new ge;class Ls{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ic.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mp.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new Ks,wp=new Ft(.5,.5),ia=new F;class mu{constructor(t=new Ls,e=new Ls,n=new Ls,s=new Ls,o=new Ls,r=new Ls){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],u=o[4],h=o[5],f=o[6],d=o[7],g=o[8],x=o[9],m=o[10],p=o[11],y=o[12],M=o[13],v=o[14],A=o[15];if(s[0].setComponents(l-r,d-u,p-g,A-y).normalize(),s[1].setComponents(l+r,d+u,p+g,A+y).normalize(),s[2].setComponents(l+a,d+h,p+x,A+M).normalize(),s[3].setComponents(l-a,d-h,p-x,A-M).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,A-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-v).normalize(),e===Si)s[5].setComponents(l+c,d+f,p+m,A+v).normalize();else if(e===Ra)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);const e=wp.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tf extends Ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Da=new F,Ia=new F,xh=new ye,nr=new du,sa=new Ks,Uc=new F,vh=new F;class bp extends $e{constructor(t=new He,e=new tf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Da.fromBufferAttribute(e,s-1),Ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Ia);t.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=o,t.ray.intersectsSphere(sa)===!1)return;xh.copy(s).invert(),nr.copy(t.ray).applyMatrix4(xh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=d,m=g-1;x<m;x+=l){const p=u.getX(x),y=u.getX(x+1),M=oa(this,t,nr,c,p,y,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(d),p=oa(this,t,nr,c,x,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let x=d,m=g-1;x<m;x+=l){const p=oa(this,t,nr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=oa(this,t,nr,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function oa(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,o),e.distanceSqToSegment(Da,Ia,Uc,vh)>n)return;Uc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Uc);if(!(l<t.near||l>t.far))return{distance:l,point:vh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Ua extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _h=new ye,Ol=new du,ra=new Ks,aa=new F;class Bl extends $e{constructor(t=new He,e=new Ua){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=o,t.ray.intersectsSphere(ra)===!1)return;_h.copy(s).invert(),Ol.copy(t.ray).applyMatrix4(_h);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=f,x=d;g<x;g++){const m=l.getX(g);aa.fromBufferAttribute(h,m),yh(aa,m,c,s,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=f,x=d;g<x;g++)aa.fromBufferAttribute(h,g),yh(aa,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function yh(i,t,e,n,s,o,r){const a=Ol.distanceSqToPoint(i);if(a<e){const c=new F;Ol.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class gu extends Pn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ef extends Pn{constructor(t,e,n=Vs,s,o,r,a=Yn,c=Yn,l,u=vr,h=1){if(u!==vr&&u!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class nf extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class lr extends He{constructor(t=1,e=1,n=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,g=n*2+o,x=s+1,m=new F,p=new F;for(let y=0;y<=g;y++){let M=0,v=0,A=0,P=0;if(y<=n){const E=y/n,S=E*Math.PI/2;v=-u-t*Math.cos(S),A=t*Math.sin(S),P=-t*Math.cos(S),M=E*h}else if(y<=n+o){const E=(y-n)/o;v=-u+E*e,A=t,P=0,M=h+E*f}else{const E=(y-n-o)/n,S=E*Math.PI/2;v=u+t*Math.sin(S),A=t*Math.cos(S),P=t*Math.sin(S),M=h+f+E*h}const L=Math.max(0,Math.min(1,M/d));let N=0;y===0?N=.5/s:y===g&&(N=-.5/s);for(let E=0;E<=s;E++){const S=E/s,O=S*Math.PI*2,Z=Math.sin(O),et=Math.cos(O);p.x=-A*et,p.y=v,p.z=A*Z,a.push(p.x,p.y,p.z),m.set(-A*et,P,A*Z),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+N,L)}if(y>0){const E=(y-1)*x;for(let S=0;S<s;S++){const O=E+S,Z=E+S+1,et=y*x+S,rt=y*x+S+1;r.push(O,Z,et),r.push(Z,rt,et)}}}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class No extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new F,u=new Ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[f]/t+1)/2,u.y=(r[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends He{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function y(){const v=new F,A=new F;let P=0;const L=(e-t)/n;for(let N=0;N<=o;N++){const E=[],S=N/o,O=S*(e-t)+t;for(let Z=0;Z<=s;Z++){const et=Z/s,rt=et*c+a,ot=Math.sin(rt),Q=Math.cos(rt);A.x=O*ot,A.y=-S*n+m,A.z=O*Q,h.push(A.x,A.y,A.z),v.set(ot,L,Q).normalize(),f.push(v.x,v.y,v.z),d.push(et,1-S),E.push(g++)}x.push(E)}for(let N=0;N<s;N++)for(let E=0;E<o;E++){const S=x[E][N],O=x[E+1][N],Z=x[E+1][N+1],et=x[E][N+1];(t>0||E!==0)&&(u.push(S,O,et),P+=3),(e>0||E!==o-1)&&(u.push(O,Z,et),P+=3)}l.addGroup(p,P,0),p+=P}function M(v){const A=g,P=new Ft,L=new F;let N=0;const E=v===!0?t:e,S=v===!0?1:-1;for(let Z=1;Z<=s;Z++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const O=g;for(let Z=0;Z<=s;Z++){const rt=Z/s*c+a,ot=Math.cos(rt),Q=Math.sin(rt);L.x=E*Q,L.y=m*S,L.z=E*ot,h.push(L.x,L.y,L.z),f.push(0,S,0),P.x=ot*.5+.5,P.y=Q*.5*S+.5,d.push(P.x,P.y),g++}for(let Z=0;Z<s;Z++){const et=A+Z,rt=O+Z;v===!0?u.push(rt,rt+1,et):u.push(rt+1,rt,et),N+=3}l.addGroup(p,N,v===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dn extends pe{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xu extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(o.slice(),3)),this.setAttribute("uv",new Se(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new F,v=new F,A=new F;for(let P=0;P<e.length;P+=3)d(e[P+0],M),d(e[P+1],v),d(e[P+2],A),c(M,v,A,y)}function c(y,M,v,A){const P=A+1,L=[];for(let N=0;N<=P;N++){L[N]=[];const E=y.clone().lerp(v,N/P),S=M.clone().lerp(v,N/P),O=P-N;for(let Z=0;Z<=O;Z++)Z===0&&N===P?L[N][Z]=E:L[N][Z]=E.clone().lerp(S,Z/O)}for(let N=0;N<P;N++)for(let E=0;E<2*(P-N)-1;E++){const S=Math.floor(E/2);E%2===0?(f(L[N][S+1]),f(L[N+1][S]),f(L[N][S])):(f(L[N][S+1]),f(L[N+1][S+1]),f(L[N+1][S]))}}function l(y){const M=new F;for(let v=0;v<o.length;v+=3)M.x=o[v+0],M.y=o[v+1],M.z=o[v+2],M.normalize().multiplyScalar(y),o[v+0]=M.x,o[v+1]=M.y,o[v+2]=M.z}function u(){const y=new F;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const v=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;r.push(v,1-A)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const M=r[y+0],v=r[y+2],A=r[y+4],P=Math.max(M,v,A),L=Math.min(M,v,A);P>.9&&L<.1&&(M<.2&&(r[y+0]+=1),v<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function d(y,M){const v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const y=new F,M=new F,v=new F,A=new F,P=new Ft,L=new Ft,N=new Ft;for(let E=0,S=0;E<o.length;E+=9,S+=6){y.set(o[E+0],o[E+1],o[E+2]),M.set(o[E+3],o[E+4],o[E+5]),v.set(o[E+6],o[E+7],o[E+8]),P.set(r[S+0],r[S+1]),L.set(r[S+2],r[S+3]),N.set(r[S+4],r[S+5]),A.copy(y).add(M).add(v).divideScalar(3);const O=m(A);x(P,S+0,y,O),x(L,S+2,M,O),x(N,S+4,v,O)}}function x(y,M,v,A){A<0&&y.x===1&&(r[M]=y.x-1),v.x===0&&v.z===0&&(r[M]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xu(t.vertices,t.indices,t.radius,t.details)}}class Di{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const u=n[s],f=n[s+1]-u,d=(r-u)/f;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ft:new F);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],o=[],r=[],a=new F,c=new ye;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new F)}o[0]=new F,r[0]=new F;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_e(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,g))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(_e(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vu extends Di{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sp extends vu{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _u(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let f=(r-o)/l-(a-o)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+h)+(c-a)/h;f*=u,d*=u,s(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const ca=new F,zc=new _u,Nc=new _u,kc=new _u;class sf extends Di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(ca.subVectors(s[0],s[1]).add(s[0]),l=ca);const h=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(ca.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),Nc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),kc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Nc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),kc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(zc.calc(c),Nc.calc(c),kc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Mh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Ep(i,t){const e=1-i;return e*e*t}function Tp(i,t){return 2*(1-i)*i*t}function Ap(i,t){return i*i*t}function ur(i,t,e,n){return Ep(i,t)+Tp(i,e)+Ap(i,n)}function Cp(i,t){const e=1-i;return e*e*e*t}function Rp(i,t){const e=1-i;return 3*e*e*i*t}function Pp(i,t){return 3*(1-i)*i*i*t}function Lp(i,t){return i*i*i*t}function hr(i,t,e,n,s){return Cp(i,t)+Rp(i,e)+Pp(i,n)+Lp(i,s)}class of extends Di{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(hr(t,s.x,o.x,r.x,a.x),hr(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dp extends Di{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(hr(t,s.x,o.x,r.x,a.x),hr(t,s.y,o.y,r.y,a.y),hr(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rf extends Di{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ip extends Di{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class af extends Di{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ur(t,s.x,o.x,r.x),ur(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Up extends Di{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ur(t,s.x,o.x,r.x),ur(t,s.y,o.y,r.y),ur(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cf extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Mh(a,c.x,l.x,u.x,h.x),Mh(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Gl=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:sf,CubicBezierCurve:of,CubicBezierCurve3:Dp,EllipseCurve:vu,LineCurve:rf,LineCurve3:Ip,QuadraticBezierCurve:af,QuadraticBezierCurve3:Up,SplineCurve:cf});class zp extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}}class wh extends zp{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rf(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new af(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new of(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new cf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new vu(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class yu extends wh{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new wh().fromJSON(s))}return this}}function Np(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=lf(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=Gp(i,t,o,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Mr(o,r,e,a,c,l,0),r}function lf(i,t,e,n,s){let o;if(s===jp(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=bh(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=bh(r/n|0,i[r],i[r+1],o);return o&&ko(o,o.next)&&(br(o),o=o.next),o}function Xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ko(e,e.next)||qe(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(i,t,e,n,s,o,r){if(!i)return;!r&&o&&qp(i,n,s,o);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(o?Fp(i,n,s,o):kp(i)){t.push(c.i,i.i,l.i),br(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Op(Xs(i),t),Mr(i,t,e,n,s,o,2)):r===2&&Bp(i,t,e,n,s,o):Mr(Xs(i),t,e,n,s,o,1);break}}}function kp(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,o,r),h=Math.min(a,c,l),f=Math.max(s,o,r),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&rr(s,a,o,c,r,l,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fp(i,t,e,n){const s=i.prev,o=i,r=i.next;if(qe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,f=r.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),p=Hl(d,g,t,e,n),y=Hl(x,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&rr(a,u,c,h,l,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&rr(a,u,c,h,l,f,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&rr(a,u,c,h,l,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&rr(a,u,c,h,l,f,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Op(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ko(n,s)&&hf(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),br(e),br(e.next),e=i=s),e=e.next}while(e!==i);return Xs(e)}function Bp(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Zp(r,a)){let c=ff(r,a);r=Xs(r,r.next),c=Xs(c,c.next),Mr(r,t,e,n,s,o,0),Mr(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Gp(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=lf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Yp(l))}s.sort(Hp);for(let o=0;o<s.length;o++)e=Vp(s[o],e);return e}function Hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vp(i,t){const e=Wp(i,t);if(!e)return t;const n=ff(e,i);return Xs(n,n.next),Xs(e,e.next)}function Wp(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(ko(i,e))return e;do{if(ko(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>o&&(o=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&uf(s<l?n:o,s,c,l,s<l?o:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&Xp(r,e)))&&(r=e,u=h)}e=e.next}while(e!==a);return r}function Xp(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function qp(i,t,e,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$p(s)}function $p(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function Hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function uf(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function rr(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&uf(i,t,e,n,s,o,r,a)}function Zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kp(i,t)&&(wr(i,t)&&wr(t,i)&&Jp(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||ko(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ko(i,t){return i.x===t.x&&i.y===t.y}function hf(i,t,e,n){const s=ua(qe(i,t,e)),o=ua(qe(i,t,n)),r=ua(qe(e,n,i)),a=ua(qe(e,n,t));return!!(s!==o&&r!==a||s===0&&la(i,e,t)||o===0&&la(i,n,t)||r===0&&la(e,i,n)||a===0&&la(e,t,n))}function la(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ua(i){return i>0?1:i<0?-1:0}function Kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Jp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){const e=Vl(i.i,i.x,i.y),n=Vl(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function bh(i,t,e,n){const s=Vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Qp{static triangulate(t,e,n=2){return Np(t,e,n)}}class bo{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return bo.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Sh(t),Eh(n,t);let r=t.length;e.forEach(Sh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Eh(n,e[c]);const a=Qp.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Sh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qa extends He{constructor(t=new yu([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:tm;let M,v=!1,A,P,L,N;p&&(M=p.getSpacedPoints(u),v=!0,f=!1,A=p.computeFrenetFrames(u,!1),P=new F,L=new F,N=new F),f||(m=0,d=0,g=0,x=0);const E=a.extractPoints(l);let S=E.shape;const O=E.holes;if(!bo.isClockWise(S)){S=S.reverse();for(let wt=0,_t=O.length;wt<_t;wt++){const xt=O[wt];bo.isClockWise(xt)&&(O[wt]=xt.reverse())}}function et(wt){const xt=10000000000000001e-36;let pt=wt[0];for(let It=1;It<=wt.length;It++){const Ct=It%wt.length,kt=wt[Ct],re=kt.x-pt.x,ie=kt.y-pt.y,I=re*re+ie*ie,w=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(pt.x),Math.abs(pt.y)),J=xt*w*w;if(I<=J){wt.splice(Ct,1),It--;continue}pt=kt}}et(S),O.forEach(et);const rt=O.length,ot=S;for(let wt=0;wt<rt;wt++){const _t=O[wt];S=S.concat(_t)}function Q(wt,_t,xt){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),wt.clone().addScaledVector(_t,xt)}const at=S.length;function st(wt,_t,xt){let pt,It,Ct;const kt=wt.x-_t.x,re=wt.y-_t.y,ie=xt.x-wt.x,I=xt.y-wt.y,w=kt*kt+re*re,J=kt*I-re*ie;if(Math.abs(J)>Number.EPSILON){const lt=Math.sqrt(w),Et=Math.sqrt(ie*ie+I*I),ft=_t.x-re/lt,jt=_t.y+kt/lt,q=xt.x-I/Et,tt=xt.y+ie/Et,Y=((q-ft)*I-(tt-jt)*ie)/(kt*I-re*ie);pt=ft+kt*Y-wt.x,It=jt+re*Y-wt.y;const X=pt*pt+It*It;if(X<=2)return new Ft(pt,It);Ct=Math.sqrt(X/2)}else{let lt=!1;kt>Number.EPSILON?ie>Number.EPSILON&&(lt=!0):kt<-Number.EPSILON?ie<-Number.EPSILON&&(lt=!0):Math.sign(re)===Math.sign(I)&&(lt=!0),lt?(pt=-re,It=kt,Ct=Math.sqrt(w)):(pt=kt,It=re,Ct=Math.sqrt(w/2))}return new Ft(pt/Ct,It/Ct)}const Dt=[];for(let wt=0,_t=ot.length,xt=_t-1,pt=wt+1;wt<_t;wt++,xt++,pt++)xt===_t&&(xt=0),pt===_t&&(pt=0),Dt[wt]=st(ot[wt],ot[xt],ot[pt]);const z=[];let ct,Mt=Dt.concat();for(let wt=0,_t=rt;wt<_t;wt++){const xt=O[wt];ct=[];for(let pt=0,It=xt.length,Ct=It-1,kt=pt+1;pt<It;pt++,Ct++,kt++)Ct===It&&(Ct=0),kt===It&&(kt=0),ct[pt]=st(xt[pt],xt[Ct],xt[kt]);z.push(ct),Mt=Mt.concat(ct)}let Xt;if(m===0)Xt=bo.triangulateShape(ot,O);else{const wt=[],_t=[];for(let xt=0;xt<m;xt++){const pt=xt/m,It=d*Math.cos(pt*Math.PI/2),Ct=g*Math.sin(pt*Math.PI/2)+x;for(let kt=0,re=ot.length;kt<re;kt++){const ie=Q(ot[kt],Dt[kt],Ct);Lt(ie.x,ie.y,-It),pt===0&&wt.push(ie)}for(let kt=0,re=rt;kt<re;kt++){const ie=O[kt];ct=z[kt];const I=[];for(let w=0,J=ie.length;w<J;w++){const lt=Q(ie[w],ct[w],Ct);Lt(lt.x,lt.y,-It),pt===0&&I.push(lt)}pt===0&&_t.push(I)}}Xt=bo.triangulateShape(wt,_t)}const Bt=Xt.length,Ot=g+x;for(let wt=0;wt<at;wt++){const _t=f?Q(S[wt],Mt[wt],Ot):S[wt];v?(L.copy(A.normals[0]).multiplyScalar(_t.x),P.copy(A.binormals[0]).multiplyScalar(_t.y),N.copy(M[0]).add(L).add(P),Lt(N.x,N.y,N.z)):Lt(_t.x,_t.y,0)}for(let wt=1;wt<=u;wt++)for(let _t=0;_t<at;_t++){const xt=f?Q(S[_t],Mt[_t],Ot):S[_t];v?(L.copy(A.normals[wt]).multiplyScalar(xt.x),P.copy(A.binormals[wt]).multiplyScalar(xt.y),N.copy(M[wt]).add(L).add(P),Lt(N.x,N.y,N.z)):Lt(xt.x,xt.y,h/u*wt)}for(let wt=m-1;wt>=0;wt--){const _t=wt/m,xt=d*Math.cos(_t*Math.PI/2),pt=g*Math.sin(_t*Math.PI/2)+x;for(let It=0,Ct=ot.length;It<Ct;It++){const kt=Q(ot[It],Dt[It],pt);Lt(kt.x,kt.y,h+xt)}for(let It=0,Ct=O.length;It<Ct;It++){const kt=O[It];ct=z[It];for(let re=0,ie=kt.length;re<ie;re++){const I=Q(kt[re],ct[re],pt);v?Lt(I.x,I.y+M[u-1].y,M[u-1].x+xt):Lt(I.x,I.y,h+xt)}}}j(),ut();function j(){const wt=s.length/3;if(f){let _t=0,xt=at*_t;for(let pt=0;pt<Bt;pt++){const It=Xt[pt];Ht(It[2]+xt,It[1]+xt,It[0]+xt)}_t=u+m*2,xt=at*_t;for(let pt=0;pt<Bt;pt++){const It=Xt[pt];Ht(It[0]+xt,It[1]+xt,It[2]+xt)}}else{for(let _t=0;_t<Bt;_t++){const xt=Xt[_t];Ht(xt[2],xt[1],xt[0])}for(let _t=0;_t<Bt;_t++){const xt=Xt[_t];Ht(xt[0]+at*u,xt[1]+at*u,xt[2]+at*u)}}n.addGroup(wt,s.length/3-wt,0)}function ut(){const wt=s.length/3;let _t=0;yt(ot,_t),_t+=ot.length;for(let xt=0,pt=O.length;xt<pt;xt++){const It=O[xt];yt(It,_t),_t+=It.length}n.addGroup(wt,s.length/3-wt,1)}function yt(wt,_t){let xt=wt.length;for(;--xt>=0;){const pt=xt;let It=xt-1;It<0&&(It=wt.length-1);for(let Ct=0,kt=u+m*2;Ct<kt;Ct++){const re=at*Ct,ie=at*(Ct+1),I=_t+pt+re,w=_t+It+re,J=_t+It+ie,lt=_t+pt+ie;ne(I,w,J,lt)}}}function Lt(wt,_t,xt){c.push(wt),c.push(_t),c.push(xt)}function Ht(wt,_t,xt){me(wt),me(_t),me(xt);const pt=s.length/3,It=y.generateTopUV(n,s,pt-3,pt-2,pt-1);B(It[0]),B(It[1]),B(It[2])}function ne(wt,_t,xt,pt){me(wt),me(_t),me(pt),me(_t),me(xt),me(pt);const It=s.length/3,Ct=y.generateSideWallUV(n,s,It-6,It-3,It-2,It-1);B(Ct[0]),B(Ct[1]),B(Ct[3]),B(Ct[1]),B(Ct[2]),B(Ct[3])}function me(wt){s.push(c[wt*3+0]),s.push(c[wt*3+1]),s.push(c[wt*3+2])}function B(wt){o.push(wt.x),o.push(wt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return em(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gl[s.type]().fromJSON(s)),new qa(n,t.options)}}const tm={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Ft(o,r),new Ft(a,c),new Ft(l,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Ft(r,1-c),new Ft(l,1-h),new Ft(f,1-g),new Ft(x,1-p)]:[new Ft(a,1-c),new Ft(u,1-h),new Ft(d,1-g),new Ft(m,1-p)]}};function em(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ii extends xu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ii(t.radius,t.detail)}}class Rn extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const y=p*f-r;for(let M=0;M<l;M++){const v=M*h-o;g.push(v,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const M=y+l*p,v=y+l*(p+1),A=y+1+l*(p+1),P=y+1+l*p;d.push(M,v,P),d.push(v,A,P)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}class $a extends He{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new F,g=new Ft;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=o+m/n*r;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,M=y,v=y+n+1,A=y+n+2,P=y+1;a.push(M,v,P),a.push(v,A,P)}}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Jt extends He{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new F,f=new F,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const P=A/e;h.x=-t*Math.cos(s+P*o)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(s+P*o)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(P+v,1-M),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=u[p][y+1],v=u[p][y],A=u[p+1][y],P=u[p+1][y+1];(p!==0||r>0)&&d.push(M,v,P),(p!==n-1||c<Math.PI)&&d.push(v,A,P)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class on extends He{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new F,h=new F,f=new F;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*o,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;r.push(x,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vn extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class za extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nm extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class im extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ya extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sm extends Ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fc=new ye,Th=new F,Ah=new F;class df{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mu,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ch=new ye,ir=new F,Oc=new F;class om extends df{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),Oc.copy(n.position),Oc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oc),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,n.coordinateSystem,n.reversedDepth)}}class Sr extends Ya{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new om}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pf extends K0{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rm extends df{constructor(){super(new pf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class am extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new rm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cm extends Ya{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class lm extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Rh(i,t,e,n){const s=um(n);switch(e){case O0:return i*t;case au:return i*t/s.components*s.byteLength;case cu:return i*t/s.components*s.byteLength;case G0:return i*t*2/s.components*s.byteLength;case lu:return i*t*2/s.components*s.byteLength;case B0:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case uu:return i*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Il:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(i){switch(i){case Ci:case z0:return{byteLength:1,components:1};case gr:case N0:case Cr:return{byteLength:2,components:1};case ou:case ru:return{byteLength:2,components:4};case Vs:case su:case bi:return{byteLength:4,components:1};case k0:case F0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nu);function mf(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function hm(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,ug=`struct PhysicalMaterial {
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
}`,hg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,_1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`uniform float scale;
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,C1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,P1=`#define MATCAP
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
}`,L1=`#define NORMAL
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
}`,D1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,U1=`#define PHONG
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
}`,z1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,k1=`#define TOON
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
}`,F1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:wm,beginnormal_vertex:bm,bsdfs:Sm,iridescence_fragment:Em,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Im,color_vertex:Um,common:zm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:km,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:Gm,colorspace_fragment:Hm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:sg,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:Km,fog_fragment:Jm,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:og,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:cg,lights_physical_fragment:lg,lights_physical_pars_fragment:ug,lights_fragment_begin:hg,lights_fragment_maps:fg,lights_fragment_end:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:yg,map_particle_pars_fragment:Mg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Sg,morphcolor_vertex:Eg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Pg,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ig,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:Gg,project_vertex:Hg,dithering_fragment:Vg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Kg,skinbase_vertex:Jg,skinning_pars_vertex:jg,skinning_vertex:Qg,skinnormal_vertex:t1,specularmap_fragment:e1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:s1,transmission_fragment:o1,transmission_pars_fragment:r1,uv_pars_fragment:a1,uv_pars_vertex:c1,uv_vertex:l1,worldpos_vertex:u1,background_vert:h1,background_frag:f1,backgroundCube_vert:d1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:x1,depth_frag:v1,distanceRGBA_vert:_1,distanceRGBA_frag:y1,equirect_vert:M1,equirect_frag:w1,linedashed_vert:b1,linedashed_frag:S1,meshbasic_vert:E1,meshbasic_frag:T1,meshlambert_vert:A1,meshlambert_frag:C1,meshmatcap_vert:R1,meshmatcap_frag:P1,meshnormal_vert:L1,meshnormal_frag:D1,meshphong_vert:I1,meshphong_frag:U1,meshphysical_vert:z1,meshphysical_frag:N1,meshtoon_vert:k1,meshtoon_frag:F1,points_vert:O1,points_frag:B1,shadow_vert:G1,shadow_frag:H1,sprite_vert:V1,sprite_frag:W1},Vt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},vi={basic:{uniforms:Un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new zt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Un([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Un([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new zt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Un([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Un([Vt.points,Vt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Un([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Un([Vt.common,Vt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Un([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Un([Vt.sprite,Vt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Un([Vt.common,Vt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Un([Vt.lights,Vt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};vi.physical={uniforms:Un([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const ha={r:0,b:0,g:0},Es=new Dn,X1=new ye;function q1(i,t,e,n,s,o,r){const a=new zt(0);let c=o===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const A=g(M);A===null?p(a,c):A&&A.isColor&&(p(A,1),v=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Xa)?(u===void 0&&(u=new ht(new nn(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:zo(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Es.copy(v.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(Es)),u.material.toneMapped=be.getTransfer(A.colorSpace)!==Re,(h!==A||f!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ht(new Rn(2,2),new Ri({name:"BackgroundMaterial",uniforms:zo(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=be.getTransfer(A.colorSpace)!==Re,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(ha,Z0(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,v,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:y}}function $1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(S,O,Z,et,rt){let ot=!1;const Q=h(et,Z,O);o!==Q&&(o=Q,l(o.object)),ot=d(S,et,Z,rt),ot&&g(S,et,Z,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(ot||r)&&(r=!1,v(S,O,Z,et),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,O,Z){const et=Z.wireframe===!0;let rt=n[S.id];rt===void 0&&(rt={},n[S.id]=rt);let ot=rt[O.id];ot===void 0&&(ot={},rt[O.id]=ot);let Q=ot[et];return Q===void 0&&(Q=f(c()),ot[et]=Q),Q}function f(S){const O=[],Z=[],et=[];for(let rt=0;rt<e;rt++)O[rt]=0,Z[rt]=0,et[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:et,object:S,attributes:{},index:null}}function d(S,O,Z,et){const rt=o.attributes,ot=O.attributes;let Q=0;const at=Z.getAttributes();for(const st in at)if(at[st].location>=0){const z=rt[st];let ct=ot[st];if(ct===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),z===void 0||z.attribute!==ct||ct&&z.data!==ct.data)return!0;Q++}return o.attributesNum!==Q||o.index!==et}function g(S,O,Z,et){const rt={},ot=O.attributes;let Q=0;const at=Z.getAttributes();for(const st in at)if(at[st].location>=0){let z=ot[st];z===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(z=S.instanceColor));const ct={};ct.attribute=z,z&&z.data&&(ct.data=z.data),rt[st]=ct,Q++}o.attributes=rt,o.attributesNum=Q,o.index=et}function x(){const S=o.newAttributes;for(let O=0,Z=S.length;O<Z;O++)S[O]=0}function m(S){p(S,0)}function p(S,O){const Z=o.newAttributes,et=o.enabledAttributes,rt=o.attributeDivisors;Z[S]=1,et[S]===0&&(i.enableVertexAttribArray(S),et[S]=1),rt[S]!==O&&(i.vertexAttribDivisor(S,O),rt[S]=O)}function y(){const S=o.newAttributes,O=o.enabledAttributes;for(let Z=0,et=O.length;Z<et;Z++)O[Z]!==S[Z]&&(i.disableVertexAttribArray(Z),O[Z]=0)}function M(S,O,Z,et,rt,ot,Q){Q===!0?i.vertexAttribIPointer(S,O,Z,rt,ot):i.vertexAttribPointer(S,O,Z,et,rt,ot)}function v(S,O,Z,et){x();const rt=et.attributes,ot=Z.getAttributes(),Q=O.defaultAttributeValues;for(const at in ot){const st=ot[at];if(st.location>=0){let Dt=rt[at];if(Dt===void 0&&(at==="instanceMatrix"&&S.instanceMatrix&&(Dt=S.instanceMatrix),at==="instanceColor"&&S.instanceColor&&(Dt=S.instanceColor)),Dt!==void 0){const z=Dt.normalized,ct=Dt.itemSize,Mt=t.get(Dt);if(Mt===void 0)continue;const Xt=Mt.buffer,Bt=Mt.type,Ot=Mt.bytesPerElement,j=Bt===i.INT||Bt===i.UNSIGNED_INT||Dt.gpuType===su;if(Dt.isInterleavedBufferAttribute){const ut=Dt.data,yt=ut.stride,Lt=Dt.offset;if(ut.isInstancedInterleavedBuffer){for(let Ht=0;Ht<st.locationSize;Ht++)p(st.location+Ht,ut.meshPerAttribute);S.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ht=0;Ht<st.locationSize;Ht++)m(st.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Ht=0;Ht<st.locationSize;Ht++)M(st.location+Ht,ct/st.locationSize,Bt,z,yt*Ot,(Lt+ct/st.locationSize*Ht)*Ot,j)}else{if(Dt.isInstancedBufferAttribute){for(let ut=0;ut<st.locationSize;ut++)p(st.location+ut,Dt.meshPerAttribute);S.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let ut=0;ut<st.locationSize;ut++)m(st.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let ut=0;ut<st.locationSize;ut++)M(st.location+ut,ct/st.locationSize,Bt,z,ct*Ot,ct/st.locationSize*ut*Ot,j)}}else if(Q!==void 0){const z=Q[at];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(st.location,z);break;case 3:i.vertexAttrib3fv(st.location,z);break;case 4:i.vertexAttrib4fv(st.location,z);break;default:i.vertexAttrib1fv(st.location,z)}}}}y()}function A(){N();for(const S in n){const O=n[S];for(const Z in O){const et=O[Z];for(const rt in et)u(et[rt].object),delete et[rt];delete O[Z]}delete n[S]}}function P(S){if(n[S.id]===void 0)return;const O=n[S.id];for(const Z in O){const et=O[Z];for(const rt in et)u(et[rt].object),delete et[rt];delete O[Z]}delete n[S.id]}function L(S){for(const O in n){const Z=n[O];if(Z[S.id]===void 0)continue;const et=Z[S.id];for(const rt in et)u(et[rt].object),delete et[rt];delete Z[S.id]}}function N(){E(),r=!0,o!==s&&(o=s,l(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Y1(i,t,e){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Z1(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==pi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const N=L===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ci&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==bi&&!N)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:P}}function K1(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ls,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||o&&!m)o?u(null):l();else{const y=o?0:n,M=y*4;let v=p.clippingState||null;c.value=v,v=u(g,f,M,d);for(let A=0;A!==M;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)r.copy(h[M]).applyMatrix4(y,a),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function J1(i){let t=new WeakMap;function e(r,a){return a===Aa?r.mapping=Lo:a===al&&(r.mapping=Do),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Aa||a===al)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new dp(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const So=4,Ph=[.125,.215,.35,.446,.526,.582],Us=20,Bc=new pf,Lh=new zt;let Gc=null,Hc=0,Vc=0,Wc=!1;const Ds=(1+Math.sqrt(5))/2,Mo=1/Ds,Dh=[new F(-Ds,Mo,0),new F(Ds,Mo,0),new F(-Mo,0,Ds),new F(Mo,0,Ds),new F(0,Ds,-Mo),new F(0,Ds,Mo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],j1=new F;class Wl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=j1}=o;Gc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gc,Hc,Vc),this._renderer.xr.enabled=Wc,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lo||t.mapping===Do?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Cr,format:pi,colorSpace:Uo,depthBuffer:!1},s=Ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q1(o)),this._blurMaterial=tx(o,t,e)}return s}_compileMaterial(t){const e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,Bc)}_sceneToCubeUV(t,e,n,s,o){const c=new qn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Lh),h.toneMapping=ds,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const x=new fn({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),m=new ht(new nn,x);let p=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Lh),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[M],o.y,o.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[M],o.z)):(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[M]));const A=this._cubeSize;fa(s,v*A,M>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Lo||t.mapping===Do;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ht(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;fa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Bc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Dh[(s-o-1)%Dh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ht(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Us-1),x=o/g,m=isFinite(o)?1+Math.floor(u*x):Us;m>Us&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);const p=[];let y=0;for(let L=0;L<Us;++L){const N=L/x,E=Math.exp(-N*N/2);p.push(E),L===0?y+=E:L<m&&(y+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const v=this._sizeLods[s],A=3*v*(s>M-So?s-M+So:0),P=4*(this._cubeSize-v);fa(e,A,P,3*v,2*v),c.setRenderTarget(e),c.render(h,Bc)}}function Q1(i){const t=[],e=[],n=[];let s=i;const o=i-So+1+Ph.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-So?c=Ph[r-i+So-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let P=0;P<d;P++){const L=P%3*2/3-1,N=P>2?0:-1,E=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];y.set(E,x*g*P),M.set(f,m*g*P);const S=[P,P,P,P,P,P];v.set(S,p*g*P)}const A=new He;A.setAttribute("position",new We(y,x)),A.setAttribute("uv",new We(M,m)),A.setAttribute("faceIndex",new We(v,p)),t.push(A),s>So&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ih(i,t,e){const n=new Ws(i,t,e);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tx(i,t,e){const n=new Float32Array(Us),s=new F(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Uh(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function zh(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function ex(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Aa||c===al,u=c===Lo||c===Do;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Wl(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Wl(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function nx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ix(i,t,e,n){const s={},o=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let M=0,v=y.length;M<v;M+=3){const A=y[M+0],P=y[M+1],L=y[M+2];f.push(A,P,P,L,L,A)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const A=M+0,P=M+1,L=M+2;f.push(A,P,P,L,L,A)}}else return;const m=new(V0(f)?Y0:$0)(f,1);m.version=x;const p=o.get(h);p&&t.remove(p),o.set(h,m)}function u(h){const f=o.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function sx(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,o,f*r),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,o,f*r,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/r,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ox(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rx(i,t,e){const n=new WeakMap,s=new De;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const L=new Float32Array(A*P*4*h),N=new W0(L,A,P,h);N.type=bi,N.needsUpdate=!0;const E=v*4;for(let O=0;O<h;O++){const Z=p[O],et=y[O],rt=M[O],ot=A*P*4*O;for(let Q=0;Q<Z.count;Q++){const at=Q*E;g===!0&&(s.fromBufferAttribute(Z,Q),L[ot+at+0]=s.x,L[ot+at+1]=s.y,L[ot+at+2]=s.z,L[ot+at+3]=0),x===!0&&(s.fromBufferAttribute(et,Q),L[ot+at+4]=s.x,L[ot+at+5]=s.y,L[ot+at+6]=s.z,L[ot+at+7]=0),m===!0&&(s.fromBufferAttribute(rt,Q),L[ot+at+8]=s.x,L[ot+at+9]=s.y,L[ot+at+10]=s.z,L[ot+at+11]=rt.itemSize===4?s.w:1)}}f={count:h,texture:N,size:new Ft(A,P)},n.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function ax(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const gf=new Pn,Nh=new ef(1,1),xf=new W0,vf=new Kd,_f=new J0,kh=[],Fh=[],Oh=new Float32Array(16),Bh=new Float32Array(9),Gh=new Float32Array(4);function Go(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=kh[s];if(o===void 0&&(o=new Float32Array(s),kh[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function fx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Gh.set(n),i.uniformMatrix2fv(this.addr,!1,Gh),an(e,n)}}function dx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),an(e,n)}}function px(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),an(e,n)}}function mx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function vx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function _x(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function bx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=H0,o=Nh):o=gf,e.setTexture2D(t||o,s)}function Sx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vf,s)}function Ex(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_f,s)}function Tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xf,s)}function Ax(i){switch(i){case 5126:return cx;case 35664:return lx;case 35665:return ux;case 35666:return hx;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return _x;case 36294:return yx;case 36295:return Mx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}function Cx(i,t){i.uniform1fv(this.addr,t)}function Rx(i,t){const e=Go(t,this.size,2);i.uniform2fv(this.addr,e)}function Px(i,t){const e=Go(t,this.size,3);i.uniform3fv(this.addr,e)}function Lx(i,t){const e=Go(t,this.size,4);i.uniform4fv(this.addr,e)}function Dx(i,t){const e=Go(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ix(i,t){const e=Go(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ux(i,t){const e=Go(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zx(i,t){i.uniform1iv(this.addr,t)}function Nx(i,t){i.uniform2iv(this.addr,t)}function kx(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function Gx(i,t){i.uniform3uiv(this.addr,t)}function Hx(i,t){i.uniform4uiv(this.addr,t)}function Vx(i,t,e){const n=this.cache,s=t.length,o=Za(e,s);rn(n,o)||(i.uniform1iv(this.addr,o),an(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||gf,o[r])}function Wx(i,t,e){const n=this.cache,s=t.length,o=Za(e,s);rn(n,o)||(i.uniform1iv(this.addr,o),an(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||vf,o[r])}function Xx(i,t,e){const n=this.cache,s=t.length,o=Za(e,s);rn(n,o)||(i.uniform1iv(this.addr,o),an(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||_f,o[r])}function qx(i,t,e){const n=this.cache,s=t.length,o=Za(e,s);rn(n,o)||(i.uniform1iv(this.addr,o),an(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||xf,o[r])}function $x(i){switch(i){case 5126:return Cx;case 35664:return Rx;case 35665:return Px;case 35666:return Lx;case 35674:return Dx;case 35675:return Ix;case 35676:return Ux;case 5124:case 35670:return zx;case 35667:case 35671:return Nx;case 35668:case 35672:return kx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return Gx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}class Yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}}class Zx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}}class Kx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Xc=/(\w+)(\])?(\[|\.)?/g;function Hh(i,t){i.seq.push(t),i.map[t.id]=t}function Jx(i,t,e){const n=i.name,s=n.length;for(Xc.lastIndex=0;;){const o=Xc.exec(n),r=Xc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Hh(e,l===void 0?new Yx(a,i,t):new Zx(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Kx(a),Hh(e,h)),e=h}}}class wa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Jx(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jx=37297;let Qx=0;function tv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Wh=new ge;function ev(i){be._getMatrix(Wh,be.workingColorSpace,i);const t=`mat3( ${Wh.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+tv(i.getShaderSource(t),a)}else return o}function nv(i,t){const e=ev(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iv(i,t){let e;switch(t){case Ed:e="Linear";break;case Td:e="Reinhard";break;case Ad:e="Cineon";break;case I0:e="ACESFilmic";break;case Rd:e="AgX";break;case Pd:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new F;function sv(){be.getLuminanceCoefficients(da);const i=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function rv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function av(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ar(i){return i!==""}function qh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(cv,uv)}const lv=new Map;function uv(i,t){let e=xe[t];if(e===void 0){const n=lv.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(hv,fv)}function fv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===L0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===D0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function pv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lo:case Do:t="ENVMAP_TYPE_CUBE";break;case Xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Do&&(t="ENVMAP_MODE_REFRACTION"),t}function gv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case iu:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case Sd:t="ENVMAP_BLENDING_ADD";break}return t}function xv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=dv(e),l=pv(e),u=mv(e),h=gv(e),f=xv(e),d=ov(e),g=rv(o),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(m=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?xe.tonemapping_pars_fragment:"",e.toneMapping!==ds?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),r=Xl(r),r=qh(r,e),r=$h(r,e),a=Xl(a),a=qh(a,e),a=$h(a,e),r=Yh(r),a=Yh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+r,v=y+p+a,A=Vh(s,s.VERTEX_SHADER,M),P=Vh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(O){if(i.debug.checkShaderErrors){const Z=s.getProgramInfoLog(x)||"",et=s.getShaderInfoLog(A)||"",rt=s.getShaderInfoLog(P)||"",ot=Z.trim(),Q=et.trim(),at=rt.trim();let st=!0,Dt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,P);else{const z=Xh(s,A,"vertex"),ct=Xh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ot+`
`+z+`
`+ct)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(Q===""||at==="")&&(Dt=!1);Dt&&(O.diagnostics={runnable:st,programLog:ot,vertexShader:{log:Q,prefix:m},fragmentShader:{log:at,prefix:p}})}s.deleteShader(A),s.deleteShader(P),N=new wa(s,x),E=av(s,x)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,jx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=P,this}let _v=0;class yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Mv(t),e.set(t,n)),n}}class Mv{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}}function wv(i,t,e,n,s,o,r){const a=new X0,c=new yv,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,O,Z,et){const rt=Z.fog,ot=et.geometry,Q=E.isMeshStandardMaterial?Z.environment:null,at=(E.isMeshStandardMaterial?e:t).get(E.envMap||Q),st=at&&at.mapping===Xa?at.image.height:null,Dt=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const z=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ct=z!==void 0?z.length:0;let Mt=0;ot.morphAttributes.position!==void 0&&(Mt=1),ot.morphAttributes.normal!==void 0&&(Mt=2),ot.morphAttributes.color!==void 0&&(Mt=3);let Xt,Bt,Ot,j;if(Dt){const we=vi[Dt];Xt=we.vertexShader,Bt=we.fragmentShader}else Xt=E.vertexShader,Bt=E.fragmentShader,c.update(E),Ot=c.getVertexShaderID(E),j=c.getFragmentShaderID(E);const ut=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Lt=et.isInstancedMesh===!0,Ht=et.isBatchedMesh===!0,ne=!!E.map,me=!!E.matcap,B=!!at,wt=!!E.aoMap,_t=!!E.lightMap,xt=!!E.bumpMap,pt=!!E.normalMap,It=!!E.displacementMap,Ct=!!E.emissiveMap,kt=!!E.metalnessMap,re=!!E.roughnessMap,ie=E.anisotropy>0,I=E.clearcoat>0,w=E.dispersion>0,J=E.iridescence>0,lt=E.sheen>0,Et=E.transmission>0,ft=ie&&!!E.anisotropyMap,jt=I&&!!E.clearcoatMap,q=I&&!!E.clearcoatNormalMap,tt=I&&!!E.clearcoatRoughnessMap,Y=J&&!!E.iridescenceMap,X=J&&!!E.iridescenceThicknessMap,K=lt&&!!E.sheenColorMap,dt=lt&&!!E.sheenRoughnessMap,St=!!E.specularMap,vt=!!E.specularColorMap,Zt=!!E.specularIntensityMap,G=Et&&!!E.transmissionMap,bt=Et&&!!E.thicknessMap,At=!!E.gradientMap,Kt=!!E.alphaMap,Rt=E.alphaTest>0,Tt=!!E.alphaHash,te=!!E.extensions;let he=ds;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(he=i.toneMapping);const Ce={shaderID:Dt,shaderType:E.type,shaderName:E.name,vertexShader:Xt,fragmentShader:Bt,defines:E.defines,customVertexShaderID:Ot,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ht,batchingColor:Ht&&et._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&et.instanceColor!==null,instancingMorph:Lt&&et.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Uo,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:me,envMap:B,envMapMode:B&&at.mapping,envMapCubeUVHeight:st,aoMap:wt,lightMap:_t,bumpMap:xt,normalMap:pt,displacementMap:f&&It,emissiveMap:Ct,normalMapObjectSpace:pt&&E.normalMapType===Ud,normalMapTangentSpace:pt&&E.normalMapType===hu,metalnessMap:kt,roughnessMap:re,anisotropy:ie,anisotropyMap:ft,clearcoat:I,clearcoatMap:jt,clearcoatNormalMap:q,clearcoatRoughnessMap:tt,dispersion:w,iridescence:J,iridescenceMap:Y,iridescenceThicknessMap:X,sheen:lt,sheenColorMap:K,sheenRoughnessMap:dt,specularMap:St,specularColorMap:vt,specularIntensityMap:Zt,transmission:Et,transmissionMap:G,thicknessMap:bt,gradientMap:At,opaque:E.transparent===!1&&E.blending===To&&E.alphaToCoverage===!1,alphaMap:Kt,alphaTest:Rt,alphaHash:Tt,combine:E.combine,mapUv:ne&&x(E.map.channel),aoMapUv:wt&&x(E.aoMap.channel),lightMapUv:_t&&x(E.lightMap.channel),bumpMapUv:xt&&x(E.bumpMap.channel),normalMapUv:pt&&x(E.normalMap.channel),displacementMapUv:It&&x(E.displacementMap.channel),emissiveMapUv:Ct&&x(E.emissiveMap.channel),metalnessMapUv:kt&&x(E.metalnessMap.channel),roughnessMapUv:re&&x(E.roughnessMap.channel),anisotropyMapUv:ft&&x(E.anisotropyMap.channel),clearcoatMapUv:jt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:q&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:K&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(E.sheenRoughnessMap.channel),specularMapUv:St&&x(E.specularMap.channel),specularColorMapUv:vt&&x(E.specularColorMap.channel),specularIntensityMapUv:Zt&&x(E.specularIntensityMap.channel),transmissionMapUv:G&&x(E.transmissionMap.channel),thicknessMapUv:bt&&x(E.thicknessMap.channel),alphaMapUv:Kt&&x(E.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(pt||ie),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ot.attributes.uv&&(ne||Kt),fog:!!rt,useFog:E.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:et.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&be.getTransfer(E.map.colorSpace)===Re,decodeVideoTextureEmissive:Ct&&E.emissiveMap.isVideoTexture===!0&&be.getTransfer(E.emissiveMap.colorSpace)===Re,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ke,flipSided:E.side===kn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:te&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&E.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const O in E.defines)S.push(O),S.push(E.defines[O]);return E.isRawShaderMaterial===!1&&(y(S,E),M(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const S=g[E.type];let O;if(S){const Z=vi[S];O=lp.clone(Z.uniforms)}else O=E.uniforms;return O}function A(E,S){let O;for(let Z=0,et=u.length;Z<et;Z++){const rt=u[Z];if(rt.cacheKey===S){O=rt,++O.usedTimes;break}}return O===void 0&&(O=new vv(i,S,E,o),u.push(O)),O}function P(E){if(--E.usedTimes===0){const S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function L(E){c.remove(E)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:P,releaseShaderCache:L,programs:u,dispose:N}}function bv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,f,d,g,x,m){const p=r(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,x,m){const p=r(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||Sv),n.length>1&&n.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function Ev(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Jh,i.set(n,[r])):s>=o.length?(r=new Jh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new zt};break;case"SpotLight":e={position:new F,direction:new F,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Av(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cv=0;function Rv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pv(i){const t=new Tv,e=Av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const s=new F,o=new ye,r=new ye;function a(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,M=0,v=0,A=0,P=0,L=0;l.sort(Rv);for(let E=0,S=l.length;E<S;E++){const O=l[E],Z=O.color,et=O.intensity,rt=O.distance,ot=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=Z.r*et,h+=Z.g*et,f+=Z.b*et;else if(O.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(O.sh.coefficients[Q],et);L++}else if(O.isDirectionalLight){const Q=t.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const at=O.shadow,st=e.get(O);st.shadowIntensity=at.intensity,st.shadowBias=at.bias,st.shadowNormalBias=at.normalBias,st.shadowRadius=at.radius,st.shadowMapSize=at.mapSize,n.directionalShadow[d]=st,n.directionalShadowMap[d]=ot,n.directionalShadowMatrix[d]=O.shadow.matrix,y++}n.directional[d]=Q,d++}else if(O.isSpotLight){const Q=t.get(O);Q.position.setFromMatrixPosition(O.matrixWorld),Q.color.copy(Z).multiplyScalar(et),Q.distance=rt,Q.coneCos=Math.cos(O.angle),Q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Q.decay=O.decay,n.spot[x]=Q;const at=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,at.updateMatrices(O),O.castShadow&&P++),n.spotLightMatrix[x]=at.matrix,O.castShadow){const st=e.get(O);st.shadowIntensity=at.intensity,st.shadowBias=at.bias,st.shadowNormalBias=at.normalBias,st.shadowRadius=at.radius,st.shadowMapSize=at.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=ot,v++}x++}else if(O.isRectAreaLight){const Q=t.get(O);Q.color.copy(Z).multiplyScalar(et),Q.halfWidth.set(O.width*.5,0,0),Q.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=Q,m++}else if(O.isPointLight){const Q=t.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),Q.distance=O.distance,Q.decay=O.decay,O.castShadow){const at=O.shadow,st=e.get(O);st.shadowIntensity=at.intensity,st.shadowBias=at.bias,st.shadowNormalBias=at.normalBias,st.shadowRadius=at.radius,st.shadowMapSize=at.mapSize,st.shadowCameraNear=at.camera.near,st.shadowCameraFar=at.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=O.shadow.matrix,M++}n.point[g]=Q,g++}else if(O.isHemisphereLight){const Q=t.get(O);Q.skyColor.copy(O.color).multiplyScalar(et),Q.groundColor.copy(O.groundColor).multiplyScalar(et),n.hemi[p]=Q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const N=n.hash;(N.directionalLength!==d||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==y||N.numPointShadows!==M||N.numSpotShadows!==v||N.numSpotMaps!==A||N.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,N.directionalLength=d,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=y,N.numPointShadows=M,N.numSpotShadows=v,N.numSpotMaps=A,N.numLightProbes=L,n.version=Cv++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function jh(i){const t=new Pv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Lv(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new jh(i),t.set(s,[a])):o>=r.length?(a=new jh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Uv(i,t,e){let n=new mu;const s=new Ft,o=new Ft,r=new De,a=new nm({depthPacking:Id}),c=new im,l={},u=e.maxTextureSize,h={[Xi]:kn,[kn]:Xi,[ke]:ke},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Dv,fragmentShader:Iv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new He;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L0;let p=this.type;this.render=function(P,L,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(fs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const et=p!==Gi&&this.type===Gi,rt=p===Gi&&this.type!==Gi;for(let ot=0,Q=P.length;ot<Q;ot++){const at=P[ot],st=at.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);const Dt=st.getFrameExtents();if(s.multiply(Dt),o.copy(st.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/Dt.x),s.x=o.x*Dt.x,st.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/Dt.y),s.y=o.y*Dt.y,st.mapSize.y=o.y)),st.map===null||et===!0||rt===!0){const ct=this.type!==Gi?{minFilter:Yn,magFilter:Yn}:{};st.map!==null&&st.map.dispose(),st.map=new Ws(s.x,s.y,ct),st.map.texture.name=at.name+".shadowMap",st.camera.updateProjectionMatrix()}i.setRenderTarget(st.map),i.clear();const z=st.getViewportCount();for(let ct=0;ct<z;ct++){const Mt=st.getViewport(ct);r.set(o.x*Mt.x,o.y*Mt.y,o.x*Mt.z,o.y*Mt.w),Z.viewport(r),st.updateMatrices(at,ct),n=st.getFrustum(),v(L,N,st.camera,at,this.type)}st.isPointLightShadow!==!0&&this.type===Gi&&y(st,N),st.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,O)};function y(P,L){const N=t.update(x);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ws(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,N,f,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,N,d,x,null)}function M(P,L,N,E){let S=null;const O=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)S=O;else if(S=N.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const Z=S.uuid,et=L.uuid;let rt=l[Z];rt===void 0&&(rt={},l[Z]=rt);let ot=rt[et];ot===void 0&&(ot=S.clone(),rt[et]=ot,L.addEventListener("dispose",A)),S=ot}if(S.visible=L.visible,S.wireframe=L.wireframe,E===Gi?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:h[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const Z=i.properties.get(S);Z.light=N}return S}function v(P,L,N,E,S){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Gi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const et=t.update(P),rt=P.material;if(Array.isArray(rt)){const ot=et.groups;for(let Q=0,at=ot.length;Q<at;Q++){const st=ot[Q],Dt=rt[st.materialIndex];if(Dt&&Dt.visible){const z=M(P,Dt,E,S);P.onBeforeShadow(i,P,L,N,et,z,st),i.renderBufferDirect(N,null,et,z,P,st),P.onAfterShadow(i,P,L,N,et,z,st)}}}else if(rt.visible){const ot=M(P,rt,E,S);P.onBeforeShadow(i,P,L,N,et,ot,null),i.renderBufferDirect(N,null,et,ot,P,null),P.onAfterShadow(i,P,L,N,et,ot,null)}}const Z=P.children;for(let et=0,rt=Z.length;et<rt;et++)v(Z[et],L,N,E,S)}function A(P){P.target.removeEventListener("dispose",A);for(const N in l){const E=l[N],S=P.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const zv={[tl]:el,[nl]:ol,[il]:rl,[Po]:sl,[el]:tl,[ol]:nl,[rl]:il,[sl]:Po};function Nv(i,t){function e(){let G=!1;const bt=new De;let At=null;const Kt=new De(0,0,0,0);return{setMask:function(Rt){At!==Rt&&!G&&(i.colorMask(Rt,Rt,Rt,Rt),At=Rt)},setLocked:function(Rt){G=Rt},setClear:function(Rt,Tt,te,he,Ce){Ce===!0&&(Rt*=he,Tt*=he,te*=he),bt.set(Rt,Tt,te,he),Kt.equals(bt)===!1&&(i.clearColor(Rt,Tt,te,he),Kt.copy(bt))},reset:function(){G=!1,At=null,Kt.set(-1,0,0,0)}}}function n(){let G=!1,bt=!1,At=null,Kt=null,Rt=null;return{setReversed:function(Tt){if(bt!==Tt){const te=t.get("EXT_clip_control");Tt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),bt=Tt;const he=Rt;Rt=null,this.setClear(he)}},getReversed:function(){return bt},setTest:function(Tt){Tt?ut(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Tt){At!==Tt&&!G&&(i.depthMask(Tt),At=Tt)},setFunc:function(Tt){if(bt&&(Tt=zv[Tt]),Kt!==Tt){switch(Tt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Po:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Kt=Tt}},setLocked:function(Tt){G=Tt},setClear:function(Tt){Rt!==Tt&&(bt&&(Tt=1-Tt),i.clearDepth(Tt),Rt=Tt)},reset:function(){G=!1,At=null,Kt=null,Rt=null,bt=!1}}}function s(){let G=!1,bt=null,At=null,Kt=null,Rt=null,Tt=null,te=null,he=null,Ce=null;return{setTest:function(we){G||(we?ut(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(we){bt!==we&&!G&&(i.stencilMask(we),bt=we)},setFunc:function(we,jn,Qn){(At!==we||Kt!==jn||Rt!==Qn)&&(i.stencilFunc(we,jn,Qn),At=we,Kt=jn,Rt=Qn)},setOp:function(we,jn,Qn){(Tt!==we||te!==jn||he!==Qn)&&(i.stencilOp(we,jn,Qn),Tt=we,te=jn,he=Qn)},setLocked:function(we){G=we},setClear:function(we){Ce!==we&&(i.clearStencil(we),Ce=we)},reset:function(){G=!1,bt=null,At=null,Kt=null,Rt=null,Tt=null,te=null,he=null,Ce=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,A=null,P=null,L=new zt(0,0,0),N=0,E=!1,S=null,O=null,Z=null,et=null,rt=null;const ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,at=0;const st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(st)[1]),Q=at>=1):st.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Q=at>=2);let Dt=null,z={};const ct=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),Xt=new De().fromArray(ct),Bt=new De().fromArray(Mt);function Ot(G,bt,At,Kt){const Rt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(G,Tt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<At;te++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Kt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(bt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Tt}const j={};j[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),r.setFunc(Po),xt(!1),pt(Vu),ut(i.CULL_FACE),wt(fs);function ut(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function yt(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Lt(G,bt){return h[G]!==bt?(i.bindFramebuffer(G,bt),h[G]=bt,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=bt),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Ht(G,bt){let At=d,Kt=!1;if(G){At=f.get(bt),At===void 0&&(At=[],f.set(bt,At));const Rt=G.textures;if(At.length!==Rt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,te=Rt.length;Tt<te;Tt++)At[Tt]=i.COLOR_ATTACHMENT0+Tt;At.length=Rt.length,Kt=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Kt=!0);Kt&&i.drawBuffers(At)}function ne(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const me={[Is]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};me[cd]=i.MIN,me[ld]=i.MAX;const B={[ud]:i.ZERO,[hd]:i.ONE,[fd]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(G,bt,At,Kt,Rt,Tt,te,he,Ce,we){if(G===fs){x===!0&&(yt(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),G!==od){if(G!==m||we!==E){if((p!==Is||v!==Is)&&(i.blendEquation(i.FUNC_ADD),p=Is,v=Is),we)switch(G){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,M=null,A=null,P=null,L.set(0,0,0),N=0,m=G,E=we}return}Rt=Rt||bt,Tt=Tt||At,te=te||Kt,(bt!==p||Rt!==v)&&(i.blendEquationSeparate(me[bt],me[Rt]),p=bt,v=Rt),(At!==y||Kt!==M||Tt!==A||te!==P)&&(i.blendFuncSeparate(B[At],B[Kt],B[Tt],B[te]),y=At,M=Kt,A=Tt,P=te),(he.equals(L)===!1||Ce!==N)&&(i.blendColor(he.r,he.g,he.b,Ce),L.copy(he),N=Ce),m=G,E=!1}function _t(G,bt){G.side===ke?yt(i.CULL_FACE):ut(i.CULL_FACE);let At=G.side===kn;bt&&(At=!At),xt(At),G.blending===To&&G.transparent===!1?wt(fs):wt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),o.setMask(G.colorWrite);const Kt=G.stencilWrite;a.setTest(Kt),Kt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ct(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(G){S!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),S=G)}function pt(G){G!==id?(ut(i.CULL_FACE),G!==O&&(G===Vu?i.cullFace(i.BACK):G===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),O=G}function It(G){G!==Z&&(Q&&i.lineWidth(G),Z=G)}function Ct(G,bt,At){G?(ut(i.POLYGON_OFFSET_FILL),(et!==bt||rt!==At)&&(i.polygonOffset(bt,At),et=bt,rt=At)):yt(i.POLYGON_OFFSET_FILL)}function kt(G){G?ut(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function re(G){G===void 0&&(G=i.TEXTURE0+ot-1),Dt!==G&&(i.activeTexture(G),Dt=G)}function ie(G,bt,At){At===void 0&&(Dt===null?At=i.TEXTURE0+ot-1:At=Dt);let Kt=z[At];Kt===void 0&&(Kt={type:void 0,texture:void 0},z[At]=Kt),(Kt.type!==G||Kt.texture!==bt)&&(Dt!==At&&(i.activeTexture(At),Dt=At),i.bindTexture(G,bt||j[G]),Kt.type=G,Kt.texture=bt)}function I(){const G=z[Dt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(G){Xt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Xt.copy(G))}function dt(G){Bt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Bt.copy(G))}function St(G,bt){let At=l.get(bt);At===void 0&&(At=new WeakMap,l.set(bt,At));let Kt=At.get(G);Kt===void 0&&(Kt=i.getUniformBlockIndex(bt,G.name),At.set(G,Kt))}function vt(G,bt){const Kt=l.get(bt).get(G);c.get(bt)!==Kt&&(i.uniformBlockBinding(bt,Kt,G.__bindingPointIndex),c.set(bt,Kt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Dt=null,z={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,A=null,P=null,L=new zt(0,0,0),N=0,E=!1,S=null,O=null,Z=null,et=null,rt=null,Xt.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ut,disable:yt,bindFramebuffer:Lt,drawBuffers:Ht,useProgram:ne,setBlending:wt,setMaterial:_t,setFlipSided:xt,setCullFace:pt,setLineWidth:It,setPolygonOffset:Ct,setScissorTest:kt,activeTexture:re,bindTexture:ie,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:J,texImage2D:Y,texImage3D:X,updateUBOMapping:St,uniformBlockBinding:vt,texStorage2D:q,texStorage3D:tt,texSubImage2D:lt,texSubImage3D:Et,compressedTexSubImage2D:ft,compressedTexSubImage3D:jt,scissor:K,viewport:dt,reset:Zt}}function kv(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return d?new OffscreenCanvas(I,w):Pa("canvas")}function x(I,w,J){let lt=1;const Et=ie(I);if((Et.width>J||Et.height>J)&&(lt=J/Math.max(Et.width,Et.height)),lt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ft=Math.floor(lt*Et.width),jt=Math.floor(lt*Et.height);h===void 0&&(h=g(ft,jt));const q=w?g(ft,jt):h;return q.width=ft,q.height=jt,q.getContext("2d").drawImage(I,0,0,ft,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+ft+"x"+jt+")."),q}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,w,J,lt,Et=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ft=w;if(w===i.RED&&(J===i.FLOAT&&(ft=i.R32F),J===i.HALF_FLOAT&&(ft=i.R16F),J===i.UNSIGNED_BYTE&&(ft=i.R8)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.R8UI),J===i.UNSIGNED_SHORT&&(ft=i.R16UI),J===i.UNSIGNED_INT&&(ft=i.R32UI),J===i.BYTE&&(ft=i.R8I),J===i.SHORT&&(ft=i.R16I),J===i.INT&&(ft=i.R32I)),w===i.RG&&(J===i.FLOAT&&(ft=i.RG32F),J===i.HALF_FLOAT&&(ft=i.RG16F),J===i.UNSIGNED_BYTE&&(ft=i.RG8)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.RG8UI),J===i.UNSIGNED_SHORT&&(ft=i.RG16UI),J===i.UNSIGNED_INT&&(ft=i.RG32UI),J===i.BYTE&&(ft=i.RG8I),J===i.SHORT&&(ft=i.RG16I),J===i.INT&&(ft=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),J===i.UNSIGNED_INT&&(ft=i.RGB32UI),J===i.BYTE&&(ft=i.RGB8I),J===i.SHORT&&(ft=i.RGB16I),J===i.INT&&(ft=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),J===i.UNSIGNED_INT&&(ft=i.RGBA32UI),J===i.BYTE&&(ft=i.RGBA8I),J===i.SHORT&&(ft=i.RGBA16I),J===i.INT&&(ft=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),w===i.RGBA){const jt=Et?Ca:be.getTransfer(lt);J===i.FLOAT&&(ft=i.RGBA32F),J===i.HALF_FLOAT&&(ft=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ft=jt===Re?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(I,w){let J;return I?w===null||w===Vs||w===xr?J=i.DEPTH24_STENCIL8:w===bi?J=i.DEPTH32F_STENCIL8:w===gr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vs||w===xr?J=i.DEPTH_COMPONENT24:w===bi?J=i.DEPTH_COMPONENT32F:w===gr&&(J=i.DEPTH_COMPONENT16),J}function A(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yn&&I.minFilter!==ni?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){const w=I.target;w.removeEventListener("dispose",P),N(w),w.isVideoTexture&&u.delete(w)}function L(I){const w=I.target;w.removeEventListener("dispose",L),S(w)}function N(I){const w=n.get(I);if(w.__webglInit===void 0)return;const J=I.source,lt=f.get(J);if(lt){const Et=lt[w.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&E(I),Object.keys(lt).length===0&&f.delete(J)}n.remove(I)}function E(I){const w=n.get(I);i.deleteTexture(w.__webglTexture);const J=I.source,lt=f.get(J);delete lt[w.__cacheKey],r.memory.textures--}function S(I){const w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(w.__webglFramebuffer[lt]))for(let Et=0;Et<w.__webglFramebuffer[lt].length;Et++)i.deleteFramebuffer(w.__webglFramebuffer[lt][Et]);else i.deleteFramebuffer(w.__webglFramebuffer[lt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[lt])}else{if(Array.isArray(w.__webglFramebuffer))for(let lt=0;lt<w.__webglFramebuffer.length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[lt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let lt=0;lt<w.__webglColorRenderbuffer.length;lt++)w.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[lt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const J=I.textures;for(let lt=0,Et=J.length;lt<Et;lt++){const ft=n.get(J[lt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),r.memory.textures--),n.remove(J[lt])}n.remove(I)}let O=0;function Z(){O=0}function et(){const I=O;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function rt(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ot(I,w){const J=n.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){const lt=I.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(J,I,w);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function Q(I,w){const J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){j(J,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function at(I,w){const J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){j(J,I,w);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function st(I,w){const J=n.get(I);if(I.version>0&&J.__version!==I.version){ut(J,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}const Dt={[Io]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},z={[Yn]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[cc]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},ct={[zd]:i.NEVER,[Gd]:i.ALWAYS,[Nd]:i.LESS,[H0]:i.LEQUAL,[kd]:i.EQUAL,[Bd]:i.GEQUAL,[Fd]:i.GREATER,[Od]:i.NOTEQUAL};function Mt(I,w){if(w.type===bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ni||w.magFilter===cc||w.magFilter===zr||w.magFilter===cs||w.minFilter===ni||w.minFilter===cc||w.minFilter===zr||w.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Dt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Dt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Dt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,z[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,z[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Yn||w.minFilter!==zr&&w.minFilter!==cs||w.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Xt(I,w){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",P));const lt=w.source;let Et=f.get(lt);Et===void 0&&(Et={},f.set(lt,Et));const ft=rt(w);if(ft!==I.__cacheKey){Et[ft]===void 0&&(Et[ft]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),Et[ft].usedTimes++;const jt=Et[I.__cacheKey];jt!==void 0&&(Et[I.__cacheKey].usedTimes--,jt.usedTimes===0&&E(w)),I.__cacheKey=ft,I.__webglTexture=Et[ft].texture}return J}function Bt(I,w,J){return Math.floor(Math.floor(I/J)/w)}function Ot(I,w,J,lt){const ft=I.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,lt,w.data);else{ft.sort((X,K)=>X.start-K.start);let jt=0;for(let X=1;X<ft.length;X++){const K=ft[jt],dt=ft[X],St=K.start+K.count,vt=Bt(dt.start,w.width,4),Zt=Bt(K.start,w.width,4);dt.start<=St+1&&vt===Zt&&Bt(dt.start+dt.count-1,w.width,4)===vt?K.count=Math.max(K.count,dt.start+dt.count-K.start):(++jt,ft[jt]=dt)}ft.length=jt+1;const q=i.getParameter(i.UNPACK_ROW_LENGTH),tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Y=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let X=0,K=ft.length;X<K;X++){const dt=ft[X],St=Math.floor(dt.start/4),vt=Math.ceil(dt.count/4),Zt=St%w.width,G=Math.floor(St/w.width),bt=vt,At=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Zt,G,bt,At,J,lt,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y)}}function j(I,w,J){let lt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=i.TEXTURE_3D);const Et=Xt(I,w),ft=w.source;e.bindTexture(lt,I.__webglTexture,i.TEXTURE0+J);const jt=n.get(ft);if(ft.version!==jt.__version||Et===!0){e.activeTexture(i.TEXTURE0+J);const q=be.getPrimaries(be.workingColorSpace),tt=w.colorSpace===rs?null:be.getPrimaries(w.colorSpace),Y=w.colorSpace===rs||q===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let X=x(w.image,!1,s.maxTextureSize);X=re(w,X);const K=o.convert(w.format,w.colorSpace),dt=o.convert(w.type);let St=M(w.internalFormat,K,dt,w.colorSpace,w.isVideoTexture);Mt(lt,w);let vt;const Zt=w.mipmaps,G=w.isVideoTexture!==!0,bt=jt.__version===void 0||Et===!0,At=ft.dataReady,Kt=A(w,X);if(w.isDepthTexture)St=v(w.format===_r,w.type),bt&&(G?e.texStorage2D(i.TEXTURE_2D,1,St,X.width,X.height):e.texImage2D(i.TEXTURE_2D,0,St,X.width,X.height,0,K,dt,null));else if(w.isDataTexture)if(Zt.length>0){G&&bt&&e.texStorage2D(i.TEXTURE_2D,Kt,St,Zt[0].width,Zt[0].height);for(let Rt=0,Tt=Zt.length;Rt<Tt;Rt++)vt=Zt[Rt],G?At&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,vt.width,vt.height,K,dt,vt.data):e.texImage2D(i.TEXTURE_2D,Rt,St,vt.width,vt.height,0,K,dt,vt.data);w.generateMipmaps=!1}else G?(bt&&e.texStorage2D(i.TEXTURE_2D,Kt,St,X.width,X.height),At&&Ot(w,X,K,dt)):e.texImage2D(i.TEXTURE_2D,0,St,X.width,X.height,0,K,dt,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,St,Zt[0].width,Zt[0].height,X.depth);for(let Rt=0,Tt=Zt.length;Rt<Tt;Rt++)if(vt=Zt[Rt],w.format!==pi)if(K!==null)if(G){if(At)if(w.layerUpdates.size>0){const te=Rh(vt.width,vt.height,w.format,w.type);for(const he of w.layerUpdates){const Ce=vt.data.subarray(he*te/vt.data.BYTES_PER_ELEMENT,(he+1)*te/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,he,vt.width,vt.height,1,K,Ce)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,vt.width,vt.height,X.depth,K,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,St,vt.width,vt.height,X.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,vt.width,vt.height,X.depth,K,dt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,St,vt.width,vt.height,X.depth,0,K,dt,vt.data)}else{G&&bt&&e.texStorage2D(i.TEXTURE_2D,Kt,St,Zt[0].width,Zt[0].height);for(let Rt=0,Tt=Zt.length;Rt<Tt;Rt++)vt=Zt[Rt],w.format!==pi?K!==null?G?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,vt.width,vt.height,K,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,St,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?At&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,vt.width,vt.height,K,dt,vt.data):e.texImage2D(i.TEXTURE_2D,Rt,St,vt.width,vt.height,0,K,dt,vt.data)}else if(w.isDataArrayTexture)if(G){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,St,X.width,X.height,X.depth),At)if(w.layerUpdates.size>0){const Rt=Rh(X.width,X.height,w.format,w.type);for(const Tt of w.layerUpdates){const te=X.data.subarray(Tt*Rt/X.data.BYTES_PER_ELEMENT,(Tt+1)*Rt/X.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,X.width,X.height,1,K,dt,te)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,K,dt,X.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,X.width,X.height,X.depth,0,K,dt,X.data);else if(w.isData3DTexture)G?(bt&&e.texStorage3D(i.TEXTURE_3D,Kt,St,X.width,X.height,X.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,K,dt,X.data)):e.texImage3D(i.TEXTURE_3D,0,St,X.width,X.height,X.depth,0,K,dt,X.data);else if(w.isFramebufferTexture){if(bt)if(G)e.texStorage2D(i.TEXTURE_2D,Kt,St,X.width,X.height);else{let Rt=X.width,Tt=X.height;for(let te=0;te<Kt;te++)e.texImage2D(i.TEXTURE_2D,te,St,Rt,Tt,0,K,dt,null),Rt>>=1,Tt>>=1}}else if(Zt.length>0){if(G&&bt){const Rt=ie(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,St,Rt.width,Rt.height)}for(let Rt=0,Tt=Zt.length;Rt<Tt;Rt++)vt=Zt[Rt],G?At&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,K,dt,vt):e.texImage2D(i.TEXTURE_2D,Rt,St,K,dt,vt);w.generateMipmaps=!1}else if(G){if(bt){const Rt=ie(X);e.texStorage2D(i.TEXTURE_2D,Kt,St,Rt.width,Rt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,dt,X)}else e.texImage2D(i.TEXTURE_2D,0,St,K,dt,X);m(w)&&p(lt),jt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ut(I,w,J){if(w.image.length!==6)return;const lt=Xt(I,w),Et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);const ft=n.get(Et);if(Et.version!==ft.__version||lt===!0){e.activeTexture(i.TEXTURE0+J);const jt=be.getPrimaries(be.workingColorSpace),q=w.colorSpace===rs?null:be.getPrimaries(w.colorSpace),tt=w.colorSpace===rs||jt===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const Y=w.isCompressedTexture||w.image[0].isCompressedTexture,X=w.image[0]&&w.image[0].isDataTexture,K=[];for(let Tt=0;Tt<6;Tt++)!Y&&!X?K[Tt]=x(w.image[Tt],!0,s.maxCubemapSize):K[Tt]=X?w.image[Tt].image:w.image[Tt],K[Tt]=re(w,K[Tt]);const dt=K[0],St=o.convert(w.format,w.colorSpace),vt=o.convert(w.type),Zt=M(w.internalFormat,St,vt,w.colorSpace),G=w.isVideoTexture!==!0,bt=ft.__version===void 0||lt===!0,At=Et.dataReady;let Kt=A(w,dt);Mt(i.TEXTURE_CUBE_MAP,w);let Rt;if(Y){G&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Zt,dt.width,dt.height);for(let Tt=0;Tt<6;Tt++){Rt=K[Tt].mipmaps;for(let te=0;te<Rt.length;te++){const he=Rt[te];w.format!==pi?St!==null?G?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,he.width,he.height,St,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,Zt,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,he.width,he.height,St,vt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,Zt,he.width,he.height,0,St,vt,he.data)}}}else{if(Rt=w.mipmaps,G&&bt){Rt.length>0&&Kt++;const Tt=ie(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Zt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(X){G?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,K[Tt].width,K[Tt].height,St,vt,K[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Zt,K[Tt].width,K[Tt].height,0,St,vt,K[Tt].data);for(let te=0;te<Rt.length;te++){const Ce=Rt[te].image[Tt].image;G?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,Ce.width,Ce.height,St,vt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,Zt,Ce.width,Ce.height,0,St,vt,Ce.data)}}else{G?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,St,vt,K[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Zt,St,vt,K[Tt]);for(let te=0;te<Rt.length;te++){const he=Rt[te];G?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,St,vt,he.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,Zt,St,vt,he.image[Tt])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ft.__version=Et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function yt(I,w,J,lt,Et,ft){const jt=o.convert(J.format,J.colorSpace),q=o.convert(J.type),tt=M(J.internalFormat,jt,q,J.colorSpace),Y=n.get(w),X=n.get(J);if(X.__renderTarget=w,!Y.__hasExternalTextures){const K=Math.max(1,w.width>>ft),dt=Math.max(1,w.height>>ft);Et===i.TEXTURE_3D||Et===i.TEXTURE_2D_ARRAY?e.texImage3D(Et,ft,tt,K,dt,w.depth,0,jt,q,null):e.texImage2D(Et,ft,tt,K,dt,0,jt,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Et,X.__webglTexture,0,It(w)):(Et===i.TEXTURE_2D||Et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,Et,X.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(I,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){const lt=w.depthTexture,Et=lt&&lt.isDepthTexture?lt.type:null,ft=v(w.stencilBuffer,Et),jt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=It(w);Ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,ft,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ft,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,I)}else{const lt=w.textures;for(let Et=0;Et<lt.length;Et++){const ft=lt[Et],jt=o.convert(ft.format,ft.colorSpace),q=o.convert(ft.type),tt=M(ft.internalFormat,jt,q,ft.colorSpace),Y=It(w);J&&Ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,tt,w.width,w.height):Ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(w.depthTexture);lt.__renderTarget=w,(!lt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ot(w.depthTexture,0);const Et=lt.__webglTexture,ft=It(w);if(w.depthTexture.format===vr)Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Et,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Et,0);else if(w.depthTexture.format===_r)Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Et,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function ne(I){const w=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const lt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){const Et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",Et)};lt.addEventListener("dispose",Et),w.__depthDisposeCallback=Et}w.__boundDepthTexture=lt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const lt=I.texture.mipmaps;lt&&lt.length>0?Ht(w.__webglFramebuffer[0],I):Ht(w.__webglFramebuffer,I)}else if(J){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=i.createRenderbuffer(),Lt(w.__webglDepthbuffer[lt],I,!1);else{const Et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,ft)}}else{const lt=I.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Lt(w.__webglDepthbuffer,I,!1);else{const Et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,ft)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(I,w,J){const lt=n.get(I);w!==void 0&&yt(lt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ne(I)}function B(I){const w=I.texture,J=n.get(I),lt=n.get(w);I.addEventListener("dispose",L);const Et=I.textures,ft=I.isWebGLCubeRenderTarget===!0,jt=Et.length>1;if(jt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=w.version,r.memory.textures++),ft){J.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[q]=[];for(let tt=0;tt<w.mipmaps.length;tt++)J.__webglFramebuffer[q][tt]=i.createFramebuffer()}else J.__webglFramebuffer[q]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)J.__webglFramebuffer[q]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(jt)for(let q=0,tt=Et.length;q<tt;q++){const Y=n.get(Et[q]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Ct(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let q=0;q<Et.length;q++){const tt=Et[q];J.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[q]);const Y=o.convert(tt.format,tt.colorSpace),X=o.convert(tt.type),K=M(tt.internalFormat,Y,X,tt.colorSpace,I.isXRRenderTarget===!0),dt=It(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,K,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,J.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)yt(J.__webglFramebuffer[q][tt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt);else yt(J.__webglFramebuffer[q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let q=0,tt=Et.length;q<tt;q++){const Y=Et[q],X=n.get(Y);let K=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,X.__webglTexture),Mt(K,Y),yt(J.__webglFramebuffer,I,Y,i.COLOR_ATTACHMENT0+q,K,0),m(Y)&&p(K)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,lt.__webglTexture),Mt(q,w),w.mipmaps&&w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)yt(J.__webglFramebuffer[tt],I,w,i.COLOR_ATTACHMENT0,q,tt);else yt(J.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,q,0);m(w)&&p(q),e.unbindTexture()}I.depthBuffer&&ne(I)}function wt(I){const w=I.textures;for(let J=0,lt=w.length;J<lt;J++){const Et=w[J];if(m(Et)){const ft=y(I),jt=n.get(Et).__webglTexture;e.bindTexture(ft,jt),p(ft),e.unbindTexture()}}}const _t=[],xt=[];function pt(I){if(I.samples>0){if(Ct(I)===!1){const w=I.textures,J=I.width,lt=I.height;let Et=i.COLOR_BUFFER_BIT;const ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,jt=n.get(I),q=w.length>1;if(q)for(let Y=0;Y<w.length;Y++)e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const tt=I.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Y=0;Y<w.length;Y++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Et|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,jt.__webglColorRenderbuffer[Y]);const X=n.get(w[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,J,lt,0,0,J,lt,Et,i.NEAREST),c===!0&&(_t.length=0,xt.length=0,_t.push(i.COLOR_ATTACHMENT0+Y),I.depthBuffer&&I.resolveDepthBuffer===!1&&(_t.push(ft),xt.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let Y=0;Y<w.length;Y++){e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,jt.__webglColorRenderbuffer[Y]);const X=n.get(w[Y]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function It(I){return Math.min(s.maxSamples,I.samples)}function Ct(I){const w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function kt(I){const w=r.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function re(I,w){const J=I.colorSpace,lt=I.format,Et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Uo&&J!==rs&&(be.getTransfer(J)===Re?(lt!==pi||Et!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=Z,this.setTexture2D=ot,this.setTexture2DArray=Q,this.setTexture3D=at,this.setTextureCube=st,this.rebindTextures=me,this.setupRenderTarget=B,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ct}function Fv(i,t){function e(n,s=rs){let o;const r=be.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===ou)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===k0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===F0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===z0)return i.BYTE;if(n===N0)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===su)return i.INT;if(n===Vs)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===O0)return i.ALPHA;if(n===B0)return i.RGB;if(n===pi)return i.RGBA;if(n===vr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===au)return i.RED;if(n===cu)return i.RED_INTEGER;if(n===G0)return i.RG;if(n===lu)return i.RG_INTEGER;if(n===uu)return i.RGBA_INTEGER;if(n===va||n===_a||n===ya||n===Ma)if(r===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===va)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===va)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===ul||n===hl||n===fl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ll)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===dl||n===pl)return r===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ml)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===wl||n===bl||n===Sl||n===El||n===Tl||n===Al||n===Cl||n===Rl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===gl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Dl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Pl)return r===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Ul||n===zl||n===Nl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Il)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ov=`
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

}`;class Gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new nf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ri({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends Bo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Gv,p={},y=e.getContextAttributes();let M=null,v=null;const A=[],P=[],L=new Ft;let N=null;const E=new qn;E.viewport=new De;const S=new qn;S.viewport=new De;const O=[E,S],Z=new lm;let et=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=A[j];return ut===void 0&&(ut=new Lc,A[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=A[j];return ut===void 0&&(ut=new Lc,A[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=A[j];return ut===void 0&&(ut=new Lc,A[j]=ut),ut.getHandSpace()};function ot(j){const ut=P.indexOf(j.inputSource);if(ut===-1)return;const yt=A[ut];yt!==void 0&&(yt.update(j.inputSource,j.frame,l||r),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function Q(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",at);for(let j=0;j<A.length;j++){const ut=P[j];ut!==null&&(P[j]=null,A[j].disconnect(ut))}et=null,rt=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(M),d=null,f=null,h=null,s=null,v=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Lt=null,Ht=null;y.depth&&(Ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?_r:vr,Lt=y.stencil?xr:Vs);const ne={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:o};h=this.getBinding(),f=h.createProjectionLayer(ne),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ws(f.textureWidth,f.textureHeight,{format:pi,type:Ci,depthTexture:new ef(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ws(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(j){for(let ut=0;ut<j.removed.length;ut++){const yt=j.removed[ut],Lt=P.indexOf(yt);Lt>=0&&(P[Lt]=null,A[Lt].disconnect(yt))}for(let ut=0;ut<j.added.length;ut++){const yt=j.added[ut];let Lt=P.indexOf(yt);if(Lt===-1){for(let ne=0;ne<A.length;ne++)if(ne>=P.length){P.push(yt),Lt=ne;break}else if(P[ne]===null){P[ne]=yt,Lt=ne;break}if(Lt===-1)break}const Ht=A[Lt];Ht&&Ht.connect(yt)}}const st=new F,Dt=new F;function z(j,ut,yt){st.setFromMatrixPosition(ut.matrixWorld),Dt.setFromMatrixPosition(yt.matrixWorld);const Lt=st.distanceTo(Dt),Ht=ut.projectionMatrix.elements,ne=yt.projectionMatrix.elements,me=Ht[14]/(Ht[10]-1),B=Ht[14]/(Ht[10]+1),wt=(Ht[9]+1)/Ht[5],_t=(Ht[9]-1)/Ht[5],xt=(Ht[8]-1)/Ht[0],pt=(ne[8]+1)/ne[0],It=me*xt,Ct=me*pt,kt=Lt/(-xt+pt),re=kt*-xt;if(ut.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(re),j.translateZ(kt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ht[10]===-1)j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const ie=me+kt,I=B+kt,w=It-re,J=Ct+(Lt-re),lt=wt*B/I*ie,Et=_t*B/I*ie;j.projectionMatrix.makePerspective(w,J,lt,Et,ie,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ct(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ut=j.near,yt=j.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),Z.near=S.near=E.near=ut,Z.far=S.far=E.far=yt,(et!==Z.near||rt!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),et=Z.near,rt=Z.far),Z.layers.mask=j.layers.mask|6,E.layers.mask=Z.layers.mask&3,S.layers.mask=Z.layers.mask&5;const Lt=j.parent,Ht=Z.cameras;ct(Z,Lt);for(let ne=0;ne<Ht.length;ne++)ct(Ht[ne],Lt);Ht.length===2?z(Z,E,S):Z.projectionMatrix.copy(E.projectionMatrix),Mt(j,Z,Lt)};function Mt(j,ut,yt){yt===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(j){return p[j]};let Xt=null;function Bt(j,ut){if(u=ut.getViewerPose(l||r),g=ut,u!==null){const yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;yt.length!==Z.cameras.length&&(Z.cameras.length=0,Lt=!0);for(let B=0;B<yt.length;B++){const wt=yt[B];let _t=null;if(d!==null)_t=d.getViewport(wt);else{const pt=h.getViewSubImage(f,wt);_t=pt.viewport,B===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let xt=O[B];xt===void 0&&(xt=new qn,xt.layers.enable(B),xt.viewport=new De,O[B]=xt),xt.matrix.fromArray(wt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(wt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(_t.x,_t.y,_t.width,_t.height),B===0&&(Z.matrix.copy(xt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Lt===!0&&Z.cameras.push(xt)}const Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const B=h.getDepthInformation(yt[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(Ht&&Ht.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let B=0;B<yt.length;B++){const wt=yt[B].camera;if(wt){let _t=p[wt];_t||(_t=new nf,p[wt]=_t);const xt=h.getCameraImage(wt);_t.sourceTexture=xt}}}}for(let yt=0;yt<A.length;yt++){const Lt=P[yt],Ht=A[yt];Lt!==null&&Ht!==void 0&&Ht.update(Lt,ut,l||r)}Xt&&Xt(j,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}const Ot=new mf;Ot.setAnimationLoop(Bt),this.setAnimationLoop=function(j){Xt=j},this.dispose=function(){}}}const Ts=new Dn,Vv=new ye;function Wv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Z0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),h(m,p)):p.isMeshPhongMaterial?(o(m,p),u(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,Ts.copy(v),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(Ts)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function l(y,M){let v=s[y.id];v===void 0&&(g(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(y,A);const P=t.render.frame;o[y.id]!==P&&(f(y),o[y.id]=P)}function u(y){const M=h();y.__bindingPointIndex=M;const v=i.createBuffer(),A=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,L=v.length;P<L;P++){const N=Array.isArray(v[P])?v[P]:[v[P]];for(let E=0,S=N.length;E<S;E++){const O=N[E];if(d(O,P,E,A)===!0){const Z=O.__offset,et=Array.isArray(O.value)?O.value:[O.value];let rt=0;for(let ot=0;ot<et.length;ot++){const Q=et[ot],at=x(Q);typeof Q=="number"||typeof Q=="boolean"?(O.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,Z+rt,O.__data)):Q.isMatrix3?(O.__data[0]=Q.elements[0],O.__data[1]=Q.elements[1],O.__data[2]=Q.elements[2],O.__data[3]=0,O.__data[4]=Q.elements[3],O.__data[5]=Q.elements[4],O.__data[6]=Q.elements[5],O.__data[7]=0,O.__data[8]=Q.elements[6],O.__data[9]=Q.elements[7],O.__data[10]=Q.elements[8],O.__data[11]=0):(Q.toArray(O.__data,rt),rt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,v,A){const P=y.value,L=M+"_"+v;if(A[L]===void 0)return typeof P=="number"||typeof P=="boolean"?A[L]=P:A[L]=P.clone(),!0;{const N=A[L];if(typeof P=="number"||typeof P=="boolean"){if(N!==P)return A[L]=P,!0}else if(N.equals(P)===!1)return N.copy(P),!0}return!1}function g(y){const M=y.uniforms;let v=0;const A=16;for(let L=0,N=M.length;L<N;L++){const E=Array.isArray(M[L])?M[L]:[M[L]];for(let S=0,O=E.length;S<O;S++){const Z=E[S],et=Array.isArray(Z.value)?Z.value:[Z.value];for(let rt=0,ot=et.length;rt<ot;rt++){const Q=et[rt],at=x(Q),st=v%A,Dt=st%at.boundary,z=st+Dt;v+=Dt,z!==0&&A-z<at.storage&&(v+=A-z),Z.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=v,v+=at.storage}}}const P=v%A;return P>0&&(v+=A-P),y.__size=v,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class qv{constructor(t={}){const{canvas:e=Vd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Cn;let P=0,L=0,N=null,E=-1,S=null;const O=new De,Z=new De;let et=null;const rt=new zt(0);let ot=0,Q=e.width,at=e.height,st=1,Dt=null,z=null;const ct=new De(0,0,Q,at),Mt=new De(0,0,Q,at);let Xt=!1;const Bt=new mu;let Ot=!1,j=!1;const ut=new ye,yt=new F,Lt=new De,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function me(){return N===null?st:1}let B=n;function wt(C,_){return e.getContext(C,_)}try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nu}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),B===null){const _="webgl2";if(B=wt(_,C),B===null)throw wt(_)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let _t,xt,pt,It,Ct,kt,re,ie,I,w,J,lt,Et,ft,jt,q,tt,Y,X,K,dt,St,vt,Zt;function G(){_t=new nx(B),_t.init(),St=new Fv(B,_t),xt=new Z1(B,_t,t,St),pt=new Nv(B,_t),xt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),It=new ox(B),Ct=new bv,kt=new kv(B,_t,pt,Ct,xt,St,It),re=new J1(v),ie=new ex(v),I=new hm(B),vt=new $1(B,I),w=new ix(B,I,It,vt),J=new ax(B,w,I,It),X=new rx(B,xt,kt),q=new K1(Ct),lt=new wv(v,re,ie,_t,xt,vt,q),Et=new Wv(v,Ct),ft=new Ev,jt=new Lv(_t),Y=new q1(v,re,ie,pt,J,d,c),tt=new Uv(v,J,xt),Zt=new Xv(B,It,xt,pt),K=new Y1(B,_t,It),dt=new sx(B,_t,It),It.programs=lt.programs,v.capabilities=xt,v.extensions=_t,v.properties=Ct,v.renderLists=ft,v.shadowMap=tt,v.state=pt,v.info=It}G();const bt=new Hv(v,B);this.xr=bt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=_t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=_t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(C){C!==void 0&&(st=C,this.setSize(Q,at,!1))},this.getSize=function(C){return C.set(Q,at)},this.setSize=function(C,_,T=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,at=_,e.width=Math.floor(C*st),e.height=Math.floor(_*st),T===!0&&(e.style.width=C+"px",e.style.height=_+"px"),this.setViewport(0,0,C,_)},this.getDrawingBufferSize=function(C){return C.set(Q*st,at*st).floor()},this.setDrawingBufferSize=function(C,_,T){Q=C,at=_,st=T,e.width=Math.floor(C*T),e.height=Math.floor(_*T),this.setViewport(0,0,C,_)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(ct)},this.setViewport=function(C,_,T,R){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,_,T,R),pt.viewport(O.copy(ct).multiplyScalar(st).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,_,T,R){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,_,T,R),pt.scissor(Z.copy(Mt).multiplyScalar(st).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(C){pt.setScissorTest(Xt=C)},this.setOpaqueSort=function(C){Dt=C},this.setTransparentSort=function(C){z=C},this.getClearColor=function(C){return C.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(C=!0,_=!0,T=!0){let R=0;if(C){let b=!1;if(N!==null){const W=N.texture.format;b=W===uu||W===lu||W===cu}if(b){const W=N.texture.type,U=W===Ci||W===Vs||W===gr||W===xr||W===ou||W===ru,k=Y.getClearColor(),H=Y.getClearAlpha(),it=k.r,nt=k.g,gt=k.b;U?(g[0]=it,g[1]=nt,g[2]=gt,g[3]=H,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=it,x[1]=nt,x[2]=gt,x[3]=H,B.clearBufferiv(B.COLOR,0,x))}else R|=B.COLOR_BUFFER_BIT}_&&(R|=B.DEPTH_BUFFER_BIT),T&&(R|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Y.dispose(),ft.dispose(),jt.dispose(),Ct.dispose(),re.dispose(),ie.dispose(),J.dispose(),vt.dispose(),Zt.dispose(),lt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Qn),bt.removeEventListener("sessionend",Ir),Ui.stop()};function At(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=It.autoReset,_=tt.enabled,T=tt.autoUpdate,R=tt.needsUpdate,b=tt.type;G(),It.autoReset=C,tt.enabled=_,tt.autoUpdate=T,tt.needsUpdate=R,tt.type=b}function Rt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Tt(C){const _=C.target;_.removeEventListener("dispose",Tt),te(_)}function te(C){he(C),Ct.remove(C)}function he(C){const _=Ct.get(C).programs;_!==void 0&&(_.forEach(function(T){lt.releaseProgram(T)}),C.isShaderMaterial&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,_,T,R,b,W){_===null&&(_=Ht);const U=b.isMesh&&b.matrixWorld.determinant()<0,k=eo(C,_,T,R,b);pt.setMaterial(R,U);let H=T.index,it=1;if(R.wireframe===!0){if(H=w.getWireframeAttribute(T),H===void 0)return;it=2}const nt=T.drawRange,gt=T.attributes.position;let mt=nt.start*it,Yt=(nt.start+nt.count)*it;W!==null&&(mt=Math.max(mt,W.start*it),Yt=Math.min(Yt,(W.start+W.count)*it)),H!==null?(mt=Math.max(mt,0),Yt=Math.min(Yt,H.count)):gt!=null&&(mt=Math.max(mt,0),Yt=Math.min(Yt,gt.count));const Qt=Yt-mt;if(Qt<0||Qt===1/0)return;vt.setup(b,R,k,T,H);let ae,se=K;if(H!==null&&(ae=I.get(H),se=dt,se.setIndex(ae)),b.isMesh)R.wireframe===!0?(pt.setLineWidth(R.wireframeLinewidth*me()),se.setMode(B.LINES)):se.setMode(B.TRIANGLES);else if(b.isLine){let qt=R.linewidth;qt===void 0&&(qt=1),pt.setLineWidth(qt*me()),b.isLineSegments?se.setMode(B.LINES):b.isLineLoop?se.setMode(B.LINE_LOOP):se.setMode(B.LINE_STRIP)}else b.isPoints?se.setMode(B.POINTS):b.isSprite&&se.setMode(B.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))se.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{const qt=b._multiDrawStarts,le=b._multiDrawCounts,Gt=b._multiDrawCount,ce=H?I.get(H).bytesPerElement:1,Xe=Ct.get(R).currentProgram.getUniforms();for(let Ie=0;Ie<Gt;Ie++)Xe.setValue(B,"_gl_DrawID",Ie),se.render(qt[Ie]/ce,le[Ie])}else if(b.isInstancedMesh)se.renderInstances(mt,Qt,b.count);else if(T.isInstancedBufferGeometry){const qt=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,le=Math.min(T.instanceCount,qt);se.renderInstances(mt,Qt,le)}else se.render(mt,Qt)};function Ce(C,_,T){C.transparent===!0&&C.side===ke&&C.forceSinglePass===!1?(C.side=kn,C.needsUpdate=!0,zi(C,_,T),C.side=Xi,C.needsUpdate=!0,zi(C,_,T),C.side=ke):zi(C,_,T)}this.compile=function(C,_,T=null){T===null&&(T=C),p=jt.get(T),p.init(_),M.push(p),T.traverseVisible(function(b){b.isLight&&b.layers.test(_.layers)&&(p.pushLight(b),b.castShadow&&p.pushShadow(b))}),C!==T&&C.traverseVisible(function(b){b.isLight&&b.layers.test(_.layers)&&(p.pushLight(b),b.castShadow&&p.pushShadow(b))}),p.setupLights();const R=new Set;return C.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;const W=b.material;if(W)if(Array.isArray(W))for(let U=0;U<W.length;U++){const k=W[U];Ce(k,T,b),R.add(k)}else Ce(W,T,b),R.add(W)}),p=M.pop(),R},this.compileAsync=function(C,_,T=null){const R=this.compile(C,_,T);return new Promise(b=>{function W(){if(R.forEach(function(U){Ct.get(U).currentProgram.isReady()&&R.delete(U)}),R.size===0){b(C);return}setTimeout(W,10)}_t.get("KHR_parallel_shader_compile")!==null?W():setTimeout(W,10)})};let we=null;function jn(C){we&&we(C)}function Qn(){Ui.stop()}function Ir(){Ui.start()}const Ui=new mf;Ui.setAnimationLoop(jn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(C){we=C,bt.setAnimationLoop(C),C===null?Ui.stop():Ui.start()},bt.addEventListener("sessionstart",Qn),bt.addEventListener("sessionend",Ir),this.render=function(C,_){if(_!==void 0&&_.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(_),_=bt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,_,N),p=jt.get(C,M.length),p.init(_),M.push(p),ut.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),Bt.setFromProjectionMatrix(ut,Si,_.reversedDepth),j=this.localClippingEnabled,Ot=q.init(this.clippingPlanes,j),m=ft.get(C,y.length),m.init(),y.push(m),bt.enabled===!0&&bt.isPresenting===!0){const W=v.xr.getDepthSensingMesh();W!==null&&Xo(W,_,-1/0,v.sortObjects)}Xo(C,_,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Dt,z),ne=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ne&&Y.addToRenderList(m,C),this.info.render.frame++,Ot===!0&&q.beginShadows();const T=p.state.shadowsArray;tt.render(T,C,_),Ot===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();const R=m.opaque,b=m.transmissive;if(p.setupLights(),_.isArrayCamera){const W=_.cameras;if(b.length>0)for(let U=0,k=W.length;U<k;U++){const H=W[U];Ur(R,b,C,H)}ne&&Y.render(C);for(let U=0,k=W.length;U<k;U++){const H=W[U];vs(m,C,H,H.viewport)}}else b.length>0&&Ur(R,b,C,_),ne&&Y.render(C),vs(m,C,_);N!==null&&L===0&&(kt.updateMultisampleRenderTarget(N),kt.updateRenderTargetMipmap(N)),C.isScene===!0&&C.onAfterRender(v,C,_),vt.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Ot===!0&&q.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Xo(C,_,T,R){if(C.visible===!1)return;if(C.layers.test(_.layers)){if(C.isGroup)T=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(_);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Bt.intersectsSprite(C)){R&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const U=J.update(C),k=C.material;k.visible&&m.push(C,U,k,T,Lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Bt.intersectsObject(C))){const U=J.update(C),k=C.material;if(R&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(U.boundingSphere===null&&U.computeBoundingSphere(),Lt.copy(U.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(k)){const H=U.groups;for(let it=0,nt=H.length;it<nt;it++){const gt=H[it],mt=k[gt.materialIndex];mt&&mt.visible&&m.push(C,U,mt,T,Lt.z,gt)}}else k.visible&&m.push(C,U,k,T,Lt.z,null)}}const W=C.children;for(let U=0,k=W.length;U<k;U++)Xo(W[U],_,T,R)}function vs(C,_,T,R){const b=C.opaque,W=C.transmissive,U=C.transparent;p.setupLightsView(T),Ot===!0&&q.setGlobalState(v.clippingPlanes,T),R&&pt.viewport(O.copy(R)),b.length>0&&_s(b,_,T),W.length>0&&_s(W,_,T),U.length>0&&_s(U,_,T),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ur(C,_,T,R){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[R.id]===void 0&&(p.state.transmissionRenderTarget[R.id]=new Ws(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?Cr:Ci,minFilter:cs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const W=p.state.transmissionRenderTarget[R.id],U=R.viewport||O;W.setSize(U.z*v.transmissionResolutionScale,U.w*v.transmissionResolutionScale);const k=v.getRenderTarget(),H=v.getActiveCubeFace(),it=v.getActiveMipmapLevel();v.setRenderTarget(W),v.getClearColor(rt),ot=v.getClearAlpha(),ot<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Y.render(T);const nt=v.toneMapping;v.toneMapping=ds;const gt=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),p.setupLightsView(R),Ot===!0&&q.setGlobalState(v.clippingPlanes,R),_s(C,T,R),kt.updateMultisampleRenderTarget(W),kt.updateRenderTargetMipmap(W),_t.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Yt=0,Qt=_.length;Yt<Qt;Yt++){const ae=_[Yt],se=ae.object,qt=ae.geometry,le=ae.material,Gt=ae.group;if(le.side===ke&&se.layers.test(R.layers)){const ce=le.side;le.side=kn,le.needsUpdate=!0,qo(se,T,R,qt,le,Gt),le.side=ce,le.needsUpdate=!0,mt=!0}}mt===!0&&(kt.updateMultisampleRenderTarget(W),kt.updateRenderTargetMipmap(W))}v.setRenderTarget(k,H,it),v.setClearColor(rt,ot),gt!==void 0&&(R.viewport=gt),v.toneMapping=nt}function _s(C,_,T){const R=_.isScene===!0?_.overrideMaterial:null;for(let b=0,W=C.length;b<W;b++){const U=C[b],k=U.object,H=U.geometry,it=U.group;let nt=U.material;nt.allowOverride===!0&&R!==null&&(nt=R),k.layers.test(T.layers)&&qo(k,_,T,H,nt,it)}}function qo(C,_,T,R,b,W){C.onBeforeRender(v,_,T,R,b,W),C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),b.onBeforeRender(v,_,T,R,C,W),b.transparent===!0&&b.side===ke&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,v.renderBufferDirect(T,_,R,b,C,W),b.side=Xi,b.needsUpdate=!0,v.renderBufferDirect(T,_,R,b,C,W),b.side=ke):v.renderBufferDirect(T,_,R,b,C,W),C.onAfterRender(v,_,T,R,b,W)}function zi(C,_,T){_.isScene!==!0&&(_=Ht);const R=Ct.get(C),b=p.state.lights,W=p.state.shadowsArray,U=b.state.version,k=lt.getParameters(C,b.state,W,_,T),H=lt.getProgramCacheKey(k);let it=R.programs;R.environment=C.isMeshStandardMaterial?_.environment:null,R.fog=_.fog,R.envMap=(C.isMeshStandardMaterial?ie:re).get(C.envMap||R.environment),R.envMapRotation=R.environment!==null&&C.envMap===null?_.environmentRotation:C.envMapRotation,it===void 0&&(C.addEventListener("dispose",Tt),it=new Map,R.programs=it);let nt=it.get(H);if(nt!==void 0){if(R.currentProgram===nt&&R.lightsStateVersion===U)return Ji(C,k),nt}else k.uniforms=lt.getUniforms(C),C.onBeforeCompile(k,v),nt=lt.acquireProgram(k,H),it.set(H,nt),R.uniforms=k.uniforms;const gt=R.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(gt.clippingPlanes=q.uniform),Ji(C,k),R.needsLights=ic(C),R.lightsStateVersion=U,R.needsLights&&(gt.ambientLightColor.value=b.state.ambient,gt.lightProbe.value=b.state.probe,gt.directionalLights.value=b.state.directional,gt.directionalLightShadows.value=b.state.directionalShadow,gt.spotLights.value=b.state.spot,gt.spotLightShadows.value=b.state.spotShadow,gt.rectAreaLights.value=b.state.rectArea,gt.ltc_1.value=b.state.rectAreaLTC1,gt.ltc_2.value=b.state.rectAreaLTC2,gt.pointLights.value=b.state.point,gt.pointLightShadows.value=b.state.pointShadow,gt.hemisphereLights.value=b.state.hemi,gt.directionalShadowMap.value=b.state.directionalShadowMap,gt.directionalShadowMatrix.value=b.state.directionalShadowMatrix,gt.spotShadowMap.value=b.state.spotShadowMap,gt.spotLightMatrix.value=b.state.spotLightMatrix,gt.spotLightMap.value=b.state.spotLightMap,gt.pointShadowMap.value=b.state.pointShadowMap,gt.pointShadowMatrix.value=b.state.pointShadowMatrix),R.currentProgram=nt,R.uniformsList=null,nt}function to(C){if(C.uniformsList===null){const _=C.currentProgram.getUniforms();C.uniformsList=wa.seqWithValue(_.seq,C.uniforms)}return C.uniformsList}function Ji(C,_){const T=Ct.get(C);T.outputColorSpace=_.outputColorSpace,T.batching=_.batching,T.batchingColor=_.batchingColor,T.instancing=_.instancing,T.instancingColor=_.instancingColor,T.instancingMorph=_.instancingMorph,T.skinning=_.skinning,T.morphTargets=_.morphTargets,T.morphNormals=_.morphNormals,T.morphColors=_.morphColors,T.morphTargetsCount=_.morphTargetsCount,T.numClippingPlanes=_.numClippingPlanes,T.numIntersection=_.numClipIntersection,T.vertexAlphas=_.vertexAlphas,T.vertexTangents=_.vertexTangents,T.toneMapping=_.toneMapping}function eo(C,_,T,R,b){_.isScene!==!0&&(_=Ht),kt.resetTextureUnits();const W=_.fog,U=R.isMeshStandardMaterial?_.environment:null,k=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Uo,H=(R.isMeshStandardMaterial?ie:re).get(R.envMap||U),it=R.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,nt=!!T.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),gt=!!T.morphAttributes.position,mt=!!T.morphAttributes.normal,Yt=!!T.morphAttributes.color;let Qt=ds;R.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Qt=v.toneMapping);const ae=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,se=ae!==void 0?ae.length:0,qt=Ct.get(R),le=p.state.lights;if(Ot===!0&&(j===!0||C!==S)){const Ye=C===S&&R.id===E;q.setState(R,C,Ye)}let Gt=!1;R.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==le.state.version||qt.outputColorSpace!==k||b.isBatchedMesh&&qt.batching===!1||!b.isBatchedMesh&&qt.batching===!0||b.isBatchedMesh&&qt.batchingColor===!0&&b.colorTexture===null||b.isBatchedMesh&&qt.batchingColor===!1&&b.colorTexture!==null||b.isInstancedMesh&&qt.instancing===!1||!b.isInstancedMesh&&qt.instancing===!0||b.isSkinnedMesh&&qt.skinning===!1||!b.isSkinnedMesh&&qt.skinning===!0||b.isInstancedMesh&&qt.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&qt.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&qt.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&qt.instancingMorph===!1&&b.morphTexture!==null||qt.envMap!==H||R.fog===!0&&qt.fog!==W||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==q.numPlanes||qt.numIntersection!==q.numIntersection)||qt.vertexAlphas!==it||qt.vertexTangents!==nt||qt.morphTargets!==gt||qt.morphNormals!==mt||qt.morphColors!==Yt||qt.toneMapping!==Qt||qt.morphTargetsCount!==se)&&(Gt=!0):(Gt=!0,qt.__version=R.version);let ce=qt.currentProgram;Gt===!0&&(ce=zi(R,_,b));let Xe=!1,Ie=!1,je=!1;const Me=ce.getUniforms(),gn=qt.uniforms;if(pt.useProgram(ce.program)&&(Xe=!0,Ie=!0,je=!0),R.id!==E&&(E=R.id,Ie=!0),Xe||S!==C){pt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Me.setValue(B,"projectionMatrix",C.projectionMatrix),Me.setValue(B,"viewMatrix",C.matrixWorldInverse);const Ze=Me.map.cameraPosition;Ze!==void 0&&Ze.setValue(B,yt.setFromMatrixPosition(C.matrixWorld)),xt.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Me.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Ie=!0,je=!0)}if(b.isSkinnedMesh){Me.setOptional(B,b,"bindMatrix"),Me.setOptional(B,b,"bindMatrixInverse");const Ye=b.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Me.setValue(B,"boneTexture",Ye.boneTexture,kt))}b.isBatchedMesh&&(Me.setOptional(B,b,"batchingTexture"),Me.setValue(B,"batchingTexture",b._matricesTexture,kt),Me.setOptional(B,b,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",b._indirectTexture,kt),Me.setOptional(B,b,"batchingColorTexture"),b._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",b._colorsTexture,kt));const tn=T.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&X.update(b,T,ce),(Ie||qt.receiveShadow!==b.receiveShadow)&&(qt.receiveShadow=b.receiveShadow,Me.setValue(B,"receiveShadow",b.receiveShadow)),R.isMeshGouraudMaterial&&R.envMap!==null&&(gn.envMap.value=H,gn.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1),R.isMeshStandardMaterial&&R.envMap===null&&_.environment!==null&&(gn.envMapIntensity.value=_.environmentIntensity),Ie&&(Me.setValue(B,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&nc(gn,je),W&&R.fog===!0&&Et.refreshFogUniforms(gn,W),Et.refreshMaterialUniforms(gn,R,st,at,p.state.transmissionRenderTarget[C.id]),wa.upload(B,to(qt),gn,kt)),R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(wa.upload(B,to(qt),gn,kt),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Me.setValue(B,"center",b.center),Me.setValue(B,"modelViewMatrix",b.modelViewMatrix),Me.setValue(B,"normalMatrix",b.normalMatrix),Me.setValue(B,"modelMatrix",b.matrixWorld),R.isShaderMaterial||R.isRawShaderMaterial){const Ye=R.uniformsGroups;for(let Ze=0,ac=Ye.length;Ze<ac;Ze++){const ys=Ye[Ze];Zt.update(ys,ce),Zt.bind(ys,ce)}}return ce}function nc(C,_){C.ambientLightColor.needsUpdate=_,C.lightProbe.needsUpdate=_,C.directionalLights.needsUpdate=_,C.directionalLightShadows.needsUpdate=_,C.pointLights.needsUpdate=_,C.pointLightShadows.needsUpdate=_,C.spotLights.needsUpdate=_,C.spotLightShadows.needsUpdate=_,C.rectAreaLights.needsUpdate=_,C.hemisphereLights.needsUpdate=_}function ic(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(C,_,T){const R=Ct.get(C);R.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),Ct.get(C.texture).__webglTexture=_,Ct.get(C.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:T,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,_){const T=Ct.get(C);T.__webglFramebuffer=_,T.__useDefaultFramebuffer=_===void 0};const sc=B.createFramebuffer();this.setRenderTarget=function(C,_=0,T=0){N=C,P=_,L=T;let R=!0,b=null,W=!1,U=!1;if(C){const H=Ct.get(C);if(H.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(B.FRAMEBUFFER,null),R=!1;else if(H.__webglFramebuffer===void 0)kt.setupRenderTarget(C);else if(H.__hasExternalTextures)kt.rebindTextures(C,Ct.get(C.texture).__webglTexture,Ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const gt=C.depthTexture;if(H.__boundDepthTexture!==gt){if(gt!==null&&Ct.has(gt)&&(C.width!==gt.image.width||C.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(C)}}const it=C.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(U=!0);const nt=Ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[_])?b=nt[_][T]:b=nt[_],W=!0):C.samples>0&&kt.useMultisampledRTT(C)===!1?b=Ct.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?b=nt[T]:b=nt,O.copy(C.viewport),Z.copy(C.scissor),et=C.scissorTest}else O.copy(ct).multiplyScalar(st).floor(),Z.copy(Mt).multiplyScalar(st).floor(),et=Xt;if(T!==0&&(b=sc),pt.bindFramebuffer(B.FRAMEBUFFER,b)&&R&&pt.drawBuffers(C,b),pt.viewport(O),pt.scissor(Z),pt.setScissorTest(et),W){const H=Ct.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+_,H.__webglTexture,T)}else if(U){const H=_;for(let it=0;it<C.textures.length;it++){const nt=Ct.get(C.textures[it]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+it,nt.__webglTexture,T,H)}}else if(C!==null&&T!==0){const H=Ct.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,H.__webglTexture,T)}E=-1},this.readRenderTargetPixels=function(C,_,T,R,b,W,U,k=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&U!==void 0&&(H=H[U]),H){pt.bindFramebuffer(B.FRAMEBUFFER,H);try{const it=C.textures[k],nt=it.format,gt=it.type;if(!xt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=C.width-R&&T>=0&&T<=C.height-b&&(C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+k),B.readPixels(_,T,R,b,St.convert(nt),St.convert(gt),W))}finally{const it=N!==null?Ct.get(N).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(C,_,T,R,b,W,U,k=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=Ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&U!==void 0&&(H=H[U]),H)if(_>=0&&_<=C.width-R&&T>=0&&T<=C.height-b){pt.bindFramebuffer(B.FRAMEBUFFER,H);const it=C.textures[k],nt=it.format,gt=it.type;if(!xt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.bufferData(B.PIXEL_PACK_BUFFER,W.byteLength,B.STREAM_READ),C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+k),B.readPixels(_,T,R,b,St.convert(nt),St.convert(gt),0);const Yt=N!==null?Ct.get(N).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,Yt);const Qt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wd(B,Qt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,W),B.deleteBuffer(mt),B.deleteSync(Qt),W}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,_=null,T=0){const R=Math.pow(2,-T),b=Math.floor(C.image.width*R),W=Math.floor(C.image.height*R),U=_!==null?_.x:0,k=_!==null?_.y:0;kt.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,T,0,0,U,k,b,W),pt.unbindTexture()};const oc=B.createFramebuffer(),rc=B.createFramebuffer();this.copyTextureToTexture=function(C,_,T=null,R=null,b=0,W=null){W===null&&(b!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),W=b,b=0):W=0);let U,k,H,it,nt,gt,mt,Yt,Qt;const ae=C.isCompressedTexture?C.mipmaps[W]:C.image;if(T!==null)U=T.max.x-T.min.x,k=T.max.y-T.min.y,H=T.isBox3?T.max.z-T.min.z:1,it=T.min.x,nt=T.min.y,gt=T.isBox3?T.min.z:0;else{const tn=Math.pow(2,-b);U=Math.floor(ae.width*tn),k=Math.floor(ae.height*tn),C.isDataArrayTexture?H=ae.depth:C.isData3DTexture?H=Math.floor(ae.depth*tn):H=1,it=0,nt=0,gt=0}R!==null?(mt=R.x,Yt=R.y,Qt=R.z):(mt=0,Yt=0,Qt=0);const se=St.convert(_.format),qt=St.convert(_.type);let le;_.isData3DTexture?(kt.setTexture3D(_,0),le=B.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(kt.setTexture2DArray(_,0),le=B.TEXTURE_2D_ARRAY):(kt.setTexture2D(_,0),le=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,_.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,_.unpackAlignment);const Gt=B.getParameter(B.UNPACK_ROW_LENGTH),ce=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Xe=B.getParameter(B.UNPACK_SKIP_PIXELS),Ie=B.getParameter(B.UNPACK_SKIP_ROWS),je=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ae.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ae.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,it),B.pixelStorei(B.UNPACK_SKIP_ROWS,nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,gt);const Me=C.isDataArrayTexture||C.isData3DTexture,gn=_.isDataArrayTexture||_.isData3DTexture;if(C.isDepthTexture){const tn=Ct.get(C),Ye=Ct.get(_),Ze=Ct.get(tn.__renderTarget),ac=Ct.get(Ye.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ze.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let ys=0;ys<H;ys++)Me&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(C).__webglTexture,b,gt+ys),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(_).__webglTexture,W,Qt+ys)),B.blitFramebuffer(it,nt,U,k,mt,Yt,U,k,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(b!==0||C.isRenderTargetTexture||Ct.has(C)){const tn=Ct.get(C),Ye=Ct.get(_);pt.bindFramebuffer(B.READ_FRAMEBUFFER,oc),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,rc);for(let Ze=0;Ze<H;Ze++)Me?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,b,gt+Ze):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,b),gn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.__webglTexture,W,Qt+Ze):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ye.__webglTexture,W),b!==0?B.blitFramebuffer(it,nt,U,k,mt,Yt,U,k,B.COLOR_BUFFER_BIT,B.NEAREST):gn?B.copyTexSubImage3D(le,W,mt,Yt,Qt+Ze,it,nt,U,k):B.copyTexSubImage2D(le,W,mt,Yt,it,nt,U,k);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gn?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(le,W,mt,Yt,Qt,U,k,H,se,qt,ae.data):_.isCompressedArrayTexture?B.compressedTexSubImage3D(le,W,mt,Yt,Qt,U,k,H,se,ae.data):B.texSubImage3D(le,W,mt,Yt,Qt,U,k,H,se,qt,ae):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,mt,Yt,U,k,se,qt,ae.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,mt,Yt,ae.width,ae.height,se,ae.data):B.texSubImage2D(B.TEXTURE_2D,W,mt,Yt,U,k,se,qt,ae);B.pixelStorei(B.UNPACK_ROW_LENGTH,Gt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ie),B.pixelStorei(B.UNPACK_SKIP_IMAGES,je),W===0&&_.generateMipmaps&&B.generateMipmap(le),pt.unbindTexture()},this.initRenderTarget=function(C){Ct.get(C).__webglFramebuffer===void 0&&kt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?kt.setTextureCube(C,0):C.isData3DTexture?kt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?kt.setTexture2DArray(C,0):kt.setTexture2D(C,0),pt.unbindTexture()},this.resetState=function(){P=0,L=0,N=null,pt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}function Fo(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new He;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in o){const h=Qh(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<r[u].length;++x)d.push(r[u][x][f]);const g=Qh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Qh(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const r=new t(o),a=new We(r,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else r.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const ze=Math.PI*2;function wn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function gi(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bn(i,{repeat:t=!0,aniso:e=4,wrapS:n=null,wrapT:s=null,mip:o=!0}={}){const r=new gu(i);return r.colorSpace=Cn,r.wrapS=n??(t?Io:mn),r.wrapT=s??(t?Io:mn),r.anisotropy=e,r.generateMipmaps=o,r.minFilter=o?cs:ni,r.magFilter=ni,r.needsUpdate=!0,r}function fr(i,t,e,n,s,o){for(let r=-t;r<=t;r+=t)for(let a=-t;a<=t;a+=t){const c=e+r,l=n+a;c+s<0||c-s>t||l+s<0||l-s>t||o(c,l)}}function $v(i){const e=wn(512,512),n=e.getContext("2d"),s=gi(1337);n.fillStyle="#7ea457",n.fillRect(0,0,512,512);const o=["#6a964a","#8ab15f","#96ba67","#5f8c46","#a6c273","#759d4d","#b0bd74"];for(let a=0;a<95;a++){const c=s()*512,l=s()*512,u=24+s()*70,h=o[Math.floor(s()*o.length)];n.globalAlpha=.12+s()*.12,n.fillStyle=h,fr(n,512,c,l,u,(f,d)=>{n.beginPath(),n.ellipse(f,d,u,u*(.55+s()*.4),s()*ze,0,ze),n.fill()})}n.globalAlpha=1;const r=["#5b8644","#6f9a4e","#9bbd6c","#86ab5d","#4f7b3c","#c3cb82"];for(let a=0;a<2600;a++){const c=s()*512,l=s()*512,u=4+s()*9,h=-Math.PI/2+(s()-.5)*1.5,f=r[Math.floor(s()*r.length)];n.strokeStyle=f,n.globalAlpha=.32+s()*.34,n.lineWidth=1+s()*1.5,n.lineCap="round",fr(n,512,c,l,16,(d,g)=>{n.beginPath(),n.moveTo(d,g),n.quadraticCurveTo(d+Math.cos(h)*u*.4+(s()-.5)*3,g+Math.sin(h)*u*.6,d+Math.cos(h)*u,g+Math.sin(h)*u),n.stroke()})}for(let a=0;a<180;a++){const c=s()*512,l=s()*512,u=1+s()*2.2;n.globalAlpha=.25+s()*.25,n.fillStyle=s()<.6?"#d5cf8b":"#e7e2ae",n.beginPath(),n.arc(c,l,u,0,ze),n.fill()}return n.globalAlpha=1,bn(e,{aniso:i})}function Yv(i){const e=wn(256,256),n=e.getContext("2d"),s=gi(4242),o=n.createLinearGradient(0,0,256,0);o.addColorStop(0,"#b8976d"),o.addColorStop(.5,"#c4a37a"),o.addColorStop(1,"#b8976d"),n.fillStyle=o,n.fillRect(0,0,256,256);const r=["#a6855c","#cdae86","#b18f65","#d3b68e","#9f805b"];for(let c=0;c<80;c++){const l=s()*256,u=s()*256,h=8+s()*26;n.globalAlpha=.16+s()*.15,n.fillStyle=r[Math.floor(s()*r.length)],fr(n,256,l,u,h,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*(.4+s()*.4),s()*.8,0,ze),n.fill()})}for(let c=0;c<70;c++){const l=30+s()*196,u=s()*256,h=14+s()*40;n.globalAlpha=.12+s()*.15,n.strokeStyle=s()<.5?"#866844":"#e2c9a3",n.lineWidth=1+s()*2.4,n.lineCap="round",fr(n,256,l,u,60,(f,d)=>{n.beginPath(),n.moveTo(f,d),n.lineTo(f+(s()-.5)*6,d+h),n.stroke()})}for(let c=0;c<55;c++){const l=18+s()*220,u=s()*256,h=1.5+s()*3.6;n.globalAlpha=.72,n.fillStyle=["#dfd2ba","#a49a86","#efe4cf","#8e836f"][Math.floor(s()*4)],fr(n,256,l,u,8,(f,d)=>{n.beginPath(),n.ellipse(f,d,h,h*.72,s()*3,0,ze),n.fill()}),n.globalAlpha=.3,n.fillStyle="#5e5242",n.beginPath(),n.ellipse(l+1,u+h*.55,h,h*.35,0,0,ze),n.fill()}n.globalAlpha=1,n.globalCompositeOperation="destination-in";const a=n.createLinearGradient(0,0,256,0);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.16,"rgba(0,0,0,0.82)"),a.addColorStop(.3,"rgba(0,0,0,1)"),a.addColorStop(.7,"rgba(0,0,0,1)"),a.addColorStop(.84,"rgba(0,0,0,0.82)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.globalCompositeOperation="source-over",bn(e,{aniso:i,wrapS:mn,wrapT:Io})}function Zv(i){const e=wn(256,256),n=e.getContext("2d"),s=gi(7171);n.fillStyle="#705038",n.fillRect(0,0,256,256);for(let r=0;r<70;r++){const a=s()*256,c=s()*256,l=8+s()*22;n.globalAlpha=.22,n.fillStyle=["#5e402c","#7d5a3f","#8a6547","#634631"][Math.floor(s()*4)],n.beginPath(),n.ellipse(a,c,l,l*.55,s()*.5-.25,0,ze),n.fill()}n.globalAlpha=1;const o=4;for(let r=0;r<o;r++){const a=(r+.5)*(256/o),c=n.createLinearGradient(0,a-32,0,a+32);c.addColorStop(0,"rgba(53,34,22,0)"),c.addColorStop(.42,"rgba(53,34,22,0.52)"),c.addColorStop(.5,"rgba(40,25,16,0.72)"),c.addColorStop(.58,"rgba(53,34,22,0.42)"),c.addColorStop(1,"rgba(53,34,22,0)"),n.fillStyle=c,n.fillRect(0,a-32,256,64);const l=n.createLinearGradient(0,a-28,0,a+28);l.addColorStop(0,"rgba(178,134,94,0)"),l.addColorStop(.5,"rgba(178,134,94,0.3)"),l.addColorStop(1,"rgba(178,134,94,0)"),n.fillStyle=l,n.fillRect(0,a-28,256,56),n.strokeStyle="rgba(48,30,19,0.55)",n.lineWidth=4,n.beginPath();for(let u=0;u<=256;u+=8){const h=a+Math.sin(u*.07+r*1.9)*3.5;u===0?n.moveTo(u,h):n.lineTo(u,h)}n.stroke()}for(let r=0;r<420;r++){const a=s()*256,c=s()*256,l=.8+s()*2.8;n.globalAlpha=.3+s()*.45,n.fillStyle=s()<.5?"#3f2a1b":s()<.8?"#9a7352":"#b08a66",n.beginPath(),n.ellipse(a,c,l,l*(.5+s()*.5),s()*3,0,ze),n.fill()}return n.globalAlpha=1,bn(e,{aniso:i,repeat:!1,wrapS:mn,wrapT:mn})}function Kv(i){const e=wn(256,256),n=e.getContext("2d"),s=gi(9001);n.fillStyle="#e1cfaf",n.fillRect(0,0,256,256);for(let o=0;o<4;o++){const r=o*64;n.fillStyle=["rgba(255,246,222,0.22)","rgba(142,104,60,0.10)","rgba(255,246,222,0.1)","rgba(110,80,45,0.12)"][o],n.fillRect(r,0,64,256);for(let a=0;a<16;a++){const c=r+6+s()*52;n.strokeStyle=s()<.55?"rgba(107,76,42,0.26)":"rgba(255,247,226,0.24)",n.lineWidth=.8+s()*1.6,n.beginPath(),n.moveTo(c,0);for(let l=0;l<=256;l+=16)n.lineTo(c+Math.sin(l*.045+s()*4)*2.2,l);n.stroke()}if(s()<.6){const a=r+18+s()*28,c=30+s()*196;n.strokeStyle="rgba(96,66,36,0.35)",n.lineWidth=1.3,n.beginPath(),n.ellipse(a,c,4.5,7.5,.2,0,ze),n.stroke(),n.beginPath(),n.ellipse(a,c,2,3.6,.2,0,ze),n.stroke()}n.fillStyle="rgba(82,56,30,0.34)",n.fillRect(r,0,2,256),n.fillStyle="rgba(255,247,228,0.3)",n.fillRect(r+2,0,1.5,256)}return bn(e,{aniso:i})}function Jv(i){const e=wn(256,256),n=e.getContext("2d"),s=gi(2211);n.fillStyle="#b96746",n.fillRect(0,0,256,256);const o=8,r=256/o,a=42;for(let c=0;c<o;c++){const l=c*r,u=c%2===0?0:-a/2;for(let h=u;h<256+a;h+=a){const f=["#c97450","#bd6545","#d2835c","#b25a3f","#c66f4d","#cf7c55"][Math.floor(s()*6)];n.fillStyle=f,n.beginPath(),n.roundRect(h+1.5,l+1,a-3,r-3,[1,1,7,7]),n.fill(),n.fillStyle="rgba(80,44,28,0.16)",n.fillRect(h+4,l+r-8,a-8,3),n.fillStyle="rgba(255,220,180,0.2)",n.fillRect(h+5,l+4,a-10,2.5)}n.fillStyle="rgba(70,35,22,0.36)",n.fillRect(0,l+r-2.5,256,3)}return bn(e,{aniso:i})}function jv(i){const e=wn(256,256),n=e.getContext("2d"),s=gi(5555);n.fillStyle="#8d897e",n.fillRect(0,0,256,256);const o=5,r=256/o;for(let a=0;a<o;a++){const c=a*r,l=a%2===0?-10:-35;for(let u=l;u<306;u+=52+s()*10){const h=44+s()*8,f=r-8;n.fillStyle=["#b4ad9c","#a39d90","#c2b9a5","#98948a","#b9b09c","#a8a08f"][Math.floor(s()*6)],n.beginPath(),n.roundRect(u+3,c+4,h,f,9+s()*6),n.fill(),n.fillStyle="rgba(255,250,235,0.2)",n.beginPath(),n.roundRect(u+8,c+7,h-12,f*.3,6),n.fill()}}for(let a=0;a<350;a++)n.fillStyle=s()<.5?"rgba(70,68,62,0.16)":"rgba(255,250,238,0.18)",n.fillRect(s()*256,s()*256,1.5+s()*2.5,1.5+s()*2);return bn(e,{aniso:i})}function Qv(i){const e=wn(256,256),n=e.getContext("2d"),s=gi(8123);n.fillStyle="#d8c6ab",n.fillRect(0,0,256,256);const o=21,r=52,a=5;let c=0;for(let l=0;l<256+o;l+=o+a,c++){const u=c%2===0?0:-28.5;for(let h=u;h<256+r;h+=r+a)n.fillStyle=["#b86a52","#a85c47","#c47a5f","#b1614a","#cf8a6e","#9e5541"][Math.floor(s()*6)],n.beginPath(),n.roundRect(h,l,r,o,3),n.fill(),n.fillStyle="rgba(255,220,190,0.16)",n.fillRect(h+3,l+3,r-6,3)}return bn(e,{aniso:i})}function t2(i){const e=wn(256,256),n=e.getContext("2d"),s=gi(3311);n.fillStyle="#f2e6d1",n.fillRect(0,0,256,256);for(let o=0;o<55;o++){const r=s()*256,a=s()*256,c=15+s()*45;n.fillStyle=s()<.5?"rgba(212,190,155,0.16)":"rgba(255,250,238,0.3)",n.beginPath(),n.ellipse(r,a,c,c*.6,s()*3,0,ze),n.fill()}for(let o=0;o<850;o++)n.fillStyle=s()<.5?"rgba(150,125,90,0.13)":"rgba(255,255,250,0.3)",n.fillRect(s()*256,s()*256,1+s()*2.4,1+s()*2.4);return bn(e,{aniso:i})}function e2(i){const e=wn(128,128),n=e.getContext("2d"),s=gi(6060);n.fillStyle="#8d6b4e",n.fillRect(0,0,128,128);for(let o=0;o<46;o++){const r=s()*128,a=1.5+s()*4;n.strokeStyle=s()<.55?"rgba(68,47,32,0.45)":"rgba(190,156,116,0.36)",n.lineWidth=a,n.beginPath(),n.moveTo(r,-5);for(let c=0;c<=136;c+=12)n.lineTo(r+Math.sin(c*.08+o)*4,c);n.stroke()}return bn(e,{aniso:i})}function n2(i){const e=wn(128,128),n=e.getContext("2d"),s=gi(6161);n.fillStyle="#e9e1d1",n.fillRect(0,0,128,128);for(let o=0;o<34;o++){const r=s()*128,a=s()*128,c=5+s()*14,l=2+s()*4;n.fillStyle="rgba(55,48,40,0.72)",n.beginPath(),n.ellipse(r,a,c,l,0,0,ze),n.fill()}for(let o=0;o<14;o++)n.fillStyle="rgba(170,154,128,0.35)",n.fillRect(s()*128,s()*128,2+s()*3,20+s()*40);return bn(e,{aniso:i})}function i2(i){const e=wn(64,64),n=e.getContext("2d");for(let s=0;s<4;s++)n.fillStyle=s%2===0?"#f6ecd7":"#5d8a64",n.fillRect(s*16,0,16,64);n.fillStyle="rgba(60,70,50,0.05)";for(let s=0;s<64;s+=3)n.fillRect(0,s,64,1);return bn(e,{aniso:i})}function s2(i){const n=wn(128,128),s=n.getContext("2d"),o=gi(3030),r=["#5c8a3e","#6f9c49","#84ad56","#98bd64","#4f7c38","#a8c873"];s.lineCap="round";for(let a=0;a<13;a++){const c=64+(o()-.5)*42,l=c+(o()-.5)*78,u=8+o()*44,h=c+(l-c)*.2+(o()-.5)*16,f=128-(128-u)*.62;s.strokeStyle=r[Math.floor(o()*r.length)],s.lineWidth=3.5+o()*3.5,s.beginPath(),s.moveTo(c,132),s.quadraticCurveTo(h,f,l,u),s.stroke(),s.strokeStyle="rgba(210,230,150,0.35)",s.lineWidth=1.2,s.beginPath(),s.moveTo(c+1,124),s.quadraticCurveTo(h+1,f,l,u+3),s.stroke()}return bn(n,{aniso:i,repeat:!1,wrapS:mn,wrapT:mn})}function pa(i,t,e,n){const r=wn(64,96),a=r.getContext("2d");a.lineCap="round",a.strokeStyle="#5f8a48",a.lineWidth=3.2,a.beginPath(),a.moveTo(32,96),a.quadraticCurveTo(28,72,32,46),a.stroke(),a.fillStyle="#6d9850";for(const c of[-1,1])a.beginPath(),a.ellipse(32+c*10,72-(c>0?8:0),10,4.4,c*.6,0,ze),a.fill();a.fillStyle=i;for(let c=0;c<6;c++){const l=c/6*ze+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*11,36+Math.sin(l)*11,10,7,l,0,ze),a.fill()}a.fillStyle=t,a.globalAlpha=.35;for(let c=0;c<6;c++){const l=c/6*ze+.2;a.beginPath(),a.ellipse(32+Math.cos(l)*15,36+Math.sin(l)*15,4,3,l,0,ze),a.fill()}return a.globalAlpha=1,a.fillStyle=e,a.beginPath(),a.arc(32,36,6.5,0,ze),a.fill(),a.fillStyle="rgba(255,255,255,0.45)",a.beginPath(),a.arc(30,34,2.4,0,ze),a.fill(),bn(r,{aniso:n,repeat:!1,wrapS:mn,wrapT:mn})}function o2(i){const e=wn(64,64),n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,240,200,0.9)"),s.addColorStop(.6,"rgba(255,220,140,0.3)"),s.addColorStop(1,"rgba(255,220,140,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),bn(e,{aniso:i,repeat:!1,wrapS:mn,wrapT:mn})}function qc(i){const e=wn(128,128),n=e.getContext("2d");if(n.fillStyle="rgba(20,35,24,0.24)",n.beginPath(),n.ellipse(64,118,28,6,0,0,ze),n.fill(),n.fillStyle="#fff8e8",n.strokeStyle="#2f5135",n.lineWidth=7,n.beginPath(),n.arc(64,56,44,0,ze),n.fill(),n.stroke(),n.strokeStyle="rgba(233,181,84,0.8)",n.lineWidth=3,n.beginPath(),n.arc(64,56,35,0,ze),n.stroke(),i==="wheat")for(const[s,o]of[[-13,-.32],[0,0],[13,.32]]){n.save(),n.translate(64+s*.45,86),n.rotate(o),n.strokeStyle="#b38032",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(0,0),n.lineTo(0,-36),n.stroke();for(let r=0;r<4;r++)n.fillStyle=r%2?"#f1c45e":"#e7b247",n.strokeStyle="#b38032",n.lineWidth=2,n.beginPath(),n.ellipse(-6,-38-r*8,6,9,-.5,0,ze),n.fill(),n.stroke(),n.beginPath(),n.ellipse(6,-41-r*8,6,9,.5,0,ze),n.fill(),n.stroke();n.restore()}else if(i==="carrot"){n.save(),n.translate(64,62),n.strokeStyle="#5e9245",n.lineWidth=5,n.lineCap="round";for(const[s,o]of[[-.5,24],[0,30],[.5,24]])n.beginPath(),n.moveTo(0,4),n.quadraticCurveTo(Math.sin(s)*o*.5,-o*.55,Math.sin(s)*o,-o),n.stroke();n.fillStyle="#ef8b3a",n.strokeStyle="#b05a22",n.lineWidth=3.5,n.beginPath(),n.moveTo(-15,2),n.quadraticCurveTo(-14,16,0,36),n.quadraticCurveTo(14,16,15,2),n.quadraticCurveTo(0,-5,-15,2),n.fill(),n.stroke(),n.strokeStyle="rgba(160,75,25,0.6)",n.lineWidth=2.4;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(-8+s*1.2,8+s*7),n.lineTo(3+s*.8,7+s*7),n.stroke();n.restore()}else{n.fillStyle="#eb8b3c",n.strokeStyle="#a9541e",n.lineWidth=3.5;for(const[s,o,r]of[[-17,14,21],[17,14,21],[0,15,24]])n.beginPath(),n.ellipse(64+s,62,o,r,0,0,ze),n.fill(),n.stroke();n.fillStyle="#f5a553",n.beginPath(),n.ellipse(64,60,8,21,0,0,ze),n.fill(),n.strokeStyle="#4e7a3d",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(64,42),n.quadraticCurveTo(65,31,73,29),n.stroke()}return bn(e,{repeat:!1,mip:!1})}function r2(i,t={}){const{width:e=512,height:n=144,bg:s="#2d4a33",fg:o="#f8efdc",accent:r="#e9b554",border:a="#e9b554"}=t,c=wn(e,n),l=c.getContext("2d");return l.fillStyle=s,l.beginPath(),l.roundRect(3,3,e-6,n-6,22),l.fill(),l.strokeStyle=a,l.lineWidth=5,l.beginPath(),l.roundRect(12,12,e-24,n-24,15),l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle=o,l.font=`600 ${n*.46}px "Fraunces Variable", Georgia, serif`,l.fillText(i[0],e/2,i[1]?n*.42:n*.52),i[1]&&(l.fillStyle=r,l.font=`800 ${n*.17}px "Nunito Variable", system-ui, sans-serif`,l.fillText(i[1].toUpperCase(),e/2,n*.74)),bn(c,{repeat:!1,mip:!1})}function a2(){const e=wn(640,190),n=e.getContext("2d");n.fillStyle="#f6ecd8",n.beginPath(),n.roundRect(6,6,628,178,34),n.fill(),n.strokeStyle="#2f5135",n.lineWidth=8,n.beginPath(),n.roundRect(14,14,612,162,28),n.stroke(),n.textAlign="center",n.fillStyle="#2f5135",n.font='600 92px "Fraunces Variable", Georgia, serif',n.fillText("ReFarm",640/2,100),n.fillStyle="#b18036",n.font='800 24px "Nunito Variable", system-ui, sans-serif',n.fillText("GROWN WITH CARE",640/2,154),n.fillStyle="#6f9852";for(const s of[-1,1])n.save(),n.translate(640/2+s*185,72),n.rotate(s*.55),n.beginPath(),n.ellipse(0,0,24,11,0,0,ze),n.fill(),n.restore();return bn(e,{repeat:!1,mip:!1})}function c2(i){const t=Math.min(4,i.capabilities.getMaxAnisotropy?.()||1);return{grass:$v(t),path:Yv(t),soil:Zv(t),wood:Kv(t),roof:Jv(t),stone:jv(t),brick:Qv(t),plaster:t2(t),bark:e2(t),barkWhite:n2(t),awning:i2(t),tuft:s2(t),glow:o2(t),flowerWhite:pa("#fffdf4","#e8e1cf","#f0bf3f",t),flowerYellow:pa("#f5cd4f","#dba73c","#b87a2a",t),flowerPink:pa("#f3a6b8","#da7f98","#f2c84a",t),flowerLilac:pa("#b9a4e3","#927cc5","#f2cc58",t)}}const oe={START:{x:.8,z:10.4},BOUNDARY_RADIUS:32.5,FIELD:{xs:[-9.3,-6.2,-3.1],zs:[1.2,4.25,7.3],frameSize:2.62},POND:{x:13.5,z:-1.2,r:4.35},INTERIOR:{x:0,z:72,floorY:.17,minX:-4.45,maxX:4.45,minZ:68.55,maxZ:75.28,entry:{x:0,z:73.7,yaw:0},exit:{x:5.5,z:-4.95,yaw:Math.PI},colliders:[{minX:-3.95,maxX:-1.62,minZ:68.5,maxZ:71.02},{minX:3.38,maxX:4.6,minZ:68.5,maxZ:72.32},{minX:-4.6,maxX:-3.98,minZ:71.32,maxZ:73.65},{minX:-3.55,maxX:-2.05,minZ:72.32,maxZ:73.5},{minX:0,maxX:1.82,minZ:70.38,maxZ:72.95},{minX:3.9,maxX:4.6,minZ:72.82,maxZ:74.28},{minX:-4.5,maxX:-3.58,minZ:74.15,maxZ:75.1}],spots:[{id:"bed",name:"Patchwork Bed",x:-2,z:70.95,radius:1.02,pos:[-3,1.02,69.85]},{id:"fire",name:"Stone Hearth",x:-2.4,z:72.25,radius:.95,pos:[-4,1.28,72.5]},{id:"radio",name:"Little Radio",x:-3.2,z:74.32,radius:.95,pos:[-3.92,1.3,74.52]},{id:"door",name:"Cottage Door",x:0,z:75.08,radius:1.02,pos:[0,1.62,75.46]},{id:"kettle",name:"Kitchen Kettle",x:2.92,z:70.35,radius:1.06,pos:[3.9,1.62,69.5]},{id:"shelf",name:"Farm Bookshelf",x:3.38,z:73.52,radius:1.06,pos:[4,1.7,73.55]}]},STAND:{x:5.4},WELL:{x:1.2,z:-2.8},BARN:{x:-10.6,z:-11.2},WINDMILL:{x:15.5,z:-18.5},GARDEN:{minX:1.2,maxX:4,minZ:-6.65,maxZ:-4.25},PATHS:[{name:"lane",width:2.3,surface:"gravel",pts:[[.95,16.2],[.8,11.4],[1.25,7.7],[2.3,4.7],[3.6,2.4],[4.75,1.45]]},{name:"cottage",width:1.9,surface:"dirt",pts:[[3.55,2.45],[4.45,.1],[5.25,-2.6],[5.55,-4.75]]},{name:"field",width:1.55,surface:"dirt",pts:[[2,5],[.4,5.05],[-1.3,4.9],[-2.2,4.3]]},{name:"pond",width:1.5,surface:"gravel",pts:[[4.75,1.45],[6.2,.85],[8,.25],[8.95,-.45]]}],STATIONS:[{id:"home",name:"Rosewood Cottage",x:5.5,z:-4.55,radius:2.35},{id:"stand",name:"Farm Stand",x:5.4,z:2.95,radius:2.55},{id:"well",name:"Old Stone Well",x:1.2,z:-2.8,radius:2.2},{id:"pond",name:"Willow Pond",x:13.5,z:-1.2,radius:6.6}]},Le={wheat:{name:"Wheat",seedCost:4,sell:12,growTime:26,seedPack:3,color:"#e9b554",xp:8},carrot:{name:"Carrot",seedCost:6,sell:20,growTime:34,seedPack:3,color:"#ef8c3c",xp:12},pumpkin:{name:"Pumpkin",seedCost:11,sell:44,growTime:48,seedPack:2,color:"#ea8738",xp:20}},oi={egg:{name:"Fresh Egg",sell:10,icon:"egg",tone:"egg"},wool:{name:"Fluffy Wool",sell:28,icon:"wool",tone:"wool"},feather:{name:"Soft Feather",sell:7,icon:"feather",tone:"feather"}},Fn=[{id:"clucky",type:"chicken",kind:"Hen",name:"Clucky",product:"egg",color:16050127,accent:14254922,zone:{x:9.3,z:6.9,r:1.85}},{id:"nugget",type:"chicken",kind:"Hen",name:"Nugget",product:"egg",color:15185243,accent:12151615,zone:{x:9.2,z:6.8,r:1.9}},{id:"pip",type:"chicken",kind:"Hen",name:"Pip",product:"egg",color:13466448,accent:10112820,zone:{x:9.4,z:7,r:1.8}},{id:"clover",type:"sheep",kind:"Ewe",name:"Clover",product:"wool",color:15985368,accent:4931640,zone:{x:-6.1,z:11.7,r:2}},{id:"biscuit",type:"sheep",kind:"Ram",name:"Biscuit",product:"wool",color:15721421,accent:5325626,zone:{x:-4.3,z:13.2,r:1.75}},{id:"puddles",type:"duck",kind:"Duck",name:"Puddles",product:"feather",color:16249314,accent:15040826,zone:{x:11,z:-.8,r:.85}},{id:"daisy",type:"duck",kind:"Duck",name:"Daisy",product:"feather",color:15918792,accent:14513460,zone:{x:11.3,z:-1.7,r:.8}}],Pi=[{id:"bluegill",name:"Bluegill",rarity:"Common",weight:46,sell:16,xp:4,size:"Palm-sized",color:"#6fa7b8",desc:"A sunny little panfish that nibbles all afternoon."},{id:"carp",name:"Pond Carp",rarity:"Common",weight:27,sell:26,xp:6,size:"Hearty",color:"#b98a56",desc:"A golden-brown pond regular with a stubborn pull."},{id:"perch",name:"Sunny Perch",rarity:"Uncommon",weight:15,sell:44,xp:9,size:"Bright",color:"#e3ad4f",desc:"Striped in gold and quick as a wink."},{id:"koi",name:"Moon Koi",rarity:"Rare",weight:9,sell:82,xp:14,size:"Graceful",color:"#f2d7c4",desc:"A luminous koi said to bring luck to the garden."},{id:"whiskers",name:"Old Whiskers",rarity:"Legendary",weight:3,sell:190,xp:30,size:"Whiskered",color:"#7b6a5b",desc:"The pond’s legendary old catfish. Few ever see him."}],ls=["hoe","water","wheat","carrot","pumpkin","fishing","lantern","hand"],Gn=Math.PI*2;function Ii(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ql(i,t,e){const n=i.attributes.uv;if(!n)return i;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return n.needsUpdate=!0,i}class $l{constructor(){this.buckets=new Map}add(t,e,n){let s=this.buckets.get(t);s||(s=[],this.buckets.set(t,s));let o=e.index?e.toNonIndexed():e;if(o.attributes.normal||o.computeVertexNormals(),!o.attributes.uv){const r=o.attributes.position.count;o.setAttribute("uv",new We(new Float32Array(r*2),2))}for(const r of Object.keys(o.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&o.deleteAttribute(r);o.morphAttributes={},o.clearGroups(),o.applyMatrix4(n),s.push(o)}build(t){let e=0;for(const[n,s]of this.buckets){if(!n||!n.isMaterial){console.warn("ReFarm: skipped a batch with a missing material");continue}const o=Fo(s,!1);if(!o){console.warn("ReFarm: could not merge a batch for",n.name||n.uuid);continue}const r=new ht(o,n);r.castShadow=!n.userData.noCast,r.receiveShadow=!n.userData.noReceive,r.matrixAutoUpdate=!1,r.updateMatrix(),t.add(r),s.forEach(a=>a.dispose()),e++}return this.buckets.clear(),e}}function l2(i,t,e,n=0,s=0,o=0,r=1,a=1,c=1){const l=new Dn(n,s,o,"YXZ");return new ye().compose(new F(i,t,e),new Kn().setFromEuler(l),new F(r,a,c))}function mi(i,t,e,n,s,o,r={}){const{rx:a=0,ry:c=0,rz:l=0,sx:u=1,sy:h=1,sz:f=1,uv:d=null}=r;d&&(Array.isArray(d)?ql(e,d[0],d[1]):ql(e,d,d)),i.add(t,e,l2(n,s,o,a,c,l,u,h,f))}function $(i,t,e,n,s,o,r,a,c={}){mi(i,t,new nn(e,n,s),o,r,a,c)}function fe(i,t,e,n,s,o,r,a,c={}){const l=c.seg??10;mi(i,t,new pe(e,n,s,l,1,!!c.open),o,r,a,c)}function pn(i,t,e,n,s,o,r,a={}){const c=a.seg??10;mi(i,t,new dn(e,n,c,1,!!a.open),s,o,r,a)}function On(i,t,e,n,s,o,r={}){mi(i,t,new Jt(e,r.ws??10,r.hs??7),n,s,o,r)}function _n(i,t,e,n,s,o,r={}){mi(i,t,new ii(e,r.detail??1),n,s,o,r)}function yf(i,t,e,n,s,o,r,a={}){const c=new Rn(e,n),l=new vn({map:t,roughness:.62,metalness:0,transparent:!!a.transparent,side:a.doubleSide?ke:Xi}),u=new ht(c,l);return u.position.set(s,o,r),u.rotation.set(a.rx??0,a.ry??0,a.rz??0),u.receiveShadow=!0,i.add(u),u}function t0(i,t,e,n,s,o,r={}){const{batch:a,mats:c}=i,{shutters:l=!0,flowerBox:u=!0}=r;if($(a,c.woodCream,s+.34,.14,.18,t,e+o/2+.07,n,{uv:[1,.2]}),$(a,c.woodCream,s+.34,.14,.18,t,e-o/2-.07,n,{uv:[1,.2]}),$(a,c.woodCream,.14,o,.18,t-s/2-.07,e,n,{uv:[.2,1]}),$(a,c.woodCream,.14,o,.18,t+s/2+.07,e,n,{uv:[.2,1]}),$(a,c.glass,s,o,.06,t,e,n+.035),$(a,c.woodCream,.055,o,.08,t,e,n+.07),$(a,c.woodCream,s,.055,.08,t,e,n+.07),$(a,c.woodCream,s+.16,.07,.24,t,e-o/2-.15,n+.07),l)for(const h of[-1,1]){$(a,c.matShutter,.36,o+.14,.07,t+h*(s/2+.36),e,n+.05,{uv:[.5,1]});for(let f=-1;f<=1;f++)$(a,c.matShutterDark,.28,.045,.03,t+h*(s/2+.36),e+f*o*.28,n+.095)}if(u){$(a,c.woodDark,s+.2,.22,.28,t,e-o/2-.29,n+.2,{uv:[1,.3]}),$(a,c.soilBase,s+.12,.06,.2,t,e-o/2-.17,n+.2,{uv:[1,.25]});const h=Ii(Math.floor(t*37+e*11)),f=[c.blossomPink,c.blossomYellow,c.blossomWhite,c.blossomLilac,c.blossomRed];for(let d=0;d<6;d++){const g=t-s/2+.1+d/5*(s-.2)+(h()-.5)*.06;_n(a,c.foliageC,.11,g,e-o/2-.1+h()*.04,n+.22+(h()-.5)*.08,{detail:0,sx:1.15,sy:.8,sz:1}),_n(a,f[Math.floor(h()*f.length)],.075,g+(h()-.5)*.1,e-o/2-0+h()*.08,n+.27+(h()-.5)*.07,{detail:0})}}}function e0(i,t,e,n,s,o,r){const{batch:a,mats:c}=i,l=e+t*.05;$(a,c.woodCream,.18,.14,o+.34,l,n+r/2+.07,s,{uv:[.2,1]}),$(a,c.woodCream,.18,.14,o+.34,l,n-r/2-.07,s,{uv:[.2,1]}),$(a,c.woodCream,.18,r,.14,l,n,s-o/2-.07,{uv:[1,.2]}),$(a,c.woodCream,.18,r,.14,l,n,s+o/2+.07,{uv:[1,.2]}),$(a,c.glass,.06,r,o,e+t*.035,n,s),$(a,c.woodCream,.08,r,.055,e+t*.07,n,s),$(a,c.woodCream,.08,.055,o,e+t*.07,n,s);for(const u of[-1,1])$(a,c.matShutter,.07,r+.14,.36,e+t*.06,n,s+u*(o/2+.36),{uv:[.5,1]});$(a,c.woodCream,.26,.08,o+.16,e+t*.1,n-r/2-.15,s)}function u2(i){const{batch:t,mats:e,scene:n}=i,s=5.5,o=-7.2,r=-11.4,a=-9.3,c=6.4,l=3.45;$(t,e.stone,c+.34,.35,4.6,s,.175,a,{uv:[5,.8]}),$(t,e.plaster,c,3.1,4.2,s,.35+1.55,a,{uv:[3.2,1.6]});for(const v of[-1,1]){for(const A of[-1,1])$(t,e.woodDark,.17,3.16,.17,s+v*(c/2-.02),1.9,a+A*2.08,{uv:[.25,2.6]});$(t,e.woodDark,.14,.18,4.28,s+v*(c/2+.03),l-.03,a,{uv:[.25,2.8]}),$(t,e.woodDark,.14,.16,4.28,s+v*(c/2+.03),.43,a,{uv:[.25,2.8]})}$(t,e.woodDark,c+.12,.17,.14,s,l-.03,o+.03,{uv:[3.6,.25]}),$(t,e.woodDark,c+.12,.15,.14,s,.43,o+.03,{uv:[3.6,.25]}),$(t,e.woodDark,c+.12,.17,.14,s,l-.03,r-.03,{uv:[3.6,.25]});const u=new yu;u.moveTo(-c/2,0),u.lineTo(c/2,0),u.lineTo(0,2.42),u.closePath();const h=new qa(u,{depth:.16,bevelEnabled:!1});mi(t,e.plaster,h,s,l,o-.1,{uv:[.28,.28]}),$(t,e.woodDark,.13,2.45,.1,s,l+1.18,o+.08),$(t,e.woodDark,2.9,.13,.1,s,l+.95,o+.08);for(const v of[-1,1])$(t,e.woodDark,2.25,.11,.09,s+v*1.45,l+.42,o+.07,{rz:v*-.56});$(t,e.woodCream,.86,.08,.14,s,l+1.26,o+.1),$(t,e.woodCream,.86,.08,.14,s,l+.6,o+.1),$(t,e.woodCream,.08,.74,.14,s-.39,l+.93,o+.1),$(t,e.woodCream,.08,.74,.14,s+.39,l+.93,o+.1),$(t,e.glass,.72,.6,.06,s,l+.93,o+.11),$(t,e.woodCream,.045,.62,.08,s,l+.93,o+.15),$(t,e.woodCream,.72,.045,.08,s,l+.93,o+.15);const f=Math.atan2(2.4,3.2),d=3.95,g=d/Math.cos(f);for(const v of[-1,1]){const A=s+v*d*.5,P=l+(3.2-d*.5)*Math.tan(f)+.11;$(t,e.roof,g,.2,5.35,A,P,a-.12,{rz:-v*f,uv:[4.2,4.4]})}$(t,e.roofRidge,.34,.16,5.42,s,l+2.42,a-.12,{uv:[.4,4]});for(const v of[-1,1])$(t,e.woodCream,.1,.2,5.4,s+v*3.92,l-.53,a-.12);$(t,e.brick,.74,3.3,.74,7.55,5.35,-9.95,{uv:[1.1,4.2]}),$(t,e.stone,.9,.16,.9,7.55,7.04,-9.95,{uv:[1.5,.3]}),$(t,e.stone,.54,.22,.54,7.55,7.2,-9.95,{uv:[.9,.4]}),t0(i,3.65,2,o+.06,1.08,1.02),t0(i,7.42,2,o+.06,1.02,1.02),e0(i,-1,s-c/2,1.95,-9.15,.95,.95),e0(i,1,s+c/2,1.95,-9.15,.95,.95),$(t,e.woodCream,.14,2.1,.16,s-.55,1.42,o+.06,{uv:[.2,1.8]}),$(t,e.woodCream,.14,2.1,.16,s+.55,1.42,o+.06,{uv:[.2,1.8]});const x=new on(.5,.07,6,22,Math.PI);mi(t,e.woodCream,x,s,2.33,o+.06,{uv:[2.4,.3]});const m=new de;m.name="cottage-door",m.position.set(s-.48,0,o+.03);const p=(v,A,P,L,N,E=null)=>{E&&ql(A,E[0],E[1]);const S=new ht(A,v);S.position.set(P,L,N),S.castShadow=!0,S.receiveShadow=!0,m.add(S)};p(e.matDoor,new nn(.96,1.98,.09),.48,1.34,0,[.8,1.7]),p(e.matDoor,new No(.48,22,0,Math.PI),.48,2.33,.05);for(const v of[-.26,0,.26])p(e.matDoorDark,new nn(.035,1.95,.03),.48+v,1.34,.055);p(e.brass,new on(.155,.038,6,16),.48,2.03,.07),p(e.glass,new No(.135,16),.48,2.03,.065),p(e.brass,new Jt(.06,8,6),.82,1.38,.09),n.add(m),$(t,e.stone,1.36,.09,.55,s,.4,o+.3,{uv:[1.6,.5]}),$(t,e.wood,3.62,.2,1.55,s,.31,-6.43,{uv:[3.2,1.4]}),$(t,e.woodDark,3.7,.16,.16,s,.22,-5.68,{uv:[3.2,.2]}),$(t,e.wood,2.3,.14,.5,s,.25,-5.5,{uv:[2.2,.5]}),$(t,e.stone,2.5,.12,.5,s,.1,-5.08,{uv:[2.2,.5]});for(const v of[-1,1]){const A=s+v*1.64;$(t,e.woodCream,.15,2.46,.15,A,1.63,-5.86,{uv:[.25,2]}),$(t,e.woodCream,.2,.12,.2,A,2.86,-5.86),$(t,e.stone,.26,.22,.26,A,.31,-5.86,{uv:[.4,.4]}),$(t,e.woodCream,.07,.08,1.35,A,1.18,-6.5),$(t,e.woodCream,.06,.06,1.35,A,.66,-6.5);for(let L=0;L<4;L++)$(t,e.woodCream,.055,.5,.055,A,.92,-6-L*.34);const P=s+v*1.2;$(t,e.woodCream,.74,.08,.07,P,1.18,-5.86),$(t,e.woodCream,.74,.06,.06,P,.66,-5.86);for(let L=0;L<3;L++)$(t,e.woodCream,.055,.5,.055,s+v*(.86+L*.3),.92,-5.86)}$(t,e.woodCream,3.62,.16,.16,s,2.84,-5.86,{uv:[3.2,.25]});for(const v of[-1,1])$(t,e.woodCream,.14,.14,1.4,s+v*1.64,2.86,-6.52);$(t,e.roof,3.9,.13,1.9,s,3.03,-6.52,{rx:.14,uv:[3.2,1.5]}),$(t,e.woodCream,3.9,.1,.1,s,2.915,-5.59),$(t,e.woodDark,1.64,.54,.08,s,2.2,-5.86,{uv:[1.5,.5]});for(const v of[-1,1])fe(t,e.metalDark,.018,.018,.42,s+v*.62,2.7,-5.86,{seg:5});yf(n,a2(),1.56,.464,s,2.2,-5.81),$(t,e.metalDark,.06,.06,.3,6.86,2.9,o+.17),fe(t,e.metalDark,.018,.018,.28,6.86,2.75,o+.3,{seg:5}),$(t,e.lantern,.2,.28,.2,6.86,2.5,o+.3),$(t,e.metalDark,.27,.06,.27,6.86,2.67,o+.3),$(t,e.metalDark,.24,.05,.24,6.86,2.34,o+.3),fe(t,e.metalDark,.018,.018,.32,s-1.64,2.62,-5.62,{seg:5}),$(t,e.lantern,.2,.27,.2,s-1.64,2.36,-5.62),$(t,e.metalDark,.27,.06,.27,s-1.64,2.52,-5.62),$(t,e.metalDark,.23,.05,.23,s-1.64,2.2,-5.62);const y=Ii(1414),M=[e.foliageA,e.foliageB,e.foliageC];for(const[v,A,P,L]of[[8.95,.48,-6.85,.55],[8.45,.36,-6.55,.4],[2.05,.42,-6.9,.45]]){for(let N=0;N<4;N++)_n(t,M[N%3],L*(.7+y()*.4),v+(y()-.5)*L*1.2,A+(y()-.5)*L*.5,P+(y()-.5)*L*.9,{detail:1,sy:.85});for(let N=0;N<7;N++)_n(t,[e.blossomPink,e.blossomWhite,e.blossomLilac][N%3],.075+y()*.035,v+(y()-.5)*L*1.6,A+.15+y()*L*.7,P+.2+y()*L*.7,{detail:0})}return{smokeOrigin:new F(7.55,7.36,-9.95),porchLight:new F(5.5-1.64,2.36,-5.42),catSpot:new F(4.38,.41,-6.4),door:m}}function h2(i){const{batch:t,mats:e}=i,n=oe.BARN.x,s=oe.BARN.z,o=6.2;$(t,e.stone,o+.34,.34,5.3,n,.17,s,{uv:[5,.8]}),$(t,e.barnRed,o,3.65,5,n,.3+1.825,s,{uv:[5.2,3.2]});for(const f of[-1,1])for(const d of[-1,1])$(t,e.woodCream,.17,3.7,.17,n+f*(o/2-.01),2.12,s+d*2.5,{uv:[.25,3]});for(const f of[s-2.53,s+2.53])$(t,e.woodCream,o+.2,.18,.12,n,3.94,f,{uv:[5,.25]});const r=new yu;r.moveTo(-o/2,0),r.lineTo(o/2,0),r.lineTo(2.55,.95),r.lineTo(1.55,1.9),r.lineTo(0,2.45),r.lineTo(-1.55,1.9),r.lineTo(-2.55,.95),r.closePath();for(const f of[s+2.43,s-2.56])mi(t,e.barnRed,new qa(r,{depth:.14,bevelEnabled:!1}),n,3.6,f,{uv:[.3,.3]});const a=[[0,2.52],[1.55,1.95],[2.8,1],[3.48,-.12]];for(const f of[-1,1])for(let d=0;d<a.length-1;d++){const[g,x]=a[d],[m,p]=a[d+1],y=(g+m)/2,M=(x+p)/2,v=m-g,A=p-x,P=Math.hypot(v,A)+(d===a.length-2?.18:.04),L=Math.atan2(A,v);$(t,e.barnRoof,P,.2,5.72,n+f*y,3.6+M+.07,s-.06,{rz:f*L,uv:[P/1.2,4.6]})}$(t,e.roofRidgeBarn,.34,.15,5.74,n,6.2,s-.06,{uv:[.4,4.6]});const c=s+2.53;$(t,e.barnDoor,1.22,2.8,.1,n-.64,1.52,c,{uv:[1.1,2.5]}),$(t,e.barnDoor,1.22,2.8,.1,n+.64,1.52,c,{uv:[1.1,2.5]});for(const f of[-1,1]){$(t,e.woodCream,.18,3.02,.16,n+f*1.36,1.62,c+.02,{uv:[.25,2.4]});const d=n+f*.64;$(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:.41}),$(t,e.woodCream,.1,2.86,.09,d,1.52,c+.09,{rz:-.41}),$(t,e.woodCream,1.22,.13,.09,d,1.52,c+.085),$(t,e.woodCream,1.22,.13,.09,d,.2,c+.085),$(t,e.woodCream,1.22,.13,.09,d,2.86,c+.085)}$(t,e.woodCream,3.02,.18,.16,n,3.12,c+.02,{uv:[3,.25]}),$(t,e.woodCream,1.12,.1,.14,n,5.75,s+2.63),$(t,e.woodCream,1.12,.1,.14,n,4.75,s+2.63),$(t,e.woodCream,.1,1,.14,n-.51,5.25,s+2.63),$(t,e.woodCream,.1,1,.14,n+.51,5.25,s+2.63),$(t,e.barnDoor,.92,.9,.08,n,5.25,s+2.64,{uv:[.8,.8]}),$(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:.79}),$(t,e.woodCream,.08,1.14,.08,n,5.25,s+2.69,{rz:-.79}),$(t,e.woodDark,.16,.15,1.2,n,6.02,s+3.02),fe(t,e.woodDark,.07,.07,.12,n,5.9,s+3.52,{rx:Math.PI/2,seg:8}),fe(t,e.rope,.022,.022,.72,n,5.55,s+3.56,{seg:5});for(const f of[-1,1])$(t,e.woodCream,.72,.08,.12,n+f*(o/2+.04),2.26,s+.2),$(t,e.woodCream,.72,.08,.12,n+f*(o/2+.04),1.62,s+.2),$(t,e.woodCream,.08,.76,.12,n+f*(o/2+.04),1.94,s-.14),$(t,e.woodCream,.08,.76,.12,n+f*(o/2+.04),1.94,s+.54),$(t,e.glass,.06,.6,.62,n+f*(o/2+.04),1.94,s+.2),$(t,e.woodCream,.08,.62,.045,n+f*(o/2+.07),1.94,s+.2),$(t,e.woodCream,.08,.045,.62,n+f*(o/2+.07),1.94,s+.2);const l=n-4.15,u=s-1.1;fe(t,e.stone,1.35,1.42,1.3,l,.65,u,{seg:14,uv:[4,1]}),fe(t,e.silo,1.22,1.34,4.6,l,3.6,u,{seg:14,uv:[4,2]});for(let f=0;f<4;f++){const d=.95+f*1.15,g=1.34-f*.03,x=new on(g,.055,5,18);mi(t,e.metalDark,x,l,d,u,{rx:Math.PI/2})}On(t,e.silo,1.3,l,5.9,u,{ws:14,hs:8,sy:.72}),fe(t,e.metalDark,.08,.08,.4,l,6.85,u,{seg:6});const h=[[-6.15,.3,-8.05,.15],[-5.35,.3,-8.25,-.1],[-5.8,.84,-8.15,.05]];for(const[f,d,g,x]of h){$(t,e.straw,.95,.52,.6,f,d,g,{ry:x,uv:[.9,.5]});for(const m of[-.25,.25])$(t,e.rope,.045,.54,.62,f+m,d,g,{ry:x})}}function f2(i){const{batch:t,mats:e}=i,{x:n,z:s}=oe.WINDMILL;fe(t,e.stone,1.55,1.75,2,n,1,s,{seg:12,uv:[5,.9]}),fe(t,e.plaster,.86,1.44,4.35,n,4.15,s,{seg:12,uv:[5,2.4]}),fe(t,e.woodDark,.94,.94,.2,n,6.38,s,{seg:12,uv:[3,.2]}),pn(t,e.roof,1.18,1.3,n,7.1,s,{seg:12,uv:[3,1.3]}),On(t,e.brass,.12,n,7.82,s,{ws:8,hs:6}),$(t,e.matDoor,.72,1.55,.12,n,1.1,s+1.52,{uv:[.6,1.4]}),$(t,e.woodCream,.9,.12,.16,n,1.95,s+1.47),$(t,e.woodCream,.62,.7,.1,n,4.4,s+1.13,{rx:-.14}),$(t,e.glass,.5,.58,.08,n,4.4,s+1.16,{rx:-.14}),$(t,e.woodCream,.05,.6,.1,n,4.4,s+1.2,{rx:-.14}),$(t,e.woodCream,.52,.05,.1,n,4.4,s+1.2,{rx:-.14})}function d2(i){const{batch:t,mats:e,scene:n}=i,s=oe.STAND.x,o=1.68,r=2.48;$(t,e.wood,3.1,.16,.55,s,.42,o-.45,{uv:[3,.5]}),$(t,e.wood,3.1,2.1,.12,s,1.35,o-.72,{uv:[3,2]});for(const l of[s-1.5,s+1.5])$(t,e.woodDark,.12,2.1,1.05,l,1.35,o-.25,{uv:[.2,2]});for(const l of[1.22,1.85])$(t,e.woodCream,2.86,.09,.5,s,l,o-.4,{uv:[3,.5]});$(t,e.woodCream,3.32,.9,.16,s,.55,r-.12,{uv:[3.2,.9]}),$(t,e.woodDark,3.46,.11,.68,s,1.04,r-.2,{uv:[3.2,.6]});for(const l of[-1,1])$(t,e.woodCream,.16,.9,.75,s+l*1.58,.55,r-.55,{uv:[.9,.8]});for(let l=0;l<5;l++)$(t,e.wood,.05,.78,.05,s-1.3+l*.65,.55,r-.03,{uv:[.1,.8]});for(const l of[-1,1])$(t,e.woodDark,.14,2.72,.14,s+l*1.64,1.36,r-.02,{uv:[.2,2.4]}),$(t,e.woodDark,.14,3.05,.14,s+l*1.64,1.52,o-.72,{uv:[.2,2.6]});$(t,e.woodDark,3.48,.13,.13,s,2.63,r-.02),$(t,e.woodDark,3.48,.13,.13,s,3.02,o-.72),$(t,e.awning,3.88,.075,2.12,s,2.86,o+.22,{rx:.13,uv:[3.4,1.7]}),$(t,e.woodDark,3.92,.07,.08,s,2.7,r+.34);for(let l=0;l<10;l++){const u=s-1.78+l*.395;$(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.38,.26,.045,u,2.58,r+.265),fe(t,l%2===0?e.awningValanceCream:e.awningValanceGreen,.19,.19,.045,u,2.45,r+.265,{rx:Math.PI/2,seg:10,open:!1})}$(t,e.woodDark,1.86,.48,.07,s,2.16,r+.19,{uv:[1.8,.4]});for(const l of[-1,1])fe(t,e.metalDark,.018,.018,.25,s+l*.68,2.5,r+.19,{seg:5});yf(n,r2(["FARM STAND","fresh from the field"],{width:560,height:150,bg:"#2f5135",fg:"#f8efdc",accent:"#e9b554",border:"#e9b554"}),1.78,.477,s,2.16,r+.23);const a=1.16,c=r-.2;for(const[l,u]of[[s-1.08,"pumpkin"],[s-.32,"carrot"],[s+.46,"greens"],[s+1.16,"pumpkin"]]){$(t,e.wood,.62,.16,.48,l,a,c,{uv:[.6,.4]}),$(t,e.woodDark,.62,.1,.045,l,a+.04,c+.225),$(t,e.woodDark,.62,.1,.045,l,a+.04,c-.225);const h=Ii(Math.floor(l*100)+7);if(u==="pumpkin")for(const f of[-.14,.15])On(t,e.producePumpkin,.14,l+f,a+.2,c+(h()-.5)*.1,{ws:8,hs:6,sy:.82}),fe(t,e.stemGreen,.02,.028,.08,l+f+.01,a+.32,c,{seg:5,rz:.2});else if(u==="carrot")for(let f=0;f<6;f++)pn(t,e.produceCarrot,.055,.34,l-.2+f*.08,a+.24,c+(f%2?.07:-.05),{rx:.25+(h()-.5)*.2,rz:.2+(h()-.5)*.3,seg:6}),pn(t,e.stemGreen,.05,.16,l-.2+f*.08,a+.44,c+(f%2?.04:-.08),{rx:.25,rz:.2,seg:5});else for(let f=0;f<6;f++)_n(t,f%2?e.produceApple:e.produceGreen,.105,l-.18+f%3*.18,a+.19+Math.floor(f/3)*.11,c+(h()-.5)*.14,{detail:1})}for(let l=0;l<4;l++){const u=s-1.05+l*.7;fe(t,e.jarGlass,.1,.11,.22,u,1.36,o-.38,{seg:9}),fe(t,e.woodDark,.11,.11,.04,u,1.49,o-.38,{seg:9}),fe(t,e.producePumpkin,.085,.085,.12,u,1.33,o-.38,{seg:8})}$(t,e.wood,.8,.55,.7,7.55,.3,1.85,{ry:.2,uv:[.8,.5]}),$(t,e.wood,.7,.5,.62,7.52,.84,1.83,{ry:-.1,uv:[.7,.5]}),On(t,e.producePumpkin,.27,7.5,1.28,1.83,{ws:9,hs:7,sy:.8}),fe(t,e.stemGreen,.035,.045,.14,7.52,1.52,1.83,{rz:.2,seg:5});for(const l of[-1,1])$(t,e.lantern,.17,.23,.17,s+l*1.64,2.3,r+.12),$(t,e.metalDark,.23,.05,.23,s+l*1.64,2.44,r+.12),$(t,e.metalDark,.2,.05,.2,s+l*1.64,2.17,r+.12);return{lightPos:new F(s,2.28,r+.35)}}function p2(i){const{batch:t,mats:e}=i,{x:n,z:s}=oe.WELL;fe(t,e.stone,1,1.08,.9,n,.45,s,{seg:12,uv:[4,.8]}),fe(t,e.woodDark,1.08,1.12,.12,n,.92,s,{seg:12,uv:[4,.2]}),fe(t,e.wellWater,.76,.76,.05,n,.94,s,{seg:14});for(let a=0;a<8;a++){const c=a/8*Gn+.2;$(t,e.stone,.34,.16,.3,n+Math.cos(c)*.87,1.03,s+Math.sin(c)*.87,{ry:-c+Math.PI/4,uv:[.5,.25]})}for(const a of[-1,1])$(t,e.woodDark,.14,2.15,.14,n+a*.98,1.08,s,{uv:[.2,2]});$(t,e.wood,2.1,.13,.13,n,2.14,s,{uv:[2,.2]}),fe(t,e.woodDark,.09,.09,1.72,n,1.62,s,{rz:Math.PI/2,seg:8}),fe(t,e.rope,.48,.48,.1,n,1.62,s,{rz:Math.PI/2,seg:10,open:!1}),fe(t,e.rope,.02,.02,.62,n+.14,1.28,s,{seg:5}),fe(t,e.wood,.19,.15,.29,n+.14,.83,s,{seg:9}),fe(t,e.metalDark,.2,.2,.045,n+.14,.93,s,{seg:9});for(const a of[-1,1])$(t,e.roof,1.26,.12,1.72,n+a*.43,2.46,s,{rz:-a*.72,uv:[1.3,1.5]});$(t,e.roofRidge,.16,.13,1.75,n,2.87,s,{uv:[.2,1.5]});const o=new on(.19,.022,5,12,Math.PI);mi(t,e.metalDark,o,n+.14,.98,s,{uv:[1,.2]});const r=Ii(8282);for(let a=0;a<8;a++){const c=r()*Gn,l=1.2+r()*.28;fe(t,e.stemGreen,.016,.02,.22,n+Math.cos(c)*l,.11,s+Math.sin(c)*l,{seg:4}),_n(t,a%2?e.blossomWhite:e.blossomYellow,.065,n+Math.cos(c)*l,.25,s+Math.sin(c)*l,{detail:0})}}function m2(i){const{batch:t,mats:e}=i,{minX:n,maxX:s,minZ:o,maxZ:r}=oe.GARDEN,a=Ii(2626);$(t,e.gardenSoil,2.26,.14,1.95,(n+s)/2,.09,(o+r)/2,{uv:[1,1]}),$(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,o+.24,{uv:[2.2,.15]}),$(t,e.woodDark,2.38,.13,.09,(n+s)/2,.1,r-.24,{uv:[2.2,.15]}),$(t,e.woodDark,.09,.13,1.85,n+.25,.1,(o+r)/2,{uv:[.15,1.8]}),$(t,e.woodDark,.09,.13,1.85,s-.25,.1,(o+r)/2,{uv:[.15,1.8]});const c=(d,g,x)=>{$(t,e.fence,x?.065:.04,.62,x?.04:.065,d,.42,g,{uv:[.08,.6]}),$(t,e.fence,x?.075:.04,.075,x?.04:.075,d,.76,g,{rz:Math.PI/4})},l=d=>{for(let g=n+.16;g<=s-.14;g+=.235)c(g,d,!0);$(t,e.fence,s-n,.065,.045,(n+s)/2,.26,d),$(t,e.fence,s-n,.065,.045,(n+s)/2,.58,d)},u=d=>{for(let g=o+.16;g<=r-.14;g+=.235)c(d,g,!1);$(t,e.fence,.045,.065,r-o,d,.26,(o+r)/2),$(t,e.fence,.045,.065,r-o,d,.58,(o+r)/2)};l(o),l(r),u(n),u(s);for(const d of[n,s])for(const g of[o,r])$(t,e.fence,.12,.88,.12,d,.44,g,{uv:[.15,.9]}),On(t,e.fence,.09,d,.92,g,{ws:8,hs:6});$(t,e.stone,.55,.06,.42,3.62,.06,r+.35,{uv:[.8,.6]});const h=(d,g,x,m,p)=>{fe(t,e.stemGreen,.038,.055,x,d,x/2+.1,g,{rz:m,seg:6});const y=d+Math.sin(m)*x*-.96,M=.1+x*.97;for(const[L,N,E]of[[-1,.42,1],[1,.62,-1],[-1,.78,1]])On(t,e.foliageC,.2*E,y+L*.28,.1+x*N-.1,g+.06,{ws:8,hs:5,rz:L*.45,sy:.22,sz:.8});const v=y,A=M,P=g+.03;On(t,e.sunflowerCenter,.23,v,A,P,{ws:12,hs:8,sz:.28});for(let L=0;L<14;L++){const N=L/14*Gn,E=v+Math.cos(N)*.38,S=A+Math.sin(N)*.38;On(t,e.sunflowerPetal,.16,E,S,P-.02,{ws:8,hs:5,rz:N,sx:.52,sy:1,sz:.16})}for(let L=0;L<9;L++){const N=L/9*Gn+.2;On(t,e.sunflowerPetalDark,.13,v+Math.cos(N)*.27,A+Math.sin(N)*.27,P+.03,{ws:7,hs:4,rz:N,sx:.5,sy:.86,sz:.14})}};h(3.35,-6.12,1.72,-.07),h(3.56,-5.62,1.4,.08),h(1.72,-6.02,1.32,-.06);const f=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac,e.blossomRed];for(let d=0;d<34;d++){const g=n+.55+a()*(s-n-1.1),x=o+.5+a()*(r-o-1);if(Math.hypot(g-3.4,x+5.9)<.35)continue;const m=.24+a()*.3;fe(t,e.stemGreen,.018,.024,m,g,.14+m/2,x,{seg:4,rz:(a()-.5)*.25}),_n(t,e.foliageB,.13+a()*.07,g+(a()-.5)*.1,.22,x,{detail:1,sy:.75}),_n(t,f[Math.floor(a()*f.length)],.075+a()*.045,g+(a()-.5)*.08,.14+m,x+(a()-.5)*.08,{detail:0})}}function g2(i){const{batch:t,mats:e}=i,n=Ii(3131);for(let r=0;r<6;r++){const a=-11.85+r*2.02;$(t,e.fenceRustic,.16,1.08,.16,a,.52,-.64,{rz:(r%2?1:-1)*.025,uv:[.2,1]}),pn(t,e.fenceRustic,.11,.16,a,1.12,-.64,{rz:(r%2?-1:1)*.04,seg:4})}$(t,e.fenceRustic,10.25,.11,.09,-6.85,.44,-.59,{rz:.012,uv:[6,.12]}),$(t,e.fenceRustic,10.25,.11,.09,-6.85,.86,-.6,{rz:-.014,uv:[6,.12]});for(let r=0;r<6;r++){const a=-.64+r*1.92;$(t,e.fenceRustic,.16,1.1,.16,-11.86,.53,a,{rz:(r%2?-1:1)*.028,uv:[.2,1]}),pn(t,e.fenceRustic,.11,.16,-11.86,1.14,a,{seg:4})}for(const[r,a]of[[.44,.01],[.88,-.012]])$(t,e.fenceRustic,10.2,.11,.09,-11.8,r,4.25,{ry:Math.PI/2,rz:a,uv:[6,.12]});const s=-11.65,o=.35;$(t,e.woodDark,.12,2.55,.12,s,1.27,o,{uv:[.2,2.4]}),$(t,e.woodDark,1.95,.1,.09,s,1.84,o+.08,{rz:.04}),$(t,e.scarecrowShirt,.72,.74,.34,s,1.62,o+.04,{rz:.02,uv:[.7,.7]});for(const r of[-1,1])$(t,e.scarecrowShirt,.56,.24,.24,s+r*.56,1.8,o+.08,{rz:r*.08,uv:[.5,.25]}),pn(t,e.straw,.11,.34,s+r*.98,1.82,o+.08,{rz:-r*Math.PI/2,seg:6});$(t,e.scarecrowDenim,.44,.36,.36,s,1.36,o+.04,{uv:[.5,.4]}),$(t,e.straw,.2,.2,.03,s+.16,1.66,o+.22,{rz:.2}),$(t,e.straw,.16,.16,.03,s-.18,1.52,o+.22,{rz:-.2}),On(t,e.burlap,.32,s,2.25,o+.08,{ws:12,hs:9,sy:1.05}),On(t,e.ink,.045,s-.11,2.31,o+.36,{ws:6,hs:5}),On(t,e.ink,.045,s+.11,2.31,o+.36,{ws:6,hs:5}),$(t,e.strawDark,.22,.045,.04,s,2.13,o+.37,{rz:.08}),$(t,e.ink,.06,.03,.03,s-.07,2.15,o+.38,{rz:.5}),$(t,e.ink,.06,.03,.03,s+.07,2.15,o+.38,{rz:-.5}),fe(t,e.straw,.52,.56,.055,s,2.5,o+.08,{seg:14,rx:.06,rz:-.05}),pn(t,e.straw,.3,.42,s,2.73,o+.08,{seg:12,rx:.06,rz:-.06}),fe(t,e.scarecrowDenim,.31,.31,.07,s,2.58,o+.08,{seg:12,rx:.06,rz:-.05});for(let r=0;r<5;r++)pn(t,e.straw,.06,.26,s-.24+r*.12,1.25,o+.1,{rx:Math.PI+(n()-.5)*.5,seg:5})}function $c(i,t,e,n,s,o,r={}){const{batch:a,mats:c,heightAt:l}=i,u=(l?l(t,e):0)+(r.yOffset??0),h=Ii(o*131+7),f=s==="pine"?2.5:s==="birch"?3.1:2.9;if(s==="pine"){fe(a,c.bark,.17*n,.32*n,f*n,t,u+f*n*.5,e,{seg:7,uv:[1,2]});const d=4;for(let g=0;g<d;g++){const x=(1.75-g*.34)*n,m=(2.3-g*.18)*n,p=u+(2.25+g*1.02)*n;pn(a,g%2?c.foliagePine:c.foliagePine2,x,m,t,p,e,{seg:8,ry:h()*Gn})}}else{const d=s==="birch"?c.barkBirch:c.bark;fe(a,d,.2*n,.42*n,f*n,t,u+f*n*.5,e,{seg:8,uv:s==="birch"?[1,2.2]:[1.5,2]}),pn(a,d,.55*n,.5*n,t,u+.2*n,e,{seg:8,ry:h()*3}),s==="oak"&&(fe(a,c.bark,.1*n,.2*n,1.7*n,t+.52*n,u+3.2*n,e+.1*n,{rz:-.8,seg:6}),fe(a,c.bark,.08*n,.17*n,1.5*n,t-.45*n,u+3.5*n,e-.18*n,{rz:.72,seg:6}));const g=s==="birch"?[c.foliageLight,c.foliageWarm,c.foliageC]:[c.foliageA,c.foliageB,c.foliageC,c.foliageB,c.foliageWarm],x=s==="birch"?6:8,m=s==="birch"?3.5:3.7,p=s==="birch"?.95:1.45;for(let y=0;y<x;y++){const M=y/x*Gn+h()*.9,v=(y===0?0:(.45+h()*.65)*p)*n,A=(y===0?1.9:1.1+h()*.62)*n*(s==="birch"?.88:1),P=u+(y===0?m+1.75:m+h()*1.85)*n;_n(a,g[Math.floor(h()*g.length)],A,t+Math.cos(M)*v,P,e+Math.sin(M)*v,{detail:1,ry:h()*Gn,sx:1.06+h()*.14,sy:.8+h()*.2,sz:1+h()*.14})}}}function x2(i){const t=[[-15.9,3.4,1.28,"oak",11],[-14.7,-4.6,1.08,"birch",17],[-2.6,-15.6,1.32,"oak",23],[11.3,8.6,1.16,"oak",31],[18.4,6.6,1.24,"birch",37],[.7,-18.2,1.1,"oak",41],[-18.2,11.4,1.24,"oak",53],[9.9,13.8,1.05,"oak",59],[-13.2,14.5,1.12,"birch",61],[17,14.6,1.18,"oak",67],[22.4,-9.6,1.3,"oak",71],[-6,17.8,1.2,"oak",73],[-4.8,-21.5,1.38,"pine",79],[7.6,-22.8,1.4,"pine",83],[22,-18.3,1.25,"pine",89],[-21.5,-12.5,1.42,"oak",97]];for(const[n,s,o,r,a]of t)$c(i,n,s,o,r,a);i.heroTrees=t;const e=Ii(424242);for(let n=0;n<54;n++){const s=n/54*Gn+e()*.08,o=35.5+e()*12,r=Math.cos(s)*o,a=Math.sin(s)*o,c=e()<.42?"pine":e()<.85?"oak":"birch";$c(i,r,a,(c==="pine"?1.35:1.25)+e()*.55,c,500+n)}for(let n=0;n<36;n++){const s=n/36*Gn+e()*.15+.05,o=52+e()*14;$c(i,Math.cos(s)*o,Math.sin(s)*o,1.5+e()*.6,e()<.55?"pine":"oak",900+n)}}function v2(i){const{batch:t,mats:e}=i,n=Ii(717171),s=[e.foliageA,e.foliageB,e.foliageC,e.foliageDark],o=[e.blossomPink,e.blossomYellow,e.blossomWhite,e.blossomLilac],r=[[-13,.7,.8],[-13.2,8.6,.75],[-7.6,-7.5,.8],[-14.9,-8.2,1],[10.6,-7.2,.8],[9.9,3.9,.6],[3.3,-4,.55],[-1.5,-.8,.55],[17.8,2,.85],[9.5,-4.9,.6],[-12.7,12.3,.8],[5,13,.7],[-1.9,12.4,.65],[14.4,11.5,.85],[-18.6,-1.2,.9],[20.8,2.8,.9],[1.4,-13.6,.7],[-7,-16.2,.9],[9.8,-13.2,.7],[-2.9,-8.4,.6]];for(const[c,l,u]of r){const h=i.heightAt(c,l),f=3+Math.floor(n()*3);for(let d=0;d<f;d++){const g=(.42+n()*.32)*u*1.25;_n(t,s[Math.floor(n()*s.length)],g,c+(n()-.5)*u*1.3,h+g*.6,l+(n()-.5)*u*1.1,{detail:1,sy:.85+n()*.15,ry:n()*3})}if(n()<.65)for(let d=0;d<5;d++)_n(t,o[Math.floor(n()*o.length)],.075+n()*.03,c+(n()-.5)*u*1.5,h+.45*u+n()*.35,l+u*.35+n()*.3*u,{detail:0})}const a=[e.rock,e.rockLight,e.rockDark];for(let c=0;c<46;c++){let l=0,u=0,h=!1;for(let g=0;g<20&&!h;g++){const x=n()*Gn,m=6+Math.sqrt(n())*32;l=Math.cos(x)*m,u=Math.sin(x)*m,h=i.isFreeGround(l,u,1)}if(!h)continue;const f=i.heightAt(l,u),d=.22+n()*.5;_n(t,a[Math.floor(n()*a.length)],d,l,f+d*.42,u,{detail:0,sy:.6+n()*.3,sx:.85+n()*.5,ry:n()*Gn,rz:(n()-.5)*.4})}}function _2(i){const{batch:t,mats:e,heightAt:n}=i,s=Ii(999111);[[-115,-110,34,38,30],[-62,-150,42,48,36],[-12,-128,26,30,26],[48,-155,48,54,40],[96,-118,36,42,32],[135,-50,32,36,30],[-150,-40,30,34,28],[-88,-190,50,62,42],[12,-200,44,50,38],[112,-190,52,58,44],[160,20,34,38,32],[-170,40,38,40,34],[-90,140,34,38,32],[135,100,30,34,30]].forEach(([r,a,c,l,u],h)=>{const f=n(r,a)-4;pn(t,h%2?e.mountainFar:e.mountain,c,l,r,f+l/2,a,{seg:6+h%3,ry:s()*Gn,sz:u/c}),(h===1||h===3||h===7)&&pn(t,e.snow,c*.3,l*.26,r,f+l*.9,a,{seg:6,ry:s()*Gn,sz:u/c})})}function y2(i){const{batch:t,mats:e}=i;$(t,e.woodDark,.12,1.15,.12,2.08,.57,5.62,{rz:-.04}),$(t,e.mailbox,.34,.28,.58,2.08,1.22,5.62,{uv:[.4,.3]}),fe(t,e.mailbox,.17,.17,.58,2.08,1.36,5.62,{rx:Math.PI/2,seg:10,open:!1}),$(t,e.terracotta,.06,.25,.06,2.28,1.46,5.5),$(t,e.terracotta,.16,.1,.05,2.36,1.55,5.5);for(const[o,r,a]of[[4.18,-5.15,1],[6.95,-5.2,.85]]){pn(t,e.terracotta,.28*a,.46*a,o,.23*a+.06,r,{seg:9}),fe(t,e.terracotta,.31*a,.31*a,.08,o,.46*a+.06,r,{seg:9});for(let c=0;c<4;c++){const l=c/4*Gn+.4;_n(t,c%2?e.foliageB:e.foliageC,.17*a,o+Math.cos(l)*.14*a,.66*a+.06,r+Math.sin(l)*.14*a,{detail:1,sy:.9}),_n(t,c%2?e.blossomPink:e.blossomYellow,.08*a,o+Math.cos(l)*.2*a,.82*a+.06,r+Math.sin(l)*.2*a,{detail:0})}}const n=-1.25,s=9.15;$(t,e.wood,.85,.3,.56,n,.55,s,{rx:.16,uv:[.8,.5]}),$(t,e.metalDark,.95,.07,.66,n,.42,s,{rx:.14}),fe(t,e.metalDark,.27,.27,.1,n+.15,.27,s+.5,{rz:Math.PI/2,seg:12}),$(t,e.woodDark,.08,.08,1.15,n-.55,.66,s-.42,{rx:-.42}),$(t,e.woodDark,.08,.08,.05,n-.55,.88,s-.95,{rx:0});for(let o=0;o<4;o++)pn(t,e.produceCarrot,.075,.34,n-.22+o*.15,.72,s+(o%2?.08:-.07),{rx:.5,rz:1.1+o*.15,seg:6});$(t,e.wood,1.6,.1,.45,9.8,.48,-1.35,{ry:.35,uv:[1.5,.4]}),$(t,e.wood,1.6,.42,.09,10.05,.8,-1.62,{ry:.35,rx:-.16,uv:[1.5,.4]});for(const o of[-1,1])$(t,e.woodDark,.11,.46,.42,9.8+o*.62,.25,-1.35-o*.22,{ry:.35,uv:[.2,.5]}),$(t,e.woodDark,.1,1,.1,10.05+o*.62,.5,-1.62-o*.22,{ry:.35,rx:-.16,uv:[.2,.9]});fe(t,e.woodDark,.075,.1,2.65,2.82,1.32,4.15,{seg:8,uv:[.2,2.4]}),$(t,e.woodDark,.62,.08,.08,2.56,2.56,4.15),fe(t,e.metalDark,.014,.014,.22,2.32,2.42,4.15,{seg:5}),$(t,e.lantern,.19,.26,.19,2.32,2.22,4.15),$(t,e.metalDark,.27,.055,.27,2.32,2.38,4.15),$(t,e.metalDark,.23,.05,.23,2.32,2.06,4.15),$(t,e.wood,.9,.16,.5,-1.38,.08,4.35,{uv:[.9,.5]}),$(t,e.woodCream,.7,.2,.7,.75,.68,-5.55,{uv:[.8,.25]}),$(t,e.wood,.58,.42,.58,.75,.95,-5.55,{uv:[.7,.5]}),$(t,e.woodCream,.66,.14,.66,.75,1.21,-5.55,{uv:[.8,.2]}),pn(t,e.beehiveRoof,.52,.32,.75,1.43,-5.55,{seg:4,ry:Math.PI/4});for(const o of[-1,1])$(t,e.woodDark,.08,.55,.08,.75+o*.28,.3,-5.55);$(t,e.ink,.16,.05,.03,.75,.86,-5.25)}const Yc={wheat:1.5,carrot:1.12,pumpkin:1.08};function Ei(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const n0=new F,i0=new Kn,s0=new Dn,o0=new F;function zn(i,t=0,e=0,n=0,s=0,o=0,r=0,a=1,c=1,l=1){return s0.set(s,o,r,"YXZ"),i0.setFromEuler(s0),n0.set(t,e,n),o0.set(a,c,l),i.applyMatrix4(new ye().compose(n0,i0,o0)),i}function Nn(i,t){const e=i.index?i.toNonIndexed():i,n=new zt(t),s=e.attributes.position.count,o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=n.r,o[r*3+1]=n.g,o[r*3+2]=n.b;return e.setAttribute("color",new We(o,3)),e}function Ti(i){const t=i.filter(Boolean),e=Fo(t,!1);return e?(t.forEach(n=>n.dispose()),e):(console.warn("ReFarm: crop geometry merge failed"),t[0])}function xn(i,t,e,n,s,o,r=0,a=0,c=.06,l=0){const u=new Rn(t,i,1,3),h=u.attributes.position;for(let f=0;f<h.count;f++){const g=(h.getY(f)+i/2)/i;h.setX(f,h.getX(f)*(1-.86*g)+c*g*g)}return u.translate(0,i/2,0),zn(u,n,s,o,l,r,a),Nn(u,e)}function M2(){const i=[];{const t=Ei(101),e=[],n=["#7ba94c","#90bd5b","#6d9d44","#a2c96b"];for(let s=0;s<4;s++)for(let o=0;o<4;o++){const r=-.82+o*.55+(t()-.5)*.18,a=-.78+s*.52+(t()-.5)*.18,c=.15+t()*.11,l=n[Math.floor(t()*n.length)];e.push(xn(c,.07,l,r,0,a,t()*6.28,.45+t()*.35,.03+t()*.04)),e.push(xn(c*.85,.06,l,r,0,a,t()*6.28,-(.4+t()*.4),-(.02+t()*.04))),t()<.55&&e.push(xn(c*.65,.055,"#a8cd70",r+.05,0,a-.03,t()*6.28,.15,.03))}i.push(Ti(e))}{const t=Ei(202),e=[],n=["#7fa54a","#8fb658","#6f9942","#9bc15f"],s=["#8ab556","#77a449","#9dc565"];for(let o=0;o<4;o++)for(let r=0;r<5;r++){const a=-.84+r*.42+(t()-.5)*.14,c=-.78+o*.52+(t()-.5)*.14,l=.52+t()*.2,u=(t()-.5)*.22;e.push(xn(l,.06,n[Math.floor(t()*n.length)],a,0,c,t()*6.28,u,(t()-.5)*.08)),e.push(xn(.34+t()*.1,.07,s[Math.floor(t()*s.length)],a,l*.18,c,t()*6.28,.55+t()*.35,.08)),e.push(xn(.3+t()*.1,.065,s[Math.floor(t()*s.length)],a,l*.34,c,t()*6.28,-(.55+t()*.35),-.08))}i.push(Ti(e))}{const t=Ei(303),e=[],n=["#c9a04b","#d4b05a","#bd9442"],s=["#edbf58","#f4cd6d","#e7b34b","#f0c45f"],o=["#d8b762","#c9a34e","#e3c06b"];for(let r=0;r<4;r++)for(let a=0;a<5;a++){const c=-.85+a*.425+(t()-.5)*.15,l=-.8+r*.53+(t()-.5)*.15,u=.74+t()*.16,h=(t()-.5)*.28,f=t()*6.28;e.push(xn(u,.06,n[Math.floor(t()*n.length)],c,0,l,f,h,(t()-.5)*.08)),e.push(xn(.32+t()*.1,.07,o[Math.floor(t()*o.length)],c,u*.26,l,t()*6.28,.5+t()*.4,.09)),e.push(xn(.28+t()*.08,.065,o[Math.floor(t()*o.length)],c,u*.46,l,t()*6.28,-(.5+t()*.4),-.08));const d=c+Math.sin(h)*u*.86,g=u*.97,x=new Jt(1,6,5);x.scale(.082,.215,.082),zn(x,d,g,l,0,f,h*1.35),e.push(Nn(x,s[Math.floor(t()*s.length)]));for(let m=0;m<2;m++){const p=new Jt(1,5,4);p.scale(.055,.11,.055),zn(p,d+Math.cos(f+m*1.5)*.055,g-.11-m*.08,l+Math.sin(f+m*1.5)*.055,0,f,h*1.35+(m?.25:-.25)),e.push(Nn(p,s[Math.floor(t()*s.length)]))}}i.push(Ti(e))}return i}function w2(){const i=[],n=(s,o,r)=>[-.68+r*.68+(s()-.5)*.2,-.68+o*.46+(s()-.5)*.16];{const s=Ei(404),o=[],r=["#73a047","#88b558","#63903e","#9bc466"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=3;for(let f=0;f<h;f++){const d=.16+s()*.12;o.push(xn(d,.06,r[Math.floor(s()*r.length)],l+(s()-.5)*.08,0,u+(s()-.5)*.08,f/h*6.28+s(),.35+s()*.4,.04+s()*.03))}}i.push(Ti(o))}{const s=Ei(505),o=[],r=["#5f9845","#75aa52","#8dbb61","#538a3b"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new Jt(1,7,5);h.scale(.115,.085,.115),zn(h,l,.09,u,0,s()*6.28,0),o.push(Nn(h,s()<.5?"#eb8a3b":"#f09440"));for(let f=0;f<4;f++){const d=.28+s()*.14;o.push(xn(d,.095,r[Math.floor(s()*r.length)],l,.04,u,f/4*6.28+s()*.5,.4+s()*.4,.07))}}i.push(Ti(o))}{const s=Ei(606),o=[],r=["#4f8a3c","#639c47","#79ae54","#8bc063","#477e36"];for(let a=0;a<4;a++)for(let c=0;c<3;c++){const[l,u]=n(s,a,c),h=new Jt(1,8,6);h.scale(.155,.12,.155),zn(h,l,.12,u,(s()-.5)*.25,s()*6.28,(s()-.5)*.25),o.push(Nn(h,s()<.45?"#ee8a38":s()<.8?"#f39845":"#e67e31"));const f=new pe(.17,.2,.035,8);zn(f,l,.04,u),o.push(Nn(f,"#5a3f2b"));for(let d=0;d<6;d++){const g=.38+s()*.2;o.push(xn(g,.105,r[Math.floor(s()*r.length)],l+(s()-.5)*.06,.07,u+(s()-.5)*.06,d/6*6.28+s()*.5,.38+s()*.42,.07+s()*.04))}}i.push(Ti(o))}return i}function b2(){const i=[],t=[[-.55,.45],[.5,.38],[.05,-.5],[-.58,-.45],[.62,-.35]],e=(n,s,o,r,a,c=.07)=>{const l=new Jt(1,7,4);l.scale(r,.032,r*.82),zn(l,s,c,o,0,0,0),n.push(Nn(l,a))};{const n=Ei(707),s=[],o=["#5b8d45","#6b9b4f","#7eaa5c"];for(const[r,a]of t){e(s,r+.1,a,.25+n()*.08,o[Math.floor(n()*o.length)]),e(s,r-.16,a+.08,.2+n()*.06,o[Math.floor(n()*o.length)],.085);for(let c=0;c<2;c++)s.push(xn(.12+n()*.08,.075,"#96bf63",r+(n()-.5)*.2,.05,a+(n()-.5)*.2,n()*6.28,(n()-.5)*.7,.04))}i.push(Ti(s))}{const n=Ei(808),s=[],o=["#568942","#67984d","#7aa75a","#4d7e3b"];for(let r=0;r<4;r++){const a=new on(.42+n()*.28,.028,5,10,Math.PI*(.65+n()*.35));zn(a,-.55+r*.38,.085,r%2?.2:-.18,Math.PI/2,n()*3+r,0),s.push(Nn(a,"#5d8f45"))}for(const[r,a]of t)if(e(s,r,a,.34+n()*.08,o[Math.floor(n()*o.length)],.09),e(s,r+.25*(n()-.3),a-.22,.27+n()*.07,o[Math.floor(n()*o.length)],.11),n()<.72){const c=new Jt(1,6,4);c.scale(.095,.07,.095),zn(c,r-.15+n()*.3,.2,a+(n()-.5)*.25),s.push(Nn(c,n()<.5?"#f4cc4f":"#f7d66d")),s.push(xn(.16,.05,"#7ba257",r-.15,.04,a+.1,n()*3,.1,.02))}i.push(Ti(s))}{const n=Ei(909),s=[],o=["#4f833d","#629349","#76a356","#467638"],r=[[-.72,.05],[.72,.02],[0,.78],[-.38,-.7],[.42,-.72],[-.68,.72],[.7,.68]];for(const[l,u]of r)e(s,l+(n()-.5)*.1,u+(n()-.5)*.1,.3+n()*.1,o[Math.floor(n()*o.length)],.1+n()*.09);const a=[[-.42,.22,.36,"#eb8838"],[.4,.26,.33,"#f09242"],[-.02,-.42,.4,"#e98034"],[.58,-.4,.24,"#f39a47"]];for(const[l,u,h,f]of a){for(let p=0;p<6;p++){const y=p/6*Math.PI*2,M=new Jt(1,7,6);M.scale(h*.5,h*.76,h*.34);const v=l+Math.cos(y)*h*.42,A=u+Math.sin(y)*h*.42;zn(M,v,h*.62,A,0,-y-Math.PI/2,0),s.push(Nn(M,f))}const g=new Jt(1,8,6);g.scale(h*.62,h*.8,h*.62),zn(g,l,h*.63,u),s.push(Nn(g,f));const x=new pe(h*.11,h*.16,h*.42,6);zn(x,l,h*1.38,u,.22,0,.16),s.push(Nn(x,"#5e7b3f"));const m=new on(h*.24,.022,4,8,Math.PI*1.3);zn(m,l+h*.5,h*.95,u+h*.2,.5,n()*3,.4),s.push(Nn(m,"#6f984e"))}const c=new Jt(1,6,4);c.scale(.1,.075,.1),zn(c,.08,.27,.58),s.push(Nn(c,"#f6ce52")),i.push(Ti(s))}return i}function Zc(i=1){const t=Ei(i*977+13),e=[],n=["#6e9c4a","#81ac57","#5e8c41","#93bb66","#78a550"];for(let o=0;o<14;o++){const r=t()*Math.PI*2,a=Math.sqrt(t())*.86,c=Math.cos(r)*a,l=Math.sin(r)*a,u=.18+t()*.22,h=n[Math.floor(t()*n.length)];e.push(xn(u,.075,h,c,0,l,t()*6.28,.3+t()*.5,.04,0)),e.push(xn(u*.8,.07,h,c,0,l,t()*6.28,-(.3+t()*.5),-.04,0))}const s=["#f7efdc","#f6d45c","#f2b1c2"];for(let o=0;o<4;o++){const r=t()*6.28,a=.25+t()*.55,c=Math.cos(r)*a,l=Math.sin(r)*a;e.push(xn(.26,.03,"#6c9847",c,0,l,0,(t()-.5)*.3,.02,0));const u=new Jt(1,5,4);u.scale(.065,.05,.065),zn(u,c,.27,l),e.push(Nn(u,s[Math.floor(t()*s.length)]))}return Ti(e)}function S2(){const i=M2(),t=w2(),e=b2();return{wheat:i,carrot:t,pumpkin:e}}const r0=Math.PI*2;function E2(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function T2(i,t,e){const n=e.x,s=e.z,o=e.floorY,r=new de;r.name="rosewood-interior",r.visible=!1;const a=new $l,c=(q,tt={})=>new vn({color:q,roughness:.86,metalness:0,...tt}),l=new vn({map:t.wood,color:14200444,roughness:.8}),u=new vn({map:t.wood,color:10976082,roughness:.86}),h=c(11950659),f=c(15785920),d=c(8231794),g=c(6259081),x=c(16049866),m=c(9283960),p=c(13732982),y=c(14988380),M=c(16511711),v=c(13404770),A=c(16049352),P=c(5210247,{roughness:.55,metalness:.15}),L=c(15919058,{roughness:.55}),N=c(13207637,{roughness:.35,metalness:.55}),E=c(15984851,{roughness:.45}),S=c(9152648,{roughness:.5}),O=c(6589076,{roughness:.5}),Z=c(15918280,{roughness:.9}),et=c(3945001,{roughness:.85}),rt=c(7769966,{roughness:.96}),ot=c(12942697,{roughness:.96}),Q=c(15852488,{roughness:.96}),at=[c(11096893),c(4812403),c(14528860),c(6520922),c(8805195),c(9075368)].map(q=>q),st=c(13195330,{roughness:.6}),Dt=c(8562008,{roughness:.7}),z=(q,tt,Y,X,K,dt,St,vt={})=>$(a,q,tt,Y,X,n+K,dt,s+St,vt),ct=(q,tt,Y,X,K,dt,St,vt={})=>fe(a,q,tt,Y,X,n+K,dt,s+St,vt),Mt=(q,tt,Y,X,K,dt={})=>On(a,q,tt,n+Y,X,s+K,dt),Xt=(q,tt,Y,X,K,dt={})=>_n(a,q,tt,n+Y,X,s+K,dt),Bt=(q,tt,Y,X,K,dt,St={})=>pn(a,q,tt,Y,n+X,K,s+dt,St),Ot=(q,tt,Y,X,K,dt={})=>mi(a,q,tt,n+Y,X,s+K,dt),j=o+2.95,ut=9.46,yt=7.44;z(l,ut,.18,yt,0,o-.09,0,{uv:[9,7]});for(let q=-4;q<=4;q++)z(u,.028,.012,yt-.2,q*.92,o+.004,0);z(i.plaster,.24,3.12,yt+.2,-4.7,o+1.5,0,{uv:[1,3.4]}),z(i.plaster,.24,3.12,yt+.2,4.7,o+1.5,0,{uv:[1,3.4]}),z(i.plaster,ut+.24,3.12,.24,0,o+1.5,-3.66,{uv:[7,3.4]}),z(i.plaster,ut+.24,3.12,.24,0,o+1.5,3.66,{uv:[7,3.4]}),z(i.woodDark,ut+.2,.18,yt+.2,0,j+.09,0,{uv:[8,7]}),z(i.woodCream,ut-.3,.035,yt-.3,0,j-.012,0,{uv:[8,7]}),z(i.woodCream,ut-.2,.12,.12,0,j-.06,-3.48,{uv:[8,.2]}),z(i.woodCream,ut-.2,.12,.12,0,j-.06,3.48,{uv:[8,.2]}),z(i.woodCream,.12,.12,yt-.3,-4.54,j-.06,0,{uv:[.2,7]}),z(i.woodCream,.12,.12,yt-.3,4.54,j-.06,0,{uv:[.2,7]});for(const q of[-3.3,-1.2,.9,3])z(i.woodDark,ut-.1,.16,.2,0,j-.09,q,{uv:[8,.25]});z(i.woodDark,.2,.14,yt-.2,.1,j-.07,0,{uv:[.25,7]}),z(i.woodCream,8.9,.78,.06,0,o+.41,-3.51,{uv:[8,.8]}),z(i.woodCream,.06,.78,7,-4.56,o+.41,0,{uv:[.8,7]}),z(i.woodCream,.06,.78,7,4.56,o+.41,0,{uv:[.8,7]}),z(i.woodCream,8.9,.78,.06,0,o+.41,3.51,{uv:[8,.8]}),z(i.woodDark,8.94,.08,.11,0,o+.83,-3.49,{uv:[8,.2]}),z(i.woodDark,.11,.08,7.04,-4.54,o+.83,0,{uv:[.2,7]}),z(i.woodDark,.11,.08,7.04,4.54,o+.83,0,{uv:[.2,7]}),z(i.woodDark,8.94,.08,.11,0,o+.83,3.49,{uv:[8,.2]}),z(i.woodDark,8.9,.16,.09,0,o+.08,-3.49,{uv:[8,.2]}),z(i.woodDark,.09,.16,7,-4.53,o+.08,0,{uv:[.2,7]}),z(i.woodDark,.09,.16,7,4.53,o+.08,0,{uv:[.2,7]}),z(i.woodDark,3.5,.16,.09,-2.65,o+.08,3.49,{uv:[4,.2]}),z(i.woodDark,3.5,.16,.09,2.65,o+.08,3.49,{uv:[4,.2]});const Lt=new fn({color:13625588});function Ht(q,tt,Y,X,K){z(i.woodCream,Y+.26,.12,.16,q,K+X/2+.06,tt+.06),z(i.woodCream,Y+.26,.12,.16,q,K-X/2-.06,tt+.06),z(i.woodCream,.12,X,.16,q-Y/2-.06,K,tt+.06),z(i.woodCream,.12,X,.16,q+Y/2+.06,K,tt+.06),z(i.woodCream,.055,X,.09,q,K,tt+.1),z(i.woodCream,Y,.055,.09,q,K,tt+.1),z(i.woodCream,Y+.34,.08,.26,q,K-X/2-.17,tt+.15);const dt=new ht(new Rn(Y,X),Lt);dt.position.set(n+q,K,s+tt+.02),r.add(dt),ct(i.metalDark,.025,.025,Y+.85,q,K+X/2+.28,tt+.24,{rz:Math.PI/2,seg:6});for(const St of[-1,1]){const vt=q+St*(Y/2+.26);z(v,.3,X+.56,.07,vt,K+.02,tt+.2,{uv:[.3,2]}),z(v,.36,.13,.1,vt,K-X/2+.16,tt+.22,{uv:[.4,.2]});for(let Zt=0;Zt<3;Zt++)z(i.woodDark,.018,X+.42,.075,vt-.1+Zt*.1,K+.04,tt+.205)}}Ht(.35,-3.53,1.55,1.05,o+1.98);for(const[q,tt,Y]of[[-.08,.86,S],[.55,.72,O]]){ct(Y,.1*tt,.075*tt,.16*tt,q,o+1.31,-3.36,{seg:8});for(let X=0;X<4;X++)Xt(i.foliageC,.085*tt,q+Math.cos(X*1.57)*.055,o+1.44+X%2*.03,-3.36+Math.sin(X*1.57)*.055,{detail:0})}{const q=o+2.02,tt=-.65,Y=4.53,X=.95,K=.9;z(i.woodCream,.14,.11,X+.24,Y-.05,q+K/2+.055,tt),z(i.woodCream,.14,.11,X+.24,Y-.05,q-K/2-.055,tt),z(i.woodCream,.14,K,.11,Y-.05,q,tt-X/2-.055),z(i.woodCream,.14,K,.11,Y-.05,q,tt+X/2+.055),z(i.woodCream,.09,K,.05,Y-.09,q,tt),z(i.woodCream,.09,.05,X,Y-.09,q,tt),z(i.woodCream,.24,.08,X+.3,Y-.12,q-K/2-.16,tt);const dt=new ht(new Rn(X,K),Lt);dt.position.set(n+Y-.02,q,s+tt),dt.rotation.y=-Math.PI/2,r.add(dt),ct(i.metalDark,.023,.023,X+.8,Y-.2,q+K/2+.25,tt,{rx:Math.PI/2,seg:6});for(const St of[-1,1])z(v,.06,K+.46,.27,Y-.18,q+.01,tt+St*(X/2+.24),{uv:[.3,2]}),z(v,.08,.12,.33,Y-.19,q-K/2+.14,tt+St*(X/2+.24))}{const K=o+1.06;z(i.woodCream,.16,2.12+.2,.18,0-1.02/2-.07,K+.02,3.5-.02,{uv:[.2,2]}),z(i.woodCream,.16,2.12+.2,.18,0+1.02/2+.07,K+.02,3.5-.02,{uv:[.2,2]}),z(i.woodCream,1.02+.36,.18,.2,0,K+2.12/2+.08,3.5-.02,{uv:[1.2,.2]}),z(i.matDoor,1.02,2.12,.12,0,K,3.5-.01,{uv:[.9,2]});for(const dt of[-.22,.22])for(const[St,vt]of[[o+.58,.72],[o+1.52,.92]])z(i.matDoorDark,.3,vt,.035,0+dt,St,3.5-.075,{uv:[.35,1]}),z(i.matDoor,.24,vt-.08,.04,0+dt,St,3.5-.085,{uv:[.3,.9]});Mt(i.brass,.055,0+.37,o+1.06,3.5-.13,{ws:8,hs:6}),z(i.brass,.04,.16,.04,0+.37,o+.98,3.5-.13),z(i.brass,.52,.07,.02,0,o+1.98,3.5-.085),z(i.brass,.22,.15,.02,0,o+1.98,3.5-.086),z(i.wood,1.3,.05,.42,-1.15,o+.025,3.12,{uv:[1.2,.4]}),z(i.woodDark,1.2,.13,.07,1.62,o+1.62,3.51,{uv:[1,.2]});for(let dt=0;dt<3;dt++)ct(i.wood,.035,.045,.12,1.25+dt*.34,o+1.56,3.44,{rx:Math.PI/2,seg:6});ct(i.straw,.26,.3,.045,1.59,o+1.5,3.42,{rx:Math.PI/2,seg:12}),ct(i.straw,.14,.17,.15,1.59,o+1.5,3.35,{rx:Math.PI/2,seg:10}),z(ot,.16,.72,.06,1.25,o+1.15,3.42,{rz:.04,uv:[.2,.8]}),z(A,.17,.09,.07,1.25,o+.87,3.42),z(i.strawDark,1.15,.018,.55,0,o+.012,3.06,{uv:[1.1,.5]}),z(i.straw,1.02,.02,.43,0,o+.017,3.06,{uv:[1,.4]})}const ne=new de;{z(i.stone,.52,2.6,2.3,-4.44,o+1.38,.5,{uv:[.8,3.4]}),z(i.stone,.74,.16,2.42,-4.32,o+.08,.5,{uv:[1,.4]}),z(i.brick,.56,.14,2.38,-4.3,o+.17,.5,{uv:[1,.3]}),z(i.ink,.06,1.08,1.3,-4.165,o+.73,.5),z(i.stone,.56,1.08,.42,-4.27,o+.73,.5-.84,{uv:[.9,1.2]}),z(i.stone,.56,1.08,.42,-4.27,o+.73,.5+.84,{uv:[.9,1.2]}),z(i.woodDark,.64,.2,2.5,-4.25,o+1.4,.5,{uv:[.6,1.6]}),z(i.woodCream,.76,.12,2.68,-4.2,o+1.56,.5,{uv:[.8,2.4]}),z(i.stone,.46,1.3,2.14,-4.42,o+2.26,.5,{uv:[.8,2]});for(const dt of[-1,1])z(i.metalDark,.5,.06,.06,-4.02,o+.26,.5+dt*.34);ct(i.woodDark,.08,.09,.74,-4.04,o+.3,.5-.05,{rx:Math.PI/2,seg:7}),ct(i.woodDark,.075,.09,.68,-4,o+.38,.5+.06,{rx:Math.PI/2,rz:.25,seg:7}),ct(i.woodDark,.07,.085,.6,-4.08,o+.31,.5+.16,{rx:Math.PI/2,rz:-.35,seg:7});for(const[dt,St,vt]of[[.5-.85,.24,1],[.5-.66,.17,.85]])ct(E,.045*vt,.055*vt,St,-4.18,o+1.62+St/2,dt,{seg:8}),Xt(new fn({color:16765562,toneMapped:!1}),.035,-4.18,o+1.65+St,dt,{detail:0});z(i.woodDark,.07,.62,.86,-4.175,o+2.18,.5,{uv:[.1,.7]}),z(Z,.035,.5,.72,-4.13,o+2.18,.5),z(O,.02,.18,.72,-4.105,o+2.08,.5),z(i.foliageC,.02,.16,.3,-4.095,o+2.26,.5-.16,{rz:.5}),z(i.blossomPink,.022,.07,.07,-4.085,o+2.32,.5+.18,{rz:.6}),Mt(S,.13,-4.15,o+1.76,.5+.92,{sy:1.2});for(let dt=0;dt<4;dt++)ct(i.cattail,.014,.018,.42,-4.13,o+2.02,.5+.86+dt*.045,{rz:(dt-1.5)*.1,seg:5}),Xt(i.blossomYellow,.055,-4.08+dt%2*.04,o+2.2+dt*.025,.5+.84+dt*.06,{detail:0});z(i.terracotta,.03,.3,.6,-4.13,o+.5,.5);const tt=new fn({color:16744765,transparent:!0,opacity:.92,toneMapped:!1}),Y=new fn({color:16768902,transparent:!0,opacity:.96,toneMapped:!1}),X=[[0,.3,0,.17,.62,tt],[-.01,.25,-.15,.13,.46,tt],[-.01,.25,.14,.12,.5,tt],[.02,.22,0,.1,.4,Y],[.02,.2,.1,.075,.32,Y]],K=[];for(const[dt,St,vt,Zt,G,bt]of X){const At=new ht(new dn(Zt,G,6),bt);At.position.set(dt,St,vt),At.userData={baseX:dt,baseZ:vt,baseH:G,baseR:Zt,phase:Math.random()*r0},ne.add(At),K.push(At)}ne.position.set(n-4.03,o+.17,s+.5),r.add(ne);var me=K}const B=new Sr(16751182,22,8.5,1.8);B.position.set(n-3.5,o+.95,s+.5),r.add(B);{for(const K of[-1,1])for(const dt of[-1,1])z(i.woodDark,.13,.3,.13,-3+K*.72,o+.15,-2.2+dt*1,{uv:[.2,.3]});z(i.wood,1.72,.24,2.24,-3,o+.3,-2.2,{uv:[1.8,2.2]}),z(i.woodDark,1.8,1.05,.12,-3,o+.7,-2.2-1.12,{uv:[1.8,1]}),z(i.wood,1.74,.2,.1,-3,o+1.2,-2.2-1.12,{uv:[1.8,.2]}),z(i.woodDark,1.8,.56,.11,-3,o+.44,-2.2+1.1,{uv:[1.8,.6]}),z(i.wood,1.74,.1,.15,-3,o+.73,-2.2+1.1,{uv:[1.8,.15]}),z(M,1.55,.26,2.08,-3,o+.55,-2.2,{uv:[1.6,2]});const Y=-2.2+.36,X=o+.7;z(m,1.58,.09,1.36,-3,X,Y,{uv:[1.6,1.4]});for(let K=0;K<3;K++)for(let dt=0;dt<4;dt++){const St=[p,x,y,m][(K*3+dt*2+(K===1?1:0))%4];z(St,.35,.025,.39,-3-.58+dt*.387,X+.052,Y-.44+K*.44)}z(p,1.62,.09,.3,-3,o+.77,-2.2+.86,{uv:[1.6,.35]}),z(x,1.63,.04,.08,-3,o+.81,-2.2+.78),Mt(M,.48,-3-.36,o+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),Mt(M,.48,-3+.36,o+.84,-2.2-.74,{sx:1.22,sy:.42,sz:.72,ws:12,hs:8}),Mt(ot,.3,-3,o+.9,-2.2-.5,{sx:1.15,sy:.42,sz:.72,ws:10,hs:7}),z(i.wood,1,.38,.44,-3+.1,o+.2,-2.2+1.42,{uv:[1,.5]}),z(i.woodCream,1.06,.07,.5,-3+.1,o+.42,-2.2+1.42),z(A,.7,.12,.36,-3+.1,o+.52,-2.2+1.42),z(v,.68,.04,.34,-3+.1,o+.6,-2.2+1.42),z(i.wood,.5,.5,.46,-1.78,o+.3,-3,{uv:[.5,.6]}),z(i.woodCream,.56,.06,.52,-1.78,o+.58,-3),z(i.woodDark,.4,.19,.035,-1.78,o+.42,-2.76),Mt(i.brass,.032,-1.78,o+.42,-2.73,{ws:7,hs:5});for(const K of[-1,1])for(const dt of[-1,1])z(i.woodDark,.055,.1,.055,-1.78+K*.2,o+.05,-3+dt*.18);ct(O,.1,.13,.06,-1.78,o+.64,-3,{seg:10}),ct(i.brass,.025,.035,.22,-1.78,o+.77,-3,{seg:6}),Bt(A,.18,.24,-1.78,o+.98,-3,{seg:12});for(const K of[-1,1])Mt(ot,.13,-1.95+K*.17,o+.06,-1.38+K*.07,{sx:.8,sy:.55,sz:1.55,ws:9,hs:6});z(i.woodDark,.72,.58,.06,-3,o+2.2,-3.5),z(Z,.6,.46,.03,-3,o+2.2,-3.46),z(i.stemGreen,.03,.3,.015,-3,o+2.2,-3.435,{rz:.2});for(let K=0;K<4;K++)Xt(i.foliageC,.07,-3.1+K*.07,o+2.24+K%2*.08,-3.425,{detail:0,sy:.7})}{const Y=o+.84;z(i.wood,.96,.8,3.3,4.02,o+.42,-1.65,{uv:[1,3.3]}),z(i.woodDark,.08,.18,3.3,3.66,o+.09,-1.65,{uv:[.1,3.3]}),z(i.stone,1.06,.09,3.44,4.02,Y+.045,-1.65,{uv:[1,3.4]}),z(i.woodDark,.09,.16,3.44,3.51,Y-.03,-1.65,{uv:[.1,3.4]});for(const G of[-2.88,-2.2,-1.52,-.84,-.16])z(i.woodCream,.04,.6,.56,3.535,o+.46,G,{uv:[.05,.65]}),z(i.wood,.045,.08,.36,3.525,o+.76,G,{uv:[.1,.4]}),Mt(i.brass,.03,3.5,o+.6,G+(G<-1?.18:-.18),{ws:6,hs:5});z(i.woodCream,.035,.62,3.36,4.545,Y+.4,-1.65,{uv:[.1,1]});for(let G=0;G<9;G++)z(i.stone,.038,.015,3.36,4.54,Y+.16+G*.065,-1.65);for(let G=0;G<8;G++)z(i.stone,.038,.62,.018,4.54,Y+.4,-3.24+G*.45);z(i.metalDark,.86,.045,.86,3.95,Y+.115,-2.5,{uv:[.9,.9]});for(const[G,bt]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])ct(i.ink,.15,.16,.025,3.95+G,Y+.15,-2.5+bt,{seg:12}),ct(i.brass,.07,.07,.03,3.95+G,Y+.158,-2.5+bt,{seg:10});const X=3.9,K=-2.5,dt=Y+.16;Mt(P,.23,X,dt+.26,K,{sx:1,sy:.82,sz:1,ws:14,hs:10}),ct(P,.14,.17,.08,X,dt+.05,K,{seg:12}),ct(L,.11,.13,.05,X,dt+.47,K,{seg:12}),Mt(i.woodDark,.045,X,dt+.52,K,{ws:8,hs:6}),ct(P,.035,.065,.28,X-.18,dt+.35,K-.19,{rz:.9,rx:-.35,seg:8});const St=new on(.17,.025,6,12,Math.PI);Ot(i.woodDark,St,X,dt+.36,K,{rz:.25,rx:0,uv:[1,1]}),z(i.metalDark,.62,.05,.56,3.95,Y+.1,-.65),z(i.ink,.5,.035,.44,3.95,Y+.115,-.65),ct(i.metalDark,.035,.045,.34,4.27,Y+.27,-.65,{seg:8});const vt=new on(.16,.03,6,12,Math.PI/2);Ot(i.metalDark,vt,4.11,Y+.44,-.65,{rz:0,ry:0,rx:0}),ct(i.metalDark,.032,.032,.16,4.27,Y+.5,-.65,{rz:Math.PI/2,seg:8}),z(i.metalDark,.045,.045,.1,4.01,Y+.44,-.65),z(i.wood,.34,.04,.62,3.7,Y+.11,-.1,{uv:[.4,.6]});for(let G=0;G<3;G++)ct(E,.14,.14,.025,3.62,Y+.16+G*.035,-.25,{rx:.28,seg:14});for(const[G,bt]of[[-.02,O],[.14,S]]){ct(bt,.065,.055,.13,3.7,Y+.19,G,{seg:9});const At=new on(.05,.016,5,9,Math.PI);Ot(bt,At,3.7,Y+.19,G+.075,{ry:0})}z(i.woodDark,.06,.5,.68,4.05,Y+.32,-1.45,{rx:-.18,uv:[.7,.5]}),z(i.wood,.34,.06,2.35,4.36,o+2,-1.55,{uv:[.4,2.3]});for(const G of[-1,1])z(i.woodDark,.26,.16,.06,4.3,o+1.9,-1.55+G*.9);const Zt=[E,S,P,N,O];for(let G=0;G<7;G++){const bt=-2.48+G*.29,At=.2+G%3*.055,Kt=Zt[G%Zt.length];ct(Kt,.085,.095,At,4.32,o+2.03+At/2,bt,{seg:9}),ct(i.woodDark,.075,.085,.04,4.32,o+2.03+At+.02,bt,{seg:9})}z(i.wood,.36,.62,.88,4.4,o+2.48,-2.78,{uv:[.4,.7]}),z(i.woodCream,.04,.5,.74,4.21,o+2.48,-2.78),Mt(i.brass,.028,4.18,o+2.3,-2.78,{ws:6,hs:5}),ct(O,.24,.16,.13,3.82,Y+.16,-1.25,{seg:12}),Mt(st,.095,3.76,Y+.25,-1.3,{ws:9,hs:7}),Mt(st,.085,3.89,Y+.24,-1.2,{ws:9,hs:7}),Mt(Dt,.09,3.82,Y+.25,-1.11,{ws:9,hs:7}),ct(i.woodDark,.18,.18,.045,3.65,Y+.12,-1.75,{seg:12})}const wt=new de,_t=new fn({color:16775144,transparent:!0,opacity:.26,depthWrite:!1}),xt=[];for(let q=0;q<4;q++){const tt=new ht(new ii(.075,1),_t.clone());tt.userData={phase:q/4,drift:.05+q*.012},wt.add(tt),xt.push(tt)}wt.position.set(n+3.66,o+1.35,s-2.32),r.add(wt);{const Y=o+.014;z(h,3.15,.028,2.35,-.45,Y,.3,{uv:[3.2,2.4]}),z(f,2.86,.012,2.06,-.45,Y+.02,.3,{uv:[2.9,2.1]}),z(d,2.62,.012,1.82,-.45,Y+.026,.3,{uv:[2.6,1.8]}),z(h,2.36,.012,1.56,-.45,Y+.032,.3,{uv:[2.4,1.6]}),z(g,1.9,.012,1.1,-.45,Y+.038,.3,{uv:[2,1.2]});for(const[St,vt,Zt]of[[0,0,.46],[-.72,0,.3],[.72,0,.3],[0,-.5,.26],[0,.5,.26]])z(f,Zt,.014,Zt,-.45+St,Y+.046,.3+vt,{ry:Math.PI/4});const X=.9,K=-.55,dt=o+.8;for(const St of[-1,1])for(const vt of[-1,1])z(i.woodDark,.1,.76,.1,X+St*.58,o+.38,K+vt*.4,{uv:[.2,.8]});z(i.wood,1.48,.1,1.08,X,dt,K,{uv:[1.5,1.1]}),z(i.woodCream,.54,.02,1.1,X,dt+.06,K,{uv:[.6,1.1]}),z(p,.58,.016,.08,X,dt+.07,K-.38),z(p,.58,.016,.08,X,dt+.07,K+.38);for(const St of[-1,1]){ct(E,.17,.15,.025,X-.36,dt+.075,K+St*.32,{seg:14}),ct(S,.11,.1,.018,X-.36,dt+.096,K+St*.32,{seg:12}),ct(St>0?O:S,.06,.052,.12,X+.26,dt+.125,K+St*.32,{seg:9});const vt=new on(.045,.014,5,8,Math.PI);Ot(St>0?O:S,vt,X+.26,dt+.125,K+St*.32+.06,{ry:0})}ct(S,.075,.1,.22,X,dt+.16,K,{seg:10});for(const[St,vt,Zt]of[[-.09,.03,i.blossomPink],[.08,.06,i.blossomYellow],[.02,-.08,i.blossomWhite],[-.03,.1,i.blossomLilac]])ct(i.stemGreen,.012,.014,.25,X+St*.5,dt+.34,K+vt*.5,{rz:St*1.6,rx:vt*1.4,seg:5}),Xt(Zt,.075,X+St,dt+.48,K+vt,{detail:0});z(i.wood,.44,.035,.3,X+.24,dt+.07,K-.18,{ry:.22,uv:[.5,.3]}),Mt(i.straw,.14,X+.24,dt+.15,K-.18,{sx:1.25,sy:.62,sz:.82,ws:10,hs:7});for(const St of[-1,1]){const vt=K+St*.79,Zt=vt+St*.2;z(i.wood,.5,.07,.44,X,o+.52,vt,{uv:[.5,.5]}),z(ot,.44,.055,.38,X,o+.575,vt);for(const G of[-1,1])z(i.woodDark,.07,.53,.07,X+G*.2,o+.265,vt-St*.16),z(i.woodDark,.07,1.12,.07,X+G*.2,o+.56,Zt),z(i.woodDark,.06,.05,.38,X+G*.2,o+.68,vt);z(i.wood,.48,.12,.07,X,o+1.03,Zt,{uv:[.5,.2]}),z(i.wood,.48,.09,.06,X,o+.84,Zt,{uv:[.5,.15]})}}{for(const Y of[-1,1])for(const X of[-1,1])z(i.woodDark,.09,.22,.09,-2.8+Y*.34,o+.11,.9+X*.32);z(rt,.86,.36,.82,-2.8,o+.34,.9,{uv:[.9,.9]}),z(rt,.78,.15,.66,-2.8-.03,o+.56,.9,{uv:[.8,.7]}),z(rt,.24,.9,.88,-2.8+.35,o+.7,.9,{uv:[.3,1]}),z(rt,.82,.3,.17,-2.8-.01,o+.62,.9-.43,{uv:[.8,.3]}),z(rt,.82,.3,.17,-2.8-.01,o+.62,.9+.43,{uv:[.8,.3]}),z(Q,.1,.2,.86,-2.8-.01,o+.79,.9-.43,{uv:[.1,.8]}),z(Q,.1,.2,.86,-2.8-.01,o+.79,.9+.43,{uv:[.1,.8]}),Mt(ot,.27,-2.8+.2,o+.78,.9-.1,{sx:.6,sy:1,sz:1,ws:10,hs:7}),z(Q,.5,.06,.62,-2.8-.08,o+.65,.9+.43,{rz:.12,uv:[.5,.6]});for(let Y=0;Y<3;Y++)z(at[Y%at.length],.34,.065,.26,-2.8-.15+Y*.02,o+.035+Y*.067,.9+.72,{ry:.2-Y*.12,uv:[.35,.28]})}{z(i.wood,.46,.08,1.42+.08,4.3,o+.05,1.55,{uv:[.5,1.5]}),z(i.wood,.46,.08,1.42+.08,4.3,o+2.28,1.55,{uv:[.5,1.5]}),z(i.wood,.06,2.24,1.42+.04,4.51,o+1.16,1.55,{uv:[.1,2.4]});for(const K of[-1,1])z(i.wood,.46,2.24,.08,4.3,o+1.16,1.55+K*(1.42/2+.02),{uv:[.5,2.3]});for(let K=0;K<4;K++)z(i.wood,.4,.055,1.42,4.32,o+.47+K*.46,1.55,{uv:[.4,1.4]});const X=E2(8181);for(let K=0;K<4;K++){const dt=o+.5+K*.46;let St=1.55-1.42/2+.09;for(let vt=0;vt<12;vt++){const Zt=.045+X()*.055;if(St+Zt>1.55+1.42/2-.07)break;if(K===2&&vt===6){St+=.15;continue}const G=.26+X()*.14,bt=X()<.12?(X()-.5)*.14:0,At=.26+X()*.07;z(at[Math.floor(X()*at.length)],At,G,Zt,4.1-(.3-At)*.2,dt+G/2,St+Zt/2,{rz:bt,uv:[.3,.4]}),St+=Zt+.008}}z(i.wood,.34,.28,.46,4.28,o+2.45,1.55-.36,{uv:[.4,.5]}),z(i.rope,.36,.06,.48,4.28,o+2.59,1.55-.36),Xt(O,.15,4.27,o+2.51,1.55+.28,{sy:1.05,detail:1});for(let K=0;K<4;K++)Xt(i.foliageB,.1,4.2-K*.03,o+2.68+K%2*.05,1.55+.26+(K-1.5)*.06,{detail:0});z(i.woodCream,.28,.08,.52,4.12,o+2.37,1.55+.42,{uv:[.3,.5]})}const pt=new vn({color:16765562,emissive:16754237,emissiveIntensity:1.8,roughness:.4});{const Y=o+.78;for(const K of[-1,1])for(const dt of[-1,1])z(i.woodDark,.07,.76,.07,-4.02+K*.3,o+.38,2.55+dt*.29);z(i.wood,.76,.08,.72,-4.02,Y,2.55,{uv:[.8,.75]}),z(i.wood,.62,.05,.58,-4.02,o+.3,2.55,{uv:[.65,.6]}),z(A,.68,.012,.64,-4.02,Y+.05,2.55),z(i.woodDark,.22,.34,.52,-4.02+.06,Y+.22,2.55,{uv:[.25,.4]}),z(i.wood,.23,.05,.54,-4.02+.06,Y+.4,2.55),z(E,.04,.28,.44,-4.02-.065,Y+.22,2.55),ct(i.ink,.115,.115,.025,-4.02-.09,Y+.22,2.55-.11,{rz:Math.PI/2,seg:16}),ct(i.wood,.075,.075,.03,-4.02-.1,Y+.22,2.55-.11,{rz:Math.PI/2,seg:14}),ct(i.brass,.04,.045,.04,-4.02-.095,Y+.22,2.55+.12,{rz:Math.PI/2,seg:10});const X=new ht(new Rn(.13,.035),pt);X.position.set(n+-4.02-.09,Y+.34,s+2.55+.06),X.rotation.y=-Math.PI/2,r.add(X),ct(i.metalDark,.012,.012,.48,-4.02+.02,Y+.62,2.55+.2,{rz:-.28,rx:.18,seg:5}),ct(O,.055,.05,.11,-4.02-.13,Y+.12,2.55+.27,{seg:9}),z(Z,.24,.02,.17,-4.02-.12,Y+.07,2.55-.28,{ry:.2}),z(i.straw,.46,.26,.46,-4.02,o+.17,2.55,{uv:[.5,.3]}),z(i.strawDark,.48,.06,.48,-4.02,o+.31,2.55)}const It=new Sr(16767392,30,10.5,1.7);{const Y=j-.55;ct(i.woodDark,.018,.018,.62,.45,j-.31,-.45,{seg:6});const X=new fn({color:16773314,toneMapped:!1}),K=new vn({color:16115138,roughness:.8,side:ke}),dt=new ht(new dn(.38,.28,16,1,!0),K);dt.position.set(n+.45,Y,s+-.45),r.add(dt);const St=new ht(new Jt(.09,10,8),X);St.position.set(n+.45,Y-.12,s+-.45),r.add(St),It.position.set(n+.45,Y-.16,s+-.45),r.add(It)}{ct(i.terracotta,.2,.16,.3,2,o+.15,-3.15,{seg:10}),ct(i.terracotta,.23,.23,.07,2,o+.32,-3.15,{seg:10});for(let q=0;q<7;q++){const tt=q/7*r0,Y=q%2?i.foliageB:i.foliageC;z(Y,.16,.04,.55,2+Math.cos(tt)*.19,o+.53+q%3*.07,-3.15+Math.sin(tt)*.16,{rx:-Math.sin(tt)*.65,rz:Math.cos(tt)*.6,uv:[.2,.6]})}ct(i.woodDark,.26,.26,.06,0,o+2.56,3.52,{rx:Math.PI/2,seg:18}),ct(Z,.21,.21,.07,0,o+2.56,3.505,{rx:Math.PI/2,seg:18}),z(et,.025,.15,.02,0,o+2.6,3.46),z(et,.11,.025,.02,.04,o+2.55,3.46,{rz:.15}),z(i.woodDark,.62,.76,.06,2.25,o+1.9,3.52),z(Z,.52,.66,.035,2.25,o+1.9,3.485),Xt(g,.17,2.25,o+1.94,3.465,{sy:.8,detail:1}),z(i.foliageC,.3,.05,.015,2.12,o+1.7,3.46,{rz:.4}),ct(i.woodDark,.03,.035,1.05,.83,o+.55,3.34,{rz:-.08,seg:7});for(const q of[-1,1])z(i.bootMat||i.woodDark,.14,.34,.18,.83+q*.09,o+.17,3.32),z(i.woodDark,.14,.12,.28,.83+q*.09,o+.06,3.24)}a.build(r);const Ct=new zt("#d4edf8"),kt=new zt("#f4b17e"),re=new zt("#16294c"),ie=30,I=20;let w=!0,J=0;function lt(q){J=Et(q),J<.35?Lt.color.copy(Ct).lerp(kt,J/.35):Lt.color.copy(kt).lerp(re,(J-.35)/.65),It.intensity=ie*(.82+J*.55),B.intensity=I*(.8+J*.7),pt.emissiveIntensity=w?1.8:.08}function Et(q){return Math.max(0,Math.min(1,q))}function ft(q){w=!!q,pt.emissiveIntensity=w?1.8:.08}function jt(q){B.intensity=I*(.8+J*.7)+Math.sin(q*11.3)*2.6+Math.sin(q*23.7)*1.4+Math.sin(q*5.1)*1.2;for(let tt=0;tt<me.length;tt++){const Y=me[tt],X=Y.userData,K=.84+.2*Math.sin(q*(7.4+tt*1.6)+X.phase)+.1*Math.sin(q*(15.2+tt*.7)+X.phase*2);Y.scale.set(.86+.16*Math.sin(q*9.1+X.phase),K,.86+.16*Math.cos(q*8.3+X.phase)),Y.position.x=X.baseX+.02*Math.sin(q*6.3+X.phase),Y.position.z=X.baseZ+.025*Math.sin(q*7.7+X.phase*1.3)}It.intensity=ie*(.82+J*.55)+Math.sin(q*1.8)*.7;for(const tt of xt){const Y=(q*.24+tt.userData.phase)%1,X=Y*.55;tt.position.set(Math.sin(q*1.3+Y*6)*.05+Y*.08,X,-Y*.08+Math.cos(q*1.1+Y*5)*.03);const K=.45+Y*1.35;tt.scale.setScalar(K),tt.material.opacity=Math.sin(Math.min(1,Y*5)*Math.PI*.5)*(1-Y)*.3}}return lt(0),jt(0),{group:r,fireGroup:ne,lampLight:It,fireLight:B,windowMat:Lt,radioLightMat:pt,setAmbient:lt,setRadio:ft,update:jt}}const en=Math.PI*2,Wn=(i,t,e)=>Math.max(t,Math.min(e,i)),a0=(i,t,e)=>i+(t-i)*e,A2=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),zs=(i,t,e)=>{const n=Wn((e-i)/(t-i),0,1);return n*n*(3-2*n)},c0=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function ss(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function As(i,t){const e=Math.hypot(i,t);if(e<=25)return 0;const n=e-25,s=Math.atan2(t,i),o=1+.2*Math.sin(s*3+.8+n*.11)+.11*Math.sin(s*5-1.7+n*.07),r=n*n*.0185/(1+n*.056),a=Math.sin(i*.27+.3)*Math.cos(t*.23-.5)*.3*zs(0,9,n);return r*o+a}function sr(i){return 1+.075*Math.sin(3*i+.8)+.045*Math.cos(5*i-1.2)+.028*Math.sin(7*i+.3)}function C2(i,t,e,n,s,o){const r=s-e,a=o-n,c=i-e,l=t-n,u=r*r+a*a;let h=u>1e-9?(c*r+l*a)/u:0;h=Wn(h,0,1);const f=c-r*h,d=l-a*h;return{d2:f*f+d*d,t:h}}function R2(i){const t=s=>new vn({roughness:.86,metalness:0,...s}),e=s=>t({flatShading:!0,...s}),n={grassGround:t({map:i.grass,vertexColors:!0,roughness:1,envMapIntensity:.1}),path:t({map:i.path,transparent:!0,depthWrite:!1,roughness:1,alphaTest:.01,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ke,envMapIntensity:.1}),soilBase:t({map:i.soil,roughness:.95,envMapIntensity:.08}),wildGround:t({map:i.grass,color:12900002,roughness:1,envMapIntensity:.08}),wildPlant:e({vertexColors:!0,roughness:.9,side:ke,envMapIntensity:.08}),crop:e({vertexColors:!0,roughness:.82,side:ke,envMapIntensity:.1}),tuft:new za({map:i.tuft,alphaTest:.42,side:ke,transparent:!1}),flower:new za({alphaTest:.4,side:ke,transparent:!1}),wood:t({map:i.wood,color:14200962}),woodDark:t({map:i.wood,color:9398088}),woodCream:t({map:i.wood,color:16181971}),fence:t({map:i.wood,color:16511455,roughness:.8}),fenceRustic:t({map:i.wood,color:10779221,roughness:.92}),barnRed:t({map:i.wood,color:11881530,roughness:.9}),barnDoor:t({map:i.wood,color:10043695,roughness:.9}),matDoor:t({map:i.wood,color:5210245,roughness:.7}),matDoorDark:t({map:i.wood,color:3892072,roughness:.75}),matShutter:t({map:i.wood,color:6129765,roughness:.8}),matShutterDark:t({map:i.wood,color:4353100,roughness:.85}),awningValanceCream:t({color:16182487,roughness:.9}),awningValanceGreen:t({color:6130276,roughness:.9}),awning:t({map:i.awning,roughness:.92,side:ke}),plaster:t({map:i.plaster,roughness:.95}),stone:t({map:i.stone,roughness:.96}),brick:t({map:i.brick,roughness:.95}),roof:t({map:i.roof,roughness:.86}),roofRidge:t({color:10247235,roughness:.88}),roofRidgeBarn:t({color:7760742,roughness:.9}),barnRoof:t({map:i.roof,color:10260618,roughness:.9}),silo:t({map:i.plaster,color:14865080,roughness:.88}),terracotta:t({color:13004615,roughness:.85}),wellWater:t({color:3037291,roughness:.18,metalness:.25}),gardenSoil:t({map:i.soil,color:11047551,roughness:1}),bark:t({map:i.bark,color:13480599,roughness:1}),barkBirch:t({map:i.barkWhite,roughness:.95}),foliageA:e({color:5012794}),foliageB:e({color:6263365}),foliageC:e({color:7972437}),foliageDark:e({color:3893308}),foliageLight:e({color:9878116}),foliageWarm:e({color:11452521}),foliagePine:e({color:3499078}),foliagePine2:e({color:4486997}),rock:e({color:9670533,roughness:.96}),rockLight:e({color:11841184,roughness:.96}),rockDark:e({color:7894382,roughness:.96}),mountain:e({color:7311230,roughness:1}),mountainFar:e({color:8494743,roughness:1}),snow:e({color:15397098,roughness:1}),blossomPink:e({color:15836856,roughness:.8}),blossomYellow:e({color:15911768,roughness:.8}),blossomWhite:e({color:16512487,roughness:.8}),blossomLilac:e({color:11969503,roughness:.8}),blossomRed:e({color:14446170,roughness:.8}),sunflowerPetal:e({color:15976780,roughness:.8}),sunflowerPetalDark:e({color:15051068,roughness:.8}),sunflowerCenter:e({color:6176807,roughness:.95}),stemGreen:t({color:6262598,roughness:.9}),reed:e({color:7904076,roughness:.9}),cattail:t({color:7030574,roughness:.95}),lilyPad:t({color:6066514,roughness:.7}),lotusPink:e({color:15968701,roughness:.75}),lotusWhite:e({color:16511970,roughness:.75}),straw:t({map:i.wood,color:14793571,roughness:1}),strawDark:t({color:11964744,roughness:1}),burlap:t({map:i.wood,color:14204044,roughness:1}),scarecrowShirt:t({map:i.wood,color:12210493,roughness:.95}),scarecrowDenim:t({map:i.wood,color:5470093,roughness:.95}),rope:t({color:12624241,roughness:1}),burlapSack:t({color:12820590,roughness:1}),whiteCloth:t({color:16183261,roughness:.96,side:ke}),ink:t({color:2763560,roughness:.9}),producePumpkin:t({color:15371067,roughness:.72}),produceCarrot:t({color:15699002,roughness:.75}),produceApple:t({color:13587776,roughness:.6}),produceGreen:t({color:8169043,roughness:.72}),jarGlass:t({color:13097938,roughness:.2,metalness:.05}),beehiveRoof:t({color:9067071,roughness:.9}),mailbox:t({color:7246480,roughness:.55,metalness:.25}),boat:t({map:i.wood,color:7183003,roughness:.75}),boatTrim:t({map:i.wood,color:15984333,roughness:.8}),pondShore:t({color:13218178,roughness:1}),metalDark:t({color:5002836,roughness:.5,metalness:.55}),brass:t({color:13803852,roughness:.32,metalness:.7}),glass:t({color:10403780,roughness:.12,metalness:.25,emissive:16760678,emissiveIntensity:0}),lantern:t({color:16771504,emissive:16757327,emissiveIntensity:.2,roughness:.4})};for(const s of["glass","lantern","path","grassGround","soilBase","wildGround","wildPlant","crop","tuft","flower","mountain","mountainFar","snow","sunflowerPetal","blossomPink"])n[s]&&(n[s].userData.noCast=!0);return n.path.userData.noReceive=!1,n.grassGround.userData.noCast=!0,n.tuft.userData.noCast=!0,n.flower.userData.noCast=!0,n.glass.name="glass",n.lantern.name="lantern",n.wood.name="wood",n}function P2(){const i={top:"#0b1a33",horizon:"#233653",bottom:"#08111c",sun:"#a9bce4",sunI:.4,hemiSky:"#3b5077",hemiGround:"#1b2820",hemiI:.62,amb:"#1b2a40",ambI:.25,exposure:.96,night:1,glow:.15,fog:"#1d2c41"},t=[{hour:0,...i},{hour:5,...i},{hour:6,top:"#456a9f",horizon:"#f6b27e",bottom:"#827771",sun:"#ffb277",sunI:1.5,hemiSky:"#9ba5c5",hemiGround:"#5a4d3f",hemiI:.85,amb:"#b58c76",ambI:.2,exposure:1,night:.42,glow:1.15,fog:"#e4b391"},{hour:7.6,top:"#5d9ade",horizon:"#fbe2ba",bottom:"#ccd4b7",sun:"#ffdfae",sunI:2.5,hemiSky:"#c5e2ff",hemiGround:"#7d8d61",hemiI:1.05,amb:"#ffe4c2",ambI:.18,exposure:1.02,night:0,glow:.95,fog:"#eadfc8"},{hour:12.5,top:"#4a8fdf",horizon:"#c8e4fa",bottom:"#c6d5bf",sun:"#fff6e4",sunI:3.05,hemiSky:"#d3ebff",hemiGround:"#85936b",hemiI:1.12,amb:"#fff0dc",ambI:.16,exposure:1,night:0,glow:.85,fog:"#d6e6ed"},{hour:16.5,top:"#5b97d6",horizon:"#f7dfb6",bottom:"#cfd3b3",sun:"#ffe2b2",sunI:2.75,hemiSky:"#c9e0f8",hemiGround:"#8b8c66",hemiI:1.02,amb:"#ffe2c0",ambI:.16,exposure:1,night:0,glow:.95,fog:"#eee1c7"},{hour:18.2,top:"#587fbd",horizon:"#ffc27f",bottom:"#b7a68c",sun:"#ffb568",sunI:2.35,hemiSky:"#c9cada",hemiGround:"#8a7658",hemiI:.9,amb:"#ffc99c",ambI:.15,exposure:1.02,night:.06,glow:1.25,fog:"#f5c596"},{hour:19.3,top:"#3d5489",horizon:"#f58a5e",bottom:"#6e5c63",sun:"#ff9058",sunI:1.35,hemiSky:"#9d99b8",hemiGround:"#5f4b45",hemiI:.76,amb:"#e29a80",ambI:.14,exposure:1,night:.36,glow:1.38,fog:"#e99b7a"},{hour:20.4,top:"#1f3159",horizon:"#6e5274",bottom:"#272e42",sun:"#d18b79",sunI:.5,hemiSky:"#5c6892",hemiGround:"#33322f",hemiI:.66,amb:"#6c6488",ambI:.15,exposure:.96,night:.82,glow:.7,fog:"#584f6c"},{hour:21.4,...i},{hour:24,...i}],e=["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"];return t.map(n=>{const s={...n};for(const o of e)s[o]=new zt(n[o]);return s})}const Mf=new F(-.42,.58,-.72).normalize();function L2(i){const e=Wn((i-5.6)/14.4,0,1)*Math.PI,n=Math.sin(e);return n<=.035?Mf.clone():new F(Math.cos(e)*.82,Math.max(n,.07),.34+.22*n).normalize()}function D2(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"#5d9de4"),n.addColorStop(.46,"#d4e8f7"),n.addColorStop(.54,"#f3e4c8"),n.addColorStop(.58,"#8ea26e"),n.addColorStop(1,"#5e6f49"),e.fillStyle=n,e.fillRect(0,0,256,128);const s=e.createRadialGradient(74,34,0,74,34,30);s.addColorStop(0,"rgba(255,250,230,1)"),s.addColorStop(.25,"rgba(255,235,190,0.8)"),s.addColorStop(1,"rgba(255,235,190,0)"),e.fillStyle=s,e.fillRect(30,0,90,80);const o=new gu(t);o.mapping=Aa,o.colorSpace=Cn;const r=new Wl(i),a=r.fromEquirectangular(o);return o.dispose(),r.dispose(),a.texture}function I2(i){const t={topColor:{value:new zt("#4a8fdf")},horizonColor:{value:new zt("#c8e4fa")},bottomColor:{value:new zt("#c6d5bf")},sunColor:{value:new zt("#fff6e4")},sunDir:{value:new F(.5,.6,.5)},glow:{value:1}},e=new Ri({uniforms:t,side:kn,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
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
    `}),n=new ht(new Jt(320,32,20),e);return n.renderOrder=-100,n.frustumCulled=!1,i.add(n),{uniforms:t,mesh:n}}function U2(i){const t=ss(8181),e=420,n=new Float32Array(e*3);for(let l=0;l<e;l++){const u=t()*en,h=.08+t()*.92,f=Math.sqrt(Math.max(0,1-h*h)),d=300;n[l*3]=Math.cos(u)*f*d,n[l*3+1]=h*d,n[l*3+2]=Math.sin(u)*f*d}const s=new He;s.setAttribute("position",new We(n,3));const o=new Ua({color:16774367,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),r=new Bl(s,o);r.renderOrder=-95,r.frustumCulled=!1,i.add(r);const a=new fn({color:16313032,transparent:!0,opacity:0,fog:!1,toneMapped:!1,depthWrite:!1}),c=new ht(new Jt(8.5,20,14),a);return c.position.copy(Mf).multiplyScalar(280),c.renderOrder=-94,i.add(c),{stars:r,starMat:o,moon:c,moonMat:a}}function z2(i){const e=[[0,0,0,2.3,1.35,1.3],[-2.3,-.28,.1,1.55,1.05,1.2],[2.4,-.35,.15,1.75,1.15,1.3],[.9,.7,-.35,1.45,1,1.05],[-1.15,.8,.3,1.25,.95,1.05],[3.7,-.5,0,1.05,.7,.95]].map(([g,x,m,p,y,M])=>{const v=new ii(1,1);return v.index&&v.toNonIndexed(),v.applyMatrix4(new ye().compose(new F(g,x,m),new Kn,new F(p,y,M))),v}),n=Fo(e,!1),s=n.attributes.position;let o=1/0,r=-1/0;for(let g=0;g<s.count;g++)o=Math.min(o,s.getY(g)),r=Math.max(r,s.getY(g));const a=new zt("#c6d3e2"),c=new zt("#fffbf2"),l=new Float32Array(s.count*3),u=new zt;for(let g=0;g<s.count;g++){const x=zs(-.35,.7,(s.getY(g)-o)/(r-o)*2.2-.6);u.copy(a).lerp(c,x),l[g*3]=u.r,l[g*3+1]=u.g,l[g*3+2]=u.b}n.setAttribute("color",new We(l,3)),n.computeVertexNormals();const h=new fn({vertexColors:!0,transparent:!0,opacity:.96,depthWrite:!1,fog:!1,toneMapped:!1});return{clouds:[[-52,37,-98,6.4,.9],[22,45,-126,8.2,.65],[78,35,-86,5.4,.8],[-10,51,-148,7.2,.55],[-96,39,-58,6.2,.75],[104,43,-132,7,.6],[6,32,-68,4.2,1],[146,38,-40,5.2,.7]].map(([g,x,m,p,y],M)=>{const v=new ht(n,h);return v.position.set(g,x,m),v.scale.set(p,p*.8,p),v.rotation.y=M*.7,v.renderOrder=-50,i.add(v),{mesh:v,speed:y}}),mat:h}}function N2(i,t,e){return oe.PATHS.map((s,o)=>{const r=new sf(s.pts.map(([p,y])=>new F(p,0,y)),!1,"centripetal",.5),a=r.getLength(),c=Math.max(18,Math.round(a*2.4)),l=r.getSpacedPoints(c),u=l.map(p=>[p.x,p.z]),h=new Float32Array((c+1)*2*3),f=new Float32Array((c+1)*2*2),d=[];let g=0;for(let p=0;p<=c;p++){const y=l[p],M=l[Math.min(p+1,c)],v=l[Math.max(p-1,0)];let A=M.x-v.x,P=M.z-v.z;const L=Math.hypot(A,P)||1;A/=L,P/=L;const N=-P,E=A;p>0&&(g+=Math.hypot(y.x-l[p-1].x,y.z-l[p-1].z));const S=1+.07*Math.sin(p*1.3+o*2.1)+.04*Math.sin(p*.57+o),O=s.width*.5*S,Z=.032+.006*Math.sin(p*.8+o),et=y.x+N*O,rt=y.z+E*O,ot=y.x-N*O,Q=y.z-E*O;if(h.set([et,Z,rt,ot,Z,Q],p*6),f.set([0,g/2.6,1,g/2.6],p*4),p<c){const at=p*2;d.push(at,at+2,at+1,at+1,at+2,at+3)}}const x=new He;x.setAttribute("position",new We(h,3)),x.setAttribute("uv",new We(f,2)),x.setIndex(d),x.computeVertexNormals();const m=new ht(x,t.path);return m.receiveShadow=!0,m.renderOrder=1,i.add(m),{...s,curve:r,samples:u,len:a,mesh:m}})}function k2(i){const t=[],e=(a,c,l,u,h,f={})=>{const{rx:d=0,ry:g=0,rz:x=0,sx:m=1,sy:p=1,sz:y=1}=f,M=a.index?a.toNonIndexed():a;M!==a&&a.dispose();const v=c&&c.isColor?c:new zt(c),A=M.attributes.position,P=new Float32Array(A.count*3);for(let L=0;L<A.count;L++)P[L*3]=v.r,P[L*3+1]=v.g,P[L*3+2]=v.b;M.setAttribute("color",new We(P,3)),M.applyMatrix4(new ye().compose(new F(l,u,h),new Kn().setFromEuler(new Dn(d,g,x,"YXZ")),new F(m,p,y))),t.push(M)},n=new zt(i.color||16050127),s=new zt(i.accent||14254922),o=new zt(3155230);if(i.type==="chicken"){const a=n.clone().multiplyScalar(.82),c=new zt(16774369),l=new zt(13916734),u=new zt(15245627);for(const h of[-1,1])e(new pe(.018,.023,.17,6),s,h*.085,.085,.01),e(new nn(.075,.022,.125),s,h*.085,.018,.055),e(new Jt(.026,6,5),o,h*.083,.65,.285),e(new Jt(.055,6,5),l,h*.05,.555,.33,{sy:1.15});e(new Jt(.26,10,8),n,0,.35,-.03,{sx:.92,sy:.88,sz:1.16}),e(new Jt(.155,8,6),c,0,.35,.15,{sy:.95,sz:.72});for(const h of[-1,1])e(new Jt(.13,8,6),a,h*.225,.35,-.03,{sx:.34,sy:.75,sz:1.05});e(new dn(.115,.34,7),s,0,.48,-.34,{rx:-1.05,sx:.9,sz:.6});for(const h of[-1,1])e(new dn(.075,.25,6),s,h*.085,.49,-.32,{rx:-1,rz:-h*.28,sz:.6});e(new Jt(.145,10,8),n,0,.62,.18,{sx:.92,sy:.95}),e(new dn(.048,.13,6),u,0,.62,.365,{rx:Math.PI/2,sx:.82}),e(new Jt(.04,6,5),l,0,.555,.315,{sx:.85,sy:1.1});for(const h of[.13,.2,.27])e(new Jt(.045,6,5),l,0,.75+(h===.2?.025:0),h,{sy:1.35,sz:.9})}else if(i.type==="sheep"){const a=n,c=n.clone().multiplyScalar(.94),l=n.clone().lerp(new zt(16777215),.16),u=s.clone().multiplyScalar(.72);for(const f of[-1,1])for(const d of[-1,1])e(new pe(.05,.056,.34,7),s,f*.22,.17,d*.25),e(new pe(.06,.062,.07,7),u,f*.22,.035,d*.25+.008);e(new ii(.41,1),a,0,.64,0,{sx:.95,sy:.86,sz:1.2});const h=[[0,.83,-.06,.25,l],[.24,.72,.17,.23,c],[-.24,.72,.17,.23,l],[.22,.7,-.28,.23,c],[-.22,.7,-.28,.23,a],[0,.67,.38,.22,l],[0,.7,-.44,.22,c]];for(const[f,d,g,x,m]of h)e(new ii(x,1),m,f,d,g,{sy:.9});e(new Jt(.19,10,8),s,0,.73,.5,{sx:.88,sy:.92,sz:1.08}),e(new ii(.17,1),l,0,.87,.42,{sx:1.15,sy:.72,sz:1});for(const f of[-1,1])e(new Jt(.09,7,5),s,f*.205,.77,.46,{rx:.1,ry:f*.3,rz:-f*.55,sx:.52,sy:1,sz:.8}),e(new Jt(.026,6,5),o,f*.09,.765,.66);if(e(new Jt(.045,6,5),o,0,.675,.675,{sx:1.15,sy:.72,sz:.7}),e(new ii(.1,1),l,0,.66,-.5),i.kind==="Ram"){const f=new zt(13151618);for(const d of[-1,1])e(new on(.085,.028,5,9),f,d*.19,.85,.48,{rx:.3,ry:d*.35,rz:d*.25})}}else{const a=n.clone().multiplyScalar(.84),c=new zt(16774108);e(new Jt(.2,12,9),n,0,.15,-.03,{sx:.95,sy:.76,sz:1.28}),e(new Jt(.13,8,6),c,0,.16,.13,{sy:.9,sz:.76});for(const l of[-1,1])e(new Jt(.13,8,6),a,l*.185,.17,-.04,{sx:.32,sy:.65,sz:.95});e(new dn(.09,.22,7),a,0,.24,-.31,{rx:-1.15,sx:.9,sz:.55}),e(new Jt(.095,8,6),n,0,.32,.17,{sy:1.1}),e(new Jt(.12,10,8),n,0,.44,.23,{sy:.95,sz:1.05}),e(new Jt(.04,6,5),c,0,.47,.215,{sx:.9,sy:.8,sz:1.15}),e(new dn(.07,.17,7),s,0,.41,.385,{rx:Math.PI/2,sz:.5});for(const l of[-1,1])e(new Jt(.021,6,5),o,l*.08,.475,.315)}const r=Fo(t,!1);return t.forEach(a=>a.dispose()),r.computeBoundingSphere(),r}function F2(i,t,e){const n=c2(t),s=R2(n),o=new $l,r={boxes:[],circles:[]},a=new sm(14085375,8819564,1.05);i.add(a);const c=new cm(16773340,.16);i.add(c);const l=new am(16773850,2.9);l.castShadow=!!e.shadows;const u=e.shadowSize||2048;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-25,l.shadow.camera.right=25,l.shadow.camera.top=25,l.shadow.camera.bottom=-25,l.shadow.camera.near=1,l.shadow.camera.far=120,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.target.position.set(0,0,0),i.add(l),i.add(l.target);const h=new Sr(16758629,0,10,2);h.position.set(3.86,2.36,-5.42),i.add(h);const f=new Sr(16760436,0,9,2);f.position.set(5.4,2.25,2.85),i.add(f),i.fog=new pu(14083821,.0052),i.environment=D2(t),i.environmentIntensity=.55;const d=I2(i),g=U2(i),x=z2(i),m=P2(),p={};for(const _ of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[_]=new zt;const y=new zt;{const R=new Rn(240,240,104,104);R.rotateX(-Math.PI/2);const b=R.attributes.position,W=new Float32Array(b.count*3),U=new zt("#ffffff"),k=new zt("#e3edcc"),H=new zt("#f1e7c9"),it=new zt("#d6e3b8"),nt=new zt;for(let mt=0;mt<b.count;mt++){const Yt=b.getX(mt),Qt=b.getZ(mt);b.setY(mt,As(Yt,Qt));const ae=.5+.5*Math.sin(Yt*.085+1.3)*Math.cos(Qt*.072-.6),se=.5+.5*Math.sin(Yt*.17-Qt*.13+.9),qt=.5+.5*Math.cos(Yt*.055+Qt*.09+2.2);nt.copy(U).lerp(k,Wn(ae*.7,0,1)),nt.lerp(H,Wn(qt*.3,0,.35)),nt.lerp(it,Wn((se-.45)*.6,0,.35)),W[mt*3]=nt.r,W[mt*3+1]=nt.g,W[mt*3+2]=nt.b}R.setAttribute("color",new We(W,3)),R.computeVertexNormals(),n.grass.repeat.set(44,44),s.grassGround.map=n.grass;const gt=new ht(R,s.grassGround);gt.receiveShadow=!0,gt.matrixAutoUpdate=!1,i.add(gt)}const M=N2(i,s);function v(_,T){let R={dist:1/0,halfWidth:1,surface:"grass",name:""};for(const b of M){const W=b.width*.5,U=b.samples;for(let k=0;k<U.length-1;k++){const{d2:H,t:it}=C2(_,T,U[k][0],U[k][1],U[k+1][0],U[k+1][1]),nt=Math.sqrt(H)-W*(1-.06*it);nt<R.dist&&(R={dist:nt,halfWidth:W,surface:b.surface,name:b.name})}}return R}const A={scene:i,batch:o,mats:s,tex:n,heightAt:As,isFreeGround:(_,T,R=.6)=>!(Math.hypot(_,T)>33.5||_>-11.2-R&&_<-1.3+R&&T>-.5-R&&T<8.9+R||Math.hypot(_-oe.POND.x,T-oe.POND.z)<5.5+R||v(_,T).dist<.1+R||_>1.9-R&&_<9.1+R&&T>-11.8-R&&T<-5.2+R||_>3.4-R&&_<7.4+R&&T>.5-R&&T<3.2+R||_>-14.2-R&&_<-7.1+R&&T>-14.2-R&&T<-8.2+R)},P=u2(A);h2(A),f2(A),d2(A),p2(A),m2(A),g2(A),x2(A),v2(A),_2(A),y2(A);const L=oe.FIELD;for(let _=0;_<3;_++)for(let T=0;T<3;T++){const R=L.xs[T],b=L.zs[_],W=L.frameSize/2;for(const[U,k,H,it]of[[L.frameSize+.16,.2,0,W],[L.frameSize+.16,.2,0,-W],[.2,L.frameSize+.16,W,0],[.2,L.frameSize+.16,-W,0]])$(o,s.wood,U,.28,k,R+H,.14,b+it,{uv:[2.4,.3]});for(const U of[-1,1])for(const k of[-1,1])$(o,s.woodDark,.22,.42,.22,R+U*W,.21,b+k*W,{uv:[.25,.45]})}o.build(i);const N=T2(s,n,oe.INTERIOR);i.add(N.group);let E=!1,S=!0,O=0,Z=0;const et=1.95;function rt(_,T=!1){O=_?1:0,T&&(Z=O,P.door&&(P.door.rotation.y=Z*et))}function ot(_){P.door&&(Z=c0(Z,O,10,_),P.door.rotation.y=Z*et)}const Q={x:oe.POND.x,z:oe.POND.z,r:oe.POND.r},at=new $l;let st,Dt;{const _=Q,T=56,R=[],b=[];for(let Gt=0;Gt<=T;Gt++){const ce=Gt/T*en,Xe=_.r*sr(ce),Ie=Xe+.03,je=Xe+1.05+.22*Math.sin(ce*9+.6)+.12*Math.sin(ce*4);if(R.push(Math.cos(ce)*Ie,.028,Math.sin(ce)*Ie,Math.cos(ce)*je,.036,Math.sin(ce)*je),Gt<T){const Me=Gt*2;b.push(Me,Me+1,Me+2,Me+1,Me+3,Me+2)}}const W=new He;W.setAttribute("position",new Se(R,3)),W.setIndex(b),W.computeVertexNormals();const U=new ht(W,s.pondShore);U.receiveShadow=!0,U.renderOrder=0,i.add(U);const k=new No(_.r,64).toNonIndexed(),H=k.attributes.position;for(let Gt=0;Gt<H.count;Gt++){const ce=H.getX(Gt),Xe=H.getY(Gt),Ie=Math.atan2(Xe,ce),je=sr(Ie);H.setXY(Gt,ce*je,Xe*je)}k.computeVertexNormals(),Dt={uTime:{value:0},uDeep:{value:new zt("#2f6b7a")},uShallow:{value:new zt("#74aaa4")},uSkyColor:{value:new zt("#4a8fdf").lerp(new zt("#c8e4fa"),.55)},uHorizon:{value:new zt("#c8e4fa")},uSunColor:{value:new zt("#fff6e4")},uSunDir:{value:new F(.4,.7,.5).normalize()},uNight:{value:0}};const it=new Ri({uniforms:Dt,transparent:!0,depthWrite:!1,vertexShader:`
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
      `});st=new ht(k,it),st.rotation.x=-Math.PI/2,st.position.set(_.x,.075,_.z),st.renderOrder=2,i.add(st);const nt=ss(60606);for(let Gt=0;Gt<22;Gt++){const ce=nt()*en;if(Math.abs(Math.atan2(Math.sin(ce-2.98),Math.cos(ce-2.98)))<.4)continue;const Ie=_.r*sr(ce)+(nt()*1.1-.1),je=.2+nt()*.42;_n(at,[s.rock,s.rockLight,s.rockDark][Math.floor(nt()*3)],je,_.x+Math.cos(ce)*Ie,.08+je*.25,_.z+Math.sin(ce)*Ie,{detail:0,sy:.55+nt()*.25,sx:.9+nt()*.4,ry:nt()*6,sz:.9})}for(const Gt of[.35,1.55,2.45,-2.55,-1.9,-.75]){const ce=_.r*sr(Gt)-.25,Xe=_.x+Math.cos(Gt)*ce,Ie=_.z+Math.sin(Gt)*ce;for(let je=0;je<8;je++){const Me=nt()*en,gn=nt()*.42,tn=.9+nt()*.75,Ye=Xe+Math.cos(Me)*gn,Ze=Ie+Math.sin(Me)*gn;fe(at,s.reed,.022,.038,tn,Ye,.05+tn/2,Ze,{rz:(nt()-.5)*.2,rx:(nt()-.5)*.16,seg:5}),pn(at,s.reed,.075,.6,Ye+(nt()-.5)*.15,.38,Ze+(nt()-.5)*.15,{rz:(nt()-.5)*.75,rx:(nt()-.5)*.5,seg:4}),je<3&&(fe(at,s.cattail,.065,.065,.3,Ye,.08+tn+.02,Ze,{rz:(nt()-.5)*.1,seg:6}),fe(at,s.cattail,.012,.012,.18,Ye,.08+tn+.26,Ze,{seg:4}))}}const gt=[[-1.1,.9,.36],[.5,1.6,.3],[-1.9,-.3,.32],[1.2,.2,.27],[.2,-1.7,.34],[-.2,2.2,.25],[2.35,-.65,.28],[-2.1,1.3,.24]];for(const[Gt,ce,Xe]of gt)fe(at,s.lilyPad,Xe,Xe,.028,_.x+Gt,.105,_.z+ce,{seg:12}),Xe>.27&&(_n(at,nt()<.5?s.lotusPink:s.lotusWhite,.1,_.x+Gt+.06,.15,_.z+ce-.04,{detail:1,sy:.75}),On(at,s.blossomYellow,.045,_.x+Gt+.06,.21,_.z+ce-.04,{ws:6,hs:4}));const mt=15.45,Yt=1.65,Qt=-.62,ae=Math.cos(Qt),se=Math.sin(Qt),qt=(Gt,ce)=>[mt+Gt*ae+ce*se,Yt-Gt*se+ce*ae],le=(Gt,ce,Xe,Ie,je,Me,gn,tn={})=>{const[Ye,Ze]=qt(je,gn);$(at,Gt,ce,Xe,Ie,Ye,Me,Ze,{ry:Qt,...tn})};le(s.boat,2.7,.13,.72,0,.11,0,{uv:[2.4,.7]});for(const Gt of[-1,1])le(s.boat,2.85,.42,.09,0,.29,Gt*.47,{rx:-Gt*.28,uv:[2.5,.4]}),le(s.boatTrim,2.88,.075,.1,0,.49,Gt*.55,{rx:-Gt*.28});le(s.boat,.12,.42,1.02,-1.38,.29,0);{const[Gt,ce]=qt(1.48,0);pn(at,s.boat,.5,.72,Gt,.3,ce,{rz:-Math.PI/2,ry:Qt,sx:.5,sy:1,sz:1.08,uv:[1,1]});const[Xe,Ie]=qt(1.48,0);$(at,s.boatTrim,.07,.07,.9,Xe,.48,Ie,{ry:Qt})}for(const Gt of[-.55,.35])le(s.boatTrim,.26,.06,.92,Gt,.39,0,{uv:[.3,.9]});le(s.wood,2.15,.055,.055,.05,.51,.22,{ry:0,rz:.02});{const[Gt,ce]=qt(1.02,.34);$(at,s.wood,.58,.035,.2,Gt,.5,ce,{ry:Qt+.18,uv:[.5,.2]})}le(s.blossomWhite,.42,.08,.48,-.3,.37,0,{ry:0,uv:[.4,.4]})}at.build(i);const z=[];{const _=new $a(.84,1,44);_.rotateX(-Math.PI/2);for(let T=0;T<3;T++){const R=new fn({color:15202296,transparent:!0,opacity:0,depthWrite:!1,side:ke,fog:!1}),b=new ht(_,R);b.position.set(Q.x,.1,Q.z),b.renderOrder=3,b.visible=!1,i.add(b),z.push(b)}}function ct(_,T){const R=_-Q.x,b=T-Q.z,W=Math.hypot(R,b),U=Math.atan2(b,R),k=Q.r*sr(U),H=k>0?W/k:99,it=zs(1,.7,H);return{dist:W,radius:k,ratio:H,depth:it,inWater:H<.985}}const Mt={x:oe.WINDMILL.x,z:oe.WINDMILL.z,rotor:null,speed:.42};{const _=new de;_.position.set(Mt.x,6.32,Mt.z+1.02);const T=s.woodDark,R=s.woodCream;s.whiteCloth||s.woodCream;const b=new ht(new pe(.3,.34,.42,12),T);b.rotation.x=Math.PI/2,b.castShadow=!0,_.add(b);const W=new ht(new Jt(.19,10,7),s.brass);W.position.z=.24,_.add(W);const U=new vn({color:15984592,roughness:.95,side:ke});for(let k=0;k<4;k++){const H=new de;H.rotation.z=k*Math.PI/2;const it=new ht(new nn(.13,4.5,.11),R);it.position.y=2.2,it.castShadow=!0,H.add(it);const nt=new ht(new nn(.95,2.95,.045),U);nt.position.set(.56,2.88,.02),nt.castShadow=!0,H.add(nt);for(const gt of[1.45,2.45,3.45,4.3]){const mt=new ht(new nn(1.1,.07,.07),s.wood);mt.position.set(.52,gt,.05),H.add(mt)}_.add(H)}i.add(_),Mt.rotor=_}const Xt=[];{const _=ss(4747);for(let T=0;T<7;T++){const R=new fn({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),b=new ht(new ii(.3,1),R);b.userData={age:T/7*6.2,life:6.2,phase:_()*6.28,drift:.22+_()*.2,baseScale:.7+_()*.5},b.frustumCulled=!1,i.add(b),Xt.push(b)}}const Bt=new de;let Ot=null;{Bt.position.copy(P.catSpot);const _=new vn({color:14257994,roughness:.85}),T=new vn({color:16115405,roughness:.9}),R=new vn({color:3943973,roughness:.8}),b=new ht(new Jt(1,12,9),_);b.scale.set(.25,.23,.38),b.position.set(0,.22,0),Bt.add(b);const W=new ht(new Jt(1,10,7),T);W.scale.set(.17,.19,.2),W.position.set(0,.25,.22),Bt.add(W);const U=new ht(new Jt(.19,12,9),_);U.position.set(0,.47,.27),Bt.add(U);const k=new ht(new Jt(1,9,7),T);k.scale.set(.1,.075,.085),k.position.set(0,.42,.42),Bt.add(k);const H=new ht(new Jt(.032,6,5),R);H.position.set(0,.44,.495),Bt.add(H);for(const gt of[-1,1]){const mt=new ht(new dn(.07,.13,5),_);mt.position.set(gt*.105,.64,.25),mt.rotation.z=-gt*.18,Bt.add(mt);const Yt=new ht(new Jt(.027,6,5),R);Yt.position.set(gt*.075,.5,.43),Bt.add(Yt);const Qt=new ht(new Jt(1,8,6),T);Qt.scale.set(.07,.055,.1),Qt.position.set(gt*.12,.06,.3),Bt.add(Qt)}Ot=new de,Ot.position.set(.08,.13,-.32);const it=new ht(new pe(.045,.06,.62,7),_);it.position.set(.2,.17,-.14),it.rotation.set(.9,0,-.85),Ot.add(it);const nt=new ht(new Jt(.07,7,6),T);nt.position.set(.43,.34,-.38),Ot.add(nt),Bt.add(Ot),Bt.traverse(gt=>{gt.isMesh&&(gt.castShadow=!0,gt.receiveShadow=!0)}),Bt.rotation.y=.45,i.add(Bt)}const j=[];{const _=[[2.6,-5.2],[-1.4,9.6],[8.4,-3.6],[-12.8,5.4],[10.7,.1],[4,10.2]],T=[15971149,16183519,14711381,15846485,10405864,15971149];for(let R=0;R<_.length;R++){const b=new de,W=new fn({color:T[R],side:ke,toneMapped:!1}),U=new No(.12,5),k=new de,H=new de,it=new ht(U,W);it.rotation.x=-Math.PI/2,it.position.z=0,it.scale.set(1,1.45,1);const nt=new ht(U,W);nt.rotation.x=-Math.PI/2,nt.scale.set(1,1.45,1),k.add(it),H.add(nt),b.add(k,H),b.userData={wl:k,wr:H,ax:_[R][0],az:_[R][1],phase:R*1.71,i:R},b.visible=!1,i.add(b),j.push(b)}}const ut=[];{const _=new fn({color:3753795,side:ke,toneMapped:!0}),T=new Rn(.42,.14);for(let R=0;R<6;R++){const b=new de,W=new ht(T,_);W.position.x=-.2;const U=new ht(T,_);U.position.x=.2,W.rotation.x=-Math.PI/2,U.rotation.x=-Math.PI/2,b.add(W,U),b.userData={wl:W,wr:U,radius:20+R*4.5,height:17+R%3*3.2,speed:.1+R%4*.025,phase:R*1.3,cx:-4+R%3*8,cz:-8-R%2*10},i.add(b),ut.push(b)}}const yt={points:null,bases:[],mat:null};{const T=ss(1212),R=new Float32Array(330);for(let W=0;W<110;W++){const U=T()*en,k=2+Math.sqrt(T())*20,H=Math.cos(U)*k,it=Math.sin(U)*k,nt=.5+T()*3.4;yt.bases.push([H,nt,it,T()*en,.5+T()*.8]),R.set([H,nt,it],W*3)}const b=new He;b.setAttribute("position",new We(R,3)),yt.mat=new Ua({map:n.glow,size:.11,sizeAttenuation:!0,transparent:!0,opacity:.55,depthWrite:!1,blending:Ta,color:16773316,fog:!1,toneMapped:!1}),yt.points=new Bl(b,yt.mat),yt.points.frustumCulled=!1,i.add(yt.points)}const Lt={points:null,bases:[],mat:null};{const T=ss(3434),R=new Float32Array(126);for(let W=0;W<42;W++){const U=T()*en,k=4+Math.sqrt(T())*24;let H=Math.cos(U)*k,it=Math.sin(U)*k;if(T()<.35){const gt=T()*en,mt=4.6+T()*4.5;H=oe.POND.x+Math.cos(gt)*mt,it=oe.POND.z+Math.sin(gt)*mt}const nt=.5+T()*2.6;Lt.bases.push([H,nt,it,T()*en,.7+T()*1.1,.2+T()*.35]),R.set([H,nt,it],W*3)}const b=new He;b.setAttribute("position",new We(R,3)),Lt.mat=new Ua({map:n.glow,size:.5,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ta,color:16769162,fog:!1,toneMapped:!1}),Lt.points=new Bl(b,Lt.mat),Lt.points.frustumCulled=!1,i.add(Lt.points)}const Ht=[],ne=(()=>{const _=new ii(.09,0),T=new fn({color:16777215,toneMapped:!1}),R=new na(_,T,72);R.instanceMatrix.setUsage($u),R.frustumCulled=!1;const b=new ye().makeScale(0,0,0),W=new zt(1,1,1);for(let U=0;U<72;U++)R.setMatrixAt(U,b),R.setColorAt(U,W),Ht.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:.1,gravity:9});return R.instanceColor.needsUpdate=!0,i.add(R),R})(),me=new ye,B=new Kn,wt=new F,_t=new F,xt=new zt;let pt=0;function It(_,T,R,b,W,U,k,H,it,nt){let gt=0;for(;Ht[pt].active&&gt++<72;)pt=(pt+1)%72;const mt=Ht[pt];mt.active=!0,mt.x=_,mt.y=T,mt.z=R,mt.vx=b,mt.vy=W,mt.vz=U,mt.life=it,mt.maxLife=it,mt.size=H,mt.gravity=nt,ne.setColorAt(pt,xt.set(k)),ne.instanceColor.needsUpdate=!0,pt=(pt+1)%72}const Ct={soil:["#6e4d35","#87613f","#553a27","#9a7450"],water:["#8fc6d8","#6db0cb","#c3e6ef","#5a9fbe"],harvest:["#f5cf72","#f7e2a1","#eab458","#fff2c9"],leaf:["#7ca653","#98bd68","#5f9147"],dust:["#d9c9ab","#c5b696","#e8dcc4"],magic:["#f3cf76","#fff2c0","#efb35a"]};function kt(_,T,R,b,W={}){const U=Ct[_]||Ct.soil,k={soil:{n:10,speed:1.5,up:2.1,size:.095,life:.55,gravity:10},water:{n:14,speed:1.15,up:2.3,size:.075,life:.68,gravity:8},harvest:{n:16,speed:1.9,up:2.9,size:.085,life:.9,gravity:4.2},leaf:{n:9,speed:1.2,up:1.7,size:.1,life:1,gravity:2.4},dust:{n:3,speed:.5,up:.5,size:.085,life:.55,gravity:.6},magic:{n:12,speed:1.3,up:2.2,size:.07,life:1.1,gravity:1.2}}[_]||{},H=W.n??k.n??8;for(let it=0;it<H;it++){const nt=Math.random()*en,gt=(k.speed||1)*(.35+Math.random()*.8);It(T+(Math.random()-.5)*(W.spread??.5),R+Math.random()*.1,b+(Math.random()-.5)*(W.spread??.5),Math.cos(nt)*gt,(k.up||2)*(.5+Math.random()*.75),Math.sin(nt)*gt,U[Math.floor(Math.random()*U.length)],(k.size||.08)*(.65+Math.random()*.8),(k.life||.6)*(.7+Math.random()*.55),k.gravity??8)}}const re={value:0},ie={boxes:[{minX:-11,maxX:-1.4,minZ:-.35,maxZ:8.95,pad:.12},{minX:1.9,maxX:9.2,minZ:-11.9,maxZ:-4.9,pad:.25},{minX:3.3,maxX:7.4,minZ:.5,maxZ:3.1,pad:.3},{minX:-14.3,maxX:-6.9,minZ:-14.3,maxZ:-8,pad:.3},{minX:.35,maxX:1.15,minZ:-5.95,maxZ:-5.15,pad:.2}],circles:[[oe.WELL.x,oe.WELL.z,1.45],[oe.WINDMILL.x,oe.WINDMILL.z,2.1],[2.08,5.62,.35],[2.82,4.15,.3],[7.5,1.85,.8],[9.8,-1.35,1],[-1.25,9.15,.85],[-5.8,-8.15,1.5],[4.18,-5.15,.4],[6.95,-5.2,.4],[-11.65,.35,.45]]};for(const[_,T,R]of A.heroTrees)ie.circles.push([_,T,.7+R*.45]);function I(_,T,R=0){if(Math.hypot(_,T)>33.2||Math.hypot(_-Q.x,T-Q.z)<5.6+R)return!1;for(const W of ie.boxes)if(_>W.minX-R&&_<W.maxX+R&&T>W.minZ-R&&T<W.maxZ+R)return!1;for(const[W,U,k]of ie.circles)if((_-W)**2+(T-U)**2<(k+.15+R)**2)return!1;return!(v(_,T).dist<.12+R)}function w(_){return _.onBeforeCompile=T=>{T.uniforms.uWindTime=re,T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float windPhase = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.8;
            float windAmt = sin(uWindTime * 1.55 + windPhase) + 0.45 * sin(uWindTime * 3.25 + windPhase * 1.6);
            float windBend = uv.y * uv.y;
            transformed.x += windAmt * 0.07 * windBend;
            transformed.z += windAmt * 0.035 * windBend;
          #endif
        `)},_.customProgramCacheKey=()=>"refarm-wind",_}{const _=ss(5150);{const R=new Rn(.68,.56);R.translate(0,.28,0);const b=R.clone();b.rotateY(Math.PI/2);const W=Fo([R,b],!1),U=w(new za({map:n.tuft,alphaTest:.42,side:ke})),k=e.tufts??820,H=new na(W,U,k),it=new $e,nt=new zt;let gt=0,mt=0;for(;gt<k&&mt++<k*14;){const Yt=_()*en,Qt=Math.sqrt(_())*33,ae=Math.cos(Yt)*Qt,se=Math.sin(Yt)*Qt;if(!I(ae,se,.02))continue;const qt=As(ae,se);it.position.set(ae,qt+.01,se),it.rotation.set(0,_()*en,0);const le=.62+_()*.72;it.scale.set(le,le*(.8+_()*.35),le),it.updateMatrix(),H.setMatrixAt(gt,it.matrix);const Gt=.78+_()*.28;nt.setRGB(Gt*(.94+_()*.08),Gt,Gt*(.86+_()*.1)),H.setColorAt(gt,nt),gt++}H.count=gt,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),H.frustumCulled=!1,H.receiveShadow=!1,H.castShadow=!1,i.add(H)}const T=[["flowerWhite",n.flowerWhite,e.flowers??64],["flowerYellow",n.flowerYellow,e.flowers??64],["flowerPink",n.flowerPink,e.flowers??52],["flowerLilac",n.flowerLilac,e.flowers??44]];for(const[R,b,W]of T){const U=new Rn(.5,.64);U.translate(0,.32,0);const k=U.clone();k.rotateY(Math.PI/2);const H=Fo([U,k],!1),it=w(new za({map:b,alphaTest:.4,side:ke})),nt=new na(H,it,W),gt=new $e,mt=new zt;let Yt=0,Qt=0;for(;Yt<W&&Qt++<W*24;){const ae=_()*en,se=Math.sqrt(_())*32,qt=Math.cos(ae)*se,le=Math.sin(ae)*se;if(!I(qt,le,.15))continue;gt.position.set(qt,As(qt,le)+.015,le),gt.rotation.set(0,_()*en,0);const Gt=.7+_()*.5;gt.scale.set(Gt,Gt,Gt),gt.updateMatrix(),nt.setMatrixAt(Yt,gt.matrix);const ce=.9+_()*.15;mt.setRGB(ce,ce,ce),nt.setColorAt(Yt,mt),Yt++}nt.count=Yt,nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0),nt.frustumCulled=!1,i.add(nt)}}const J=S2(),lt={wheat:qc("wheat"),carrot:qc("carrot"),pumpkin:qc("pumpkin")},Et={};for(const _ of Object.keys(lt))Et[_]=new j0({map:lt[_],transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});const ft=[Zc(1),Zc(2),Zc(3)],jt=new Rn(2.14,2.14).rotateX(-Math.PI/2),q=(()=>{const _=new Rn(2.16,2.16,10,10);_.rotateX(-Math.PI/2);const T=_.attributes.position;for(let R=0;R<T.count;R++){const b=T.getX(R),W=T.getZ(R),k=.028*Math.abs(Math.sin((W+1.08)/2.16*Math.PI*4))+.012*Math.sin(b*3.1+W*2.3)*Math.cos(W*2.7);T.setY(R,k-.02)}return _.computeVertexNormals(),_})(),tt=new zt("#ffffff"),Y=new zt("#82766c"),X=[],K=ss(8080);for(let _=0;_<3;_++)for(let T=0;T<3;T++){const R=_*3+T,b=L.xs[T],W=L.zs[_],U=new de;U.position.set(b,0,W);const k=new de,H=new ht(jt,s.wildGround);H.position.y=.105,H.receiveShadow=!0,k.add(H);const it=new ht(ft[R%3],s.wildPlant);it.position.y=.1,it.rotation.y=K()*en,it.castShadow=!1,it.receiveShadow=!0,k.add(it),U.add(k);const nt=s.soilBase.clone(),gt=new ht(q,nt);gt.position.y=.105,gt.receiveShadow=!0,gt.castShadow=!1,gt.visible=!1,U.add(gt);const mt=new de;mt.position.y=.1;const Yt={};for(const ae of["wheat","carrot","pumpkin"])Yt[ae]=J[ae].map((se,qt)=>{const le=new ht(se,s.crop);return le.position.y=.04,le.visible=!1,le.castShadow=!0,le.receiveShadow=!1,le.frustumCulled=!0,mt.add(le),le});mt.visible=!1,U.add(mt),i.add(U);const Qt=new xp(Et.wheat);Qt.position.set(b,Yc.wheat+.5,W),Qt.scale.set(.62,.62,1),Qt.visible=!1,Qt.renderOrder=8,i.add(Qt),X.push({id:R,col:T,row:_,x:b,z:W,group:U,wildGroup:k,soilMesh:gt,soilMat:nt,cropGroup:mt,cropMeshes:Yt,sprite:Qt,state:"wild",crop:null,progress:0,moisture:0,popT:0,wet:0,visibleStage:-1,visibleCrop:null,readyPulse:0})}const dt=(()=>{const _=document.createElement("canvas");_.width=256,_.height=256;const T=_.getContext("2d");T.clearRect(0,0,256,256),T.strokeStyle="rgba(255,244,214,0.98)",T.lineWidth=10,T.shadowColor="rgba(255,206,110,0.95)",T.shadowBlur=20,T.beginPath(),T.roundRect(16,16,224,224,42),T.stroke(),T.strokeStyle="#f3c766",T.lineWidth=4,T.beginPath(),T.roundRect(28,28,200,200,32),T.stroke(),T.fillStyle="#fff6dc";for(const[b,W]of[[28,28],[228,28],[28,228],[228,228]])T.beginPath(),T.arc(b,W,7,0,en),T.fill();const R=new gu(_);return R.colorSpace=Cn,R})(),St=new fn({map:dt,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}),vt=new ht(new Rn(3.12,3.12),St);vt.rotation.x=-Math.PI/2,vt.position.y=.06,vt.visible=!1,vt.renderOrder=4,i.add(vt);function Zt(_,T=!1){const R=_.state==="wild";_.wildGroup.visible=R,_.soilMesh.visible=!R;const b=!R&&!!_.crop;_.cropGroup.visible=b;let W=0;b&&(W=_.progress>=1?2:_.progress>=.34?1:0);for(const U of["wheat","carrot","pumpkin"])_.cropMeshes[U].forEach((k,H)=>{k.visible=b&&_.crop===U&&H===W});b?(_.sprite.material=Et[_.crop],_.sprite.visible=_.progress>=1,_.sprite.position.set(_.x,Yc[_.crop]+.48,_.z)):_.sprite.visible=!1,_.visibleStage=W,_.visibleCrop=_.crop,T&&(_.popT=1)}r.boxes.push({minX:2,maxX:9,minZ:-11.85,maxZ:-5.58},{minX:1.12,maxX:4.08,minZ:-6.75,maxZ:-4.15},{minX:-14.05,maxX:-7.22,minZ:-14.05,maxZ:-8.42},{minX:-16.35,maxX:-13.15,minZ:-13.8,maxZ:-10.8},{minX:3.62,maxX:7.22,minZ:.82,maxZ:2.62},{minX:-12.08,maxX:-11.68,minZ:-.82,maxZ:9.45},{minX:-12.08,maxX:-1.6,minZ:-.82,maxZ:-.46}),r.circles.push({x:oe.WELL.x,z:oe.WELL.z,r:1.22},{x:oe.WINDMILL.x,z:oe.WINDMILL.z,r:1.95},{x:2.08,z:5.62,r:.28},{x:2.82,z:4.15,r:.22},{x:7.5,z:1.85,r:.72},{x:9.8,z:-1.35,r:.85},{x:-1.25,z:9.15,r:.65},{x:.75,z:-5.55,r:.58},{x:-5.8,z:-8.15,r:1.3},{x:4.18,z:-5.15,r:.32},{x:6.95,z:-5.2,r:.3},{x:-11.65,z:.35,r:.36});for(const[_,T,R]of A.heroTrees)r.circles.push({x:_,z:T,r:.5+R*.3});const G=new vn({vertexColors:!0,roughness:.84,metalness:0}),bt=ss(77221),At=[];for(let _=0;_<Fn.length;_++){const T=Fn[_],R=new ht(k2(T),G);R.castShadow=!0,R.receiveShadow=!1;const b=new de;b.add(R);const W=_/Fn.length*en+.6,U=Math.min(T.zone.r*.5,.85)*(.4+bt()*.5),k=T.type==="duck",H={def:T,group:b,mesh:R,x:T.zone.x+Math.cos(W)*U,z:T.zone.z+Math.sin(W)*U,y:0,yaw:W+1.2,targetYaw:0,tx:0,tz:0,wait:.3+bt()*2.2,moving:!1,walkT:bt()*6,speed:T.type==="chicken"?.58:T.type==="sheep"?.4:.3,phase:bt()*en,peck:0,hop:0,ready:!1,markerH:T.type==="sheep"?1.45:k?.98:1.16};if(k)H.x=T.zone.x+Math.cos(W)*U*.6,H.z=T.zone.z+Math.sin(W)*U*.6,H.y=.075;else{const it={x:H.x,z:H.z};vs(it,.32),H.x=it.x,H.z=it.z,H.y=As(H.x,H.z)}H.tx=H.x,H.tz=H.z,b.position.set(H.x,H.y,H.z),b.rotation.y=H.yaw,i.add(b),At.push(H)}function Kt(_){const T=_.def.zone,R=_.def.type==="duck";for(let b=0;b<10;b++){const W=bt()*en,U=Math.sqrt(bt())*T.r,k=T.x+Math.cos(W)*U,H=T.z+Math.sin(W)*U;if(R){const nt=Math.atan2(T.z-Q.z,T.x-Q.x)+(bt()-.5)*1.15,gt=Q.r*(.59+bt()*.18);_.tx=Q.x+Math.cos(nt)*gt,_.tz=Q.z+Math.sin(nt)*gt;return}else{if(Math.hypot(k-Q.x,H-Q.z)<Q.r+.5)continue;const it={x:k,z:H};if(vs(it,.34),Math.hypot(it.x-k,it.z-H)<.22){_.tx=it.x,_.tz=it.z;return}}}_.tx=_.def.zone.x,_.tz=_.def.zone.z}for(const _ of At)_.tx=_.x,_.tz=_.z,Kt(_);const Rt=new na(new ii(.095,0),new fn({color:16777215,toneMapped:!1,transparent:!0,opacity:.95}),At.length);Rt.instanceMatrix.setUsage($u),Rt.frustumCulled=!1;const Tt={egg:16770723,wool:14479359,feather:14286816};for(let _=0;_<At.length;_++)Rt.setColorAt(_,xt.set(Tt[At[_].def.product]||16777215));Rt.instanceColor&&(Rt.instanceColor.needsUpdate=!0),i.add(Rt);const te=new ye,he=new Kn,Ce=new Dn,we=new F,jn=new F;function Qn(_,T){for(const R of At)if(R.def.id===_){R.ready=!!T;return}}function Ir(_){for(const T of At)if(T.def.id===_){T.hop=.52,T.wait=Math.min(T.wait,.45),T.moving=!1;return}}function Ui(_,T){for(let R=0;R<At.length;R++){const b=At[R],W=b.def.type==="duck";if(_>0){if(b.hop>0&&(b.hop=Math.max(0,b.hop-_)),b.peck>0&&(b.peck=Math.max(0,b.peck-_)),b.wait>0)b.wait=Math.max(0,b.wait-_),b.moving=!1;else{const mt=b.tx-b.x,Yt=b.tz-b.z,Qt=Math.hypot(mt,Yt);if(Qt<.1)b.moving=!1,b.wait=1.2+bt()*3.2,bt()<.64&&(b.peck=.65+bt()*.55),Kt(b);else{const ae=b.speed*(W?.86+.18*Math.sin(T*.7+b.phase):1),se=Math.min(Qt,ae*_);b.x+=mt/Qt*se,b.z+=Yt/Qt*se,b.targetYaw=Math.atan2(mt,Yt),b.moving=!0,b.walkT+=_*(W?3.2:6.2+ae*3)}}for(let mt=0;mt<At.length;mt++){if(R===mt)continue;const Yt=At[mt],Qt=b.x-Yt.x,ae=b.z-Yt.z,se=Math.hypot(Qt,ae);if(se>1e-4&&se<.58){const qt=(.58-se)*(W?.25:.55)*Math.min(1,_*9);b.x+=Qt/se*qt,b.z+=ae/se*qt}}if(W){const mt=b.x-Q.x,Yt=b.z-Q.z,Qt=Math.hypot(mt,Yt)||1e-4,ae=Q.r*.56,se=Q.r*.82,qt=Wn(Qt,ae,se);qt!==Qt&&(b.x=Q.x+mt/Qt*qt,b.z=Q.z+Yt/Qt*qt),b.y=.075}else{const mt={x:b.x,z:b.z};vs(mt,.3),b.x=mt.x,b.z=mt.z,b.y=As(b.x,b.z)}b.moving&&(b.yaw+=A2(b.yaw,b.targetYaw)*(1-Math.exp(-6*_)))}const U=b.hop>0?1-b.hop/.52:1,k=b.hop>0?Math.sin(U*Math.PI)*.24:0,H=b.hop>0?Math.sin(U*Math.PI*2)*.055:0;let it=0,nt=0,gt=0;if(W)it=Math.sin(T*1.9+b.phase)*.014,nt=Math.sin(T*1.25+b.phase)*.035,gt=Math.sin(T*1.55+b.phase*1.3)*.05,b.moving&&(gt+=Math.sin(b.walkT)*.035,it+=Math.abs(Math.sin(b.walkT*1.2))*.012);else if(it=Math.abs(Math.sin(T*1.8+b.phase))*.006,b.moving)it+=Math.abs(Math.sin(b.walkT))*.035,gt+=Math.sin(b.walkT)*(b.def.type==="sheep"?.035:.075),nt+=Math.sin(b.walkT)*.02;else if(b.peck>0){const mt=Math.abs(Math.sin(b.peck*12))*.36;nt+=mt,it-=mt*.05}if(b.group.position.set(b.x,b.y+k,b.z),b.group.rotation.y=b.yaw,b.mesh.position.y=it,b.mesh.rotation.x=nt+H,b.mesh.rotation.z=gt,b.ready){const mt=1+Math.sin(T*3.1+b.phase)*.13;we.set(b.x,b.y+b.markerH+Math.sin(T*2.2+b.phase)*.055+k*.35,b.z),jn.setScalar(mt),he.setFromEuler(Ce.set(0,T*1.2+b.phase,0)),te.compose(we,he,jn),Rt.setMatrixAt(R,te)}else te.makeScale(0,0,0),Rt.setMatrixAt(R,te)}Rt.instanceMatrix.needsUpdate=!0}function Xo(_,T,R){const b=Wn(_.x,R.minX,R.maxX),W=Wn(_.z,R.minZ,R.maxZ),U=_.x-b,k=_.z-W,H=U*U+k*k;if(H>=T*T)return!1;if(H>1e-8){const it=Math.sqrt(H),nt=T-it;_.x+=U/it*nt,_.z+=k/it*nt}else{const it=_.x-R.minX,nt=R.maxX-_.x,gt=_.z-R.minZ,mt=R.maxZ-_.z,Yt=Math.min(it,nt,gt,mt);Yt===it?_.x=R.minX-T:Yt===nt?_.x=R.maxX+T:Yt===gt?_.z=R.minZ-T:_.z=R.maxZ+T}return!0}function vs(_,T){if(E){const U=oe.INTERIOR;let k=!1;_.x<U.minX+T&&(_.x=U.minX+T,k=!0),_.x>U.maxX-T&&(_.x=U.maxX-T,k=!0),_.z<U.minZ+T&&(_.z=U.minZ+T,k=!0),_.z>U.maxZ-T&&(_.z=U.maxZ-T,k=!0);for(const H of U.colliders)Xo(_,T,H)&&(k=!0);return k}const R=oe.BOUNDARY_RADIUS,b=Math.hypot(_.x,_.z);if(b>R){const U=R/b;return _.x*=U,_.z*=U,!0}let W=!1;for(const U of r.boxes){const k=Wn(_.x,U.minX,U.maxX),H=Wn(_.z,U.minZ,U.maxZ);let it=_.x-k,nt=_.z-H;const gt=it*it+nt*nt;if(gt<T*T)if(W=!0,gt>1e-8){const mt=Math.sqrt(gt),Yt=T-mt;_.x+=it/mt*Yt,_.z+=nt/mt*Yt}else{const mt=_.x-U.minX,Yt=U.maxX-_.x,Qt=_.z-U.minZ,ae=U.maxZ-_.z,se=Math.min(mt,Yt,Qt,ae);se===mt?_.x=U.minX-T:se===Yt?_.x=U.maxX+T:se===Qt?_.z=U.minZ-T:_.z=U.maxZ+T}}for(const U of r.circles){const k=_.x-U.x,H=_.z-U.z,it=U.r+T,nt=k*k+H*H;if(nt<it*it){W=!0;const gt=Math.sqrt(nt)||1e-4,mt=it-gt;_.x+=k/gt*mt,_.z+=H/gt*mt}}return W}function Ur(_,T){if(E||_>3.6&&_<7.4&&T>-6.5&&T<-4.75)return"wood";if(ct(_,T).inWater)return"water";for(const b of X)if(Math.abs(_-b.x)<L.frameSize/2+.05&&Math.abs(T-b.z)<L.frameSize/2+.05)return"soil";const R=v(_,T);return R.dist<.08?R.surface:Math.hypot(_-Q.x,T-Q.z)<Q.r+1.15?"sand":"grass"}function _s(_){const T=(_%24+24)%24;let R=0;for(;R<m.length-2&&T>=m[R+1].hour;)R++;const b=m[R],W=m[R+1],U=Wn((T-b.hour)/(W.hour-b.hour),0,1);for(const mt of["top","horizon","bottom","sun","hemiSky","hemiGround","amb","fog"])p[mt].copy(b[mt]).lerp(W[mt],U);const k={};for(const mt of["sunI","hemiI","ambI","exposure","night","glow"])k[mt]=a0(b[mt],W[mt],U);const H=L2(T);d.uniforms.topColor.value.copy(p.top),d.uniforms.horizonColor.value.copy(p.horizon),d.uniforms.bottomColor.value.copy(p.bottom),d.uniforms.sunColor.value.copy(p.sun),d.uniforms.sunDir.value.copy(H),d.uniforms.glow.value=k.glow,l.position.copy(H).multiplyScalar(56),l.color.copy(p.sun);const it=E?.12:1;l.intensity=k.sunI*it,a.color.copy(p.hemiSky),a.groundColor.copy(p.hemiGround),a.intensity=k.hemiI*(E?.42:1),c.color.copy(p.amb),c.intensity=k.ambI*(E?.35:1),i.fog.color.copy(p.fog),i.fog.density=E?.001:.0052+k.night*.0013,t.toneMappingExposure=k.exposure+(E?.08:0),s.glass.emissiveIntensity=k.night*1.9,s.lantern.emissiveIntensity=.2+k.night*2.6,h.intensity=k.night*24,f.intensity=k.night*16,i.environmentIntensity=.55*(1-k.night*.62)*(E?.3:1),x.mat.color.setRGB(1,1,1).lerp(new zt("#5f7097"),k.night*.9),g.starMat.opacity=zs(.45,.95,k.night)*.95,g.moonMat.opacity=zs(.35,.85,k.night);const nt=st.material.uniforms;nt.uTime.value=qo,nt.uDeep.value.copy(new zt("#2f6b7a")).lerp(new zt("#12283a"),k.night*.85),nt.uShallow.value.copy(new zt("#74aaa4")).lerp(new zt("#27445a"),k.night*.85),y.copy(p.top).lerp(p.horizon,.55),nt.uSkyColor.value.copy(y),nt.uHorizon.value.copy(p.horizon),nt.uSunColor.value.copy(p.sun),nt.uSunDir.value.copy(H),nt.uNight.value=k.night,st.material.needsUpdate=!1;const gt=zs(.35,.95,k.night);return Lt.mat.opacity=gt*.95,yt.mat.opacity=.55*(1-k.night*.75),N.setAmbient(k.night),N.setRadio(S),Ji=k.night,zi=k.night,to=T,{night:k.night,hour:T,sunDir:H}}let qo=0,zi=0,to=9,Ji=0,eo=-1;new zt;function nc(_,T,R){qo=T,E&&N.update(T),re.value=T,Mt.rotor&&(Mt.rotor.rotation.z=-T*Mt.speed);for(const U of x.clouds)U.mesh.position.x+=U.speed*_,U.mesh.position.x>150&&(U.mesh.position.x=-150);for(const U of X){if(U.state!=="wild"){const H=zs(.06,.55,U.moisture);U.wet=c0(U.wet,H,5,_),U.soilMat.color.copy(tt).lerp(Y,U.wet),U.soilMat.roughness=a0(.96,.54,U.wet)}else U.wet=0;if(U.crop){U.popT>0&&(U.popT=Math.max(0,U.popT-_*3.1));const H=U.popT>0?1+Math.sin((1-U.popT)*Math.PI)*.15:1;if(U.cropGroup.scale.setScalar(H),U.cropGroup.rotation.z=Math.sin(T*1.25+U.id*1.7)*.011,U.cropGroup.rotation.x=Math.cos(T*1.05+U.id*.9)*.007,U.progress>=1){U.sprite.position.y=Yc[U.crop]+.48+Math.sin(T*2.1+U.id)*.065;const it=.62+Math.sin(T*2.6+U.id)*.025;U.sprite.scale.set(it,it,1)}}((U.crop?U.progress>=1?2:U.progress>=.34?1:0:0)!==U.visibleStage||U.crop!==U.visibleCrop)&&Zt(U,!0)}if(eo>=0&&X[eo]){const U=X[eo];vt.visible=!0,vt.position.set(U.x,.065,U.z),St.opacity=.72+Math.sin(T*4.2)*.18}else vt.visible=!1;st.material.uniforms.uTime.value=T;{const U=!!(R&&R.swimming),k=R&&Number.isFinite(R.speed)?R.speed:0,H=Wn(k/2.8,0,1);for(let it=0;it<z.length;it++){const nt=z[it];if(!U){nt.visible&&(nt.visible=!1);continue}nt.visible=!0;const gt=(T*(.5+H*.55)+it/z.length)%1,mt=.38+gt*(1.75+H*.85);nt.position.set(R.x,.098+it*.004,R.z),nt.scale.set(mt,1,mt),nt.material.opacity=Math.pow(1-gt,1.6)*(.34+H*.4)}}if(R)for(const U of Xt){const k=U.userData;k.age+=_,k.age>k.life&&(k.age-=k.life);const H=k.age/k.life,it=P.smokeOrigin.y+H*4.2,nt=P.smokeOrigin.x+H*1.5+Math.sin(H*5+k.phase)*.28*H,gt=P.smokeOrigin.z-H*.8+Math.cos(H*4+k.phase)*.22*H;U.position.set(nt,it,gt);const mt=(.35+H*1.7)*k.baseScale;U.scale.setScalar(mt),U.material.opacity=Math.sin(Math.min(1,H*6)*Math.PI*.5)*(1-H)*.34*(1-Ji*.35),U.material.color.setRGB(1-Ji*.35,1-Ji*.32,1-Ji*.24),U.rotation.y=H*1.5+k.phase}Ot&&(Ot.rotation.z=Math.sin(T*1.7)*.18+Math.sin(T*.5)*.06),Bt.position.y=P.catSpot.y+Math.sin(T*1.5)*.004,Ui(_,T);const b=zi<.5;for(const U of j){if(U.visible=b,!b)continue;const k=U.userData,H=T*.42+k.phase,it=k.ax+Math.sin(H*1.15)*2.3+Math.sin(H*2.7)*.45,nt=k.az+Math.cos(H*.93+1.2)*1.9+Math.sin(H*2.2)*.4,gt=.9+Math.sin(H*2.5+k.i)*.32+.15;U.position.set(it,gt,nt),U.rotation.y=Math.sin(H*2.1)*.8;const mt=.25+Math.sin(T*18+k.i*1.7)*.9;k.wl.rotation.z=mt,k.wr.rotation.z=-mt}const W=zi<.6;for(const U of ut){if(U.visible=W,!W)continue;const k=U.userData,H=T*k.speed+k.phase;U.position.set(k.cx+Math.cos(H)*k.radius,k.height+Math.sin(H*2.3)*1.4,k.cz+Math.sin(H)*k.radius*.75),U.rotation.y=-H;const it=Math.sin(T*6.5+k.phase*2)*.45;k.wl.rotation.z=it,k.wr.rotation.z=-it}if(yt.points){const U=yt.points.geometry.attributes.position;for(let k=0;k<yt.bases.length;k++){const H=yt.bases[k];U.array[k*3]=H[0]+Math.sin(T*.25*H[4]+H[3])*.9+Math.sin(T*.7+k)*.1,U.array[k*3+1]=H[1]+Math.sin(T*.5*H[4]+H[3]*2)*.45,U.array[k*3+2]=H[2]+Math.cos(T*.22*H[4]+H[3])*.9}U.needsUpdate=!0}if(Lt.points){const U=Lt.points.geometry.attributes.position;for(let k=0;k<Lt.bases.length;k++){const H=Lt.bases[k];U.array[k*3]=H[0]+Math.sin(T*.35*H[4]+H[3])*.95,U.array[k*3+1]=H[1]+Math.sin(T*.62*H[4]+H[3]*1.7)*.42,U.array[k*3+2]=H[2]+Math.cos(T*.31*H[4]+H[3]*.8)*.95}U.needsUpdate=!0}for(let U=0;U<Ht.length;U++){const k=Ht[U];if(!k.active){me.makeScale(0,0,0),ne.setMatrixAt(U,me);continue}if(k.life-=_,k.life<=0){k.active=!1,me.makeScale(0,0,0),ne.setMatrixAt(U,me);continue}k.vy-=k.gravity*_,k.x+=k.vx*_,k.y+=k.vy*_,k.z+=k.vz*_,k.y<.04&&(k.y=.04,k.vy*=-.28,k.vx*=.55,k.vz*=.55);const H=k.life/k.maxLife,it=k.size*(.35+.65*Math.sqrt(H))*(10/7);wt.set(k.x,k.y,k.z),_t.setScalar(it),me.compose(wt,B,_t),ne.setMatrixAt(U,me)}ne.instanceMatrix.needsUpdate=!0}function ic(_,T=null){let R=null;if(E){for(const b of oe.INTERIOR.spots){const W=Math.hypot(_.x-b.x,_.z-b.z);W<=b.radius&&(!R||W<R.score)&&(R={type:"interior",spot:b,dist:W,score:W})}return R}for(const b of X){const W=Math.hypot(_.x-b.x,_.z-b.z);if(W<=3){const U=W;(!R||U<R.score)&&(R={type:"plot",plot:b,dist:W,score:U})}}for(const b of oe.STATIONS){if(b.id==="pond"&&ct(_.x,_.z).inWater)continue;const W=Math.hypot(_.x-b.x,_.z-b.z);if(W<=b.radius){const U=W-.35-(T===b.id?10:0);(!R||U<R.score)&&(R={type:"station",station:b,dist:W,score:U})}}for(const b of At){const W=Math.hypot(_.x-b.x,_.z-b.z),U=b.def.type==="duck"?3:2.25;if(W<=U){const k=W-.5;(!R||k<R.score)&&(R={type:"animal",animal:b,dist:W,score:k})}}return R}function sc(_){eo=_}function oc(_){E=!!_,N.group.visible=E,!E&&vt&&(vt.visible=!1),N.setRadio(S),_s(to)}function rc(_){S=!!_,N.setRadio(S)}function C(_,T){return E?oe.INTERIOR.floorY:As(_,T)}return{tex:n,mats:s,paths:M,plots:X,colliders:r,stations:oe.STATIONS,pond:Q,pondInfo:ct,sun:l,hemi:a,sky:d,water:st,pitcher:null,heightAt:C,nearestPath:v,surfaceAt:Ur,resolve:vs,isFreeScatter:I,applyTime:_s,update:nc,refreshPlot:Zt,findFocus:ic,setHoveredPlot:sc,burst:kt,selector:vt,setInterior:oc,setRadio:rc,interior:N,setDoorOpen:rt,updateDoor:ot,get inside(){return E},get doorOpen(){return O>0},windmill:Mt,cottage:P,get nightFactor(){return zi},get hourState(){return to},get smoke(){return Xt},animals:At,setAnimalReady:Qn,hopAnimal:Ir}}const or=(i,t,e)=>Math.max(t,Math.min(e,i)),Nt=(i,t)=>i+Math.random()*(t-i),xi=i=>440*Math.pow(2,(i-69)/12),l0=[[48,52,55,60,64,67],[45,48,52,57,60,64],[41,48,53,57,60,64],[43,47,50,55,59,62]],O2=[1,3,2,4,3,2,5,4],u0=[72,74,76,79,81,84,86];class B2{constructor(){this.ctx=null,this.started=!1,this.enabled=!0,this.musicEnabled=!0,this.master=null,this.sfxBus=null,this.musicBus=null,this.ambientBus=null,this.noiseBuffer=null,this.brownBuffer=null,this.pluckCache=new Map,this.musicTimer=null,this.nextNoteTime=0,this.beat=0,this.windGain=null,this.pondGain=null,this.pondSearch=0,this.ambientState={hour:9,pondDist:30},this.birdTimer=3,this.cricketTimer=1,this.frogTimer=4,this.stepSide=1}async start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch(o){console.warn("ReFarm: Web Audio unavailable",o);return}const e=this.ctx;this.started=!0;const n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=24,n.ratio.value=3,n.attack.value=.004,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=this.enabled?.86:1e-4,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicEnabled?.4:1e-4;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3400,s.Q.value=.4,this.musicBus.connect(s),s.connect(this.master),this.ambientBus=e.createGain(),this.ambientBus.gain.value=.7,this.ambientBus.connect(this.master),this.noiseBuffer=this.makeNoise(2.2,"white"),this.brownBuffer=this.makeNoise(3.5,"brown"),this.buildAmbience(),this.nextNoteTime=e.currentTime+.35,this.musicTimer=setInterval(()=>this.scheduleMusic(),90),e.state==="suspended"&&await e.resume().catch(()=>{})}resume(){this.ctx&&this.ctx.state==="suspended"&&this.enabled&&this.ctx.resume().catch(()=>{})}setEnabled(t){if(this.enabled=!!t,!this.master)return;const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.enabled?.86:1e-4,e,.04),this.enabled&&this.resume()}setMusicEnabled(t){if(this.musicEnabled=!!t,!this.musicBus)return;const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(this.musicEnabled?.4:1e-4,e,.12),this.musicEnabled&&this.nextNoteTime<e&&(this.nextNoteTime=e+.2)}makeNoise(t,e="white"){const n=this.ctx,s=Math.floor(n.sampleRate*t),o=n.createBuffer(1,s,n.sampleRate),r=o.getChannelData(0);if(e==="brown"){let a=0;for(let c=0;c<s;c++){const l=Math.random()*2-1;a=(a+.02*l)/1.02,r[c]=a*3.2}}else for(let a=0;a<s;a++)r[a]=Math.random()*2-1;return o}panner(t=0){const e=this.ctx;if(e.createStereoPanner){const n=e.createStereoPanner();return n.pan.value=or(t,-1,1),n}return e.createGain()}tone({type:t="sine",f0:e=440,f1:n=null,dur:s=.2,gain:o=.1,attack:r=.005,pan:a=0,when:c=0,bus:l=null,curve:u="exp"}){if(!this.started)return;const h=this.ctx,f=h.currentTime+c,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(20,e),f),n!==null&&(u==="exp"?d.frequency.exponentialRampToValueAtTime(Math.max(20,n),f+s):d.frequency.linearRampToValueAtTime(Math.max(20,n),f+s));const g=h.createGain();g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),f+Math.max(.002,r)),g.gain.exponentialRampToValueAtTime(1e-4,f+s);const x=this.panner(a);d.connect(g),g.connect(x),x.connect(l||this.sfxBus),d.start(f),d.stop(f+s+.03),d.onended=()=>{try{d.disconnect(),g.disconnect(),x.disconnect()}catch{}}}noise({dur:t=.15,gain:e=.1,attack:n=.005,type:s="bandpass",freq:o=900,q:r=.9,freqEnd:a=null,pan:c=0,when:l=0,offset:u=null,rate:h=1,bus:f=null,buffer:d=null}){if(!this.started)return;const g=this.ctx,x=g.currentTime+l,m=g.createBufferSource(),p=d||this.noiseBuffer;m.buffer=p,m.playbackRate.value=h;const y=u!==null?u:Math.random()*Math.max(.01,p.duration-t*h-.05),M=g.createBiquadFilter();M.type=s,M.frequency.setValueAtTime(o,x),a!==null&&M.frequency.exponentialRampToValueAtTime(Math.max(30,a),x+t),M.Q.value=r;const v=g.createGain();v.gain.setValueAtTime(1e-4,x),v.gain.exponentialRampToValueAtTime(Math.max(3e-4,e),x+Math.max(.002,n)),v.gain.exponentialRampToValueAtTime(1e-4,x+t);const A=this.panner(c);m.connect(M),M.connect(v),v.connect(A),A.connect(f||this.sfxBus),m.start(x,y,t*h+.08),m.stop(x+t+.05),m.onended=()=>{try{m.disconnect(),M.disconnect(),v.disconnect(),A.disconnect()}catch{}}}footstep(t="grass",e=!1){if(!this.started||!this.enabled)return;const n=e?1:0,s=Nt(.88,1.12)*(e?1.22:.92);this.stepSide*=-1;const o=this.stepSide*.18,r=.004,a=o,c={grass:.11,dirt:.17,soil:.16,gravel:.1,wood:.15,stone:.1,sand:.1}[t]??.12;switch(this.tone({type:"sine",f0:Nt(74,92)+n*6,f1:Nt(38,48),dur:.12,gain:c*s,attack:.006,pan:a*.4,when:r}),t){case"grass":{this.noise({dur:.2,gain:.1*s,attack:.012,type:"bandpass",freq:Nt(950,1350),freqEnd:Nt(600,850),q:.55,pan:a,when:r}),this.noise({dur:.12,gain:.038*s,attack:.008,type:"highpass",freq:Nt(2800,3800),q:.4,pan:a*.8,when:r+.012}),e&&this.noise({dur:.1,gain:.05*s,attack:.01,type:"bandpass",freq:Nt(1700,2300),q:.7,pan:-a*.5,when:r+.045});break}case"dirt":case"soil":{const l=t==="soil"?520:760;this.noise({dur:t==="soil"?.2:.17,gain:.135*s,attack:.006,type:"lowpass",freq:Nt(l,l+230),freqEnd:l*.55,q:1.1,pan:a,when:r}),this.noise({dur:.09,gain:.062*s,attack:.004,type:"bandpass",freq:Nt(1900,2600),freqEnd:Nt(1100,1500),q:.9,pan:a*.7,when:r+.008});for(let u=0;u<(e?3:2);u++)this.noise({dur:Nt(.022,.04),gain:Nt(.028,.052)*s,attack:.002,type:"bandpass",freq:Nt(2400,4600),q:1.6,pan:Nt(-.35,.35),when:r+Nt(.025,.085)});t==="soil"&&this.noise({dur:.16,gain:.035*s,attack:.03,type:"bandpass",freq:320,q:.8,pan:a,when:r+.03});break}case"gravel":{this.noise({dur:.09,gain:.08*s,attack:.005,type:"bandpass",freq:Nt(1e3,1400),freqEnd:550,q:.7,pan:a,when:r});const l=e?4:3;for(let u=0;u<l;u++)this.noise({dur:Nt(.018,.035),gain:Nt(.04,.075)*s,attack:.0015,type:"bandpass",freq:Nt(2200,4400),q:2.4,pan:Nt(-.4,.4),when:r+Nt(0,.075)});break}case"wood":{this.tone({type:"triangle",f0:Nt(150,185),f1:Nt(112,130),dur:.1,gain:.12*s,attack:.004,pan:a*.5,when:r}),this.tone({type:"sine",f0:Nt(320,390),f1:300,dur:.07,gain:.035*s,attack:.003,pan:a*.5,when:r}),this.noise({dur:.055,gain:.085*s,attack:.002,type:"bandpass",freq:Nt(620,900),q:1.4,pan:a,when:r}),this.noise({dur:.14,gain:.022*s,attack:.02,type:"bandpass",freq:Nt(1300,1900),q:1.2,pan:-a*.4,when:r+.02});break}case"stone":{this.noise({dur:.045,gain:.09*s,attack:.002,type:"bandpass",freq:Nt(1500,2300),q:1.8,pan:a,when:r}),this.noise({dur:.11,gain:.05*s,attack:.004,type:"lowpass",freq:700,q:.8,pan:a*.5,when:r});break}default:this.noise({dur:.16,gain:.1*s,attack:.01,type:"bandpass",freq:Nt(700,1e3),q:.6,pan:a,when:r})}}hoe(){if(!(!this.started||!this.enabled)){this.tone({type:"sine",f0:96,f1:42,dur:.17,gain:.3,attack:.004}),this.noise({dur:.15,gain:.21,attack:.004,type:"lowpass",freq:1100,freqEnd:380,q:.9,when:.008}),this.noise({dur:.075,gain:.09,attack:.004,type:"bandpass",freq:2500,freqEnd:1200,q:.8,when:.02});for(let t=0;t<3;t++)this.noise({dur:Nt(.025,.045),gain:Nt(.035,.065),attack:.002,type:"bandpass",freq:Nt(1800,3800),q:1.8,pan:Nt(-.3,.3),when:Nt(.07,.17)});this.tone({type:"triangle",f0:520,f1:300,dur:.06,gain:.03,when:.005,pan:-.15})}}plant(){!this.started||!this.enabled||(this.noise({dur:.12,gain:.075,attack:.01,type:"bandpass",freq:700,freqEnd:1500,q:.8}),this.tone({type:"sine",f0:330,f1:560,dur:.1,gain:.075,attack:.006,when:.045}),this.tone({type:"sine",f0:720,f1:900,dur:.07,gain:.028,attack:.005,when:.08}))}water(){if(!(!this.started||!this.enabled)){this.noise({dur:.62,gain:.145,attack:.07,type:"bandpass",freq:1450,freqEnd:900,q:.75}),this.noise({dur:.58,gain:.06,attack:.08,type:"highpass",freq:3600,q:.5,when:.02});for(let t=0;t<7;t++){const e=Nt(.06,.58);this.tone({type:"sine",f0:Nt(600,1e3),f1:Nt(1200,1900),dur:Nt(.035,.07),gain:Nt(.022,.05),attack:.005,when:e,pan:Nt(-.35,.35)})}}}refill(){if(!(!this.started||!this.enabled)){this.noise({dur:.55,gain:.12,attack:.08,type:"bandpass",freq:520,freqEnd:820,q:1.2});for(let t=0;t<6;t++)this.tone({type:"sine",f0:Nt(280,420),f1:Nt(620,900),dur:Nt(.06,.12),gain:Nt(.035,.065),attack:.01,when:Nt(.05,.5),pan:Nt(-.25,.25)})}}fishingCast(){!this.started||!this.enabled||(this.noise({dur:.34,gain:.09,attack:.03,type:"bandpass",freq:480,freqEnd:2200,q:1.1}),this.tone({type:"sine",f0:520,f1:900,dur:.12,gain:.025,attack:.01,pan:.2}))}splash(t=1){if(!this.started||!this.enabled)return;const e=or(t,.4,2.2);this.noise({dur:.34*e,gain:.14*e,attack:.006,type:"bandpass",freq:1500,freqEnd:420,q:.7}),this.noise({dur:.22*e,gain:.06*e,attack:.015,type:"highpass",freq:2800,q:.5,when:.025}),this.tone({type:"sine",f0:330,f1:110,dur:.2*e,gain:.12*e,attack:.004});for(let n=0;n<4;n++)this.tone({type:"sine",f0:Nt(500,900),f1:Nt(1100,1600),dur:Nt(.03,.065),gain:Nt(.02,.045),attack:.004,when:Nt(.03,.3*e),pan:Nt(-.35,.35)})}swim(t=1){if(!this.started||!this.enabled)return;const e=or(t,.4,1.5);this.noise({dur:.42*e,gain:.052*e,attack:.06,type:"bandpass",freq:Nt(480,760),freqEnd:Nt(240,360),q:1.05,pan:Nt(-.2,.2)}),this.noise({dur:.16*e,gain:.022*e,attack:.02,type:"highpass",freq:Nt(2100,3e3),q:.6,when:.07});for(let n=0;n<2;n++)this.tone({type:"sine",f0:Nt(420,560),f1:Nt(700,980),dur:Nt(.04,.075),gain:Nt(.02,.038),attack:.004,when:Nt(.03,.22),pan:Nt(-.25,.25)})}fishBite(){!this.started||!this.enabled||(this.splash(.55),this.tone({type:"triangle",f0:880,f1:1320,dur:.1,gain:.085,attack:.004,when:.02,pan:.15}),this.tone({type:"triangle",f0:1175,f1:1568,dur:.12,gain:.07,attack:.004,when:.13,pan:.15}))}fishCatch(t="Common"){if(!this.started||!this.enabled)return;this.splash(1.25);const e=t==="Rare"||t==="Legendary";(t==="Legendary"?[60,64,67,72,76,79,84]:e?[64,67,72,76,79]:[67,72,76]).forEach((s,o)=>{const r=xi(s),a=.12+o*.085;this.tone({type:"triangle",f0:r,dur:.55,gain:e?.095:.08,attack:.006,when:a,pan:o%2?.18:-.18}),this.tone({type:"sine",f0:r*2,dur:.36,gain:e?.035:.024,attack:.005,when:a,pan:o%2?.18:-.18})})}fishMiss(){!this.started||!this.enabled||(this.tone({type:"sine",f0:330,f1:196,dur:.22,gain:.065,attack:.01}),this.noise({dur:.2,gain:.04,attack:.02,type:"bandpass",freq:700,freqEnd:380,q:.8}))}door(){!this.started||!this.enabled||(this.noise({dur:.28,gain:.09,attack:.03,type:"bandpass",freq:340,freqEnd:210,q:2.2}),this.tone({type:"triangle",f0:150,f1:96,dur:.24,gain:.075,attack:.02}),this.tone({type:"sine",f0:640,f1:430,dur:.08,gain:.03,attack:.01,when:.24}))}radio(t=!0){!this.started||!this.enabled||(this.tone({type:"triangle",f0:520,f1:360,dur:.05,gain:.055,attack:.003}),t&&(this.noise({dur:.18,gain:.035,attack:.02,type:"bandpass",freq:2100,q:.9,when:.04}),[67,72,76,79].forEach((e,n)=>{this.tone({type:"sine",f0:xi(e),dur:.46,gain:.05,attack:.02,when:.12+n*.11,pan:-.15+n*.1})})))}hearth(){if(!(!this.started||!this.enabled)){for(let t=0;t<5;t++)this.noise({dur:Nt(.03,.07),gain:Nt(.035,.07),attack:.003,type:"bandpass",freq:Nt(900,2800),q:1.6,when:Nt(0,.35),pan:Nt(-.3,.3)});this.tone({type:"sine",f0:180,f1:110,dur:.34,gain:.04,attack:.08,when:.04})}}tea(){!this.started||!this.enabled||(this.noise({dur:.42,gain:.075,attack:.06,type:"bandpass",freq:620,freqEnd:980,q:1.4}),this.tone({type:"sine",f0:660,f1:560,dur:.32,gain:.045,attack:.03,when:.18}),this.tone({type:"sine",f0:990,dur:.36,gain:.03,attack:.02,when:.28}))}harvest(t="wheat"){if(!this.started||!this.enabled)return;this.noise({dur:.18,gain:.115,attack:.015,type:"bandpass",freq:1500,freqEnd:900,q:.7}),this.noise({dur:.11,gain:.05,attack:.01,type:"highpass",freq:3200,q:.5,when:.03}),(t==="pumpkin"?[67,71,74,79]:t==="carrot"?[72,76,79]:[69,72,76]).forEach((n,s)=>{const o=xi(n),r=.08+s*.075;this.tone({type:"sine",f0:o,dur:.42,gain:.11,attack:.006,when:r,pan:(s-1)*.22}),this.tone({type:"triangle",f0:o*2,dur:.22,gain:.035,attack:.004,when:r,pan:(s-1)*.22})})}coins(t=1){if(!this.started||!this.enabled)return;const e=Math.min(8,Math.max(1,t));for(let n=0;n<e;n++){const s=n*.055+Nt(0,.012),o=n%2===0?1318.5:1568;this.tone({type:"triangle",f0:o,f1:o*1.003,dur:.2,gain:.075,attack:.003,when:s,pan:Nt(-.35,.35)}),this.tone({type:"sine",f0:o*1.5,dur:.12,gain:.03,attack:.002,when:s,pan:Nt(-.3,.3)})}}purchase(){!this.started||!this.enabled||(this.noise({dur:.13,gain:.055,attack:.02,type:"bandpass",freq:1300,q:.8}),this.tone({type:"sine",f0:784,dur:.22,gain:.085,attack:.005,when:.02}),this.tone({type:"sine",f0:1046.5,dur:.3,gain:.075,attack:.005,when:.1}))}uiClick(){!this.started||!this.enabled||this.tone({type:"sine",f0:660,f1:780,dur:.055,gain:.055,attack:.003})}uiOpen(){!this.started||!this.enabled||(this.tone({type:"sine",f0:420,f1:640,dur:.14,gain:.055,attack:.01}),this.tone({type:"sine",f0:640,f1:840,dur:.16,gain:.04,attack:.01,when:.07}))}nope(){!this.started||!this.enabled||this.tone({type:"triangle",f0:220,f1:170,dur:.14,gain:.07,attack:.008})}step(){!this.started||!this.enabled||(this.noise({dur:.07,gain:.06,attack:.004,type:"bandpass",freq:500,freqEnd:340,q:.8}),this.tone({type:"sine",f0:120,f1:70,dur:.08,gain:.055,attack:.004}))}questDone(){!this.started||!this.enabled||[72,76,79].forEach((t,e)=>{this.tone({type:"sine",f0:xi(t),dur:.5,gain:.09,attack:.006,when:e*.1}),this.tone({type:"triangle",f0:xi(t+12),dur:.3,gain:.025,attack:.004,when:e*.1})})}levelUp(){!this.started||!this.enabled||[60,64,67,72,76].forEach((t,e)=>{const n=xi(t),s=e*.11;this.tone({type:"triangle",f0:n,dur:.7,gain:.1,attack:.008,when:s,pan:(e-2)*.16}),this.tone({type:"sine",f0:n*2,dur:.5,gain:.04,attack:.006,when:s,pan:(e-2)*.16})})}buildAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.brownBuffer,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.5,this.windGain=t.createGain(),this.windGain.gain.value=.11,e.connect(n),n.connect(this.windGain),this.windGain.connect(this.ambientBus);const s=t.createOscillator();s.frequency.value=.09;const o=t.createGain();o.gain.value=.045,s.connect(o),o.connect(this.windGain.gain),s.start(),e.start();const r=t.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1600,a.Q.value=.55;const c=t.createGain();c.gain.value=.014,r.connect(a),a.connect(c),c.connect(this.ambientBus);const l=t.createOscillator();l.frequency.value=.13;const u=t.createGain();u.gain.value=.009,l.connect(u),u.connect(c.gain),l.start(),r.start();const h=t.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=620,f.Q.value=.7,this.pondGain=t.createGain(),this.pondGain.gain.value=0,h.connect(f),f.connect(this.pondGain),this.pondGain.connect(this.ambientBus);const d=t.createOscillator();d.frequency.value=.24;const g=t.createGain();g.gain.value=.03,d.connect(g),g.connect(this.pondGain.gain),d.start(),h.start()}chirpBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.05,n=2+Math.floor(Math.random()*4),s=Nt(2100,3400),o=Nt(-.75,.75),r=this.panner(o);r.connect(this.ambientBus);for(let a=0;a<n;a++){const c=e+a*Nt(.085,.14),l=t.createOscillator();l.type="sine";const u=s*Nt(.9,1.25);l.frequency.setValueAtTime(u,c),l.frequency.exponentialRampToValueAtTime(u*Nt(1.18,1.55),c+.035),l.frequency.exponentialRampToValueAtTime(u*Nt(.9,1.05),c+.08);const h=t.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Nt(.016,.036),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+Nt(.07,.11)),l.connect(h),h.connect(r),l.start(c),l.stop(c+.14)}setTimeout(()=>{try{r.disconnect()}catch{}},1400)}cricketBurst(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=t.currentTime+.03,n=Nt(-.15,.15)+(Math.random()<.4?Nt(-.5,.5):0),s=this.panner(n);s.connect(this.ambientBus);const o=Nt(4050,4550),r=4+Math.floor(Math.random()*4);for(let a=0;a<r;a++){const c=e+a*.052,l=t.createOscillator();l.type="triangle",l.frequency.value=o;const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(.018,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+.036),l.connect(u),u.connect(s),l.start(c),l.stop(c+.06)}setTimeout(()=>{try{s.disconnect()}catch{}},900)}frogCall(){if(!this.ctx||!this.enabled)return;const t=this.ctx,e=Nt(.15,.65),n=this.panner(e);n.connect(this.ambientBus);const s=t.currentTime+.04;for(let o=0;o<2;o++){const r=t.createOscillator();r.type="sawtooth";const a=s+o*.24;r.frequency.setValueAtTime(Nt(105,130),a),r.frequency.linearRampToValueAtTime(Nt(150,178),a+.1);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=520,c.Q.value=3;const l=t.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.035,a+.03),l.gain.exponentialRampToValueAtTime(1e-4,a+.16),r.connect(c),c.connect(l),l.connect(n),r.start(a),r.stop(a+.2)}setTimeout(()=>{try{n.disconnect()}catch{}},1e3)}update(t,e={}){if(!this.started)return;e.hour!==void 0&&(this.ambientState.hour=e.hour),e.pondDist!==void 0&&(this.ambientState.pondDist=e.pondDist);const{hour:n,pondDist:s}=this.ambientState,o=n>=20.5||n<5.2,r=n>=18.5&&n<20.5;if(this.pondGain){const a=or(1-(s-5)/15,0,1);this.pondGain.gain.setTargetAtTime(a*.17,this.ctx.currentTime,.4)}this.windGain&&this.windGain.gain.setTargetAtTime(o?.075:.105,this.ctx.currentTime,.8),!o&&!r?(this.birdTimer-=t,this.birdTimer<=0&&(this.birdTimer=Nt(2.4,6.5),this.chirpBurst(),Math.random()<.28&&setTimeout(()=>this.chirpBurst(),Nt(350,800)))):this.birdTimer=Math.max(this.birdTimer,1.5),(o||r)&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=Nt(.55,1.5),this.cricketBurst(),Math.random()<.3&&setTimeout(()=>this.cricketBurst(),Nt(160,380))),this.frogTimer-=t,this.frogTimer<=0&&(this.frogTimer=Nt(4,10),s<19&&this.frogCall()))}makePluck(t){const e=t;if(this.pluckCache.has(e))return this.pluckCache.get(e);const n=this.ctx,s=n.sampleRate,o=xi(t),a=Math.floor(s*2.4),c=Math.max(2,Math.round(s/o)),l=n.createBuffer(1,a,s),u=l.getChannelData(0);let h=0;for(let x=0;x<c;x++){const m=Math.random()*2-1;h=h*.55+m*.45,u[x]=h*.9}const f=.9945-or((t-48)/48,0,1)*.003,d=Math.pow(f,1/c);for(let x=c+1;x<a;x++)u[x]=d*.5*(u[x-c]+u[x-c-1]);const g=Math.floor(s*.08);for(let x=0;x<g;x++)u[a-1-x]*=x/g;return this.pluckCache.set(e,l),l}playPluck(t,e,n=.2,s=0){const o=this.ctx,r=e,a=o.createBufferSource();a.buffer=this.makePluck(t);const c=o.createGain();c.gain.setValueAtTime(n,r);const l=this.panner(s);a.connect(c),c.connect(l),l.connect(this.musicBus),a.start(r),a.stop(r+2.45),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect()}catch{}}}playPad(t,e){const n=this.ctx,s=n.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.055,e+1.3),s.gain.linearRampToValueAtTime(.04,e+2.6),s.gain.linearRampToValueAtTime(1e-4,e+4.4);const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=780,o.Q.value=.4,s.connect(o),o.connect(this.musicBus),[t[1],t[2],t[3]].forEach((a,c)=>{for(const l of[-5,6]){const u=n.createOscillator();u.type="triangle",u.frequency.value=xi(a),u.detune.value=l+c*1.5;const h=n.createGain();h.gain.value=.28,u.connect(h),h.connect(s),u.start(e),u.stop(e+4.6)}});const r=setTimeout(()=>{try{s.disconnect(),o.disconnect()}catch{}},(e-n.currentTime+5)*1e3);r.unref&&r.unref()}goodie(t="egg"){if(!this.started||!this.enabled)return;const e=t==="wool"?60:t==="feather"?76:72;this.noise({dur:.13,gain:.06,attack:.01,type:"bandpass",freq:1250,freqEnd:760,q:.9}),[e,e+4,e+7].forEach((n,s)=>{const o=xi(n);this.tone({type:"sine",f0:o,dur:.36,gain:.085,attack:.006,when:.03+s*.075,pan:(s-1)*.2}),this.tone({type:"triangle",f0:o*2,dur:.16,gain:.024,attack:.006,when:.04+s*.075,pan:(s-1)*.2})})}pet(t="chicken"){!this.started||!this.enabled||(t==="duck"?(this.tone({type:"triangle",f0:520,f1:370,dur:.11,gain:.075,attack:.012}),this.tone({type:"triangle",f0:480,f1:335,dur:.1,gain:.058,attack:.012,when:.13}),this.tone({type:"sine",f0:760,f1:880,dur:.16,gain:.022,attack:.02,when:.27})):t==="sheep"?(this.noise({dur:.3,gain:.045,attack:.04,type:"bandpass",freq:760,freqEnd:520,q:2.2}),this.tone({type:"triangle",f0:270,f1:235,dur:.36,gain:.068,attack:.05,pan:0}),this.tone({type:"sine",f0:540,f1:470,dur:.32,gain:.038,attack:.05,when:.01}),this.tone({type:"sine",f0:790,f1:880,dur:.18,gain:.024,attack:.02,when:.3})):(this.tone({type:"triangle",f0:690,f1:520,dur:.07,gain:.07,attack:.004}),this.tone({type:"triangle",f0:630,f1:500,dur:.08,gain:.056,attack:.004,when:.12}),this.tone({type:"sine",f0:880,f1:1040,dur:.18,gain:.024,attack:.02,when:.24})))}playBass(t,e){const n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.value=xi(t);const o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.17,e+.04),o.gain.exponentialRampToValueAtTime(1e-4,e+1.5),s.connect(o),o.connect(this.musicBus),s.start(e),s.stop(e+1.6),s.onended=()=>{try{s.disconnect(),o.disconnect()}catch{}}}scheduleMusic(){if(!this.ctx||!this.musicEnabled||!this.enabled)return;const t=this.ctx;if(t.state!=="running")return;const e=60/70/2,n=t.currentTime+.3;this.nextNoteTime<t.currentTime-.2&&(this.nextNoteTime=t.currentTime+.08);let s=0;for(;this.nextNoteTime<n&&s++<8;){const o=this.beat,r=Math.floor(o/8)%l0.length,a=o%8,c=l0[r],l=this.nextNoteTime;if(a===0&&(this.playPad(c,l),this.playBass(c[0]-12,l),r%2===0&&Math.random()<.85&&(r===0?[76,79,76,72]:r===2?[76,74,72,69]:[72,76,79,81]).forEach((h,f)=>this.playPluck(h,l+(f+1.5)*e,.075,.18+f*.04))),a===4&&this.playBass(c[0],l+.012),a!==7){const u=c[O2[a]%c.length]+12,h=(Math.random()-.5)*.014;if(this.playPluck(u,l+h,a===0||a===4?.16:.12,-.28+a%2*.56),(a===3||a===6)&&Math.random()<.35){const f=u0[Math.floor(Math.random()*u0.length)];this.playPluck(f,l+e*.5,.06,Nt(-.4,.4))}}this.nextNoteTime+=e,this.beat++}}}const wf=new F(0,1,0),Ke=(i,t={})=>new vn({color:i,roughness:.58,metalness:.04,flatShading:!0,...t});function Cs(i,t,e,n,s,o=7){const r=new F(...i),a=new F(...t),c=r.distanceTo(a),l=new ht(new pe(n,e,c,o,1),s);return l.position.copy(r).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(wf,a.clone().sub(r).normalize()),l}function h0(i){const t=new de,e=Ke(11960396,{roughness:.55}),n=Ke(8279603,{roughness:.7}),s=Ke(14266492,{roughness:.92}),o=Ke(12107965,{metalness:.55,roughness:.4}),r=Ke(12144444,{roughness:.5}),a=Cs([0,0,.26],[0,0,.04],.035,.033,s,9);t.add(a),t.add(Cs([0,0,.28],[0,0,.24],.04,.04,n,9));const c=new ht(new Jt(.036,8,6),n);c.position.set(0,0,.285),t.add(c),t.add(Cs([0,0,.05],[0,.014,-.56],.026,.017,e,8)),t.add(Cs([0,.014,-.56],[0,.06,-1.08],.017,.011,e,7)),t.add(Cs([0,.06,-1.08],[0,.15,-1.5],.011,.0055,n,6)),t.add(Cs([0,.14,-1.455],[0,.15,-1.5],.008,.006,r,6));const l=new ht(new pe(.062,.062,.036,12),o);l.rotation.x=Math.PI/2,l.position.set(0,-.075,-.06),t.add(l);const u=new ht(new pe(.045,.045,.042,12),n);u.rotation.x=Math.PI/2,u.position.copy(l.position),t.add(u);const h=Cs([.04,-.075,-.06],[.11,-.12,.02],.012,.012,o,6);t.add(h);const f=new ht(new Jt(.026,7,5),s);f.position.set(.115,-.125,.03),t.add(f);for(const[v,A,P,L]of[[0,.015,-.56,.035],[0,.06,-1.08,.026],[0,.148,-1.47,.018]]){const N=new ht(new on(L,.007,5,10),o);N.position.set(v,A,P),N.rotation.y=Math.PI/2,t.add(N)}const d=Ke(15777170,{roughness:.85}),g=Ke(15984332,{roughness:.9}),x=Ke(4419710,{roughness:.9}),m=new ht(new Jt(.078,9,7),d);m.scale.set(.92,.88,1.18),m.position.set(.005,-.025,.12),t.add(m);const p=new ht(new Jt(.036,7,5),d);p.scale.set(.9,.8,1.5),p.position.set(-.055,.022,.08),t.add(p);const y=new ht(new pe(.082,.096,.36,9),g);y.rotation.x=Math.PI/2-.08,y.position.set(.02,-.07,.38),t.add(y);const M=new ht(new pe(.088,.09,.07,9),x);if(M.rotation.x=Math.PI/2-.08,M.position.set(.014,-.045,.235),t.add(M),i){const v=new $e;v.position.set(0,.155,-1.51),t.add(v),i.ref=v}return t.traverse(v=>{v.isMesh&&(v.castShadow=!1,v.receiveShadow=!1)}),t}function un(i,t,e,n,s,o,r=1,a=1,c=1,l=12,u=9){const h=new ht(new Jt(e,l,u),t);return h.position.set(n,s,o),h.scale.set(r,a,c),i.add(h),h}function G2(i){const t=new de,e=Ke(i.color,{roughness:.42,flatShading:!1}),n=Ke(new zt(i.color).lerp(new zt("#fff5dc"),.52),{roughness:.5,flatShading:!1}),s=Ke(new zt(i.color).multiplyScalar(.58),{roughness:.6,flatShading:!1}),o=Ke(new zt(i.color).lerp(new zt("#fff0cf"),.3),{roughness:.55,side:ke,flatShading:!1}),r=Ke(16513004,{roughness:.3}),a=Ke(2039066,{roughness:.3}),c=Ke(15906468,{roughness:.6,flatShading:!1});Ke(16511455,{roughness:.5,flatShading:!1});const l=Ke(14181951,{roughness:.5,flatShading:!1});let u=.86,h=.34,f=.16;i.id==="bluegill"?(u=.62,h=.4,f=.12):i.id==="carp"?(u=1,h=.34,f=.18):i.id==="perch"?(u=.78,h=.3,f=.14):i.id==="koi"?(u=.98,h=.3,f=.16):i.id==="whiskers"&&(u=1.28,h=.36,f=.24),un(t,e,.5,0,0,0,u,h,f,16,12).geometry.scale(1,1,1),un(t,n,.5,-.02,-h*.16,.015,u*.88,h*.6,f*.88,14,9),un(t,e,.5,u*.25,.02,0,u*.38,h*.86,f*.86,12,8);const g=new ht(new dn(h*.62,u*.42,4,1,!0),o);g.rotation.z=Math.PI/2,g.rotation.x=Math.PI/4,g.scale.set(.42,1,1),g.position.set(-u*.62,0,0),t.add(g);const x=g.clone();x.rotation.x=-Math.PI/4,x.position.y=.015,t.add(x);const m=new ht(new dn(h*.42,h*.8,3),o);if(m.rotation.z=.2,m.scale.set(1.3,1,.14),m.position.set(i.id==="whiskers"?u*.08:-u*.04,h*.68,0),t.add(m),i.id==="whiskers"){const p=m.clone();p.scale.set(.8,.72,.13),p.position.set(-u*.26,h*.58,0),t.add(p)}for(const p of[-1,1]){const y=new ht(new dn(h*.26,h*.62,3),o);y.scale.set(.38,1,1),y.position.set(u*.13,-h*.18,p*f*.42),y.rotation.set(p*.65,0,p*.35),t.add(y)}for(const p of[-1,1])un(t,r,1,u*.22,h*.13,p*f*.41,.055,.06,.035,8,6),un(t,a,1,u*.225,h*.13,p*f*.445,.032,.036,.025,8,6);if(i.id==="bluegill"){un(t,s,1,u*.15,.07,f*.36,.09,.1,.03,8,6);for(let p=0;p<3;p++){const y=un(t,s,1,u*(.17-p*.08),-.03,f*.42,.022,.22,.02,8,6);y.rotation.z=-.25}}else if(i.id==="perch"){for(let p=0;p<5;p++){const y=u*(.24-p*.13),M=un(t,s,1,y,.02,0,.035,h*.92,f*.94,9,7);M.rotation.z=-.32}un(t,l,1,u*.14,-h*.12,f*.34,.13,.12,.03,8,6)}else if(i.id==="carp"){for(let p=0;p<6;p++){const y=u*(.1-p*.11);for(let M=-1;M<=1;M++)un(t,n,1,y,M*h*.15,M===0?f*.46:f*.3,.08,.08,.02,7,5)}for(const p of[-1,1]){const y=new ht(new pe(.008,.014,.17,5),s);y.position.set(u*.44,-h*.18,p*.06),y.rotation.z=-.85,y.rotation.x=p*.35,t.add(y)}}else if(i.id==="koi")un(t,l,1,u*.12,h*.16,f*.18,.26,.2,.2,9,7),un(t,l,1,-u*.16,.02,f*.3,.2,.18,.16,9,7),un(t,c,1,-u*.34,h*.1,-f*.22,.14,.15,.14,8,6),un(t,l,1,u*.24,-.03,-f*.22,.11,.12,.1,8,6),g.scale.x=.58,g.position.x=-u*.68,x.scale.x=.58,x.position.x=-u*.68;else if(i.id==="whiskers"){un(t,e,.5,u*.28,-.01,0,u*.4,h*.9,f*1.18,12,9);const p=un(t,s,1,u*.47,-h*.2,0,.055,.028,.12,8,5);p.rotation.z=.1;for(const y of[-1,1])for(let M=0;M<2;M++){const v=new ht(new pe(.006,.014,.42-M*.1,5),s);v.position.set(u*.48,-h*.2-M*.04,y*.12),v.rotation.z=-1.15+M*.15,v.rotation.x=y*(.5+M*.25),t.add(v)}for(let y=0;y<7;y++)un(t,n,1,u*(.16-y*.13),h*(y%2?.14:-.12),f*(y%2?.4:-.4),.06,.05,.025,6,5);un(t,s,1,-u*.2,.08,f*.36,.2,.15,.02,7,5)}return t.traverse(p=>{p.isMesh&&(p.castShadow=!1,p.receiveShadow=!1)}),t.userData.baseScale=i.id==="whiskers"?1.12:i.id==="bluegill"?.9:1,t}function H2(i,t,e){i.add(t);const n={},s=h0(n);s.position.set(.36,-.36,-.36),s.rotation.set(.26,-.16,.08),s.visible=!1,t.add(s);const o={},r=h0(o);r.scale.setScalar(.72),r.position.set(-.02,-.34,.24),r.rotation.set(-1,.18,-.16),r.visible=!1,e.add(r);const a=new de,c=new ht(new Jt(.05,10,7),Ke(14046015,{roughness:.45}));c.scale.set(1,.75,1);const l=new ht(new pe(.046,.032,.055,10),Ke(16314847,{roughness:.5}));l.position.y=-.038;const u=new ht(new pe(.008,.011,.12,6),Ke(3485739,{roughness:.6}));u.position.y=.085;const h=new ht(new Jt(.016,6,5),Ke(15978342,{roughness:.4}));h.position.y=.15,a.add(c,l,u,h),a.visible=!1,a.traverse(ct=>{ct.isMesh&&(ct.castShadow=!1)}),i.add(a);const f=18,d=new He;d.setAttribute("position",new We(new Float32Array(f*3),3));const g=new tf({color:16511965,transparent:!0,opacity:.82,depthWrite:!1}),x=new bp(d,g);x.frustumCulled=!1,x.visible=!1,x.renderOrder=5,i.add(x);const m=[],p=new de;i.add(p);for(let ct=0;ct<8;ct++){const Mt=new ht(new $a(.78,1,26),new fn({color:15989759,transparent:!0,opacity:0,depthWrite:!1,side:ke}));Mt.rotation.x=-Math.PI/2,Mt.visible=!1,Mt.renderOrder=3,p.add(Mt),m.push({mesh:Mt,age:0,life:1,radius:1,active:!1})}function y(ct,Mt,Xt=.8,Bt=1.25,Ot=15989759){let j=m.find(ut=>!ut.active);j||(j=m.reduce((ut,yt)=>ut.age/ut.life>yt.age/yt.life?ut:yt)),j.active=!0,j.age=0,j.life=Bt,j.radius=Xt,j.mesh.position.set(ct,.105,Mt),j.mesh.material.color.set(Ot),j.mesh.scale.setScalar(.15),j.mesh.visible=!0}const M=new de;i.add(M);const v=new Map,A={active:!1,mesh:null,t:0,from:new F,baseScale:1,hold:new F},P=new F,L=new F,N=new F,E=new Kn,S=new Kn,O=new Dn;function Z(ct,Mt){s.visible=!!(ct&&Mt),r.visible=!!(ct&&!Mt)}function et(ct,Mt){const Xt=ct?n.ref:o.ref;return Xt?Xt.getWorldPosition(Mt):Mt.set(0,0,0)}function rt(ct,Mt,Xt,Bt){a.visible=!!Bt,Bt&&a.position.set(ct,Mt,Xt)}function ot(ct,Mt,Xt,Bt){const Ot=d.attributes.position;for(let j=0;j<f;j++){const ut=j/(f-1);P.lerpVectors(ct,Mt,ut),P.y-=Math.sin(Math.PI*ut)*Xt,P.z+=Math.sin(Bt*1.7+ut*5)*.008*Math.sin(Math.PI*ut),Ot.setXYZ(j,P.x,P.y,P.z)}Ot.needsUpdate=!0,x.visible=!0}function Q(){x.visible=!1}function at(ct,Mt){const Xt=ct.id;let Bt=v.get(Xt);Bt||(Bt=G2(ct),Bt.visible=!1,M.add(Bt),v.set(Xt,Bt)),v.forEach(Ot=>{Ot!==Bt&&(Ot.visible=!1)}),Bt.visible=!0,Bt.scale.setScalar(.001),Bt.quaternion.identity(),A.active=!0,A.mesh=Bt,A.t=0,A.from.copy(Mt),A.baseScale=Bt.userData.baseScale||1,Bt.position.copy(Mt)}function st(){A.active=!1,A.mesh&&(A.mesh.visible=!1)}function Dt(ct,Mt,Xt,Bt=0){s.position.y=-.36+Math.sin(Mt*1.4)*.006,s.position.x=.36+Math.cos(Mt*1.1)*.005,s.rotation.x=.26+Math.sin(Mt*1.2)*.012-Bt*.55,r.visible&&(r.rotation.x=-1-Bt*.35),a.visible&&(a.rotation.z=Math.sin(Mt*2.2)*.06);for(const Ot of m){if(!Ot.active)continue;Ot.age+=ct;const j=Ot.age/Ot.life;if(j>=1){Ot.active=!1,Ot.mesh.visible=!1;continue}const ut=.12+j*Ot.radius;Ot.mesh.scale.set(ut,ut,ut),Ot.mesh.material.opacity=(1-j)*.55}if(A.active&&A.mesh){A.t+=ct;const Ot=A.t,j=A.mesh;Xt.getWorldDirection(P),L.crossVectors(P,wf).normalize(),N.copy(Xt.position).addScaledVector(P,1.35).addScaledVector(L,.26),N.y-=.24,A.hold.copy(N);const ut=E.copy(Xt.quaternion);if(Ot<.55){const yt=Math.min(1,Ot/.55),Lt=1-Math.pow(1-yt,3),Ht=(A.from.x+A.hold.x)*.5,ne=(A.from.z+A.hold.z)*.5,me=Math.max(A.from.y,A.hold.y)+1.15,B=(1-Lt)*(1-Lt),wt=2*(1-Lt)*Lt,_t=Lt*Lt;j.position.set(B*A.from.x+wt*Ht+_t*A.hold.x,B*A.from.y+wt*me+_t*A.hold.y,B*A.from.z+wt*ne+_t*A.hold.z),O.set(Math.sin(Ot*9)*.5,Ot*5.5,Math.sin(Ot*11)*.7),S.setFromEuler(O),j.quaternion.slerpQuaternions(S,ut,Lt*Lt);const xt=A.baseScale*(.35+.65*Lt);j.scale.setScalar(xt)}else if(Ot<1.45){const yt=(Ot-.55)/.9;j.position.copy(A.hold),j.position.y+=Math.sin(yt*Math.PI*2)*.045+Math.sin(Mt*2.3)*.012,j.position.x+=Math.sin(Mt*2.1)*.008,O.set(.08+Math.sin(Mt*5.2)*.07,Math.sin(Mt*3.4)*.16,Math.sin(Mt*7.5)*.16),S.setFromEuler(O),j.quaternion.copy(ut).multiply(S);const Lt=1+.14*Math.sin(Math.min(1,yt*2.2)*Math.PI*.5);j.scale.setScalar(A.baseScale*Lt)}else{const yt=Math.min(1,(Ot-1.45)/.55);j.position.copy(A.hold),j.position.y-=yt*.55,j.quaternion.copy(ut),j.scale.setScalar(A.baseScale*Math.max(.001,1-yt*yt)),yt>=1&&(j.visible=!1,A.active=!1)}Bt>0&&A.mesh&&a.visible&&(a.position.x+=Math.sin(Mt*16)*.004)}}function z(){Z(!1,!0),a.visible=!1,x.visible=!1,st();for(const ct of m)ct.active=!1,ct.mesh.visible=!1}return{fpRod:s,tpRod:r,bobber:a,line:x,ripples:m,setRodVisible:Z,getRodTip:et,setBobber:rt,updateLine:ot,hideLine:Q,spawnRipple:y,playCatch:at,hideCatch:st,update:Dt,reset:z,get catching(){return A.active}}}const Wt=(i,t=document)=>t.querySelector(i),Li=(i,t=document)=>Array.from(t.querySelectorAll(i)),Te=(i,t,e)=>Math.max(t,Math.min(e,i)),V2=(i,t,e)=>i+(t-i)*e,ks=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),f0=i=>String(i).padStart(2,"0"),$n=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ae=(i,t="")=>`<svg${t?` class="${t}"`:""}><use href="#i-${i}"/></svg>`,Be=(i,t)=>{i&&i.textContent!==String(t)&&(i.textContent=String(t))},d0=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),Tn=(i,t,e=-1/0,n=1/0)=>{const s=typeof i=="number"&&Number.isFinite(i)?i:t;return Te(s,e,n)},wu="refarm.save.v1",W2=1/20,bf=.46,p0=["Spring","Late Spring","Early Summer","High Summer","Late Summer","Harvest Time"],m0={hoe:"hoe",water:"water",wheat:"wheat",carrot:"carrot",pumpkin:"pumpkin",fishing:"rod",lantern:"lantern",hand:"hand"};Object.fromEntries(Pi.map(i=>[i.id,i]));const X2={hoe:"Hoe in hand — till wild soil into soft beds",water:"Watering can — keep thirsty sprouts happy",wheat:"Wheat seeds — golden stalks in no time",carrot:"Carrot seeds — sweet, crunchy and quick to sell",pumpkin:"Pumpkin seeds — slow growers, big rewards",fishing:"Bamboo rod — cast at Willow Pond and watch the bobber",lantern:"Warm lantern — a golden glow for evening strolls",hand:"Empty hands — harvest, pet friends and pick things up"},Sf=[{key:"seed-wheat",kind:"seed",tool:"wheat",name:"Wheat Seeds",short:"Wheat Seed",icon:"wheat",get:()=>D.seeds.wheat||0,tip:()=>`Wheat seeds · ${Le.wheat.seedPack} per pack · grows in ${Le.wheat.growTime}s`},{key:"seed-carrot",kind:"seed",tool:"carrot",name:"Carrot Seeds",short:"Carrot Seed",icon:"carrot",get:()=>D.seeds.carrot||0,tip:()=>`Carrot seeds · ${Le.carrot.seedPack} per pack · grows in ${Le.carrot.growTime}s`},{key:"seed-pumpkin",kind:"seed",tool:"pumpkin",name:"Pumpkin Seeds",short:"Pumpkin Seed",icon:"pumpkin",get:()=>D.seeds.pumpkin||0,tip:()=>`Pumpkin seeds · ${Le.pumpkin.seedPack} per pack · grows in ${Le.pumpkin.growTime}s`},{key:"crop-wheat",kind:"crop",id:"wheat",name:"Wheat",short:"Wheat",icon:"wheat",tone:"gold",get:()=>D.inventory.wheat||0,tip:()=>`${Le.wheat.name} · sells for ${Le.wheat.sell} coins`},{key:"crop-carrot",kind:"crop",id:"carrot",name:"Carrot",short:"Carrot",icon:"carrot",tone:"gold",get:()=>D.inventory.carrot||0,tip:()=>`${Le.carrot.name} · sells for ${Le.carrot.sell} coins`},{key:"crop-pumpkin",kind:"crop",id:"pumpkin",name:"Pumpkin",short:"Pumpkin",icon:"pumpkin",tone:"gold",get:()=>D.inventory.pumpkin||0,tip:()=>`${Le.pumpkin.name} · sells for ${Le.pumpkin.sell} coins`},{key:"good-egg",kind:"good",id:"egg",name:"Fresh Egg",short:"Egg",icon:"egg",tone:"egg",get:()=>D.inventory.egg||0,tip:()=>`${oi.egg.name} · sells for ${Co("egg")} coins`},{key:"good-wool",kind:"good",id:"wool",name:"Fluffy Wool",short:"Wool",icon:"wool",tone:"wool",get:()=>D.inventory.wool||0,tip:()=>`${oi.wool.name} · sells for ${Co("wool")} coins`},{key:"good-feather",kind:"good",id:"feather",name:"Soft Feather",short:"Feather",icon:"feather",tone:"feather",get:()=>D.inventory.feather||0,tip:()=>`${oi.feather.name} · sells for ${Co("feather")} coins`},...Pi.map(i=>({key:"fish-"+i.id,kind:"fish",id:i.id,name:i.name,short:i.name.split(" ").pop(),icon:"fish",rarity:i.rarity.toLowerCase(),get:()=>D.fish&&D.fish[i.id]||0,tip:()=>`${i.name} · ${i.rarity} · sells for ${i.sell} coins — ${i.desc}`})),{key:"tool-water",kind:"tool",tool:"water",name:"Watering Can",short:"Water",icon:"water",tone:"water",get:()=>D.water||0,display:()=>`${D.water}/${ri()}`,tip:()=>`Copper Watering Can · ${D.water}/${ri()} splashes ready`},{key:"charm-lure",kind:"charm",name:"Lucky Lure",short:"Lure",icon:"fish",tone:"lure",get:()=>D.upgrades.lure?1:0,tip:()=>"Carved Lucky Lure · rare & legendary fish are twice as likely to bite"}],Ef=[{id:"can",name:"Copper Watering Can",desc:"Holds 4 more splashes of water.",icon:"water",maxLevel:2,cost:i=>70+i*50},{id:"boots",name:"Springy Garden Boots",desc:"Walk 15% faster around the farm.",icon:"sparkle",maxLevel:1,cost:()=>55},{id:"basket",name:"Woven Harvest Basket",desc:"Every harvest gives +1 extra crop.",icon:"bag",maxLevel:1,cost:()=>95},{id:"satchel",name:"Forager Satchel",desc:"Animal goodies sell for 30% more coins.",icon:"egg",maxLevel:1,cost:()=>115},{id:"lure",name:"Carved Lucky Lure",desc:"Rare and legendary pond fish are twice as likely to bite.",icon:"fish",maxLevel:1,cost:()=>120}],Tf=[{id:"treats",name:"Bag of Farm Treats",icon:"treat",tone:"treat",cost:16,desc:"A crunchy snack that makes every resting friend ready to share right now."},{id:"cozy",name:"Deep Straw Nest",icon:"home",tone:"compost",cost:70,maxLevel:1,upgrade:!0,desc:"Cozy naps help friends share eggs, wool & feathers 30% sooner."}],bu={egg:24,wool:52,feather:32},q2={egg:3,wool:7,feather:2},Er=["wheat","carrot","pumpkin"],Ka=Object.keys(oi),g0=["Sprouting Farmer","Seed Keeper","Field Tender","Harvest Hand","Meadow Steward","Homestead Heart","Golden Harvester"];function $2(i){return i<=g0.length?g0[Math.max(0,i-1)]:"Country Legend"}function Su(){const i={};return Fn.forEach((t,e)=>{i[t.id]=e<3?{ready:!0,t:0}:{ready:!1,t:10+e*4}}),i}function gs(i){return D.animals||(D.animals=Su()),D.animals[i]||(D.animals[i]={ready:!1,t:bu[(Fn.find(t=>t.id===i)||{}).product]||24}),D.animals[i]}function Y2(i){return(bu[i]||24)*(D.upgrades.cozy?.7:1)}function Co(i){const t=oi[i]?oi[i].sell:0;return Math.round(t*(D.upgrades.satchel?1.3:1))}function Af(){for(const i of Pt.animals){const t=gs(i.def.id);Pt.setAnimalReady(i.def.id,!!t.ready)}}const x0=[{type:"till",targets:[2,3],rewards:[12,16],text:i=>`Till ${i} wild beds`},{type:"sow",targets:[3,4],rewards:[16,20],text:i=>`Sow ${i} seeds`},{type:"water",targets:[2,3],rewards:[10,14],text:i=>`Water ${i} beds`},{type:"harvest",targets:[2,3],rewards:[20,26],text:i=>`Harvest ${i} crops`}];function Eu(i=D.day){return p0[Math.floor((i-1)/4)%p0.length]}function Z2(i){return i<5?"Night":i<8?"Morning":i<12?"Late morning":i<15?"Afternoon":i<18?"Golden afternoon":i<20?"Dusk":"Night"}function Na(i){if(i<=1)return[{id:"d1-till",type:"till",target:2,reward:12,label:"Till 2 wild beds",claimed:!1},{id:"d1-sow",type:"sow",target:3,reward:16,label:"Sow 3 seeds",claimed:!1},{id:"d1-harvest",type:"harvest",target:1,reward:20,label:"Harvest your first crop",claimed:!1}];let t=i*2654435761>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=x0.slice(),s=[];for(;s.length<3&&n.length;)s.push(n.splice(Math.floor(e()*n.length),1)[0]);s.some(r=>r.type==="harvest")||(s[2]=x0.find(r=>r.type==="harvest"));const o=i>3?Math.min(8,Math.floor(i/2)):0;return s.map((r,a)=>{const c=Math.floor(e()*r.targets.length),l=r.targets[c];return{id:`d${i}-${r.type}-${a}`,type:r.type,target:l,reward:r.rewards[c]+o,label:r.text(l),claimed:!1}})}function ka(i){return 36+(i-1)*28}function ri(){return 8+4*(D.upgrades.can||0)}function K2(){return 1+(D.upgrades.boots?.15:0)}function Ja(){let i=Er.reduce((t,e)=>t+(D.inventory[e]||0)*Le[e].sell,0);for(const t of Ka)i+=(D.inventory[t]||0)*Co(t);if(D.fish)for(const t of Pi)i+=(D.fish[t.id]||0)*t.sell;return i}function Tu(){let i=0;if(D.fish)for(const t of Pi)i+=D.fish[t.id]||0;return i}function Au(){const i={day:1,time:8.25,coins:60,xp:0,level:1,seeds:{wheat:6,carrot:4,pumpkin:2},inventory:{wheat:0,carrot:0,pumpkin:0,egg:0,wool:0,feather:0},fish:Object.fromEntries(Pi.map(t=>[t.id,0])),water:8,upgrades:{can:0,boots:0,basket:0,satchel:0,cozy:0,lure:0},tool:"hoe",animals:Su(),daily:{till:0,sow:0,water:0,harvest:0},quests:Na(1),stats:{harvested:0,sold:0,earned:0,tilled:0,planted:0,watered:0,goodies:0,fishCaught:0},settings:{sound:!0,music:!0,quality:"auto",view:"body"},player:{x:oe.START.x,z:oe.START.z},inside:!1,radio:!0,enteredCottage:!1};return i.water=Yl(i),i}function Yl(i){return 8+4*(i.upgrades&&i.upgrades.can||0)}function J2(){try{const i=localStorage.getItem(wu);if(!i)return null;const t=JSON.parse(i);return!t||typeof t!="object"||!t.state?null:t}catch{return null}}function j2(){try{const i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"",s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}const v0=j2();function Cf(i){const t=window.devicePixelRatio||1,e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),n=navigator.hardwareConcurrency||4,s=navigator.deviceMemory||4,o=e||n<=4||s<=4||v0;return i==="high"?{shadows:!0,shadowSize:2048,tufts:960,flowers:76,pixelRatio:Math.min(t,2),antialias:!0,label:"High"}:i==="low"||v0&&i!=="high"?{shadows:!1,shadowSize:512,tufts:330,flowers:28,pixelRatio:Math.min(t,1),antialias:!1,label:"Lite"}:o?{shadows:!1,shadowSize:1024,tufts:460,flowers:38,pixelRatio:Math.min(t,1.45),antialias:!0,label:"Auto · Lite"}:{shadows:!0,shadowSize:2048,tufts:820,flowers:64,pixelRatio:Math.min(t,1.75),antialias:!0,label:"Auto · Balanced"}}const wo=Wt("#loader"),Cu=Wt("#title-screen"),Rf=Wt("#hud"),Zn=Wt("#game-canvas"),Q2=Wt("#start-sub"),t_=Wt("#day-label"),e_=Wt("#time-label"),n_=Wt("#day-progress-fill"),Kc=Wt("#day-chip"),_0=Wt("#weather-icon"),y0=Wt("#coins-label"),Pf=Wt("#shop-coins"),i_=Wt("#level-badge"),M0=Wt("#xp-fill"),Zl=Wt("#btn-sound"),s_=Wt("#sound-icon"),o_=Wt("#btn-menu"),Ns=Wt("#btn-view");Wt("#view-icon");const us=Wt("#scene-fade"),Lf=Wt("#quest-card"),Df=Wt("#quest-toggle"),r_=Wt("#quest-list"),a_=Wt("#hint-text"),ma=Wt("#toast-stack"),Fs=Wt("#world-label"),c_=Wt("#wl-name"),l_=Wt("#wl-status"),u_=Wt("#wl-action");Wt("#hotbar");const h_=Wt("#hotbar-caption"),f_=Wt("#water-count"),w0=Wt("#water-fill"),Fa=Wt("#joystick"),Bs=Wt(".joystick-ring",Fa),Kl=Wt("#joystick-knob"),ba=Wt("#action-btn"),d_=Wt("#action-icon"),p_=Wt("#action-name"),cn=Wt("#modal-shop"),Mn=Wt("#modal-menu"),m_=Wt("#crate-list"),g_=Wt("#crate-total"),If=Wt("#btn-sell"),x_=Wt("#seed-list"),v_=Wt("#upgrade-list"),Uf=Wt("#toggle-sound"),zf=Wt("#toggle-music"),Nf=Wt("#quality-seg"),__=Wt("#menu-stats"),b0=Wt("#menu-chips"),y_=Wt("#menu-level-badge"),M_=Wt("#menu-level-title"),w_=Wt("#menu-level-sub"),S0=Wt("#menu-xp-fill"),E0=Wt("#menu-friends"),b_=Wt("#menu-friends-note"),T0=Wt("#care-list"),S_=Wt("#btn-to-title"),wi=Wt("#btn-reset"),E_=Wt("#btn-resume"),_i=Wt("#sleep-overlay"),T_=Wt("#sleep-text"),dr=Wt("#inventory-panel"),Jl=Wt("#inv-toggle");Wt("#inv-body");const Oa=Wt("#inv-grid"),A_=Wt("#inv-sub"),C_=Wt("#inv-total"),R_=Wt("#inv-seed-note");let A0="",Os=!1;const pr=J2(),Ba=pr&&pr.state&&pr.state.settings||{};let D=Au();Ba.sound===!1&&(D.settings.sound=!1);Ba.music===!1&&(D.settings.music=!1);["auto","high","low"].includes(Ba.quality)&&(D.settings.quality=Ba.quality);let si=Cf(D.settings.quality),yn;try{yn=new qv({canvas:Zn,antialias:si.antialias,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(i){const t=Wt("#loader p");throw t&&(t.textContent="ReFarm needs WebGL to run — please enable hardware acceleration or try another browser."),i}yn.setPixelRatio(Math.min(window.devicePixelRatio||1,si.pixelRatio));yn.setSize(window.innerWidth,window.innerHeight,!1);yn.outputColorSpace=Cn;yn.toneMapping=I0;yn.toneMappingExposure=1;yn.shadowMap.enabled=!0;yn.shadowMap.type=D0;const qs=new mp,sn=new qn(50,window.innerWidth/window.innerHeight,.12,260);sn.position.set(14.5,7.2,13.5);sn.lookAt(-1.8,1.6,-2.6);const Pt=F2(qs,yn,si),ee=new B2;function P_(){const i=new de,t=new de;i.add(t);const e=(q,tt={})=>new vn({color:q,roughness:.88,metalness:0,flatShading:!0,...tt}),n=e(15777170),s=e(16181970),o=e(4419710),r=e(3364448),a=e(7030320),c=e(15254396),l=e(12950098),u=e(11095859),h=e(5913126),f=e(2892059),d=e(15246732),g=e(11451329,{metalness:.35,roughness:.55}),x=e(11566925),m=e(7316389,{metalness:.25,roughness:.5}),p=e(5078915,{metalness:.25,roughness:.55}),y=e(14203012),M=e(15316308),v=e(7181906),A=q=>(q.traverse(tt=>{tt.isMesh&&(tt.castShadow=!0,tt.receiveShadow=!1)}),q),P=[];for(const q of[-1,1]){const tt=new de;tt.position.set(q*.15,.72,0);const Y=new ht(new lr(.105,.32,3,8),o);Y.position.y=-.3;const X=new ht(new pe(.115,.112,.08,8),r);X.position.y=-.55;const K=new ht(new nn(.2,.19,.31),a);K.position.set(0,-.625,.045);const dt=new ht(new Jt(.1,8,6),a);dt.scale.set(1,.72,1.15),dt.position.set(0,-.67,.2),tt.add(Y,X,K,dt),A(tt),t.add(tt),P.push(tt)}const L=new de;L.position.y=1.02,t.add(L);const N=new ht(new lr(.26,.24,4,10),o);N.position.y=.05;const E=new ht(new Jt(.25,10,8),s);E.scale.set(1.06,.82,.86),E.position.y=.32;const S=new ht(new nn(.3,.3,.08),o);S.position.set(0,.2,.225);const O=new ht(new nn(.16,.1,.03),r);O.position.set(0,.1,.27),L.add(N,E,S,O);for(const q of[-1,1]){const tt=new ht(new nn(.065,.3,.05),r);tt.position.set(q*.12,.4,.205),tt.rotation.x=-.15;const Y=new ht(new Jt(.032,6,5),c);Y.position.set(q*.11,.31,.27),L.add(tt,Y)}A(L);const Z=new ht(new pe(.09,.1,.14,8),n);Z.position.y=1.41;const et=new ht(new on(.14,.055,6,12),e(13597253));et.rotation.x=Math.PI/2,et.position.set(0,1.42,.01),t.add(Z,et),A(Z),A(et);const rt=new de;rt.position.set(0,1.62,0),t.add(rt);const ot=new ht(new Jt(.23,14,11),n);ot.scale.set(1,1.03,.98);const Q=new ht(new Jt(.236,12,9,0,Math.PI*2,0,Math.PI*.58),h);Q.position.set(0,.035,-.018),Q.rotation.x=-.22;const at=new ht(new Jt(.09,8,6),h);at.scale.set(1.6,.6,.7),at.position.set(0,.15,.145),rt.add(ot,Q,at);for(const q of[-1,1]){const tt=new ht(new Jt(.027,7,6),f);tt.position.set(q*.085,.02,.205);const Y=new ht(new Jt(.009,5,4),e(16777215));Y.position.set(q*.085+.012,.033,.228);const X=new ht(new Jt(.042,7,5),d);X.scale.set(1,.62,.32),X.position.set(q*.135,-.05,.17),rt.add(tt,Y,X)}const st=new ht(new Jt(.03,6,5),e(15115900));st.position.set(0,-.015,.235);const Dt=new ht(new Jt(.028,7,5),e(11101005));Dt.scale.set(1.5,.48,.4),Dt.position.set(0,-.095,.205),rt.add(st,Dt);const z=new de;z.position.set(0,.21,0),z.rotation.z=-.05;const ct=new ht(new pe(.42,.45,.05,16),c),Mt=new ht(new pe(.2,.27,.2,12),c);Mt.position.y=.11;const Xt=new ht(new pe(.235,.275,.065,12),u);Xt.position.y=.045;const Bt=new ht(new pe(.21,.2,.03,12),l);Bt.position.y=.22,z.add(ct,Mt,Xt,Bt),rt.add(z),A(rt);const Ot=q=>{const tt=new de;tt.position.set(q*.34,1.36,0);const Y=new ht(new Jt(.125,8,7),s);Y.scale.set(1,.9,1);const X=new ht(new lr(.085,.28,3,8),s);X.position.y=-.21;const K=new ht(new Jt(.085,8,7),n);return K.position.y=-.46,tt.add(Y,X,K),A(tt),t.add(tt),tt},j=Ot(1),ut=Ot(-1),yt=new de;yt.position.set(0,-.48,.07),ut.add(yt);const Lt=new de,Ht=new ht(new pe(.024,.028,1.25,7),x);Ht.position.set(0,.26,.3),Ht.rotation.x=.7;const ne=new ht(new nn(.07,.16,.07),g);ne.position.set(0,.79,.76),ne.rotation.x=.7;const me=new ht(new nn(.32,.05,.26),g);me.position.set(0,.66,.86),me.rotation.x=.22,Lt.add(Ht,ne,me),A(Lt),yt.add(Lt);const B=new de;B.position.set(0,-.26,.18);const wt=new ht(new pe(.14,.165,.28,10),m),_t=new ht(new pe(.152,.152,.035,10),p);_t.position.y=.14;const xt=new ht(new pe(.028,.055,.36,7),m);xt.position.set(0,.06,.22),xt.rotation.x=1.05;const pt=new ht(new pe(.075,.035,.06,8),p);pt.position.set(0,.17,.36),pt.rotation.x=1.05;const It=new ht(new on(.12,.026,6,12,Math.PI),p);It.position.set(0,.14,-.06),B.add(wt,_t,xt,pt,It),A(B),yt.add(B);const Ct=new de;Ct.position.set(0,-.28,.18);const kt=new ht(new Jt(.17,9,7),y);kt.scale.set(.95,1.05,.78);const re=new ht(new pe(.07,.1,.09,8),p);re.position.y=.17;const ie=new ht(new pe(.172,.168,.1,10),M);ie.position.y=0,ie.scale.set(.95,1,.78);const I=new ht(new dn(.06,.14,5),v);I.position.set(.04,.26,0),I.rotation.z=-.35,Ct.add(kt,re,ie,I),A(Ct),yt.add(Ct);const w=new de;w.position.set(0,-.24,.2);const J=new vn({color:16765066,emissive:16753724,emissiveIntensity:.7,roughness:.35,transparent:!0,opacity:.9}),lt=new ht(new dn(.11,.09,8),g);lt.position.y=.13;const Et=new ht(new pe(.075,.09,.18,8),J);Et.position.y=.005;const ft=new ht(new pe(.095,.11,.05,8),g);ft.position.y=-.11;const jt=new ht(new on(.085,.014,5,12,Math.PI),g);return jt.position.y=.145,w.add(lt,Et,ft,jt),A(w),yt.add(w),i.scale.setScalar(.9),i.traverse(q=>{q.isMesh&&(q.frustumCulled=!0)}),{root:i,visual:t,torso:L,legs:P,armL:j,armR:ut,head:rt,toolRoot:yt,tools:{hoe:Lt,can:B,pouch:Ct,lantern:w},seedBandMat:M,lanternGlassMat:J}}const Oe=P_();qs.add(Oe.root);Oe.root.visible=!1;function L_(i){const t=new de;t.name="body-cam-rig",t.visible=!1,i.add(t);const e=(Mt,Xt={})=>new vn({color:Mt,roughness:.84,metalness:0,flatShading:!0,...Xt}),n=e(15777170,{roughness:.9}),s=e(16181970,{roughness:.94}),o=e(4419710,{roughness:.92}),r=e(11566925,{roughness:.8}),a=e(11451329,{roughness:.48,metalness:.42}),c=e(7316389,{roughness:.5,metalness:.22}),l=e(5078915,{roughness:.55,metalness:.22}),u=e(14203012,{roughness:.96}),h=e(15316308,{roughness:.86}),f=e(7181906,{roughness:.9}),d=(Mt,Xt,Bt)=>new F(Mt,Xt,Bt);function g(Mt,Xt,Bt,Ot,j,ut=8){const yt=d(...Mt),Lt=d(...Xt),Ht=yt.distanceTo(Lt),ne=new ht(new pe(Ot,Bt,Ht,ut),j);return ne.position.copy(yt).add(Lt).multiplyScalar(.5),ne.quaternion.setFromUnitVectors(new F(0,1,0),Lt.clone().sub(yt).normalize()),ne}function x(Mt,Xt,Bt,Ot=[1,1,1],j=10,ut=8){const yt=new ht(new Jt(Mt,j,ut),Xt);return yt.position.set(...Bt),yt.scale.set(...Ot),yt}const m=new de;m.add(g([.5,-.62,-.12],[.34,-.31,-.47],.09,.075,s,9)),m.add(g([.37,-.37,-.42],[.33,-.29,-.52],.082,.072,o,9)),m.add(x(.078,n,[.31,-.255,-.58],[1.05,.9,1.2],10,8)),m.add(x(.038,n,[.245,-.23,-.62],[.85,.8,1.5])),t.add(m);const p=new de;p.add(g([-.5,-.62,-.12],[-.31,-.35,-.47],.09,.075,s,9)),p.add(g([-.34,-.41,-.42],[-.27,-.32,-.53],.082,.072,o,9)),p.add(x(.076,n,[-.24,-.285,-.6],[1.05,.9,1.2],10,8)),p.add(x(.036,n,[-.175,-.26,-.64],[.85,.8,1.5])),t.add(p);const y=new de;y.add(g([.41,-.5,-.28],[.12,.25,-1.13],.024,.021,r,8)),y.add(g([.15,.18,-1.04],[.12,.25,-1.13],.036,.034,a,8));const M=new ht(new nn(.3,.045,.24),a);M.position.set(.085,.17,-1.16),M.rotation.set(.38,.1,-.28),y.add(M),t.add(y);const v=new de;v.position.set(.26,-.34,-.64),v.rotation.set(.16,-.22,.1);const A=new ht(new pe(.125,.145,.24,12),c),P=new ht(new pe(.135,.135,.03,12),l);P.position.y=.12;const L=g([.08,.02,-.04],[.32,.16,-.16],.035,.055,c,8),N=new ht(new pe(.075,.04,.055,10),l);N.position.set(.345,.175,-.175),N.rotation.z=-.95,N.rotation.y=.5;const E=new ht(new on(.115,.025,6,12,Math.PI),l);E.position.set(-.03,.15,.02),E.rotation.y=.3,v.add(A,P,L,N,E),t.add(v);const S=new de;S.position.set(.015,-.38,-.68);const O=new ht(new Jt(.17,11,9),u);O.scale.set(.98,1.06,.8);const Z=new ht(new pe(.068,.1,.09,9),l);Z.position.y=.173;const et=new ht(new pe(.171,.166,.095,12),h);et.scale.set(.98,1,.8);const rt=new ht(new dn(.055,.14,5),f);rt.position.set(.045,.265,0),rt.rotation.z=-.35,S.add(O,Z,et,rt),t.add(S);const ot=new de;ot.position.set(.25,-.34,-.66),ot.rotation.z=-.12;const Q=a,at=new vn({color:16758364,emissive:16747042,emissiveIntensity:.6,roughness:.42,transparent:!0,opacity:.84}),st=new ht(new dn(.085,.075,8),Q);st.position.y=.095;const Dt=new ht(new pe(.062,.072,.14,8),at);Dt.position.y=.005;const z=new ht(new pe(.075,.085,.04,8),Q);z.position.y=-.085;const ct=new ht(new on(.072,.011,5,12,Math.PI),Q);return ct.position.y=.11,ot.add(st,Dt,z,ct),t.add(ot),t.traverse(Mt=>{Mt.isMesh&&(Mt.castShadow=!1,Mt.receiveShadow=!1)}),{root:t,hoe:y,can:v,pouch:S,lantern:ot,lanternGlassMat:at,armL:p,armR:m,seedBandMat:h}}const Xn=L_(sn),Ee=H2(qs,sn,Oe.toolRoot),V={x:oe.START.x,z:oe.START.z,y:0,heading:Math.PI,speed:0,vx:0,vz:0,faceYaw:0,faceTimer:0,swimming:!1,sink:0},Sa=new Sr(16761978,0,9,2);qs.add(Sa);let fi=0,$s=!1,jl=!1,hi=0,An=0,Ai=0,hs=0,Je="body";function Ho(){const i=ve==="playing",t=Je==="body",e=D.tool==="fishing"&&!Pt.inside;Oe.root.visible=i&&!t,Xn&&(Xn.root.visible=i&&t&&!Ge&&!e&&!Pt.inside),Ee&&Ee.setRodVisible(i&&!Ge&&e,t),Ns&&(Ns.classList.toggle("cam-body",t),Ns.classList.toggle("cam-third",!t),Ns.setAttribute("aria-label",t?"Body cam active — switch to classic view":"Classic view active — switch to body cam"),Ns.title=t?"Body cam (V) — click for classic view":"Classic view (V) — click for body cam")}function ja(){const i=D.tool;Oe.tools.hoe.visible=i==="hoe",Oe.tools.can.visible=i==="water";const t=i==="wheat"||i==="carrot"||i==="pumpkin",e=i==="hand";Oe.tools.pouch.visible=t,Oe.tools.lantern.visible=i==="lantern",t&&Oe.seedBandMat.color.set(Le[i].color),i==="lantern"&&(Oe.lanternGlassMat.emissiveIntensity=.65+Pt.nightFactor*1.2),Xn&&(Xn.hoe.visible=i==="hoe",Xn.can.visible=i==="water",Xn.pouch.visible=t,Xn.lantern.visible=i==="lantern",Xn.armL.visible=t||e,Xn.armR.visible=i==="hoe"||i==="water"||t||i==="lantern"||e,t&&Xn.seedBandMat.color.set(Le[i].color),i==="lantern"&&(Xn.lanternGlassMat.emissiveIntensity=.55+Pt.nightFactor*1.15)),Ho()}function D_(i,t=!1){const e=i==="third"?"third":"body";Je!==e&&(Je=e,D.settings.view=e,e==="body"?$t.pitch=Te($t.pitch,-1.05,1.05):$t.pitch=Te($t.pitch,.08,.92),Ho(),Dr(),ai(),t||(ee.uiClick(),ue(e==="body"?"Body-cam on":"Classic camera on",{sub:e==="body"?"First-person view — drag to look around and tap V to swap back.":"Third-person view — drag to orbit and tap V to return to body-cam.",icon:"cam"})),Ve())}function Ru(){ve!=="playing"||Ge||Ln||D_(Je==="body"?"third":"body")}let Gs=!1;function kf(){for(const i of Pt.plots)i.state="wild",i.crop=null,i.progress=0,i.moisture=0,i.popT=0,i.visibleStage=-1,i.visibleCrop=null,Pt.refreshPlot(i,!1)}function I_(i){for(let t=0;t<Pt.plots.length;t++){const e=Pt.plots[t],n=Array.isArray(i)?i[t]:null;n&&n.state==="tilled"?(e.state="tilled",e.crop=Le[n.crop]?n.crop:null,e.progress=e.crop?Tn(n.progress,0,0,1):0,e.moisture=e.crop?Tn(n.moisture,0,0,1):0):(e.state="wild",e.crop=null,e.progress=0,e.moisture=0),e.popT=0,e.visibleStage=-1,e.visibleCrop=null,Pt.refreshPlot(e,!1)}}function U_(i){const t=Au();if(!i||typeof i!="object"){D=t,Gs=!1;return}const e=t.seeds,n=t.inventory,s=t.upgrades,o=t.stats,r=t.daily;t.day=Math.floor(Tn(i.day,1,1,9999)),t.time=Tn(i.time,8.25,5.5,23.99),t.coins=Math.floor(Tn(i.coins,60,0,9999999)),t.level=Math.floor(Tn(i.level,1,1,999)),t.xp=Math.max(0,Math.floor(Tn(i.xp,0,0,999999)));for(const c of Object.keys(e))t.seeds[c]=Math.floor(Tn(i.seeds&&i.seeds[c],e[c],0,9999));for(const c of Object.keys(n))t.inventory[c]=Math.floor(Tn(i.inventory&&i.inventory[c],n[c],0,99999));for(const c of Pi)t.fish[c.id]=Math.floor(Tn(i.fish&&i.fish[c.id],0,0,9999));for(const c of Object.keys(s))t.upgrades[c]=Math.floor(Tn(i.upgrades&&i.upgrades[c],s[c],0,2));t.upgrades.can=Math.min(2,t.upgrades.can),t.upgrades.boots=Math.min(1,t.upgrades.boots),t.upgrades.basket=Math.min(1,t.upgrades.basket),t.upgrades.satchel=Math.min(1,t.upgrades.satchel),t.upgrades.cozy=Math.min(1,t.upgrades.cozy),t.upgrades.lure=Math.min(1,t.upgrades.lure);for(const c of Object.keys(o))t.stats[c]=Math.floor(Tn(i.stats&&i.stats[c],o[c],0,99999999));for(const c of Object.keys(r))t.daily[c]=Math.floor(Tn(i.daily&&i.daily[c],0,0,99999));t.animals=Su();const a=i.animalCare&&typeof i.animalCare=="object"?i.animalCare:i.animals&&typeof i.animals=="object"?i.animals:null;if(a&&Fn.forEach((c,l)=>{const u=a[c.id];if(u&&typeof u=="object"){const h=u.ready!==!1,f=h?0:Math.max(0,Tn(u.t,bu[c.product]||24,0,9999));t.animals[c.id]=h||f<=0?{ready:!0,t:0}:{ready:!1,t:f}}else t.animals[c.id]=l<3?{ready:!0,t:0}:{ready:!1,t:10+l*4}}),t.tool=ls.includes(i.tool)?i.tool:"hoe",t.settings={sound:i.settings?i.settings.sound!==!1:!0,music:i.settings?i.settings.music!==!1:!0,quality:i.settings&&["auto","high","low"].includes(i.settings.quality)?i.settings.quality:"auto",view:i.settings&&i.settings.view==="third"?"third":"body"},t.inside=!!i.inside,t.radio=i.radio!==!1,t.enteredCottage=!!i.enteredCottage||t.inside,t.inside&&(t.player.x=oe.INTERIOR.entry.x,t.player.z=oe.INTERIOR.entry.z),t.water=Math.floor(Tn(i.water,Yl(t),0,Yl(t))),Array.isArray(i.quests)&&i.quests.length){const c=i.quests.filter(l=>l&&typeof l=="object"&&typeof l.type=="string"&&typeof l.label=="string"&&typeof l.target=="number").slice(0,4).map((l,u)=>({id:String(l.id||`q${u}`),type:l.type,target:Math.max(1,Math.floor(l.target)),reward:Math.max(0,Math.floor(Tn(l.reward,10,0))),label:l.label,claimed:!!l.claimed}));t.quests=c.length?c:Na(t.day)}else t.quests=Na(t.day);if(i.player&&Number.isFinite(i.player.x)&&Number.isFinite(i.player.z))if(t.inside){const c=oe.INTERIOR;t.player.x=Te(i.player.x,c.minX+.45,c.maxX-.45),t.player.z=Te(i.player.z,c.minZ+.45,c.maxZ-.45)}else t.player.x=Te(i.player.x,-31,31),t.player.z=Te(i.player.z,-31,31);D=t,i.plots?(I_(i.plots),Gs=!0):(kf(),Gs=!1)}let ve="loading",Ge=!1,Ln=!1,mr=[],Rr=!1,Pu=!1,Ea=0,Jc=0,Ro=0,yi={key:"",pct:-1,weather:""},Ga="",Ha="",Eo="",Oo="",C0="",Jn="",R0="",Ff="seeds";function Of(i){const t=["seeds","care","upgrades"].includes(i)?i:"seeds";Ff=t,Li(".shop-tab",cn).forEach(e=>{const n=e.dataset.shopTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Li(".shop-panel",cn).forEach(e=>e.classList.toggle("hidden",e.dataset.shopPanel!==t))}function Lu(i){const t=["settings","journal","guide"].includes(i)?i:"settings";Li(".menu-tab",Mn).forEach(e=>{const n=e.dataset.menuTab===t;e.classList.toggle("active",n),e.setAttribute("aria-selected",String(n))}),Li(".menu-panel",Mn).forEach(e=>e.classList.toggle("hidden",e.dataset.menuPanel!==t))}function xs(){return ve!=="playing"||Ge||Ln||!cn.classList.contains("hidden")||!Mn.classList.contains("hidden")}function Du(){for(const i of mr)clearTimeout(i);mr=[],clearTimeout(Ql),Ln=!1,us&&us.classList.remove("show"),Pt.setDoorOpen(!1,!0)}let Ql=0;function Bf(i,t){Ln||(Ln=!0,clearTimeout(Ql),Pt.setDoorOpen(!0),V.vx=0,V.vz=0,V.speed=0,Wo(),hn.clear(),Qs(),$i(!1,!0),us&&us.classList.add("show"),mr.push(setTimeout(()=>{i(),mr.push(setTimeout(()=>{us&&us.classList.remove("show"),Ln=!1,mr=[],t(),Ql=setTimeout(()=>{Pt.setDoorOpen(!1)},420)},430))},360)))}function z_(){if(Pt.inside||Ln||ve!=="playing"||Ge)return;const i=oe.INTERIOR;Bf(()=>{D.inside=!0,D.enteredCottage=!0,Rr=!0,Pt.setInterior(!0),Pt.setRadio(D.radio),V.x=i.entry.x,V.z=i.entry.z,V.vx=0,V.vz=0,V.speed=0,V.faceTimer=0,V.swimming=!1,V.sink=0,$s=!1,fi=0,V.y=Pt.heightAt(V.x,V.z),V.heading=i.entry.yaw+Math.PI,$t.yaw=i.entry.yaw,$t.pitch=Je==="body"?.06:.34,Je!=="body"&&($t.dist=Math.min($t.dist,4.2)),Oe.root.position.set(V.x,V.y,V.z),Oe.root.rotation.y=V.heading,Ho(),Dr(),ms=-999,Zi(!0),ee.door(),Vo(),Ve()},()=>{ai(),Ne(),ue("Welcome home",{sub:"The hearth is crackling. Rest, make tea, tune the radio, or sleep until morning.",icon:"home",tone:"gold"})})}function N_(){if(!Pt.inside||Ln||ve!=="playing"||Ge)return;const i=oe.INTERIOR;Bf(()=>{D.inside=!1,Pt.setInterior(!1),V.x=i.exit.x,V.z=i.exit.z,V.vx=0,V.vz=0,V.speed=0,V.faceTimer=0,V.swimming=!1,V.sink=0,$s=!1,fi=0,Pt.resolve(V,.42),V.y=Pt.heightAt(V.x,V.z),V.heading=i.exit.yaw+Math.PI,$t.yaw=i.exit.yaw,$t.pitch=Je==="body"?.06:.32,Oe.root.position.set(V.x,V.y,V.z),Oe.root.rotation.y=V.heading,Ho(),Dr(),ms=-999,Zi(!0),ee.door(),Vo(),Ve()},()=>{ai(),Ne(),ue("Back on the farm",{sub:"Fresh air, open fields, and plenty to grow.",icon:"leaf"})})}function ue(i,{sub:t="",icon:e="leaf",tone:n=""}={}){if(!ma)return;const s=document.createElement("div");for(s.className="toast"+(n?" "+n:""),s.innerHTML=`<span class="toast-icon">${Ae(e)}</span><div class="toast-copy"><span>${$n(i)}</span>${t?`<small>${$n(t)}</small>`:""}</div>`,ma.appendChild(s);ma.children.length>3;)ma.firstElementChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),360)},2900)}function Pr(){const i=D.settings;Uf.setAttribute("aria-checked",String(!!i.sound)),zf.setAttribute("aria-checked",String(!!i.music)),Li("button",Nf).forEach(e=>e.classList.toggle("active",e.dataset.quality===i.quality)),Zl.classList.toggle("muted",!i.sound),Zl.setAttribute("aria-label",i.sound?"Mute sound":"Unmute sound"),s_.innerHTML=`<use href="#i-${i.sound?"sound":"mute"}"/>`;const t=Wt("#quality-note");t&&Be(t,si.label.startsWith("Auto")?`${si.label} · chosen for this device`:`${si.label} quality`),ee.setEnabled(!!i.sound),ee.setMusicEnabled(!!i.music)}function Qa(){const i=Gs?`Continue your farm · Day ${D.day}`:"Begin a fresh farm";R0!==i&&(R0=i,Be(Q2,i))}function Ys(i=!1){if(Be(y0,D.coins),Be(Pf,D.coins),i){const t=y0.closest(".coin-pill");t&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"),setTimeout(()=>t.classList.remove("pop"),450))}}function Va(){const i=ri();D.water=Te(D.water,0,i),Be(f_,`${D.water}/${i}`),w0&&(w0.style.width=`${D.water/i*100}%`)}function Lr(){for(const t of["wheat","carrot","pumpkin"]){const e=Wt("#count-"+t);e&&(Be(e,D.seeds[t]||0),e.classList.toggle("empty",(D.seeds[t]||0)<=0))}const i=Wt("#count-fish");if(i){const t=Tu();Be(i,t),i.classList.toggle("empty",t<=0)}}function Gf(){Li("#hotbar .slot").forEach(i=>{const t=i.dataset.slot===D.tool;i.classList.toggle("selected",t),i.setAttribute("aria-pressed",String(t))}),Be(h_,X2[D.tool]||""),ja(),Oo=""}function Hf(){Be(i_,D.level);const i=ka(D.level);M0&&(M0.style.width=`${Te(D.xp/i,0,1)*100}%`)}function tu(i=!1){const t=(D.time%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60),s=`Day ${D.day} · ${Eu()}`,o=`${f0(e)}:${f0(n)} · ${Z2(t)}`,r=s+"|"+o;(i||r!==yi.key)&&(yi.key=r,Be(t_,s),Be(e_,o));const a=Math.round(Te((t-6)/18,0,1)*1e3)/10;(i||a!==yi.pct)&&(yi.pct=a,n_.style.width=`${a}%`);let c="sun",l="";t>=20||t<5.2?(c="moon",l=" night"):t>=18&&(c="moon",l=" dusk");const u=c+l;(i||u!==yi.weather)&&(yi.weather=u,_0.className="weather-icon"+l,_0.innerHTML=Ae(c),Kc&&(Kc.classList.toggle("is-night",l===" night"),Kc.classList.toggle("is-dusk",l===" dusk")))}function Vf(){let i="";for(const t of D.quests){const e=Math.min(t.target,D.daily[t.type]||0),n=e>=t.target,s=Math.round(e/t.target*100);i+=`<div class="quest-item${n?" done":""}"><span class="quest-check">${Ae("check")}</span><div class="quest-info"><span class="quest-name">${$n(t.label)}</span><div class="quest-meta">${n?"Complete!":`${e} / ${t.target}`}</div><div class="quest-bar"><i style="width:${s}%"></i></div></div><span class="quest-reward">${Ae("coin")}${t.reward}</span></div>`}Ga!==i&&(Ga=i,r_.innerHTML=i)}function k_(){return document.body.classList.contains("touch-ui")}function Ue(i,t){return k_()?t:i}function Ne(){const i=Pt.plots;let t=0,e=0,n=0,s=0,o=0;for(const a of i)a.state==="wild"?t++:a.crop?(n++,a.progress>=1?s++:a.moisture<.08&&o++):e++;let r;Pt.inside?r=Ue("Rosewood Cottage — warm up by the hearth, tune the radio, or sleep in the bed to start a new morning.","Rosewood Cottage — walk to the hearth, radio, kettle or bed and tap the action button."):V.swimming?r=D.tool==="fishing"?Ue("Paddling in Willow Pond — wade back to the bank to cast your line.","Paddling in Willow Pond — swim back to the bank to fish."):Ue("Swimming in Willow Pond — paddle with WASD. Flick on the lantern (7) for an evening dip.","Swimming in Willow Pond — paddle with the joystick. Wade back to the bank whenever you like."):D.tool==="fishing"&&Ut.phase!=="idle"?r=Ut.phase==="bite"?Ue("A fish is biting! Press E to reel it in before it slips away.","A fish is biting! Tap the action button to reel it in!"):Ut.phase==="waiting"?Ue("Watch the bobber… wait for a sharp dip, then press E to reel it in.","Watch the bobber… wait for a sharp dip, then tap the action button to reel it in."):Ue("Fishing line out — hold steady and watch the bobber.","Fishing line out — hold steady and watch the bobber."):D.tool==="fishing"?r=Math.hypot(V.x-oe.POND.x,V.z-oe.POND.z)<=oe.POND.r+2.35?Ue("Bamboo rod ready — press E to cast your line into Willow Pond.","Bamboo rod ready — tap the action button to cast into Willow Pond."):Ue("Bamboo rod in hand — head to Willow Pond east of the farm stand and press E to fish.","Bamboo rod in hand — walk to Willow Pond and tap the action button to fish."):t>0&&D.stats.tilled===0?r=Ue("Press 1 for the hoe, walk up to a wild bed and press E to till it.","Tap the hoe in the hotbar, walk up to a wild bed and tap the action button to till it."):e>0&&n===0&&D.stats.planted===0?r=Ue("Lovely soil! Pick a seed (3–5) and press E on your tilled bed to sow it.","Lovely soil! Pick a seed in the hotbar and tap the action button on your tilled bed to sow it."):s>0?r=Ue("Something is ripe! Stand beside it and press E to harvest.","Something is ripe! Stand beside it and tap the action button to harvest."):n>0&&o>0&&D.water>0?r=Ue("Select the watering can (2) and press E on your thirsty sprouts.","Pick the watering can in the hotbar and tap the action button on your thirsty sprouts."):n>0&&o>0&&D.water<=0?r="Your watering can is empty — refill it at the old well or the pond.":e>0&&n===0?r=(D.seeds.wheat||0)+(D.seeds.carrot||0)+(D.seeds.pumpkin||0)>0?Ue("Choose a seed (3–5) and press E on the soft tilled soil to sow it.","Choose a seed in the hotbar and tap the action button on the soft tilled soil to sow it."):"Out of seeds! Visit the farm stand to buy a few seed packs.":Ja()>0&&t===0&&n===0?r="Your crate is full of produce — sell it at the farm stand for coins and upgrades.":n>0?r="Crops grow while their soil is damp. Come back when the sparkle appears.":t>0?r=Ue("There are still wild beds to till — grab the hoe (1) and get your hands in the soil.","There are still wild beds to till — grab the hoe and get your hands in the soil."):Fn.some(a=>D.animals[a.id]&&D.animals[a.id].ready)?r=Ue("A farm friend has a fresh goodie to share — walk over and press E to collect it.","A farm friend has a fresh goodie to share — walk over and tap the action button to collect it."):Rr?r="Take a slow stroll, say hello to the porch cat, and enjoy the morning.":r=Ue("The blue door of Rosewood Cottage is open — step inside to rest, make tea or sleep until morning.","Step inside Rosewood Cottage to rest by the fire or sleep until morning."),Ha!==r&&(Ha=r,Be(a_,r),Iu())}function qi(){const i=D.inventory;let t="",e=0;for(const a of Er){const c=i[a]||0;if(!c)continue;const l=Le[a].sell,u=c*l;e+=u,t+=`<div class="crate-row"><span class="crate-icon ${a}">${Ae(a)}</span><div class="crate-info"><strong>${Le[a].name} × ${c}</strong><small>${l} coins each</small></div><span class="crate-value">${Ae("coin","coin-icon")}${u}</span></div>`}for(const a of Ka){const c=i[a]||0;if(!c)continue;const l=oi[a],u=Co(a),h=c*u;e+=h,t+=`<div class="crate-row"><span class="crate-icon ${l.tone}">${Ae(l.icon)}</span><div class="crate-info"><strong>${l.name} × ${c}</strong><small>${u} coins each${D.upgrades.satchel?" · satchel bonus":""}</small></div><span class="crate-value">${Ae("coin","coin-icon")}${h}</span></div>`}if(D.fish)for(const a of Pi){const c=D.fish[a.id]||0;if(!c)continue;const l=c*a.sell;e+=l,t+=`<div class="crate-row"><span class="crate-icon fish">${Ae("fish")}</span><div class="crate-info"><strong>${$n(a.name)} × ${c}</strong><small>${a.rarity} pond fish · ${a.sell} coins each</small></div><span class="crate-value">${Ae("coin","coin-icon")}${l}</span></div>`}t||(t=`<div class="crate-empty">${Ae("seed")}<strong>Your crate is empty</strong><span>Harvest ripe crops, collect goodies from farm friends or catch fish at Willow Pond — they'll appear here, ready for market.</span></div>`);let n="";for(const a of Er){const c=Le[a],l=D.coins<c.seedCost;n+=`<div class="seed-row"><span class="seed-icon ${a}">${Ae(a)}</span><div class="seed-info"><strong>${c.name} <span class="seed-tag">pack of ${c.seedPack}</span></strong><small>Sells for ${c.sell}c · ripens in ${c.growTime}s · you have ${D.seeds[a]||0}</small></div><button class="buy-btn${l?" cant":""}" data-buy-seed="${a}" type="button" aria-label="Buy ${c.name} seeds for ${c.seedCost} coins">${Ae("coin","coin-icon")}${c.seedCost}</button></div>`}let s="";for(const a of Tf)if(a.upgrade){const l=(D.upgrades[a.id]||0)>=a.maxLevel,u=D.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ae(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${l?"All tucked in — friends share goodies sooner every day.":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${u?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Ae("coin","coin-icon")}${a.cost}</button>`}</div>`}else{const c=Fn.filter(l=>!(D.animals[l.id]&&D.animals[l.id].ready)).length;if(c===0)s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ae(a.icon)}</span><div class="crate-info"><strong>${a.name}</strong><small>${a.desc}</small></div><button class="buy-btn owned" type="button" disabled>All ready</button></div>`;else{const l=D.coins<a.cost;s+=`<div class="care-row"><span class="care-icon ${a.tone}">${Ae(a.icon)}</span><div class="crate-info"><strong>${a.name} <span class="seed-tag">wakes ${c}</span></strong><small>${a.desc}</small></div><button class="buy-btn${l?" cant":""}" data-buy-care="${a.id}" type="button" aria-label="Buy ${a.name} for ${a.cost} coins">${Ae("coin","coin-icon")}${a.cost}</button></div>`}}let o="";for(const a of Ef){const c=D.upgrades[a.id]||0,l=c>=a.maxLevel,u=a.cost(c),h=D.coins<u,f=a.maxLevel>1?` · Lv ${c}/${a.maxLevel}`:"";o+=`<div class="upgrade-row"><span class="upgrade-icon">${Ae(a.icon)}</span><div class="crate-info"><strong>${a.name}${f}</strong><small>${l?"All upgraded — enjoy!":a.desc}</small></div>${l?'<button class="buy-btn owned" type="button" disabled>Owned</button>':`<button class="buy-btn${h?" cant":""}" data-buy-upgrade="${a.id}" type="button" aria-label="Buy ${a.name} for ${u} coins">${Ae("coin","coin-icon")}${u}</button>`}</div>`}const r=t+"||"+e+"||"+n+"||"+s+"||"+o+"||"+D.coins;Jn!==r&&(Jn=r,m_.innerHTML=t,Be(g_,e),If.disabled=e<=0,x_.innerHTML=n,T0&&(T0.innerHTML=s),v_.innerHTML=o,Be(Pf,D.coins))}function Wf(){Pr(),b0&&(b0.innerHTML=`<span class="menu-chip">${Ae("sun")} Day ${D.day} · ${Eu()}</span><span class="menu-chip">${Ae("coin")} ${D.coins}</span><span class="menu-chip">${Ae("star")} Level ${D.level}</span>`);const i=ka(D.level);Be(y_,D.level),Be(M_,$2(D.level)),Be(w_,`${D.xp} / ${i} XP to next level`),S0&&(S0.style.width=`${Te(D.xp/i,0,1)*100}%`);const t=[["Harvested",D.stats.harvested],["Goodies gathered",D.stats.goodies||0],["Fish caught",D.stats.fishCaught||0],["Coins earned",D.stats.earned],["Plots tilled",D.stats.tilled],["Seeds sown",D.stats.planted],["Crops watered",D.stats.watered],["Items sold",D.stats.sold||0]];__.innerHTML=t.map(([s,o])=>`<div class="menu-stat"><span>${s}</span><strong>${o}</strong></div>`).join("");let e="",n=0;for(const s of Fn){const o=oi[s.product],r=gs(s.id);r.ready&&n++;const a=r.ready?"Goodie ready":`${Math.max(1,Math.ceil(r.t))}s`;e+=`<div class="friend-row"><span class="friend-avatar ${o.tone}">${Ae(o.icon)}</span><div class="friend-info"><strong>${$n(s.name)} <span class="friend-kind">the ${$n(s.kind)}</span></strong><small>${$n(o.name)} · ${Co(s.product)} coins${D.upgrades.satchel?" · satchel":""}</small></div><span class="friend-status${r.ready?" ready":""}">${a}</span></div>`}E0&&(E0.innerHTML=e),Be(b_,`${Fn.length} companions · ${n} ready`),clearTimeout(Ro),wi.classList.remove("armed"),wi.innerHTML=`${Ae("reset")} Reset farm`}function Iu(i=!1){if(!Oa)return;let t=0;for(const r of Er)t+=D.inventory[r]||0;for(const r of Ka)t+=D.inventory[r]||0;t+=Tu();const e=Ja(),n=(D.seeds.wheat||0)+(D.seeds.carrot||0)+(D.seeds.pumpkin||0);let s="";for(const r of Sf){const a=r.get()||0,c=r.display?r.display():a,l=["inv-slot","kind-"+r.kind,a>0?"has":"empty",r.kind==="fish"?"rarity-"+r.rarity:"",r.kind==="seed"&&D.tool===r.tool?"active":"",r.kind==="tool"&&D.tool===r.tool?"active":"",r.tone?"tone-"+r.tone:""].filter(Boolean).join(" ");s+=`<button class="${l}" type="button" data-inv="${r.key}" aria-label="${$n(r.name)}: ${$n(String(c))}" title="${$n(r.tip())}"><span class="inv-slot-icon"><svg><use href="#i-${r.icon}"/></svg></span><span class="inv-slot-name">${$n(r.short||r.name)}</span><span class="inv-slot-count">${$n(String(c))}</span></button>`}const o=`${s}|${t}|${e}|${n}|${D.water}|${ri()}`;!i&&o===A0||(A0=o,Oa.innerHTML=s,Be(A_,`16 slots · ${t} item${t===1?"":"s"}`),Be(C_,e),Be(R_,`Seeds: ${n} · Water: ${D.water}/${ri()}`))}function Xf(){return window.innerWidth<500||window.innerHeight<=600&&window.innerWidth>window.innerHeight}function tc(i){Os=!!i,dr&&(dr.classList.toggle("collapsed",Os),Jl?.setAttribute("aria-expanded",String(!Os)),document.body.classList.toggle("satchel-open",!Os))}function Uu(i){Lf.classList.toggle("collapsed",i),Df?.setAttribute("aria-expanded",String(!i)),document.body.classList.toggle("quest-open",!i),dr&&(i?dr.classList.remove("panel-away"):Xf()&&(Os||tc(!0),dr.classList.add("panel-away")))}function qf(i){tc(!Os),ee.uiClick()}function Vo(i=!1){Ys(i),Va(),Lr(),Iu(!0),Gf(),Hf(),tu(!0),Vf(),Ne(),Pr(),Qa()}function F_(i){let t,e,n=!1;i?(t=i.icon||m0[D.tool],i.action?(e=i.action,n=!0):e=i.status):(t=m0[D.tool],e="Nothing nearby");const s=`${t}|${e}|${n}|${D.tool}`;s!==Oo&&(Oo=s,C0!==t&&(C0=t,d_.innerHTML=Ae(t)),Be(p_,e),ba.classList.toggle("inactive",!n),ba.classList.toggle("pulse",n),ba.setAttribute("aria-label",n?e:"Interact"))}function Js(i){if(!i){Eo!==""&&(Eo="",Fs.classList.remove("visible"));return}const t=i.action?`<kbd>E</kbd> ${$n(i.action)}`:"",e=`${i.name}|${i.status}|${t}`;e!==Eo&&(Eo=e,Be(c_,i.name),Be(l_,i.status),u_.innerHTML=t,Fs.classList.toggle("no-action",!i.action)),Fs.classList.add("visible")}const Rs=new F;function O_(i){if(!i||!i.pos)return;if(Rs.set(i.pos[0],i.pos[1],i.pos[2]).project(sn),Rs.z>1||Rs.z<-1||Math.abs(Rs.x)>1.08||Math.abs(Rs.y)>1.12){Fs.classList.remove("visible");return}Fs.classList.add("visible");const t=window.innerWidth,e=window.innerHeight,n=t<=760,s=(Rs.x*.5+.5)*t,o=(-Rs.y*.5+.5)*e,r=n?Te(s,t*.48,t*.52):Te(s,118,t-118),a=n&&e>t,c=a?110:150,l=a?252:150,u=Te(o,Math.min(c,e*.3),Math.max(c,e-l));Fs.style.left=`${Math.round(r)}px`,Fs.style.top=`${Math.round(u)}px`}function $f(){const i=!Pt.inside&&D.tool==="fishing"?"pond":null;return Pt.findFocus(V,i)}function ai(){const i=$f();Pt.setHoveredPlot(i&&i.type==="plot"?i.plot.id:-1);const t=Yf(i);Js(t),O_(t),F_(t)}function Wo(){Pt.setHoveredPlot(-1),Js(null)}function B_(){return{v:1,state:{day:D.day,time:D.time,coins:D.coins,xp:D.xp,level:D.level,seeds:{...D.seeds},inventory:{...D.inventory},fish:{...D.fish},water:D.water,upgrades:{...D.upgrades},animalCare:Object.fromEntries(Fn.map(i=>{const t=gs(i.id);return[i.id,{ready:!!t.ready,t:Math.round((t.t||0)*10)/10}]})),tool:D.tool,daily:{...D.daily},quests:D.quests.map(i=>({...i})),stats:{...D.stats},settings:{...D.settings},player:{x:V.x,z:V.z},inside:!!D.inside,radio:D.radio!==!1,enteredCottage:!!D.enteredCottage,plots:Pt.plots.map(i=>({state:i.state,crop:i.crop,progress:i.progress,moisture:i.moisture}))}}}function js(){try{localStorage.setItem(wu,JSON.stringify(B_())),Gs=!0,Pu=!1,Ea=0}catch{}}function Ve(){Pu=!0}const Hi={x:0,y:0,run:!1};let os=0;const Ut={phase:"idle",t:0,dur:0,biteDur:2.2,target:new F,from:new F,reelFrom:new F,fish:null,rippleT:0};let Hs=0;const zu=new F,G_=new F,H_=new F;function V_(){const i=D.upgrades.lure?2:1,t=Pi.map(s=>({f:s,w:s.weight*(s.rarity==="Rare"||s.rarity==="Legendary"?i:1)})),e=t.reduce((s,o)=>s+o.w,0);let n=Math.random()*e;for(const s of t)if(n-=s.w,n<=0)return s.f;return Pi[0]}function $i(i=!1,t=!0){Ut.phase!=="idle"&&(Ut.phase="idle",Ut.t=0,Ut.fish=null,Ee.setBobber(0,0,0,!1),Ee.hideLine(),i&&(ee.fishMiss(),t||ue("It got away…",{sub:"Wait for the bobber to dip sharply, then reel in quickly.",icon:"fish"})),t||Ne())}function W_(){if(Ut.phase!=="idle"||D.tool!=="fishing"||Pt.inside)return;const i=oe.POND,t=i.x-V.x,e=i.z-V.z,n=Math.hypot(t,e)||1,s=(V.x-i.x)/n,o=(V.z-i.z)/n,r=Te(n-(2.15+Math.random()*1.25),1,i.r*.72),a=(Math.random()-.5)*.95;let c=i.x+s*r-o*a,l=i.z+o*r+s*a;const u=Math.hypot(c-i.x,l-i.z);u>i.r*.8&&(c=i.x+(c-i.x)/u*i.r*.8,l=i.z+(l-i.z)/u*i.r*.8),Ut.target.set(c,.105,l),Ut.fish=null,Ut.phase="casting",Ut.t=0,Ut.dur=.62,Ut.rippleT=0,Hs=1,V.faceYaw=Math.atan2(t,e),V.faceTimer=.9;const h=Ee.getRodTip(Je==="body",zu);Ut.from.copy(h),Ee.setBobber(Ut.from.x,Ut.from.y,Ut.from.z,!0),ee.fishingCast(),Ne()}function X_(){Ut.phase==="bite"&&(Ut.fish=V_(),Ut.phase="reeling",Ut.t=0,Ut.dur=.82,Ut.reelFrom.copy(Ut.target),Hs=1,ee.splash(.75),Ne())}function q_(){const i=Ut.fish;if(Ee.setBobber(0,0,0,!1),Ee.hideLine(),i){D.fish[i.id]=(D.fish[i.id]||0)+1,D.stats.fishCaught=(D.stats.fishCaught||0)+1,Ee.playCatch(i,zu.copy(Ut.target).setY(.28)),ee.fishCatch(i.rarity);const t=i.rarity==="Rare"||i.rarity==="Legendary";Pt.burst(t?"magic":"water",Ut.target.x,.3,Ut.target.z,{n:t?16:12,spread:.9}),as(i.xp),Lr(),Iu(),cn.classList.contains("hidden")||(Jn="",qi()),ue(`${i.name} caught!`,{sub:`${i.rarity} · ${i.size} · +${i.xp} XP · sells for ${i.sell} coins`,icon:"fish",tone:t?"gold":""}),Ve()}Ut.phase="idle",Ut.t=0,Ut.fish=null,Hs=1,Ne(),ai()}function $_(i,t){if(Hs=ks(Hs,0,6,i),Ut.phase==="idle"){Ee.hideLine(),Ee.bobber.visible&&Ee.setBobber(0,0,0,!1);return}if(Pt.inside||V.swimming||D.tool!=="fishing"||Math.hypot(V.x-oe.POND.x,V.z-oe.POND.z)>oe.POND.r+2.35){$i(!1,!0);return}const e=Ut.phase;Ut.t+=i;const n=Ee.getRodTip(Je==="body",zu),s=G_;if(e==="casting"){const o=Te(Ut.t/Ut.dur,0,1);s.lerpVectors(Ut.from,Ut.target,o),s.y=V2(Ut.from.y,.105,o)+Math.sin(o*Math.PI)*1.05,Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.02,t),o>=1&&(Ut.phase="waiting",Ut.t=0,Ut.dur=1.8+Math.random()*2.6,Ut.rippleT=0,ee.splash(.55),Ee.spawnRipple(Ut.target.x,Ut.target.z,.95,1.45),Ee.setBobber(Ut.target.x,.105,Ut.target.z,!0),Ne());return}if(e==="waiting"){Ut.rippleT-=i;const o=Math.max(0,(Ut.t-(Ut.dur-.7))/.7),r=o>0?Math.sin(t*22)*.014*o:0;s.set(Ut.target.x+Math.sin(t*1.7)*.015,.105+Math.sin(t*2.5)*.014+r,Ut.target.z+Math.cos(t*1.3)*.015),Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.4,t),Ut.rippleT<=0&&(Ut.rippleT=.9+Math.random()*.7,Ee.spawnRipple(Ut.target.x,Ut.target.z,.42,1)),Ut.t>=Ut.dur&&(Ut.phase="bite",Ut.t=0,Ut.dur=Ut.biteDur,Hs=1,ee.fishBite(),Ee.spawnRipple(Ut.target.x,Ut.target.z,1.25,1),ue("A fish is biting!",{sub:Ue("Press E now to reel it in!","Tap the action button to reel it in!"),icon:"fish",tone:"gold"}),Ne());return}if(e==="bite"){s.set(Ut.target.x+Math.sin(t*24)*.045,.09-Math.abs(Math.sin(t*16))*.075,Ut.target.z+Math.cos(t*21)*.045),Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.12,t),Ut.rippleT-=i,Ut.rippleT<=0&&(Ut.rippleT=.22,Ee.spawnRipple(Ut.target.x,Ut.target.z,.9+Math.random()*.35,.9)),Ut.t>=Ut.dur&&($i(!0,!1),ai());return}if(e==="reeling"){const o=Te(Ut.t/Ut.dur,0,1),r=Ut.target.x-V.x,a=Ut.target.z-V.z,c=Math.hypot(r,a)||1,l=V.x+r/c*.85,u=V.z+a/c*.85,h=V.y+.75;s.lerpVectors(Ut.reelFrom,H_.set(l,h,u),o),s.y+=Math.sin(o*Math.PI)*.35,Ee.setBobber(s.x,s.y,s.z,!0),Ee.updateLine(n,s,.05*(1-o),t),o>=1&&q_()}}function Yf(i){if(!i)return null;const t=D.tool;if(i.type==="interior"){const n=i.spot,s=n.pos||[n.x,1.3,n.z];switch(n.id){case"bed":return{name:n.name,status:D.time>=20||D.time<5?"Soft and warm · lamps glowing":"Fresh sheets & a patchwork quilt",action:"Sleep until morning",icon:"moon",pos:s,usable:!0};case"fire":return{name:n.name,status:"A cozy crackling fire",action:"Warm up by the hearth",icon:"flame",pos:s,usable:!0};case"radio":return{name:n.name,status:D.radio?"Playing a gentle tune":"Switched off",action:D.radio?"Switch off the radio":"Switch on the radio",icon:"radio",pos:s,usable:!0};case"door":return{name:n.name,status:"Back to the farmyard",action:"Step outside",icon:"home",pos:s,usable:!0};case"kettle":return{name:n.name,status:"Steaming gently on the stove",action:"Pour a warm cup",icon:"cup",pos:s,usable:!0};case"shelf":return{name:n.name,status:"Journals, almanacs & pond notes",action:"Open farm journal",icon:"book",pos:s,usable:!0};default:return{name:n.name,status:"A cozy corner of home",action:"Take a look",icon:"home",pos:s,usable:!0}}}if(i.type==="animal"){const n=i.animal,s=n.def,o=oi[s.product],r=gs(s.id),a=s.type==="sheep"?1.52:s.type==="duck"?1.02:1.24,c=[n.x,n.y+a,n.z],l=`${s.name} the ${s.kind}`;return r.ready?{name:l,status:`Ready to share ${o.name.toLowerCase()}`,action:`Collect ${o.name.toLowerCase()}`,icon:o.icon,pos:c,usable:!0}:{name:l,status:`Resting · ${Math.max(1,Math.ceil(r.t))}s until ${o.name.toLowerCase()}`,action:"Give a cuddle",icon:"paw",pos:c,usable:!0}}if(i.type==="plot"){const n=i.plot,s=[n.x,1.15,n.z];if(n.state==="wild")return t==="hoe"?{name:"Wild meadow bed",status:"Overgrown",action:"Till soil",icon:"hoe",pos:s,usable:!0}:{name:"Wild meadow bed",status:"Needs tilling",action:"",icon:"hoe",pos:s,blocked:"needHoe"};if(!n.crop){if(t==="hoe")return{name:"Soft tilled soil",status:"Ready to sow",action:"",icon:"hoe",pos:s,blocked:"readyToSow"};if(t==="water")return{name:"Soft tilled soil",status:"Nothing planted yet",action:"",icon:"water",pos:s,blocked:"nothingPlanted"};const l=Le[t],u=D.seeds[t]||0;return u>0?{name:"Soft tilled soil",status:`${l.name} · ${u} seeds left`,action:`Sow ${l.name}`,icon:t,pos:s,usable:!0}:{name:"Soft tilled soil",status:`Out of ${l.name} seeds`,action:"",icon:t,pos:s,blocked:"noSeeds",seed:t}}const o=Le[n.crop];if(n.progress>=1)return{name:`${o.name} · ripe`,status:"Ready to harvest",action:"Harvest",icon:n.crop,pos:[n.x,1.5,n.z],usable:!0};const r=Math.floor(n.progress*100),a=n.moisture>.45?"Watered":n.moisture>.08?"Damp":"Thirsty",c=[n.x,1.25,n.z];return t==="water"?D.water<=0?{name:o.name,status:`${a} · can empty`,action:"",icon:"water",pos:c,blocked:"canEmpty"}:n.moisture>.82?{name:o.name,status:`${a} · ${r}% grown`,action:"",icon:"water",pos:c,blocked:"alreadyWet"}:{name:o.name,status:`${a} · ${r}% grown`,action:"Water",icon:"water",pos:c,usable:!0}:{name:o.name,status:`${a} · ${r}% grown`,action:"",icon:n.crop,pos:c,blocked:a==="Thirsty"?"thirsty":"growing",pct:r}}const e=i.station;if(e.id==="home")return{name:e.name,status:D.time>=18.5||D.time<5?"Lights are on · door is open":"Blue door · warm & cozy inside",action:"Step inside",icon:"home",pos:[e.x,1.9,e.z],usable:!0};if(e.id==="stand"){const n=Ja(),s=n>0?`Your crate: ${n} coins`:"Open for trade";return{name:e.name,status:s,action:"Browse the farm stand",icon:"bag",pos:[e.x,2.1,e.z],usable:!0}}if(e.id==="pond"&&t==="fishing"){const n=[e.x,1.15,e.z];if(Ut.phase==="idle"){const s=Tu();return{name:"Willow Pond",status:`Quiet water · five fish species${s?` · ${s} in crate`:""}`,action:"Cast fishing line",icon:"rod",pos:n,usable:!0}}if(Ut.phase==="casting")return{name:"Willow Pond",status:"Casting the line…",action:"",icon:"rod",pos:n};if(Ut.phase==="waiting")return{name:"Willow Pond",status:"Watching the bobber…",action:"Reel in line",icon:"rod",pos:n,usable:!0};if(Ut.phase==="bite")return{name:"Willow Pond",status:"A fish is biting!",action:"Reel it in!",icon:"fish",pos:n,usable:!0};if(Ut.phase==="reeling")return{name:"Willow Pond",status:"Reeling it in…",action:"",icon:"fish",pos:n}}if(e.id==="well"||e.id==="pond"){const n=D.water>=ri(),s=e.id==="well"?"Old Stone Well":"Willow Pond",o=[e.x,e.id==="well"?1.95:1.1,e.z],r=e.id==="pond"&&t!=="fishing"?" · hold rod (6) to fish":"";return n?{name:s,status:`Can is full · ${D.water}/${ri()}${r}`,action:"",icon:"water",pos:o,blocked:"canFull"}:{name:s,status:`Refill can · ${D.water}/${ri()}${r}`,action:e.id==="well"?"Refill watering can":"Fill at the pond",icon:"water",pos:o,usable:!0}}return null}function Y_(i){if(i)switch(ee.nope(),i.blocked){case"needHoe":ue("Use the hoe to till",{sub:Ue("Press 1 to hold the hoe, then press E on a wild bed.","Tap the hoe in the hotbar, then tap the action button on a wild bed."),icon:"hoe"});break;case"readyToSow":ue("Pick a seed first",{sub:Ue("Press 3, 4 or 5 to hold seeds, then press E on this bed.","Pick a seed in the hotbar, then tap the action button on this bed."),icon:"seed"});break;case"nothingPlanted":ue("Nothing planted yet",{sub:Ue("Pick a seed (3–5) and press E on this soft soil.","Pick a seed in the hotbar and tap the action button on this soft soil."),icon:"seed"});break;case"noSeeds":{const t=Le[i.seed];ue(`No ${t.name} seeds left`,{sub:"Buy a seed pack at the farm stand.",icon:i.seed});break}case"canEmpty":ue("Watering can is empty",{sub:"Refill it at the old well or the pond.",icon:"water"});break;case"alreadyWet":ue("Already nicely watered",{sub:"It will keep growing — come back when it is ripe.",icon:"water"});break;case"thirsty":ue("This crop is thirsty",{sub:Ue("Press 2 for the watering can, then press E to water it.","Pick the watering can, then tap the action button to water it."),icon:"water"});break;case"growing":ue("Still growing…",{sub:`It is ${i.pct||0}% grown. Keep it watered and be patient.`,icon:"leaf"});break;case"canFull":ue("Your watering can is full",{sub:"Plenty of water for the garden.",icon:"water"});break}}function Z_(i,t){if(!i||!t||!i.usable)return;Ai=bf;const e=(n,s)=>{V.faceYaw=Math.atan2(n-V.x,s-V.z),V.faceTimer=.6};if(t.type==="interior"){const n=t.spot.id;if(n==="bed"){$i(!1,!0),jf();return}if(n==="fire"){ee.hearth(),Pt.burst("magic",-3.4,.95,oe.INTERIOR.z+.4,{n:6,spread:.5});const s=["The hearth crackles and fills the room with golden warmth.","A log shifts in the grate — the cottage feels like a hug.","Toasty toes, warm hands, and nowhere else to be."];ue("Warmed by the hearth",{sub:s[Math.floor(Math.random()*s.length)],icon:"flame",tone:"gold"});return}if(n==="radio"){D.radio=!D.radio,Pt.setRadio(D.radio),ee.radio(D.radio),Ve(),ue(D.radio?"Radio switched on":"Radio switched off",{sub:D.radio?"A soft little tune floats around the cottage.":"Quiet again — just the fire and the kettle.",icon:"radio"}),ai();return}if(n==="door"){N_();return}if(n==="kettle"){ee.tea();const s=["Chamomile and honey — the perfect cup for a farm morning.","A warm cup curls steam into the air. Take a slow sip.","Kettle tea tastes better when the fire is crackling."];ue("A warm cup of tea",{sub:s[Math.floor(Math.random()*s.length)],icon:"cup"});return}if(n==="shelf"){Ar(),Lu("journal");return}return}if(t.type==="animal"){const n=t.animal,s=n.def,o=oi[s.product],r=gs(s.id);if(r.ready)r.ready=!1,r.t=Y2(s.product),D.inventory[s.product]=(D.inventory[s.product]||0)+1,D.stats.goodies=(D.stats.goodies||0)+1,Pt.setAnimalReady(s.id,!1),Pt.hopAnimal(s.id),Pt.burst("magic",n.x,n.y+.85,n.z,{n:11,spread:.55}),ee.goodie(s.product),e(n.x,n.z),as(q2[s.product]||2),Ne(),Ve(),cn.classList.contains("hidden")||(Jn="",qi()),ue(`+1 ${o.name}`,{sub:`From ${s.name} the ${s.kind.toLowerCase()} · tucked into your crate`,icon:o.icon,tone:"gold"});else{Pt.hopAnimal(s.id),Pt.burst("magic",n.x,n.y+.7,n.z,{n:5,spread:.35}),ee.pet(s.type),e(n.x,n.z);const a={chicken:[`${s.name} fluffs up with a happy little cluck.`,"A soft warm featherball."],sheep:[`${s.name} leans right into the cuddle.`,"Woolly, warm and content."],duck:[`${s.name} gives a cheerful little quack.`,"A splash of joy from the pond."]}[s.type]||[`${s.name} enjoys the company.`,"A gentle moment on the farm."];ue(`${s.name} says hello`,{sub:a[0],icon:"paw"})}return}if(t.type==="plot"){const n=t.plot;if(n.state==="wild"&&D.tool==="hoe"){n.state="tilled",n.crop=null,n.progress=0,n.moisture=0,n.popT=0,Pt.refreshPlot(n,!0),ee.hoe(),Pt.burst("soil",n.x,.22,n.z,{n:13,spread:1.5}),D.stats.tilled+=1,e(n.x,n.z),ga("till",1),as(2),Ne(),Ve(),ue("Bed tilled",{sub:Ue("Pick a seed (3–5) and press E to sow it.","Pick a seed in the hotbar, then tap the action button to sow it."),icon:"hoe"});return}if(n.state==="tilled"&&!n.crop&&Le[D.tool]&&(D.seeds[D.tool]||0)>0){const s=D.tool,o=Le[s];D.seeds[s]-=1,n.crop=s,n.progress=0,n.moisture=.12,Pt.refreshPlot(n,!0),ee.plant(),Pt.burst("leaf",n.x,.32,n.z,{n:8,spread:1.1}),D.stats.planted+=1,e(n.x,n.z),Lr(),ga("sow",1),as(3),Ne(),Ve(),ue(`${o.name} sown`,{sub:Ue("Select the watering can (2) and press E to water it.","Pick the watering can and tap the action button to water it."),icon:s});return}if(n.crop&&n.progress>=1){const s=n.crop,o=Le[s],r=1+(D.upgrades.basket?1:0);D.inventory[s]=(D.inventory[s]||0)+r,D.stats.harvested+=r,n.crop=null,n.progress=0,n.moisture=0,n.state="tilled",Pt.refreshPlot(n,!0),ee.harvest(s),Pt.burst("harvest",n.x,1,n.z,{n:18,spread:1.4}),e(n.x,n.z),ga("harvest",r),as(o.xp),Ne(),Ve(),cn.classList.contains("hidden")||(Jn="",qi()),ue(`+${r} ${o.name}`,{sub:`+${o.xp} XP · tucked into your crate`,icon:s,tone:"gold"});return}if(n.crop&&n.progress<1&&D.tool==="water"&&D.water>0&&n.moisture<=.82){D.water-=1,n.moisture=1,ee.water(),Pt.burst("water",n.x,.9,n.z,{n:16,spread:1.3}),D.stats.watered+=1,e(n.x,n.z),ga("water",1),as(1),Va(),Ne(),Ve();return}}else if(t.type==="station"){const n=t.station;if(n.id==="home"){z_();return}if(n.id==="stand"){ty();return}if(n.id==="pond"&&D.tool==="fishing"){if(Ut.phase==="idle"){W_();return}if(Ut.phase==="bite"){X_();return}if(Ut.phase==="waiting"){$i(!1,!0),ee.splash(.32),ue("Line reeled in",{sub:"Cast again whenever the water calls.",icon:"rod"}),Ne();return}return}if(n.id==="well"||n.id==="pond"){D.water=ri(),ee.refill();const s=n.id==="pond"?V.x+Math.sin(V.heading)*.5:n.x,o=n.id==="pond"?V.z+Math.cos(V.heading)*.5:n.z;Pt.burst("water",s,1,o,{n:14,spread:1.1}),Va(),Ne(),Ve(),ue("Watering can refilled",{sub:`${D.water}/${ri()} splashes ready${n.id==="pond"?" from Willow Pond":""}`,icon:"water"});return}}}function Nu(){if(ve!=="playing"||xs()||hs>.001)return;const i=$f(),t=Yf(i);t&&t.usable?Z_(t,i):t&&t.blocked&&(hs=.55,Y_(t)),ai()}function ga(i,t){if(!t)return;D.daily[i]=(D.daily[i]||0)+t;let e=!1;for(const n of D.quests)n.claimed||(D.daily[n.type]||0)>=n.target&&(n.claimed=!0,e=!0,D.coins+=n.reward,D.stats.earned+=n.reward,ee.questDone(),ue("Little list complete!",{sub:`${n.label} · +${n.reward} coins`,icon:"check",tone:"gold"}),as(5));Vf(),e&&(Ys(!0),Ne(),Ve())}function as(i){D.xp+=i;let t=!1;for(;D.xp>=ka(D.level)&&(D.xp-=ka(D.level),D.level+=1,t=!0,!(D.level>999)););t&&(ee.levelUp(),ue(`Farm level ${D.level}!`,{sub:"Your little homestead is flourishing.",icon:"sparkle",tone:"gold"}),Pt.burst("magic",V.x,1.2,V.z,{n:18,spread:1.2})),Hf(),Ve()}function Tr(i){!ls.includes(i)||D.tool===i||(D.tool==="fishing"&&i!=="fishing"&&$i(!1,!0),D.tool=i,Gf(),ee.uiClick(),Ne(),Oo="",Ve(),ve==="playing"&&!xs()&&ai())}function eu(i){const t=ls.indexOf(D.tool);Tr(ls[(t+i+ls.length)%ls.length])}function K_(i){const t=Le[i];if(t){if(D.coins<t.seedCost){ee.nope(),ue("Not enough coins yet",{sub:`${t.name} seeds cost ${t.seedCost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.seedCost,D.seeds[i]=(D.seeds[i]||0)+t.seedPack,ee.purchase(),Jn="",Ys(!0),Lr(),qi(),Ne(),Ve(),ue(`+${t.seedPack} ${t.name} seeds`,{sub:`-${t.seedCost} coins · ready to sow`,icon:i})}}function J_(i){const t=Ef.find(s=>s.id===i);if(!t)return;const e=D.upgrades[i]||0;if(e>=t.maxLevel)return;const n=t.cost(e);if(D.coins<n){ee.nope(),ue("Not enough coins yet",{sub:`${t.name} costs ${n} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=n,D.upgrades[i]=e+1,ee.purchase(),i==="can"&&(D.water=ri()),Jn="",Ys(!0),Va(),qi(),Ne(),Ve(),ue(`${t.name} acquired`,{sub:t.desc,icon:t.icon,tone:"gold"})}function j_(i){const t=Tf.find(n=>n.id===i);if(!t)return;if(t.upgrade){const n=D.upgrades[t.id]||0;if(n>=t.maxLevel)return;if(D.coins<t.cost){ee.nope(),ue("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.cost,D.upgrades[t.id]=n+1,ee.purchase(),Jn="",Ys(!0),qi(),Ve(),ue(`${t.name} ready`,{sub:t.desc,icon:t.icon,tone:"gold"});return}const e=Fn.filter(n=>!(D.animals[n.id]&&D.animals[n.id].ready));if(!e.length){ee.nope(),ue("Everyone is already ready",{sub:"Save your coins — your friends still have goodies to share.",icon:"paw"});return}if(D.coins<t.cost){ee.nope(),ue("Not enough coins yet",{sub:`${t.name} costs ${t.cost} coins.`,icon:"coin",tone:"terracotta"});return}D.coins-=t.cost,ee.purchase();for(const n of Fn){const s=gs(n.id);if(s.ready)continue;s.ready=!0,s.t=0,Pt.setAnimalReady(n.id,!0);const o=Pt.animals.find(r=>r.def.id===n.id);o&&(Pt.hopAnimal(n.id),Pt.burst("magic",o.x,o.y+.9,o.z,{n:8,spread:.5}))}Jn="",Ys(!0),qi(),Ne(),Ve(),ue("Treats shared!",{sub:`${e.length} friend${e.length===1?"":"s"} now have goodies ready.`,icon:t.icon,tone:"gold"})}function Q_(){const i=Ja();if(i<=0){ee.nope();return}let t=0;for(const e of Er)t+=D.inventory[e]||0,D.inventory[e]=0;for(const e of Ka)t+=D.inventory[e]||0,D.inventory[e]=0;for(const e of Pi)t+=D.fish&&D.fish[e.id]||0,D.fish&&(D.fish[e.id]=0);D.coins+=i,D.stats.earned+=i,D.stats.sold+=t,ee.coins(Math.min(8,Math.max(2,Math.round(t/2)))),Jn="",Ys(!0),Lr(),qi(),as(4),Ne(),Ve(),ue("Market day!",{sub:`+${i} coins from ${t} item${t===1?"":"s"}`,icon:"coin",tone:"gold"})}function Yi(i,t=!1){!i||i.classList.contains("hidden")||(i.classList.add("hidden"),i===Mn&&(clearTimeout(Ro),wi.classList.remove("armed"),wi.innerHTML=`${Ae("reset")} Reset farm`),t&&ee.uiClick(),Ve())}function Zf(){cn.classList.contains("hidden")?Mn.classList.contains("hidden")||Yi(Mn,!0):Yi(cn,!0)}function Ar(){ve!=="playing"||Ge||Ln||(cn.classList.contains("hidden")||Yi(cn,!1),Wf(),Lu("settings"),Mn.classList.remove("hidden"),ee.uiOpen(),Wo(),Js(null),hn.clear(),Qs())}function ty(){ve!=="playing"||Ge||Ln||(Jn="",qi(),Of(Ff),cn.classList.remove("hidden"),ee.uiOpen(),Wo(),Js(null),hn.clear(),Qs())}function Kf(i){si=Cf(i),yn.setPixelRatio(Math.min(window.devicePixelRatio||1,si.pixelRatio)),yn.setSize(window.innerWidth,window.innerHeight,!1);const t=Pt.sun;t.castShadow=!!si.shadows;const e=si.shadowSize||2048;t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)),yn.shadowMap.needsUpdate=!0}function Jf(){const i=window.innerWidth,t=window.innerHeight;sn.aspect=i/t,sn.updateProjectionMatrix(),yn.setPixelRatio(Math.min(window.devicePixelRatio||1,si.pixelRatio)),yn.setSize(i,t,!1)}let ms=-999;function Zi(i=!1){const t=ve==="title"?8.2:D.time;!i&&Math.abs(t-ms)<.004||(ms=t,Pt.applyTime(t))}function ey(){clearTimeout(Ro),Du();for(const t of Wa)clearTimeout(t);Wa.length=0;const i={...D.settings};try{localStorage.removeItem(wu)}catch{}D=Au(),D.settings=i,Je=D.settings.view==="third"?"third":"body",Rr=!1,kf(),Af(),Pt.setInterior(!1),Pt.setRadio(!0),$i(!1,!0),Ee.reset(),V.x=oe.START.x,V.z=oe.START.z,V.vx=0,V.vz=0,V.speed=0,V.faceTimer=0,V.swimming=!1,V.sink=0,$s=!1,fi=0,jl=!1,tc(Hu||window.innerWidth<=760||window.innerHeight<=560),V.heading=Math.PI,Pt.resolve(V,.42),V.y=Pt.heightAt(V.x,V.z),$t.yaw=0,$t.pitch=Je==="body"?.06:.32,$t.dist=8.4,$t.tx=V.x,$t.tz=V.z,$t.ty=V.y+(Je==="body"?ec:1.35),Oe.root.position.set(V.x,V.y,V.z),Oe.root.rotation.y=V.heading,Ai=0,hs=0,os=0,An=0,hi=0,Ge=!1,_i.classList.remove("show"),_i.setAttribute("aria-hidden","true"),yi={key:"",pct:-1,weather:""},Ga="",Ha="",Jn="",Eo="",Oo="",ja(),Vo(),ve==="playing"&&(Dr(),ai()),ms=-999,Zi(!0),js(),Gs=!0,Qa(),ue("A fresh farm awaits",{sub:"Day 1 · clear skies and a pocketful of seeds.",icon:"leaf",tone:"gold"})}const Wa=[];function jf(){if(Ge||Ln||ve!=="playing")return;Ge=!0,$i(!1,!0),V.vx=0,V.vz=0,V.speed=0,Wo(),Js(null);const i=D.time%24;Be(T_,i>=19||i<5?"Sweet dreams…":"A cozy nap until morning…"),_i.classList.add("show"),_i.setAttribute("aria-hidden","false"),ee.uiOpen(),Wa.push(setTimeout(()=>{if(ve!=="playing"){Ge=!1,_i.classList.remove("show"),_i.setAttribute("aria-hidden","true");return}ny()},1150)),Wa.push(setTimeout(()=>{_i.classList.remove("show"),_i.setAttribute("aria-hidden","true"),Ge=!1,ve==="playing"&&(ue(`Day ${D.day} · ${Eu()}`,{sub:"A fresh morning. The farm is waking up.",icon:"sun",tone:"gold"}),ai())},2350))}function ny(){D.day+=1,D.time=6.5,D.water=ri();for(const i of Pt.plots)if(i.crop&&i.progress<1){i.moisture=Math.min(1,Math.max(i.moisture,.35)+.45);const t=i.progress;i.progress=Math.min(1,i.progress+.12),t<1&&i.progress>=1&&td(i,!0)}for(const i of Fn){const t=gs(i.id);t.ready=!0,t.t=0,Pt.setAnimalReady(i.id,!0)}D.daily={till:0,sow:0,water:0,harvest:0},D.quests=Na(D.day),yi={key:"",pct:-1,weather:""},Zi(!0),Vo(),js(),ee.uiOpen()}const $t={yaw:0,pitch:.3,dist:8.4,tx:V.x,ty:1.35,tz:V.z},P0={t:0},ec=1.57;function Qf(i,t=!1){const e=t?1:1-Math.exp(-14*i);if($t.tx+=(V.x-$t.tx)*e,$t.tz+=(V.z-$t.tz)*e,Je==="body"){const l=Math.sin(hi*2)*.018*Math.min(1,An),u=V.y+ec+l;$t.ty+=(u-$t.ty)*(t?1:1-Math.exp(-20*i));const h=Math.cos($t.pitch),f=Math.sin($t.pitch);sn.position.set($t.tx,$t.ty,$t.tz),sn.lookAt($t.tx-Math.sin($t.yaw)*h,$t.ty-f,$t.tz-Math.cos($t.yaw)*h),sn.updateMatrixWorld(!0);return}$t.ty+=(V.y+1.35-$t.ty)*e;const n=Math.cos($t.pitch),s=Math.sin($t.pitch),o=Pt.inside?Math.min($t.dist,4.2):$t.dist;let r=$t.tx+Math.sin($t.yaw)*n*o,a=$t.tz+Math.cos($t.yaw)*n*o,c=$t.ty+s*o;if(Pt.inside){const l=oe.INTERIOR;r=Te(r,l.minX+.26,l.maxX-.26),a=Te(a,l.minZ+.26,l.maxZ-.26),c=Te(c,l.floorY+.42,l.floorY+2.82)}else{const l=Pt.heightAt(r,a)+.5;c<l&&(c=l)}sn.position.set(r,c,a),sn.lookAt($t.tx,$t.ty,$t.tz),sn.updateMatrixWorld(!0)}function Dr(){$t.tx=V.x,$t.tz=V.z,$t.ty=V.y+(Je==="body"?ec:1.35),Qf(0,!0)}function ku(i){P0.t+=i;const t=P0.t,e=-3.1+Math.sin(t*.07)*.45,n=-2.2+Math.cos(t*.06)*.35;sn.position.set(1.7+Math.sin(t*.11)*.9,6.7+Math.sin(t*.19)*.2,21.6+Math.cos(t*.09)*.7),sn.lookAt(e,1.55,n)}function iy(i){if(D.time+=i*W2,D.time>=24){D.time=24,tu(),jf();return}tu()}function td(i,t=!1){t||(Pt.burst("magic",i.x,1.25,i.z,{n:10,spread:1}),ue(`${Le[i.crop].name} is ready!`,{sub:Ue("Head over and press E to harvest it.","Head over and tap the action button to harvest it."),icon:i.crop,tone:"gold"}),Ne())}function sy(i){for(const t of Pt.plots)if(t.moisture>0&&(t.moisture=Math.max(0,t.moisture-i/78)),t.crop&&t.progress<1&&t.moisture>.05){const e=t.progress;t.progress=Math.min(1,t.progress+i/Le[t.crop].growTime),e<1&&t.progress>=1&&td(t)}}function oy(i){const t=D.upgrades.cozy?1.3:1;for(const e of Fn){const n=gs(e.id);if(n.ready||(n.t-=i*t,n.t>0))continue;n.t=0,n.ready=!0,Pt.setAnimalReady(e.id,!0);const s=Pt.animals.find(o=>o.def.id===e.id);s&&(Pt.hopAnimal(e.id),Pt.burst("magic",s.x,s.y+.9,s.z,{n:8,spread:.5}),Math.hypot(V.x-s.x,V.z-s.z)<12&&ue(`${e.name} has something for you`,{sub:`Fresh ${oi[e.product].name.toLowerCase()} is ready to collect.`,icon:oi[e.product].icon,tone:"gold"})),Ne()}}function ry(){let i=0,t=0;(hn.has("KeyD")||hn.has("ArrowRight"))&&(i+=1),(hn.has("KeyA")||hn.has("ArrowLeft"))&&(i-=1),(hn.has("KeyW")||hn.has("ArrowUp"))&&(t+=1),(hn.has("KeyS")||hn.has("ArrowDown"))&&(t-=1),Fe.active&&(i+=Fe.x,t-=Fe.y),i+=Hi.x,t-=Hi.y;const e=Math.hypot(i,t);return e>1&&(i/=e,t/=e),{ix:i,iz:t,mag:Math.min(1,e)}}function ay(i,t,e){const n=Oe,s=V.speed||0,o=s>.25,r=o?Te(s/4,0,1.12)*(.78+e*.32):0;An=ks(An,r,11,i),o&&(hi+=i*(7.8+e*3.3));const a=Math.sin(hi)*An,c=1-Math.min(1,An*2.2);if(V.swimming){const h=.38+Math.min(1,An)*.42,f=Math.sin(hi*1.65);n.legs[0].rotation.x=f*.34,n.legs[1].rotation.x=-f*.34,n.armL.rotation.x=-.92+f*h,n.armL.rotation.z=.3,n.armR.rotation.x=-.92-f*h,n.armR.rotation.z=-.3,n.visual.position.y=Math.sin(t*2.2)*.022*Math.min(1,An+.4),n.visual.rotation.x=.14+.2*Math.min(1,An),n.visual.rotation.z=Math.sin(hi*.85)*.045*Math.min(1,An),n.head.rotation.y=Math.sin(t*.55)*.12*c,n.head.rotation.x=-.07,n.torso.rotation.y=0,n.torso.rotation.z=0;return}n.legs[0].rotation.x=a*.72,n.legs[1].rotation.x=-a*.72;const l=Ai>0?Math.sin((1-Ai/bf)*Math.PI):0;n.armL.rotation.x=.05-a*.58+l*.5,n.armL.rotation.z=.09;const u=D.tool==="water"?.85:2.1;n.armR.rotation.x=-.24+a*.5-l*u,n.armR.rotation.z=-.07-(D.tool==="water"?l*.22:0),n.visual.position.y=Math.abs(Math.sin(hi))*.055*An+Math.sin(t*1.5)*.008*(1-Math.min(1,An*2)),n.visual.rotation.x=.085*e*Math.min(1,An)+l*.07,n.visual.rotation.z=Math.sin(hi)*.028*An,n.head.rotation.y=Math.sin(t*.55)*.13*c+Math.sin(t*.27)*.05,n.head.rotation.x=l*.14-.02,n.torso.rotation.y=a*.1,n.torso.rotation.z=Math.sin(hi)*.02*An}function cy(i){hs=Math.max(0,hs-i),hs<.001&&(hs=0),Ai=Math.max(0,Ai-i),V.faceTimer=Math.max(0,V.faceTimer-i);const{ix:t,iz:e,mag:n}=ry(),s=!Pt.inside&&Pt.pondInfo(V.x,V.z).inWater,o=!s&&n>.55&&(hn.has("ShiftLeft")||hn.has("ShiftRight")||Hi.run),r=s?2.65:(o?6.5:4)*K2(),a=Math.sin($t.yaw),c=Math.cos($t.yaw),l=-a*e+c*t,u=-c*e-a*t,h=s?n>.04?6.2:4.2:n>.04?13:16;V.vx=ks(V.vx,l*r,h,i),V.vz=ks(V.vz,u*r,h,i),Math.abs(V.vx)<.01&&Math.abs(V.vz)<.01&&(V.vx=0,V.vz=0);const f=V.x,d=V.z;V.x+=V.vx*i,V.z+=V.vz*i,Pt.resolve(V,.42);const g=V.x-f,x=V.z-d,m=i>0?Math.hypot(g,x)/i:0,p=Pt.inside?null:Pt.pondInfo(V.x,V.z),y=!!p&&p.inWater,M=p?p.depth:0,v=Pt.heightAt(V.x,V.z);if(Pt.inside)V.sink=0,V.y=v;else if(y){V.sink=ks(V.sink,M,9,i),V.sink<.002&&(V.sink=0);const P=Math.sin(hi*1.4)*.032*(.35+Math.min(1,m/2)),L=v-.62*V.sink+P;V.y=Math.abs(L-V.y)<.001?L:ks(V.y,L,14,i)}else V.sink=0,V.y=v;if(V.speed=m,V.swimming=y,y!==$s){const P=y;$s=y,P?(ee.splash(.95),Pt.burst("water",V.x,.14,V.z,{n:18,spread:1}),fi=0,jl||(jl=!0,ue("A dip in Willow Pond",{sub:Ue("Paddle with WASD — wade back onto the bank to fish or refill your can.","Use the joystick to paddle — head back to the bank to fish or refill your can."),icon:"water"})),Ne()):(ee.splash(.55),Pt.burst("water",V.x,.12,V.z,{n:10,spread:.75}),Ne())}if(n>.08&&m>.25){V.faceTimer=0;const P=y?9:13;V.heading+=d0(V.heading,Math.atan2(l,u))*(1-Math.exp(-P*i))}else V.faceTimer>0&&(V.heading+=d0(V.heading,V.faceYaw)*(1-Math.exp(-11*i)));if(y)m>.45?(fi+=m*i,fi>=1.2&&(fi=0,ee.swim(.75+Math.min(.55,m/5)),Pt.burst("water",V.x,.15,V.z,{n:5,spread:.55}))):fi=Math.min(fi,.8),os=0;else{const P=o?1.8:1.32;if(m>.6){if(os+=m*i,os>=P){os-=P;const L=Pt.surfaceAt(V.x,V.z);ee.footstep(L,o),o&&L!=="wood"&&L!=="sand"&&Pt.burst("dust",V.x,.08,V.z,{n:1,spread:.28})}}else os=Math.min(os,P*.45)}Oe.root.position.set(V.x,V.y,V.z),Oe.root.rotation.y=V.heading;const A=y?0:Te((m-4)/2.5,0,1);ay(i,performance.now()/1e3,A)}function ly(i,t){const e=ve==="playing"&&D.tool==="lantern"&&!Pt.inside&&!Ge,n=Pt.nightFactor||0,s=.94+Math.sin(t*8.3)*.045+Math.sin(t*13.7)*.02,o=e?.65+n*4.1:0;Sa.intensity=ks(Sa.intensity,o,9,i)*s;const r=-Math.sin($t.yaw),a=-Math.cos($t.yaw);Sa.position.set(V.x+r*.95+Math.cos($t.yaw)*.22,V.y+.96,V.z+a*.95-Math.sin($t.yaw)*.22),Xn&&D.tool==="lantern"&&(Xn.lanternGlassMat.emissiveIntensity=.55+n*1.15),Oe.lanternGlassMat&&(Oe.lanternGlassMat.emissiveIntensity=.65+n*1.2)}function Fu(){if(ve!=="title")return;Du(),ve="playing";try{ee.setEnabled(!!D.settings.sound),ee.setMusicEnabled(!!D.settings.music),ee.start().catch(()=>{})}catch{}ee.resume(),ee.uiOpen(),Cu.classList.add("hidden"),Rf.classList.remove("hidden"),Mn.classList.add("hidden"),cn.classList.add("hidden");const i=Hu||window.innerWidth<=760||window.innerHeight<=560;Uu(i),tc(i),_i.classList.remove("show"),_i.setAttribute("aria-hidden","true"),us&&us.classList.remove("show"),Ge=!1,Je=D.settings.view==="third"?"third":"body",Rr=!!D.enteredCottage,Pt.setInterior(!!D.inside),Pt.setRadio(D.radio!==!1),Ut.phase="idle",Ut.t=0,Ut.fish=null,Ee.reset();const t=oe.INTERIOR;D.inside?(V.x=Te(D.player.x,t.minX+.45,t.maxX-.45),V.z=Te(D.player.z,t.minZ+.45,t.maxZ-.45)):(V.x=D.player.x,V.z=D.player.z),Pt.resolve(V,.42),V.vx=0,V.vz=0,V.speed=0,V.faceTimer=0,V.y=Pt.heightAt(V.x,V.z),V.swimming=!D.inside&&Pt.pondInfo(V.x,V.z).inWater,V.sink=0,$s=V.swimming,fi=0,$t.yaw=D.inside?t.entry.yaw:0,V.heading=$t.yaw+Math.PI,$t.pitch=Je==="body"?.06:.32,$t.dist=D.inside?Math.min(8.4,4.2):8.4,$t.tx=V.x,$t.tz=V.z,$t.ty=V.y+(Je==="body"?ec:1.35),Oe.root.position.set(V.x,V.y,V.z),Oe.root.rotation.y=V.heading,Ai=0,hs=0,os=0,An=0,hi=0,yi={key:"",pct:-1,weather:""},Jn="",Ga="",Ha="",Eo="",Oo="",ja(),Ho(),Dr(),ms=-999,Zi(!0),Vo(),ai();const e=Gs;js(),ue(e?"Welcome back to ReFarm":"Welcome to ReFarm",{sub:e?D.inside?`Day ${D.day} · home at Rosewood Cottage`:`Day ${D.day} · ${D.coins} coins in your pocket`:"Start by tilling a wild bed with your hoe.",icon:"leaf",tone:"gold"})}function uy(){ve!=="playing"||Ln||($i(!1,!0),Ee.hideCatch(),D.player.x=V.x,D.player.z=V.z,Yi(cn,!1),Yi(Mn,!1),js(),Du(),ve="title",V.swimming=!1,V.sink=0,$s=!1,fi=0,Pt.setInterior(!1),Pt.setRadio(D.radio!==!1),Rf.classList.add("hidden"),Cu.classList.remove("hidden"),Wo(),Js(null),Ho(),hn.clear(),Qs(),ee.uiClick(),Qa(),yi={key:"",pct:-1,weather:""},ms=-999,Zi(!0),ku(0))}const hn=new Set;window.addEventListener("keydown",i=>{const t=i.target&&i.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;if(i.code==="Escape"){ve==="playing"&&!Ge&&!Ln&&(!cn.classList.contains("hidden")||!Mn.classList.contains("hidden")?Zf():Ar(),i.preventDefault());return}if(ve==="title"){(i.code==="Enter"||i.code==="Space")&&(i.preventDefault(),Fu());return}if(ve!=="playing"||Ge||Ln||!cn.classList.contains("hidden")||!Mn.classList.contains("hidden"))return;(i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="Space"||i.code==="Tab")&&i.preventDefault();const e=/^(?:Digit|Numpad)([1-9])$/.exec(i.code);if(e){const n=Number(e[1])-1;if(n<ls.length){Tr(ls[n]),i.preventDefault();return}}if(i.code==="KeyE"||i.code==="Enter"){i.repeat||Nu(),i.preventDefault();return}if(i.code==="KeyI"){i.repeat||qf(),i.preventDefault();return}if(i.code==="KeyQ"||i.code==="Tab"){i.repeat||eu(i.shiftKey?-1:1),i.preventDefault();return}if(i.code==="KeyV"){i.repeat||Ru(),i.preventDefault();return}if(i.code==="KeyP"||i.code==="KeyM"){i.repeat||Ar(),i.preventDefault();return}hn.add(i.code)});window.addEventListener("keyup",i=>{hn.delete(i.code)});const Fe={active:!1,id:null,x:0,y:0,cx:0,cy:0,max:32};function ed(i){let t=i.clientX-Fe.cx,e=i.clientY-Fe.cy;const n=Math.hypot(t,e);n>Fe.max&&(t*=Fe.max/n,e*=Fe.max/n),Kl.style.transform=`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px)`,Fe.x=t/Fe.max,Fe.y=e/Fe.max}function Qs(){Fe.active=!1,Fe.id=null,Fe.x=0,Fe.y=0,Kl&&(Kl.style.transform="translate(0px, 0px)"),Fa&&Fa.classList.remove("active")}Bs.addEventListener("pointerdown",i=>{if(ve!=="playing"||xs())return;i.preventDefault(),i.stopPropagation();try{Bs.setPointerCapture(i.pointerId)}catch{}const t=Bs.getBoundingClientRect();Fe.active=!0,Fe.id=i.pointerId,Fe.cx=t.left+t.width/2,Fe.cy=t.top+t.height/2,Fe.max=Math.max(20,t.width*.31),Fa.classList.add("active"),ed(i)});Bs.addEventListener("pointermove",i=>{!Fe.active||i.pointerId!==Fe.id||(i.preventDefault(),ed(i))});function Ou(i){Fe.active&&i.pointerId===Fe.id&&Qs()}Bs.addEventListener("pointerup",Ou);Bs.addEventListener("pointercancel",Ou);Bs.addEventListener("lostpointercapture",Ou);const Bn=new Map;let di=null,ps=null;function Bu(){const i=Array.from(Bn.values());return i.length<2?1:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1}function Gu(i){if(Bn.has(i.pointerId))if(Bn.delete(i.pointerId),Bn.size===1){const t=Bn.entries().next().value;di={id:t[0],x:t[1].x,y:t[1].y},ps=null}else Bn.size===0?(di=null,ps=null,Zn.classList.remove("dragging")):ps=Bu()}Zn.addEventListener("pointerdown",i=>{if(!(ve!=="playing"||xs())&&!(i.pointerType==="mouse"&&i.button!==0)){try{Zn.setPointerCapture(i.pointerId)}catch{}Bn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Bn.size===1?(di={id:i.pointerId,x:i.clientX,y:i.clientY},Zn.classList.add("dragging")):Bn.size===2&&(di=null,ps=Bu())}});Zn.addEventListener("pointermove",i=>{const t=Bn.get(i.pointerId);if(t){if(t.x=i.clientX,t.y=i.clientY,Bn.size===1&&di&&di.id===i.pointerId){const e=i.clientX-di.x,n=i.clientY-di.y;di.x=i.clientX,di.y=i.clientY,$t.yaw-=e*.0048,Je==="body"?$t.pitch=Te($t.pitch+n*.0038,-1,1.12):$t.pitch=Te($t.pitch+n*.0036,.06,.92)}else if(Bn.size===2&&ps){const e=Bu();Je!=="body"&&($t.dist=Te($t.dist*(ps/e),4.6,13)),ps=e}}});Zn.addEventListener("pointerup",Gu);Zn.addEventListener("pointercancel",Gu);Zn.addEventListener("lostpointercapture",i=>{Bn.has(i.pointerId)&&Gu(i)});Zn.addEventListener("wheel",i=>{ve!=="playing"||xs()||(i.preventDefault(),Je!=="body"&&($t.dist=Te($t.dist+i.deltaY*.0045,4.6,13)))},{passive:!1});Zn.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("blur",()=>{hn.clear(),Qs(),Bn.clear(),di=null,ps=null,Zn.classList.remove("dragging")});const xa={};function hy(){Hi.x=0,Hi.y=0,Hi.run=!1;const i=navigator.getGamepads?navigator.getGamepads():null;let t=null;if(i){for(let y=0;y<i.length;y++)if(i[y]&&i[y].connected){t=i[y];break}}if(!t){for(const y in xa)xa[y]=!1;return}const e=y=>!!(t.buttons[y]&&t.buttons[y].pressed),n=y=>{const M=e(y),v=!!xa[y];return xa[y]=M,M&&!v},s=y=>{const M=Math.abs(y||0);return M<.2?0:Math.sign(y)*((M-.2)/.8)},o=n(0),r=n(1),a=n(3),c=n(4),l=n(5),u=n(9),h=n(12),f=n(13),d=n(14),g=n(15);if(ve==="title"){(o||u)&&Fu();return}if(ve!=="playing"||Ge)return;const x=Mn.classList.contains("hidden")?cn.classList.contains("hidden")?null:cn:Mn;if(x){if(r||u){Zf();return}const y=Li("button:not([disabled])",x).filter(L=>L.getClientRects().length>0),M=y.filter(L=>!L.classList.contains("modal-close")),v=M.length?M:y;if(!v.length)return;let A=v.indexOf(document.activeElement);const P=(f||g?1:0)-(h||d?1:0);if(P){const L=A<0?P>0?0:v.length-1:(A+P+v.length)%v.length;v[L].focus(),ee.uiClick();return}if(o){const L=v[A>=0?A:0];L&&(L.click(),requestAnimationFrame(()=>{if(!x.classList.contains("hidden")&&!x.contains(document.activeElement)){const N=Li("button:not([disabled])",x).filter(E=>E.getClientRects().length>0&&!E.classList.contains("modal-close"));N[0]&&N[0].focus()}}))}return}if(Ln)return;o&&Nu(),a&&Ru(),(r||u)&&Ar(),c&&eu(-1),l&&eu(1);let m=t.axes[0]||0,p=t.axes[1]||0;e(14)?m=-1:e(15)&&(m=1),e(12)?p=-1:e(13)&&(p=1),Hi.x=s(m),Hi.y=s(p),Hi.run=e(7)||e(6)||e(10)||e(11)}const Hu=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),fy=!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches);(Hu||navigator.maxTouchPoints>0&&!fy)&&document.body.classList.add("touch-ui");window.addEventListener("touchstart",()=>{document.body.classList.contains("touch-ui")||document.body.classList.add("touch-ui")},{passive:!0,once:!0});function dy(){ve!=="playing"||Ge||(wi.classList.contains("armed")?(clearTimeout(Ro),Yi(Mn,!1),ey()):(wi.classList.add("armed"),wi.innerHTML=`${Ae("reset")} ${Ue("Click again to reset","Tap again to reset")}`,clearTimeout(Ro),Ro=setTimeout(()=>{wi.classList.remove("armed"),wi.innerHTML=`${Ae("reset")} Reset farm`},3e3),ee.uiClick()))}function py(i){if(!["auto","high","low"].includes(i))return;D.settings.quality=i,Kf(i),Wf(),ee.uiClick(),Ve();const t={auto:`Graphics: ${si.label}`,high:"Graphics: High",low:"Graphics: Lite"},e={auto:"Balanced automatically for this device.",high:"Shadows and crisp pixels enabled.",low:"Lighter effects for smoother play."};ue(t[i],{sub:e[i],icon:"sparkle"})}Wt("#btn-start").addEventListener("click",()=>Fu());Li("#hotbar .slot").forEach(i=>i.addEventListener("click",()=>{ve==="playing"&&!xs()&&Tr(i.dataset.slot)}));Jl&&Jl.addEventListener("click",()=>{ve==="playing"&&(qf(),!Os&&Xf()&&Uu(!0))});Oa&&Oa.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("[data-inv]"):null;if(!t||ve!=="playing"||xs()||Ge)return;const e=Sf.find(o=>o.key===t.dataset.inv);if(!e)return;if(e.kind==="seed"){Tr(e.tool),ue(`${e.name} in hand`,{sub:Ue("Press 3–5 on a tilled bed and press E to sow.","Tap the action button on a tilled bed to sow."),icon:e.icon});return}if(e.kind==="tool"&&e.tool){Tr(e.tool);return}const n=e.get()||0;if(ee.uiClick(),e.kind==="charm"){ue(n>0?"Carved Lucky Lure tucked in your satchel":"Lucky Lure not owned yet",{sub:e.tip()+(n>0?"":" · find it on the farm stand upgrades shelf."),icon:"fish",tone:n>0?"gold":""});return}const s=(e.kind==="fish",e.name);ue(`${s} × ${n}`,{sub:e.tip()+(n>0?"":" · nothing in your satchel yet."),icon:e.icon,tone:n>0?"gold":""})});ba.addEventListener("click",()=>Nu());Zl.addEventListener("click",()=>{D.settings.sound=!D.settings.sound,Pr(),D.settings.sound&&ee.uiClick(),Ve()});o_.addEventListener("click",()=>{ve==="playing"&&!Ge&&!Ln&&Ar()});Ns&&Ns.addEventListener("click",()=>Ru());Df.addEventListener("click",()=>{Uu(!Lf.classList.contains("collapsed")),ee.uiClick()});Li("[data-close]").forEach(i=>i.addEventListener("click",()=>Yi(document.getElementById(i.dataset.close),!0)));[cn,Mn].forEach(i=>i.addEventListener("pointerdown",t=>{t.target===i&&Yi(i,!0)}));E_.addEventListener("click",()=>Yi(Mn,!0));S_.addEventListener("click",()=>uy());wi.addEventListener("click",dy);Uf.addEventListener("click",()=>{D.settings.sound=!D.settings.sound,Pr(),D.settings.sound&&ee.uiClick(),Ve()});zf.addEventListener("click",()=>{D.settings.music=!D.settings.music,Pr(),ee.uiClick(),Ve()});Nf.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target.closest("button[data-quality]"):null;t&&py(t.dataset.quality)});If.addEventListener("click",()=>{ve==="playing"&&!Ge&&Q_()});cn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-shop-tab]");if(e){Of(e.dataset.shopTab),ee.uiClick();return}const n=t.closest("[data-buy-seed]");if(n){K_(n.dataset.buySeed);return}const s=t.closest("[data-buy-care]");if(s){j_(s.dataset.buyCare);return}const o=t.closest("[data-buy-upgrade]");o&&J_(o.dataset.buyUpgrade)});Mn.addEventListener("click",i=>{const t=i.target&&i.target.closest?i.target:null;if(!t)return;const e=t.closest("[data-menu-tab]");e&&(Lu(e.dataset.menuTab),ee.uiClick())});window.addEventListener("resize",Jf);window.addEventListener("orientationchange",()=>setTimeout(Jf,120));window.addEventListener("pagehide",()=>{ve==="playing"&&js()});document.addEventListener("visibilitychange",()=>{document.hidden&&(hn.clear(),Qs(),ve==="playing"&&js())});Zn.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("ReFarm: WebGL context lost")},!1);let cr=0,Ps=0;function nd(i){requestAnimationFrame(nd),cr||(cr=i);const t=(i-cr)/1e3;if(cr=i,document.hidden)return;const e=Math.min(.05,Math.max(1e-4,t));if(hy(),ve==="title"||ve==="loading"){Ps+=e,ku(e),Zi(),Pt.update(e,Ps,{x:0,z:0}),yn.render(qs,sn);return}const n=xs(),s=n?0:e;n?(V.vx=0,V.vz=0,V.speed=0,Ai>0&&(Ai=Math.max(0,Ai-e))):(Ps+=e,iy(e),Ge||(sy(e),oy(e),cy(e))),Qf(e),Pt.updateDoor(e),!n&&!Ge&&$_(e,Ps),Ee.update(s,Ps,sn,Hs),!n&&!Ge?(ai(),Jc+=e,Jc>.8&&(Jc=0,Ne()),Ea+=e,Pu&&Ea>.8&&(Ea=0,js())):(Wo(),Js(null)),Zi(),ly(n?0:e,Ps),Pt.update(s,Ps,{x:V.x,z:V.z,swimming:!!V.swimming,speed:V.speed}),ee.update(n?0:e,{hour:(D.time%24+24)%24,pondDist:Math.hypot(V.x-oe.POND.x,V.z-oe.POND.z)}),yn.render(qs,sn)}U_(pr?pr.state:null);Af();Kf(D.settings.quality);Je=D.settings.view==="third"?"third":"body";Rr=!!D.enteredCottage;Pt.setInterior(!1);Pt.setRadio(D.radio!==!1);V.x=D.player.x;V.z=D.player.z;if(D.inside){const i=oe.INTERIOR;V.x=Te(V.x,i.minX+.45,i.maxX-.45),V.z=Te(V.z,i.minZ+.45,i.maxZ-.45),V.y=i.floorY}else Pt.resolve(V,.42),V.y=Pt.heightAt(V.x,V.z);V.heading=Math.PI;Oe.root.position.set(V.x,V.y,V.z);Oe.root.rotation.y=V.heading;ja();Vo();Qa();ms=-999;Zi(!0);ku(0);yn.render(qs,sn);ve="title";cr=0;requestAnimationFrame(nd);requestAnimationFrame(()=>{requestAnimationFrame(()=>{wo&&wo.classList.add("done"),Cu.classList.remove("hidden"),setTimeout(()=>{wo&&wo.parentNode&&wo.parentNode.removeChild(wo)},900)})});
