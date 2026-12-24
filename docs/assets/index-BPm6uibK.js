(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xh="170",q0=0,Nu=1,Y0=2,tp=1,j0=2,Mi=3,Qi=0,un=1,Fn=2,Zi=0,rr=1,Ci=2,Ou=3,ku=4,$0=5,ps=100,K0=101,Z0=102,J0=103,Q0=104,tg=200,eg=201,ng=202,ig=203,oc=204,ac=205,sg=206,rg=207,og=208,ag=209,lg=210,cg=211,hg=212,ug=213,dg=214,lc=0,cc=1,hc=2,ur=3,uc=4,dc=5,fc=6,pc=7,ep=0,fg=1,pg=2,Ri=0,mg=1,gg=2,_g=3,vg=4,xg=5,yg=6,Mg=7,np=300,dr=301,fr=302,mc=303,gc=304,Ga=306,_c=1e3,Ei=1001,vc=1002,Mn=1003,Sg=1004,ko=1005,hn=1006,gl=1007,bi=1008,ri=1009,ip=1010,sp=1011,_o=1012,yh=1013,As=1014,ni=1015,Pr=1016,Mh=1017,Sh=1018,pr=1020,rp=35902,op=1021,ap=1022,Nn=1023,lp=1024,cp=1025,or=1026,mr=1027,hp=1028,Eh=1029,up=1030,bh=1031,wh=1033,xa=33776,ya=33777,Ma=33778,Sa=33779,xc=35840,yc=35841,Mc=35842,Sc=35843,Ec=36196,bc=37492,wc=37496,Tc=37808,Ac=37809,Cc=37810,Rc=37811,Pc=37812,Lc=37813,Ic=37814,Dc=37815,Uc=37816,Fc=37817,Nc=37818,Oc=37819,kc=37820,Bc=37821,Ea=36492,zc=36494,Gc=36495,dp=36283,Vc=36284,Hc=36285,Wc=36286,Eg=3200,bg=3201,wg=0,Tg=1,$i="",rn="srgb",Lr="srgb-linear",Va="linear",ne="srgb",Ns=7680,Bu=519,Ag=512,Cg=513,Rg=514,fp=515,Pg=516,Lg=517,Ig=518,Dg=519,zu=35044,Ug=35048,wi="300 es",Ti=2e3,Ra=2001;class Ir{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gu=1234567;const lo=Math.PI/180,vo=180/Math.PI;function Dr(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[e&255]+Ye[e>>8&255]+Ye[e>>16&255]+Ye[e>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[n&63|128]+Ye[n>>8&255]+"-"+Ye[n>>16&255]+Ye[n>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function on(e,t,n){return Math.max(t,Math.min(n,e))}function Th(e,t){return(e%t+t)%t}function Fg(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Ng(e,t,n){return e!==t?(n-e)/(t-e):0}function co(e,t,n){return(1-n)*e+n*t}function Og(e,t,n,i){return co(e,t,1-Math.exp(-n*i))}function kg(e,t=1){return t-Math.abs(Th(e,t*2)-t)}function Bg(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function zg(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Gg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Vg(e,t){return e+Math.random()*(t-e)}function Hg(e){return e*(.5-Math.random())}function Wg(e){e!==void 0&&(Gu=e);let t=Gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xg(e){return e*lo}function qg(e){return e*vo}function Yg(e){return(e&e-1)===0&&e!==0}function jg(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function $g(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Kg(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),h=r((t+i)/2),c=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":e.set(a*c,l*u,l*d,a*h);break;case"YZY":e.set(l*d,a*c,l*u,a*h);break;case"ZXZ":e.set(l*u,l*d,a*c,a*h);break;case"XZX":e.set(a*c,l*g,l*f,a*h);break;case"YXY":e.set(l*f,a*c,l*g,a*h);break;case"ZYZ":e.set(l*g,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function tn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const ys={DEG2RAD:lo,RAD2DEG:vo,generateUUID:Dr,clamp:on,euclideanModulo:Th,mapLinear:Fg,inverseLerp:Ng,lerp:co,damp:Og,pingpong:kg,smoothstep:Bg,smootherstep:zg,randInt:Gg,randFloat:Vg,randFloatSpread:Hg,seededRandom:Wg,degToRad:Xg,radToDeg:qg,isPowerOfTwo:Yg,ceilPowerOfTwo:jg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:Kg,normalize:tn,denormalize:tr};class zt{constructor(t=0,n=0){zt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,n,i,s,r,o,a,l,h){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,h)}set(t,n,i,s,r,o,a,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=n,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],T=s[1],v=s[4],_=s[7],R=s[2],S=s[5],w=s[8];return r[0]=o*x+a*T+l*R,r[3]=o*m+a*v+l*S,r[6]=o*p+a*_+l*w,r[1]=h*x+c*T+u*R,r[4]=h*m+c*v+u*S,r[7]=h*p+c*_+u*w,r[2]=d*x+f*T+g*R,r[5]=d*m+f*v+g*S,r[8]=d*p+f*_+g*w,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return n*o*c-n*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,g=n*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*h-c*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(c*n-s*l)*x,t[5]=(s*r-a*n)*x,t[6]=f*x,t[7]=(i*l-h*n)*x,t[8]=(o*n-i*r)*x,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(_l.makeScale(t,n)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,n){return this.premultiply(_l.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _l=new Ft;function pp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Pa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Zg(){const e=Pa("canvas");return e.style.display="block",e}const Vu={};function no(e){e in Vu||(Vu[e]=!0,console.warn(e))}function Jg(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Qg(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function t_(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===ne&&(e.r=Pi(e.r),e.g=Pi(e.g),e.b=Pi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ne&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===$i?Va:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Pi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ar(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}const Hu=[.64,.33,.3,.6,.15,.06],Wu=[.2126,.7152,.0722],Xu=[.3127,.329],qu=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Lr]:{primaries:Hu,whitePoint:Xu,transfer:Va,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:Wu,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:Hu,whitePoint:Xu,transfer:ne,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:Wu,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let Os;class e_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Pa("canvas")),Os.width=t.width,Os.height=t.height;const i=Os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Os}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Pa("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Pi(n[i]/255)*255):n[i]=Pi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let n_=0;class mp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function vl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?e_.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i_=0;class We extends Ir{constructor(t=We.DEFAULT_IMAGE,n=We.DEFAULT_MAPPING,i=Ei,s=Ei,r=hn,o=bi,a=Nn,l=ri,h=We.DEFAULT_ANISOTROPY,c=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Dr(),this.name="",this.source=new mp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==np)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _c:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _c:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=np;We.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,n=0,i=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(h+1)/2,_=(f+1)/2,R=(p+1)/2,S=(c+d)/4,w=(u+x)/4,C=(g+m)/4;return v>_&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=w/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=C/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=w/r,s=C/r),this.set(i,s,r,n),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-c)/T,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s_ extends Ir{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Ae(0,0,t,n),this.scissorTest=!1,this.viewport=new Ae(0,0,t,n);const s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new We(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new mp(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends s_{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class gp extends We{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class r_ extends We{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bo{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[n+0]=l,t[n+1]=h,t[n+2]=c,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=g,t[n+3]=x;return}if(u!==x||l!==d||h!==f||c!==g){let m=1-a;const p=l*d+h*f+c*g+u*x,T=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const R=Math.sqrt(v),S=Math.atan2(R,p*T);m=Math.sin(m*S)/R,a=Math.sin(a*S)/R}const _=a*T;if(l=l*m+d*_,h=h*m+f*_,c=c*m+g*_,u=u*m+x*_,m===1-a){const R=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=R,h*=R,c*=R,u*=R}}t[n]=l,t[n+1]=h,t[n+2]=c,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[n]=a*g+c*u+l*f-h*d,t[n+1]=l*g+c*d+h*u-a*f,t[n+2]=h*g+c*f+a*d-l*u,t[n+3]=c*g-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],h=n[2],c=n[6],u=n[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,h=n._z,c=n._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-n)*c)/h,d=Math.sin(n*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,n=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ju.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new L,ju=new bo;class wo{constructor(t=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Vn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Vn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Vn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),zo.subVectors(this.max,$r),ks.subVectors(t.a,$r),Bs.subVectors(t.b,$r),zs.subVectors(t.c,$r),ki.subVectors(Bs,ks),Bi.subVectors(zs,Bs),rs.subVectors(ks,zs);let n=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-rs.z,rs.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,rs.z,0,-rs.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-rs.y,rs.x,0];return!yl(n,ks,Bs,zs,zo)||(n=[1,0,0,0,1,0,0,0,1],!yl(n,ks,Bs,zs,zo))?!1:(Go.crossVectors(ki,Bi),n=[Go.x,Go.y,Go.z],yl(n,ks,Bs,zs,zo))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const pi=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,Bo=new wo,ks=new L,Bs=new L,zs=new L,ki=new L,Bi=new L,rs=new L,$r=new L,zo=new L,Go=new L,os=new L;function yl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){os.fromArray(e,r);const a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),h=n.dot(os),c=i.dot(os);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}const o_=new wo,Kr=new L,Ml=new L;class Ha{constructor(t=new L,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):o_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);const n=Kr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Ml)),this.expandByPoint(Kr.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new L,Sl=new L,Vo=new L,zi=new L,El=new L,Ho=new L,bl=new L;class Wa{constructor(t=new L,n=new L(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=mi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,n),mi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Sl.copy(t).add(n).multiplyScalar(.5),Vo.copy(n).sub(t).normalize(),zi.copy(this.origin).sub(Sl);const r=t.distanceTo(n)*.5,o=-this.direction.dot(Vo),a=zi.dot(this.direction),l=-zi.dot(Vo),h=zi.lengthSq(),c=Math.abs(1-o*o);let u,d,f,g;if(c>0)if(u=o*l-a,d=o*a-l,g=r*c,u>=0)if(d>=-g)if(d<=g){const x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(Vo,d),f}intersectSphere(t,n){mi.subVectors(t.center,this.origin);const i=mi.dot(this.direction),s=mi.dot(mi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,n,i,s,r){El.subVectors(n,t),Ho.subVectors(i,t),bl.crossVectors(El,Ho);let o=this.direction.dot(bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);const l=a*this.direction.dot(Ho.crossVectors(zi,Ho));if(l<0)return null;const h=a*this.direction.dot(El.cross(zi));if(h<0||l+h>o)return null;const c=-a*zi.dot(bl);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,n,i,s,r,o,a,l,h,c,u,d,f,g,x,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,h,c,u,d,f,g,x,m)}set(t,n,i,s,r,o,a,l,h,c,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*c,f=o*u,g=a*c,x=a*u;n[0]=l*c,n[4]=-l*u,n[8]=h,n[1]=f+g*h,n[5]=d-x*h,n[9]=-a*l,n[2]=x-d*h,n[6]=g+f*h,n[10]=o*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,g=h*c,x=h*u;n[0]=d+x*a,n[4]=g*a-f,n[8]=o*h,n[1]=o*u,n[5]=o*c,n[9]=-a,n[2]=f*a-g,n[6]=x+d*a,n[10]=o*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,g=h*c,x=h*u;n[0]=d-x*a,n[4]=-o*u,n[8]=g+f*a,n[1]=f+g*a,n[5]=o*c,n[9]=x-d*a,n[2]=-o*h,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const d=o*c,f=o*u,g=a*c,x=a*u;n[0]=l*c,n[4]=g*h-f,n[8]=d*h+x,n[1]=l*u,n[5]=x*h+d,n[9]=f*h-g,n[2]=-h,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*h,g=a*l,x=a*h;n[0]=l*c,n[4]=x-d*u,n[8]=g*u+f,n[1]=u,n[5]=o*c,n[9]=-a*c,n[2]=-h*c,n[6]=f*u+g,n[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*h,g=a*l,x=a*h;n[0]=l*c,n[4]=-u,n[8]=h*c,n[1]=d*u+x,n[5]=o*c,n[9]=f*u-g,n[2]=g*u-f,n[6]=a*c,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a_,t,l_)}lookAt(t,n,i){const s=this.elements;return pn.subVectors(t,n),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Gi.crossVectors(i,pn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Gi.crossVectors(i,pn)),Gi.normalize(),Wo.crossVectors(pn,Gi),s[0]=Gi.x,s[4]=Wo.x,s[8]=pn.x,s[1]=Gi.y,s[5]=Wo.y,s[9]=pn.y,s[2]=Gi.z,s[6]=Wo.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],T=i[3],v=i[7],_=i[11],R=i[15],S=s[0],w=s[4],C=s[8],E=s[12],y=s[1],P=s[5],O=s[9],N=s[13],H=s[2],X=s[6],W=s[10],K=s[14],G=s[3],it=s[7],ct=s[11],bt=s[15];return r[0]=o*S+a*y+l*H+h*G,r[4]=o*w+a*P+l*X+h*it,r[8]=o*C+a*O+l*W+h*ct,r[12]=o*E+a*N+l*K+h*bt,r[1]=c*S+u*y+d*H+f*G,r[5]=c*w+u*P+d*X+f*it,r[9]=c*C+u*O+d*W+f*ct,r[13]=c*E+u*N+d*K+f*bt,r[2]=g*S+x*y+m*H+p*G,r[6]=g*w+x*P+m*X+p*it,r[10]=g*C+x*O+m*W+p*ct,r[14]=g*E+x*N+m*K+p*bt,r[3]=T*S+v*y+_*H+R*G,r[7]=T*w+v*P+_*X+R*it,r[11]=T*C+v*O+_*W+R*ct,r[15]=T*E+v*N+_*K+R*bt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*h*u-r*a*d+i*h*d+s*a*f-i*l*f)+x*(+n*l*f-n*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+m*(+n*h*u-n*a*f-r*o*u+i*o*f+r*a*c-i*h*c)+p*(-s*a*c-n*l*u+n*a*d+s*o*u-i*o*d+i*l*c)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],T=u*m*h-x*d*h+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*h-c*m*h-g*l*f+o*m*f+c*l*p-o*d*p,_=c*x*h-g*u*h+g*a*f-o*x*f-c*a*p+o*u*p,R=g*u*l-c*x*l-g*a*d+o*x*d+c*a*m-o*u*m,S=n*T+i*v+s*_+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return t[0]=T*w,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*w,t[2]=(a*m*r-x*l*r+x*s*h-i*m*h-a*s*p+i*l*p)*w,t[3]=(u*l*r-a*d*r-u*s*h+i*d*h+a*s*f-i*l*f)*w,t[4]=v*w,t[5]=(c*m*r-g*d*r+g*s*f-n*m*f-c*s*p+n*d*p)*w,t[6]=(g*l*r-o*m*r-g*s*h+n*m*h+o*s*p-n*l*p)*w,t[7]=(o*d*r-c*l*r+c*s*h-n*d*h-o*s*f+n*l*f)*w,t[8]=_*w,t[9]=(g*u*r-c*x*r-g*i*f+n*x*f+c*i*p-n*u*p)*w,t[10]=(o*x*r-g*a*r+g*i*h-n*x*h-o*i*p+n*a*p)*w,t[11]=(c*a*r-o*u*r-c*i*h+n*u*h+o*i*f-n*a*f)*w,t[12]=R*w,t[13]=(c*x*s-g*u*s+g*i*d-n*x*d-c*i*m+n*u*m)*w,t[14]=(g*a*s-o*x*s-g*i*l+n*x*l+o*i*m-n*a*m)*w,t[15]=(o*u*s-c*a*s+c*i*l-n*u*l-o*i*d+n*a*d)*w,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,g=r*u,x=o*c,m=o*u,p=a*u,T=l*h,v=l*c,_=l*u,R=i.x,S=i.y,w=i.z;return s[0]=(1-(x+p))*R,s[1]=(f+_)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+p))*S,s[6]=(m+T)*S,s[7]=0,s[8]=(g+v)*w,s[9]=(m-T)*w,s[10]=(1-(d+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=Gs.set(s[0],s[1],s[2]).length();const o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);const h=1/r,c=1/o,u=1/a;return Hn.elements[0]*=h,Hn.elements[1]*=h,Hn.elements[2]*=h,Hn.elements[4]*=c,Hn.elements[5]*=c,Hn.elements[6]*=c,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,n.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Ti){const l=this.elements,h=2*r/(n-t),c=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s);let f,g;if(a===Ti)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ra)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Ti){const l=this.elements,h=1/(n-t),c=1/(i-s),u=1/(o-r),d=(n+t)*h,f=(i+s)*c;let g,x;if(a===Ti)g=(o+r)*u,x=-2*u;else if(a===Ra)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Gs=new L,Hn=new ye,a_=new L(0,0,0),l_=new L(1,1,1),Gi=new L,Wo=new L,pn=new L,$u=new ye,Ku=new bo;class Li{constructor(t=0,n=0,i=0,s=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-on(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let c_=0;const Zu=new L,Vs=new bo,gi=new ye,Xo=new L,Zr=new L,h_=new L,u_=new bo,Ju=new L(1,0,0),Qu=new L(0,1,0),td=new L(0,0,1),ed={type:"added"},d_={type:"removed"},Hs={type:"childadded",child:null},wl={type:"childremoved",child:null};class an extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new L,n=new Li,i=new bo,s=new L(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Ft}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Vs.setFromAxisAngle(t,n),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,n){return Vs.setFromAxisAngle(t,n),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,n){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Xo.copy(t):Xo.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Zr,Xo,this.up):gi.lookAt(Xo,Zr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(gi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(d_),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,h_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,u_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const h in a){const c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}an.DEFAULT_UP=new L(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new L,_i=new L,Tl=new L,vi=new L,Ws=new L,Xs=new L,nd=new L,Al=new L,Cl=new L,Rl=new L,Pl=new Ae,Ll=new Ae,Il=new Ae;class qn{constructor(t=new L,n=new L,i=new L){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Wn.subVectors(t,n),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Wn.subVectors(s,n),_i.subVectors(i,n),Tl.subVectors(t,n);const o=Wn.dot(Wn),a=Wn.dot(_i),l=Wn.dot(Tl),h=_i.dot(_i),c=_i.dot(Tl),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(h*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return Pl.setScalar(0),Ll.setScalar(0),Il.setScalar(0),Pl.fromBufferAttribute(t,n),Ll.fromBufferAttribute(t,i),Il.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Il,r.z),o}static isFrontFacing(t,n,i,s){return Wn.subVectors(i,n),_i.subVectors(t,n),Wn.cross(_i).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return qn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return qn.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;Ws.subVectors(s,i),Xs.subVectors(r,i),Al.subVectors(t,i);const l=Ws.dot(Al),h=Xs.dot(Al);if(l<=0&&h<=0)return n.copy(i);Cl.subVectors(t,s);const c=Ws.dot(Cl),u=Xs.dot(Cl);if(c>=0&&u<=c)return n.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),n.copy(i).addScaledVector(Ws,o);Rl.subVectors(t,r);const f=Ws.dot(Rl),g=Xs.dot(Rl);if(g>=0&&f<=g)return n.copy(r);const x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),n.copy(i).addScaledVector(Xs,a);const m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return nd.subVectors(r,s),a=(u-c)/(u-c+(f-g)),n.copy(s).addScaledVector(nd,a);const p=1/(m+x+d);return o=x*p,a=d*p,n.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Dl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class jt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=Yt.workingColorSpace){return this.r=t,this.g=n,this.b=i,Yt.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=Yt.workingColorSpace){if(t=Th(t,1),n=on(n,0,1),i=on(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Dl(o,r,t+1/3),this.g=Dl(o,r,t),this.b=Dl(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,n=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=rn){const i=_p[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Yt.fromWorkingColorSpace(je.copy(this),t),Math.round(on(je.r*255,0,255))*65536+Math.round(on(je.g*255,0,255))*256+Math.round(on(je.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Yt.workingColorSpace){Yt.fromWorkingColorSpace(je.copy(this),n);const i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,h;const c=(a+o)/2;if(a===o)l=0,h=0;else{const u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,n=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(je.copy(this),n),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=rn){Yt.fromWorkingColorSpace(je.copy(this),t);const n=je.r,i=je.g,s=je.b;return t!==rn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+n,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Vi),t.getHSL(qo);const i=co(Vi.h,qo.h,n),s=co(Vi.s,qo.s,n),r=co(Vi.l,qo.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new jt;jt.NAMES=_p;let f_=0;class To extends Ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Dr(),this.name="",this.blending=rr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oc&&(i.blendSrc=this.blendSrc),this.blendDst!==ac&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ho extends To{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,Yo=new zt;class ue{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=zu,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Yo.fromBufferAttribute(this,n),Yo.applyMatrix3(t),this.setXY(n,Yo.x,Yo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.applyMatrix3(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.applyMatrix4(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.applyNormalMatrix(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.transformDirection(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=tr(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=tn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=tr(n,this.array)),n}setX(t,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=tr(n,this.array)),n}setY(t,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=tr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=tr(n,this.array)),n}setW(t,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=tn(n,this.array),i=tn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=tn(n,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=tn(n,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zu&&(t.usage=this.usage),t}}class vp extends ue{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class xp extends ue{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class pe extends ue{constructor(t,n,i){super(new Float32Array(t),n,i)}}let p_=0;const Ln=new ye,Ul=new an,qs=new L,mn=new wo,Jr=new wo,ze=new L;class Ue extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?xp:vp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,n,i){return Ln.makeTranslation(t,n,i),this.applyMatrix4(Ln),this}scale(t,n,i){return Ln.makeScale(t,n,i),this.applyMatrix4(Ln),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(i,3))}else{for(let i=0,s=n.count;i<s;i++){const r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ha);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(mn.min,Jr.min),mn.expandByPoint(ze),ze.addVectors(mn.max,Jr.max),mn.expandByPoint(ze)):(mn.expandByPoint(Jr.min),mn.expandByPoint(Jr.max))}mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)ze.fromBufferAttribute(a,h),l&&(qs.fromBufferAttribute(t,h),ze.add(qs)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new L,l[C]=new L;const h=new L,c=new L,u=new L,d=new zt,f=new zt,g=new zt,x=new L,m=new L;function p(C,E,y){h.fromBufferAttribute(i,C),c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),c.sub(h),u.sub(h),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(P),a[C].add(x),a[E].add(x),a[y].add(x),l[C].add(m),l[E].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,E=T.length;C<E;++C){const y=T[C],P=y.start,O=y.count;for(let N=P,H=P+O;N<H;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const v=new L,_=new L,R=new L,S=new L;function w(C){R.fromBufferAttribute(s,C),S.copy(R);const E=a[C];v.copy(E),v.sub(R.multiplyScalar(R.dot(E))).normalize(),_.crossVectors(S,E);const P=_.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,E=T.length;C<E;++C){const y=T[C],P=y.start,O=y.count;for(let N=P,H=P+O;N<H;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ue(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)ze.fromBufferAttribute(t,n),ze.normalize(),t.setXYZ(n,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){const h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new ue(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ue,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],h=t(l,i);n.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const h=o[a];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(n))}const r=t.morphAttributes;for(const h in r){const c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(n));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,c=o.length;h<c;h++){const u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const id=new ye,as=new Wa,jo=new Ha,sd=new L,$o=new L,Ko=new L,Zo=new L,Fl=new L,Jo=new L,rd=new L,Qo=new L;class He extends an{constructor(t=new Ue,n=new ho){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=a[l],u=r[l];c!==0&&(Fl.fromBufferAttribute(u,t),o?Jo.addScaledVector(Fl,c):Jo.addScaledVector(Fl.sub(n),c))}n.add(Jo)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(jo.containsPoint(as.origin)===!1&&(as.intersectSphere(jo,sd)===null||as.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),as.copy(t.ray).applyMatrix4(id),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,as)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=T,R=v;_<R;_+=3){const S=a.getX(_),w=a.getX(_+1),C=a.getX(_+2);s=ta(this,p,t,i,h,c,u,S,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const T=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=ta(this,o,t,i,h,c,u,T,v,_),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=T,R=v;_<R;_+=3){const S=_,w=_+1,C=_+2;s=ta(this,p,t,i,h,c,u,S,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const T=m,v=m+1,_=m+2;s=ta(this,o,t,i,h,c,u,T,v,_),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function m_(e,t,n,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(e.matrixWorld);const h=n.ray.origin.distanceTo(Qo);return h<n.near||h>n.far?null:{distance:h,point:Qo.clone(),object:e}}function ta(e,t,n,i,s,r,o,a,l,h){e.getVertexPosition(a,$o),e.getVertexPosition(l,Ko),e.getVertexPosition(h,Zo);const c=m_(e,t,n,i,$o,Ko,Zo,rd);if(c){const u=new L;qn.getBarycoord(rd,$o,Ko,Zo,u),s&&(c.uv=qn.getInterpolatedAttribute(s,a,l,h,u,new zt)),r&&(c.uv1=qn.getInterpolatedAttribute(r,a,l,h,u,new zt)),o&&(c.normal=qn.getInterpolatedAttribute(o,a,l,h,u,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:h,normal:new L,materialIndex:0};qn.getNormal($o,Ko,Zo,d.normal),c.face=d,c.barycoord=u}return c}class Ao extends Ue{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],h=[],c=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(u,2));function g(x,m,p,T,v,_,R,S,w,C,E){const y=_/w,P=R/C,O=_/2,N=R/2,H=S/2,X=w+1,W=C+1;let K=0,G=0;const it=new L;for(let ct=0;ct<W;ct++){const bt=ct*P-N;for(let kt=0;kt<X;kt++){const se=kt*y-O;it[x]=se*T,it[m]=bt*v,it[p]=H,h.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[p]=S>0?1:-1,c.push(it.x,it.y,it.z),u.push(kt/w),u.push(1-ct/C),K+=1}}for(let ct=0;ct<C;ct++)for(let bt=0;bt<w;bt++){const kt=d+bt+X*ct,se=d+bt+X*(ct+1),Y=d+(bt+1)+X*(ct+1),tt=d+(bt+1)+X*ct;l.push(kt,se,tt),l.push(se,Y,tt),G+=6}a.addGroup(f,G,E),f+=G,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gr(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function en(e){const t={};for(let n=0;n<e.length;n++){const i=gr(e[n]);for(const s in i)t[s]=i[s]}return t}function g_(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yp(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const __={clone:gr,merge:en};var v_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends To{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v_,this.fragmentShader=x_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=g_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Mp extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Ti}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new L,od=new zt,ad=new zt;class yn extends Mp{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,n){return this.getViewBounds(t,od,ad),n.subVectors(ad,od)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(lo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ys=-90,js=1;class y_ extends an{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Ys,js,t,n);s.layers=this.layers,this.add(s);const r=new yn(Ys,js,t,n);r.layers=this.layers,this.add(r);const o=new yn(Ys,js,t,n);o.layers=this.layers,this.add(o);const a=new yn(Ys,js,t,n);a.layers=this.layers,this.add(a);const l=new yn(Ys,js,t,n);l.layers=this.layers,this.add(l);const h=new yn(Ys,js,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const h of n)this.remove(h);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(n,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Sp extends We{constructor(t,n,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],n=n!==void 0?n:dr,super(t,n,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class M_ extends ts{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sp(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:hn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ao(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Zi});r.uniforms.tEquirect.value=n;const o=new He(s,r),a=n.minFilter;return n.minFilter===bi&&(n.minFilter=hn),new y_(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}const Nl=new L,S_=new L,E_=new Ft;class Yi{constructor(t=new L(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=Nl.subVectors(i,n).cross(S_.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||E_.getNormalMatrix(t),s=this.coplanarPoint(Nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ls=new Ha,ea=new L;class Ep{constructor(t=new Yi,n=new Yi,i=new Yi,s=new Yi,r=new Yi,o=new Yi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ti){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],T=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,d-h,m-f,_-p).normalize(),i[1].setComponents(l+r,d+h,m+f,_+p).normalize(),i[2].setComponents(l+o,d+c,m+g,_+T).normalize(),i[3].setComponents(l-o,d-c,m-g,_-T).normalize(),i[4].setComponents(l-a,d-u,m-x,_-v).normalize(),n===Ti)i[5].setComponents(l+a,d+u,m+x,_+v).normalize();else if(n===Ra)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bp(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function b_(e){const t=new WeakMap;function n(a,l){const h=a.array,c=a.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){const c=l.array,u=l.updateRanges;if(e.bindBuffer(h,a),u.length===0)e.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];e.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,n(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}class Cs extends Ue{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=n/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){const T=p*d-o;for(let v=0;v<h;v++){const _=v*u-r;g.push(_,-T,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const v=T+h*p,_=T+h*(p+1),R=T+1+h*(p+1),S=T+1+h*p;f.push(v,_,S),f.push(_,R,S)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.width,t.height,t.widthSegments,t.heightSegments)}}var w_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T_=`#ifdef USE_ALPHAHASH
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
#endif`,A_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L_=`#ifdef USE_AOMAP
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
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,B_=`#ifdef USE_BUMPMAP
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j_=`#define PI 3.141592653589793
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
} // validated`,$_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d1=`#ifdef USE_GRADIENTMAP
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
}`,f1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,E1=`struct PhysicalMaterial {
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
}`,b1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,a2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c2=`float getShadowMask() {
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
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,d2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f2=`#ifdef USE_SKINNING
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
#endif`,p2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v2=`#ifdef USE_TRANSMISSION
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
#endif`,x2=`#ifdef USE_TRANSMISSION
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w2=`uniform sampler2D t2D;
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
}`,T2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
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
}`,L2=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,I2=`#define DISTANCE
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
}`,D2=`#define DISTANCE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`uniform float scale;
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
}`,O2=`uniform vec3 diffuse;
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
}`,k2=`#include <common>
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
}`,B2=`uniform vec3 diffuse;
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
}`,z2=`#define LAMBERT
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
}`,G2=`#define LAMBERT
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
}`,V2=`#define MATCAP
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
}`,H2=`#define MATCAP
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
}`,W2=`#define NORMAL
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
}`,X2=`#define NORMAL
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
}`,q2=`#define PHONG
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
}`,Y2=`#define PHONG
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
}`,j2=`#define STANDARD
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
}`,$2=`#define STANDARD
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
}`,K2=`#define TOON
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
}`,Z2=`#define TOON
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
}`,J2=`uniform float size;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:w_,alphahash_pars_fragment:T_,alphamap_fragment:A_,alphamap_pars_fragment:C_,alphatest_fragment:R_,alphatest_pars_fragment:P_,aomap_fragment:L_,aomap_pars_fragment:I_,batching_pars_vertex:D_,batching_vertex:U_,begin_vertex:F_,beginnormal_vertex:N_,bsdfs:O_,iridescence_fragment:k_,bumpmap_pars_fragment:B_,clipping_planes_fragment:z_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:V_,clipping_planes_vertex:H_,color_fragment:W_,color_pars_fragment:X_,color_pars_vertex:q_,color_vertex:Y_,common:j_,cube_uv_reflection_fragment:$_,defaultnormal_vertex:K_,displacementmap_pars_vertex:Z_,displacementmap_vertex:J_,emissivemap_fragment:Q_,emissivemap_pars_fragment:t1,colorspace_fragment:e1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:s1,envmap_pars_fragment:r1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:_1,envmap_vertex:a1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:h1,fog_pars_fragment:u1,gradientmap_pars_fragment:d1,lightmap_pars_fragment:f1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:v1,lights_toon_pars_fragment:x1,lights_phong_fragment:y1,lights_phong_pars_fragment:M1,lights_physical_fragment:S1,lights_physical_pars_fragment:E1,lights_fragment_begin:b1,lights_fragment_maps:w1,lights_fragment_end:T1,logdepthbuf_fragment:A1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:P1,map_fragment:L1,map_pars_fragment:I1,map_particle_fragment:D1,map_particle_pars_fragment:U1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:N1,morphinstance_vertex:O1,morphcolor_vertex:k1,morphnormal_vertex:B1,morphtarget_pars_vertex:z1,morphtarget_vertex:G1,normal_fragment_begin:V1,normal_fragment_maps:H1,normal_pars_fragment:W1,normal_pars_vertex:X1,normal_vertex:q1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:Z1,opaque_fragment:J1,packing:Q1,premultiplied_alpha_fragment:t2,project_vertex:e2,dithering_fragment:n2,dithering_pars_fragment:i2,roughnessmap_fragment:s2,roughnessmap_pars_fragment:r2,shadowmap_pars_fragment:o2,shadowmap_pars_vertex:a2,shadowmap_vertex:l2,shadowmask_pars_fragment:c2,skinbase_vertex:h2,skinning_pars_vertex:u2,skinning_vertex:d2,skinnormal_vertex:f2,specularmap_fragment:p2,specularmap_pars_fragment:m2,tonemapping_fragment:g2,tonemapping_pars_fragment:_2,transmission_fragment:v2,transmission_pars_fragment:x2,uv_pars_fragment:y2,uv_pars_vertex:M2,uv_vertex:S2,worldpos_vertex:E2,background_vert:b2,background_frag:w2,backgroundCube_vert:T2,backgroundCube_frag:A2,cube_vert:C2,cube_frag:R2,depth_vert:P2,depth_frag:L2,distanceRGBA_vert:I2,distanceRGBA_frag:D2,equirect_vert:U2,equirect_frag:F2,linedashed_vert:N2,linedashed_frag:O2,meshbasic_vert:k2,meshbasic_frag:B2,meshlambert_vert:z2,meshlambert_frag:G2,meshmatcap_vert:V2,meshmatcap_frag:H2,meshnormal_vert:W2,meshnormal_frag:X2,meshphong_vert:q2,meshphong_frag:Y2,meshphysical_vert:j2,meshphysical_frag:$2,meshtoon_vert:K2,meshtoon_frag:Z2,points_vert:J2,points_frag:Q2,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},et={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},ei={basic:{uniforms:en([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:en([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:en([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:en([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:en([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:en([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:en([et.points,et.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:en([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:en([et.common,et.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:en([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:en([et.sprite,et.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:en([et.common,et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:en([et.lights,et.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};ei.physical={uniforms:en([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const na={r:0,b:0,g:0},cs=new Li,sv=new ye;function rv(e,t,n,i,s,r,o){const a=new jt(0);let l=r===!0?0:1,h,c,u=null,d=0,f=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?n:t).get(v)),v}function x(T){let v=!1;const _=g(T);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(T,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===Ga)?(c===void 0&&(c=new He(new Ao(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:gr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),cs.copy(v.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(cs)),c.material.toneMapped=Yt.getTransfer(_.colorSpace)!==ne,(u!==_||d!==_.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new He(new Cs(2,2),new Ce({name:"BackgroundMaterial",uniforms:gr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=Yt.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function p(T,v){T.getRGB(na,yp(e)),i.buffers.color.setClear(na.r,na.g,na.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:m}}function ov(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(y,P,O,N,H){let X=!1;const W=u(N,O,P);r!==W&&(r=W,h(r.object)),X=f(y,N,O,H),X&&g(y,N,O,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(y,P,O,N),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function h(y){return e.bindVertexArray(y)}function c(y){return e.deleteVertexArray(y)}function u(y,P,O){const N=O.wireframe===!0;let H=i[y.id];H===void 0&&(H={},i[y.id]=H);let X=H[P.id];X===void 0&&(X={},H[P.id]=X);let W=X[N];return W===void 0&&(W=d(l()),X[N]=W),W}function d(y){const P=[],O=[],N=[];for(let H=0;H<n;H++)P[H]=0,O[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,P,O,N){const H=r.attributes,X=P.attributes;let W=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){const ct=H[G];let bt=X[G];if(bt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),ct===void 0||ct.attribute!==bt||bt&&ct.data!==bt.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function g(y,P,O,N){const H={},X=P.attributes;let W=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){let ct=X[G];ct===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));const bt={};bt.attribute=ct,ct&&ct.data&&(bt.data=ct.data),H[G]=bt,W++}r.attributes=H,r.attributesNum=W,r.index=N}function x(){const y=r.newAttributes;for(let P=0,O=y.length;P<O;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const O=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;O[y]=1,N[y]===0&&(e.enableVertexAttribArray(y),N[y]=1),H[y]!==P&&(e.vertexAttribDivisor(y,P),H[y]=P)}function T(){const y=r.newAttributes,P=r.enabledAttributes;for(let O=0,N=P.length;O<N;O++)P[O]!==y[O]&&(e.disableVertexAttribArray(O),P[O]=0)}function v(y,P,O,N,H,X,W){W===!0?e.vertexAttribIPointer(y,P,O,H,X):e.vertexAttribPointer(y,P,O,N,H,X)}function _(y,P,O,N){x();const H=N.attributes,X=O.getAttributes(),W=P.defaultAttributeValues;for(const K in X){const G=X[K];if(G.location>=0){let it=H[K];if(it===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){const ct=it.normalized,bt=it.itemSize,kt=t.get(it);if(kt===void 0)continue;const se=kt.buffer,Y=kt.type,tt=kt.bytesPerElement,xt=Y===e.INT||Y===e.UNSIGNED_INT||it.gpuType===yh;if(it.isInterleavedBufferAttribute){const st=it.data,Rt=st.stride,It=it.offset;if(st.isInstancedInterleavedBuffer){for(let Bt=0;Bt<G.locationSize;Bt++)p(G.location+Bt,st.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);e.bindBuffer(e.ARRAY_BUFFER,se);for(let Bt=0;Bt<G.locationSize;Bt++)v(G.location+Bt,bt/G.locationSize,Y,ct,Rt*tt,(It+bt/G.locationSize*Bt)*tt,xt)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)p(G.location+st,it.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<G.locationSize;st++)m(G.location+st);e.bindBuffer(e.ARRAY_BUFFER,se);for(let st=0;st<G.locationSize;st++)v(G.location+st,bt/G.locationSize,Y,ct,bt*tt,bt/G.locationSize*st*tt,xt)}}else if(W!==void 0){const ct=W[K];if(ct!==void 0)switch(ct.length){case 2:e.vertexAttrib2fv(G.location,ct);break;case 3:e.vertexAttrib3fv(G.location,ct);break;case 4:e.vertexAttrib4fv(G.location,ct);break;default:e.vertexAttrib1fv(G.location,ct)}}}}T()}function R(){C();for(const y in i){const P=i[y];for(const O in P){const N=P[O];for(const H in N)c(N[H].object),delete N[H];delete P[O]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const O in P){const N=P[O];for(const H in N)c(N[H].object),delete N[H];delete P[O]}delete i[y.id]}function w(y){for(const P in i){const O=i[P];if(O[y.id]===void 0)continue;const N=O[y.id];for(const H in N)c(N[H].object),delete N[H];delete O[y.id]}}function C(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function av(e,t,n){let i;function s(h){i=h}function r(h,c){e.drawArrays(i,h,c),n.update(c,i,1)}function o(h,c,u){u!==0&&(e.drawArraysInstanced(i,h,c,u),n.update(c,i,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];n.update(f,i,1)}function l(h,c,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)o(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*d[x];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Nn&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ri&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ni&&!C)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:R,maxSamples:S}}function cv(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new Yi,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=c(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{const T=r?0:i,v=T*4;let _=p.clippingState||null;l.value=_,_=c(g,d,v,f);for(let R=0;R!==v;++R)_[R]=n[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function hv(e){let t=new WeakMap;function n(o,a){return a===mc?o.mapping=dr:a===gc&&(o.mapping=fr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===mc||a===gc)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new M_(l.height);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",s),n(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class wp extends Mp{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ir=4,ld=[.125,.215,.35,.446,.526,.582],ms=20,Ol=new wp,cd=new jt;let kl=null,Bl=0,zl=0,Gl=!1;const ds=(1+Math.sqrt(5))/2,$s=1/ds,hd=[new L(-ds,$s,0),new L(ds,$s,0),new L(-$s,0,ds),new L($s,0,ds),new L(0,ds,-$s),new L(0,ds,$s),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class ud{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){kl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,Bl,zl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===dr||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Pr,format:Nn,colorSpace:Lr,depthBuffer:!1},s=dd(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dd(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=dv(r,t,n)}return s}_compileMaterial(t){const n=new He(this._lodPlanes[0],t);this._renderer.compile(n,Ol)}_sceneToCubeUV(t,n,i,s){const a=new yn(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(cd),c.toneMapping=Ri,c.autoClear=!1;const f=new ho({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new He(new Ao,f);let x=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(cd),x=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));const v=this._cubeSize;ia(s,T*v,p>2?v:0,v,v),c.setRenderTarget(s),x&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=m}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===dr||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ia(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Ol)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hd[(s-r-1)%hd.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new He(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ms-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):ms;m>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);const p=[];let T=0;for(let w=0;w<ms;++w){const C=w/x,E=Math.exp(-C*C/2);p.push(E),w===0?T+=E:w<m&&(T+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const _=this._sizeLods[s],R=3*_*(s>v-ir?s-v+ir:0),S=4*(this._cubeSize-_);ia(n,R,S,3*_,2*_),l.setRenderTarget(n),l.render(u,Ol)}}function uv(e){const t=[],n=[],i=[];let s=e;const r=e-ir+1+ld.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let l=1/a;o>e-ir?l=ld[o-e+ir-1]:o===0&&(l=0),i.push(l);const h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let S=0;S<f;S++){const w=S%3*2/3-1,C=S>2?0:-1,E=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];T.set(E,x*g*S),v.set(d,m*g*S);const y=[S,S,S,S,S,S];_.set(y,p*g*S)}const R=new Ue;R.setAttribute("position",new ue(T,x)),R.setAttribute("uv",new ue(v,m)),R.setAttribute("faceIndex",new ue(_,p)),t.push(R),s>ir&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function dd(e,t,n){const i=new ts(e,t,n);return i.texture.mapping=Ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function dv(e,t,n){const i=new Float32Array(ms),s=new L(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function fd(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function pd(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function fv(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,h=l===mc||l===gc,c=l===dr||l===fr;if(h||c){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new ud(e)),u=h?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(n===null&&(n=new ud(e)),u=h?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){const l=a.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function pv(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&no("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mv(e,t,n,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],e.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],e.ARRAY_BUFFER)}}function h(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const T=f.array;x=f.version;for(let v=0,_=T.length;v<_;v+=3){const R=T[v+0],S=T[v+1],w=T[v+2];d.push(R,S,S,w,w,R)}}else if(g!==void 0){const T=g.array;x=g.version;for(let v=0,_=T.length/3-1;v<_;v+=3){const R=v+0,S=v+1,w=v+2;d.push(R,S,S,w,w,R)}}else return;const m=new(pp(d)?xp:vp)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function gv(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,r,d*o),n.update(f,i,1)}function h(d,f,g){g!==0&&(e.drawElementsInstanced(i,f,r,d*o,g),n.update(f,i,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];n.update(m,i,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function _v(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function vv(e,t,n){const i=new WeakMap,s=new Ae;function r(o,a,l){const h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let y=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,S=1;R>t.maxTextureSize&&(S=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*S*4*u),C=new gp(w,R,S,u);C.type=ni,C.needsUpdate=!0;const E=_*4;for(let P=0;P<u;P++){const O=p[P],N=T[P],H=v[P],X=R*S*4*P;for(let W=0;W<O.count;W++){const K=W*E;g===!0&&(s.fromBufferAttribute(O,W),w[X+K+0]=s.x,w[X+K+1]=s.y,w[X+K+2]=s.z,w[X+K+3]=0),x===!0&&(s.fromBufferAttribute(N,W),w[X+K+4]=s.x,w[X+K+5]=s.y,w[X+K+6]=s.z,w[X+K+7]=0),m===!0&&(s.fromBufferAttribute(H,W),w[X+K+8]=s.x,w[X+K+9]=s.y,w[X+K+10]=s.z,w[X+K+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new zt(R,S)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function xv(e,t,n,i){let s=new WeakMap;function r(l){const h=i.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}class Tp extends We{constructor(t,n,i,s,r,o,a,l,h,c=or){if(c!==or&&c!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===or&&(i=As),i===void 0&&c===mr&&(i=pr),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Ap=new We,md=new Tp(1,1),Cp=new gp,Rp=new r_,Pp=new Sp,gd=[],_d=[],vd=new Float32Array(16),xd=new Float32Array(9),yd=new Float32Array(4);function Ur(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Oe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function ke(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Xa(e,t){let n=_d[t];n===void 0&&(n=new Int32Array(t),_d[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function yv(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Mv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2fv(this.addr,t),ke(n,t)}}function Sv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Oe(n,t))return;e.uniform3fv(this.addr,t),ke(n,t)}}function Ev(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4fv(this.addr,t),ke(n,t)}}function bv(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ke(n,t)}else{if(Oe(n,i))return;yd.set(i),e.uniformMatrix2fv(this.addr,!1,yd),ke(n,i)}}function wv(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ke(n,t)}else{if(Oe(n,i))return;xd.set(i),e.uniformMatrix3fv(this.addr,!1,xd),ke(n,i)}}function Tv(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ke(n,t)}else{if(Oe(n,i))return;vd.set(i),e.uniformMatrix4fv(this.addr,!1,vd),ke(n,i)}}function Av(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2iv(this.addr,t),ke(n,t)}}function Rv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3iv(this.addr,t),ke(n,t)}}function Pv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4iv(this.addr,t),ke(n,t)}}function Lv(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Iv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2uiv(this.addr,t),ke(n,t)}}function Dv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3uiv(this.addr,t),ke(n,t)}}function Uv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4uiv(this.addr,t),ke(n,t)}}function Fv(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(md.compareFunction=fp,r=md):r=Ap,n.setTexture2D(t||r,s)}function Nv(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Rp,s)}function Ov(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Pp,s)}function kv(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Cp,s)}function Bv(e){switch(e){case 5126:return yv;case 35664:return Mv;case 35665:return Sv;case 35666:return Ev;case 35674:return bv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Iv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}function zv(e,t){e.uniform1fv(this.addr,t)}function Gv(e,t){const n=Ur(t,this.size,2);e.uniform2fv(this.addr,n)}function Vv(e,t){const n=Ur(t,this.size,3);e.uniform3fv(this.addr,n)}function Hv(e,t){const n=Ur(t,this.size,4);e.uniform4fv(this.addr,n)}function Wv(e,t){const n=Ur(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Xv(e,t){const n=Ur(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qv(e,t){const n=Ur(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Yv(e,t){e.uniform1iv(this.addr,t)}function jv(e,t){e.uniform2iv(this.addr,t)}function $v(e,t){e.uniform3iv(this.addr,t)}function Kv(e,t){e.uniform4iv(this.addr,t)}function Zv(e,t){e.uniform1uiv(this.addr,t)}function Jv(e,t){e.uniform2uiv(this.addr,t)}function Qv(e,t){e.uniform3uiv(this.addr,t)}function tx(e,t){e.uniform4uiv(this.addr,t)}function ex(e,t,n){const i=this.cache,s=t.length,r=Xa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Ap,r[o])}function nx(e,t,n){const i=this.cache,s=t.length,r=Xa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Rp,r[o])}function ix(e,t,n){const i=this.cache,s=t.length,r=Xa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Pp,r[o])}function sx(e,t,n){const i=this.cache,s=t.length,r=Xa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Cp,r[o])}function rx(e){switch(e){case 5126:return zv;case 35664:return Gv;case 35665:return Vv;case 35666:return Hv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return jv;case 35668:case 35672:return $v;case 35669:case 35673:return Kv;case 5125:return Zv;case 36294:return Jv;case 36295:return Qv;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}class ox{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Bv(n.type)}}class ax{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=rx(n.type)}}class lx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function Md(e,t){e.seq.push(t),e.map[t.id]=t}function cx(e,t,n){const i=e.name,s=i.length;for(Vl.lastIndex=0;;){const r=Vl.exec(i),o=Vl.lastIndex;let a=r[1];const l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Md(n,h===void 0?new ox(a,e,t):new ax(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new lx(a),Md(n,u)),n=u}}}class ba{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);cx(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function Sd(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const hx=37297;let ux=0;function dx(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Ed=new Ft;function fx(e){Yt._getMatrix(Ed,Yt.workingColorSpace,e);const t=`mat3( ${Ed.elements.map(n=>n.toFixed(4))} )`;switch(Yt.getTransfer(e)){case Va:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function bd(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+dx(e.getShaderSource(t),o)}else return s}function px(e,t){const n=fx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function mx(e,t){let n;switch(t){case mg:n="Linear";break;case gg:n="Reinhard";break;case _g:n="Cineon";break;case vg:n="ACESFilmic";break;case yg:n="AgX";break;case Mg:n="Neutral";break;case xg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const sa=new L;function gx(){Yt.getLuminanceCoefficients(sa);const e=sa.x.toFixed(4),t=sa.y.toFixed(4),n=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function vx(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function xx(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function io(e){return e!==""}function wd(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Td(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(e){return e.replace(yx,Sx)}const Mx=new Map;function Sx(e,t){let n=Ot[t];if(n===void 0){const i=Mx.get(t);if(i!==void 0)n=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xc(n)}const Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(e){return e.replace(Ex,bx)}function bx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wx(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===tp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===j0?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case dr:case fr:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case fr:t="ENVMAP_MODE_REFRACTION";break}return t}function Cx(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ep:t="ENVMAP_BLENDING_MULTIPLY";break;case fg:t="ENVMAP_BLENDING_MIX";break;case pg:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Px(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=wx(n),h=Tx(n),c=Ax(n),u=Cx(n),d=Rx(n),f=_x(n),g=vx(r),x=s.createProgram();let m,p,T=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(io).join(`
`),p.length>0&&(p+=`
`)):(m=[Cd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[Cd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ri?"#define TONE_MAPPING":"",n.toneMapping!==Ri?Ot.tonemapping_pars_fragment:"",n.toneMapping!==Ri?mx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,px("linearToOutputTexel",n.outputColorSpace),gx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(io).join(`
`)),o=Xc(o),o=wd(o,n),o=Td(o,n),a=Xc(a),a=wd(a,n),a=Td(a,n),o=Ad(o),a=Ad(a),n.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===wi?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===wi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=T+m+o,_=T+p+a,R=Sd(s,s.VERTEX_SHADER,v),S=Sd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,S),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(P){if(e.debug.checkShaderErrors){const O=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(R).trim(),H=s.getShaderInfoLog(S).trim();let X=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,R,S);else{const K=bd(s,R,"vertex"),G=bd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+K+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||H==="")&&(W=!1);W&&(P.diagnostics={runnable:X,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(R),s.deleteShader(S),C=new ba(s,x),E=xx(s,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,hx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=S,this}let Lx=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Dx(t),n.set(t,i)),i}}class Dx{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}}function Ux(e,t,n,i,s,r,o){const a=new Ah,l=new Ix,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return h.add(E),E===0?"uv":`uv${E}`}function m(E,y,P,O,N){const H=O.fog,X=N.geometry,W=E.isMeshStandardMaterial?O.environment:null,K=(E.isMeshStandardMaterial?n:t).get(E.envMap||W),G=K&&K.mapping===Ga?K.image.height:null,it=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,bt=ct!==void 0?ct.length:0;let kt=0;X.morphAttributes.position!==void 0&&(kt=1),X.morphAttributes.normal!==void 0&&(kt=2),X.morphAttributes.color!==void 0&&(kt=3);let se,Y,tt,xt;if(it){const ee=ei[it];se=ee.vertexShader,Y=ee.fragmentShader}else se=E.vertexShader,Y=E.fragmentShader,l.update(E),tt=l.getVertexShaderID(E),xt=l.getFragmentShaderID(E);const st=e.getRenderTarget(),Rt=e.state.buffers.depth.getReversed(),It=N.isInstancedMesh===!0,Bt=N.isBatchedMesh===!0,ge=!!E.map,Xt=!!E.matcap,we=!!K,F=!!E.aoMap,Rn=!!E.lightMap,Gt=!!E.bumpMap,Vt=!!E.normalMap,At=!!E.displacementMap,le=!!E.emissiveMap,Tt=!!E.metalnessMap,A=!!E.roughnessMap,M=E.anisotropy>0,k=E.clearcoat>0,j=E.dispersion>0,Z=E.iridescence>0,q=E.sheen>0,Mt=E.transmission>0,rt=M&&!!E.anisotropyMap,ht=k&&!!E.clearcoatMap,qt=k&&!!E.clearcoatNormalMap,J=k&&!!E.clearcoatRoughnessMap,dt=Z&&!!E.iridescenceMap,Ct=Z&&!!E.iridescenceThicknessMap,Pt=q&&!!E.sheenColorMap,ft=q&&!!E.sheenRoughnessMap,Ht=!!E.specularMap,Nt=!!E.specularColorMap,oe=!!E.specularIntensityMap,I=Mt&&!!E.transmissionMap,nt=Mt&&!!E.thicknessMap,V=!!E.gradientMap,$=!!E.alphaMap,lt=E.alphaTest>0,ot=!!E.alphaHash,Dt=!!E.extensions;let Se=Ri;E.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Se=e.toneMapping);const qe={shaderID:it,shaderType:E.type,shaderName:E.name,vertexShader:se,fragmentShader:Y,defines:E.defines,customVertexShaderID:tt,customFragmentShaderID:xt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&N._colorsTexture!==null,instancing:It,instancingColor:It&&N.instanceColor!==null,instancingMorph:It&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?e.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Lr,alphaToCoverage:!!E.alphaToCoverage,map:ge,matcap:Xt,envMap:we,envMapMode:we&&K.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Rn,bumpMap:Gt,normalMap:Vt,displacementMap:d&&At,emissiveMap:le,normalMapObjectSpace:Vt&&E.normalMapType===Tg,normalMapTangentSpace:Vt&&E.normalMapType===wg,metalnessMap:Tt,roughnessMap:A,anisotropy:M,anisotropyMap:rt,clearcoat:k,clearcoatMap:ht,clearcoatNormalMap:qt,clearcoatRoughnessMap:J,dispersion:j,iridescence:Z,iridescenceMap:dt,iridescenceThicknessMap:Ct,sheen:q,sheenColorMap:Pt,sheenRoughnessMap:ft,specularMap:Ht,specularColorMap:Nt,specularIntensityMap:oe,transmission:Mt,transmissionMap:I,thicknessMap:nt,gradientMap:V,opaque:E.transparent===!1&&E.blending===rr&&E.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:ot,combine:E.combine,mapUv:ge&&x(E.map.channel),aoMapUv:F&&x(E.aoMap.channel),lightMapUv:Rn&&x(E.lightMap.channel),bumpMapUv:Gt&&x(E.bumpMap.channel),normalMapUv:Vt&&x(E.normalMap.channel),displacementMapUv:At&&x(E.displacementMap.channel),emissiveMapUv:le&&x(E.emissiveMap.channel),metalnessMapUv:Tt&&x(E.metalnessMap.channel),roughnessMapUv:A&&x(E.roughnessMap.channel),anisotropyMapUv:rt&&x(E.anisotropyMap.channel),clearcoatMapUv:ht&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(E.sheenRoughnessMap.channel),specularMapUv:Ht&&x(E.specularMap.channel),specularColorMapUv:Nt&&x(E.specularColorMap.channel),specularIntensityMapUv:oe&&x(E.specularIntensityMap.channel),transmissionMapUv:I&&x(E.transmissionMap.channel),thicknessMapUv:nt&&x(E.thicknessMap.channel),alphaMapUv:$&&x(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Vt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(ge||$),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:kt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,decodeVideoTexture:ge&&E.map.isVideoTexture===!0&&Yt.getTransfer(E.map.colorSpace)===ne,decodeVideoTextureEmissive:le&&E.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(E.emissiveMap.colorSpace)===ne,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Fn,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Dt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&E.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return qe.vertexUv1s=h.has(1),qe.vertexUv2s=h.has(2),qe.vertexUv3s=h.has(3),h.clear(),qe}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)y.push(P),y.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(T(y,E),v(y,E),y.push(e.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function T(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function v(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){const y=g[E.type];let P;if(y){const O=ei[y];P=__.clone(O.uniforms)}else P=E.uniforms;return P}function R(E,y){let P;for(let O=0,N=c.length;O<N;O++){const H=c[O];if(H.cacheKey===y){P=H,++P.usedTimes;break}}return P===void 0&&(P=new Px(e,y,E,r),c.push(P)),P}function S(E){if(--E.usedTimes===0){const y=c.indexOf(E);c[y]=c[c.length-1],c.pop(),E.destroy()}}function w(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:C}}function Fx(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Nx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Rd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Pd(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function h(u,d){n.length>1&&n.sort(u||Nx),i.length>1&&i.sort(d||Rd),s.length>1&&s.sort(d||Rd)}function c(){for(let u=t,d=e.length;u<d;u++){const f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Ox(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new Pd,e.set(i,[o])):s>=r.length?(o=new Pd,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function kx(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new L,color:new jt};break;case"SpotLight":n={position:new L,direction:new L,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function Bx(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let zx=0;function Gx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Vx(e){const t=new kx,n=Bx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);const s=new L,r=new ye,o=new ye;function a(h){let c=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,v=0,_=0,R=0,S=0,w=0;h.sort(Gx);for(let E=0,y=h.length;E<y;E++){const P=h[E],O=P.color,N=P.intensity,H=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=O.r*N,u+=O.g*N,d+=O.b*N;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],N);w++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,G=n.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=P.shadow.matrix,T++}i.directional[f]=W,f++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(O).multiplyScalar(N),W.distance=H,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[x]=W;const K=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,K.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[x]=K.matrix,P.castShadow){const G=n.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=X,_++}x++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(O).multiplyScalar(N),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const K=P.shadow,G=n.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=W,g++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(N),W.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[p]=W,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==T||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==R||C.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+R-S,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=T,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=R,C.numLightProbes=w,i.version=zx++)}function l(h,c){let u=0,d=0,f=0,g=0,x=0;const m=c.matrixWorldInverse;for(let p=0,T=h.length;p<T;p++){const v=h[p];if(v.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Ld(e){const t=new Vx(e),n=[],i=[];function s(c){h.camera=c,n.length=0,i.length=0}function r(c){n.push(c)}function o(c){i.push(c)}function a(){t.setup(n)}function l(c){t.setupView(n,c)}const h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Hx(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ld(e),t.set(s,[a])):r>=o.length?(a=new Ld(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class Wx extends To{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xx extends To{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function jx(e,t,n){let i=new Ep;const s=new zt,r=new zt,o=new Ae,a=new Wx({depthPacking:bg}),l=new Xx,h={},c=n.maxTextureSize,u={[Qi]:un,[un]:Qi,[Fn]:Fn},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tp;let p=this.type;this.render=function(S,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const E=e.getRenderTarget(),y=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Zi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=p!==Mi&&this.type===Mi,H=p===Mi&&this.type!==Mi;for(let X=0,W=S.length;X<W;X++){const K=S[X],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||N===!0||H===!0){const bt=this.type!==Mi?{minFilter:Mn,magFilter:Mn}:{};G.map!==null&&G.map.dispose(),G.map=new ts(s.x,s.y,bt),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();const ct=G.getViewportCount();for(let bt=0;bt<ct;bt++){const kt=G.getViewport(bt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),O.viewport(o),G.updateMatrices(K,bt),i=G.getFrustum(),_(w,C,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Mi&&T(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(E,y,P)};function T(S,w){const C=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ts(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(w,null,C,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(w,null,C,f,x,null)}function v(S,w,C,E){let y=null;const P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?l:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const O=y.uuid,N=w.uuid;let H=h[O];H===void 0&&(H={},h[O]=H);let X=H[N];X===void 0&&(X=y.clone(),H[N]=X,w.addEventListener("dispose",R)),y=X}if(y.visible=w.visible,y.wireframe=w.wireframe,E===Mi?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=e.properties.get(y);O.light=C}return y}function _(S,w,C,E,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Mi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const N=t.update(S),H=S.material;if(Array.isArray(H)){const X=N.groups;for(let W=0,K=X.length;W<K;W++){const G=X[W],it=H[G.materialIndex];if(it&&it.visible){const ct=v(S,it,E,y);S.onBeforeShadow(e,S,w,C,N,ct,G),e.renderBufferDirect(C,null,N,ct,S,G),S.onAfterShadow(e,S,w,C,N,ct,G)}}}else if(H.visible){const X=v(S,H,E,y);S.onBeforeShadow(e,S,w,C,N,X,null),e.renderBufferDirect(C,null,N,X,S,null),S.onAfterShadow(e,S,w,C,N,X,null)}}const O=S.children;for(let N=0,H=O.length;N<H;N++)_(O[N],w,C,E,y)}function R(S){S.target.removeEventListener("dispose",R);for(const C in h){const E=h[C],y=S.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const $x={[lc]:cc,[hc]:fc,[uc]:pc,[ur]:dc,[cc]:lc,[fc]:hc,[pc]:uc,[dc]:ur};function Kx(e,t){function n(){let I=!1;const nt=new Ae;let V=null;const $=new Ae(0,0,0,0);return{setMask:function(lt){V!==lt&&!I&&(e.colorMask(lt,lt,lt,lt),V=lt)},setLocked:function(lt){I=lt},setClear:function(lt,ot,Dt,Se,qe){qe===!0&&(lt*=Se,ot*=Se,Dt*=Se),nt.set(lt,ot,Dt,Se),$.equals(nt)===!1&&(e.clearColor(lt,ot,Dt,Se),$.copy(nt))},reset:function(){I=!1,V=null,$.set(-1,0,0,0)}}}function i(){let I=!1,nt=!1,V=null,$=null,lt=null;return{setReversed:function(ot){if(nt!==ot){const Dt=t.get("EXT_clip_control");nt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const Se=lt;lt=null,this.setClear(Se)}nt=ot},getReversed:function(){return nt},setTest:function(ot){ot?st(e.DEPTH_TEST):Rt(e.DEPTH_TEST)},setMask:function(ot){V!==ot&&!I&&(e.depthMask(ot),V=ot)},setFunc:function(ot){if(nt&&(ot=$x[ot]),$!==ot){switch(ot){case lc:e.depthFunc(e.NEVER);break;case cc:e.depthFunc(e.ALWAYS);break;case hc:e.depthFunc(e.LESS);break;case ur:e.depthFunc(e.LEQUAL);break;case uc:e.depthFunc(e.EQUAL);break;case dc:e.depthFunc(e.GEQUAL);break;case fc:e.depthFunc(e.GREATER);break;case pc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$=ot}},setLocked:function(ot){I=ot},setClear:function(ot){lt!==ot&&(nt&&(ot=1-ot),e.clearDepth(ot),lt=ot)},reset:function(){I=!1,V=null,$=null,lt=null,nt=!1}}}function s(){let I=!1,nt=null,V=null,$=null,lt=null,ot=null,Dt=null,Se=null,qe=null;return{setTest:function(ee){I||(ee?st(e.STENCIL_TEST):Rt(e.STENCIL_TEST))},setMask:function(ee){nt!==ee&&!I&&(e.stencilMask(ee),nt=ee)},setFunc:function(ee,zn,di){(V!==ee||$!==zn||lt!==di)&&(e.stencilFunc(ee,zn,di),V=ee,$=zn,lt=di)},setOp:function(ee,zn,di){(ot!==ee||Dt!==zn||Se!==di)&&(e.stencilOp(ee,zn,di),ot=ee,Dt=zn,Se=di)},setLocked:function(ee){I=ee},setClear:function(ee){qe!==ee&&(e.clearStencil(ee),qe=ee)},reset:function(){I=!1,nt=null,V=null,$=null,lt=null,ot=null,Dt=null,Se=null,qe=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,v=null,_=null,R=null,S=null,w=new jt(0,0,0),C=0,E=!1,y=null,P=null,O=null,N=null,H=null;const X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=K>=2);let it=null,ct={};const bt=e.getParameter(e.SCISSOR_BOX),kt=e.getParameter(e.VIEWPORT),se=new Ae().fromArray(bt),Y=new Ae().fromArray(kt);function tt(I,nt,V,$){const lt=new Uint8Array(4),ot=e.createTexture();e.bindTexture(I,ot),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<V;Dt++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(nt,0,e.RGBA,1,1,$,0,e.RGBA,e.UNSIGNED_BYTE,lt):e.texImage2D(nt+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,lt);return ot}const xt={};xt[e.TEXTURE_2D]=tt(e.TEXTURE_2D,e.TEXTURE_2D,1),xt[e.TEXTURE_CUBE_MAP]=tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[e.TEXTURE_2D_ARRAY]=tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),xt[e.TEXTURE_3D]=tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(e.DEPTH_TEST),o.setFunc(ur),Gt(!1),Vt(Nu),st(e.CULL_FACE),F(Zi);function st(I){c[I]!==!0&&(e.enable(I),c[I]=!0)}function Rt(I){c[I]!==!1&&(e.disable(I),c[I]=!1)}function It(I,nt){return u[I]!==nt?(e.bindFramebuffer(I,nt),u[I]=nt,I===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=nt),I===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=nt),!0):!1}function Bt(I,nt){let V=f,$=!1;if(I){V=d.get(nt),V===void 0&&(V=[],d.set(nt,V));const lt=I.textures;if(V.length!==lt.length||V[0]!==e.COLOR_ATTACHMENT0){for(let ot=0,Dt=lt.length;ot<Dt;ot++)V[ot]=e.COLOR_ATTACHMENT0+ot;V.length=lt.length,$=!0}}else V[0]!==e.BACK&&(V[0]=e.BACK,$=!0);$&&e.drawBuffers(V)}function ge(I){return g!==I?(e.useProgram(I),g=I,!0):!1}const Xt={[ps]:e.FUNC_ADD,[K0]:e.FUNC_SUBTRACT,[Z0]:e.FUNC_REVERSE_SUBTRACT};Xt[J0]=e.MIN,Xt[Q0]=e.MAX;const we={[tg]:e.ZERO,[eg]:e.ONE,[ng]:e.SRC_COLOR,[oc]:e.SRC_ALPHA,[lg]:e.SRC_ALPHA_SATURATE,[og]:e.DST_COLOR,[sg]:e.DST_ALPHA,[ig]:e.ONE_MINUS_SRC_COLOR,[ac]:e.ONE_MINUS_SRC_ALPHA,[ag]:e.ONE_MINUS_DST_COLOR,[rg]:e.ONE_MINUS_DST_ALPHA,[cg]:e.CONSTANT_COLOR,[hg]:e.ONE_MINUS_CONSTANT_COLOR,[ug]:e.CONSTANT_ALPHA,[dg]:e.ONE_MINUS_CONSTANT_ALPHA};function F(I,nt,V,$,lt,ot,Dt,Se,qe,ee){if(I===Zi){x===!0&&(Rt(e.BLEND),x=!1);return}if(x===!1&&(st(e.BLEND),x=!0),I!==$0){if(I!==m||ee!==E){if((p!==ps||_!==ps)&&(e.blendEquation(e.FUNC_ADD),p=ps,_=ps),ee)switch(I){case rr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ci:e.blendFunc(e.ONE,e.ONE);break;case Ou:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ku:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case rr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ci:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ou:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ku:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,v=null,R=null,S=null,w.set(0,0,0),C=0,m=I,E=ee}return}lt=lt||nt,ot=ot||V,Dt=Dt||$,(nt!==p||lt!==_)&&(e.blendEquationSeparate(Xt[nt],Xt[lt]),p=nt,_=lt),(V!==T||$!==v||ot!==R||Dt!==S)&&(e.blendFuncSeparate(we[V],we[$],we[ot],we[Dt]),T=V,v=$,R=ot,S=Dt),(Se.equals(w)===!1||qe!==C)&&(e.blendColor(Se.r,Se.g,Se.b,qe),w.copy(Se),C=qe),m=I,E=!1}function Rn(I,nt){I.side===Fn?Rt(e.CULL_FACE):st(e.CULL_FACE);let V=I.side===un;nt&&(V=!V),Gt(V),I.blending===rr&&I.transparent===!1?F(Zi):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const $=I.stencilWrite;a.setTest($),$&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),le(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(e.SAMPLE_ALPHA_TO_COVERAGE):Rt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(I){y!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),y=I)}function Vt(I){I!==q0?(st(e.CULL_FACE),I!==P&&(I===Nu?e.cullFace(e.BACK):I===Y0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Rt(e.CULL_FACE),P=I}function At(I){I!==O&&(W&&e.lineWidth(I),O=I)}function le(I,nt,V){I?(st(e.POLYGON_OFFSET_FILL),(N!==nt||H!==V)&&(e.polygonOffset(nt,V),N=nt,H=V)):Rt(e.POLYGON_OFFSET_FILL)}function Tt(I){I?st(e.SCISSOR_TEST):Rt(e.SCISSOR_TEST)}function A(I){I===void 0&&(I=e.TEXTURE0+X-1),it!==I&&(e.activeTexture(I),it=I)}function M(I,nt,V){V===void 0&&(it===null?V=e.TEXTURE0+X-1:V=it);let $=ct[V];$===void 0&&($={type:void 0,texture:void 0},ct[V]=$),($.type!==I||$.texture!==nt)&&(it!==V&&(e.activeTexture(V),it=V),e.bindTexture(I,nt||xt[I]),$.type=I,$.texture=nt)}function k(){const I=ct[it];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{e.compressedTexImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{e.compressedTexImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{e.texSubImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{e.texSubImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function qt(){try{e.texStorage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{e.texStorage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{e.texImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{e.texImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(I){se.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),se.copy(I))}function ft(I){Y.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function Ht(I,nt){let V=h.get(nt);V===void 0&&(V=new WeakMap,h.set(nt,V));let $=V.get(I);$===void 0&&($=e.getUniformBlockIndex(nt,I.name),V.set(I,$))}function Nt(I,nt){const $=h.get(nt).get(I);l.get(nt)!==$&&(e.uniformBlockBinding(nt,$,I.__bindingPointIndex),l.set(nt,$))}function oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},it=null,ct={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,v=null,_=null,R=null,S=null,w=new jt(0,0,0),C=0,E=!1,y=null,P=null,O=null,N=null,H=null,se.set(0,0,e.canvas.width,e.canvas.height),Y.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Rt,bindFramebuffer:It,drawBuffers:Bt,useProgram:ge,setBlending:F,setMaterial:Rn,setFlipSided:Gt,setCullFace:Vt,setLineWidth:At,setPolygonOffset:le,setScissorTest:Tt,activeTexture:A,bindTexture:M,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:dt,texImage3D:Ct,updateUBOMapping:Ht,uniformBlockBinding:Nt,texStorage2D:qt,texStorage3D:J,texSubImage2D:q,texSubImage3D:Mt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:Pt,viewport:ft,reset:oe}}function Id(e,t,n,i){const s=Zx(i);switch(n){case op:return e*t;case lp:return e*t;case cp:return e*t*2;case hp:return e*t/s.components*s.byteLength;case Eh:return e*t/s.components*s.byteLength;case up:return e*t*2/s.components*s.byteLength;case bh:return e*t*2/s.components*s.byteLength;case ap:return e*t*3/s.components*s.byteLength;case Nn:return e*t*4/s.components*s.byteLength;case wh:return e*t*4/s.components*s.byteLength;case xa:case ya:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yc:case Sc:return Math.max(e,16)*Math.max(t,8)/4;case xc:case Mc:return Math.max(e,8)*Math.max(t,8)/2;case Ec:case bc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ea:case zc:case Gc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dp:case Vc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Hc:case Wc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Zx(e){switch(e){case ri:case ip:return{byteLength:1,components:1};case _o:case sp:case Pr:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case As:case yh:case ni:return{byteLength:4,components:1};case rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function Jx(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):Pa("canvas")}function x(A,M,k){let j=1;const Z=Tt(A);if((Z.width>k||Z.height>k)&&(j=k/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const q=Math.floor(j*Z.width),Mt=Math.floor(j*Z.height);u===void 0&&(u=g(q,Mt));const rt=M?g(q,Mt):u;return rt.width=q,rt.height=Mt,rt.getContext("2d").drawImage(A,0,0,q,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+Mt+")."),rt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){e.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(A,M,k,j,Z=!1){if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=M;if(M===e.RED&&(k===e.FLOAT&&(q=e.R32F),k===e.HALF_FLOAT&&(q=e.R16F),k===e.UNSIGNED_BYTE&&(q=e.R8)),M===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(q=e.R8UI),k===e.UNSIGNED_SHORT&&(q=e.R16UI),k===e.UNSIGNED_INT&&(q=e.R32UI),k===e.BYTE&&(q=e.R8I),k===e.SHORT&&(q=e.R16I),k===e.INT&&(q=e.R32I)),M===e.RG&&(k===e.FLOAT&&(q=e.RG32F),k===e.HALF_FLOAT&&(q=e.RG16F),k===e.UNSIGNED_BYTE&&(q=e.RG8)),M===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(q=e.RG8UI),k===e.UNSIGNED_SHORT&&(q=e.RG16UI),k===e.UNSIGNED_INT&&(q=e.RG32UI),k===e.BYTE&&(q=e.RG8I),k===e.SHORT&&(q=e.RG16I),k===e.INT&&(q=e.RG32I)),M===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(q=e.RGB8UI),k===e.UNSIGNED_SHORT&&(q=e.RGB16UI),k===e.UNSIGNED_INT&&(q=e.RGB32UI),k===e.BYTE&&(q=e.RGB8I),k===e.SHORT&&(q=e.RGB16I),k===e.INT&&(q=e.RGB32I)),M===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),k===e.UNSIGNED_INT&&(q=e.RGBA32UI),k===e.BYTE&&(q=e.RGBA8I),k===e.SHORT&&(q=e.RGBA16I),k===e.INT&&(q=e.RGBA32I)),M===e.RGB&&k===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),M===e.RGBA){const Mt=Z?Va:Yt.getTransfer(j);k===e.FLOAT&&(q=e.RGBA32F),k===e.HALF_FLOAT&&(q=e.RGBA16F),k===e.UNSIGNED_BYTE&&(q=Mt===ne?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(A,M){let k;return A?M===null||M===As||M===pr?k=e.DEPTH24_STENCIL8:M===ni?k=e.DEPTH32F_STENCIL8:M===_o&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===As||M===pr?k=e.DEPTH_COMPONENT24:M===ni?k=e.DEPTH_COMPONENT32F:M===_o&&(k=e.DEPTH_COMPONENT16),k}function R(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Mn&&A.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function S(A){const M=A.target;M.removeEventListener("dispose",S),C(M),M.isVideoTexture&&c.delete(M)}function w(A){const M=A.target;M.removeEventListener("dispose",w),y(M)}function C(A){const M=i.get(A);if(M.__webglInit===void 0)return;const k=A.source,j=d.get(k);if(j){const Z=j[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(A),Object.keys(j).length===0&&d.delete(k)}i.remove(A)}function E(A){const M=i.get(A);e.deleteTexture(M.__webglTexture);const k=A.source,j=d.get(k);delete j[M.__cacheKey],o.memory.textures--}function y(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let Z=0;Z<M.__webglFramebuffer[j].length;Z++)e.deleteFramebuffer(M.__webglFramebuffer[j][Z]);else e.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)e.deleteFramebuffer(M.__webglFramebuffer[j]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=A.textures;for(let j=0,Z=k.length;j<Z;j++){const q=i.get(k[j]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(k[j])}i.remove(A)}let P=0;function O(){P=0}function N(){const A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function H(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function X(A,M){const k=i.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,A,M);return}}n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+M)}function W(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){Y(k,A,M);return}n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+M)}function K(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){Y(k,A,M);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+M)}function G(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){tt(k,A,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+M)}const it={[_c]:e.REPEAT,[Ei]:e.CLAMP_TO_EDGE,[vc]:e.MIRRORED_REPEAT},ct={[Mn]:e.NEAREST,[Sg]:e.NEAREST_MIPMAP_NEAREST,[ko]:e.NEAREST_MIPMAP_LINEAR,[hn]:e.LINEAR,[gl]:e.LINEAR_MIPMAP_NEAREST,[bi]:e.LINEAR_MIPMAP_LINEAR},bt={[Ag]:e.NEVER,[Dg]:e.ALWAYS,[Cg]:e.LESS,[fp]:e.LEQUAL,[Rg]:e.EQUAL,[Ig]:e.GEQUAL,[Pg]:e.GREATER,[Lg]:e.NOTEQUAL};function kt(A,M){if(M.type===ni&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===hn||M.magFilter===gl||M.magFilter===ko||M.magFilter===bi||M.minFilter===hn||M.minFilter===gl||M.minFilter===ko||M.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,it[M.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,it[M.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,it[M.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,ct[M.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,ct[M.minFilter]),M.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Mn||M.minFilter!==ko&&M.minFilter!==bi||M.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function se(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",S));const j=M.source;let Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));const q=H(M);if(q!==A.__cacheKey){Z[q]===void 0&&(Z[q]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Z[q].usedTimes++;const Mt=Z[A.__cacheKey];Mt!==void 0&&(Z[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(M)),A.__cacheKey=q,A.__webglTexture=Z[q].texture}return k}function Y(A,M,k){let j=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=e.TEXTURE_3D);const Z=se(A,M),q=M.source;n.bindTexture(j,A.__webglTexture,e.TEXTURE0+k);const Mt=i.get(q);if(q.version!==Mt.__version||Z===!0){n.activeTexture(e.TEXTURE0+k);const rt=Yt.getPrimaries(Yt.workingColorSpace),ht=M.colorSpace===$i?null:Yt.getPrimaries(M.colorSpace),qt=M.colorSpace===$i||rt===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let J=x(M.image,!1,s.maxTextureSize);J=le(M,J);const dt=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type);let Pt=v(M.internalFormat,dt,Ct,M.colorSpace,M.isVideoTexture);kt(j,M);let ft;const Ht=M.mipmaps,Nt=M.isVideoTexture!==!0,oe=Mt.__version===void 0||Z===!0,I=q.dataReady,nt=R(M,J);if(M.isDepthTexture)Pt=_(M.format===mr,M.type),oe&&(Nt?n.texStorage2D(e.TEXTURE_2D,1,Pt,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,Pt,J.width,J.height,0,dt,Ct,null));else if(M.isDataTexture)if(Ht.length>0){Nt&&oe&&n.texStorage2D(e.TEXTURE_2D,nt,Pt,Ht[0].width,Ht[0].height);for(let V=0,$=Ht.length;V<$;V++)ft=Ht[V],Nt?I&&n.texSubImage2D(e.TEXTURE_2D,V,0,0,ft.width,ft.height,dt,Ct,ft.data):n.texImage2D(e.TEXTURE_2D,V,Pt,ft.width,ft.height,0,dt,Ct,ft.data);M.generateMipmaps=!1}else Nt?(oe&&n.texStorage2D(e.TEXTURE_2D,nt,Pt,J.width,J.height),I&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,J.width,J.height,dt,Ct,J.data)):n.texImage2D(e.TEXTURE_2D,0,Pt,J.width,J.height,0,dt,Ct,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Nt&&oe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,nt,Pt,Ht[0].width,Ht[0].height,J.depth);for(let V=0,$=Ht.length;V<$;V++)if(ft=Ht[V],M.format!==Nn)if(dt!==null)if(Nt){if(I)if(M.layerUpdates.size>0){const lt=Id(ft.width,ft.height,M.format,M.type);for(const ot of M.layerUpdates){const Dt=ft.data.subarray(ot*lt/ft.data.BYTES_PER_ELEMENT,(ot+1)*lt/ft.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,V,0,0,ot,ft.width,ft.height,1,dt,Dt)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,V,0,0,0,ft.width,ft.height,J.depth,dt,ft.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,V,Pt,ft.width,ft.height,J.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?I&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,V,0,0,0,ft.width,ft.height,J.depth,dt,Ct,ft.data):n.texImage3D(e.TEXTURE_2D_ARRAY,V,Pt,ft.width,ft.height,J.depth,0,dt,Ct,ft.data)}else{Nt&&oe&&n.texStorage2D(e.TEXTURE_2D,nt,Pt,Ht[0].width,Ht[0].height);for(let V=0,$=Ht.length;V<$;V++)ft=Ht[V],M.format!==Nn?dt!==null?Nt?I&&n.compressedTexSubImage2D(e.TEXTURE_2D,V,0,0,ft.width,ft.height,dt,ft.data):n.compressedTexImage2D(e.TEXTURE_2D,V,Pt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?I&&n.texSubImage2D(e.TEXTURE_2D,V,0,0,ft.width,ft.height,dt,Ct,ft.data):n.texImage2D(e.TEXTURE_2D,V,Pt,ft.width,ft.height,0,dt,Ct,ft.data)}else if(M.isDataArrayTexture)if(Nt){if(oe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,nt,Pt,J.width,J.height,J.depth),I)if(M.layerUpdates.size>0){const V=Id(J.width,J.height,M.format,M.type);for(const $ of M.layerUpdates){const lt=J.data.subarray($*V/J.data.BYTES_PER_ELEMENT,($+1)*V/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,J.width,J.height,1,dt,Ct,lt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,Ct,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Pt,J.width,J.height,J.depth,0,dt,Ct,J.data);else if(M.isData3DTexture)Nt?(oe&&n.texStorage3D(e.TEXTURE_3D,nt,Pt,J.width,J.height,J.depth),I&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,Ct,J.data)):n.texImage3D(e.TEXTURE_3D,0,Pt,J.width,J.height,J.depth,0,dt,Ct,J.data);else if(M.isFramebufferTexture){if(oe)if(Nt)n.texStorage2D(e.TEXTURE_2D,nt,Pt,J.width,J.height);else{let V=J.width,$=J.height;for(let lt=0;lt<nt;lt++)n.texImage2D(e.TEXTURE_2D,lt,Pt,V,$,0,dt,Ct,null),V>>=1,$>>=1}}else if(Ht.length>0){if(Nt&&oe){const V=Tt(Ht[0]);n.texStorage2D(e.TEXTURE_2D,nt,Pt,V.width,V.height)}for(let V=0,$=Ht.length;V<$;V++)ft=Ht[V],Nt?I&&n.texSubImage2D(e.TEXTURE_2D,V,0,0,dt,Ct,ft):n.texImage2D(e.TEXTURE_2D,V,Pt,dt,Ct,ft);M.generateMipmaps=!1}else if(Nt){if(oe){const V=Tt(J);n.texStorage2D(e.TEXTURE_2D,nt,Pt,V.width,V.height)}I&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,Ct,J)}else n.texImage2D(e.TEXTURE_2D,0,Pt,dt,Ct,J);m(M)&&p(j),Mt.__version=q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function tt(A,M,k){if(M.image.length!==6)return;const j=se(A,M),Z=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+k);const q=i.get(Z);if(Z.version!==q.__version||j===!0){n.activeTexture(e.TEXTURE0+k);const Mt=Yt.getPrimaries(Yt.workingColorSpace),rt=M.colorSpace===$i?null:Yt.getPrimaries(M.colorSpace),ht=M.colorSpace===$i||Mt===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const qt=M.isCompressedTexture||M.image[0].isCompressedTexture,J=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let $=0;$<6;$++)!qt&&!J?dt[$]=x(M.image[$],!0,s.maxCubemapSize):dt[$]=J?M.image[$].image:M.image[$],dt[$]=le(M,dt[$]);const Ct=dt[0],Pt=r.convert(M.format,M.colorSpace),ft=r.convert(M.type),Ht=v(M.internalFormat,Pt,ft,M.colorSpace),Nt=M.isVideoTexture!==!0,oe=q.__version===void 0||j===!0,I=Z.dataReady;let nt=R(M,Ct);kt(e.TEXTURE_CUBE_MAP,M);let V;if(qt){Nt&&oe&&n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Ht,Ct.width,Ct.height);for(let $=0;$<6;$++){V=dt[$].mipmaps;for(let lt=0;lt<V.length;lt++){const ot=V[lt];M.format!==Nn?Pt!==null?Nt?I&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,ot.width,ot.height,Pt,ot.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Ht,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,ot.width,ot.height,Pt,ft,ot.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Ht,ot.width,ot.height,0,Pt,ft,ot.data)}}}else{if(V=M.mipmaps,Nt&&oe){V.length>0&&nt++;const $=Tt(dt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,Ht,$.width,$.height)}for(let $=0;$<6;$++)if(J){Nt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,dt[$].width,dt[$].height,Pt,ft,dt[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,dt[$].width,dt[$].height,0,Pt,ft,dt[$].data);for(let lt=0;lt<V.length;lt++){const Dt=V[lt].image[$].image;Nt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,Dt.width,Dt.height,Pt,ft,Dt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Ht,Dt.width,Dt.height,0,Pt,ft,Dt.data)}}else{Nt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pt,ft,dt[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,Pt,ft,dt[$]);for(let lt=0;lt<V.length;lt++){const ot=V[lt];Nt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,Pt,ft,ot.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Ht,Pt,ft,ot.image[$])}}}m(M)&&p(e.TEXTURE_CUBE_MAP),q.__version=Z.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function xt(A,M,k,j,Z,q){const Mt=r.convert(k.format,k.colorSpace),rt=r.convert(k.type),ht=v(k.internalFormat,Mt,rt,k.colorSpace),qt=i.get(M),J=i.get(k);if(J.__renderTarget=M,!qt.__hasExternalTextures){const dt=Math.max(1,M.width>>q),Ct=Math.max(1,M.height>>q);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?n.texImage3D(Z,q,ht,dt,Ct,M.depth,0,Mt,rt,null):n.texImage2D(Z,q,ht,dt,Ct,0,Mt,rt,null)}n.bindFramebuffer(e.FRAMEBUFFER,A),Vt(M)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Z,J.__webglTexture,0,Gt(M)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Z,J.__webglTexture,q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function st(A,M,k){if(e.bindRenderbuffer(e.RENDERBUFFER,A),M.depthBuffer){const j=M.depthTexture,Z=j&&j.isDepthTexture?j.type:null,q=_(M.stencilBuffer,Z),Mt=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,rt=Gt(M);Vt(M)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt,q,M.width,M.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,q,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,q,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Mt,e.RENDERBUFFER,A)}else{const j=M.textures;for(let Z=0;Z<j.length;Z++){const q=j[Z],Mt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),ht=v(q.internalFormat,Mt,rt,q.colorSpace),qt=Gt(M);k&&Vt(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,qt,ht,M.width,M.height):Vt(M)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qt,ht,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ht,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Rt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const Z=j.__webglTexture,q=Gt(M);if(M.depthTexture.format===or)Vt(M)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(M.depthTexture.format===mr)Vt(M)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function It(A){const M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=j}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Rt(M.__webglFramebuffer,A)}else if(k){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=e.createRenderbuffer(),st(M.__webglDepthbuffer[j],A,!1);else{const Z=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,q)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),st(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Z)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(A,M,k){const j=i.get(A);M!==void 0&&xt(j.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&It(A)}function ge(A){const M=A.texture,k=i.get(A),j=i.get(M);A.addEventListener("dispose",w);const Z=A.textures,q=A.isWebGLCubeRenderTarget===!0,Mt=Z.length>1;if(Mt||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=M.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[rt]=[];for(let ht=0;ht<M.mipmaps.length;ht++)k.__webglFramebuffer[rt][ht]=e.createFramebuffer()}else k.__webglFramebuffer[rt]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)k.__webglFramebuffer[rt]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(Mt)for(let rt=0,ht=Z.length;rt<ht;rt++){const qt=i.get(Z[rt]);qt.__webglTexture===void 0&&(qt.__webglTexture=e.createTexture(),o.memory.textures++)}if(A.samples>0&&Vt(A)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const ht=Z[rt];k.__webglColorRenderbuffer[rt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[rt]);const qt=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),dt=v(ht.internalFormat,qt,J,ht.colorSpace,A.isXRRenderTarget===!0),Ct=Gt(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ct,dt,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,k.__webglColorRenderbuffer[rt])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),st(k.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),kt(e.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)xt(k.__webglFramebuffer[rt][ht],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else xt(k.__webglFramebuffer[rt],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(M)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Mt){for(let rt=0,ht=Z.length;rt<ht;rt++){const qt=Z[rt],J=i.get(qt);n.bindTexture(e.TEXTURE_2D,J.__webglTexture),kt(e.TEXTURE_2D,qt),xt(k.__webglFramebuffer,A,qt,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,0),m(qt)&&p(e.TEXTURE_2D)}n.unbindTexture()}else{let rt=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(rt,j.__webglTexture),kt(rt,M),M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)xt(k.__webglFramebuffer[ht],A,M,e.COLOR_ATTACHMENT0,rt,ht);else xt(k.__webglFramebuffer,A,M,e.COLOR_ATTACHMENT0,rt,0);m(M)&&p(rt),n.unbindTexture()}A.depthBuffer&&It(A)}function Xt(A){const M=A.textures;for(let k=0,j=M.length;k<j;k++){const Z=M[k];if(m(Z)){const q=T(A),Mt=i.get(Z).__webglTexture;n.bindTexture(q,Mt),p(q),n.unbindTexture()}}}const we=[],F=[];function Rn(A){if(A.samples>0){if(Vt(A)===!1){const M=A.textures,k=A.width,j=A.height;let Z=e.COLOR_BUFFER_BIT;const q=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Mt=i.get(A),rt=M.length>1;if(rt)for(let ht=0;ht<M.length;ht++)n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),rt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Mt.__webglColorRenderbuffer[ht]);const qt=i.get(M[ht]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,qt,0)}e.blitFramebuffer(0,0,k,j,0,0,k,j,Z,e.NEAREST),l===!0&&(we.length=0,F.length=0,we.push(e.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.resolveDepthBuffer===!1&&(we.push(q),F.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,F)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<M.length;ht++){n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,Mt.__webglColorRenderbuffer[ht]);const qt=i.get(M[ht]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,qt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Gt(A){return Math.min(s.maxSamples,A.samples)}function Vt(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function At(A){const M=o.render.frame;c.get(A)!==M&&(c.set(A,M),A.update())}function le(A,M){const k=A.colorSpace,j=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Lr&&k!==$i&&(Yt.getTransfer(k)===ne?(j!==Nn||Z!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Tt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Bt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Vt}function Qx(e,t){function n(i,s=$i){let r;const o=Yt.getTransfer(s);if(i===ri)return e.UNSIGNED_BYTE;if(i===Mh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Sh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===rp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ip)return e.BYTE;if(i===sp)return e.SHORT;if(i===_o)return e.UNSIGNED_SHORT;if(i===yh)return e.INT;if(i===As)return e.UNSIGNED_INT;if(i===ni)return e.FLOAT;if(i===Pr)return e.HALF_FLOAT;if(i===op)return e.ALPHA;if(i===ap)return e.RGB;if(i===Nn)return e.RGBA;if(i===lp)return e.LUMINANCE;if(i===cp)return e.LUMINANCE_ALPHA;if(i===or)return e.DEPTH_COMPONENT;if(i===mr)return e.DEPTH_STENCIL;if(i===hp)return e.RED;if(i===Eh)return e.RED_INTEGER;if(i===up)return e.RG;if(i===bh)return e.RG_INTEGER;if(i===wh)return e.RGBA_INTEGER;if(i===xa||i===ya||i===Ma||i===Sa)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===yc||i===Mc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===bc||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===bc)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tc||i===Ac||i===Cc||i===Rc||i===Pc||i===Lc||i===Ic||i===Dc||i===Uc||i===Fc||i===Nc||i===Oc||i===kc||i===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ea||i===zc||i===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ea)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dp||i===Vc||i===Hc||i===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class t3 extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ai extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e3={type:"move"};class Hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const x of t.hand.values()){const m=n.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e3)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const n3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i3=`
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

}`;class s3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const s=new We,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Ce({vertexShader:n3,fragmentShader:i3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new He(new Cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r3 extends Ir{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null;const x=new s3,m=n.getContextAttributes();let p=null,T=null;const v=[],_=[],R=new zt;let S=null;const w=new yn;w.viewport=new Ae;const C=new yn;C.viewport=new Ae;const E=[w,C],y=new t3;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=v[Y];return tt===void 0&&(tt=new Hl,v[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=v[Y];return tt===void 0&&(tt=new Hl,v[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=v[Y];return tt===void 0&&(tt=new Hl,v[Y]=tt),tt.getHandSpace()};function N(Y){const tt=_.indexOf(Y.inputSource);if(tt===-1)return;const xt=v[tt];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,h||o),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<v.length;Y++){const tt=_[Y];tt!==null&&(_[Y]=null,v[Y].disconnect(tt))}P=null,O=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,T=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new ts(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,xt=null,st=null;m.depth&&(st=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,tt=m.stencil?mr:or,xt=m.stencil?pr:As);const Rt={colorFormat:n.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new ts(d.textureWidth,d.textureHeight,{format:Nn,type:ri,depthTexture:new Tp(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Y){for(let tt=0;tt<Y.removed.length;tt++){const xt=Y.removed[tt],st=_.indexOf(xt);st>=0&&(_[st]=null,v[st].disconnect(xt))}for(let tt=0;tt<Y.added.length;tt++){const xt=Y.added[tt];let st=_.indexOf(xt);if(st===-1){for(let It=0;It<v.length;It++)if(It>=_.length){_.push(xt),st=It;break}else if(_[It]===null){_[It]=xt,st=It;break}if(st===-1)break}const Rt=v[st];Rt&&Rt.connect(xt)}}const W=new L,K=new L;function G(Y,tt,xt){W.setFromMatrixPosition(tt.matrixWorld),K.setFromMatrixPosition(xt.matrixWorld);const st=W.distanceTo(K),Rt=tt.projectionMatrix.elements,It=xt.projectionMatrix.elements,Bt=Rt[14]/(Rt[10]-1),ge=Rt[14]/(Rt[10]+1),Xt=(Rt[9]+1)/Rt[5],we=(Rt[9]-1)/Rt[5],F=(Rt[8]-1)/Rt[0],Rn=(It[8]+1)/It[0],Gt=Bt*F,Vt=Bt*Rn,At=st/(-F+Rn),le=At*-F;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(le),Y.translateZ(At),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Tt=Bt+At,A=ge+At,M=Gt-le,k=Vt+(st-le),j=Xt*ge/A*Tt,Z=we*ge/A*Tt;Y.projectionMatrix.makePerspective(M,k,j,Z,Tt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function it(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,xt=Y.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),y.near=C.near=w.near=tt,y.far=C.far=w.far=xt,(P!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,O=y.far),w.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,y.layers.mask=w.layers.mask|C.layers.mask;const st=Y.parent,Rt=y.cameras;it(y,st);for(let It=0;It<Rt.length;It++)it(Rt[It],st);Rt.length===2?G(y,w,C):y.projectionMatrix.copy(w.projectionMatrix),ct(Y,y,st)};function ct(Y,tt,xt){xt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let bt=null;function kt(Y,tt){if(c=tt.getViewerPose(h||o),g=tt,c!==null){const xt=c.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let st=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let It=0;It<xt.length;It++){const Bt=xt[It];let ge=null;if(f!==null)ge=f.getViewport(Bt);else{const we=u.getViewSubImage(d,Bt);ge=we.viewport,It===0&&(t.setRenderTargetTextures(T,we.colorTexture,d.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(T))}let Xt=E[It];Xt===void 0&&(Xt=new yn,Xt.layers.enable(It),Xt.viewport=new Ae,E[It]=Xt),Xt.matrix.fromArray(Bt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Bt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ge.x,ge.y,ge.width,ge.height),It===0&&(y.matrix.copy(Xt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Xt)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const It=u.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&x.init(t,It,s.renderState)}}for(let xt=0;xt<v.length;xt++){const st=_[xt],Rt=v[xt];st!==null&&Rt!==void 0&&Rt.update(st,tt,h||o)}bt&&bt(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const se=new bp;se.setAnimationLoop(kt),this.setAnimationLoop=function(Y){bt=Y},this.dispose=function(){}}}const hs=new Li,o3=new ye;function a3(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yp(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),v=T.envMap,_=T.envMapRotation;v&&(m.envMap.value=v,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(o3.makeRotationFromEuler(hs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=v*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function l3(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,v){const _=v.program;i.uniformBlockBinding(T,_)}function h(T,v){let _=s[T.id];_===void 0&&(g(T),_=c(T),s[T.id]=_,T.addEventListener("dispose",m));const R=v.program;i.updateUBOMapping(T,R);const S=t.render.frame;r[T.id]!==S&&(d(T),r[T.id]=S)}function c(T){const v=u();T.__bindingPointIndex=v;const _=e.createBuffer(),R=T.__size,S=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,R,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const v=s[T.id],_=T.uniforms,R=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let S=0,w=_.length;S<w;S++){const C=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,y=C.length;E<y;E++){const P=C[E];if(f(P,S,E,R)===!0){const O=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let X=0;X<N.length;X++){const W=N[X],K=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,O+H,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(T,v,_,R){const S=T.value,w=v+"_"+_;if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:R[w]=S.clone(),!0;{const C=R[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return R[w]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(T){const v=T.uniforms;let _=0;const R=16;for(let w=0,C=v.length;w<C;w++){const E=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,P=E.length;y<P;y++){const O=E[y],N=Array.isArray(O.value)?O.value:[O.value];for(let H=0,X=N.length;H<X;H++){const W=N[H],K=x(W),G=_%R,it=G%K.boundary,ct=G+it;_+=it,ct!==0&&R-ct<K.storage&&(_+=R-ct),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=K.storage}}}const S=_%R;return S>0&&(_+=R-S),T.__size=_,T.__cache={},this}function x(T){const v={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(v.boundary=4,v.storage=4):T.isVector2?(v.boundary=8,v.storage=8):T.isVector3||T.isColor?(v.boundary=16,v.storage=12):T.isVector4?(v.boundary=16,v.storage=16):T.isMatrix3?(v.boundary=48,v.storage=48):T.isMatrix4?(v.boundary=64,v.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),v}function m(T){const v=T.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const T in s)e.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}class c3{constructor(t={}){const{canvas:n=Zg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const T=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Ri,this.toneMappingExposure=1;const _=this;let R=!1,S=0,w=0,C=null,E=-1,y=null;const P=new Ae,O=new Ae;let N=null;const H=new jt(0);let X=0,W=n.width,K=n.height,G=1,it=null,ct=null;const bt=new Ae(0,0,W,K),kt=new Ae(0,0,W,K);let se=!1;const Y=new Ep;let tt=!1,xt=!1;const st=new ye,Rt=new ye,It=new L,Bt=new Ae,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function we(){return C===null?G:1}let F=i;function Rn(b,D){return n.getContext(b,D)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${xh}`),n.addEventListener("webglcontextlost",$,!1),n.addEventListener("webglcontextrestored",lt,!1),n.addEventListener("webglcontextcreationerror",ot,!1),F===null){const D="webgl2";if(F=Rn(D,b),F===null)throw Rn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Gt,Vt,At,le,Tt,A,M,k,j,Z,q,Mt,rt,ht,qt,J,dt,Ct,Pt,ft,Ht,Nt,oe,I;function nt(){Gt=new pv(F),Gt.init(),Nt=new Qx(F,Gt),Vt=new lv(F,Gt,t,Nt),At=new Kx(F,Gt),Vt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),le=new _v(F),Tt=new Fx,A=new Jx(F,Gt,At,Tt,Vt,Nt,le),M=new hv(_),k=new fv(_),j=new b_(F),oe=new ov(F,j),Z=new mv(F,j,le,oe),q=new xv(F,Z,j,le),Pt=new vv(F,Vt,A),J=new cv(Tt),Mt=new Ux(_,M,k,Gt,Vt,oe,J),rt=new a3(_,Tt),ht=new Ox,qt=new Hx(Gt),Ct=new rv(_,M,k,At,q,f,l),dt=new jx(_,q,Vt),I=new l3(F,le,Vt,At),ft=new av(F,Gt,le),Ht=new gv(F,Gt,le),le.programs=Mt.programs,_.capabilities=Vt,_.extensions=Gt,_.properties=Tt,_.renderLists=ht,_.shadowMap=dt,_.state=At,_.info=le}nt();const V=new r3(_,F);this.xr=V,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=Gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(W,K,!1))},this.getSize=function(b){return b.set(W,K)},this.setSize=function(b,D,B=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,K=D,n.width=Math.floor(b*G),n.height=Math.floor(D*G),B===!0&&(n.style.width=b+"px",n.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(W*G,K*G).floor()},this.setDrawingBufferSize=function(b,D,B){W=b,K=D,G=B,n.width=Math.floor(b*B),n.height=Math.floor(D*B),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(bt)},this.setViewport=function(b,D,B,z){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,D,B,z),At.viewport(P.copy(bt).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(kt)},this.setScissor=function(b,D,B,z){b.isVector4?kt.set(b.x,b.y,b.z,b.w):kt.set(b,D,B,z),At.scissor(O.copy(kt).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){At.setScissorTest(se=b)},this.setOpaqueSort=function(b){it=b},this.setTransparentSort=function(b){ct=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(b=!0,D=!0,B=!0){let z=0;if(b){let U=!1;if(C!==null){const Q=C.texture.format;U=Q===wh||Q===bh||Q===Eh}if(U){const Q=C.texture.type,at=Q===ri||Q===As||Q===_o||Q===pr||Q===Mh||Q===Sh,pt=Ct.getClearColor(),mt=Ct.getClearAlpha(),Lt=pt.r,Ut=pt.g,gt=pt.b;at?(g[0]=Lt,g[1]=Ut,g[2]=gt,g[3]=mt,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Lt,x[1]=Ut,x[2]=gt,x[3]=mt,F.clearBufferiv(F.COLOR,0,x))}else z|=F.COLOR_BUFFER_BIT}D&&(z|=F.DEPTH_BUFFER_BIT),B&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",$,!1),n.removeEventListener("webglcontextrestored",lt,!1),n.removeEventListener("webglcontextcreationerror",ot,!1),ht.dispose(),qt.dispose(),Tt.dispose(),M.dispose(),k.dispose(),q.dispose(),oe.dispose(),I.dispose(),Mt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Cu),V.removeEventListener("sessionend",Ru),ss.stop()};function $(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=le.autoReset,D=dt.enabled,B=dt.autoUpdate,z=dt.needsUpdate,U=dt.type;nt(),le.autoReset=b,dt.enabled=D,dt.autoUpdate=B,dt.needsUpdate=z,dt.type=U}function ot(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Dt(b){const D=b.target;D.removeEventListener("dispose",Dt),Se(D)}function Se(b){qe(b),Tt.remove(b)}function qe(b){const D=Tt.get(b).programs;D!==void 0&&(D.forEach(function(B){Mt.releaseProgram(B)}),b.isShaderMaterial&&Mt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,B,z,U,Q){D===null&&(D=ge);const at=U.isMesh&&U.matrixWorld.determinant()<0,pt=H0(b,D,B,z,U);At.setMaterial(z,at);let mt=B.index,Lt=1;if(z.wireframe===!0){if(mt=Z.getWireframeAttribute(B),mt===void 0)return;Lt=2}const Ut=B.drawRange,gt=B.attributes.position;let Kt=Ut.start*Lt,ae=(Ut.start+Ut.count)*Lt;Q!==null&&(Kt=Math.max(Kt,Q.start*Lt),ae=Math.min(ae,(Q.start+Q.count)*Lt)),mt!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,mt.count)):gt!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,gt.count));const ce=ae-Kt;if(ce<0||ce===1/0)return;oe.setup(U,z,pt,B,mt);let ln,Qt=ft;if(mt!==null&&(ln=j.get(mt),Qt=Ht,Qt.setIndex(ln)),U.isMesh)z.wireframe===!0?(At.setLineWidth(z.wireframeLinewidth*we()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(U.isLine){let St=z.linewidth;St===void 0&&(St=1),At.setLineWidth(St*we()),U.isLineSegments?Qt.setMode(F.LINES):U.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else U.isPoints?Qt.setMode(F.POINTS):U.isSprite&&Qt.setMode(F.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const St=U._multiDrawStarts,fi=U._multiDrawCounts,te=U._multiDrawCount,Gn=mt?j.get(mt).bytesPerElement:1,Fs=Tt.get(z).currentProgram.getUniforms();for(let fn=0;fn<te;fn++)Fs.setValue(F,"_gl_DrawID",fn),Qt.render(St[fn]/Gn,fi[fn])}else if(U.isInstancedMesh)Qt.renderInstances(Kt,ce,U.count);else if(B.isInstancedBufferGeometry){const St=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,fi=Math.min(B.instanceCount,St);Qt.renderInstances(Kt,ce,fi)}else Qt.render(Kt,ce)};function ee(b,D,B){b.transparent===!0&&b.side===Fn&&b.forceSinglePass===!1?(b.side=un,b.needsUpdate=!0,Oo(b,D,B),b.side=Qi,b.needsUpdate=!0,Oo(b,D,B),b.side=Fn):Oo(b,D,B)}this.compile=function(b,D,B=null){B===null&&(B=b),p=qt.get(B),p.init(D),v.push(p),B.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==B&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const z=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Q=U.material;if(Q)if(Array.isArray(Q))for(let at=0;at<Q.length;at++){const pt=Q[at];ee(pt,B,U),z.add(pt)}else ee(Q,B,U),z.add(Q)}),v.pop(),p=null,z},this.compileAsync=function(b,D,B=null){const z=this.compile(b,D,B);return new Promise(U=>{function Q(){if(z.forEach(function(at){Tt.get(at).currentProgram.isReady()&&z.delete(at)}),z.size===0){U(b);return}setTimeout(Q,10)}Gt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let zn=null;function di(b){zn&&zn(b)}function Cu(){ss.stop()}function Ru(){ss.start()}const ss=new bp;ss.setAnimationLoop(di),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(b){zn=b,V.setAnimationLoop(b),b===null?ss.stop():ss.start()},V.addEventListener("sessionstart",Cu),V.addEventListener("sessionend",Ru),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(D),D=V.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,D,C),p=qt.get(b,v.length),p.init(D),v.push(p),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),xt=this.localClippingEnabled,tt=J.init(this.clippingPlanes,xt),m=ht.get(b,T.length),m.init(),T.push(m),V.enabled===!0&&V.isPresenting===!0){const Q=_.xr.getDepthSensingMesh();Q!==null&&ml(Q,D,-1/0,_.sortObjects)}ml(b,D,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,ct),Xt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Xt&&Ct.addToRenderList(m,b),this.info.render.frame++,tt===!0&&J.beginShadows();const B=p.state.shadowsArray;dt.render(B,b,D),tt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){const Q=D.cameras;if(U.length>0)for(let at=0,pt=Q.length;at<pt;at++){const mt=Q[at];Lu(z,U,b,mt)}Xt&&Ct.render(b);for(let at=0,pt=Q.length;at<pt;at++){const mt=Q[at];Pu(m,b,mt,mt.viewport)}}else U.length>0&&Lu(z,U,b,D),Xt&&Ct.render(b),Pu(m,b,D);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(_,b,D),oe.resetDefaultState(),E=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],tt===!0&&J.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ml(b,D,B,z){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){z&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Rt);const at=q.update(b),pt=b.material;pt.visible&&m.push(b,at,pt,B,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const at=q.update(b),pt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Bt.copy(at.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(Rt)),Array.isArray(pt)){const mt=at.groups;for(let Lt=0,Ut=mt.length;Lt<Ut;Lt++){const gt=mt[Lt],Kt=pt[gt.materialIndex];Kt&&Kt.visible&&m.push(b,at,Kt,B,Bt.z,gt)}}else pt.visible&&m.push(b,at,pt,B,Bt.z,null)}}const Q=b.children;for(let at=0,pt=Q.length;at<pt;at++)ml(Q[at],D,B,z)}function Pu(b,D,B,z){const U=b.opaque,Q=b.transmissive,at=b.transparent;p.setupLightsView(B),tt===!0&&J.setGlobalState(_.clippingPlanes,B),z&&At.viewport(P.copy(z)),U.length>0&&No(U,D,B),Q.length>0&&No(Q,D,B),at.length>0&&No(at,D,B),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Lu(b,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new ts(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Pr:ri,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const Q=p.state.transmissionRenderTarget[z.id],at=z.viewport||P;Q.setSize(at.z,at.w);const pt=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(H),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Xt&&Ct.render(B);const mt=_.toneMapping;_.toneMapping=Ri;const Lt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),tt===!0&&J.setGlobalState(_.clippingPlanes,z),No(b,B,z),A.updateMultisampleRenderTarget(Q),A.updateRenderTargetMipmap(Q),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let gt=0,Kt=D.length;gt<Kt;gt++){const ae=D[gt],ce=ae.object,ln=ae.geometry,Qt=ae.material,St=ae.group;if(Qt.side===Fn&&ce.layers.test(z.layers)){const fi=Qt.side;Qt.side=un,Qt.needsUpdate=!0,Iu(ce,B,z,ln,Qt,St),Qt.side=fi,Qt.needsUpdate=!0,Ut=!0}}Ut===!0&&(A.updateMultisampleRenderTarget(Q),A.updateRenderTargetMipmap(Q))}_.setRenderTarget(pt),_.setClearColor(H,X),Lt!==void 0&&(z.viewport=Lt),_.toneMapping=mt}function No(b,D,B){const z=D.isScene===!0?D.overrideMaterial:null;for(let U=0,Q=b.length;U<Q;U++){const at=b[U],pt=at.object,mt=at.geometry,Lt=z===null?at.material:z,Ut=at.group;pt.layers.test(B.layers)&&Iu(pt,D,B,mt,Lt,Ut)}}function Iu(b,D,B,z,U,Q){b.onBeforeRender(_,D,B,z,U,Q),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(_,D,B,z,b,Q),U.transparent===!0&&U.side===Fn&&U.forceSinglePass===!1?(U.side=un,U.needsUpdate=!0,_.renderBufferDirect(B,D,z,U,b,Q),U.side=Qi,U.needsUpdate=!0,_.renderBufferDirect(B,D,z,U,b,Q),U.side=Fn):_.renderBufferDirect(B,D,z,U,b,Q),b.onAfterRender(_,D,B,z,U,Q)}function Oo(b,D,B){D.isScene!==!0&&(D=ge);const z=Tt.get(b),U=p.state.lights,Q=p.state.shadowsArray,at=U.state.version,pt=Mt.getParameters(b,U.state,Q,D,B),mt=Mt.getProgramCacheKey(pt);let Lt=z.programs;z.environment=b.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(b.isMeshStandardMaterial?k:M).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Lt===void 0&&(b.addEventListener("dispose",Dt),Lt=new Map,z.programs=Lt);let Ut=Lt.get(mt);if(Ut!==void 0){if(z.currentProgram===Ut&&z.lightsStateVersion===at)return Uu(b,pt),Ut}else pt.uniforms=Mt.getUniforms(b),b.onBeforeCompile(pt,_),Ut=Mt.acquireProgram(pt,mt),Lt.set(mt,Ut),z.uniforms=pt.uniforms;const gt=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(gt.clippingPlanes=J.uniform),Uu(b,pt),z.needsLights=X0(b),z.lightsStateVersion=at,z.needsLights&&(gt.ambientLightColor.value=U.state.ambient,gt.lightProbe.value=U.state.probe,gt.directionalLights.value=U.state.directional,gt.directionalLightShadows.value=U.state.directionalShadow,gt.spotLights.value=U.state.spot,gt.spotLightShadows.value=U.state.spotShadow,gt.rectAreaLights.value=U.state.rectArea,gt.ltc_1.value=U.state.rectAreaLTC1,gt.ltc_2.value=U.state.rectAreaLTC2,gt.pointLights.value=U.state.point,gt.pointLightShadows.value=U.state.pointShadow,gt.hemisphereLights.value=U.state.hemi,gt.directionalShadowMap.value=U.state.directionalShadowMap,gt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,gt.spotShadowMap.value=U.state.spotShadowMap,gt.spotLightMatrix.value=U.state.spotLightMatrix,gt.spotLightMap.value=U.state.spotLightMap,gt.pointShadowMap.value=U.state.pointShadowMap,gt.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Ut,z.uniformsList=null,Ut}function Du(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=ba.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Uu(b,D){const B=Tt.get(b);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function H0(b,D,B,z,U){D.isScene!==!0&&(D=ge),A.resetTextureUnits();const Q=D.fog,at=z.isMeshStandardMaterial?D.environment:null,pt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Lr,mt=(z.isMeshStandardMaterial?k:M).get(z.envMap||at),Lt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),gt=!!B.morphAttributes.position,Kt=!!B.morphAttributes.normal,ae=!!B.morphAttributes.color;let ce=Ri;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ce=_.toneMapping);const ln=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Qt=ln!==void 0?ln.length:0,St=Tt.get(z),fi=p.state.lights;if(tt===!0&&(xt===!0||b!==y)){const Pn=b===y&&z.id===E;J.setState(z,b,Pn)}let te=!1;z.version===St.__version?(St.needsLights&&St.lightsStateVersion!==fi.state.version||St.outputColorSpace!==pt||U.isBatchedMesh&&St.batching===!1||!U.isBatchedMesh&&St.batching===!0||U.isBatchedMesh&&St.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&St.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&St.instancing===!1||!U.isInstancedMesh&&St.instancing===!0||U.isSkinnedMesh&&St.skinning===!1||!U.isSkinnedMesh&&St.skinning===!0||U.isInstancedMesh&&St.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&St.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&St.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&St.instancingMorph===!1&&U.morphTexture!==null||St.envMap!==mt||z.fog===!0&&St.fog!==Q||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==J.numPlanes||St.numIntersection!==J.numIntersection)||St.vertexAlphas!==Lt||St.vertexTangents!==Ut||St.morphTargets!==gt||St.morphNormals!==Kt||St.morphColors!==ae||St.toneMapping!==ce||St.morphTargetsCount!==Qt)&&(te=!0):(te=!0,St.__version=z.version);let Gn=St.currentProgram;te===!0&&(Gn=Oo(z,D,U));let Fs=!1,fn=!1,Yr=!1;const he=Gn.getUniforms(),Zn=St.uniforms;if(At.useProgram(Gn.program)&&(Fs=!0,fn=!0,Yr=!0),z.id!==E&&(E=z.id,fn=!0),Fs||y!==b){At.buffers.depth.getReversed()?(st.copy(b.projectionMatrix),Qg(st),t_(st),he.setValue(F,"projectionMatrix",st)):he.setValue(F,"projectionMatrix",b.projectionMatrix),he.setValue(F,"viewMatrix",b.matrixWorldInverse);const Ni=he.map.cameraPosition;Ni!==void 0&&Ni.setValue(F,It.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&he.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,fn=!0,Yr=!0)}if(U.isSkinnedMesh){he.setOptional(F,U,"bindMatrix"),he.setOptional(F,U,"bindMatrixInverse");const Pn=U.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),he.setValue(F,"boneTexture",Pn.boneTexture,A))}U.isBatchedMesh&&(he.setOptional(F,U,"batchingTexture"),he.setValue(F,"batchingTexture",U._matricesTexture,A),he.setOptional(F,U,"batchingIdTexture"),he.setValue(F,"batchingIdTexture",U._indirectTexture,A),he.setOptional(F,U,"batchingColorTexture"),U._colorsTexture!==null&&he.setValue(F,"batchingColorTexture",U._colorsTexture,A));const jr=B.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Pt.update(U,B,Gn),(fn||St.receiveShadow!==U.receiveShadow)&&(St.receiveShadow=U.receiveShadow,he.setValue(F,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Zn.envMap.value=mt,Zn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Zn.envMapIntensity.value=D.environmentIntensity),fn&&(he.setValue(F,"toneMappingExposure",_.toneMappingExposure),St.needsLights&&W0(Zn,Yr),Q&&z.fog===!0&&rt.refreshFogUniforms(Zn,Q),rt.refreshMaterialUniforms(Zn,z,G,K,p.state.transmissionRenderTarget[b.id]),ba.upload(F,Du(St),Zn,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ba.upload(F,Du(St),Zn,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(F,"center",U.center),he.setValue(F,"modelViewMatrix",U.modelViewMatrix),he.setValue(F,"normalMatrix",U.normalMatrix),he.setValue(F,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Pn=z.uniformsGroups;for(let Ni=0,Oi=Pn.length;Ni<Oi;Ni++){const Fu=Pn[Ni];I.update(Fu,Gn),I.bind(Fu,Gn)}}return Gn}function W0(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function X0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,D,B){Tt.get(b.texture).__webglTexture=D,Tt.get(b.depthTexture).__webglTexture=B;const z=Tt.get(b);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){const B=Tt.get(b);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,B=0){C=b,S=D,w=B;let z=!0,U=null,Q=!1,at=!1;if(b){const mt=Tt.get(b);if(mt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(F.FRAMEBUFFER,null),z=!1;else if(mt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(mt.__hasExternalTextures)A.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const gt=b.depthTexture;if(mt.__boundDepthTexture!==gt){if(gt!==null&&Tt.has(gt)&&(b.width!==gt.image.width||b.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Lt=b.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(at=!0);const Ut=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?U=Ut[D][B]:U=Ut[D],Q=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?U=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?U=Ut[B]:U=Ut,P.copy(b.viewport),O.copy(b.scissor),N=b.scissorTest}else P.copy(bt).multiplyScalar(G).floor(),O.copy(kt).multiplyScalar(G).floor(),N=se;if(At.bindFramebuffer(F.FRAMEBUFFER,U)&&z&&At.drawBuffers(b,U),At.viewport(P),At.scissor(O),At.setScissorTest(N),Q){const mt=Tt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,B)}else if(at){const mt=Tt.get(b.texture),Lt=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.__webglTexture,B||0,Lt)}E=-1},this.readRenderTargetPixels=function(b,D,B,z,U,Q,at){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(pt=pt[at]),pt){At.bindFramebuffer(F.FRAMEBUFFER,pt);try{const mt=b.texture,Lt=mt.format,Ut=mt.type;if(!Vt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-z&&B>=0&&B<=b.height-U&&F.readPixels(D,B,z,U,Nt.convert(Lt),Nt.convert(Ut),Q)}finally{const mt=C!==null?Tt.get(C).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(b,D,B,z,U,Q,at){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&at!==void 0&&(pt=pt[at]),pt){const mt=b.texture,Lt=mt.format,Ut=mt.type;if(!Vt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-z&&B>=0&&B<=b.height-U){At.bindFramebuffer(F.FRAMEBUFFER,pt);const gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.bufferData(F.PIXEL_PACK_BUFFER,Q.byteLength,F.STREAM_READ),F.readPixels(D,B,z,U,Nt.convert(Lt),Nt.convert(Ut),0);const Kt=C!==null?Tt.get(C).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,Kt);const ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jg(F,ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Q),F.deleteBuffer(gt),F.deleteSync(ae),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,B=0){b.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);const z=Math.pow(2,-B),U=Math.floor(b.image.width*z),Q=Math.floor(b.image.height*z),at=D!==null?D.x:0,pt=D!==null?D.y:0;A.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,B,0,0,at,pt,U,Q),At.unbindTexture()},this.copyTextureToTexture=function(b,D,B=null,z=null,U=0){b.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1],D=arguments[2],U=arguments[3]||0,B=null);let Q,at,pt,mt,Lt,Ut,gt,Kt,ae;const ce=b.isCompressedTexture?b.mipmaps[U]:b.image;B!==null?(Q=B.max.x-B.min.x,at=B.max.y-B.min.y,pt=B.isBox3?B.max.z-B.min.z:1,mt=B.min.x,Lt=B.min.y,Ut=B.isBox3?B.min.z:0):(Q=ce.width,at=ce.height,pt=ce.depth||1,mt=0,Lt=0,Ut=0),z!==null?(gt=z.x,Kt=z.y,ae=z.z):(gt=0,Kt=0,ae=0);const ln=Nt.convert(D.format),Qt=Nt.convert(D.type);let St;D.isData3DTexture?(A.setTexture3D(D,0),St=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),St=F.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),St=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);const fi=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Gn=F.getParameter(F.UNPACK_SKIP_PIXELS),Fs=F.getParameter(F.UNPACK_SKIP_ROWS),fn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,mt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ut);const Yr=b.isDataArrayTexture||b.isData3DTexture,he=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Zn=Tt.get(b),jr=Tt.get(D),Pn=Tt.get(Zn.__renderTarget),Ni=Tt.get(jr.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,Pn.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Oi=0;Oi<pt;Oi++)Yr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,U,Ut+Oi),b.isDepthTexture?(he&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(D).__webglTexture,U,ae+Oi),F.blitFramebuffer(mt,Lt,Q,at,gt,Kt,Q,at,F.DEPTH_BUFFER_BIT,F.NEAREST)):he?F.copyTexSubImage3D(St,U,gt,Kt,ae+Oi,mt,Lt,Q,at):F.copyTexSubImage2D(St,U,gt,Kt,ae+Oi,mt,Lt,Q,at);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else he?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(St,U,gt,Kt,ae,Q,at,pt,ln,Qt,ce.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(St,U,gt,Kt,ae,Q,at,pt,ln,ce.data):F.texSubImage3D(St,U,gt,Kt,ae,Q,at,pt,ln,Qt,ce):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,U,gt,Kt,Q,at,ln,Qt,ce.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,U,gt,Kt,ce.width,ce.height,ln,ce.data):F.texSubImage2D(F.TEXTURE_2D,U,gt,Kt,Q,at,ln,Qt,ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,fi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Gn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Fs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,fn),U===0&&D.generateMipmaps&&F.generateMipmap(St),At.unbindTexture()},this.copyTextureToTexture3D=function(b,D,B=null,z=null,U=0){return b.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,b=arguments[2],D=arguments[3],U=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,B,z,U)},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),At.unbindTexture()},this.resetState=function(){S=0,w=0,C=null,At.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Yt._getUnpackColorSpace()}}class wa extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class h3 extends We{constructor(t=null,n=1,i=1,s,r,o,a,l,h=Mn,c=Mn,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class u3 extends To{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dd=new ye,qc=new Wa,ra=new Ha,oa=new L;class gs extends an{constructor(t=new Ue,n=new u3){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Dd.copy(s).invert(),qc.copy(t.ray).applyMatrix4(Dd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=h.getX(g);oa.fromBufferAttribute(u,m),Ud(oa,m,l,s,t,n,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)oa.fromBufferAttribute(u,g),Ud(oa,g,l,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ud(e,t,n,i,s,r,o){const a=qc.distanceSqToPoint(e);if(a<n){const l=new L;qc.closestPointToPoint(e,l),l.applyMatrix4(i);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class d3 extends We{constructor(t,n,i,s,r,o,a,l,h){super(t,n,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class La extends Ue{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],a=[],l=[],h=new L,c=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){const f=i+u/n*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rh extends Ue{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],d=[],f=[];let g=0;const x=[],m=i/2;let p=0;T(),o===!1&&(t>0&&v(!0),n>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function T(){const _=new L,R=new L;let S=0;const w=(n-t)/i;for(let C=0;C<=r;C++){const E=[],y=C/r,P=y*(n-t)+t;for(let O=0;O<=s;O++){const N=O/s,H=N*l+a,X=Math.sin(H),W=Math.cos(H);R.x=P*X,R.y=-y*i+m,R.z=P*W,u.push(R.x,R.y,R.z),_.set(X,w,W).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-y),E.push(g++)}x.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){const y=x[E][C],P=x[E+1][C],O=x[E+1][C+1],N=x[E][C+1];(t>0||E!==0)&&(c.push(y,P,N),S+=3),(n>0||E!==r-1)&&(c.push(P,O,N),S+=3)}h.addGroup(p,S,0),p+=S}function v(_){const R=g,S=new zt,w=new L;let C=0;const E=_===!0?t:n,y=_===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let O=0;O<=s;O++){const H=O/s*l+a,X=Math.cos(H),W=Math.sin(H);w.x=E*W,w.y=m*y,w.z=E*X,u.push(w.x,w.y,w.z),d.push(0,y,0),S.x=X*.5+.5,S.y=W*.5*y+.5,f.push(S.x,S.y),g++}for(let O=0;O<s;O++){const N=R+O,H=P+O;_===!0?c.push(H,H+1,N):c.push(H+1,H,N),C+=3}h.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Fd=new ye;class Lp{constructor(t,n,i=0,s=1/0){this.ray=new Wa(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Ah,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fd),this}intersectObject(t,n=!0,i=[]){return Yc(t,this,i,n),i.sort(Nd),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Yc(t[s],this,i,n);return i.sort(Nd),i}}function Nd(e,t){return e.distance-t.distance}function Yc(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let o=0,a=r.length;o<a;o++)Yc(r[o],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xh);const uo={pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}},f3=["classicEmerald","pinkGold","auroraIce","violetNebula"],aa={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},sn=Math.PI*2,xo=9.5,Ms=.88,p3=4.85,Ph=3.72,er=512,Wl=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],Ia=(e,t,n)=>Math.max(t,Math.min(n,e)),gn=e=>{const t=Ia(e,0,1);return t*t*(3-2*t)};function m3(){const e=new Float32Array(er*Wl.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");Wl.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<er;o++){const a=t.getPointAtLength(r*o/(er-1)),l=(s*er+o)*4;e[l]=a.x*.01,e[l+1]=-a.y*.01}});const n=new h3(e,er,Wl.length,Nn,ni);return n.needsUpdate=!0,n}class Xl{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,n=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(sn*s)}pick(t,n){if(!n)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=n[s],i<=0)return t[s];return t[t.length-1]}}function Xn(e,t=0){const n=Math.max(0,1-e),i=Ph*Math.pow(n,.9),s=sn*p3*e+.35+t,r=Ms+(xo-Ms)*e;return[i,s,r]}function Ta(e){const t=Math.max(0,1-e),n=.32+.095*Math.pow(Math.sin(e*sn*2.4+.6),2);return Math.min(n*Math.sqrt(t),.72*(xo-Ms)/.9*t)}const _s=1600,Ks=(()=>{const e=new Float64Array(_s+1),[t,n,i]=Xn(0);let s=[t*Math.cos(n),i,t*Math.sin(n)],r=0;for(let o=1;o<=_s;o++){const[a,l,h]=Xn(o/_s),c=[a*Math.cos(l),h,a*Math.sin(l)];r+=Math.hypot(c[0]-s[0],c[1]-s[1],c[2]-s[2]),e[o]=r,s=c}return e})();function la(e,t=0,n=1){let i=Math.max(0,Math.floor(t*_s)),s=Math.min(_s,Math.ceil(n*_s));const r=e.between(Ks[i],Ks[s]);for(;i+1<s;){const a=i+s>>1;Ks[a]<r?i=a:s=a}const o=Math.max(1e-9,Ks[s]-Ks[i]);return Ia((i+(r-Ks[i])/o)/_s,t,n)}const g3=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${er}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,_3=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,so=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],Ip=5.1,Da=2.15,jc=.83,Dp=224,Od=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${Ip}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${Da} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${Dp}.0);
}
`,kd=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${so.map(([e,t])=>`vec2(${e.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${jc};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${jc} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${Da};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,v3=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Ms}, ${xo});
  float radius = ${Ph} * (1.0 - (treeY - ${Ms}) / (${xo} - ${Ms}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,x3=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class y3{constructor(t){this.particleCount=0,this.group=new Ai,this.geometry=new Ue,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new L(u[0],u[1],u[2]))},u_skyAtmo:{value:new L(...t.skyGlow)},u_starCore:{value:new L(...t.starCore)},u_pulseOrigin:{value:new L(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Ce({glslVersion:wi,uniforms:this.uniforms,vertexShader:g3,fragmentShader:_3,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ci}),this.points=new gs(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Ue,this.starGeometry.setAttribute("position",new pe([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new L(...t.starBody)},u_starCore:{value:new L(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Ce({glslVersion:wi,uniforms:this.starUniforms,vertexShader:Od,fragmentShader:kd,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ci}),this.starPoints=new gs(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new L,this.starDepthPoints=new gs(this.starGeometry,new Ce({glslVersion:wi,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:Od,fragmentShader:kd,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const n=new Xl(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=n.between(-13.5,13.5),s[u*3+1]=n.between(-2,21.5),s[u*3+2]=n.between(-7,10.5),r[u]=n.between(.76,1.4),o[u]=n.between(0,sn),a[u]=n.between(.52,.98),l[u]=(n.rand()<.5?-1:1)*n.between(.16,.4);this.bigSnowGeometry=new Ue,this.bigSnowGeometry.setAttribute("position",new ue(s,3)),this.bigSnowGeometry.setAttribute("aSize",new ue(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new ue(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new ue(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new ue(l,1));const h=t.palette[2],c=Math.max(1,h[0],h[1],h[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new L(h[0]/c,h[1]/c,h[2]/c)}},this.bigSnowMaterial=new Ce({glslVersion:wi,uniforms:this.bigSnowUniforms,vertexShader:v3,fragmentShader:x3,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ci}),this.bigSnowPoints=new gs(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,n=1.14){const i=new Xl(2026),s=new Xl(8202026),r=[],o=[],a=[],l=[],h=[],c=[],u=[],d=v=>Math.max(1,Math.round(v*t)),f=(v,_,R,S,w)=>{if(S===4||S===5||S===12)return[v,_,R];const C=Math.atan2(R,v)+w.normal(0,.65)+_*.22,E=S===0||S===13||S===14?w.between(6.5,19.5):w.between(3.2,13.8),y=w.between(-.68,.78),P=4.6+Math.sin(y)*E*.68+w.normal(0,.45),O=Math.cos(y)*E;return[O*Math.cos(C),P,O*Math.sin(C)]},g=(v,_,R,S,w,C,E,y,P=0,O=i)=>{r.push(v,_,R);const[N,H,X]=f(v,_,R,y,O);o.push(N,H,X),a.push(S,w,C),l.push(E),h.push(O.between(0,sn)),c.push(y),u.push(P)},x=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],m=x.map(v=>Math.pow(v,.8)),p=m.reduce((v,_)=>v+_,0),T=()=>{let v=i.rand()*p;for(let _=0;_<x.length;_++)if(v-=m[_],v<=0)return _;return x.length-1};for(let v=0;v<d(65e3);v++){const _=x[T()],R=i.between(0,sn);let S=_+.075*Math.sin(3*R+_*.8)+.04*Math.sin(7*R-_)+i.normal(0,.1+_*.016);const w=gn((S-10.5)/6.5);S+=.1*Math.pow(Math.max(0,S-10),2);const C=i.pick([0,1,2],[.46,.34,.2]),E=i.between(.45,.95)*(1-w);g(S*Math.cos(R),i.normal(.02,.04),S*Math.sin(R),C,E,.25,i.between(.045,.095),0)}for(let v=0;v<d(48e3);v++){let _=Math.sqrt(i.between(4,275.56000000000006));const R=i.between(0,sn),S=gn((_-10.5)/6.5);_+=.1*Math.pow(Math.max(0,_-10),2);const w=i.pick([0,1,3],[.44,.32,.24]),C=i.between(.25,.72)*(1-S);g(_*Math.cos(R),i.normal(.01,.05),_*Math.sin(R),w,C,.18,i.between(.044,.096),0)}for(let v=0;v<d(24e3);v++){const _=i.int(4);let R=i.between(2.5,16);const S=_*Math.PI/2+R*.33+i.normal(0,.1),w=i.between(.28,.8)*(1-gn((R-10.5)/6.5));R+=.1*Math.pow(Math.max(0,R-10),2);const C=_===1?1:0;g(R*Math.cos(S),i.normal(.04,.035),R*Math.sin(S),C,w,.2,i.between(.05,.102),0)}for(let v=0;v<d(4200);v++){let _=Math.sqrt(i.between(6.25,256));const R=i.between(0,sn),S=1-gn((_-10.5)/6.5);_+=.1*Math.pow(Math.max(0,_-10),2);const w=i.pick([4,0,1],[.45,.29,.26]);g(_*Math.cos(R),i.between(.03,.12),_*Math.sin(R),w,1.15*S,.2,i.between(.094,.21),7)}for(let v=0;v<d(800);v++){const _=Math.abs(i.normal(.2,.11)),R=i.between(0,sn);g(_*Math.cos(R),i.normal(.4,.18),_*Math.sin(R),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}g(0,.35,0,0,.55,0,1.45,6),g(0,.39,0,0,1.05,.2,.52,6);for(let v=0;v<d(5e4);v++){const _=la(i),[R,S,w]=Xn(_),C=Ta(_),y=i.between(-1,1)*C,P=-.9*Ph/(xo-Ms)*Math.pow(Math.max(.001,1-_),-.1),O=R+y*-.38+i.normal(0,.032*Math.sqrt(1-_)+.002),N=S+i.normal(0,.024),H=w+y*(1-P*.04)+i.normal(0,.025*Math.sqrt(1-_)+.002),X=i.pick([1,0,2],[.56,.28,.16]),W=i.between(.48,.96)*(.45+.55*gn(_/.14));g(O*Math.cos(N),H,O*Math.sin(N),X,W,.25,i.between(.045,.095),1)}for(let v=0;v<d(18e3);v++){const _=la(i),[R,S,w]=Xn(_),C=Ta(_),E=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),y=R-E*C*.38+i.normal(0,.022*Math.sqrt(1-_)+.001),P=w+E*C+i.normal(0,.017*Math.sqrt(1-_)+.001),O=i.between(.85,1.15)*(.4+.6*gn(_/.12));g(y*Math.cos(S),P,y*Math.sin(S),2,O,.3,i.between(.048,.092),2)}for(let v=0;v<d(2e4);v++){const _=la(i,0,.94),[R,S,w]=Xn(_),C=Math.pow(i.rand(),.6),E=(.28+.42*(1-_))*C,y=R+E*.2+i.normal(0,.12*Math.sqrt(1-_)),P=S+i.normal(0,.023),O=w-E+i.normal(0,.1*Math.sqrt(1-_)),N=i.pick([1,3,0],[.45,.4,.15]);g(y*Math.cos(P),O,y*Math.sin(P),N,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let v=0;v<d(2e3);v++){const _=la(i,.81,1),[R,S,w]=Xn(_,Math.PI),C=Ta(_),E=w+i.between(-.5,.5)*C,y=R+i.normal(0,.014*Math.sqrt(1-_)),P=.85*gn((_-.81)/.075);g(y*Math.cos(S),E,y*Math.sin(S),0,P,.25,i.between(.048,.087),2)}for(let v=0;v<d(25e3);v++){const _=Math.pow(i.rand(),1.25)*.96,[R,,S]=Xn(_),w=i.between(0,sn),C=R*Math.sqrt(i.between(.035,1)),E=i.pick([1,3,0],[.46,.38,.16]);g(C*Math.cos(w),S,C*Math.sin(w),E,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let v=0;v<d(650);v++){const _=Math.pow(i.rand(),1.45)*.93,[R,,S]=Xn(_),w=i.between(0,sn),C=R*Math.sqrt(i.between(.04,.96)),E=i.pick([2,4,1,0],[.33,.31,.28,.08]),y=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);g(C*Math.cos(w),S,C*Math.sin(w),E,1.15,.2,y,11,i.between(.15,.8))}for(let v=0;v<d(160);v++){const _=Math.pow(i.rand(),1.25)*.92,[R,,S]=Xn(_),w=R*i.between(.45,1.03),C=i.between(0,sn),E=i.pick([2,4,0]);g(w*Math.cos(C),S,w*Math.sin(C),E,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let v=0;v<d(140);v++){const _=i.between(3.5,15),R=i.between(0,sn),S=i.pick([4,0,1],[.45,.3,.25]);g(_*Math.cos(R),i.between(.05,.18),_*Math.sin(R),S,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let v=0;v<d(14e3);v++){const _=i.pick([0,2,1],[.43,.32,.25]);g(i.between(-45,45),i.between(-7,33),i.between(-45,45),_,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let v=0;v<d(3200);v++){const _=i.pick([0,2,1],[.42,.32,.26]);g(i.between(-18,18),i.between(-4,27),i.between(-18,18),_,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let v=0;v<d(65);v++){const _=i.pick([0,2,1],[.42,.32,.26]);g(i.between(-16,16),i.between(-3,20),i.between(-10,12),_,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let v=0;v<d(1e4);v++){let _=Math.sqrt(s.between(14.44,272.25));const R=s.between(0,sn),S=s.between(.65,1.15)*(1-gn((_-10.5)/6.5));_+=.1*Math.pow(Math.max(0,_-10),2);const w=s.pick([4,2,1],[.44,.3,.26]);g(_*Math.cos(R),s.between(.025,.1),_*Math.sin(R),w,S,.2,s.between(.105,.22),13,0,s)}for(let v=0;v<d(4800);v++){const _=Math.sqrt(s.between(49,484)),R=s.between(0,sn),S=-Math.log(Math.max(1e-7,s.rand()))+.08,w=(1-gn((_-10)/13))*Math.exp(-S*.13),C=s.pick([0,2,1],[.45,.3,.25]);g(_*Math.cos(R),S,_*Math.sin(R),C,w*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=Ia(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=n,this.geometry.setAttribute("position",new pe(r,3)),this.geometry.setAttribute("aScatterPos",new pe(o,3)),this.geometry.setAttribute("aColorSpec",new pe(a,3)),this.geometry.setAttribute("aSize",new pe(l,1)),this.geometry.setAttribute("aPhase",new pe(h,1)),this.geometry.setAttribute("aKind",new pe(c,1)),this.geometry.setAttribute("aSpeed",new pe(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=m3())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,n,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=n,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=n,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-gn(o/.58)*(1-gn(s))*(1-a),this.bigSnowUniforms.u_time.value=n,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,n,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(n),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,n,i,s,r,o){const a=this.starUniforms,l=gn((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const h=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);h.y=ys.lerp(h.y,Ip,gn(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(h).applyMatrix4(t.matrixWorldInverse);const c=-h.z;if(c<t.near||c>t.far)return 1/0;h.applyMatrix4(t.projectionMatrix);const u=l*(1+.34*Math.sin(Math.PI*l)),d=Ia(1.62*Da*a.u_pixelScale.value*u/Math.max(c,.1),2,Math.min(Dp,o)),f=Da/(d*jc),g=(n-h.x)*s*f,x=(i-h.y)*r*f;if(Math.abs(g)>1||Math.abs(x)>1)return 1/0;let m=!1;for(let p=0;p<so.length;p++){const[T,v]=so[p],[_,R]=so[(p+1)%so.length];v>x!=R>x&&g<T+(_-T)*(x-v)/(R-v)&&(m=!m)}return m?c:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const M3=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,S3=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class E3{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new L(...t.ribbonColor)}},this.material=new Ce({glslVersion:wi,uniforms:this.uniforms,vertexShader:M3,fragmentShader:S3,transparent:!0,depthWrite:!1,depthTest:!1,side:Fn,blending:Ci}),this.mesh=new He(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const n=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const l=n.length/3,h=a*Math.PI;for(let c=0;c<900;c++){const u=c/899,[d,f,g]=Xn(u,h),x=Ta(u)*(a===0?1.05:.72),m=Math.cos(f),p=Math.sin(f);for(const T of[-1,1]){const v=d-T*x*.36,_=g+T*x;n.push(v*m,_,v*p),i.push(T),s.push(u)}}for(let c=0;c<899;c++){const u=l+c*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new Ue;return o.setAttribute("position",new pe(n,3)),o.setAttribute("aEdge",new pe(i,1)),o.setAttribute("aProgress",new pe(s,1)),o.setIndex(r),o}update(t,n,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=n,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const xi=600,b3=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,w3=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class T3{constructor(){this.positions=new Float32Array(xi*3),this.velocities=new Float32Array(xi*3),this.colors=new Float32Array(xi*3),this.sizes=new Float32Array(xi),this.ages=new Float32Array(xi),this.maxAges=new Float32Array(xi),this.lives=new Float32Array(xi),this.cursor=0,this.geometry=new Ue,this.geometry.setAttribute("position",new ue(this.positions,3)),this.geometry.setAttribute("aColor",new ue(this.colors,3)),this.geometry.setAttribute("aSize",new ue(this.sizes,1)),this.geometry.setAttribute("aLife",new ue(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Ce({glslVersion:wi,uniforms:this.uniforms,vertexShader:b3,fragmentShader:w3,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ci}),this.points=new gs(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,n){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%xi;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),h=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*h,this.velocities[o+1]=Math.cos(l)*h*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*h;const c=n[s%n.length];this.colors[o]=c[0],this.colors[o+1]=c[1],this.colors[o+2]=c[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,n){this.uniforms.u_pixelScale.value=n;let i=!1;for(let s=0;s<xi;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const A3=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,C3=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class R3{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Ue,this.posAttr=new ue(this.positions,3),this.posAttr.setUsage(Ug),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new ue(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new L(1,.9,.7)},u_opacity:{value:0}},this.material=new Ce({glslVersion:wi,uniforms:this.uniforms,vertexShader:A3,fragmentShader:C3,transparent:!0,depthWrite:!1,depthTest:!1,side:Fn,blending:Ci}),this.mesh=new He(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new L,this.dir=new L,this._head=new L,this._tail=new L,this._forwardXZ=new L,this._rightXZ=new L,this._viewDir=new L,this._side=new L}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const n=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(n).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,n,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(n)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const h=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,h);const c=Math.min(this.trailLength,h*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-c),this._viewDir.subVectors(n.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const fs=(e,t,n)=>Math.max(t,Math.min(n,e)),ca=(e,t,n)=>{const i=fs((n-e)/(t-e),0,1);return i*i*(3-2*i)},P3=2.399963229728653,Qr=Math.PI*2,Zs=1.2;class L3{constructor(t){this.renderer=t,this.group=new Ai,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new jt("#f9dda0"),this._camDir=new L,this._targetPos=new L,this._lookDummy=new an,this._projVec=new L,this._worldPos=new L,this._camRight=new L,this._camUp=new L,this._raycaster=new Lp,this._pointer=new zt,this._localRay=new Wa,this._inverse=new ye,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new La(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const n=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<n.count;i++)n.setX(i,1-n.getX(i));this.sharedFrameGeom=new La(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Rh(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const n=new jt("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(n)}_createLuminousRingTexture(){var f,g,x;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,Qr),a.arc(256,256,r-1,0,Qr),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const h=a.createLinearGradient(256-r,256-r,256+r,256+r);h.addColorStop(0,"#f8dfaf"),h.addColorStop(.24,"#d9a85b"),h.addColorStop(.5,"#8f642f"),h.addColorStop(.76,"#ebc587"),h.addColorStop(1,"#a27035"),a.fillStyle=h,a.fillRect(0,0,512,512);const c=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,c,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new d3(o);return d.colorSpace=rn,d.generateMipmaps=!0,d.minFilter=bi,d.magFilter=hn,d.anisotropy=Math.min(8,((x=(g=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:g.getMaxAnisotropy)==null?void 0:x.call(g))||4),d}addPhoto({id:t,dataUrl:n}){var m,p,T;if(this.items.some(v=>v.id===t))return;const i=new Ai;i.scale.setScalar(.001),i.visible=!1;const s=new We;s.colorSpace=rn,s.generateMipmaps=!0,s.minFilter=bi,s.magFilter=hn,s.anisotropy=Math.min(8,((T=(p=(m=this.renderer)==null?void 0:m.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:T.call(p))||4);const r=new Image;/^https?:\/\//i.test(n)&&(r.crossOrigin="anonymous"),r.onload=()=>{const v=Math.min(r.width,r.height),_=(r.width-v)*.5,R=(r.height-v)*.5,S=Math.min(768,Math.max(256,v)),w=document.createElement("canvas");w.width=S,w.height=S;const C=w.getContext("2d",{colorSpace:"srgb"})||w.getContext("2d");C?(C.drawImage(r,_,R,v,v,0,0,S,S),s.image=w):s.image=r,s.needsUpdate=!0},r.src=n;const o=new ho({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new He(this.sharedPhotoGeom,o);a.position.z=.02;const l=new Ai,h=new ho({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),c=new He(this.sharedRimGeom,h),u=new He(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;const d=new jt("#ffffff").lerp(this.themeAccent,.15),f=new ho({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Fn}),g=new He(this.sharedFrameGeom,f);l.add(c,g,u,a),i.add(l),this.group.add(i);const x=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:n,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:c,back:u,metal:h,frameMesh:g,photoMesh:a,photoMat:o,frameMat:f,tex:s,treeBase:new L,scatterBase:new L,targetPos:new L,screenPos:new zt,baseScreenPos:new zt,screenRadius:0,depth:0,phase:x*Math.PI*2,isFocused:!1,flipTime:Zs,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const n=this.items.findIndex(s=>s.id===t);if(n===-1)return;const[i]=this.items.splice(n,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let n=0;n<t;n++){const i=this.items[n],s=t===1?.44:.16+n/(t-1)*.62,[r,,o]=Xn(s),a=r*1.15+.18,l=n*P3+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const h=n/t*Math.PI*2+.4,c=6.8+n%3*1.5,u=2.2+n*.618%1*5;i.scatterBase.set(c*Math.cos(h),u,c*Math.sin(h))}}pickNearestToScreenPoint(t,n=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const h=Math.hypot(this._projVec.x-n,this._projVec.y-i);h<=r&&h<a&&(a=h,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const n=this.items.find(i=>i.id===t);return n?n.isFocused?Zs-n.flipTime:Zs:0}pickAtScreenPoint(t,n,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(n)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(n,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,h=1/0,c=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,g=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(g<=t.near||g>=t.far)continue;const x=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(x.direction.z)<1e-5)continue;const m=-x.origin.z/x.direction.z;if(m<=0)continue;x.at(m,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const T=d.cardGroup.scale.x,v=m*T;p<=this.photoRadius&&v<h?(l=d.id,h=v):r&&p>this.photoRadius&&p<=this.photoRadius+r*g/(a*T)&&(u||(u=c!==null),c=d.id)}return l||(u?null:c)}_spaceCards(t,n,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,h=a?1.22:1;for(const c of this.items){if(c.depth=-this._projVec.copy(c.targetPos).applyMatrix4(t.matrixWorldInverse).z,c.depth<=t.near)continue;const u=c.depth*s;if(this._projVec.copy(c.targetPos).project(t),c.screenPos.set(this._projVec.x*o,this._projVec.y),c.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=c.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(c.screenPos.x))),h=Math.min(h,(.84-d)/Math.max(.01,Math.abs(c.screenPos.y)))}else if(Math.abs(c.screenPos.x)>o||Math.abs(c.screenPos.y)>1)continue;c.baseScreenPos.copy(c.screenPos),r.push(c)}for(const c of r)c.screenPos.x*=Math.max(0,l),c.screenPos.y*=h;for(let c=0;c<4;c++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const g=r[f],x=g.screenPos.x-d.screenPos.x,m=g.screenPos.y-d.screenPos.y,p=d.screenRadius+g.screenRadius+.026,T=Math.hypot(x,m);if(T>=p)continue;const v=(p-T)*.5,_=T>1e-6?x/T*v:v,R=T>1e-6?m/T*v:0;d.screenPos.x=fs(d.screenPos.x-_,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=fs(d.screenPos.y-R,-1+d.screenRadius,1-d.screenRadius),g.screenPos.x=fs(g.screenPos.x+_,-o+g.screenRadius,o-g.screenRadius),g.screenPos.y=fs(g.screenPos.y+R,-1+g.screenRadius,1-g.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const c of r){const u=c.depth*s*n;c.targetPos.addScaledVector(this._camRight,(c.screenPos.x-c.baseScreenPos.x)*u),c.targetPos.addScaledVector(this._camUp,(c.screenPos.y-c.baseScreenPos.y)*u)}}update(t,n,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;const h=ca(.68,.96,a);if(h<=.001){this.group.visible=!1;return}this.group.visible=!0;const c=ca(0,1,o),u=ca(.18,.72,o),d=n*.065,f=Math.cos(d),g=Math.sin(d),x=n*.025,m=Math.cos(x),p=Math.sin(x);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const T=i.fov*Math.PI/180,v=Math.tan(T*.5);let _=0;this._sortList.length=0;const R=(.05+1.15*u)*h*Math.min(1,.8+i.aspect*.2)*fs(Math.sqrt(14/this.items.length),.76,1);for(const S of this.items){const w=S.treeBase.x*f-S.treeBase.z*g,C=S.treeBase.x*g+S.treeBase.z*f,E=n*.65+S.phase,y=S.scatterBase.x*m-S.scatterBase.z*p+Math.cos(E*.73)*.18,P=S.scatterBase.x*p+S.scatterBase.z*m,O=S.scatterBase.y+Math.sin(E)*.2;S.targetPos.set(w+(y-w)*c,S.treeBase.y+(O-S.treeBase.y)*c,C+(P-C)*c)}u>.01&&this._spaceCards(i,c,R,v);for(const S of this.items){const w=s==="FOCUS"&&S.id===r,C=s==="SCATTER"&&S.id===l,E=w?1:R,y=w?1:(s==="FOCUS"?.16:1)*u*h,P=this._targetPos.copy(S.targetPos);if(w){const W=S.cardW*.5/(.59*v*Math.max(.55,i.aspect)),K=S.cardH*.5/(.51*v),G=fs(Math.max(W,K),1.65,5.8);P.copy(i.position).addScaledVector(this._camDir,G),S.isFocused||(S.flipTime=0,S.flipStart=S.coin.rotation.y%Qr)}if(S.isFocused=w,S.flipTime<Zs){S.flipTime=Math.min(Zs,S.flipTime+t);const W=S.flipTime/Zs,K=(2+Math.ceil(S.flipStart/Qr))*Qr;S.coin.rotation.y=ys.lerp(S.flipStart,K,ca(0,1,W)),S.coin.rotation.z=.12*Math.sin(Math.PI*W)}this._lookDummy.position.copy(P),this._lookDummy.lookAt(i.position),w||this._lookDummy.rotateZ(.037*Math.sin(n*.65+S.phase));const O=1-Math.exp(-t*(w?6.2:5.5));S.cardGroup.position.lerp(P,O),S.cardGroup.quaternion.slerp(this._lookDummy.quaternion,O);const N=S.cardGroup.scale.x,H=N+(E-N)*O;S.cardGroup.scale.setScalar(H),S.currentOpacity+=(y-S.currentOpacity)*(1-Math.exp(-t*8)),y===0&&S.currentOpacity<.004&&(S.currentOpacity=0);const X=S.currentOpacity>.004;S.cardGroup.visible=X,X&&(S.photoMat.opacity=S.currentOpacity,S.metal.opacity=S.currentOpacity,S.frameMat.opacity+=(S.currentOpacity*(C?1:.88)-S.frameMat.opacity)*(1-Math.exp(-t*12)),S.sortDepth=w?-1:-this._projVec.copy(S.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(S),_=Math.max(_,S.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((S,w)=>w.sortDepth-S.sortDepth);for(let S=0;S<this._sortList.length;S++){const w=this._sortList[S],C=S*4;w.rim.renderOrder=C,w.frameMesh.renderOrder=C+1,w.back.renderOrder=C+2,w.photoMesh.renderOrder=C+3}}this.anyOpacityVisible=_>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const Lh=8,Up=36,I3=2*Lh*Math.tan(ys.degToRad(Up/2)),$c=4.55,lr=.64,D3=1,Fp=1.2,Kc=228,ha=6,U3=[.5,.5,.9,.82],F3={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},N3={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},O3=[.5,.5,.92,.9],k3={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},B3={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},z3=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function G3(e,t,n,i,s=1,r=!1){const h=e/t<Fp?r?k3:F3:r?B3:N3,c=r?O3:U3,[u,d,f,g]=s===1?c:h[s][i],x=Math.min(e*f,t*g*n);return{x:e*u,y:t*d,width:x,height:x/n}}function V3(e,t,n){const i=[],s=[],r=[];for(let o=0;o<n;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,h=e[l+3]/255;if(h<.08)continue;const c=(a+.5)/t-.5,u=.5-(o+.5)/n,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(c,u,d-Math.floor(d)),s.push(e[l]/255,e[l+1]/255,e[l+2]/255),r.push(h)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/n,width:t,height:n}}async function H3(e){const t=new Image;/^https?:\/\//i.test(e)&&(t.crossOrigin="anonymous"),t.src=e,await t.decode();const n=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(n,i),Math.sqrt(38e3/(n*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(n*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=V3(a,r.width,r.height);return l.aspect=n/i,l.source=t,l}const W3=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${lr}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${$c}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Lh}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${lr}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,X3=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${lr}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${lr}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${lr} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${Kc}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,q3=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,Bd=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Y3=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class j3{constructor(){this.shot=null,this.stage=new Ai,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new zt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new zt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new jt}};const t=i=>new Ce({uniforms:this.uniforms,vertexShader:i,fragmentShader:q3,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new gs(new Ue,t(W3)),this.sparks=new gs(new Ue,t(X3)),this.sparks.material.blending=Ci;const n=new Float32Array(Kc*ha*3);for(let i=0;i<Kc;i++)for(let s=0;s<ha;s++){const r=(i*ha+s)*3;n[r]=i,n[r+1]=s/ha}this.sparks.geometry.setAttribute("position",new ue(n,3)),this.backdrop=new He(new Cs(1,1),new Ce({uniforms:{u_age:this.uniforms.u_age},vertexShader:Bd,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${$c}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new He(new Cs(1,1),new Ce({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:Bd,fragmentShader:Y3,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var n;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Ue;const t=this.detail.material.uniforms.u_image;(n=t.value)==null||n.dispose(),t.value=null,this.detail.visible=!1}start(t,n){if(this.uniforms.u_motion.value=n?0:1,this.photo.geometry.setAttribute("position",new ue(t.positions,3)),this.photo.geometry.setAttribute("aColor",new ue(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new ue(t.opacity,1)),t.source){const i=new We(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,n,i,s,r,o,a,l){const h=this.shot;if(!h)return!1;if(h.age+=t,h.age>=$c)return this.clear(),!1;const c=G3(n,i,h.aspect,r,o,a),u=n>0?Math.max(-.75,Math.min(.75,(c.x/n-.5)*1.5)):0;h.launched||(h.launched=!0,l==null||l("launch",{pan:u,big:o===1})),h.age>=lr&&!h.bursted&&(h.bursted=!0,l==null||l("burst",{pan:u,big:o===1}));const d=I3/i,f=n/i<Fp,g=f?n/2:n/(2*o),x=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((c.x-n*.5)*d,(i*.5-c.y)*d,0),this.uniforms.u_extent.value.set(c.width*d,c.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(c.x,n-c.x,g)*.94*d,Math.min(Math.min(c.y,i-c.y)*.94,x)*d),this.uniforms.u_sparkSize.value=ys.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=h.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(c.width/h.cols,c.height/h.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*c.width*d,1.08*c.height*d,1),this.uniforms.u_detail.value=ys.smoothstep(h.age,1.52,2.02)*(1-ys.smoothstep(h.age,3.1,3.62)),this.detail.scale.set(c.width*d,c.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class $3{constructor(t=()=>{},n=H3,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=n,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new wa,this.scene.visible=!1,this.camera=new yn(Up,1,.1,30),this.camera.position.z=Lh}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,n=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...z3[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new j3;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:n,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:n}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of n)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const n=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<n&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,n,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!n)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((u=o.group)==null?void 0:u.size)??o.slots.length,h=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),h!=null&&h.length&&o.launchDelay===0){const f=o.slots.find(g=>!g.shot);f&&(f.start(h.shift(),o.reducedMotion),o.launchDelay=l>1?D3:0,o.shown++)}let c=!1;for(const[f,g]of o.slots.entries())g.update(t,i,s,r,f,l,a,this.onSound)&&(c=!0);!c&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=c,c&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!c)&&(o.index<o.photos.length?this._loadNext(o):!c&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const Zc="landscape-rotated";function _r(){const e=globalThis.document;return(e==null?void 0:e.fullscreenElement)||(e==null?void 0:e.webkitFullscreenElement)||null}function Np(){const e=globalThis.document,t=e==null?void 0:e.documentElement;return!t||e.fullscreenEnabled===!1&&e.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function Op(){if(_r())return!0;if(!Np())return!1;const e=globalThis.document.documentElement;try{return await(typeof e.requestFullscreen=="function"?e.requestFullscreen():e.webkitRequestFullscreen()),!0}catch{return!1}}async function kp(){if(!_r())return!0;const e=globalThis.document;try{const t=e.exitFullscreen||e.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(e),!0)}catch{return!1}}function K3(e,t,n,i=()=>{}){if(!n)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,h=!1,c;const u=document.body.classList,d=()=>{const p=r&&s.matches,T=o==="intro",v=u.contains(Zc)!==p;u.toggle(Zc,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",l),e.hidden=!a||l&&!T||!r&&(!o||!s.matches),e.classList.toggle("landscape-toggle-intro",T),t.hidden=!r&&!s.matches,e.textContent=t.textContent=r?"退出横屏":"横屏",v&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,l=a,a||(window.clearTimeout(c),o=null),d(),i())},g=()=>{a&&(l=!l,d(),l&&i())},x=()=>{var p,T,v;if(window.clearTimeout(c),o=null,r=!r,d(),i(),r)Op().then(_=>{var R,S,w,C,E;if(!(!_||!r)){h=!0;try{(E=(C=(w=(S=(R=globalThis.screen)==null?void 0:R.orientation)==null?void 0:S.lock)==null?void 0:w.call(S,"landscape"))==null?void 0:C.catch)==null||E.call(C,()=>{})}catch{}}});else{try{(v=(T=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:T.unlock)==null||v.call(T)}catch{}(h||_r())&&(h=!1,kp())}},m=()=>{_r()||(h=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",m),document.addEventListener("webkitfullscreenchange",m)),e.addEventListener("click",x),t.addEventListener("click",x),s.addEventListener("change",d),d(),s.matches&&(c=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:g}}function Jc(){return document.body.classList.contains(Zc)}function zd(e,t,n){const i=e.getBoundingClientRect();return Jc()?[n-i.top,i.right-t]:[t-i.left,n-i.top]}const Qe=(e,t,n)=>Math.max(t,Math.min(n,e)),Gd=3.46,ql=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Z3=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,J3=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,Q3=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class ty{constructor(t,n={}){this.canvas=t,this.onStatus=n.onStatus||(()=>{}),this.onError=n.onError||(()=>{}),this.onSpark=n.onSpark||(()=>{}),this.onCanvasTap=n.onCanvasTap||(()=>{}),this.onIntroStart=n.onIntroStart||(()=>{}),this.onFirstFrame=n.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=n.onIntroReveal||(()=>{}),this.onIntroComplete=n.onIntroComplete||(()=>{}),this.onFocusChange=n.onFocusChange||(()=>{}),this.onReticleUpdate=n.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=n.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=n.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=n.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="classicEmerald",this.targetTheme=uo[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new L(...s)),starBody:new L(...this.targetTheme.starBody),starCore:new L(...this.targetTheme.starCore),skyBase:new L(...this.targetTheme.skyBase),skyGlow:new L(...this.targetTheme.skyGlow),floorHaze:new L(...this.targetTheme.floorHaze),ribbonColor:new L(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new zt,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new L,this._crownVec=new L(0,9.93,0),this._raycaster=new Lp,this._ndc=new zt,this._hitPlane=new Yi,this._hitPoint=new L,this._camDir=new L,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new c3({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Ri,this.renderer.outputColorSpace=rn,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new wa,this.photoScene=new wa,this.camera=new yn(47,1,.1,180),this.treeParticles=new y3(this.targetTheme),this.ribbonMesh=new E3(this.targetTheme),this.sparkBurst=new T3,this.shootingStars=[1.5,4,6.5].map(t=>new R3(t)),this.photoWall=new L3(this.renderer),this.photoFireworks=new $3((t,n,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,n)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new wa,this.postCamera=new wp(-1,1,1,-1,0,1),this.extractMat=new Ce({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:ql,fragmentShader:Z3,depthTest:!1,depthWrite:!1}),this.blurMat=new Ce({uniforms:{u_tex:{value:null},u_step:{value:new zt(.002,0)}},vertexShader:ql,fragmentShader:J3,depthTest:!1,depthWrite:!1}),this.compositeMat=new Ce({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new L(...this.targetTheme.skyBase)},u_skyGlow:{value:new L(...this.targetTheme.skyGlow)},u_floorHaze:{value:new L(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:ql,fragmentShader:Q3,depthTest:!1,depthWrite:!1}),this.quadMesh=new He(new Cs(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,n,i){return new ts(t,n,{type:i?Pr:ri,minFilter:hn,magFilter:hn,wrapS:Ei,wrapT:Ei,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,n){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,n,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const n=aa[t]||aa.medium;this.quality=n.id;const i=this.mobile?n.scaleMobile:n.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,n.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){uo[t]&&(this.themeId=t,this.targetTheme=uo[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,n,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,n){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){n&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:Gd;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,n){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?ys.smoothstep(i,3,Gd):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,Qe(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,n,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,n,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,n,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,n,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,n){return this.resolvePhotoAtNDC(t,n,10)}focusPhoto(t,n=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=n,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,n=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:n),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,n,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const n=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=n==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,n){this._setPointerNDC(t,n),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,n){const[i,s]=zd(this.canvas,t,n);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,n){this._ndc.set(Qe(t,-.95,.95),Qe(n,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=Qe(this._hitPoint.x,-8,8),this._hitPoint.y=Qe(this._hitPoint.y,.3,10.6),this._hitPoint.z=Qe(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,n){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,l=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(l>2.5){const h=14+8*Qe((l-8)/48,0,1),c=(1-Math.exp(-n*h))*(1-2.5/l);s.x+=o*c,s.y+=a*c}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const l=1-Math.exp(-n*18),h=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(h)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(h)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const u=Qe(h*l,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}const c=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(c)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(c)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const u=Qe(c*l,-.25,.25);this._handSmoothY+=u,this.targetPitch=Qe(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-n*4.5);this.targetDistance=Qe(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){const t=this.yaw,n=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,h=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,h,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const c=this.renderer.domElement,u=document.createElement("canvas");u.width=c.width,u.height=c.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(c,0,0),u}finally{this.yaw=t,this.pitch=n,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,h),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,n){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&n){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=n.rect,h=Jc(),[c,u]=zd(this.canvas,h?l.right:l.left,l.top),d=h?l.width:l.height,f=Math.max(16,parseFloat(n.fontSize)*o);r.save(),r.font=`italic ${f}px ${n.fontFamily}`,r.fillStyle=n.color,r.shadowColor=n.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const g=n.centered?s.width/2:c*o;r.textAlign=n.centered?"center":"left",r.fillText(t,g,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){const n=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,n);this.lerpState.starBody.lerp(s.set(...i.starBody),n),this.lerpState.starCore.lerp(s.set(...i.starCore),n),this.lerpState.skyBase.lerp(s.set(...i.skyBase),n),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),n),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),n),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),n),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const n=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?Qe((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*n*s,o+l*i,l*n*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const n=!!t;this.gesturePerformanceMode!==n&&(this.gesturePerformanceMode=n,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),n=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=aa[this.quality]||aa.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(n*s));const l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));const h=this._isPortraitPhone();h!==this.lastPortrait&&(this.lastPortrait=h,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){const n=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!n),this.ribbonMesh.mesh.visible=!n,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!n&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const n=[...this.dragging.values()];this.lastPinchDist=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const n=this.dragging.get(t.pointerId),i=t.clientX-n[0],s=t.clientY-n[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=Jc();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=Qe(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=Qe(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const n=this.pointerDownMeta;if(this.dragging.size===1&&n&&!n.moved&&performance.now()-n.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=Qe(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=n=>{if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((n-this.lastTs)/1e3,.08):.016;if(this.lastTs=n,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const c=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*c}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const l=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,l),this.sparkBurst.update(i,l);for(const c of this.shootingStars)c.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const h=n-this.fpsWindowStart;h>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/h),this.fpsFrames=0,this.fpsWindowStart=n,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,n,i;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(n=this.bloomA)==null||n.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const s of this.shootingStars)s.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var vr=typeof self<"u"?self:{};function Bp(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=vr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function us(){throw Error("Invalid UTF8")}function Vd(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let ua,Yl;const ey=typeof TextDecoder<"u";let ny;const iy=typeof TextEncoder<"u";function zp(e){if(iy)e=(ny||(ny=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function Gp(e){vr.setTimeout((()=>{throw e}),0)}var Qc,sy=Bp(610401301,!1),Hd=Bp(748402147,!0);function Wd(){var e=vr.navigator;return e&&(e=e.userAgent)?e:""}const Xd=vr.navigator;function qa(e){return qa[" "](e),e}Qc=Xd&&Xd.userAgentData||null,qa[" "]=function(){};const Vp={};let ro=null;function ry(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(h){for(;l<r.length;){const c=r.charAt(l++),u=ro[c];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(c))throw Error("Unknown base64 encoding at char: "+c)}return h}Hp();let l=0;for(;;){const h=a(-1),c=a(0),u=a(64),d=a(64);if(d===64&&h===-1)break;o(h<<2|c>>4),u!=64&&(o(c<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Hp(){if(!ro){ro={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));Vp[n]=i;for(let s=0;s<i.length;s++){const r=i[s];ro[r]===void 0&&(ro[r]=s)}}}}var oy=typeof Uint8Array<"u",Wp=!(!(sy&&Qc&&Qc.brands.length>0)&&(Wd().indexOf("Trident")!=-1||Wd().indexOf("MSIE")!=-1))&&typeof btoa=="function";const qd=/[-_.]/g,ay={"-":"+",_:"/",".":"="};function ly(e){return ay[e]||""}function Xp(e){if(!Wp)return ry(e);e=qd.test(e)?e.replace(qd,ly):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Ih(e){return oy&&e!=null&&e instanceof Uint8Array}var xr={};function Rs(){return cy||(cy=new si(null,xr))}function Dh(e){qp(xr);var t=e.g;return(t=t==null||Ih(t)?t:typeof t=="string"?Xp(t):null)==null?t:e.g=t}var si=class{h(){return new Uint8Array(Dh(this)||0)}constructor(e,t){if(qp(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let cy,hy;function qp(e){if(e!==xr)throw Error("illegal external caller")}function Yp(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function th(e){return Yp(e=Error(e),"warning"),e}function yr(e,t){if(e!=null){var n=hy??(hy={}),i=n[e]||0;i>=t||(n[e]=i+1,Yp(e=Error(),"incident"),Gp(e))}}function Fr(){return typeof BigInt=="function"}var Nr=typeof Symbol=="function"&&typeof Symbol()=="symbol";function ai(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var uy=ai("jas",void 0,!0),Yd=ai(void 0,"0di"),to=ai(void 0,"1oa"),Sn=ai(void 0,Symbol()),dy=ai(void 0,"0ub"),fy=ai(void 0,"0ubs"),eh=ai(void 0,"0ubsb"),py=ai(void 0,"0actk"),Mr=ai("m_m","Pa",!0),jd=ai();const jp={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},$p=Object.defineProperties,_t=Nr?uy:"Ga";var Is;const $d=[];function Co(e,t){Nr||_t in e||$p(e,jp),e[_t]|=t}function Be(e,t){Nr||_t in e||$p(e,jp),e[_t]=t}function Ro(e){return Co(e,34),e}function yo(e){return Co(e,8192),e}Be($d,7),Is=Object.freeze($d);var Sr={};function bn(e,t){return t===void 0?e.h!==Ps&&!!(2&(0|e.v[_t])):!!(2&t)&&e.h!==Ps}const Ps={};function Uh(e,t){if(e!=null){if(typeof e=="string")e=e?new si(e,xr):Rs();else if(e.constructor!==si)if(Ih(e))e=e.length?new si(new Uint8Array(e),xr):Rs();else{if(!t)throw Error();e=void 0}}return e}class Kd{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var my=Object.freeze({});function Kp(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var Zp={};function Or(e){return 128&e?Zp:void 0}function Ya(e){return e.Na=!0,e}var gy=Ya((e=>typeof e=="number")),Zd=Ya((e=>typeof e=="string")),_y=Ya((e=>typeof e=="boolean")),ja=typeof vr.BigInt=="function"&&typeof vr.BigInt(0)=="bigint";function En(e){var t=e;if(Zd(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(gy(t)&&!Number.isSafeInteger(t))throw Error(String(t));return ja?BigInt(e):e=_y(e)?e?"1":"0":Zd(e)?e.trim()||"0":String(e)}var nh=Ya((e=>ja?e>=xy&&e<=My:e[0]==="-"?Jd(e,vy):Jd(e,yy)));const vy=Number.MIN_SAFE_INTEGER.toString(),xy=ja?BigInt(Number.MIN_SAFE_INTEGER):void 0,yy=Number.MAX_SAFE_INTEGER.toString(),My=ja?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Jd(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const Sy=typeof Uint8Array.prototype.slice=="function";let Ey,_e=0,Pe=0;function Qd(e){const t=e>>>0;_e=t,Pe=(e-t)/4294967296>>>0}function Er(e){if(e<0){Qd(-e);const[t,n]=Oh(_e,Pe);_e=t>>>0,Pe=n>>>0}else Qd(e)}function Fh(e){const t=Ey||(Ey=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Pe=0,_e=t.getUint32(0,!0)}function Jp(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Mo(e,t)}function by(e,t){return En(Fr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Mo(e,t))}function Qp(e,t){return Fr()?En(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):En(Nh(e,t))}function Mo(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Fr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+tf(n)+tf(e));return n}function tf(e){return e=String(e),"0000000".slice(e.length)+e}function Nh(e,t){if(2147483648&t)if(Fr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Oh(e,t);e="-"+Mo(n,i)}else e=Mo(e,t);return e}function $a(e){if(e.length<16)Er(Number(e));else if(Fr())e=BigInt(e),_e=Number(e&BigInt(4294967295))>>>0,Pe=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Pe=_e=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));Pe*=1e6,_e=1e6*_e+r,_e>=4294967296&&(Pe+=Math.trunc(_e/4294967296),Pe>>>=0,_e>>>=0)}if(t){const[i,s]=Oh(_e,Pe);_e=i,Pe=s}}}function Oh(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Yn(e){return Array.prototype.slice.call(e)}const Po=typeof BigInt=="function"?BigInt.asIntN:void 0,wy=typeof BigInt=="function"?BigInt.asUintN:void 0,Ls=Number.isSafeInteger,Ka=Number.isFinite,br=Math.trunc,Ty=En(0);function oo(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function ii(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function So(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function tm(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const Ay=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Lo(e){switch(typeof e){case"bigint":return!0;case"number":return Ka(e);case"string":return Ay.test(e);default:return!1}}function kr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ka(e)?0|e:void 0}function em(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ka(e)?e>>>0:void 0}function nm(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:($a(e),Nh(_e,Pe))}function kh(e){if(e=br(e),!Ls(e)){Er(e);var t=_e,n=Pe;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=Jp(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function im(e){var t=br(Number(e));return Ls(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),nm(e))}function sm(e){var t=br(Number(e));return Ls(t)?En(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Fr()?En(Po(64,BigInt(e))):En(nm(e)))}function rm(e){return Ls(e)?e=En(kh(e)):(e=br(e),Ls(e)?e=String(e):(Er(e),e=Nh(_e,Pe)),e=En(e)),e}function Ua(e){const t=typeof e;return e==null?e:t==="bigint"?En(Po(64,e)):Lo(e)?t==="string"?sm(e):rm(e):void 0}function om(e){if(typeof e!="string")throw Error();return e}function Io(e){if(e!=null&&typeof e!="string")throw Error();return e}function Xe(e){return e==null||typeof e=="string"?e:void 0}function Bh(e,t,n,i){return e!=null&&e[Mr]===Sr?e:Array.isArray(e)?((i=(n=0|e[_t])|32&i|2&i)!==n&&Be(e,i),new t(e)):(n?2&i?((e=t[Yd])||(Ro((e=new t).v),e=t[Yd]=e),t=e):t=new t:t=void 0,t)}function Cy(e,t,n){if(t)t:{if(!Lo(t=e))throw th("int64");switch(typeof t){case"string":t=sm(t);break t;case"bigint":t=En(Po(64,t));break t;default:t=rm(t)}}else t=Ua(e);return(e=t)==null?n?Ty:void 0:e}const Ry={};let Py=(function(){try{return qa(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class jl{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const Ly=Py?(Object.setPrototypeOf(jl.prototype,Map.prototype),Object.defineProperties(jl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),jl):class extends Map{constructor(){super()}};function ef(e){return e}function $l(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var Ii=class extends Ly{constructor(e,t,n=ef,i=ef){super(),this.J=0|e[_t],this.K=t,this.S=n,this.fa=this.K?Iy:i;for(let s=0;s<e.length;s++){const r=e[s],o=n(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return yo(Array.from(super.entries(),e))}clear(){$l(this),super.clear()}delete(e){return $l(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new Kd(e,Dy,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new Kd(e,Ii.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return $l(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function Iy(e,t,n,i,s,r){return e=Bh(e,i,n,r),s&&(e=Gh(e)),e}function Dy(e){return[e,this.get(e)]}let Uy;function nf(){return Uy||(Uy=new Ii(Ro([]),void 0,void 0,void 0,Ry))}function Za(e){return Sn?e[Sn]:void 0}function Fa(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}Ii.prototype.toJSON=void 0;var ih=class{};const Fy={Ka:!0};function Ny(e,t){t<100||yr(fy,1)}function Ja(e,t,n,i){const s=i!==void 0;i=!!i;var r,o=Sn;!s&&Nr&&o&&(r=e[o])&&Fa(r,Ny),o=[];var a=e.length;let l;r=4294967295;let h=!1;const c=!!(64&t),u=c?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!c||128&t||s||(h=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=e[d];if(f!=null&&(f=n(f,i))!=null)if(c&&d>=r){const g=d-u;(t??(t={}))[g]=f}else o[d]=f}if(l)for(let f in l){if((a=l[f])==null||(a=n(a,i))==null)continue;let g;d=+f,c&&!Number.isNaN(d)&&(g=d+u)<r?o[g]=a:(t??(t={}))[f]=a}return t&&(h?o.push(t):o[r]=t),s&&Sn&&(e=Za(e))&&e instanceof ih&&(o[Sn]=(function(f){const g=new ih;return Fa(f,((x,m,p)=>{g[m]=Yn(p)})),g.da=f.da,g})(e)),o}function Oy(e){return e[0]=Eo(e[0]),e[1]=Eo(e[1]),e}function Eo(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return nh(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[_t];return e.length===0&&1&t?void 0:Ja(e,t,Eo)}if(e!=null&&e[Mr]===Sr)return am(e);if(e instanceof si){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Wp){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),Hp(),n=Vp[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let h=0,c=0;for(;h<t.length-2;h+=3){var r=t[h],o=t[h+1],a=t[h+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[c++]=l+r+o+a}switch(l=0,a=s,t.length-h){case 2:a=n[(15&(l=t[h+1]))<<2]||s;case 1:t=t[h],i[c]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof Ii?e=e.size!==0?e.V(Oy):void 0:void 0}return e}let ky,By;function am(e){return Ja(e=e.v,0|e[_t],Eo)}function Ss(e,t){return lm(e,t[0],t[1])}function lm(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[_t],Hd&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Hd)throw Error("carr");yr(py,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Be(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;const l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Be(e,64|s|i),e}function zy(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[_t];return e.length===0&&1&n?void 0:sf(e,n,t)}if(e!=null&&e[Mr]===Sr)return rf(e);if(e instanceof Ii){if(2&(t=e.J))return e;if(!e.size)return;if(n=Ro(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Mr]===Sr?rf(s):Array.isArray(s)?sf(s,0|s[_t],!!(32&t)):void 0,i[1]=s}return n}return e instanceof si?e:void 0}function sf(e,t,n){return 2&t||(!n||4096&t||16&t?e=Br(e,t,!1,n&&!(16&t)):(Co(e,34),4&t&&Object.freeze(e))),e}function zh(e,t,n){return e=new e.constructor(t),n&&(e.h=Ps),e.m=Ps,e}function rf(e){const t=e.v,n=0|t[_t];return bn(e,n)?e:Vh(e,t,n)?zh(e,t):Br(t,n)}function Br(e,t,n,i){return i??(i=!!(34&t)),e=Ja(e,t,zy,i),i=32,n&&(i|=2),Be(e,t=16769217&t|i),e}function Gh(e){const t=e.v,n=0|t[_t];return bn(e,n)?Vh(e,t,n)?zh(e,t,!0):new e.constructor(Br(t,n,!1)):e}function zr(e){if(e.h!==Ps)return!1;var t=e.v;return Co(t=Br(t,0|t[_t]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function Gr(e){if(!zr(e)&&bn(e,0|e.v[_t]))throw Error()}function Ds(e,t){t===void 0&&(t=0|e[_t]),32&t&&!(4096&t)&&Be(e,4096|t)}function Vh(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Be(t,2|n),e.h=Ps,!0)}const cm=En(0),Wi={};function ve(e,t,n,i,s){if((t=Di(e.v,t,n,s))!==null||i&&e.m!==Ps)return t}function Di(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function ie(e,t,n,i){Gr(e),Fe(e=e.v,0|e[_t],t,n,i)}function Fe(e,t,n,i,s){const r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[_t]))>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function vs(){return my===void 0?2:4}function xs(e,t,n,i,s){let r=e.v,o=0|r[_t];i=bn(e,o)?1:i,s=!!s||i===3,i===2&&zr(e)&&(r=e.v,o=0|r[_t]);let a=(e=Hh(r,t))===Is?7:0|e[_t],l=Wh(a,o);var h=!(4&l);if(h){4&l&&(e=Yn(e),a=0,l=bs(l,o),o=Fe(r,o,t,e));let c=0,u=0;for(;c<e.length;c++){const d=n(e[c]);d!=null&&(e[u++]=d)}u<c&&(e.length=u),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(Be(e,l),2&l&&Object.freeze(e)),hm(e,l,r,o,t,i,h,s)}function hm(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Es(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Be(e,t),Object.freeze(e)):(r===2&&Es(t)&&(e=Yn(e),l=0,t=bs(t,i),i=Fe(n,i,s,e)),Es(t)||(a||(t|=16),t!==l&&Be(e,t))),2&t||!(4096&t||16&t)||Ds(n,i),e}function Hh(e,t,n){return e=Di(e,t,n),Array.isArray(e)?e:Is}function Wh(e,t){return 2&t&&(e|=2),1|e}function Es(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function um(e){return Uh(e,!0)}function dm(e){e=Yn(e);for(let t=0;t<e.length;t++){const n=e[t]=Yn(e[t]);Array.isArray(n[1])&&(n[1]=Ro(n[1]))}return yo(e)}function ji(e,t,n,i){Gr(e),Fe(e=e.v,0|e[_t],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Vr(e,t,n){if(2&t)throw Error();const i=Or(t);let s=Hh(e,n,i),r=s===Is?7:0|s[_t],o=Wh(r,t);return(2&o||Es(o)||16&o)&&(o===r||Es(o)||Be(s,o),s=Yn(s),r=0,o=bs(o,t),Fe(e,t,n,s,i)),o&=-13,o!==r&&Be(s,o),s}function Kl(e,t){var n=i0;return qh(Xh(e=e.v),e,void 0,n)===t?t:-1}function Xh(e){if(Nr)return e[to]??(e[to]=new Map);if(to in e)return e[to];const t=new Map;return Object.defineProperty(e,to,{value:t}),t}function fm(e,t,n,i,s){const r=Xh(e),o=qh(r,e,t,n,s);return o!==i&&(o&&(t=Fe(e,t,o,void 0,s)),r.set(n,i)),t}function qh(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Di(t,a,s)!=null&&(r!==0&&(n=Fe(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Yh(e,t,n){let i=0|e[_t];const s=Or(i),r=Di(e,n,s);let o;if(r!=null&&r[Mr]===Sr){if(!bn(r))return zr(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[_t];2&a&&(o=Br(o,a))}return o=Ss(o,t),o!==r&&Fe(e,i,n,o,s),o}function pm(e,t,n,i,s){let r=!1;if((i=Di(e,i,s,(o=>{const a=Bh(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!bn(i)&&Ds(e,t),i}function Zt(e,t,n,i){let s=e.v,r=0|s[_t];if((t=pm(s,r,t,n,i))==null)return t;if(r=0|s[_t],!bn(e,r)){const o=Gh(t);o!==t&&(zr(e)&&(s=e.v,r=0|s[_t]),r=Fe(s,r,n,t=o,i),Ds(s,r))}return t}function mm(e,t,n,i,s,r,o,a){var l=bn(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&zr(e)&&(n=0|(t=e.v)[_t]);var h=(e=Hh(t,s))===Is?7:0|e[_t],c=Wh(h,n);if(a=!(4&c)){var u=e,d=n;const f=!!(2&c);f&&(d|=2);let g=!f,x=!0,m=0,p=0;for(;m<u.length;m++){const T=Bh(u[m],i,!1,d);if(T instanceof i){if(!f){const v=bn(T);g&&(g=!v),x&&(x=v)}u[p++]=T}}p<m&&(u.length=p),c|=4,c=x?-4097&c:4096|c,c=g?8|c:-9&c}if(c!==h&&(Be(e,c),2&c&&Object.freeze(e)),l&&!(8&c||!e.length&&(r===1||r===4&&(2&c||!(16&c)&&32&n)))){for(Es(c)&&(e=Yn(e),c=bs(c,n),n=Fe(t,n,s,e)),i=e,l=c,h=0;h<i.length;h++)(u=i[h])!==(c=Gh(u))&&(i[h]=c);l|=8,Be(e,c=l=i.length?4096|l:-4097&l)}return hm(e,c,t,n,s,r,a,o)}function Ui(e,t,n){const i=e.v;return mm(e,i,0|i[_t],t,n,vs(),!1,!0)}function gm(e){return e==null&&(e=void 0),e}function wt(e,t,n,i,s){return ie(e,n,i=gm(i),s),i&&!bn(i)&&Ds(e.v),e}function fo(e,t,n,i){t:{var s=i=gm(i);Gr(e);const r=e.v;let o=0|r[_t];if(s==null){const a=Xh(r);if(qh(a,r,o,n)!==t)break t;a.set(n,0)}else o=fm(r,o,n,t);Fe(r,o,t,s)}i&&!bn(i)&&Ds(e.v)}function bs(e,t){return-273&(2&t?2|e:-3&e)}function jh(e,t,n,i){var s=i;Gr(e),e=mm(e,i=e.v,0|i[_t],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Is?7:0|e[_t],(s=bn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&Be(e,n),s||Ds(i)}function On(e,t,n){return kr(ve(e,t,void 0,n))}function Te(e,t){return ve(e,t,void 0,void 0,ii)??0}function Fi(e,t,n){if(n!=null){if(typeof n!="number"||!Ka(n))throw th("int32");n|=0}ie(e,t,n)}function Et(e,t,n){ie(e,t,oo(n))}function wn(e,t,n){ji(e,t,Io(n),"")}function Na(e,t,n){{Gr(e);const o=e.v;let a=0|o[_t];if(n==null)Fe(o,a,t);else{var i=e=n===Is?7:0|n[_t],s=Es(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Yn(n),i=0,e=bs(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){const l=n[s],h=om(l);Object.is(l,h)||(r&&(n=Yn(n),i=0,e=bs(e,a),r=!1),n[s]=h)}e!==i&&(r&&(n=Yn(n),e=bs(e,a)),Be(n,e)),Fe(o,a,t,n)}}}function Qa(e,t,n){Gr(e),xs(e,t,Xe,2,!0).push(om(n))}var Js=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function $h(e,t){if(typeof e=="string")return new Js(Xp(e),t);if(Array.isArray(e))return new Js(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Js(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Js(e,!1);if(e.constructor===si)return t=Dh(e)||new Uint8Array(0),new Js(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Js(e,!1);throw Error()}function Kh(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(ws(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function Zh(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return ws(e,n),!!(127&t)}throw Error()}function es(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return ws(e,n),s}function oi(e){return es(e)>>>0}function Oa(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],ws(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function Gy(e){return es(e)}function ws(e,t){if(e.g=t,t>e.l)throw Error()}function _m(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function vm(e,t){if(t==0)return Rs();var n=_m(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):Sy?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Rs():new si(n,xr)}var of=[];function xm(e,t,n,i){if(ka.length){const s=ka.pop();return s.o(i),s.g.init(e,t,n,i),s}return new Vy(e,t,n,i)}function ym(e){e.g.clear(),e.l=-1,e.h=-1,ka.length<100&&ka.push(e)}function Mm(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=oi(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Aa(e){switch(e.h){case 0:e.h!=0?Aa(e):Zh(e.g);break;case 1:ws(e=e.g,e.g+8);break;case 2:if(e.h!=2)Aa(e);else{var t=oi(e.g);ws(e=e.g,e.g+t)}break;case 5:ws(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!Mm(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Aa(e)}break;default:throw Error()}}function Do(e,t,n){const i=e.g.l;var s=oi(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function Jh(e){var t=oi(e.g),n=_m(e=e.g,t);if(e=e.h,ey){var i,s=e;(i=Yl)||(i=Yl=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(ua===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),ua=!0}catch{ua=!1}}throw!ua&&(Yl=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?us():(a=e[r++],o<194||(192&a)!=128?(r--,us()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?us():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,us()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?us():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,us()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):us(),n.length>=8192&&(l=Vd(l,n),n.length=0)}r=Vd(l,n)}return r}function Sm(e){const t=oi(e.g);return vm(e.g,t)}function tl(e,t,n){var i=oi(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Vy=class{constructor(e,t,n,i){if(of.length){const s=of.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=$h(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},ka=[];function af(e){return e?/^\d+$/.test(e)?($a(e),new sh(_e,Pe)):null:Hy||(Hy=new sh(0,0))}var sh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let Hy;function lf(e){return e?/^-?\d+$/.test(e)?($a(e),new rh(_e,Pe)):null:Wy||(Wy=new rh(0,0))}var rh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let Wy;function cr(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Hr(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function el(e,t){if(t>=0)Hr(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Qh(e){var t=_e;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function wr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function kn(e,t,n){Hr(e.g,8*t+n)}function tu(e,t){return kn(e,t,2),t=e.g.end(),wr(e,t),t.push(e.h),t}function eu(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function nl(e,t,n){kn(e,t,2),Hr(e.g,n.length),wr(e,e.g.end()),wr(e,n)}function Ba(e,t,n,i){n!=null&&(t=tu(e,t),i(n,e),eu(e,t))}function li(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var nu=li(),Em=li(),iu=li(),su=li(),ru=li(),bm=li(),Xy=li(),il=li(),wm=li(),Tm=li();function ci(e,t,n){var i=e.v;Sn&&Sn in i&&(i=i[Sn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var vt=class{constructor(e,t){this.v=lm(e,t,void 0,2048)}toJSON(){return am(this)}j(){var s;var e=TM,t=this.v,n=e.g,i=Sn;if(Nr&&i&&((s=t[i])==null?void 0:s[n])!=null&&yr(dy,3),t=e.g,jd&&Sn&&jd===void 0&&(i=(n=this.v)[Sn])&&(i=i.da))try{i(n,t,Fy)}catch(r){Gp(r)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[_t];return Vh(this,e,t)?zh(this,e,!0):new this.constructor(Br(e,t,!1))}};vt.prototype[Mr]=Sr,vt.prototype.toString=function(){return this.v.toString()};var Wr=class{constructor(e,t,n){this.g=e,this.h=t,e=nu,this.l=!!e&&n===e||!1}};function sl(e,t){return new Wr(e,t,nu)}function Am(e,t,n,i,s){Ba(e,n,Lm(t,i),s)}const qy=sl((function(e,t,n,i,s){return e.h===2&&(Do(e,Yh(t,i,n),s),!0)}),Am),Yy=sl((function(e,t,n,i,s){return e.h===2&&(Do(e,Yh(t,i,n),s),!0)}),Am);var rl=Symbol(),ol=Symbol(),oh=Symbol(),cf=Symbol(),hf=Symbol();let Cm,Rm;function Us(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return ky||(ky=[0,void 0,!0]);case"number":return u>0?void 0:u===0?By||(By=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,Cm??(Cm=r),Rm??(Rm=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var h=void 0;if(r instanceof Wr?u=r:(u=qy,o--),u==null?void 0:u.l){r=i[++o],h=i;var c=o;typeof r=="function"&&(r=r(),h[c]=r),h=r}for(c=l+1,typeof(r=i[++o])=="number"&&r<0&&(c-=r,r=i[++o]);l<c;l++){const d=a[l];h?n(s,l,u,h,d):t(s,l,u,d)}}return i[e]=s}function Pm(e){return Array.isArray(e)?e[0]instanceof Wr?e:[Yy,e]:[e,void 0]}function Lm(e,t){return e instanceof vt?e.v:Array.isArray(e)?Ss(e,t):void 0}function ou(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function au(e,t,n,i,s){const r=n.g;let o,a;e[t]=(l,h,c)=>r(l,h,c,a||(a=Us(ol,ou,au,i).T),o||(o=lu(i)),s)}function lu(e){let t=e[oh];if(t!=null)return t;const n=Us(ol,ou,au,e);return t=n.ma?(i,s)=>Cm(i,s,n):(i,s)=>{for(;Mm(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=$y(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Aa(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=vm(a.g,l);o=void 0,a=i,l&&((o=a[Sn]??(a[Sn]=new ih))[r]??(o[r]=[])).push(l)}}return(i=Za(i))&&(i.da=n.qa[hf]),!0},e[oh]=t,e[hf]=jy.bind(e),t}function jy(e,t,n,i){var s=this[ol];const r=this[oh],o=Ss(void 0,s.T),a=Za(e);if(a){var l=!1,h=s.ba;if(h){if(s=(c,u,d)=>{if(d.length!==0)if(h[u])for(const f of d){c=xm(f);try{l=!0,r(o,c)}finally{ym(c)}}else i==null||i(e,u,d)},t==null)Fa(a,s);else if(a!=null){const c=a[t];c&&s(a,t,c)}if(l){let c=0|e[_t];if(2&c&&2048&c&&!(n!=null&&n.Ka))throw Error();const u=Or(c),d=(f,g)=>{if(Di(e,f,u)!=null){if((n==null?void 0:n.Qa)===1)return;throw Error()}g!=null&&(c=Fe(e,c,f,g,u)),delete a[f]};t==null?Kp(o,0|o[_t],((f,g)=>{d(f,g)})):d(t,Di(o,t,u))}}}}function $y(e){const t=(e=Pm(e))[0].g;if(e=e[1]){const n=lu(e),i=Us(ol,ou,au,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function al(e,t,n){e[t]=n.h}function ll(e,t,n,i){let s,r;const o=n.h;e[t]=(a,l,h)=>o(a,l,h,r||(r=Us(rl,al,ll,i).T),s||(s=Im(i)))}function Im(e){let t=e[cf];if(!t){const n=Us(rl,al,ll,e);t=(i,s)=>Dm(i,s,n),e[cf]=t}return t}function Dm(e,t,n){Kp(e,0|e[_t],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var h=(l=Pm(l))[0].h;if(l=l[1]){const c=Im(l),u=Us(rl,al,ll,l).T;l=o.ma?Rm(u,c):(d,f,g)=>h(d,f,g,u,c)}else l=h;return o[a]=l}})(n,i);r?r(t,s,i):i<500||yr(eh,3)}})),(e=Za(e))&&Fa(e,((i,s,r)=>{for(wr(t,t.g.end()),i=0;i<r.length;i++)wr(t,Dh(r[i])||new Uint8Array(0))}))}const Ky=En(0);function Xr(e,t){if(Array.isArray(t)){var n=0|t[_t];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&Be(t,e),2&e&&Object.freeze(t),t}}function Ze(e,t,n){return new Wr(e,t,n)}function qr(e,t,n){return new Wr(e,t,n)}function Je(e,t,n){Fe(e,0|e[_t],t,n,Or(0|e[_t]))}var Zy=sl((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=Yn(e=Do(e,Ss([void 0,void 0],i),s)),s=Or(i=0|t[_t]),2&i)throw Error();let r=Di(t,n,s);if(r instanceof Ii)(2&r.J)!=0?(r=r.V(),r.push(e),Fe(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[_t];8192&o||Be(r,o|=8192),2&o&&(r=dm(r),Fe(t,i,n,r,s)),r.push(e)}else Fe(t,i,n,yo([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof Ii)t.forEach(((r,o)=>{Ba(e,n,Ss([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&Ba(e,n,Ss(o,i),s)}yo(t)}}));function Um(e,t,n){(t=ii(t))!=null&&(kn(e,n,5),e=e.g,Fh(t),Qh(e))}function Fm(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Po(64,i));if(Lo(i)){if(s==="string")return im(i);if(s==="number")return kh(i)}})(t),t!=null&&(typeof t=="string"&&lf(t),t!=null))switch(kn(e,n,0),typeof t){case"number":e=e.g,Er(t),cr(e,_e,Pe);break;case"bigint":n=BigInt.asUintN(64,t),n=new rh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),cr(e.g,n.h,n.g);break;default:n=lf(t),cr(e.g,n.h,n.g)}}function Nm(e,t,n){(t=kr(t))!=null&&t!=null&&(kn(e,n,0),el(e.g,t))}function Om(e,t,n){(t=tm(t))!=null&&(kn(e,n,0),e.g.g.push(t?1:0))}function km(e,t,n){(t=Xe(t))!=null&&nl(e,n,zp(t))}function Bm(e,t,n,i,s){Ba(e,n,Lm(t,i),s)}function zm(e,t,n){(t=t==null||typeof t=="string"||t instanceof si?t:void 0)!=null&&nl(e,n,$h(t,!0).buffer)}function Gm(e,t,n){(t=em(t))!=null&&t!=null&&(kn(e,n,0),Hr(e.g,t))}function Vm(e,t,n){return(e.h===5||e.h===2)&&(t=Vr(t,0|t[_t],n),e.h==2?tl(e,Oa,t):t.push(Oa(e.g)),!0)}var Le=Ze((function(e,t,n){return e.h===5&&(Je(t,n,Oa(e.g)),!0)}),Um,il),Jy=qr(Vm,(function(e,t,n){if((t=Xr(ii,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(kn(i,s,5),i=i.g,Fh(r),Qh(i))}}),il),cu=qr(Vm,(function(e,t,n){if((t=Xr(ii,t))!=null&&t.length){kn(e,n,2),Hr(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Fh(t[i]),Qh(n)}}),il),Qy=Ze((function(e,t,n){return e.h===5&&(Je(t,n,(e=Oa(e.g))===0?void 0:e),!0)}),Um,il),ns=Ze((function(e,t,n){return e.h!==0?e=!1:(Je(t,n,Kh(e.g,Qp)),e=!0),e}),Fm,bm),Zl=Ze((function(e,t,n){return e.h!==0?t=!1:(Je(t,n,(e=Kh(e.g,Qp))===Ky?void 0:e),t=!0),t}),Fm,bm),tM=Ze((function(e,t,n){return e.h!==0?e=!1:(Je(t,n,Kh(e.g,by)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(wy(64,i));if(Lo(i)){if(s==="string")return s=br(Number(i)),Ls(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||($a(i),i=Mo(_e,Pe))),i;if(s==="number")return(i=br(i))>=0&&Ls(i)||(Er(i),i=Jp(_e,Pe)),i}})(t),t!=null&&(typeof t=="string"&&af(t),t!=null))switch(kn(e,n,0),typeof t){case"number":e=e.g,Er(t),cr(e,_e,Pe);break;case"bigint":n=BigInt.asUintN(64,t),n=new sh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),cr(e.g,n.h,n.g);break;default:n=af(t),cr(e.g,n.h,n.g)}}),Xy),De=Ze((function(e,t,n){return e.h===0&&(Je(t,n,es(e.g)),!0)}),Nm,su),Uo=qr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Vr(t,0|t[_t],n),e.h==2?tl(e,es,t):t.push(es(e.g)),!0)}),(function(e,t,n){if((t=Xr(kr,t))!=null&&t.length){n=tu(e,n);for(let i=0;i<t.length;i++)el(e.g,t[i]);eu(e,n)}}),su),sr=Ze((function(e,t,n){return e.h===0&&(Je(t,n,(e=es(e.g))===0?void 0:e),!0)}),Nm,su),xe=Ze((function(e,t,n){return e.h===0&&(Je(t,n,Zh(e.g)),!0)}),Om,Em),Ts=Ze((function(e,t,n){return e.h===0&&(Je(t,n,(e=Zh(e.g))===!1?void 0:e),!0)}),Om,Em),$e=qr((function(e,t,n){return e.h===2&&(e=Jh(e),Vr(t,0|t[_t],n).push(e),!0)}),(function(e,t,n){if((t=Xr(Xe,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&nl(i,s,zp(r))}}),iu),Ki=Ze((function(e,t,n){return e.h===2&&(Je(t,n,(e=Jh(e))===""?void 0:e),!0)}),km,iu),re=Ze((function(e,t,n){return e.h===2&&(Je(t,n,Jh(e)),!0)}),km,iu),Ve=(function(e,t,n=nu){return new Wr(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Ss(void 0,i),Vr(t,0|t[_t],n).push(i),Do(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Bm(e,t[r],n,i,s);1&(e=0|t[_t])||Be(t,1|e)}})),fe=sl((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[_t];return fm(t,o,r,n,Or(o)),Do(e,t=Yh(t,i,n),s),!0}),Bm),Hm=Ze((function(e,t,n){return e.h===2&&(Je(t,n,Sm(e)),!0)}),zm,wm),eM=qr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Vr(t,0|t[_t],n),e.h==2?tl(e,oi,t):t.push(oi(e.g)),!0)}),(function(e,t,n){if((t=Xr(em,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(kn(i,s,0),Hr(i.g,r))}}),ru),nM=Ze((function(e,t,n){return e.h===0&&(Je(t,n,(e=oi(e.g))===0?void 0:e),!0)}),Gm,ru),Ke=Ze((function(e,t,n){return e.h===0&&(Je(t,n,es(e.g)),!0)}),(function(e,t,n){(t=kr(t))!=null&&(t=parseInt(t,10),kn(e,n,0),el(e.g,t))}),Tm);class iM{constructor(t,n){var i=An;this.g=t,this.h=n,this.m=Zt,this.j=wt,this.defaultValue=void 0,this.l=i.Oa!=null?Zp:void 0}register(){qa(this)}}function hi(e,t){return new iM(e,t)}function is(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=xm(n,void 0,void 0,r);try{const o=new e,a=o.v;lu(t)(a,n);var s=o}finally{ym(n)}}return s}}function cl(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};Dm(this.v,t,Us(rl,al,ll,e)),wr(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var uf=class extends vt{constructor(e){super(e)}},df=[0,Ki,Ze((function(e,t,n){return e.h===2&&(Je(t,n,(e=Sm(e))===Rs()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof vt){const i=t.Ra;return void(i?(t=i(t),t!=null&&nl(e,n,$h(t,!0).buffer)):yr(eh,3))}if(Array.isArray(t))return void yr(eh,3)}zm(e,t,n)}),wm)];let Jl,ff=globalThis.trustedTypes;function pf(e){var t;return Jl===void 0&&(Jl=(function(){let n=null;if(!ff)return n;try{const i=s=>s;n=ff.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=Jl)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function da(e,...t){if(t.length===0)return pf(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return pf(n)}var Wm=[0,De,Ke,xe,-1,Uo,Ke,-1,xe],sM=class extends vt{constructor(e){super(e)}},Xm=[0,xe,re,xe,Ke,-1,qr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Vr(t,0|t[_t],n),e.h==2?tl(e,Gy,t):t.push(es(e.g)),!0)}),(function(e,t,n){if((t=Xr(kr,t))!=null&&t.length){n=tu(e,n);for(let i=0;i<t.length;i++)el(e.g,t[i]);eu(e,n)}}),Tm),re,-1,[0,xe,-1],Ke,xe,-1],qm=[0,3,xe,-1,2,[0,[2],De,fe,[0,Ze((function(e,t,n){return e.h===0&&(Je(t,n,oi(e.g)),!0)}),Gm,ru)]],[0,Ke,xe,Ke,xe,Ke,xe,re,-1],[0,[3,4],re,-1,fe,[0,De],fe,[0,Ke]],[0]],Ym=[0,re,-2],mf=class extends vt{constructor(e){super(e)}},jm=[0],$m=[0,De,xe,1,xe,-4],An=class extends vt{constructor(e){super(e,2)}},Ne={};Ne[336783863]=[0,re,xe,-1,De,[0,[1,2,3,4,5,6,7,8,9],fe,jm,fe,Xm,fe,Ym,fe,$m,fe,Wm,fe,[0,re,-2],fe,[0,re,Ke],fe,qm,fe,[0,Ke,-1,xe]],[0,re],xe,[0,[1,3],[2,4],fe,[0,Uo],-1,fe,[0,$e],-1,Ve,[0,re,-1]],re];var gf=[0,Zl,-1,Ts,-3,Zl,Uo,Ki,sr,Zl,-1,Ts,sr,Ts,-2,Ki];function me(e,t){Qa(e,3,t)}function Wt(e,t){Qa(e,4,t)}var dn=class extends vt{constructor(e){super(e,500)}o(e){return wt(this,0,7,e)}},po=[-1,{}],_f=[0,re,1,po],vf=[0,re,$e,po];function Bn(e,t){jh(e,1,dn,t)}function Me(e,t){Qa(e,10,t)}function Jt(e,t){Qa(e,15,t)}var Cn=class extends vt{constructor(e){super(e,500)}o(e){return wt(this,0,1001,e)}},Km=[-500,Ve,[-500,Ki,-1,$e,-3,[-2,Ne,xe],Ve,df,sr,-1,_f,vf,Ve,[0,Ki,Ts],Ki,gf,sr,$e,987,$e],4,Ve,[-500,re,-1,[-1,{}],998,re],Ve,[-500,re,$e,-1,[-2,{},xe],997,$e,-1],sr,Ve,[-500,re,$e,po,998,$e],$e,sr,_f,vf,Ve,[0,Ki,-1,po],$e,-2,gf,Ki,-1,Ts,[0,Ts,nM],978,po,Ve,df];Cn.prototype.g=cl(Km);var rM=is(Cn,Km),oM=class extends vt{constructor(e){super(e)}},Zm=class extends vt{constructor(e){super(e)}g(){return Ui(this,oM,1)}},Jm=[0,Ve,[0,De,Le,re,-1]],hl=is(Zm,Jm),aM=class extends vt{constructor(e){super(e)}},lM=class extends vt{constructor(e){super(e)}},Ql=class extends vt{constructor(e){super(e)}l(){return Zt(this,aM,2)}g(){return Ui(this,lM,5)}},Qm=is(class extends vt{constructor(e){super(e)}},[0,$e,Uo,cu,[0,Ke,[0,De,-3],[0,Le,-3],[0,De,-1,[0,Ve,[0,De,-2]]],Ve,[0,Le,-1,re,Le]],re,-1,ns,Ve,[0,De,Le],$e,ns]),t0=class extends vt{constructor(e){super(e)}},hr=is(class extends vt{constructor(e){super(e)}},[0,Ve,[0,Le,-4]]),e0=class extends vt{constructor(e){super(e)}},Fo=is(class extends vt{constructor(e){super(e)}},[0,Ve,[0,Le,-4]]),cM=class extends vt{constructor(e){super(e)}},hM=[0,De,-1,cu,Ke],n0=class extends vt{constructor(e){super(e)}};n0.prototype.g=cl([0,Le,-4,ns]);var uM=class extends vt{constructor(e){super(e)}},dM=is(class extends vt{constructor(e){super(e)}},[0,Ve,[0,1,De,re,Jm],ns]),xf=class extends vt{constructor(e){super(e)}},fM=class extends vt{constructor(e){super(e)}na(){const e=ve(this,1,void 0,void 0,um);return e??Rs()}},pM=class extends vt{constructor(e){super(e)}},i0=[1,2],mM=is(class extends vt{constructor(e){super(e)}},[0,Ve,[0,i0,fe,[0,cu],fe,[0,Hm],De,re],ns]),hu=class extends vt{constructor(e){super(e)}},s0=[0,re,De,Le,$e,-1],yf=class extends vt{constructor(e){super(e)}},gM=[0,xe,-1],Mf=class extends vt{constructor(e){super(e)}},Ca=[1,2,3,4,5,6],za=class extends vt{constructor(e){super(e)}g(){return ve(this,1,void 0,void 0,um)!=null}l(){return Xe(ve(this,2))!=null}},be=class extends vt{constructor(e){super(e)}g(){return tm(ve(this,2))??!1}},r0=[0,Hm,re,[0,De,ns,-1],[0,tM,ns]],Ie=[0,r0,xe,[0,Ca,fe,$m,fe,Xm,fe,Wm,fe,jm,fe,Ym,fe,qm],Ke],ul=class extends vt{constructor(e){super(e)}},uu=[0,Ie,Le,-1,De],_M=hi(502141897,ul);Ne[502141897]=uu;var vM=is(class extends vt{constructor(e){super(e)}},[0,[0,Ke,-1,Jy,eM],hM]),o0=class extends vt{constructor(e){super(e)}},a0=class extends vt{constructor(e){super(e)}},ah=[0,Ie,Le,[0,Ie],xe],xM=hi(508968150,a0);Ne[508968150]=[0,Ie,uu,ah,Le,[0,[0,r0]]],Ne[508968149]=ah;var Qs=class extends vt{constructor(e){super(e)}l(){return Zt(this,hu,2)}g(){ie(this,2)}},l0=[0,Ie,s0];Ne[478825465]=l0;var yM=class extends vt{constructor(e){super(e)}},c0=class extends vt{constructor(e){super(e)}},du=class extends vt{constructor(e){super(e)}},fu=class extends vt{constructor(e){super(e)}},h0=class extends vt{constructor(e){super(e)}},Sf=[0,Ie,[0,Ie],l0,-1],u0=[0,Ie,Le,De],pu=[0,Ie,Le],d0=[0,Ie,u0,pu,Le],MM=hi(479097054,h0);Ne[479097054]=[0,Ie,d0,Sf],Ne[463370452]=Sf,Ne[464864288]=u0;var SM=hi(462713202,fu);Ne[462713202]=d0,Ne[474472470]=pu;var EM=class extends vt{constructor(e){super(e)}},f0=class extends vt{constructor(e){super(e)}},p0=class extends vt{constructor(e){super(e)}},m0=class extends vt{constructor(e){super(e)}},mu=[0,Ie,Le,-1,De],lh=[0,Ie,Le,xe];m0.prototype.g=cl([0,Ie,pu,[0,Ie],uu,ah,mu,lh]);var g0=class extends vt{constructor(e){super(e)}},bM=hi(456383383,g0);Ne[456383383]=[0,Ie,s0];var _0=class extends vt{constructor(e){super(e)}},wM=hi(476348187,_0);Ne[476348187]=[0,Ie,gM];var v0=class extends vt{constructor(e){super(e)}},Ef=class extends vt{constructor(e){super(e)}},x0=[0,Ke,-1],TM=hi(458105876,class extends vt{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[_t];return e=bn(this,n),t=(function(i,s,r,o){var a=Ef;!o&&zr(i)&&(r=0|(s=i.v)[_t]);var l=Di(s,2);if(i=!1,l==null){if(o)return nf();l=[]}else if(l.constructor===Ii){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[_t])):l=[];if(o){if(!l.length)return nf();i||(i=!0,Ro(l))}else i&&(i=!1,yo(l),l=dm(l));return!i&&32&r&&Co(l,32),r=Fe(s,r,2,o=new Ii(l,a,Cy,void 0)),i||Ds(s,r),o})(this,t,n,e),!e&&Ef&&(t.ra=!0),t}});Ne[458105876]=[0,x0,Zy,[!0,ns,[0,re,-1,$e]],[0,Uo,xe,Ke]];var gu=class extends vt{constructor(e){super(e)}},y0=hi(458105758,gu);Ne[458105758]=[0,Ie,re,x0];var tc=class extends vt{constructor(e){super(e)}},bf=[0,Qy,-1,Ts],AM=class extends vt{constructor(e){super(e)}},M0=class extends vt{constructor(e){super(e)}},ch=[1,2];M0.prototype.g=cl([0,ch,fe,bf,fe,[0,Ve,bf]]);var S0=class extends vt{constructor(e){super(e)}},CM=hi(443442058,S0);Ne[443442058]=[0,Ie,re,De,Le,$e,-1,xe,Le],Ne[514774813]=mu;var E0=class extends vt{constructor(e){super(e)}},RM=hi(516587230,E0);function hh(e,t){return t=t?t.clone():new hu,e.displayNamesLocale!==void 0?ie(t,1,Io(e.displayNamesLocale)):e.displayNamesLocale===void 0&&ie(t,1),e.maxResults!==void 0?Fi(t,2,e.maxResults):"maxResults"in e&&ie(t,2),e.scoreThreshold!==void 0?Et(t,3,e.scoreThreshold):"scoreThreshold"in e&&ie(t,3),e.categoryAllowlist!==void 0?Na(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&ie(t,4),e.categoryDenylist!==void 0?Na(t,5,e.categoryDenylist):"categoryDenylist"in e&&ie(t,5),t}function b0(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function _u(e,t=-1,n=""){return{categories:e.map((i=>({index:On(i,1)??0??-1,score:Te(i,2)??0,categoryName:Xe(ve(i,3))??""??"",displayName:Xe(ve(i,4))??""??""}))),headIndex:t,headName:n}}function PM(e){const t={classifications:Ui(e,uM,1).map((n=>{var i;return _u(((i=Zt(n,Zm,4))==null?void 0:i.g())??[],On(n,2)??0,Xe(ve(n,3))??"")}))};return(function(n){return n==null?n:typeof n=="bigint"?(nh(n)?n=Number(n):(n=Po(64,n),n=nh(n)?Number(n):String(n)),n):Lo(n)?typeof n=="number"?kh(n):im(n):void 0})(ve(e,2,void 0,void 0,Ua))!=null&&(t.timestampMs=b0(ve(e,2,void 0,void 0,Ua)??cm)),t}function w0(e){var o,a;var t=xs(e,3,ii,vs()),n=xs(e,2,kr,vs()),i=xs(e,1,Xe,vs()),s=xs(e,9,Xe,vs());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:n[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=Zt(e,Ql,4))==null?void 0:o.l())&&(r.boundingBox={originX:On(t,1,Wi)??0,originY:On(t,2,Wi)??0,width:On(t,3,Wi)??0,height:On(t,4,Wi)??0,angle:0}),(a=Zt(e,Ql,4))==null?void 0:a.g().length)for(const l of Zt(e,Ql,4).g())r.keypoints.push({x:ve(l,1,void 0,Wi,ii)??0,y:ve(l,2,void 0,Wi,ii)??0,score:ve(l,4,void 0,Wi,ii)??0,label:Xe(ve(l,3,void 0,Wi))??""});return r}function dl(e){const t=[];for(const n of Ui(e,e0,1))t.push({x:Te(n,1)??0,y:Te(n,2)??0,z:Te(n,3)??0,visibility:Te(n,4)??0});return t}function mo(e){const t=[];for(const n of Ui(e,t0,1))t.push({x:Te(n,1)??0,y:Te(n,2)??0,z:Te(n,3)??0,visibility:Te(n,4)??0});return t}function wf(e){return Array.from(e,(t=>t>127?t-256:t))}function Tf(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let fa;Ne[516587230]=[0,Ie,mu,lh,Le],Ne[518928384]=lh;const LM=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function T0(e){if(e)return!0;if(fa===void 0)try{await WebAssembly.instantiate(LM),fa=!0}catch{fa=!1}return fa}async function pa(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await T0(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var nr=class{};function A0(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Af(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function C0(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function yt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Cf(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=C0(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Rf(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function Jn(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Xi(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}nr.forVisionTasks=function(e,t=!1){return pa("vision",e??da``,t)},nr.forTextTasks=function(e,t=!1){return pa("text",e??da``,t)},nr.forGenAiTasks=function(e,t=!1){return pa("genai",e??da``,t)},nr.forAudioTasks=function(e,t=!1){return pa("audio",e??da``,t)},nr.isSimdSupported=function(e=!1){return T0(e)};async function IM(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await Af(r),!self.ModuleFactory||o&&(await Af(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function ec(e,t){const n=Zt(e.baseOptions,za,1)||new za;typeof t=="string"?(ie(n,2,Io(t)),ie(n,1)):t instanceof Uint8Array&&(ie(n,1,Uh(t,!1)),ie(n,2)),wt(e.baseOptions,0,1,n)}function Pf(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function ut(e,t){e.C=Math.max(e.C,t)}function fl(e,t){e.B=new dn,wn(e.B,2,"PassThroughCalculator"),me(e.B,"free_memory"),Wt(e.B,"free_memory_unused_out"),Me(t,"free_memory"),Bn(t,e.B)}function Tr(e,t){me(e.B,t),Wt(e.B,t+"_unused_out")}function pl(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var uh=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){var n,i,s,r,o,a;if(t){const l=e.baseOptions||{};if((n=e.baseOptions)!=null&&n.modelAssetBuffer&&((i=e.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=Zt(this.baseOptions,za,1))!=null&&s.g()||(r=Zt(this.baseOptions,za,1))!=null&&r.l()||(o=e.baseOptions)!=null&&o.modelAssetBuffer||(a=e.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(h,c){let u=Zt(h.baseOptions,Mf,3);if(!u){var d=u=new Mf,f=new mf;fo(d,4,Ca,f)}"delegate"in c&&(c.delegate==="GPU"?(c=u,d=new sM,fo(c,2,Ca,d)):(c=u,d=new mf,fo(c,4,Ca,d))),wt(h.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((h=>{if(h.ok)return h.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${h.status})`)})).then((h=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(h),!0,!1,!1),ec(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)ec(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(h){const c=[];for(var u=0;;){const{done:d,value:f}=await h.read();if(d)break;c.push(f),u+=f.length}if(c.length===0)return new Uint8Array(0);if(c.length===1)return c[0];h=new Uint8Array(u),u=0;for(const d of c)h.set(d,u),u+=d.length;return h})(l.modelAssetBuffer).then((h=>{ec(this,h),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=rM(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,Pf(this)}finishProcessing(){this.g.finishProcessing(),Pf(this)}close(){this.B=void 0,this.g.closeGraph()}};function Ji(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}uh.prototype.close=uh.prototype.close;class DM{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Lf(e,t,n){const i=e.g;if(n=Ji(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function If(e,t){const n=e.g,i=Ji(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=Ji(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=Ji(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new DM(n,i,s,r)}function vu(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function UM(e,t,n,i){return vu(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=If(e,!0)),n=e.u):(e.A||(e.A=If(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function R0(e,t,n){return vu(e,t),e=Ji(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function P0(e,t,n){vu(e,t),e.B||(e.B=Ji(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function FM(e){var t;(t=e.g)==null||t.bindFramebuffer(e.g.FRAMEBUFFER,null)}var L0=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=Ji(e.createProgram(),"Failed to create WebGL program"),this.X=Lf(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Lf(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Si(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function dh(e){var t=Si(e,1);if(!t){if(t=Si(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=Ar(e);var n=xu(e);if(P0(n,i,I0(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function I0(e){let t=Si(e,2);if(!t){const n=Ar(e);t=U0(e);const i=dh(e),s=D0(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),fh(e)}return t}function Ar(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Ji(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function D0(e){if(e=Ar(e),!ma)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))ma=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");ma=e.R16F}return ma}function xu(e){return e.l||(e.l=new L0),e.l}function U0(e){const t=Ar(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Si(e,2);return n||(n=R0(xu(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function fh(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var ma,Ge=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Df===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Si(this,0)}ka(){return!!Si(this,1)}R(){return!!Si(this,2)}ja(){return(t=Si(e=this,0))||(t=dh(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return dh(this)}N(){return I0(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Ar(this),s=xu(this);i.activeTexture(i.TEXTURE1),n=R0(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=D0(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),P0(s,i,n),UM(s,i,!1,(()=>{U0(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),fh(this)})),FM(s),fh(this)}}e.push(n)}return new Ge(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ar(this).deleteTexture(Si(this,2)),Df=-1}};Ge.prototype.close=Ge.prototype.close,Ge.prototype.clone=Ge.prototype.clone,Ge.prototype.getAsWebGLTexture=Ge.prototype.N,Ge.prototype.getAsFloat32Array=Ge.prototype.ia,Ge.prototype.getAsUint8Array=Ge.prototype.ja,Ge.prototype.hasWebGLTexture=Ge.prototype.R,Ge.prototype.hasFloat32Array=Ge.prototype.ka,Ge.prototype.hasUint8Array=Ge.prototype.Fa;var Df=250;function jn(...e){return e.map((([t,n])=>({start:t,end:n})))}const NM=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Uf=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:A0()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),yt(this,i||"input_audio",(r=>{yt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){Jn(this,"__graph_config__",(t=>{e(t)})),yt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),yt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){yt(this,t,(i=>{const[s,r]=Cf(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){yt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){yt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){yt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){yt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){yt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){yt(this,t,(i=>{yt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){yt(this,t,(i=>{Rf(this,Object.keys(e),(s=>{Rf(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){yt(this,n,(s=>{yt(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){yt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){yt(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){yt(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){yt(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){yt(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){yt(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){yt(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)yt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){yt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){yt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){yt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){yt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){yt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){yt(this,t,(n=>{yt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){yt(this,n,(i=>{yt(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){yt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){yt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){yt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){yt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){yt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){yt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)yt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Jn(this,e,t),yt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Xi(this,e,t),yt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Jn(this,e,t),yt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Xi(this,e,t),yt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Jn(this,e,t),yt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Xi(this,e,t),yt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Jn(this,e,t),yt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Xi(this,e,t),yt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Jn(this,e,t),yt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Xi(this,e,t),yt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Jn(this,e,t),yt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Xi(this,e,t),yt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Jn(this,e,t),yt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Xi(this,e,t),yt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Jn(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),yt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Uf{get ga(){return this.i}pa(e,t,n){yt(this,t,(i=>{const[s,r]=Cf(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){Jn(this,e,t),yt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Xi(this,e,t),yt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var Uf,$n=class extends NM{};async function $t(e,t,n){return(async function(i,s,r,o){return IM(i,s,r,o)})(e,n.canvas??(A0()?void 0:document.createElement("canvas")),t,n)}function F0(e,t,n,i){if(e.U){const r=new n0;if(n!=null&&n.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Et(r,1,(s.left+s.right)/2),Et(r,2,(s.top+s.bottom)/2),Et(r,4,s.right-s.left),Et(r,3,s.bottom-s.top)}else Et(r,1,.5),Et(r,2,.5),Et(r,4,1),Et(r,3,1);if(n!=null&&n.rotationDegrees){if((n==null?void 0:n.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Et(r,5,-Math.PI*n.rotationDegrees/180),(n==null?void 0:n.rotationDegrees)%180!=0){const[o,a]=C0(t);n=Te(r,3)*a/o,s=Te(r,4)*o/a,Et(r,4,n),Et(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function Kn(e,t,n){var i;if((i=e.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");F0(e,t,n,e.C+1)}function ui(e,t,n,i){var s;if(!((s=e.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");F0(e,t,n,i)}function Cr(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Ge([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var Tn=class extends uh{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new L0}l(e,t=!0){if("runningMode"in e&&ie(this.baseOptions,2,So(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};Tn.prototype.close=Tn.prototype.close;var In=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},wt(e=this.h=new ul,0,1,t=new be),Et(this.h,2,.5),Et(this.h,3,.3)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Et(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Et(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Kn(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},ui(this,e,n,t),this.j}m(){var e=new Cn;Me(e,"image_in"),Me(e,"norm_rect_in"),Jt(e,"detections");const t=new An;ci(t,_M,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect_in"),Wt(n,"DETECTIONS:detections"),n.o(t),Bn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Qm(r),this.j.detections.push(w0(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};In.prototype.detectForVideo=In.prototype.G,In.prototype.detect=In.prototype.F,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=async function(e,t){return $t(In,e,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(e,t){return $t(In,e,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(e,t){return $t(In,e,t)};var yu=jn([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Mu=jn([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Su=jn([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),N0=jn([474,475],[475,476],[476,477],[477,474]),Eu=jn([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),bu=jn([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),O0=jn([469,470],[470,471],[471,472],[472,469]),wu=jn([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),k0=[...yu,...Mu,...Su,...Eu,...bu,...wu],B0=jn([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Ff(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Ee=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,wt(e=this.h=new a0,0,1,t=new be),this.A=new o0,wt(this.h,0,3,this.A),this.u=new ul,wt(this.h,0,2,this.u),Fi(this.u,4,1),Et(this.u,2,.5),Et(this.A,2,.5),Et(this.h,4,.5)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numFaces"in e&&Fi(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Et(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Et(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Ff(this),Kn(this,e,t),this.j}G(e,t,n){return Ff(this),ui(this,e,n,t),this.j}m(){var e=new Cn;Me(e,"image_in"),Me(e,"norm_rect"),Jt(e,"face_landmarks");const t=new An;ci(t,xM,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Wt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Bn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Fo(r),this.j.faceLandmarks.push(dl(i));ut(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{ut(this,i)})),this.outputFaceBlendshapes&&(Jt(e,"blendshapes"),Wt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=hl(r),this.j.faceBlendshapes.push(_u(i.g()??[]));ut(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{ut(this,i)}))),this.outputFacialTransformationMatrixes&&(Jt(e,"face_geometry"),Wt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=Zt(i=vM(r),cM,2))&&this.j.facialTransformationMatrixes.push({rows:On(i,1)??0??0,columns:On(i,2)??0??0,data:xs(i,3,ii,vs()).slice()??[]});ut(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ee.prototype.detectForVideo=Ee.prototype.G,Ee.prototype.detect=Ee.prototype.F,Ee.prototype.setOptions=Ee.prototype.o,Ee.createFromModelPath=function(e,t){return $t(Ee,e,{baseOptions:{modelAssetPath:t}})},Ee.createFromModelBuffer=function(e,t){return $t(Ee,e,{baseOptions:{modelAssetBuffer:t}})},Ee.createFromOptions=function(e,t){return $t(Ee,e,t)},Ee.FACE_LANDMARKS_LIPS=yu,Ee.FACE_LANDMARKS_LEFT_EYE=Mu,Ee.FACE_LANDMARKS_LEFT_EYEBROW=Su,Ee.FACE_LANDMARKS_LEFT_IRIS=N0,Ee.FACE_LANDMARKS_RIGHT_EYE=Eu,Ee.FACE_LANDMARKS_RIGHT_EYEBROW=bu,Ee.FACE_LANDMARKS_RIGHT_IRIS=O0,Ee.FACE_LANDMARKS_FACE_OVAL=wu,Ee.FACE_LANDMARKS_CONTOURS=k0,Ee.FACE_LANDMARKS_TESSELATION=B0;var Tu=jn([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Nf(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Of(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function kf(e,t=!0){const n=[];for(const s of e){var i=hl(s);e=[];for(const r of i.g())i=t&&On(r,1)!=null?On(r,1)??0:-1,e.push({score:Te(r,2)??0,index:i,categoryName:Xe(ve(r,3))??""??"",displayName:Xe(ve(r,4))??""??""});n.push(e)}return n}var _n=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wt(e=this.j=new h0,0,1,t=new be),this.u=new fu,wt(this.j,0,2,this.u),this.D=new du,wt(this.u,0,3,this.D),this.A=new c0,wt(this.u,0,2,this.A),this.h=new yM,wt(this.j,0,3,this.h),Et(this.A,2,.5),Et(this.u,4,.5),Et(this.D,2,.5)}get baseOptions(){return Zt(this.j,be,1)}set baseOptions(e){wt(this.j,0,1,e)}o(e){var s,r,o,a;if(Fi(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Et(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Et(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Qs,n=t,i=hh(e.cannedGesturesClassifierOptions,(s=Zt(this.h,Qs,3))==null?void 0:s.l());wt(n,0,2,i),wt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&((r=Zt(this.h,Qs,3))==null||r.g());return e.customGesturesClassifierOptions?(wt(n=t=new Qs,0,2,i=hh(e.customGesturesClassifierOptions,(o=Zt(this.h,Qs,4))==null?void 0:o.l())),wt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&((a=Zt(this.h,Qs,4))==null||a.g()),this.l(e)}Ha(e,t){return Nf(this),Kn(this,e,t),Of(this)}Ia(e,t,n){return Nf(this),ui(this,e,n,t),Of(this)}m(){var e=new Cn;Me(e,"image_in"),Me(e,"norm_rect"),Jt(e,"hand_gestures"),Jt(e,"hand_landmarks"),Jt(e,"world_hand_landmarks"),Jt(e,"handedness");const t=new An;ci(t,MM,this.j);const n=new dn;wn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Wt(n,"HAND_GESTURES:hand_gestures"),Wt(n,"LANDMARKS:hand_landmarks"),Wt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Wt(n,"HANDEDNESS:handedness"),n.o(t),Bn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Fo(r);const o=[];for(const a of Ui(i,e0,1))o.push({x:Te(a,1)??0,y:Te(a,2)??0,z:Te(a,3)??0,visibility:Te(a,4)??0});this.landmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=hr(r);const o=[];for(const a of Ui(i,t0,1))o.push({x:Te(a,1)??0,y:Te(a,2)??0,z:Te(a,3)??0,visibility:Te(a,4)??0});this.worldLandmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...kf(i,!1)),ut(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...kf(i)),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Bf(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}_n.prototype.recognizeForVideo=_n.prototype.Ia,_n.prototype.recognize=_n.prototype.Ha,_n.prototype.setOptions=_n.prototype.o,_n.createFromModelPath=function(e,t){return $t(_n,e,{baseOptions:{modelAssetPath:t}})},_n.createFromModelBuffer=function(e,t){return $t(_n,e,{baseOptions:{modelAssetBuffer:t}})},_n.createFromOptions=function(e,t){return $t(_n,e,t)},_n.HAND_CONNECTIONS=Tu;var nn=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wt(e=this.h=new fu,0,1,t=new be),this.u=new du,wt(this.h,0,3,this.u),this.j=new c0,wt(this.h,0,2,this.j),Fi(this.j,3,1),Et(this.j,2,.5),Et(this.u,2,.5),Et(this.h,4,.5)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numHands"in e&&Fi(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Et(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Et(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Kn(this,e,t),Bf(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ui(this,e,n,t),Bf(this)}m(){var e=new Cn;Me(e,"image_in"),Me(e,"norm_rect"),Jt(e,"hand_landmarks"),Jt(e,"world_hand_landmarks"),Jt(e,"handedness");const t=new An;ci(t,SM,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Wt(n,"LANDMARKS:hand_landmarks"),Wt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Wt(n,"HANDEDNESS:handedness"),n.o(t),Bn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Fo(r),this.landmarks.push(dl(i));ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=hr(r),this.worldLandmarks.push(mo(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=hl(l);const h=[];for(const c of i.g())h.push({score:Te(c,2)??0,index:On(c,1)??0??-1,categoryName:Xe(ve(c,3))??""??"",displayName:Xe(ve(c,4))??""??""});a.push(h)}o.call(r,...a),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};nn.prototype.detectForVideo=nn.prototype.G,nn.prototype.detect=nn.prototype.F,nn.prototype.setOptions=nn.prototype.o,nn.createFromModelPath=function(e,t){return $t(nn,e,{baseOptions:{modelAssetPath:t}})},nn.createFromModelBuffer=function(e,t){return $t(nn,e,{baseOptions:{modelAssetBuffer:t}})},nn.createFromOptions=function(e,t){return $t(nn,e,t)},nn.HAND_CONNECTIONS=Tu;var z0=jn([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function zf(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Gf(e){try{if(!e.D)return e.h;e.D(e.h)}finally{pl(e)}}function ga(e,t){e=Fo(e),t.push(dl(e))}var de=class extends Tn{constructor(e,t){super(new $n(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,wt(e=this.j=new m0,0,1,t=new be),this.I=new du,wt(this.j,0,2,this.I),this.W=new EM,wt(this.j,0,3,this.W),this.u=new ul,wt(this.j,0,4,this.u),this.O=new o0,wt(this.j,0,5,this.O),this.A=new f0,wt(this.j,0,6,this.A),this.M=new p0,wt(this.j,0,7,this.M),Et(this.u,2,.5),Et(this.u,3,.3),Et(this.O,2,.5),Et(this.A,2,.5),Et(this.A,3,.3),Et(this.M,2,.5),Et(this.I,2,.5)}get baseOptions(){return Zt(this.j,be,1)}set baseOptions(e){wt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Et(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Et(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Et(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Et(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Et(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Et(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Et(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,zf(this),Kn(this,e,i),Gf(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,zf(this),ui(this,e,s,t),Gf(this)}m(){var e=new Cn;Me(e,"input_frames_image"),Jt(e,"pose_landmarks"),Jt(e,"pose_world_landmarks"),Jt(e,"face_landmarks"),Jt(e,"left_hand_landmarks"),Jt(e,"left_hand_world_landmarks"),Jt(e,"right_hand_landmarks"),Jt(e,"right_hand_world_landmarks");const t=new An,n=new uf;wn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))ie(s,2,Ja(r,0,Eo));else{if(!(typeof r=="string"||r instanceof si||Ih(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ji(s,2,Uh(r,!1),Rs())}})(n,this.j.g());const i=new dn;wn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),jh(i,8,uf,n),me(i,"IMAGE:input_frames_image"),Wt(i,"POSE_LANDMARKS:pose_landmarks"),Wt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Wt(i,"FACE_LANDMARKS:face_landmarks"),Wt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Wt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Wt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Wt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Bn(e,i),fl(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{ga(s,this.h.poseLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=hr(s),o.push(mo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{ut(this,s)})),this.outputPoseSegmentationMasks&&(Wt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Tr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Cr(this,s,!0,!this.D)],ut(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],ut(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{ga(s,this.h.faceLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{ut(this,s)})),this.outputFaceBlendshapes&&(Jt(e,"extra_blendshapes"),Wt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=hl(s),o.push(_u(s.g()??[]))),ut(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{ut(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{ga(s,this.h.leftHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=hr(s),o.push(mo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{ga(s,this.h.rightHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=hr(s),o.push(mo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{ut(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};de.prototype.detectForVideo=de.prototype.G,de.prototype.detect=de.prototype.F,de.prototype.setOptions=de.prototype.o,de.createFromModelPath=function(e,t){return $t(de,e,{baseOptions:{modelAssetPath:t}})},de.createFromModelBuffer=function(e,t){return $t(de,e,{baseOptions:{modelAssetBuffer:t}})},de.createFromOptions=function(e,t){return $t(de,e,t)},de.HAND_CONNECTIONS=Tu,de.POSE_CONNECTIONS=z0,de.FACE_LANDMARKS_LIPS=yu,de.FACE_LANDMARKS_LEFT_EYE=Mu,de.FACE_LANDMARKS_LEFT_EYEBROW=Su,de.FACE_LANDMARKS_LEFT_IRIS=N0,de.FACE_LANDMARKS_RIGHT_EYE=Eu,de.FACE_LANDMARKS_RIGHT_EYEBROW=bu,de.FACE_LANDMARKS_RIGHT_IRIS=O0,de.FACE_LANDMARKS_FACE_OVAL=wu,de.FACE_LANDMARKS_CONTOURS=k0,de.FACE_LANDMARKS_TESSELATION=B0;var Dn=class extends Tn{constructor(e,t){super(new $n(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},wt(e=this.h=new g0,0,1,t=new be)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return wt(this.h,0,2,hh(e,Zt(this.h,hu,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},Kn(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},ui(this,e,n,t),this.j}m(){var e=new Cn;Me(e,"input_image"),Me(e,"norm_rect"),Jt(e,"classifications");const t=new An;ci(t,bM,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),me(n,"IMAGE:input_image"),me(n,"NORM_RECT:norm_rect"),Wt(n,"CLASSIFICATIONS:classifications"),n.o(t),Bn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=PM(dM(i)),ut(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Dn.prototype.classifyForVideo=Dn.prototype.ta,Dn.prototype.classify=Dn.prototype.sa,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(e,t){return $t(Dn,e,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(e,t){return $t(Dn,e,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(e,t){return $t(Dn,e,t)};var vn=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect",!0),this.h=new _0,this.embeddings={embeddings:[]},wt(e=this.h,0,1,t=new be)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){var t=this.h,n=Zt(this.h,yf,2);return n=n?n.clone():new yf,e.l2Normalize!==void 0?ie(n,1,So(e.l2Normalize)):"l2Normalize"in e&&ie(n,1),e.quantize!==void 0?ie(n,2,So(e.quantize)):"quantize"in e&&ie(n,2),wt(t,0,2,n),this.l(e)}za(e,t){return Kn(this,e,t),this.embeddings}Aa(e,t,n){return ui(this,e,n,t),this.embeddings}m(){var e=new Cn;Me(e,"image_in"),Me(e,"norm_rect"),Jt(e,"embeddings_out");const t=new An;ci(t,wM,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Wt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Bn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=mM(i),this.embeddings=(function(r){return{embeddings:Ui(r,pM,1).map((o=>{var h,c;const a={headIndex:On(o,3)??0??-1,headName:Xe(ve(o,4))??""??""};var l=o.v;return pm(l,0|l[_t],xf,Kl(o,1))!==void 0?(o=xs(o=Zt(o,xf,Kl(o,1),void 0),1,ii,vs()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((c=(h=Zt(o,fM,Kl(o,2),void 0))==null?void 0:h.na())==null?void 0:c.h())??l),a})),timestampMs:b0(ve(r,2,void 0,void 0,Ua)??cm)}})(i),ut(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};vn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Tf(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Tf(wf(e.quantizedEmbedding),wf(t.quantizedEmbedding))}return e},vn.prototype.embedForVideo=vn.prototype.Aa,vn.prototype.embed=vn.prototype.za,vn.prototype.setOptions=vn.prototype.o,vn.createFromModelPath=function(e,t){return $t(vn,e,{baseOptions:{modelAssetPath:t}})},vn.createFromModelBuffer=function(e,t){return $t(vn,e,{baseOptions:{modelAssetBuffer:t}})},vn.createFromOptions=function(e,t){return $t(vn,e,t)};var ph=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};function OM(e){var n,i;const t=(function(s){return Ui(s,dn,1)})(e.ca()).filter((s=>(Xe(ve(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(n=Zt(t[0],An,7))==null?void 0:n.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{e.u[Number(r)]=Xe(ve(s,1))??""}))}function Vf(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Hf(e){try{const t=new ph(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{pl(e)}}ph.prototype.close=ph.prototype.close;var cn=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new gu,this.A=new v0,wt(this.h,0,3,this.A),wt(e=this.h,0,1,t=new be)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?ie(this.h,2,Io(e.displayNamesLocale)):"displayNamesLocale"in e&&ie(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){OM(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Vf(this),Kn(this,e,i),Hf(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Vf(this),ui(this,e,s,t),Hf(this)}Da(){return this.u}m(){var e=new Cn;Me(e,"image_in"),Me(e,"norm_rect");const t=new An;ci(t,y0,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),n.o(t),Bn(e,n),fl(this,e),this.outputConfidenceMasks&&(Jt(e,"confidence_masks"),Wt(n,"CONFIDENCE_MASKS:confidence_masks"),Tr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Cr(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(Jt(e,"category_mask"),Wt(n,"CATEGORY_MASK:category_mask"),Tr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Cr(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),Jt(e,"quality_scores"),Wt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};cn.prototype.getLabels=cn.prototype.Da,cn.prototype.segmentForVideo=cn.prototype.La,cn.prototype.segment=cn.prototype.segment,cn.prototype.setOptions=cn.prototype.o,cn.createFromModelPath=function(e,t){return $t(cn,e,{baseOptions:{modelAssetPath:t}})},cn.createFromModelBuffer=function(e,t){return $t(cn,e,{baseOptions:{modelAssetBuffer:t}})},cn.createFromOptions=function(e,t){return $t(cn,e,t)};var mh=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};mh.prototype.close=mh.prototype.close;var Qn=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new gu,this.u=new v0,wt(this.h,0,3,this.u),wt(e=this.h,0,1,t=new be)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new M0,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new tc;ji(r,3,So(!0),!1),ji(r,1,oo(t.keypoint.x),0),ji(r,2,oo(t.keypoint.y),0),fo(i,1,ch,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new AM;for(r of t.scribble)ji(t=new tc,3,So(!0),!1),ji(t,1,oo(r.x),0),ji(t,2,oo(r.y),0),jh(a,1,tc,t);fo(i,2,ch,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Kn(this,e,s);t:{try{const a=new mh(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{pl(this)}o=void 0}return o}m(){var e=new Cn;Me(e,"image_in"),Me(e,"roi_in"),Me(e,"norm_rect_in");const t=new An;ci(t,y0,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),me(n,"IMAGE:image_in"),me(n,"ROI:roi_in"),me(n,"NORM_RECT:norm_rect_in"),n.o(t),Bn(e,n),fl(this,e),this.outputConfidenceMasks&&(Jt(e,"confidence_masks"),Wt(n,"CONFIDENCE_MASKS:confidence_masks"),Tr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Cr(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(Jt(e,"category_mask"),Wt(n,"CATEGORY_MASK:category_mask"),Tr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Cr(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),Jt(e,"quality_scores"),Wt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Qn.prototype.segment=Qn.prototype.segment,Qn.prototype.setOptions=Qn.prototype.o,Qn.createFromModelPath=function(e,t){return $t(Qn,e,{baseOptions:{modelAssetPath:t}})},Qn.createFromModelBuffer=function(e,t){return $t(Qn,e,{baseOptions:{modelAssetBuffer:t}})},Qn.createFromOptions=function(e,t){return $t(Qn,e,t)};var Un=class extends Tn{constructor(e,t){super(new $n(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},wt(e=this.h=new S0,0,1,t=new be)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?ie(this.h,2,Io(e.displayNamesLocale)):"displayNamesLocale"in e&&ie(this.h,2),e.maxResults!==void 0?Fi(this.h,3,e.maxResults):"maxResults"in e&&ie(this.h,3),e.scoreThreshold!==void 0?Et(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&ie(this.h,4),e.categoryAllowlist!==void 0?Na(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&ie(this.h,5),e.categoryDenylist!==void 0?Na(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&ie(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Kn(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},ui(this,e,n,t),this.j}m(){var e=new Cn;Me(e,"input_frame_gpu"),Me(e,"norm_rect"),Jt(e,"detections");const t=new An;ci(t,CM,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),me(n,"IMAGE:input_frame_gpu"),me(n,"NORM_RECT:norm_rect"),Wt(n,"DETECTIONS:detections"),n.o(t),Bn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Qm(r),this.j.detections.push(w0(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Un.prototype.detectForVideo=Un.prototype.G,Un.prototype.detect=Un.prototype.F,Un.prototype.setOptions=Un.prototype.o,Un.createFromModelPath=async function(e,t){return $t(Un,e,{baseOptions:{modelAssetPath:t}})},Un.createFromModelBuffer=function(e,t){return $t(Un,e,{baseOptions:{modelAssetBuffer:t}})},Un.createFromOptions=function(e,t){return $t(Un,e,t)};var gh=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){var e;(e=this.segmentationMasks)==null||e.forEach((t=>{t.close()}))}};function Wf(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Xf(e){try{const t=new gh(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{pl(e)}}gh.prototype.close=gh.prototype.close;var xn=class extends Tn{constructor(e,t){super(new $n(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,wt(e=this.h=new E0,0,1,t=new be),this.A=new p0,wt(this.h,0,3,this.A),this.j=new f0,wt(this.h,0,2,this.j),Fi(this.j,4,1),Et(this.j,2,.5),Et(this.A,2,.5),Et(this.h,4,.5)}get baseOptions(){return Zt(this.h,be,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numPoses"in e&&Fi(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Et(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Et(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,Wf(this),Kn(this,e,i),Xf(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Wf(this),ui(this,e,s,t),Xf(this)}m(){var e=new Cn;Me(e,"image_in"),Me(e,"norm_rect"),Jt(e,"normalized_landmarks"),Jt(e,"world_landmarks"),Jt(e,"segmentation_masks");const t=new An;ci(t,RM,this.h);const n=new dn;wn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),me(n,"IMAGE:image_in"),me(n,"NORM_RECT:norm_rect"),Wt(n,"NORM_LANDMARKS:normalized_landmarks"),Wt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Bn(e,n),fl(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Fo(r),this.landmarks.push(dl(i));ut(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],ut(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=hr(r),this.worldLandmarks.push(mo(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],ut(this,i)})),this.outputSegmentationMasks&&(Wt(n,"SEGMENTATION_MASK:segmentation_masks"),Tr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Cr(this,r,!0,!this.u))),ut(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};xn.prototype.detectForVideo=xn.prototype.G,xn.prototype.detect=xn.prototype.F,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(e,t){return $t(xn,e,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(e,t){return $t(xn,e,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(e,t){return $t(xn,e,t)},xn.POSE_CONNECTIONS=z0;const kM="galaxy-tree-mediapipe-",G0="galaxy-tree-mediapipe-v0.10.35",_a="./mediapipe/wasm",qf="./mediapipe/hand_landmarker.task",Yf=["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm","https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm"],BM=["https://cdn.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task","https://fastly.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task"],nc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},ic={loader:5e4,wasm:1e6,model:1e6};async function zM(e){if(!(!(e!=null&&e.keys)||!(e!=null&&e.delete)))try{const t=await e.keys();await Promise.all(t.filter(n=>n.startsWith(kM)&&n!==G0).map(n=>e.delete(n)))}catch{}}async function GM(e,t){if(!(e!=null&&e.open))return null;t.cleaned||(t.cleaned=!0,await zM(e));try{return await e.open(G0)}catch{return null}}async function VM(e,{expectedBytes:t=0,onChunk:n,onActivity:i}={}){var u,d,f;const s=Number((d=(u=e==null?void 0:e.headers)==null?void 0:u.get)==null?void 0:d.call(u,"content-length"))||0,r=Math.max(s,t||0);if(!((f=e==null?void 0:e.body)!=null&&f.getReader)){const g=new Uint8Array(await e.arrayBuffer());i==null||i();const x=Math.max(r,g.byteLength);return n==null||n(g.byteLength,x),g}const o=e.body.getReader(),a=[];let l=0;for(;;){const{done:g,value:x}=await o.read();if(g)break;if(x!=null&&x.byteLength){i==null||i(),a.push(x),l+=x.byteLength;const m=Math.max(r,l);n==null||n(Math.min(l,m),m)}}const h=new Uint8Array(l);let c=0;for(const g of a)h.set(g,c),c+=g.byteLength;return h}async function HM(e,{fetchFn:t,timeoutMs:n=2e4,maxTimeoutMs:i,expectedBytes:s=0,minBytes:r=1,onChunk:o}){var f,g,x,m,p,T;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const a=new AbortController,l=i??(n>=1e3?Math.max(n*6,12e4):Math.max(n*4,200));let h=0;const c=()=>a.abort(new Error("Request timeout")),u=()=>{clearTimeout(h),h=setTimeout(c,n)};u();const d=setTimeout(c,l);try{const v=await t(e,{signal:a.signal});u();const _=(((g=(f=v==null?void 0:v.headers)==null?void 0:f.get)==null?void 0:g.call(f,"content-type"))||"").toLowerCase();if(!(v!=null&&v.ok)||_.includes("text/html"))throw(T=(m=(x=v==null?void 0:v.body)==null?void 0:x.cancel)==null?void 0:(p=m.call(x)).catch)==null||T.call(p,()=>{}),new Error(`无效资源响应 (${(v==null?void 0:v.status)||0}): ${e}`);const R=await VM(v,{expectedBytes:s,onChunk:o,onActivity:u});if(R.byteLength<r)throw new Error(`模型文件大小异常 (${R.byteLength})`);return R}catch(v){throw a.signal.aborted?a.signal.reason instanceof Error?a.signal.reason:new Error("Request timeout"):v}finally{clearTimeout(h),clearTimeout(d)}}function WM({fetchFn:e=(s=>(s=globalThis.fetch)==null?void 0:s.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:n=2e4,maxTimeoutMs:i}={}){const r=new Map,o=new Map,a={cleaned:!1};async function l({cacheKey:c,url:u,urls:d,expectedBytes:f=0,minBytes:g=1,contentType:x="application/octet-stream",onProgress:m}){if(r.has(c)){const v=r.get(c);return m==null||m(v.byteLength,v.byteLength),v}if(o.has(c)){const v=o.get(c);return m&&(v.listeners.add(m),v.loaded>0&&m(v.loaded,v.total)),v.promise}const p={loaded:0,total:f||g,listeners:new Set(m?[m]:[]),promise:null},T=(v,_)=>{p.loaded=v,p.total=_;for(const R of p.listeners)R(v,_)};p.promise=(async()=>{const v=`./mediapipe-cache/${c}`,_=await GM(t,a);if(_)try{const C=await _.match(v);if(C){const E=new Uint8Array(await C.arrayBuffer());if(E.byteLength>=g)return r.set(c,E),T(E.byteLength,E.byteLength),E}}catch{}const R=Array.isArray(d)&&d.length?d:[u];let S=null,w=null;for(const C of R)try{S=await HM(C,{fetchFn:e,timeoutMs:n,maxTimeoutMs:i,expectedBytes:f,minBytes:g,onChunk:T});break}catch(E){w=E}if(!S)throw w;if(r.set(c,S),_&&typeof Response<"u")try{await _.put(v,new Response(S,{headers:{"Content-Type":x,"Content-Length":String(S.byteLength)}}))}catch{}return T(S.byteLength,S.byteLength),S})(),o.set(c,p);try{return await p.promise}finally{o.delete(c),p.listeners.clear()}}async function h({loaderFile:c="vision_wasm_internal.js",wasmFile:u="vision_wasm_internal.wasm",onProgress:d}={}){const f=[{loaded:0,total:nc[c]||322044},{loaded:0,total:nc[u]||11153617},{loaded:0,total:nc["hand_landmarker.task"]}];let g=0,x=-1;const m=()=>{if(!d)return;const S=f.reduce((E,y)=>E+y.loaded,0),w=Math.max(1,f.reduce((E,y)=>E+y.total,0));let C=Math.floor(S/w*100);C=g<f.length?Math.min(99,Math.max(0,C)):100,C>x&&(x=C,d(C))},p=(S,w)=>w.then(C=>(f[S].loaded=C.byteLength,f[S].total=C.byteLength,g++,m(),C)),T=S=>(w,C)=>{f[S].loaded=w,f[S].total=Math.max(f[S].total,C),m()},[v,_,R]=await Promise.all([p(0,l({cacheKey:c,url:`${_a}/${c}`,urls:[`${_a}/${c}`,...Yf.map(S=>`${S}/${c}`)],expectedBytes:f[0].total,minBytes:ic.loader,contentType:"application/javascript",onProgress:T(0)})),p(1,l({cacheKey:u,url:`${_a}/${u}`,urls:[`${_a}/${u}`,...Yf.map(S=>`${S}/${u}`)],expectedBytes:f[1].total,minBytes:ic.wasm,contentType:"application/wasm",onProgress:T(1)})),p(2,l({cacheKey:"hand_landmarker.task",url:qf,urls:[qf,...BM],expectedBytes:f[2].total,minBytes:ic.model,contentType:"application/octet-stream",onProgress:T(2)}))]);return{loaderBytes:v,wasmBytes:_,modelBytes:R}}return{loadAsset:l,loadBundle:h}}const jf=WM(),va=[3,2,1],XM=140,qM=2200,YM=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class jM{constructor(t={}){var n;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((n=this.previewCanvas)==null?void 0:n.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(n=>{this.onStateChange({active:!1,loading:!0,progress:n,message:n>=100?"初始化手势引擎…":`加载模型 ${n}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(n){this.stop(),this.loading=!1;const i=this._friendlyError(n);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await nr.forVisionTasks(""),n=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:n,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var n;if(this.preloadScheduled||this.handLandmarker||(n=navigator.connection)!=null&&n.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await jf.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:n,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await jf.loadBundle({loaderFile:n,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),h={wasmLoaderPath:a,wasmBinaryPath:l},c=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await nn.createFromOptions(h,c("GPU"))}catch{return await nn.createFromOptions(h,c("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}_friendlyError(t){const n=(t==null?void 0:t.name)||"";return n==="NotAllowedError"||n==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":n==="NotFoundError"||n==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":n==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":n==="AbortError"||/timeout/i.test((t==null?void 0:t.message)||"")?"手势模型下载超时，当前网络较慢，请稍后重试。":n==="TypeError"||/failed to fetch|networkerror/i.test((t==null?void 0:t.message)||"")?"手势模型下载失败，请检查网络连接后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,n){t===this.lastLabelText&&n===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=n,this.onGestureLabel(t,n))}_loop(){var s;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),n=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const r=performance.now(),o=this.handLandmarker.detectForVideo(this.video,t),a=performance.now()-r,l=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(l,a*2.2));const h=((s=o==null?void 0:o.landmarks)==null?void 0:s[0])||null;this._processLandmarks(h,t),this.previewVisible&&this._drawSkeleton(h)}catch(r){console.warn("Hand detection error:",r)}}(this.handState.detected||n)&&this.onFrame(this.handState,i)}_processLandmarks(t,n){var C,E;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),l=[8,12,16,20];let h=0,c=0;for(const[y,P]of l.entries()){const O=Math.hypot(t[P].x-o.x,t[P].y-o.y);h+=O;const N=t[P-2],H=Math.hypot(N.x-o.x,N.y-o.y);O-H>a*.2&&(c|=1<<y)}const u=h/(4*a),d=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,f=c===7?3:c===3?2:c===1?1:0,g=this._trackFireworksGesture(d>=.36&&!this.isPinching?f:0,n),x=(t[4].x+t[8].x)*.5,m=(t[4].y+t[8].y)*.5,p=Math.max(0,Math.min(1,(1-x-.1)/.8)),T=Math.max(0,Math.min(1,(m-.1)/.8));(!r||d>=.44)&&(this.handState.pointerX=p,this.handState.pointerY=T),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const v=(C=this.video)!=null&&C.videoWidth&&((E=this.video)!=null&&E.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,_=Math.hypot((t[9].x-o.x)*v,t[9].y-o.y),R=Math.hypot((t[5].x-t[17].x)*v,t[5].y-t[17].y),S=Math.max(_,R*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=S:Math.abs(S-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(S-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let w="移手旋转 · 远近缩放";if(d<.36){this.pinchReleaseSince=0;const y=!this.isPinching;this.isPinching=!0;const P=this.handState.ndcX,O=this.handState.ndcY;this.hasPhotos()?(w="捏合 · 聚焦照片",y&&this.onPinchGrab(P,O)):(w="捏合 · 撒落星光",n-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=n,this.onPinchSpark(P,O))),this.pendingMode=null}else this.isPinching&&(d>.56?this.pinchReleaseSince?n-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=n:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:g||f===3?(w=g||"稳住三指 · 准备烟花",this.pendingMode=null):u>1.72?(w="张掌 · 星云散开",this._debounceMode("SCATTER",n)):u<1.18?(w="握拳 · 聚合成树",this._debounceMode("TREE",n)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=d<.44||this.isPinching,this._emitLabel(w,!0)}_trackFireworksGesture(t,n){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(n>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=n;else if(t!==i.pose&&n-i.since>=XM&&(i.pose=t,t===va[i.step]?i.step++:i.step=t===va[0]?1:0,i.deadline=n+qM,i.step===va.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${va[i.step]}`:""}_debounceMode(t,n){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=n;return}n-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=n+900)}_drawSkeleton(t){const n=this.previewCanvas,i=this.previewCtx;if(!(!n||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,n.width,n.height),this.hadSkeleton=!1);return}i.clearRect(0,0,n.width,n.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of YM){const o=(1-t[s].x)*n.width,a=t[s].y*n.height,l=(1-t[r].x)*n.width,h=t[r].y*n.height;i.moveTo(o,a),i.lineTo(l,h)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*n.width,o=t[s].y*n.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,n;this.stop(),(n=(t=this.handLandmarker)==null?void 0:t.close)==null||n.call(t),this.handLandmarker=null}}const $M="GalaxyTreePhotosDB",ti="photos",KM=1;function ZM(e,{maxSide:t=1024,quality:n=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let h=Math.max(1,Math.round(a.width*l)),c=Math.max(1,Math.round(a.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=h,u.height=c,d.fillStyle="#09070c",d.fillRect(0,0,h,c),d.drawImage(a,0,0,h,c);const f=u.toDataURL("image/jpeg",n),g=f.endsWith("==")?2:f.endsWith("=")?1:0,x=(f.length-23)*3/4-g;if(f.startsWith("data:image/jpeg;base64,")&&x<=i){s({dataUrl:f,width:h,height:c});return}if(Math.max(h,c)<=64){r(new Error("无法将照片压缩到分享大小"));return}h=Math.max(1,Math.floor(h*.8)),c=Math.max(1,Math.floor(c*.8))}},a.src=o.result},o.readAsDataURL(e)})}class JM{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,n)=>{const i=indexedDB.open($M,KM);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(ti)||r.createObjectStore(ti,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>n(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(ti,"readonly").objectStore(ti).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ti,"readwrite");i.objectStore(ti).put(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async remove(t){if(this.memory=this.memory.filter(n=>n.id!==t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ti,"readwrite");i.objectStore(ti).delete(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const n=this.db.transaction(ti,"readwrite");n.objectStore(ti).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}}const Au=1.7,_h=4,QM=2.36,$f="#ffd082",tS="#fff7e2",Rr=e=>Math.max(0,Math.min(1,e)),eS=e=>1-(1-Rr(e))**3,Kf=(e,t)=>Array.from((e||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function eo(e){const t=document.createElement("canvas");t.width=t.height=48;const n=t.getContext("2d"),i=n.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,tS),i.addColorStop(.23,e),i.addColorStop(.43,e+"38"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(0,0,48,48),t}function go(e,t,n,i,s){e.drawImage(t,n-s,i-s,s*2,s*2)}const vh=e=>"400 "+e+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function nS(e,t,n,i){if(i(e)<=t*1.18)return[e];const s=Array.from(e);let r=[e],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),h=s.slice(a).join("").trim();if(!l||!h)continue;const c=/^[，、。！？；：,.!?;:]/.test(h)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(h))+(c?n*1.35:0);u<o&&(o=u,r=[l,h])}return r}function iS(e,t,n,i,s){const r=i*1.18,o=r*n.length;e.width=Math.ceil(s+16),e.height=Math.ceil(o+i*.36+16),t.font=vh(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",n.forEach((c,u)=>{const d=e.height/2+(u-(n.length-1)/2)*r;t.fillText(c,e.width/2,d),t.strokeText(c,e.width/2,d)});const a=t.getImageData(0,0,e.width,e.height).data,l=[],h=Math.max(1,Math.sqrt(e.width*e.height/36e3));for(let c=0;c<e.height;c+=h)for(let u=0;u<e.width;u+=h)a[(Math.floor(c)*e.width+Math.floor(u))*4+3]>120&&l.push([u-e.width/2+(Math.random()-.5)*h,c-e.height/2+(Math.random()-.5)*h,Math.random()]);return{points:l,height:o}}function sS(e,t,n,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=v=>r.measureText(v).width,a=Math.min(n*(n>=820?.076:.125),i*.132,118),l=n*.86;r.font=vh(a);const h=[e,t].filter(Boolean).map(v=>nS(v,l,a,o)),c=Math.max(...h.flat().map(o)),u=h.reduce((v,_)=>v+_.length,0),d=Math.min(a,a*l/c,i*.65/(1.18*u+.3));r.font=vh(d);const f=h.map(v=>Math.max(...v.map(o))),g=h.map((v,_)=>iS(s,r,v,d,f[_])),x=g.length>1?d*.3:0,m=u*d*1.18+x;let T=i*.49-m/2;for(const v of g)v.y=T+v.height/2,T+=v.height+x;return g}function qi(e,t,n,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(h,c)=>{const u=c>=o,d=u?a:o,f=(c%o+Math.random())*(2*Math.PI/d),g=Math.random(),x=u?.27+g*.44:.75+g*.35;return{vx:Math.cos(f)*x,vy:Math.sin(f)*x,life:.8+Math.random()*(Au-.8),size:u?2.5+g*2.5:4+g*3.5,seed:g,core:u}});return{x:e,y:t,start:n,color:i,sprite:s,scale:r,sparks:l}}function rS(e,t){const n=["left","left","right","left","right","right","right","left","right","left"];return n.slice(0,t?8:n.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,h=.19+.37*o,c=.48+.5*s,[u,d]=e[(s*3+Math.floor(s/4))%e.length],f=(t?.72:.86)+.31*o;return qi(l,h,c,u,d,f,t?42:62)})}const oS=(e,t,n)=>Math.min(t*.46,n*.34,325)*e.scale,Zf=(e,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*e;function aS(e,t,n,i,s,r,o){const a=eS(1+t/.56),l=Math.min(s*.38,285),h=i+(1-a)*l;e.strokeStyle=r,e.lineWidth=1.35,e.globalAlpha=.8*a,e.beginPath(),e.moveTo(n-11*(1-a),h),e.lineTo(n-14*(1-a),h+20*a),e.stroke();for(let c=4;c>=0;c--)e.globalAlpha=(1-c*.18)*a,go(e,o,n-11*(1-a),h+c*5,7-c*.8)}function Jf(e,t,n,i,s,r=oS(t,i,s)){const o=n-t.start;if(o<-.56||o>=Au)return;const a=t.x*i,l=t.y*s;if(e.strokeStyle=t.color,e.lineWidth=1.35,o<0){aS(e,o,a,l,s,t.color,t.sprite);return}const h=Zf(r,o),c=Zf(r,o-.11),u=o*o*44,d=1-Rr(o/.21);d>0&&(e.globalAlpha=d*.9,go(e,t.sprite,a,l,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const g=a+f.vx*h,x=l+f.vy*h+u,m=Rr((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));e.globalAlpha=m*.53,e.beginPath(),e.moveTo(a+f.vx*c,l+f.vy*c+u-o*9),e.lineTo(g,x),e.stroke(),e.globalAlpha=m,go(e,t.sprite,g,x,f.size),f.core&&f.seed>.65&&o>.27&&(e.globalAlpha=m*.7,go(e,t.sprite,g+f.vx*8,x+9+o*10,2.8))}}function lS(e,t,n,i,s,r,o,a){const l=r?0:Rr((i-_h+1.05)/1.05),h=r?0:Math.exp(-i*5),c=1-.16*h,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;e.fillStyle=o.textColor;for(const d of t)for(const[f,g,x]of d.points){const m=x*Math.PI*2,p=n/2+f*c+Math.cos(m)*l*38,T=u+(d.y+g-u)*c+(16+Math.sin(m)*31)*l,v=.9+x*.8,_=r?.94:.72+.27*Math.cos(i*5+x*31);e.globalAlpha=Math.min(1,s*_*(1+.26*h)),e.fillRect(p-v*.5,T-v*.5,v,v),x>.93&&go(e,a,p,T,3.8+h*2)}}function Qf(e,t,n,i){const s=t-e.start;if(s<-.56||s>=Au)return;const r=Math.max(-.75,Math.min(.75,(e.x-.5)*1.5));e.launched||(e.launched=!0,i("launch",{pan:r,big:n})),s>=0&&!e.bursted&&(e.bursted=!0,i("burst",{pan:r,big:n}))}class cS{constructor(t,n,i=()=>{}){this.canvas=t,this.getTheme=n,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,n,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){n();return}const r=Kf(t.sender,16),o=Kf(t.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=eo("#ffb54b"),h=eo("#ff826f"),c=eo("#a2bbff"),u=eo("#e9a9ff"),d=a?[]:i?rS([["#ffc877",l],["#ffad92",h],["#b9caff",c],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[qi(.17,.25,.54,"#ffc877",l,1.03),qi(.8,.21,.72,"#b9caff",c,.94),qi(.31,.4,.94,"#ffad92",h,.85),qi(.71,.43,1.14,$f,l,1.06),qi(.105,.51,1.47,"#b9caff",c,.69),qi(.89,.55,1.67,"#f2bdff",u,.81)],f=a?null:qi(.5,.49,i?d.at(-1).start+.95:QM,$f,l,1,304),g=f?f.start+.3:0;let x=0,m=0,p,T,v,_,R=0,S=!1;const w=C=>{if(T!==void 0&&(R+=Math.min(.12,(C-T)/1e3)),T=C,R>=g+_h){this.cancel(),n();return}const E=this.canvas.clientWidth||window.innerWidth,y=this.canvas.clientHeight||window.innerHeight;if(E!==x||y!==m){x=E,m=y;const N=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(E*N),this.canvas.height=Math.round(y*N),s.setTransform(N,0,0,N,0,0),p=sS(r,o,E,y)}const P=this.getTheme();P!==v&&(v=P,_=eo(v.accent),f&&(f.color=v.accent,f.sprite=_)),s.globalAlpha=1,s.clearRect(0,0,x,m);const O=R-g;if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const H of d)Qf(H,R,!1,this.onSound),Jf(s,H,R,x,m);const N=Math.min(x*.47,m*.59,460);Qf(f,R,!0,this.onSound),Jf(s,f,R,x,m,N)}if(O>=0){S||(S=!0,this.onSound("chime"));const H=(a?1:.48+.52*Rr(O/.22))*Rr((_h-O)/1.05);lS(s,p,x,O,H,a,v,_)}this.frame=requestAnimationFrame(w)};this.frame=requestAnimationFrame(w)}}const ao={greeting:"Merry Christmas",blessing:{to:"TO: 亲爱的你",lines:["圣诞快乐！","但愿这个冬天，爱与好运同在，","在无法预料的未来里，","我们平安就好。","祝眉目舒展，顺问冬安。"],fireworkText:"圣诞快乐"}},yi=25;class hS{constructor({experience:t,handController:n,photoStore:i,sound:s=null,onOpeningPlaybackChange:r}){var o,a;this.experience=t,this.handController=n,this.photoStore=i,this.sound=s,this.openingPlaying=!1,this.onOpeningPlaybackChange=r,this.greetingEl=document.getElementById("greeting"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new cS(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(l,h)=>{var c;return(c=this.sound)==null?void 0:c.playFireworkEvent(l,h)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessing={to:ao.blessing.to,lines:[...ao.blessing.lines],sender:"",fireworkText:ao.blessing.fireworkText},this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.savedGreeting=ao.greeting,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(a=(o=this.sound)==null?void 0:o.setOnChange)==null||a.call(o,()=>this.syncSoundUI()),this.storedPhotosReady=this._loadStoredPhotos(),this.setToolbarHidden(!0)}_getBlessingChars(t=this.blessing){const n=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(n))}_preloadBlessingFonts(t=this.blessing){var r;const n=this._getBlessingChars(t),i=n.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(n.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const h of o)for(const c of h||[])a.add(c);const l=a.size>0&&Array.from(a).every(h=>h.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,n=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},n);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}cancelIntroPoetry(){this.plainFireworksActive||this.finale.cancel(),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var n;!!this.openingPlaying!==t&&(this.openingPlaying=t,(n=this.onOpeningPlaybackChange)==null||n.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing)return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,n=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||n.then(h=>{h&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(h,c)=>{const u=setTimeout(h,c);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((h,c)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,c+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(h=>{const c=document.createElement("div");c.className="poetry-line",this.poetryLinesEl.appendChild(c);const u=Array.from(h);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{c.textContent=u.slice(0,f+1).join(""),c.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{this._clearIntroPoetry();const h=this.poetryRunId;await this.storedPhotosReady,h===this.poetryRunId&&this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of f3){const n=uo[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=n.swatch,i.title=n.name,i.setAttribute("aria-label",`切换${n.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent="单指旋转 · 双指缩放 · 点击撒星光":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光/照片 · G 抓照片 · Space 暂停 · X 星云"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}_showToast(t,n=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},n))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",n=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(n,4500)}applyThemeUI(t){const n=uo[t];if(!n)return;const i=document.documentElement.style;i.setProperty("--accent",n.accent),i.setProperty("--accent-soft",n.accentSoft),i.setProperty("--greeting-color",n.textColor),i.setProperty("--greeting-shadow",n.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",n=this.experience.mode==="FOCUS",i=t||n;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t)}updateStatus({count:t,ms:n,mode:i,theme:s,fps:r}){const o=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":"圣诞树",a=r?` · ${r} FPS`:"",l=n!==void 0?` · ${n} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${o}${a}${l}`}syncPhotoFireworksUI(t,n){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),n&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const n of t)this.experience.photoWall.addPhoto(n);this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r;const t=this.experience.photoWall.items,n=t.length;if(this.photoBadge.textContent=String(n),this.photoBadge.classList.toggle("hidden",n===0),this.photoModalTitle&&(this.photoModalTitle.textContent=`星河照片挂件（${n} / ${yi}）`),this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=n>=yi),n>=yi&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${yi} 张照片，如需更换请先删除已有照片。`):n<yi&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus(""),this.photoGrid.innerHTML="",!n){const o=document.createElement("div");o.className="photo-empty",o.textContent="暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="photo-thumb-card",a.title="点击在 3D 场景中聚焦观赏";const l=document.createElement("img");l.src=o.dataUrl,l.alt="照片挂件";const h=document.createElement("button");h.type="button",h.className="photo-thumb-del",h.textContent="×",h.title="删除照片",h.addEventListener("click",async c=>{var u;c.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(o.id)),this.experience.photoWall.removePhoto(o.id),this.experience.focusedPhotoId===o.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),a.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(o.id),this.syncModeUI()}),a.appendChild(l),a.appendChild(h),this.photoGrid.appendChild(a)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var n,i;this.camCollapsed=!!t,(n=this.camHud)==null||n.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:n,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||n||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(n&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,n){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!n),n||this.updateReticle({visible:!1})}updateReticle({visible:t,x:n=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const h=(n*this.viewportW).toFixed(1),c=(i*this.viewportH).toFixed(1);(!o.visible||h!==o.px||c!==o.py)&&(this.handReticle.style.translate=`calc(${h}px - 50%) calc(${c}px - 50%)`,o.px=h,o.py=c),o.visible=!0}syncFullscreenUI(){if(!this.btnFull)return;const t=!!_r();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,h,c;const t=!!((r=this.sound)!=null&&r.isPlaying),n=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||n,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",n),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":n?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=n?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((h=this.hintEl)!=null&&h.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(c=this._updateHintText)==null||c.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var n;const t=await((n=this.sound)==null?void 0:n.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(_r()){kp();return}if(!Np()){this._showFullscreenFallbackTip();return}Op().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const n=this.btnToolbarHide.closest(".toolbar"),i=t?n.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,n.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,n,i,s,r,o,a,l,h,c,u,d;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var g;const f=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(f),this.syncModeUI(),(g=this.sound)==null||g.playSfx(f==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",f=>{this.experience.setQuality(f.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(n=this.btnCamCollapse)==null||n.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(i=this.btnPhotos)==null||i.addEventListener("click",()=>this.openPhotoModal()),(s=this.btnPhotoClose)==null||s.addEventListener("click",()=>this.closePhotoModal()),(r=this.photoModal)==null||r.addEventListener("click",f=>{f.target===this.photoModal&&this.closePhotoModal()}),(o=this.btnPhotoUpload)==null||o.addEventListener("click",()=>this.photoInput.click()),(a=this.photoInput)==null||a.addEventListener("change",async f=>{var v;const g=Array.from(f.target.files||[]);if(f.target.value="",!g.length)return;const x=Math.max(0,yi-this.experience.photoWall.items.length);if(x<=0){this._setPhotoModalStatus(`每位用户最多上传 ${yi} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const m=g.slice(0,x),p=g.length-m.length;let T=0;for(const _ of m){if(this.experience.photoWall.items.length>=yi)break;try{const R=await ZM(_),S={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...R};await((v=this.photoStore)==null?void 0:v.add(S)),this.experience.photoWall.addPhoto(S),T++}catch(R){console.warn("Upload photo skipped:",R)}}p>0?this._setPhotoModalStatus(`每位用户最多上传 ${yi} 张照片，已添加前 ${T} 张（超出 ${p} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(l=this.btnPhotoClear)==null||l.addEventListener("click",async()=>{var f;await((f=this.photoStore)==null?void 0:f.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var g;const f=this.experience.mode;this.experience.resetView(),this.syncModeUI(),f!=="TREE"&&((g=this.sound)==null||g.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(h=this.btnToolbarHide)==null||h.addEventListener("click",()=>this.setToolbarHidden(!0)),(c=this.btnToolbarShow)==null||c.addEventListener("click",()=>this.setToolbarHidden(!1)),(u=this.btnSound)==null||u.addEventListener("click",()=>{var f;return(f=this.sound)==null?void 0:f.toggle()}),(d=this.btnMusicNext)==null||d.addEventListener("click",()=>this._switchTrack()),document.addEventListener("keydown",f=>{var m,p,T,v,_;if(f.key==="Escape"){if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const g=(m=document.activeElement)==null?void 0:m.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(g))return;const x=f.key.toLowerCase();if(f.code==="Space"){if(g==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;f.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(x==="x"||x==="2"){const R=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(R),this.syncModeUI(),(p=this.sound)==null||p.playSfx(R==="SCATTER"?"explode":"gather")}else if(x==="t"||x==="1"){const R=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),R!=="TREE"&&((T=this.sound)==null||T.playSfx("gather"))}else if(x==="r"){const R=this.experience.mode;this.experience.resetView(),this.syncModeUI(),R!=="TREE"&&((v=this.sound)==null||v.playSfx("gather"))}else x==="i"?(this.experience.replayIntro(),this.syncModeUI()):x==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():x==="f"?this._toggleFullscreen():x==="h"?this.setToolbarHidden(!this.toolbarHidden):x==="m"?(_=this.sound)==null||_.toggle():x==="n"&&this._switchTrack()})}}const sc=[{id:"jingleBells",name:"🔔 Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"✨ Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"🎄 We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}],uS="./audio/fireworks/",dS={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},rc=(e,t,n)=>Math.max(t,Math.min(n,e)),fS="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function pS(e,t){return new Promise((n,i)=>{const s=e.decodeAudioData(t,n,i);s&&typeof s.then=="function"&&s.then(n,i)})}class mS{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null}get isPlaying(){return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return sc[this.currentTrackIdx]||sc[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const n=t.userAgent||"";return/iPhone|iPad|iPod/i.test(n)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const n=(t=globalThis.navigator)==null?void 0:t.audioSession;n&&n.type!=="playback"&&(n.type="playback")}catch{}}_primeIOSAudio(t){var n,i,s,r,o;if(!((n=globalThis.navigator)!=null&&n.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio(fS);l.playsInline=!0,(i=l.setAttribute)==null||i.call(l,"playsinline",""),(s=l.setAttribute)==null||s.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const a=(o=(r=this._iosHtmlAudio).play)==null?void 0:o.call(r);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const a=t.createBuffer(1,1,22050),l=t.createBufferSource();l.buffer=a,l.connect(t.destination),l.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const n=this._getAudioContextCtor();if(!n)return null;this._configureAudioSession();const i=new n;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const h=i.createDynamicsCompressor();return h.threshold.value=-10,h.knee.value=16,h.ratio.value=4,h.attack.value=.003,h.release.value=.18,h.connect(this.masterGain),h})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let h=0;h<o;h++)l[h]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const n=[];for(const[i,s]of Object.entries(dS))for(const r of s)n.push(globalThis.fetch(uS+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?pS(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(n).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:n=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const h=l[Math.floor(Math.random()*l.length)],c=a.createBufferSource();c.buffer=h,c.playbackRate&&(c.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,c.connect(u),n&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=rc(n,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return c.start(a.currentTime+o),!0}_duckMusic(t=2.4){if(this.ctx&&this.musicGain){const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.48,n+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.9,n+.8)},t*1e3)}playBellNote(t,n=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,h=a.createGain();if(h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+n),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=rc(o,-.85,.85),h.connect(f),f.connect(r)}else h.connect(r);const c=a.createOscillator();c.type="sine",c.frequency.setValueAtTime(t,l),c.connect(h),c.start(l),c.stop(l+n+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(h),u.start(l),u.stop(l+n+.02),[c,u]}playWarmPad(t,n=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,n*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a),a.connect(this.musicGain);for(const l of t){const h=s.createOscillator();h.type="triangle",h.frequency.setValueAtTime(l,r),h.connect(o),h.start(r),h.stop(r+n+.03)}}playSleighShaker(t=.065,n=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=this.currentTrack,n=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};n(),this.musicTimer=globalThis.setInterval(n,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0)}playFireworkLaunch({pan:t=0,big:n=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:n?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:n=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=n?"burst":"burstSmall",s=n?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),n||Math.random()<.65){const o=n?"crackle":"crackleSmall",a=n?"crackleSmall":"crackle",l={pan:rc(t+(Math.random()-.5)*.35,-.85,.85),volume:n?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const n=this.ctx;if(!(!n||n.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=n.currentTime,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=n.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,n={}){t==="launch"?this.playFireworkLaunch(n):t==="burst"?this.playFireworkBurst(n):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const n=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(n[this.sparkIndex++%n.length],.28,.08,0,this.sfxGain)}markSceneReady(){var t;if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(((t=this.ctx)==null?void 0:t.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;const n=this._isIOS();if(n&&!t&&!this.ctx)return!1;this._configureAudioSession();const i=this.ensureAudio();if(n&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&(i==null?void 0:i.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%sc.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&((t=this.ctx)==null?void 0:t.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var n,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((n=this.ctx)==null?void 0:n.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&((i=this.ctx)==null?void 0:i.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const gS=document.getElementById("scene"),_S=document.getElementById("webgl-error"),vS=document.getElementById("webgl-error-title"),xS=document.getElementById("webgl-error-text");document.title=`${ao.greeting} · 星河粒子圣诞树`;function V0(e){vS.textContent="无法启动 3D 星河场景",xS.textContent=e,_S.classList.remove("hidden")}async function yS(){var h;const e=new mS({deferStart:!0}),t=c=>{var u,d;(d=(u=c.target)==null?void 0:u.closest)!=null&&d.call(u,"#btn-sound, #btn-music-next")||e.unlock({fromGesture:!0})};for(const c of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(c,t,{capture:!0,passive:!0});const n=()=>e.unlock({fromGesture:!0});typeof((h=window.WeixinJSBridge)==null?void 0:h.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},n):document.addEventListener("WeixinJSBridgeReady",n,{once:!0}),document.addEventListener("visibilitychange",()=>e.setPageHidden(document.hidden));let i=null,s;const r=()=>s==null?void 0:s.setPlaying(!a.introCompleted||!!(i!=null&&i.openingPlaying)||a.photoFireworks.playing),o=new JM,a=new ty(gS,{onStatus:c=>i==null?void 0:i.updateStatus(c),onError:c=>V0(c),onSpark:()=>{var c;return e.playSpark((((c=a._ndc)==null?void 0:c.x)||0)*.65)},onFireworkSound:(c,u)=>e.playFireworkEvent(c,u),onFirstFrame:()=>{e.markSceneReady(),setTimeout(()=>{e.isPendingUnlock&&(i==null||i.showAutoplayHint())},180)},onIntroStart:()=>{document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),r()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{i==null||i.playIntroPoetry(),r(),l.schedulePreload()},onFocusChange:c=>{i==null||i.syncModeUI(),c&&e.playSfx("flip")},onReticleUpdate:c=>i==null?void 0:i.updateReticle(c),onCanvasTap:()=>s==null?void 0:s.toggleControls(),onPhotoFireworksChange:(c,u)=>{i==null||i.syncPhotoFireworksUI(c,u),r()},playFireworksWithoutPhotos:c=>i.playFireworksWithoutPhotos(c)}),l=new jM({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:c=>i==null?void 0:i.handleCamState(c),onGestureLabel:(c,u)=>i==null?void 0:i.handleGestureLabel(c,u),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onModeCommand:c=>{a.photoFireworks.playing||c==="SCATTER"&&a.mode==="FOCUS"||a.mode!==c&&(a.setMode(c),i==null||i.syncModeUI(),e.playSfx(c==="SCATTER"?"explode":"gather"))},hasPhotos:()=>a.photoWall.hasVisiblePhotos()&&(a.mode==="SCATTER"||a.mode==="FOCUS"),onPinchGrab:(c,u)=>{a.grabNearestPhoto(c,u,!0)},onPinchRelease:()=>a.releasePinchedPhoto(),onPinchSpark:(c,u)=>{a.triggerSparkAtNDC(c,u)},onFrame:(c,u)=>{a.applyHandInput(c,u)}});i=new hS({experience:a,handController:l,photoStore:o,sound:e,onOpeningPlaybackChange:r}),s=K3(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),a.mobile,()=>i.setToolbarHidden(!0)),r(),i.updateStatus({count:a.treeParticles.particleCount,mode:a.mode,theme:a.targetTheme.name})}yS().catch(e=>{console.error(e),V0((e==null?void 0:e.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
