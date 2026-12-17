(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Yu=[{id:"victory",name:"HMS Victory",voyage:"Trafalgar",year:1805,page:"./victory.html",portrait:new URL(""+new URL("victory-CGamJaws.webp",import.meta.url).href,import.meta.url)},{id:"resolute",name:"HMS Resolute",voyage:"Arctic expedition",year:1852,page:"./index.html",portrait:new URL(""+new URL("resolute-D0eZIwVO.webp",import.meta.url).href,import.meta.url)}],Ah=document.querySelector(".fleet"),Ci=document.createElement("dialog");Ci.className="cabinet";Ci.setAttribute("aria-labelledby","fleet-title");Ci.innerHTML=`
  <div class="collection">
    <button class="close-cabinet" aria-label="Close collection">×</button>
    <h2 id="fleet-title">The ship collection</h2>
    <nav aria-label="Choose a ship">
      ${Yu.map(n=>`
        <a class="bottle" href="${n.page}" ${Ah.dataset.ship===n.id?'aria-current="page"':""}>
          <span class="glass"><img loading="lazy" alt="" src="${n.portrait}"></span>
          <span class="ledge"></span>
          <span class="engraving">${n.name}<span>${n.voyage} · ${n.year}</span></span>
        </a>`).join("")}
    </nav>
  </div>`;document.body.append(Ci);Ah.onclick=()=>Ci.showModal();Ci.addEventListener("click",n=>{(n.target===Ci||n.target instanceof Element&&n.target.closest(".close-cabinet, [aria-current]"))&&(n.preventDefault(),Ci.close())});const _a=86400,ul=3600;function Zu(n){return Math.floor(n/2)*1.32+n%2*.39}const Ku=[{start:0,name:"Middle watch"},{start:4,name:"Morning watch"},{start:8,name:"Forenoon watch"},{start:12,name:"Afternoon watch"},{start:16,name:"First dog watch"},{start:18,name:"Last dog watch"},{start:20,name:"First watch"}];function Vv(n,t=Ku){const e=n%_a/ul;let i=0;for(;i+1<t.length&&t[i+1].start<=e;)i++;const s=i+Math.floor(n/_a)*t.length,r=t[i],a=Math.floor((e-r.start)*2)||(r.start===18?4:8);return{name:r.name,number:s,on:s%2===0?"Port":"Starboard",bells:a}}function $u(n,t){const e=t.surnames[n%t.surnames.length];return`${t.given[(n*7+Math.floor(n/30)*9)%t.given.length]} ${e}`}function Wv(n,t,e,i){return t+n*e%i}function Xv(n,t,e){return n.map((i,s)=>e(s,$u(s,t),i))}function qv(n,t){return n.qualifications.includes(t)}class Yv{roles=new Map;tags=new Map;constructor(t){for(const e of t){const i=this.roles.get(e.role);i?i.push(e):this.roles.set(e.role,[e]);for(const s of e.qualifications){const r=this.tags.get(s);r?r.push(e):this.tags.set(s,[e])}}}role(t){return this.roles.get(t)??[]}qualified(t){return this.tags.get(t)??[]}}function Zv(n){return n.yearsAtSea*.65+n.energy*.09+n.warmth*.03+n.lessons/ul*.15}class Kv{capacity;occupants;constructor(t){this.capacity=t,this.occupants=new Array(t).fill(void 0)}isFreeFor(t,e){const i=this.occupants[t];return i===void 0||i===e}claim(t,e){this.occupants[t]=e}release(t){this.occupants[t]=void 0}findFree(t,e){for(let i=0;i<this.capacity;i++){const s=(t+i)%this.capacity;if(this.isFreeFor(s,e))return s}}}const $v=[7,12,17.5],Jv=900,Qv=.7,Ju={name:"Breakfast",food:"porridge and cocoa",stove:"Making cocoa and porridge",colour:14268023},Qu={name:"Dinner",food:"preserved beef and potatoes",stove:"Simmering the preserved beef",colour:9062704},ju={name:"Supper",food:"soup and ship’s biscuit",stove:"Making soup and ship’s biscuit",colour:11957558};function jv(n){const t=n%_a/ul;return t<4||t>=15?ju:t<10?Ju:Qu}function tf(n){return n.station?.activity==="meal"&&(n.lastMeal??0)>=(n.dutySince??0)}const fl="187",_s={ROTATE:0,DOLLY:1,PAN:2},fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ef=0,zl=1,nf=2,Zs=1,sf=2,Ws=3,zi=0,Cn=1,gn=2,xs=0,vs=1,er=2,Gl=3,Hl=4,rf=5,hs=100,of=101,af=102,lf=103,cf=104,hf=200,uf=201,ff=202,df=203,Rh=204,Ch=205,pf=206,mf=207,gf=208,_f=209,xf=210,vf=211,Mf=212,Sf=213,yf=214,xa=0,va=1,Ma=2,nr=3,Sa=4,ya=5,ba=6,wa=7,dl=0,bf=1,wf=2,mi=0,Ph=1,Lh=2,Dh=3,Ih=4,Nh=5,Uh=6,Oh=7,Fh=300,ws=301,ir=302,Co=303,Po=304,Gi=1e3,pi=1001,Ea=1002,xn=1003,Ef=1004,mr=1005,hn=1006,Lo=1007,ni=1008,Nn=1009,Bh=1010,kh=1011,sr=1012,pl=1013,oi=1014,qn=1015,Kn=1016,ml=1017,gl=1018,Es=1020,zh=35902,Gh=35899,Hh=1021,Vh=1022,ii=1023,Pi=1026,Ai=1027,ur=1028,_l=1029,Hi=1030,xl=1031,vl=1033,Qr=33776,jr=33777,to=33778,eo=33779,Ta=35840,Aa=35841,Ra=35842,Ca=35843,Pa=36196,La=37492,Da=37496,Ia=37488,Na=37489,oo=37490,Ua=37491,Oa=37808,Fa=37809,Ba=37810,ka=37811,za=37812,Ga=37813,Ha=37814,Va=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ka=37821,$a=36492,Ja=36494,Qa=36495,ja=36283,tl=36284,ao=36285,el=36286,Tf=3200,lo=0,Af=1,Ti="",Ln="srgb",co="srgb-linear",ho="linear",Ie="srgb",Do=7680,Rf=519,Cf=512,Pf=513,Lf=514,Wh=515,Df=516,If=517,Xh=518,qh=519,Yh=35044,no=35048,Vl="300 es",Yn=2e3,rr=2001;function Nf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uf(){const n=uo("canvas");return n.style.display="block",n}const Wl={};function fo(...n){const t="THREE."+n.shift();console.log(t,...n)}function Zh(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=Zh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function be(...n){n=Zh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ms(...n){const t=n.join(" ");t in Wl||(Wl[t]=!0,Kt(...n))}function Of(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Ff={[xa]:xa,[Ma]:ba,[Sa]:Sa,[nr]:ya,[va]:va,[ba]:Ma,[wa]:wa,[ya]:nr};class Di{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const Ks=Math.PI/180,or=180/Math.PI;function xi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Ml(n,t){return(n%t+t)%t}function Bf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function kf(n,t,e){return n!==t?(e-n)/(t-n):0}function $s(n,t,e){return(1-e)*n+e*t}function zf(n,t,e,i){return $s(n,t,1-Math.exp(-e*i))}function Gf(n,t=1){return t-Math.abs(Ml(n,t*2)-t)}function Hf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Vf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Wf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Xf(n,t){return n+Math.random()*(t-n)}function qf(n){return n*(.5-Math.random())}function Yf(n){n!==void 0&&(Xl=n);let t=Xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zf(n){return n*Ks}function Kf(n){return n*or}function $f(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Jf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qf(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sl(n,t){if(t.constructor===Float32Array)return n;const e=yo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function yl(n,t){if(t.constructor===Float32Array)return n;const e=yo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const si={DEG2RAD:Ks,RAD2DEG:or,generateUUID:xi,clamp:ce,euclideanModulo:Ml,mapLinear:Bf,inverseLerp:kf,lerp:$s,damp:zf,pingpong:Gf,smoothstep:Hf,smootherstep:Vf,randInt:Wf,randFloat:Xf,randFloatSpread:qf,seededRandom:Yf,degToRad:Zf,radToDeg:Kf,isPowerOfTwo:$f,ceilPowerOfTwo:Jf,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Qf,normalize:yl,denormalize:Sl},Ol=class Ol{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;let ut=Ol;class vn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*x;p<0&&(u=-u,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){const v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,a=Math.sin(a*v)/b,l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+x*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+x*a;const v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fl=class Fl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fl.prototype.isVector3=!0;let C=Fl;const Io=new C,ql=new vn,Bl=class Bl{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],b=s[4],M=s[7],T=s[2],E=s[5],_=s[8];return r[0]=o*x+a*v+l*T,r[3]=o*p+a*b+l*E,r[6]=o*m+a*M+l*_,r[1]=c*x+h*v+f*T,r[4]=c*p+h*b+f*E,r[7]=c*m+h*M+f*_,r[2]=u*x+d*v+g*T,r[5]=u*p+d*b+g*E,r[8]=u*m+d*M+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(t,e)),this}rotate(t){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-t)),this}translate(t,e){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bl.prototype.isMatrix3=!0;let ne=Bl;const No=new ne,Yl=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){const n={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[co]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}const xe=jf();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yi;class td{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yi===void 0&&(Yi=uo("canvas")),Yi.width=t.width,Yi.height=t.height;const s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Yi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=uo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ed=0;class bl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uo(s[o].image)):r.push(Uo(s[o]))}else r=Uo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?td.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let nd=0;const Oo=new C;class wn extends Di{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,i=pi,s=pi,r=hn,o=ni,a=ii,l=Nn,c=wn.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=xi(),this.name="",this.source=new bl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Fh;wn.DEFAULT_ANISOTROPY=1;const kl=class kl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(d+1)/2,T=(m+1)/2,E=(h+u)/4,_=(f+x)/4,w=(g+p)/4;return b>M&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=_/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=_/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;let Ge=kl;class id extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends id{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class $h extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const So=class So{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){const u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,od)}lookAt(t,e,i){const s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Mi.crossVectors(i,Dn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Mi.crossVectors(i,Dn)),Mi.normalize(),gr.crossVectors(Dn,Mi),s[0]=Mi.x,s[4]=gr.x,s[8]=Dn.x,s[1]=Mi.y,s[5]=gr.y,s[9]=Dn.y,s[2]=Mi.z,s[6]=gr.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],b=i[7],M=i[11],T=i[15],E=s[0],_=s[4],w=s[8],L=s[12],R=s[1],U=s[5],B=s[9],X=s[13],D=s[2],H=s[6],K=s[10],W=s[14],ct=s[3],Y=s[7],ot=s[11],at=s[15];return r[0]=o*E+a*R+l*D+c*ct,r[4]=o*_+a*U+l*H+c*Y,r[8]=o*w+a*B+l*K+c*ot,r[12]=o*L+a*X+l*W+c*at,r[1]=h*E+f*R+u*D+d*ct,r[5]=h*_+f*U+u*H+d*Y,r[9]=h*w+f*B+u*K+d*ot,r[13]=h*L+f*X+u*W+d*at,r[2]=g*E+x*R+p*D+m*ct,r[6]=g*_+x*U+p*H+m*Y,r[10]=g*w+x*B+p*K+m*ot,r[14]=g*L+x*X+p*W+m*at,r[3]=v*E+b*R+M*D+T*ct,r[7]=v*_+b*U+M*H+T*Y,r[11]=v*w+b*B+M*K+T*ot,r[15]=v*L+b*X+M*W+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*d-c*u,b=a*d-c*f,M=a*u-l*f,T=o*d-c*h,E=o*u-l*h,_=o*f-a*h;return e*(x*v-p*b+m*M)-i*(g*v-p*T+m*E)+s*(g*b-x*T+m*_)-r*(g*M-x*E+p*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*a-i*o,b=e*l-s*o,M=e*c-r*o,T=i*l-s*a,E=i*c-r*a,_=s*c-r*l,w=h*x-f*g,L=h*p-u*g,R=h*m-d*g,U=f*p-u*x,B=f*m-d*x,X=u*m-d*p,D=v*X-b*B+M*U+T*R-E*L+_*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/D;return t[0]=(a*X-l*B+c*U)*H,t[1]=(s*B-i*X-r*U)*H,t[2]=(x*_-p*E+m*T)*H,t[3]=(u*E-f*_-d*T)*H,t[4]=(l*R-o*X-c*L)*H,t[5]=(e*X-s*R+r*L)*H,t[6]=(p*M-g*_-m*b)*H,t[7]=(h*_-u*M+d*b)*H,t[8]=(o*B-a*R+c*w)*H,t[9]=(i*R-e*B-r*w)*H,t[10]=(g*E-x*M+m*v)*H,t[11]=(f*M-h*E-d*v)*H,t[12]=(a*L-o*U-l*w)*H,t[13]=(e*U-i*L+s*w)*H,t[14]=(x*b-g*T-p*v)*H,t[15]=(h*T-f*b+u*v)*H,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,p=o*f,m=a*f,v=l*c,b=l*h,M=l*f,T=i.x,E=i.y,_=i.z;return s[0]=(1-(x+m))*T,s[1]=(d+M)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(u+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+b)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Zi.set(s[0],s[1],s[2]).length();const a=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hn.copy(this);const c=1/o,h=1/a,f=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Yn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===rr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yn,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Yn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===rr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};So.prototype.isMatrix4=!0;let re=So;const Zi=new C,Hn=new re,rd=new C(0,0,0),od=new C(1,1,1),Mi=new C,gr=new C,Dn=new C,Kl=new re,$l=new vn;class On{constructor(t=0,e=0,i=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Jh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const Jl=new C,Ki=new vn,ci=new re,_r=new C,Ls=new C,ld=new C,cd=new vn,Ql=new C(1,0,0),jl=new C(0,1,0),tc=new C(0,0,1),ec={type:"added"},hd={type:"removed"},$i={type:"childadded",child:null},Fo={type:"childremoved",child:null};class Te extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new C,e=new On,i=new vn,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ne}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Ql,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ql,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_r.copy(t):_r.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ls,_r,this.up):ci.lookAt(_r,Ls,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(ci),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),$i.child=t,this.dispatchEvent($i),$i.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Te.DEFAULT_UP=new C(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qe extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ud={type:"move"};class Bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},xr={h:0,s:0,l:0};function ko(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Ml(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ko(o,r,t+1/3),this.g=ko(o,r,t),this.b=ko(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){const i=Qh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return xe.workingToColorSpace(yn.copy(this),t),Math.round(ce(yn.r*255,0,255))*65536+Math.round(ce(yn.g*255,0,255))*256+Math.round(ce(yn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(yn.copy(this),e);const i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Ln){xe.workingToColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,s=yn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(xr);const i=$s(Si.h,xr.h,e),s=$s(Si.s,xr.s,e),r=$s(Si.l,xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new kt;kt.NAMES=Qh;class jh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new jh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tM extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Vn=new C,hi=new C,zo=new C,ui=new C,Ji=new C,Qi=new C,nc=new C,Go=new C,Ho=new C,Vo=new C,Wo=new Ge,Xo=new Ge,qo=new Ge;class Bn{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),hi.subVectors(i,e),zo.subVectors(t,e);const o=Vn.dot(Vn),a=Vn.dot(hi),l=Vn.dot(zo),c=hi.dot(hi),h=hi.dot(zo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,i),qo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(Xo,r.y),o.addScaledVector(qo,r.z),o}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),hi.subVectors(t,e),Vn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Vn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ji.subVectors(s,i),Qi.subVectors(r,i),Go.subVectors(t,i);const l=Ji.dot(Go),c=Qi.dot(Go);if(l<=0&&c<=0)return e.copy(i);Ho.subVectors(t,s);const h=Ji.dot(Ho),f=Qi.dot(Ho);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ji,o);Vo.subVectors(t,r);const d=Ji.dot(Vo),g=Qi.dot(Vo);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Qi,a);const p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return nc.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(nc,a);const m=1/(p+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ii{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vr.copy(i.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Mr.subVectors(this.max,Ds),ji.subVectors(t.a,Ds),ts.subVectors(t.b,Ds),es.subVectors(t.c,Ds),yi.subVectors(ts,ji),bi.subVectors(es,ts),Ui.subVectors(ji,es);let e=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-Ui.z,Ui.y,yi.z,0,-yi.x,bi.z,0,-bi.x,Ui.z,0,-Ui.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-Ui.y,Ui.x,0];return!Yo(e,ji,ts,es,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,ji,ts,es,Mr))?!1:(Sr.crossVectors(yi,bi),e=[Sr.x,Sr.y,Sr.z],Yo(e,ji,ts,es,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fi=[new C,new C,new C,new C,new C,new C,new C,new C],Wn=new C,vr=new Ii,ji=new C,ts=new C,es=new C,yi=new C,bi=new C,Ui=new C,Ds=new C,Mr=new C,Sr=new C,Oi=new C;function Yo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);const a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const sn=new C,yr=new ut;let fd=0;class on extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yh,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?yo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):yl(t,this.array)}}class tu extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class eu extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class $t extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}}const dd=new Ii,Is=new C,Zo=new C;class Wi{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):dd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Is,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Zo)),this.expandByPoint(Is.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let pd=0;const Fn=new re,Ko=new Te,ns=new C,In=new Ii,Ns=new Ii,mn=new C;class Ee extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(In.min,Ns.min),In.expandByPoint(mn),mn.addVectors(In.max,Ns.max),In.expandByPoint(mn)):(In.expandByPoint(Ns.min),In.expandByPoint(Ns.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(t,c),mn.add(ns)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new C,l[L]=new C;const h=new C,f=new C,u=new C,d=new ut,g=new ut,x=new ut,p=new C,m=new C;function v(L,R,U){c[L]=c[R]=c[U]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,U),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,U),f.sub(h),u.sub(h),g.sub(d),x.sub(d);const B=1/(g.x*x.y-x.x*g.y);isFinite(B)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(B),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(B),a[L].add(p),a[R].add(p),a[U].add(p),l[L].add(m),l[R].add(m),l[U].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,R=b.length;L<R;++L){const U=b[L],B=U.start,X=U.count;for(let D=B,H=B+X;D<H;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new C,T=new C,E=new C,_=new C;function w(L){E.fromBufferAttribute(s,L),_.copy(E);const R=a[L];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(_,R);const B=T.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,B)}for(let L=0,R=i.count;L<R;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new on(u,h,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class md{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ic(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=ic(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ic(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=xi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const An=new C;class po{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?yo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new on(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new po(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):yl(t,this.data.array)}}const $o=new C,gd=new C,_d=new ne;class ti{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=$o.subVectors(i,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||_d.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let xd=0;class vi extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=vs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class wl extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const Us=new C,ss=new C,rs=new C,os=new ut,Os=new ut,nu=new re,br=new C,Fs=new C,wr=new C,sc=new ut,Jo=new ut,rc=new ut;class El extends Te{constructor(t=new wl){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new md(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new po(i,3,0,!1)),is.setAttribute("uv",new po(i,2,3,!1))}this.geometry=is,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),nu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Er(br.set(-.5,-.5,0),rs,o,ss,s,r),Er(Fs.set(.5,-.5,0),rs,o,ss,s,r),Er(wr.set(.5,.5,0),rs,o,ss,s,r),sc.set(0,0),Jo.set(1,0),rc.set(1,1);let a=t.ray.intersectTriangle(br,Fs,wr,!1,Us);if(a===null&&(Er(Fs.set(-.5,.5,0),rs,o,ss,s,r),Jo.set(0,1),a=t.ray.intersectTriangle(br,wr,Fs,!1,Us),a===null))return;const l=t.ray.origin.distanceTo(Us);l<t.near||l>t.far||e.push({distance:l,point:Us.clone(),uv:Bn.getInterpolation(Us,br,Fs,wr,sc,Jo,rc,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Er(n,t,e,i,s,r){os.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Os.x=r*os.x-s*os.y,Os.y=s*os.x+r*os.y):Os.copy(os),n.copy(t),n.x+=Os.x,n.y+=Os.y,n.applyMatrix4(nu)}const di=new C,Qo=new C,Tr=new C,Ar=new C;class bo{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qo.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Ar.copy(this.origin).sub(Qo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=Ar.dot(this.direction),l=-Ar.dot(Tr),c=Ar.lengthSq(),h=Math.abs(1-o*o);let f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qo).addScaledVector(Tr,u),d}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);const i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=i.x-o.x,v=i.y-o.y,b=i.z-o.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let _,w,L,R,U,B,X,D,H,K,W,ct;if(M>=T&&M>=E?(L=l,B=f,H=g,ct=m,l>=0?(_=c,w=h,R=u,U=d,X=x,D=p,K=v,W=b):(_=h,w=c,R=d,U=u,X=p,D=x,K=b,W=v)):T>=E?(L=c,B=u,H=x,ct=v,c>=0?(_=h,w=l,R=d,U=f,X=p,D=g,K=b,W=m):(_=l,w=h,R=f,U=d,X=g,D=p,K=m,W=b)):(L=h,B=d,H=p,ct=b,h>=0?(_=l,w=c,R=f,U=u,X=g,D=x,K=m,W=v):(_=c,w=l,R=u,U=f,X=x,D=g,K=v,W=m)),L===0)return null;const Y=_/L,ot=w/L,at=1/L,It=R-Y*B,Ht=U-ot*B,j=X-Y*H,St=D-ot*H,Ct=K-Y*ct,zt=W-ot*ct,wt=Ct*St-zt*j,Gt=It*zt-Ht*Ct,ve=j*Ht-St*It;if(s){if(wt<0||Gt<0||ve<0)return null}else if((wt<0||Gt<0||ve<0)&&(wt>0||Gt>0||ve>0))return null;const Vt=wt+Gt+ve;if(Vt===0)return null;const ee=at*(wt*B+Gt*H+ve*ct);return(Vt>0?ee<0:ee>0)?null:this.at(ee/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tl extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oc=new re,Fi=new bo,Rr=new Wi,ac=new C,Cr=new C,Pr=new C,Lr=new C,jo=new C,Dr=new C,lc=new C,Ir=new C;class Be extends Te{constructor(t=new Ee,e=new Tl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(jo.fromBufferAttribute(f,t),o?Dr.addScaledVector(jo,h):Dr.addScaledVector(jo.sub(e),h))}e.add(Dr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Rr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Rr,ac)===null||Fi.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(oc.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(oc),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,T=b;M<T;M+=3){const E=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);s=Nr(this,m,t,i,c,h,f,E,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);s=Nr(this,o,t,i,c,h,f,v,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,T=b;M<T;M+=3){const E=M,_=M+1,w=M+2;s=Nr(this,m,t,i,c,h,f,E,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=p,b=p+1,M=p+2;s=Nr(this,o,t,i,c,h,f,v,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function vd(n,t,e,i,s,r,o,a){let l;if(t.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;Ir.copy(a),Ir.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ir);return c<e.near||c>e.far?null:{distance:c,point:Ir.clone(),object:n}}function Nr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Cr),n.getVertexPosition(l,Pr),n.getVertexPosition(c,Lr);const h=vd(n,t,e,i,Cr,Pr,Lr,lc);if(h){const f=new C;Bn.getBarycoord(lc,Cr,Pr,Lr,f),s&&(h.uv=Bn.getInterpolatedAttribute(s,a,l,c,f,new ut)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,a,l,c,f,new ut)),o&&(h.normal=Bn.getInterpolatedAttribute(o,a,l,c,f,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};Bn.getNormal(Cr,Pr,Lr,u.normal),h.face=u,h.barycoord=f}return h}class Xi extends wn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=xn,h=xn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cc extends on{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const as=new re,hc=new re,Ur=[],uc=new Ii,Md=new re,Bs=new Be,ks=new Wi;class wo extends Be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Md)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),uc.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),ks.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(i),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),hc.multiplyMatrices(i,as),Bs.matrixWorld=hc,Bs.raycast(t,Ur);for(let o=0,a=Ur.length;o<a;o++){const l=Ur[o];l.instanceId=r,l.object=this,e.push(l)}Ur.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(s*this.count),s,this.count,ur,qn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bi=new Wi,Sd=new ut(.5,.5),Or=new C;class ar{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,m-g,T-v).normalize(),s[1].setComponents(c+o,d+h,m+g,T+v).normalize(),s[2].setComponents(c+a,d+f,m+x,T+b).normalize(),s[3].setComponents(c-a,d-f,m-x,T-b).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,m-p,T-M).normalize();else if(s[4].setComponents(c-l,d-u,m-p,T-M).normalize(),e===Yn)s[5].setComponents(c+l,d+u,m+p,T+M).normalize();else if(e===rr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);const e=Sd.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const fc=new re;class Al{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ar),i[s].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ar),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Al().copy(this)}}class ys extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mo=new C,go=new C,dc=new re,zs=new bo,Fr=new Wi,ta=new C,pc=new C;class io extends Te{constructor(t=new Ee,e=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)mo.fromBufferAttribute(e,s-1),go.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=mo.distanceTo(go);t.setAttribute("lineDistance",new $t(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,t.ray.intersectsSphere(Fr)===!1)return;dc.copy(s).invert(),zs.copy(t.ray).applyMatrix4(dc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){const m=h.getX(x),v=h.getX(x+1),b=Br(this,t,zs,l,m,v,x);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(d),m=Br(this,t,zs,l,x,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){const m=Br(this,t,zs,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Br(this,t,zs,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Br(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(mo.fromBufferAttribute(a,s),go.fromBufferAttribute(a,r),e.distanceSqToSegment(mo,go,ta,pc)>i)return;ta.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ta);if(!(c<t.near||c>t.far))return{distance:c,point:pc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const mc=new C,gc=new C;class Ei extends io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)mc.fromBufferAttribute(e,s),gc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mc.distanceTo(gc);t.setAttribute("lineDistance",new $t(i,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yd extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _c=new re,nl=new bo,kr=new Wi,zr=new C;class eM extends Te{constructor(t=new Ee,e=new yd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;_c.copy(s).invert(),nl.copy(t.ray).applyMatrix4(_c);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,x=d;g<x;g++){const p=c.getX(g);zr.fromBufferAttribute(f,p),xc(zr,p,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)zr.fromBufferAttribute(f,g),xc(zr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xc(n,t,e,i,s,r,o){const a=nl.distanceSqToPoint(n);if(a<e){const l=new C;nl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class iu extends wn{constructor(t=[],e=ws,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class su extends wn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ts extends wn{constructor(t,e,i=oi,s,r,o,a=xn,l=xn,c,h=Pi,f=1){if(h!==Pi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ru extends Ts{constructor(t,e=oi,i=ws,s,r,o=xn,a=xn,l,c=Pi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ou extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function g(x,p,m,v,b,M,T,E,_,w,L){const R=M/_,U=T/w,B=M/2,X=T/2,D=E/2,H=_+1,K=w+1;let W=0,ct=0;const Y=new C;for(let ot=0;ot<K;ot++){const at=ot*U-X;for(let It=0;It<H;It++){const Ht=It*R-B;Y[x]=Ht*v,Y[p]=at*b,Y[m]=D,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(It/_),f.push(1-ot/w),W+=1}}for(let ot=0;ot<w;ot++)for(let at=0;at<_;at++){const It=u+at+H*ot,Ht=u+at+H*(ot+1),j=u+(at+1)+H*(ot+1),St=u+(at+1)+H*ot;l.push(It,Ht,St),l.push(Ht,j,St),ct+=6}a.addGroup(d,ct,L),d+=ct,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Js extends Ee{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,g=i*2+r,x=s+1,p=new C,m=new C;for(let v=0;v<=g;v++){let b=0,M=0,T=0,E=0;if(v<=i){const L=v/i,R=L*Math.PI/2;M=-h-t*Math.cos(R),T=t*Math.sin(R),E=-t*Math.cos(R),b=L*f}else if(v<=i+r){const L=(v-i)/r;M=-h+L*e,T=t,E=0,b=f+L*u}else{const L=(v-i-r)/i,R=L*Math.PI/2;M=h+t*Math.sin(R),T=t*Math.cos(R),E=t*Math.sin(R),b=f+u+L*f}const _=Math.max(0,Math.min(1,b/d));let w=0;v===0?w=.5/s:v===g&&(w=-.5/s);for(let L=0;L<=s;L++){const R=L/s,U=R*Math.PI*2,B=Math.sin(U),X=Math.cos(U);m.x=-T*X,m.y=M,m.z=T*B,a.push(m.x,m.y,m.z),p.set(-T*X,E,T*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+w,_)}if(v>0){const L=(v-1)*x;for(let R=0;R<s;R++){const U=L+R,B=L+R+1,X=v*x+R,D=v*x+R+1;o.push(U,B,X),o.push(B,D,X)}}}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class au extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new C,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Le extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const x=[],p=i/2;let m=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function v(){const M=new C,T=new C;let E=0;const _=(e-t)/i;for(let w=0;w<=r;w++){const L=[],R=w/r,U=R*(e-t)+t;for(let B=0;B<=s;B++){const X=B/s,D=X*l+a,H=Math.sin(D),K=Math.cos(D);T.x=U*H,T.y=-R*i+p,T.z=U*K,f.push(T.x,T.y,T.z),M.set(H,_,K).normalize(),u.push(M.x,M.y,M.z),d.push(X,1-R),L.push(g++)}x.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){const R=x[L][w],U=x[L+1][w],B=x[L+1][w+1],X=x[L][w+1];(t>0||L!==0)&&(h.push(R,U,X),E+=3),(e>0||L!==r-1)&&(h.push(U,B,X),E+=3)}c.addGroup(m,E,0),m+=E}function b(M){const T=g,E=new ut,_=new C;let w=0;const L=M===!0?t:e,R=M===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),g++;const U=g;for(let B=0;B<=s;B++){const D=B/s*l+a,H=Math.cos(D),K=Math.sin(D);_.x=L*K,_.y=p*R,_.z=L*H,f.push(_.x,_.y,_.z),u.push(0,R,0),E.x=H*.5+.5,E.y=K*.5*R+.5,d.push(E.x,E.y),g++}for(let B=0;B<s;B++){const X=T+B,D=U+B;M===!0?h.push(D,D+1,X):h.push(D+1,D,X),w+=3}c.addGroup(m,w,M===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Eo extends Le{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Eo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rl extends Ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const b=new C,M=new C,T=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],b),d(e[E+1],M),d(e[E+2],T),l(b,M,T,v)}function l(v,b,M,T){const E=T+1,_=[];for(let w=0;w<=E;w++){_[w]=[];const L=v.clone().lerp(M,w/E),R=b.clone().lerp(M,w/E),U=E-w;for(let B=0;B<=U;B++)B===0&&w===E?_[w][B]=L:_[w][B]=L.clone().lerp(R,B/U)}for(let w=0;w<E;w++)for(let L=0;L<2*(E-w)-1;L++){const R=Math.floor(L/2);L%2===0?(u(_[w][R+1]),u(_[w+1][R]),u(_[w][R])):(u(_[w][R+1]),u(_[w+1][R+1]),u(_[w+1][R]))}}function c(v){const b=new C;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const v=new C;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];const M=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(M,1-T)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){const b=o[v+0],M=o[v+2],T=o[v+4],E=Math.max(b,M,T),_=Math.min(b,M,T);E>.9&&_<.1&&(b<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,b){const M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){const v=new C,b=new C,M=new C,T=new C,E=new ut,_=new ut,w=new ut;for(let L=0,R=0;L<r.length;L+=9,R+=6){v.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),T.copy(v).add(b).add(M).divideScalar(3);const U=p(T);x(E,R+0,v,U),x(_,R+2,b,U),x(w,R+4,M,U)}}function x(v,b,M,T){T<0&&v.x===1&&(o[b]=v.x-1),M.x===0&&M.z===0&&(o[b]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.vertices,t.indices,t.radius,t.detail)}}class lu extends Rl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lu(t.radius,t.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,s=[],r=[],o=[],a=new C,l=new re;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Cl extends ai{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class bd extends Cl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const vc=new C,Mc=new C,ea=new Pl,na=new Pl,ia=new Pl;class cu extends ai{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Mc.subVectors(s[0],s[1]).add(s[0]),c=Mc);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ea.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,p),na.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,p),ia.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),na.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ia.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ea.calc(l),na.calc(l),ia.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function wd(n,t){const e=1-n;return e*e*t}function Ed(n,t){return 2*(1-n)*n*t}function Td(n,t){return n*n*t}function Qs(n,t,e,i){return wd(n,t)+Ed(n,e)+Td(n,i)}function Ad(n,t){const e=1-n;return e*e*e*t}function Rd(n,t){const e=1-n;return 3*e*e*n*t}function Cd(n,t){return 3*(1-n)*n*n*t}function Pd(n,t){return n*n*n*t}function js(n,t,e,i,s){return Ad(n,t)+Rd(n,e)+Cd(n,i)+Pd(n,s)}class hu extends ai{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ld extends ai{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y),js(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uu extends ai{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends ai{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends ai{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends ai{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Sc(a,l.x,c.x,h.x,f.x),Sc(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var _o=Object.freeze({__proto__:null,ArcCurve:bd,CatmullRomCurve3:cu,CubicBezierCurve:hu,CubicBezierCurve3:Ld,EllipseCurve:Cl,LineCurve:uu,LineCurve3:Dd,QuadraticBezierCurve:fu,QuadraticBezierCurve3:du,SplineCurve:pu});class Id extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new _o[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class yc extends Id{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new uu(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new fu(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new hu(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new pu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Cl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nd extends yc{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new yc().fromJSON(s))}return this}}function Ud(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=mu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=zd(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){const d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return lr(r,o,e,a,l,c,0),o}function mu(n,t,e,i,s){let r;if(s===Jd(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=bc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=bc(o/i|0,n[o],n[o+1],r);return r&&As(r,r.next)&&(hr(r),r=r.next),r}function Vi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(As(e,e.next)||Ye(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Xd(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Fd(n,i,s,r):Od(n)){t.push(l.i,n.i,c.i),hr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Bd(Vi(n),t),lr(n,t,e,i,s,r,2)):o===2&&kd(n,t,e,i,s,r):lr(Vi(n),t,e,i,s,r,1);break}}}function Od(n){const t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Xs(s,a,r,l,o,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fd(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),x=Math.max(a,l,c),p=Math.max(h,f,u),m=il(d,g,t,e,i),v=il(x,p,t,e,i);let b=n.prevZ,M=n.nextZ;for(;b&&b.z>=m&&M&&M.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Xs(a,h,l,f,c,u,b.x,b.y)&&Ye(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Xs(a,h,l,f,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Xs(a,h,l,f,c,u,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Xs(a,h,l,f,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bd(n,t){let e=n;do{const i=e.prev,s=e.next.next;!As(i,s)&&_u(i,e,e.next,s)&&cr(i,s)&&cr(s,i)&&(t.push(i.i,e.i,s.i),hr(e),hr(e.next),e=n=s),e=e.next}while(e!==n);return Vi(e)}function kd(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zd(o,a)){let l=xu(o,a);o=Vi(o,o.next),l=Vi(l,l.next),lr(o,t,e,i,s,r,0),lr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function zd(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=mu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Yd(c))}s.sort(Gd);for(let r=0;r<s.length;r++)e=Hd(s[r],e);return e}function Gd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Hd(n,t){const e=Vd(n,t);if(!e)return t;const i=xu(e,n);return Vi(i,i.next),Vi(e,e.next)}function Vd(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(As(n,e))return e;do{if(As(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&gu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);cr(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Wd(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Wd(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function Xd(n,t,e,i){let s=n;do s.z===0&&(s.z=il(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qd(s)}function qd(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function il(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Yd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Xs(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&gu(n,t,e,i,s,r,o,a)}function Zd(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Kd(n,t)&&(cr(n,t)&&cr(t,n)&&$d(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||As(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function As(n,t){return n.x===t.x&&n.y===t.y}function _u(n,t,e,i){const s=Hr(Ye(n,t,e)),r=Hr(Ye(n,t,i)),o=Hr(Ye(e,i,n)),a=Hr(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Gr(n,e,t)||r===0&&Gr(n,i,t)||o===0&&Gr(e,n,i)||a===0&&Gr(e,t,i))}function Gr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Hr(n){return n>0?1:n<0?-1:0}function Kd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&_u(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function cr(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function $d(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xu(n,t){const e=sl(n.i,n.x,n.y),i=sl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bc(n,t,e,i){const s=sl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jd(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Qd{static triangulate(t,e,i=2){return Ud(t,e,i)}}class ds{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ds.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];wc(t),Ec(i,t);let o=t.length;e.forEach(wc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ec(i,e[l]);const a=Qd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function wc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ec(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class vu extends Ee{constructor(t=new Nd([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:jd;let b,M=!1,T,E,_,w;if(m){b=m.getSpacedPoints(h),M=!0,u=!1;const rt=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,rt),E=new C,_=new C,w=new C}u||(p=0,d=0,g=0,x=0);const L=a.extractPoints(c);let R=L.shape;const U=L.holes;if(!ds.isClockWise(R)){R=R.reverse();for(let rt=0,xt=U.length;rt<xt;rt++){const gt=U[rt];ds.isClockWise(gt)&&(U[rt]=gt.reverse())}}function X(rt){const gt=10000000000000001e-36;let Pt=rt[0];for(let bt=1;bt<=rt.length;bt++){const qt=bt%rt.length,Bt=rt[qt],Zt=Bt.x-Pt.x,oe=Bt.y-Pt.y,pe=Zt*Zt+oe*oe,O=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Ne=gt*O*O;if(pe<=Ne){rt.splice(qt,1),bt--;continue}Pt=Bt}}X(R),U.forEach(X);const D=U.length,H=R;for(let rt=0;rt<D;rt++){const xt=U[rt];R=R.concat(xt)}function K(rt,xt,gt){return xt||be("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(xt,gt)}const W=R.length;function ct(rt,xt,gt){let Pt,bt,qt;const Bt=rt.x-xt.x,Zt=rt.y-xt.y,oe=gt.x-rt.x,pe=gt.y-rt.y,O=Bt*Bt+Zt*Zt,Ne=Bt*pe-Zt*oe;if(Math.abs(Ne)>Number.EPSILON){const Jt=Math.sqrt(O),Se=Math.sqrt(oe*oe+pe*pe),dt=xt.x-Zt/Jt,Ue=xt.y+Bt/Jt,Dt=gt.x-pe/Se,Yt=gt.y+oe/Se,A=((Dt-dt)*pe-(Yt-Ue)*oe)/(Bt*pe-Zt*oe);Pt=dt+Bt*A-rt.x,bt=Ue+Zt*A-rt.y;const S=Pt*Pt+bt*bt;if(S<=2)return new ut(Pt,bt);qt=Math.sqrt(S/2)}else{let Jt=!1;Bt>Number.EPSILON?oe>Number.EPSILON&&(Jt=!0):Bt<-Number.EPSILON?oe<-Number.EPSILON&&(Jt=!0):Math.sign(Zt)===Math.sign(pe)&&(Jt=!0),Jt?(Pt=-Zt,bt=Bt,qt=Math.sqrt(O)):(Pt=Bt,bt=Zt,qt=Math.sqrt(O/2))}return new ut(Pt/qt,bt/qt)}const Y=[];for(let rt=0,xt=H.length,gt=xt-1,Pt=rt+1;rt<xt;rt++,gt++,Pt++)gt===xt&&(gt=0),Pt===xt&&(Pt=0),Y[rt]=ct(H[rt],H[gt],H[Pt]);const ot=[];let at,It=Y.concat();for(let rt=0,xt=D;rt<xt;rt++){const gt=U[rt];at=[];for(let Pt=0,bt=gt.length,qt=bt-1,Bt=Pt+1;Pt<bt;Pt++,qt++,Bt++)qt===bt&&(qt=0),Bt===bt&&(Bt=0),at[Pt]=ct(gt[Pt],gt[qt],gt[Bt]);ot.push(at),It=It.concat(at)}let Ht;if(p===0)Ht=ds.triangulateShape(H,U);else{const rt=[],xt=[];for(let gt=0;gt<p;gt++){const Pt=gt/p,bt=d*Math.cos(Pt*Math.PI/2),qt=g*Math.sin(Pt*Math.PI/2)+x;for(let Bt=0,Zt=H.length;Bt<Zt;Bt++){const oe=K(H[Bt],Y[Bt],qt);Gt(oe.x,oe.y,-bt),Pt===0&&rt.push(oe)}for(let Bt=0,Zt=D;Bt<Zt;Bt++){const oe=U[Bt];at=ot[Bt];const pe=[];for(let O=0,Ne=oe.length;O<Ne;O++){const Jt=K(oe[O],at[O],qt);Gt(Jt.x,Jt.y,-bt),Pt===0&&pe.push(Jt)}Pt===0&&xt.push(pe)}}Ht=ds.triangulateShape(rt,xt)}const j=Ht.length,St=g+x;for(let rt=0;rt<W;rt++){const xt=u?K(R[rt],It[rt],St):R[rt];M?(_.copy(T.normals[0]).multiplyScalar(xt.x),E.copy(T.binormals[0]).multiplyScalar(xt.y),w.copy(b[0]).add(_).add(E),Gt(w.x,w.y,w.z)):Gt(xt.x,xt.y,0)}for(let rt=1;rt<=h;rt++)for(let xt=0;xt<W;xt++){const gt=u?K(R[xt],It[xt],St):R[xt];M?(_.copy(T.normals[rt]).multiplyScalar(gt.x),E.copy(T.binormals[rt]).multiplyScalar(gt.y),w.copy(b[rt]).add(_).add(E),Gt(w.x,w.y,w.z)):Gt(gt.x,gt.y,f/h*rt)}for(let rt=p-1;rt>=0;rt--){const xt=rt/p,gt=d*Math.cos(xt*Math.PI/2),Pt=g*Math.sin(xt*Math.PI/2)+x;for(let bt=0,qt=H.length;bt<qt;bt++){const Bt=K(H[bt],Y[bt],Pt);Gt(Bt.x,Bt.y,f+gt)}for(let bt=0,qt=U.length;bt<qt;bt++){const Bt=U[bt];at=ot[bt];for(let Zt=0,oe=Bt.length;Zt<oe;Zt++){const pe=K(Bt[Zt],at[Zt],Pt);M?Gt(pe.x,pe.y+b[h-1].y,b[h-1].x+gt):Gt(pe.x,pe.y,f+gt)}}}Ct(),zt();function Ct(){const rt=s.length/3;if(u){let xt=0,gt=W*xt;for(let Pt=0;Pt<j;Pt++){const bt=Ht[Pt];ve(bt[2]+gt,bt[1]+gt,bt[0]+gt)}xt=h+p*2,gt=W*xt;for(let Pt=0;Pt<j;Pt++){const bt=Ht[Pt];ve(bt[0]+gt,bt[1]+gt,bt[2]+gt)}}else{for(let xt=0;xt<j;xt++){const gt=Ht[xt];ve(gt[2],gt[1],gt[0])}for(let xt=0;xt<j;xt++){const gt=Ht[xt];ve(gt[0]+W*h,gt[1]+W*h,gt[2]+W*h)}}i.addGroup(rt,s.length/3-rt,0)}function zt(){const rt=s.length/3;let xt=0;wt(H,xt),xt+=H.length;for(let gt=0,Pt=U.length;gt<Pt;gt++){const bt=U[gt];wt(bt,xt),xt+=bt.length}i.addGroup(rt,s.length/3-rt,1)}function wt(rt,xt){let gt=rt.length;for(;--gt>=0;){const Pt=gt;let bt=gt-1;bt<0&&(bt=rt.length-1);for(let qt=0,Bt=h+p*2;qt<Bt;qt++){const Zt=W*qt,oe=W*(qt+1),pe=xt+Pt+Zt,O=xt+bt+Zt,Ne=xt+bt+oe,Jt=xt+Pt+oe;Vt(pe,O,Ne,Jt)}}}function Gt(rt,xt,gt){l.push(rt),l.push(xt),l.push(gt)}function ve(rt,xt,gt){ee(rt),ee(xt),ee(gt);const Pt=s.length/3,bt=v.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);se(bt[0]),se(bt[1]),se(bt[2])}function Vt(rt,xt,gt,Pt){ee(rt),ee(xt),ee(Pt),ee(xt),ee(gt),ee(Pt);const bt=s.length/3,qt=v.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);se(qt[0]),se(qt[1]),se(qt[3]),se(qt[1]),se(qt[2]),se(qt[3])}function ee(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function se(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return tp(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _o[s.type]().fromJSON(s)),new vu(i,t.options)}}const jd={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-f),new ut(u,1-g),new ut(x,1-m)]:[new ut(a,1-l),new ut(h,1-f),new ut(d,1-g),new ut(p,1-m)]}};function tp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mu extends Ee{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,f=new C,u=new ut,d=new C,g=new C,x=new C;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){const b=i+v*h*s,M=Math.sin(b),T=Math.cos(b);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*M,f.y=t[E].y,f.z=t[E].x*T,o.push(f.x,f.y,f.z),u.x=v/e,u.y=E/(t.length-1),a.push(u.x,u.y);const _=l[3*E+0]*M,w=l[3*E+1],L=l[3*E+0]*T;c.push(_,w,L)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){const M=b+v*t.length,T=M,E=M+t.length,_=M+t.length+1,w=M+1;r.push(T,E,w),r.push(_,w,E)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mu(t.points,t.segments,t.phiStart,t.phiLength)}}class qi extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*u-o;for(let b=0;b<c;b++){const M=b*f-r;g.push(M,-v,0),x.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const b=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;d.push(b,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ke extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new C,u=new C,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const v=[],b=m/i,M=o+b*a,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T);let _=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const L=w/e,R=s+L*r;f.x=-E*Math.cos(R),f.y=T,f.z=E*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(L+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const b=h[m][v+1],M=h[m][v],T=h[m+1][v],E=h[m+1][v+1];(m!==0||o>0)&&d.push(b,M,E),(m!==i-1||l<Math.PI)&&d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class kn extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],f=[],u=new C,d=new C,g=new C;for(let x=0;x<=i;x++){const p=o+x/i*a;for(let m=0;m<=s;m++){const v=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){const m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,b=(s+1)*(x-1)+p,M=(s+1)*x+p;l.push(m,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ll extends Ee{constructor(t=new du(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new ut;let h=new C;const f=[],u=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function x(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),v(),m()}function p(b){h=t.getPointAt(b/e,h);const M=o.normals[b],T=o.binormals[b];for(let E=0;E<=s;E++){const _=E/s*Math.PI*2,w=Math.sin(_),L=-Math.cos(_);l.x=L*M.x+w*T.x,l.y=L*M.y+w*T.y,l.z=L*M.z+w*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){const T=(s+1)*(b-1)+(M-1),E=(s+1)*b+(M-1),_=(s+1)*b+M,w=(s+1)*(b-1)+M;g.push(T,E,w),g.push(E,_,w)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ll(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Rs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Tc(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Tc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){const t={};for(let e=0;e<n.length;e++){const i=Rs(n[e]);for(const s in i)t[s]=i[s]}return t}function Tc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ep(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Su(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const yu={clone:Rs,merge:Rn};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class sp extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class de extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nM extends de{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class iM extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rp extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class op extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Dl extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class sM extends Dl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const sa=new re,Ac=new C,Rc=new C;class bu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ac),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){sa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vr=new C,Wr=new vn,Qn=new C;class wu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vr,Wr,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Wr,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Vr,Wr,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Wr,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wi=new C,Cc=new ut,Pc=new ut;class Xn extends wu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Pc),e.subVectors(Pc,Cc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ks*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ap extends bu{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class xo extends Dl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Eu extends wu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lp extends bu{constructor(){super(new Eu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rM extends Dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new lp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ls=-90,cs=1;class rl extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(ls,cs,t,e);s.layers=this.layers,this.add(s);const r=new Xn(ls,cs,t,e);r.layers=this.layers,this.add(r);const o=new Xn(ls,cs,t,e);o.layers=this.layers,this.add(o);const a=new Xn(ls,cs,t,e);a.layers=this.layers,this.add(a);const l=new Xn(ls,cs,t,e);l.layers=this.layers,this.add(l);const c=new Xn(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class cp extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Lc{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class oM extends Ei{constructor(t=10,e=10,i=4473924,s=8947848){i=new kt(i),s=new kt(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,d=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const x=u===r?i:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}const h=new Ee;h.setAttribute("position",new $t(l,3)),h.setAttribute("color",new $t(c,3));const f=new ys({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class hp extends Di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Dc(n,t,e,i){const s=up(i);switch(e){case Hh:return n*t;case ur:return n*t/s.components*s.byteLength;case _l:return n*t/s.components*s.byteLength;case Hi:return n*t*2/s.components*s.byteLength;case xl:return n*t*2/s.components*s.byteLength;case Vh:return n*t*3/s.components*s.byteLength;case ii:return n*t*4/s.components*s.byteLength;case vl:return n*t*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ca:return Math.max(n,16)*Math.max(t,8)/4;case Ta:case Ra:return Math.max(n,8)*Math.max(t,8)/2;case Pa:case La:case Ia:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:case oo:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Va:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $a:case Ja:case Qa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ja:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ao:case el:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(n){switch(n){case Nn:case Bh:return{byteLength:1,components:1};case sr:case kh:case Kn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case oi:case pl:case qn:return{byteLength:4,components:1};case zh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);function Tu(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function fp(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:_p,alphatest_pars_fragment:xp,aomap_fragment:vp,aomap_pars_fragment:Mp,batching_pars_vertex:Sp,batching_vertex:yp,begin_vertex:bp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Dp,color_pars_fragment:Ip,color_pars_vertex:Np,color_vertex:Up,common:Op,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Bp,displacementmap_vertex:kp,emissivemap_fragment:zp,emissivemap_pars_fragment:Gp,colorspace_fragment:Hp,colorspace_pars_fragment:Vp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:s0,envmap_vertex:Zp,fog_vertex:Kp,fog_pars_vertex:$p,fog_fragment:Jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:x0,map_fragment:v0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:y0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:w0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:L0,normal_pars_fragment:D0,normal_pars_vertex:I0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:G0,premultiplied_alpha_fragment:H0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:K0,shadowmap_vertex:$0,shadowmask_pars_fragment:J0,skinbase_vertex:Q0,skinning_pars_vertex:j0,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:_m,depth_vert:xm,depth_frag:vm,distance_vert:Mm,distance_frag:Sm,equirect_vert:ym,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Lm,meshnormal_vert:Dm,meshnormal_frag:Im,meshphong_vert:Nm,meshphong_frag:Um,meshphysical_vert:Om,meshphysical_frag:Fm,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Gm,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Wm,sprite_frag:Xm},Lt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ei={basic:{uniforms:Rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Rn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Rn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Rn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Rn([Lt.points,Lt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Rn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Rn([Lt.common,Lt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Rn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Rn([Lt.sprite,Lt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Rn([Lt.common,Lt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Rn([Lt.lights,Lt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:Rn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Xr={r:0,b:0,g:0},qm=new re,Au=new ne;Au.set(-1,0,0,0,1,0,0,0,1);function Ym(n,t,e,i,s,r){const o=new kt(0);let a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const M=v.backgroundBlurriness>0;b=t.get(b,M)}return b}function g(v){let b=!1;const M=d(v);M===null?p(o,a):M&&M.isColor&&(p(M,1),b=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,b){const M=d(b);M&&M.isCubeTexture?(c===void 0&&(c=new Be(new _n(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Rs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Au),c.material.toneMapped=xe.getTransfer(M.colorSpace)!==Ie,(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Be(new qi(2,2),new _i({name:"BackgroundMaterial",uniforms:Rs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Xr,Su(n)),e.buffers.color.setClear(Xr.r,Xr.g,Xr.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function Zm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(U,B,X,D,H){let K=!1;const W=f(U,D,X,B);r!==W&&(r=W,c(r.object)),K=d(U,D,X,H),K&&g(U,D,X,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(U,B,X,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function f(U,B,X,D){const H=D.wireframe===!0;let K=i[B.id];K===void 0&&(K={},i[B.id]=K);const W=U.isInstancedMesh===!0?U.id:0;let ct=K[W];ct===void 0&&(ct={},K[W]=ct);let Y=ct[X.id];Y===void 0&&(Y={},ct[X.id]=Y);let ot=Y[H];return ot===void 0&&(ot=u(l()),Y[H]=ot),ot}function u(U){const B=[],X=[],D=[];for(let H=0;H<e;H++)B[H]=0,X[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:D,object:U,attributes:{},index:null}}function d(U,B,X,D){const H=r.attributes,K=B.attributes;let W=0;const ct=X.getAttributes();for(const Y in ct)if(ct[Y].location>=0){const at=H[Y];let It=K[Y];if(It===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(It=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(It=U.instanceColor)),at===void 0||at.attribute!==It||It&&at.data!==It.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(U,B,X,D){const H={},K=B.attributes;let W=0;const ct=X.getAttributes();for(const Y in ct)if(ct[Y].location>=0){let at=K[Y];at===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(at=U.instanceColor));const It={};It.attribute=at,at&&at.data&&(It.data=at.data),H[Y]=It,W++}r.attributes=H,r.attributesNum=W,r.index=D}function x(){const U=r.newAttributes;for(let B=0,X=U.length;B<X;B++)U[B]=0}function p(U){m(U,0)}function m(U,B){const X=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;X[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),H[U]!==B&&(n.vertexAttribDivisor(U,B),H[U]=B)}function v(){const U=r.newAttributes,B=r.enabledAttributes;for(let X=0,D=B.length;X<D;X++)B[X]!==U[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function b(U,B,X,D,H,K,W){W===!0?n.vertexAttribIPointer(U,B,X,H,K):n.vertexAttribPointer(U,B,X,D,H,K)}function M(U,B,X,D){x();const H=D.attributes,K=X.getAttributes(),W=B.defaultAttributeValues;for(const ct in K){const Y=K[ct];if(Y.location>=0){let ot=H[ct];if(ot===void 0&&(ct==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),ct==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor)),ot!==void 0){const at=ot.normalized,It=ot.itemSize,Ht=t.get(ot);if(Ht===void 0)continue;const j=Ht.buffer,St=Ht.type,Ct=Ht.bytesPerElement,zt=St===n.INT||St===n.UNSIGNED_INT||ot.gpuType===pl;if(ot.isInterleavedBufferAttribute){const wt=ot.data,Gt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,ve=ot.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Vt=0;Vt<Y.locationSize;Vt++)m(Y.location+Vt,wt.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Vt=0;Vt<Y.locationSize;Vt++)p(Y.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Vt=0;Vt<Y.locationSize;Vt++)b(Y.location+Vt,It/Y.locationSize,St,at,Gt*Ct,(ve+It/Y.locationSize*Vt)*Ct,zt)}else{if(ot.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)m(Y.location+wt,ot.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let wt=0;wt<Y.locationSize;wt++)p(Y.location+wt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let wt=0;wt<Y.locationSize;wt++)b(Y.location+wt,It/Y.locationSize,St,at,It*Ct,It/Y.locationSize*wt*Ct,zt)}}else if(W!==void 0){const at=W[ct];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(Y.location,at);break;case 3:n.vertexAttrib3fv(Y.location,at);break;case 4:n.vertexAttrib4fv(Y.location,at);break;default:n.vertexAttrib1fv(Y.location,at)}}}}v()}function T(){L();for(const U in i){const B=i[U];for(const X in B){const D=B[X];for(const H in D){const K=D[H];for(const W in K)h(K[W].object),delete K[W];delete D[H]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const B=i[U.id];for(const X in B){const D=B[X];for(const H in D){const K=D[H];for(const W in K)h(K[W].object),delete K[W];delete D[H]}}delete i[U.id]}function _(U){for(const B in i){const X=i[B];for(const D in X){const H=X[D];if(H[U.id]===void 0)continue;const K=H[U.id];for(const W in K)h(K[W].object),delete K[W];delete H[U.id]}}}function w(U){for(const B in i){const X=i[B],D=U.isInstancedMesh===!0?U.id:0,H=X[D];if(H!==void 0){for(const K in H){const W=H[K];for(const ct in W)h(W[ct].object),delete W[ct];delete H[K]}delete X[D],Object.keys(X).length===0&&delete i[B]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Km(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $m(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ii&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==qn&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:E}}function Jm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ti,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const v=r?0:i,b=v*4;let M=m.clippingState||null;l.value=M,M=h(g,u,b,d);for(let T=0;T!==b;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=d+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,M=d;b!==x;++b,M+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}class Il extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new iu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:xs});r.uniforms.tEquirect.value=e;const o=new Be(s,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=hn),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Ic=256,Qm=3,jm=20,Ru=256,Cu=16,tg=3,eg=new C,ng=new kt;class vo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rl(1,10,null),this._boxMesh=new Be(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=eg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(ng));const p=new rl(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ic,Kh(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===ir?this._setSize(t.image.length===0?Ic:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Nc(t,!1,!1),i=Math.log2(t)-Qm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ws||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ig(),this._integrationMaterial=sg());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cu);for(let o=0;o<=i;o++){const a=vo.lodToRoughness(o,i);if(o>i-tg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Ru*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function Nc(n,t,e){return new Il(n,{minFilter:ni,generateMipmaps:t,type:Kn,colorSpace:co,depthBuffer:e})}function fr(n,t,e){return new _i({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Cn,blending:xs,depthTest:!1,depthWrite:!1})}function ig(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ru}u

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
	`)}function sg(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cu}},`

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
	`)}function rg(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jm}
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
	`)}function Uc(){return fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oc(){return fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function og(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Co||d===Po)if(t.has(u)){const g=t.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new Il(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,g=d===Co||d===Po,x=d===ws||d===ir;if(g||x){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new vo(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new vo(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Co?u.mapping=ws:d===Po&&(u.mapping=ir),u}function l(u){let d=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function c(u){const d=u.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ag(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ms("WebGLRenderer: "+i+" extension not supported."),s}}}function lg(n,t,e,i){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){const x=g.attributes;for(const p in x)t.update(x[p],n.ARRAY_BUFFER)}function f(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const v=x!==null?x.array.length:p.array.length/3-1,b=p.count>=65535?eu:tu,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(x!==null){const _=x.array;m=x.version;for(let w=0,L=0;w<v;w+=3){const R=_[w+0],U=_[w+1],B=_[w+2];T[L++]=R,T[L++]=U,T[L++]=U,T[L++]=B,T[L++]=B,T[L++]=R}}else{m=p.version;for(let _=0,w=0;_<v;_+=3){const L=_+0,R=_+1,U=_+2;T[w++]=L,T[w++]=R,T[w++]=R,T[w++]=U,T[w++]=U,T[w++]=L}}M.version=m;const E=r.get(g);E&&t.remove(E),r.set(g,M)}function u(g){const x=r.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function cg(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:be("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ug(n,t,e){const i=new WeakMap,s=new Ge;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let L=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*T*4*f),_=new $h(E,M,T,f);_.type=qn,_.needsUpdate=!0;const w=b*4;for(let R=0;R<f;R++){const U=p[R],B=m[R],X=v[R],D=M*T*4*R;for(let H=0;H<U.count;H++){const K=H*w;d===!0&&(s.fromBufferAttribute(U,H),E[D+K+0]=s.x,E[D+K+1]=s.y,E[D+K+2]=s.z,E[D+K+3]=0),g===!0&&(s.fromBufferAttribute(B,H),E[D+K+4]=s.x,E[D+K+5]=s.y,E[D+K+6]=s.z,E[D+K+7]=0),x===!0&&(s.fromBufferAttribute(X,H),E[D+K+8]=s.x,E[D+K+9]=s.y,E[D+K+10]=s.z,E[D+K+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ut(M,T)},i.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function fg(n,t,e,i,s){let r=new WeakMap;function o(c){const h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const dg={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function pg(n,t,e,i,s,r){const o=new Zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Ee;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));const f=new sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,f),d=new Eu(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,v=null,b=[],M=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<b.length;_++){const w=b[_];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;const E=o.width,_=o.height;b.length>0&&a===null&&(a=new Zn(E,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(E,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&b.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ts(E,_),r===!0&&(c.format=Ai,c.type=Es)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<b.length;L++){const R=b[L];R.setSize&&R.setSize(E,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===mi&&b.length===0)return!1;if(v=E,E!==null){const _=E.width,w=E.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return M===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=mi,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=m,p=!0;let _=o,w=a;for(let L=0;L<b.length;L++){const R=b[L];R.enabled!==!1&&(R.render(T,w,_,E),R.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,f.defines={},xe.getTransfer(g)===Ie&&(f.defines.SRGB_TRANSFER="");const L=dg[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Pu=new wn,Lu=new Ts(1,1),Du=new ru(1),Iu=new $h,Nu=new sd,Uu=new iu,Fc=[],Bc=[],kc=new Float32Array(16),zc=new Float32Array(9),Gc=new Float32Array(4);function Cs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Fc[s];if(r===void 0&&(r=new Float32Array(s),Fc[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function To(n,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function _g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function vg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Gc.set(i),n.uniformMatrix2fv(this.addr,!1,Gc),fn(e,i)}}function Mg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;zc.set(i),n.uniformMatrix3fv(this.addr,!1,zc),fn(e,i)}}function Sg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;kc.set(i),n.uniformMatrix4fv(this.addr,!1,kc),fn(e,i)}}function yg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function Eg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function Tg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function Ao(n){return n.version===0&&(n.compareFunction=qh,n.needsUpdate=!0),n}function Pg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ao(Lu):r=Pu,e.setTexture2D(t||r,s)}function Lg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nu,s)}function Dg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ao(Du):r=Uu,e.setTextureCube(t||r,s)}function Ig(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Iu,s)}function Ng(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return xg;case 35674:return vg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Ug(n,t){n.uniform1fv(this.addr,t)}function Og(n,t){const e=Cs(t,this.size,2);n.uniform2fv(this.addr,e)}function Fg(n,t){const e=Cs(t,this.size,3);n.uniform3fv(this.addr,e)}function Bg(n,t){const e=Cs(t,this.size,4);n.uniform4fv(this.addr,e)}function kg(n,t){const e=Cs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zg(n,t){const e=Cs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gg(n,t){const e=Cs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hg(n,t){n.uniform1iv(this.addr,t)}function Vg(n,t){n.uniform2iv(this.addr,t)}function Wg(n,t){n.uniform3iv(this.addr,t)}function Xg(n,t){n.uniform4iv(this.addr,t)}function qg(n,t){n.uniform1uiv(this.addr,t)}function Yg(n,t){n.uniform2uiv(this.addr,t)}function Zg(n,t){n.uniform3uiv(this.addr,t)}function Kg(n,t){n.uniform4uiv(this.addr,t)}function $g(n,t,e){const i=this.cache,s=t.length,r=To(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ao(Lu):o=Pu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Jg(n,t,e){const i=this.cache,s=t.length,r=To(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nu,r[o])}function Qg(n,t,e){const i=this.cache,s=t.length,r=To(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ao(Du):o=Uu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function jg(n,t,e){const i=this.cache,s=t.length,r=To(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Iu,r[o])}function t_(n){switch(n){case 5126:return Ug;case 35664:return Og;case 35665:return Fg;case 35666:return Bg;case 35674:return kg;case 35675:return zg;case 35676:return Gg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return jg}}class e_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}}class n_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t_(e.type)}}class i_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function Hc(n,t){n.seq.push(t),n.map[t.id]=t}function s_(n,t,e){const i=n.name,s=i.length;for(ra.lastIndex=0;;){const r=ra.exec(i),o=ra.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hc(e,c===void 0?new e_(a,n,t):new n_(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new i_(a),Hc(e,f)),e=f}}}class so{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);s_(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Vc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const r_=37297;let o_=0;function a_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Wc=new ne;function l_(n){xe._getMatrix(Wc,xe.workingColorSpace,n);const t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+a_(n.getShaderSource(t),a)}else return r}function c_(n,t){const e=l_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const h_={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Ih]:"ACESFilmic",[Uh]:"AgX",[Oh]:"Neutral",[Nh]:"Custom"};function u_(n,t){const e=h_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qr=new C;function f_(){xe.getLuminanceCoefficients(qr);const n=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function p_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function m_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qs(n){return n!==""}function qc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(n){return n.replace(g_,__)}function __(n,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ol(e)}const x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(n){return n.replace(x_,v_)}function v_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const M_={[Zs]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function S_(n){return M_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const y_={[ir]:"ENVMAP_MODE_REFRACTION"};function b_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const w_={[dl]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function E_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w_[n.combine]||"ENVMAP_BLENDING_NONE"}function T_(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=S_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b_(e),f=E_(e),u=d_(e),d=p_(r),g=s.createProgram();let x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(x=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?he.tonemapping_pars_fragment:"",e.toneMapping!==mi?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=ol(o),o=qc(o,e),o=Yc(o,e),a=ol(a),a=qc(a,e),a=Yc(a,e),o=Zc(o),a=Zc(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=m+x+o,b=m+p+a,M=Vc(s,s.VERTEX_SHADER,v),T=Vc(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(T)||"",D=U.trim(),H=B.trim(),K=X.trim();let W=!0,ct=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{const Y=Xc(s,M,"vertex"),ot=Xc(s,T,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Y+`
`+ot)}else D!==""?Kt("WebGLProgram: Program Info Log:",D):(H===""||K==="")&&(ct=!1);ct&&(R.diagnostics={runnable:W,programLog:D,vertexShader:{log:H,prefix:x},fragmentShader:{log:K,prefix:p}})}s.deleteShader(M),s.deleteShader(T),_=new so(s,g),w=m_(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,r_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let A_=0;class R_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new C_(t),e.set(t,i)),i}}class C_{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}}function P_(n){return n===Hi||n===oo||n===ao}function L_(n,t,e,i,s,r){const o=new Jh,a=new R_,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,L,R,U,B){const X=R.fog,D=U.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||H,K),ct=u[_.type];let Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const ot=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=ot!==void 0?ot.length:0;let It=0;D.morphAttributes.position!==void 0&&(It=1),D.morphAttributes.normal!==void 0&&(It=2),D.morphAttributes.color!==void 0&&(It=3);let Ht,j,St,Ct;if(ct){const lt=ei[ct];Ht=lt.vertexShader,j=lt.fragmentShader}else{Ht=_.vertexShader,j=_.fragmentShader;const lt=a.getVertexShaderStage(_),Tt=a.getFragmentShaderStage(_);a.update(_,lt,Tt),St=lt.id,Ct=Tt.id}const zt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,Vt=!!_.map,ee=!!_.matcap,se=!!W,rt=se&&W.isPMREMTexture===!0,xt=!!_.aoMap,gt=!!_.lightMap,Pt=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,qt=!!_.displacementMap,Bt=!!_.emissiveMap,Zt=!!_.metalnessMap,oe=!!_.roughnessMap,pe=_.anisotropy>0,O=_.clearcoat>0,Ne=_.diffuseRoughness>0,Jt=_.dispersion>0,Se=_.retroreflectivity>0,dt=_.iridescence>0,Ue=_.sheen>0,Dt=_.transmission>0,Yt=pe&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,S=O&&!!_.clearcoatNormalMap,z=O&&!!_.clearcoatRoughnessMap,ht=Ne&&!!_.diffuseRoughnessMap,tt=dt&&!!_.iridescenceMap,pt=dt&&!!_.iridescenceThicknessMap,mt=Ue&&!!_.sheenColorMap,Z=Ue&&!!_.sheenRoughnessMap,et=!!_.specularMap,vt=!!_.specularColorMap,I=!!_.specularIntensityMap,nt=Dt&&!!_.transmissionMap,Q=Dt&&!!_.thicknessMap,P=!!_.gradientMap,F=!!_.alphaMap,k=_.alphaTest>0,J=!!_.alphaHash,it=!!_.extensions;let $=mi;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&($=n.toneMapping);const _t=rt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Et={shaderID:ct,shaderType:_.type,shaderName:_.name,vertexShader:Ht,fragmentShader:j,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:ve,batchingColor:ve&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:ee,envMap:se,envMapMode:se&&W.mapping,envMapPMREM:rt,envMapMaxLod:rt?_t.length-1:null,envMapSize:rt?_t[0].width:null,aoMap:xt,lightMap:gt,bumpMap:Pt,normalMap:bt,displacementMap:qt,emissiveMap:Bt,normalMapObjectSpace:bt&&_.normalMapType===Af,normalMapTangentSpace:bt&&_.normalMapType===lo,packedNormalMap:bt&&_.normalMapType===lo&&P_(_.normalMap.format),metalnessMap:Zt,roughnessMap:oe,anisotropy:pe,anisotropyMap:Yt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Ne,diffuseRoughnessMap:ht,dispersion:Jt,retroreflection:Se,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:Ue,sheenColorMap:mt,sheenRoughnessMap:Z,specularMap:et,specularColorMap:vt,specularIntensityMap:I,transmission:Dt,transmissionMap:nt,thicknessMap:Q,gradientMap:P,opaque:_.transparent===!1&&_.blending===vs&&_.alphaToCoverage===!1,alphaMap:F,alphaTest:k,alphaHash:J,combine:_.combine,mapUv:Vt&&d(_.map.channel),aoMapUv:xt&&d(_.aoMap.channel),lightMapUv:gt&&d(_.lightMap.channel),bumpMapUv:Pt&&d(_.bumpMap.channel),normalMapUv:bt&&d(_.normalMap.channel),displacementMapUv:qt&&d(_.displacementMap.channel),emissiveMapUv:Bt&&d(_.emissiveMap.channel),metalnessMapUv:Zt&&d(_.metalnessMap.channel),roughnessMapUv:oe&&d(_.roughnessMap.channel),anisotropyMapUv:Yt&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(_.sheenRoughnessMap.channel),specularMapUv:et&&d(_.specularMap.channel),specularColorMapUv:vt&&d(_.specularColorMap.channel),specularIntensityMapUv:I&&d(_.specularIntensityMap.channel),transmissionMapUv:nt&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:F&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||pe),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Vt||F),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:It,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(lt=>lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gn,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)w.push(L),w.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(w,_),m(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const w=u[_.type];let L;if(w){const R=ei[w];L=yu.clone(R.uniforms)}else L=_.uniforms;return L}function b(_,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new T_(n,w,_,s),c.push(L),h.set(w,L)),L}function M(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function D_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function I_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function $c(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,x,p,m){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,d,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);const b=a(u,d,g,x,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,d,g,x,p,m){const v=a(u,d,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||I_),i.length>1&&i.sort(d||$c),s.length>1&&s.sort(d||$c)}function f(){for(let u=t,d=n.length;u<d;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function N_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Jc,n.set(i,[o])):s>=r.length?(o=new Jc,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function U_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new kt};break;case"SpotLight":e={position:new C,direction:new C,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function O_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let F_=0;function B_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function k_(n){const t=new U_,e=O_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const s=new C,r=new re,o=new re;function a(c){let h=0,f=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,b=0,M=0,T=0,E=0,_=0,w=0,L=0,R=0;c.sort(B_);for(let B=0,X=c.length;B<X;B++){const D=c[B],H=D.color,K=D.intensity,W=D.distance;let ct=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hi?ct=D.shadow.map.texture:ct=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*K,f+=H.g*K,u+=H.b*K;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],K);R++}else if(D.isSunLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ot=D.shadow,at=e.get(D);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),i.sunShadow[g]=at,i.sunShadowMap[g]=ct;const It=ot.getViewportCount();for(let Ht=0;Ht<It;Ht++)i.sunShadowMatrix[x+Ht]=ot.getMatrix(Ht),i.sunShadowCascade[x+Ht]=ot._cascadeData[Ht];x+=It,g++}i.sun[d]=Y,d++}else if(D.isDirectionalLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ot=D.shadow,at=e.get(D);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,i.directionalShadow[p]=at,i.directionalShadowMap[p]=ct,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=Y,p++}else if(D.isSpotLight){const Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(H).multiplyScalar(K),Y.distance=W,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[v]=Y;const ot=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,ot.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[v]=ot.matrix,D.castShadow){const at=e.get(D);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,i.spotShadow[v]=at,i.spotShadowMap[v]=ct,_++}v++}else if(D.isRectAreaLight){const Y=t.get(D);Y.color.copy(H).multiplyScalar(K),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=Y,b++}else if(D.isPointLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const ot=D.shadow,at=e.get(D);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,at.shadowCameraNear=ot.camera.near,at.shadowCameraFar=ot.camera.far,i.pointShadow[m]=at,i.pointShadowMap[m]=ct,i.pointShadowMatrix[m]=D.shadow.matrix,E++}i.point[m]=Y,m++}else if(D.isHemisphereLight){const Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(K),Y.groundColor.copy(D.groundColor).multiplyScalar(K),i.hemi[M]=Y,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const U=i.hash;(U.sunLength!==d||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==b||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==w||U.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,U.sunLength=d,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=b,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=w,U.numLightProbes=R,i.version=F_++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,p=0;const m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){const M=c[v];if(M.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(M.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Qc(n){const t=new k_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function z_(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Qc(n),t.set(s,[a])):r>=o.length?(a=new Qc(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,V_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],W_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],jc=new re,Gs=new C,oa=new C;function X_(n,t,e){let i=new ar;const s=new ut,r=new ut,o=new Ge,a=new rp,l=new op,c={},h=e.maxTextureSize,f={[zi]:Cn,[Cn]:zi,[gn]:gn},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:G_,fragmentShader:H_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Be(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let m=this.type;this.render=function(E,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===sf&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);const L=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(xs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const X=m!==this.type;X&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=E.length;D<H;D++){const K=E[D],W=K.shadow;if(W===void 0){Kt("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ct=W.getFrameExtents();s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y));const Y=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ws){if(K.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Zn(s.x,s.y,{format:Hi,type:Kn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new Ts(s.x,s.y,qn),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=Pi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=xn,W.map.depthTexture.magFilter=xn}else K.isPointLight?(W.map=new Il(s.x),W.map.depthTexture=new ru(s.x,oi)):(W.map=new Zn(s.x,s.y),W.map.depthTexture=new Ts(s.x,s.y,oi)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=Pi,this.type===Zs?(W.map.depthTexture.compareFunction=Y?Xh:Wh,W.map.depthTexture.minFilter=hn,W.map.depthTexture.magFilter=hn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=xn,W.map.depthTexture.magFilter=xn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const ot=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,w);const at=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let It=0;It<ot;It++){const Ht=W.getCamera(It);if(K.isPointLight){const j=W.camera,St=W.matrix,Ct=K.distance||j.far;Ct!==j.far&&(j.far=Ct,j.updateProjectionMatrix()),Gs.setFromMatrixPosition(K.matrixWorld),j.position.copy(Gs),oa.copy(j.position),oa.add(V_[It]),j.up.copy(W_[It]),j.lookAt(oa),j.updateMatrixWorld(),St.makeTranslation(-Gs.x,-Gs.y,-Gs.z),jc.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(jc,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,It),n.clear();else{It===0&&(n.setRenderTarget(W.map),n.clear());const j=W.getViewport(It);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(o)}i=W.getFrustum(It),M(_,w,Ht,K,at,this.type)}W.isPointLightShadow!==!0&&this.type===Ws&&v(W,w),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,R,U)};function v(E,_){const w=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Zn(s.x,s.y,{format:Hi,type:Kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,w,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,w,d,x,null)}function b(E,_,w,L){let R=null;const U=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)R=U;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const B=R.uuid,X=_.uuid;let D=c[B];D===void 0&&(D={},c[B]=D);let H=D[X];H===void 0&&(H=R.clone(),D[X]=H,_.addEventListener("dispose",T)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,L===Ws?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const B=n.properties.get(R);B.light=w}return R}function M(E,_,w,L,R,U){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Ws)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const D=t.update(E),H=E.material;if(Array.isArray(H)){const K=D.groups;for(let W=0,ct=K.length;W<ct;W++){const Y=K[W],ot=H[Y.materialIndex];if(ot&&ot.visible){const at=b(E,ot,L,U);E.onBeforeShadow(n,E,_,w,D,at,Y),n.renderBufferDirect(w,null,D,at,E,Y),E.onAfterShadow(n,E,_,w,D,at,Y)}}}else if(H.visible){const K=b(E,H,L,U);E.onBeforeShadow(n,E,_,w,D,K,null),n.renderBufferDirect(w,null,D,K,E,null),E.onAfterShadow(n,E,_,w,D,K,null)}}const X=E.children;for(let D=0,H=X.length;D<H;D++)M(X[D],_,w,L,R,U)}function T(E){E.target.removeEventListener("dispose",T);for(const w in c){const L=c[w],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function q_(n,t){function e(){let I=!1;const nt=new Ge;let Q=null;const P=new Ge(0,0,0,0);return{setMask:function(F){Q!==F&&!I&&(n.colorMask(F,F,F,F),Q=F)},setLocked:function(F){I=F},setClear:function(F,k,J,it,$){$===!0&&(F*=it,k*=it,J*=it),nt.set(F,k,J,it),P.equals(nt)===!1&&(n.clearColor(F,k,J,it),P.copy(nt))},reset:function(){I=!1,Q=null,P.set(-1,0,0,0)}}}function i(){let I=!1,nt=!1,Q=null,P=null,F=null;return{setReversed:function(k){if(nt!==k){const J=t.get("EXT_clip_control");k?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),nt=k;const it=F;F=null,this.setClear(it)}},getReversed:function(){return nt},setTest:function(k){k?wt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(k){Q!==k&&!I&&(n.depthMask(k),Q=k)},setFunc:function(k){if(nt&&(k=Ff[k]),P!==k){switch(k){case xa:n.depthFunc(n.NEVER);break;case va:n.depthFunc(n.ALWAYS);break;case Ma:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Sa:n.depthFunc(n.EQUAL);break;case ya:n.depthFunc(n.GEQUAL);break;case ba:n.depthFunc(n.GREATER);break;case wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}P=k}},setLocked:function(k){I=k},setClear:function(k){F!==k&&(F=k,nt&&(k=1-k),n.clearDepth(k))},reset:function(){I=!1,Q=null,P=null,F=null,nt=!1}}}function s(){let I=!1,nt=null,Q=null,P=null,F=null,k=null,J=null,it=null,$=null;return{setTest:function(_t){I||(_t?wt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(_t){nt!==_t&&!I&&(n.stencilMask(_t),nt=_t)},setFunc:function(_t,Et,lt){(Q!==_t||P!==Et||F!==lt)&&(n.stencilFunc(_t,Et,lt),Q=_t,P=Et,F=lt)},setOp:function(_t,Et,lt){(k!==_t||J!==Et||it!==lt)&&(n.stencilOp(_t,Et,lt),k=_t,J=Et,it=lt)},setLocked:function(_t){I=_t},setClear:function(_t){$!==_t&&(n.clearStencil(_t),$=_t)},reset:function(){I=!1,nt=null,Q=null,P=null,F=null,k=null,J=null,it=null,$=null}}}const r=new e,o=new i,a=new s;let l={};const c=new WeakMap;let h={},f={},u={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,b=null,M=null,T=null,E=null,_=null,w=new kt(0,0,0),L=0,R=!1,U=null,B=null,X=null,D=null,H=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ct=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ct>=1):Y.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ct>=2);let ot=null,at={};const It=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),j=new Ge().fromArray(It),St=new Ge().fromArray(Ht);function Ct(I,nt,Q,P){const F=new Uint8Array(4),k=n.createTexture();n.bindTexture(I,k),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<Q;J++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,P,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(nt+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return k}const zt={};zt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(n.DEPTH_TEST),o.setFunc(nr),Pt(!1),bt(zl),wt(n.CULL_FACE),xt(xs);function wt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Gt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function ve(I,nt){return u[I]!==nt?(n.bindFramebuffer(I,nt),u[I]=nt,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Vt(I,nt){let Q=g,P=!1;if(I){Q=d.get(nt),Q===void 0&&(Q=[],d.set(nt,Q));const F=I.textures;if(Q.length!==F.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let k=0,J=F.length;k<J;k++)Q[k]=n.COLOR_ATTACHMENT0+k;Q.length=F.length,P=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,P=!0);P&&n.drawBuffers(Q)}function ee(I){return x!==I?(n.useProgram(I),x=I,!0):!1}const se={[hs]:n.FUNC_ADD,[of]:n.FUNC_SUBTRACT,[af]:n.FUNC_REVERSE_SUBTRACT};se[lf]=n.MIN,se[cf]=n.MAX;const rt={[hf]:n.ZERO,[uf]:n.ONE,[ff]:n.SRC_COLOR,[Rh]:n.SRC_ALPHA,[xf]:n.SRC_ALPHA_SATURATE,[gf]:n.DST_COLOR,[pf]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[Ch]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[mf]:n.ONE_MINUS_DST_ALPHA,[vf]:n.CONSTANT_COLOR,[Mf]:n.ONE_MINUS_CONSTANT_COLOR,[Sf]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(I,nt,Q,P,F,k,J,it,$,_t){if(I===xs){p===!0&&(Gt(n.BLEND),p=!1);return}if(p===!1&&(wt(n.BLEND),p=!0),I!==rf){if(I!==m||_t!==R){if((v!==hs||T!==hs)&&(n.blendEquation(n.FUNC_ADD),v=hs,T=hs),_t)switch(I){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case er:n.blendFunc(n.ONE,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:be("WebGLState: Invalid blending: ",I);break}else switch(I){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gl:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",I);break}b=null,M=null,E=null,_=null,w.set(0,0,0),L=0,m=I,R=_t}return}F=F||nt,k=k||Q,J=J||P,(nt!==v||F!==T)&&(n.blendEquationSeparate(se[nt],se[F]),v=nt,T=F),(Q!==b||P!==M||k!==E||J!==_)&&(n.blendFuncSeparate(rt[Q],rt[P],rt[k],rt[J]),b=Q,M=P,E=k,_=J),(it.equals(w)===!1||$!==L)&&(n.blendColor(it.r,it.g,it.b,$),w.copy(it),L=$),m=I,R=!1}function gt(I,nt){I.side===gn?Gt(n.CULL_FACE):wt(n.CULL_FACE);let Q=I.side===Cn;nt&&(Q=!Q),Pt(Q),I.blending===vs&&I.transparent===!1?xt(xs):xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const P=I.stencilWrite;a.setTest(P),P&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Bt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function bt(I){I!==ef?(wt(n.CULL_FACE),I!==B&&(I===zl?n.cullFace(n.BACK):I===nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),B=I}function qt(I){I!==X&&(W&&n.lineWidth(I),X=I)}function Bt(I,nt,Q){I?(wt(n.POLYGON_OFFSET_FILL),(D!==nt||H!==Q)&&(D=nt,H=Q,o.getReversed()&&(nt=-nt,Q=-Q),n.polygonOffset(nt,Q))):Gt(n.POLYGON_OFFSET_FILL)}function Zt(I){I?wt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function oe(I){I===void 0&&(I=n.TEXTURE0+K-1),ot!==I&&(n.activeTexture(I),ot=I)}function pe(I,nt,Q){Q===void 0&&(ot===null?Q=n.TEXTURE0+K-1:Q=ot);let P=at[Q];P===void 0&&(P={type:void 0,texture:void 0},at[Q]=P),(P.type!==I||P.texture!==nt)&&(ot!==Q&&(n.activeTexture(Q),ot=Q),n.bindTexture(I,nt||zt[I]),P.type=I,P.texture=nt)}function O(){const I=at[ot];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ne(){try{n.compressedTexImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function Jt(){try{n.compressedTexImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function Se(){try{n.texSubImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function dt(){try{n.texSubImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function Yt(){try{n.texStorage2D(...arguments)}catch(I){be("WebGLState:",I)}}function A(){try{n.texStorage3D(...arguments)}catch(I){be("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function z(){try{n.texImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function ht(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function tt(I,nt){f[I]!==nt&&(n.pixelStorei(I,nt),f[I]=nt)}function pt(I){j.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function mt(I){St.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function Z(I,nt){let Q=c.get(nt);Q===void 0&&(Q=new WeakMap,c.set(nt,Q));let P=Q.get(I);P===void 0&&(P=n.getUniformBlockIndex(nt,I.name),n.uniformBlockBinding(nt,P,P),Q.set(I,P))}function et(I,nt,Q){const F=c.get(nt).get(I);l[F]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,F,Q),l[F]=Q)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},ot=null,at={},u={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,b=null,M=null,T=null,E=null,_=null,w=new kt(0,0,0),L=0,R=!1,U=null,B=null,X=null,D=null,H=null,j.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:Gt,bindFramebuffer:ve,drawBuffers:Vt,useProgram:ee,setBlending:xt,setMaterial:gt,setFlipSided:Pt,setCullFace:bt,setLineWidth:qt,setPolygonOffset:Bt,setScissorTest:Zt,activeTexture:oe,bindTexture:pe,unbindTexture:O,compressedTexImage2D:Ne,compressedTexImage3D:Jt,texImage2D:S,texImage3D:z,pixelStorei:tt,getParameter:ht,updateUBOMapping:Z,uniformBlockBinding:et,texStorage2D:Yt,texStorage3D:A,texSubImage2D:Se,texSubImage3D:dt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Dt,scissor:pt,viewport:mt,reset:vt}}function Y_(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,f=new Set;let u;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return p?new OffscreenCanvas(A,S):uo("canvas")}function v(A,S,z){let ht=1;const tt=Yt(A);if((tt.width>z||tt.height>z)&&(ht=z/Math.max(tt.width,tt.height)),ht<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const pt=Math.floor(ht*tt.width),mt=Math.floor(ht*tt.height);u===void 0&&(u=m(pt,mt));const Z=S?m(pt,mt):u;return Z.width=pt,Z.height=mt,Z.getContext("2d").drawImage(A,0,0,pt,mt),Kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+mt+")."),Z}else return"data"in A&&Kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function b(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,S,z,ht,tt,pt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt;ht&&(mt=t.get("EXT_texture_norm16"),mt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&mt&&(Z=mt.R16_EXT),z===n.SHORT&&mt&&(Z=mt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),S===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&mt&&(Z=mt.RG16_EXT),z===n.SHORT&&mt&&(Z=mt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&mt&&(Z=mt.RGB16_EXT),z===n.SHORT&&mt&&(Z=mt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){const et=pt?ho:xe.getTransfer(tt);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=et===Ie?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&mt&&(Z=mt.RGBA16_EXT),z===n.SHORT&&mt&&(Z=mt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,S){let z;return A?S===null||S===oi||S===Es?z=n.DEPTH24_STENCIL8:S===qn?z=n.DEPTH32F_STENCIL8:S===sr&&(z=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===oi||S===Es?z=n.DEPTH_COMPONENT24:S===qn?z=n.DEPTH_COMPONENT32F:S===sr&&(z=n.DEPTH_COMPONENT16),z}function w(A,S){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==xn&&A.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){const S=new WeakRef(A);i.get(A).__ref=S,g.add(S),x.register(A,S,S)}function R(A){const S=i.get(A).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function U(A){X(A.target)}function B(A){D(A.target)}function X(A){A.removeEventListener("dispose",U),R(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function D(A){A.removeEventListener("dispose",B),R(A),ct(A)}function H(){for(const A of g){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):X(S))}g.clear(),f.clear()}function K(A){const S=i.get(A);if(S.__webglInit===void 0)return;const z=A.source,ht=d.get(z);if(ht){const tt=ht[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&W(A),Object.keys(ht).length===0&&d.delete(z)}i.remove(A)}function W(A){const S=i.get(A);n.deleteTexture(S.__webglTexture);const z=A.source,ht=d.get(z);delete ht[S.__cacheKey],o.memory.textures--}function ct(A){const S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&X(z),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let pt=0;pt<S.__webglFramebuffer[tt].length;pt++)n.deleteFramebuffer(S.__webglFramebuffer[tt][pt]);else n.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[tt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ht=A.textures;for(let tt=0,pt=ht.length;tt<pt;tt++){const mt=i.get(ht[tt]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(ht[tt])}i.remove(A)}let Y=0;function ot(){Y=0}function at(){return Y}function It(A){Y=A}function Ht(){const A=Y;return A>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function j(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function St(A,S){const z=i.get(A);if(A.isVideoTexture&&Ue(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const ht=A.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(z,A,S);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function Ct(A,S){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){gt(z,A,S);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function zt(A,S){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){gt(z,A,S);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function wt(A,S){const z=i.get(A);if(A.version>0&&z.__version!==A.version){Pt(z,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}const Gt={[Gi]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[Ea]:n.MIRRORED_REPEAT},ve={[xn]:n.NEAREST,[Ef]:n.NEAREST_MIPMAP_NEAREST,[mr]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Lo]:n.LINEAR_MIPMAP_NEAREST,[ni]:n.LINEAR_MIPMAP_LINEAR},Vt={[Cf]:n.NEVER,[qh]:n.ALWAYS,[Pf]:n.LESS,[Wh]:n.LEQUAL,[Lf]:n.EQUAL,[Xh]:n.GEQUAL,[Df]:n.GREATER,[If]:n.NOTEQUAL};function ee(A,S){if(S.type===qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===hn||S.magFilter===Lo||S.magFilter===mr||S.magFilter===ni||S.minFilter===hn||S.minFilter===Lo||S.minFilter===mr||S.minFilter===ni)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Gt[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Gt[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Gt[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ve[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ve[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==mr&&S.minFilter!==ni||S.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",U),L(S));const ht=S.source;let tt=d.get(ht);tt===void 0&&(tt={},d.set(ht,tt));const pt=j(S);if(pt!==A.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[pt].usedTimes++;const mt=tt[A.__cacheKey];mt!==void 0&&(tt[A.__cacheKey].usedTimes--,mt.usedTimes===0&&W(S)),A.__cacheKey=pt,A.__webglTexture=tt[pt].texture}return z}function rt(A,S,z){return Math.floor(Math.floor(A/z)/S)}function xt(A,S,z,ht){const pt=A.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,ht,S.data);else{pt.sort((I,nt)=>I.start-nt.start);let mt=0;for(let I=1;I<pt.length;I++){const nt=pt[mt],Q=pt[I],P=nt.start+nt.count,F=rt(Q.start,S.width,4),k=rt(nt.start,S.width,4);Q.start<=P+1&&F===k&&rt(Q.start+Q.count-1,S.width,4)===F?nt.count=Math.max(nt.count,Q.start+Q.count-nt.start):(++mt,pt[mt]=Q)}pt.length=mt+1;const Z=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,nt=pt.length;I<nt;I++){const Q=pt[I],P=Math.floor(Q.start/4),F=Math.ceil(Q.count/4),k=P%S.width,J=Math.floor(P/S.width),it=F,$=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,k),e.pixelStorei(n.UNPACK_SKIP_ROWS,J),e.texSubImage2D(n.TEXTURE_2D,0,k,J,it,$,z,ht,S.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function gt(A,S,z){let ht=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=n.TEXTURE_3D);const tt=se(A,S),pt=S.source;e.bindTexture(ht,A.__webglTexture,n.TEXTURE0+z);const mt=i.get(pt);if(pt.version!==mt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const $=xe.getPrimaries(xe.workingColorSpace),_t=S.colorSpace===Ti?null:xe.getPrimaries(S.colorSpace),Et=S.colorSpace===Ti||$===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let et=v(S.image,!1,s.maxTextureSize);et=Dt(S,et);const vt=r.convert(S.format,S.colorSpace),I=r.convert(S.type);let nt=E(S.internalFormat,vt,I,S.normalized,S.colorSpace,S.isVideoTexture);ee(ht,S);let Q;const P=S.mipmaps,F=S.isVideoTexture!==!0,k=mt.__version===void 0||tt===!0,J=pt.dataReady,it=w(S,et);if(S.isDepthTexture)nt=_(S.format===Ai,S.type),k&&(F?e.texStorage2D(n.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,vt,I,null));else if(S.isDataTexture)if(P.length>0){F&&k&&e.texStorage2D(n.TEXTURE_2D,it,nt,P[0].width,P[0].height);for(let $=0,_t=P.length;$<_t;$++)Q=P[$],F?J&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Q.width,Q.height,vt,I,Q.data):e.texImage2D(n.TEXTURE_2D,$,nt,Q.width,Q.height,0,vt,I,Q.data);S.generateMipmaps=!1}else F?(k&&e.texStorage2D(n.TEXTURE_2D,it,nt,et.width,et.height),J&&xt(S,et,vt,I)):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,vt,I,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){F&&k&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,nt,P[0].width,P[0].height,et.depth);for(let $=0,_t=P.length;$<_t;$++)if(Q=P[$],S.format!==ii)if(vt!==null)if(F){if(J)if(S.layerUpdates.size>0){const Et=Dc(Q.width,Q.height,S.format,S.type);for(const lt of S.layerUpdates){const Tt=Q.data.subarray(lt*Et/Q.data.BYTES_PER_ELEMENT,(lt+1)*Et/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,lt,Q.width,Q.height,1,vt,Tt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Q.width,Q.height,et.depth,vt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,nt,Q.width,Q.height,et.depth,0,Q.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?J&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Q.width,Q.height,et.depth,vt,I,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,nt,Q.width,Q.height,et.depth,0,vt,I,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{F&&k&&e.texStorage2D(n.TEXTURE_2D,it,nt,P[0].width,P[0].height);for(let $=0,_t=P.length;$<_t;$++)Q=P[$],S.format!==ii?vt!==null?F?J&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,$,nt,Q.width,Q.height,0,Q.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?J&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Q.width,Q.height,vt,I,Q.data):e.texImage2D(n.TEXTURE_2D,$,nt,Q.width,Q.height,0,vt,I,Q.data)}else if(S.isDataArrayTexture)if(F){if(k&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,nt,et.width,et.height,et.depth),J)if(S.layerUpdates.size>0){const $=Dc(et.width,et.height,S.format,S.type);for(const _t of S.layerUpdates){const Et=et.data.subarray(_t*$/et.data.BYTES_PER_ELEMENT,(_t+1)*$/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,et.width,et.height,1,vt,I,Et)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,I,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,vt,I,et.data);else if(S.isData3DTexture)F?(k&&e.texStorage3D(n.TEXTURE_3D,it,nt,et.width,et.height,et.depth),J&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,I,et.data)):e.texImage3D(n.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,vt,I,et.data);else if(S.isFramebufferTexture){if(k)if(F)e.texStorage2D(n.TEXTURE_2D,it,nt,et.width,et.height);else{let $=et.width,_t=et.height;for(let Et=0;Et<it;Et++)e.texImage2D(n.TEXTURE_2D,Et,nt,$,_t,0,vt,I,null),$>>=1,_t>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const $=n.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),et.parentNode!==$){$.appendChild(et),f.add(S),$.onpaint=_t=>{const Et=_t.changedElements;for(const lt of f)Et.includes(lt.image)&&(lt.needsUpdate=!0)},$.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{const Et=n.RGBA,lt=n.RGBA,Tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Et,lt,Tt,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(P.length>0){if(F&&k){const $=Yt(P[0]);e.texStorage2D(n.TEXTURE_2D,it,nt,$.width,$.height)}for(let $=0,_t=P.length;$<_t;$++)Q=P[$],F?J&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,vt,I,Q):e.texImage2D(n.TEXTURE_2D,$,nt,vt,I,Q);S.generateMipmaps=!1}else if(F){if(k){const $=Yt(et);e.texStorage2D(n.TEXTURE_2D,it,nt,$.width,$.height)}J&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,I,et)}else e.texImage2D(n.TEXTURE_2D,0,nt,vt,I,et);b(S)&&S.mipmapsAutoUpdate===!0&&M(ht),mt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Pt(A,S,z){if(S.image.length!==6)return;const ht=se(A,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const pt=i.get(tt);if(tt.version!==pt.__version||ht===!0){e.activeTexture(n.TEXTURE0+z);const mt=xe.getPrimaries(xe.workingColorSpace),Z=S.colorSpace===Ti?null:xe.getPrimaries(S.colorSpace),et=S.colorSpace===Ti||mt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const vt=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let lt=0;lt<6;lt++)!vt&&!I?nt[lt]=v(S.image[lt],!0,s.maxCubemapSize):nt[lt]=I?S.image[lt].image:S.image[lt],nt[lt]=Dt(S,nt[lt]);const Q=nt[0],P=r.convert(S.format,S.colorSpace),F=r.convert(S.type);let k=E(S.internalFormat,P,F,S.normalized,S.colorSpace);const J=S.isVideoTexture!==!0,it=pt.__version===void 0||ht===!0,$=tt.dataReady;let _t=w(S,Q);ee(n.TEXTURE_CUBE_MAP,S);let Et;if(S.isDepthTexture){if(k=_(S.format===Ai,S.type),it)if(J)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,k,Q.width,Q.height);else for(let lt=0;lt<6;lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,k,Q.width,Q.height,0,P,F,null)}else if(vt){J&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,k,Q.width,Q.height);for(let lt=0;lt<6;lt++){Et=nt[lt].mipmaps;for(let Tt=0;Tt<Et.length;Tt++){const Xt=Et[Tt];S.format!==ii?P!==null?J?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Xt.width,Xt.height,P,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,k,Xt.width,Xt.height,0,Xt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Xt.width,Xt.height,P,F,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,k,Xt.width,Xt.height,0,P,F,Xt.data)}}}else{if(Et=S.mipmaps,J&&it){Et.length>0&&_t++;const lt=Yt(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,k,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(I){J?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,nt[lt].width,nt[lt].height,P,F,nt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,k,nt[lt].width,nt[lt].height,0,P,F,nt[lt].data);for(let Tt=0;Tt<Et.length;Tt++){const Qt=Et[Tt].image[lt].image;J?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,Qt.width,Qt.height,P,F,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,k,Qt.width,Qt.height,0,P,F,Qt.data)}}else{J?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,P,F,nt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,k,P,F,nt[lt]);for(let Tt=0;Tt<Et.length;Tt++){const Xt=Et[Tt];J?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,P,F,Xt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,k,P,F,Xt.image[lt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function bt(A,S,z,ht,tt,pt){const mt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),et=E(z.internalFormat,mt,Z,z.normalized,z.colorSpace),vt=i.get(S),I=i.get(z);if(I.__renderTarget=S,!vt.__hasExternalTextures){const nt=Math.max(1,S.width>>pt),Q=Math.max(1,S.height>>pt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,et,nt,Q,S.depth,0,mt,Z,null):e.texImage2D(tt,pt,et,nt,Q,0,mt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,tt,I.__webglTexture,0,Se(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,tt,I.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(A,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){const ht=S.depthTexture,tt=ht&&ht.isDepthTexture?ht.type:null,pt=_(S.stencilBuffer,tt),mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),pt,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,A)}else{const ht=S.textures;for(let tt=0;tt<ht.length;tt++){const pt=ht[tt],mt=r.convert(pt.format,pt.colorSpace),Z=r.convert(pt.type),et=E(pt.internalFormat,mt,Z,pt.normalized,pt.colorSpace);dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),et,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),et,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,et,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(A,S,z){const ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=i.get(S.depthTexture);tt.__renderTarget=S;const pt=ht?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),ht?wt(S.depthTexture,0):St(S.depthTexture,0);const mt=tt.__webglTexture,Z=Se(S),et=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,vt=S.depthTexture.format===Ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Pi)dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,et,mt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,vt,et,mt,0);else if(S.depthTexture.format===Ai)dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,et,mt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,vt,et,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(A){const S=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const ht=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",tt)};ht.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=ht}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let ht=0;ht<6;ht++)Bt(S.__webglFramebuffer[ht],A,ht);else A.texture.mipmaps.length>0?Bt(S.__webglFramebuffer[0],A,0):Bt(S.__webglFramebuffer,A,0);else if(z){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=n.createRenderbuffer(),qt(S.__webglDepthbuffer[ht],A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),qt(S.__webglDepthbuffer,A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(A,S,z){const ht=i.get(A);S!==void 0&&bt(ht.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Zt(A)}function pe(A){const S=A.texture,z=i.get(A),ht=i.get(S);A.addEventListener("dispose",B),L(A);const tt=A.textures,pt=A.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=S.version,o.memory.textures++),pt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let et=0;et<S.mipmaps.length;et++)z.__webglFramebuffer[Z][et]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(mt)for(let Z=0,et=tt.length;Z<et;Z++){const vt=i.get(tt[Z]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&dt(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){const et=tt[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);const vt=r.convert(et.format,et.colorSpace),I=r.convert(et.type),nt=E(et.internalFormat,vt,I,et.normalized,et.colorSpace,A.isXRRenderTarget===!0),Q=Se(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,nt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),ee(n.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)bt(z.__webglFramebuffer[Z][et],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,et);else bt(z.__webglFramebuffer[Z],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Z=0,et=tt.length;Z<et;Z++){const vt=tt[Z],I=i.get(vt);let nt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),ee(nt,vt),bt(z.__webglFramebuffer,A,vt,n.COLOR_ATTACHMENT0+Z,nt,0),b(vt)&&M(nt)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,ht.__webglTexture),ee(Z,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)bt(z.__webglFramebuffer[et],A,S,n.COLOR_ATTACHMENT0,Z,et);else bt(z.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,Z,0);b(S)?M(Z):S.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Zt(A)}function O(A){const S=A.textures;for(let z=0,ht=S.length;z<ht;z++){const tt=S[z];if(b(tt)&&tt.mipmapsAutoUpdate===!0){const pt=T(A),mt=i.get(tt).__webglTexture;e.bindTexture(pt,mt),M(pt),e.unbindTexture()}}}const Ne=[];function Jt(A){if(A.samples>0){if(dt(A)===!1){const S=A.textures,z=A.width,ht=A.height;let tt=n.COLOR_BUFFER_BIT;const pt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(A),Z=S.length>1;if(Z)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[vt]);const I=i.get(S[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,z,ht,0,0,z,ht,tt,n.NEAREST),l===!0&&(Ne.length=0,Ne.push(n.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ne.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[vt]);const I=i.get(S[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Se(A){return Math.min(s.maxSamples,A.samples)}function dt(A){const S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ue(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Dt(A,S){const z=A.colorSpace,ht=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==co&&z!==Ti&&(xe.getTransfer(z)===Ie?(ht!==ii||tt!==Nn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",z)),S}function Yt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=ot,this.getTextureUnits=at,this.setTextureUnits=It,this.setTexture2D=St,this.setTexture2DArray=Ct,this.setTexture3D=zt,this.setTextureCube=wt,this.rebindTextures=oe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=dt,this.dispose=H}function Z_(n,t){function e(i,s=Ti){let r;const o=xe.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return n.BYTE;if(i===kh)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===pl)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Vh)return n.RGB;if(i===ii)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===Ai)return n.DEPTH_STENCIL;if(i===ur)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===Qr||i===jr||i===to||i===eo)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ta||i===Aa||i===Ra||i===Ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===La||i===Da||i===Ia||i===Na||i===oo||i===Ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pa||i===La)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Da)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ia)return r.COMPRESSED_R11_EAC;if(i===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return r.COMPRESSED_RG11_EAC;if(i===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oa||i===Fa||i===Ba||i===ka||i===za||i===Ga||i===Ha||i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===Za||i===Ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ba)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ka)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===za)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ga)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ha)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Va)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qa)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ya)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Za)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ka)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$a||i===Ja||i===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$a)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ja||i===tl||i===ao||i===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`;class J_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ou(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new _i({vertexShader:K_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q_ extends Di{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",p=new J_,m={},v=e.getContextAttributes();let b=null,M=null;const T=[],E=[],_=new ut;let w=null,L=null;const R=new Xn;R.viewport=new Ge;const U=new Xn;U.viewport=new Ge;const B=[R,U],X=new cp;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let St=T[j];return St===void 0&&(St=new Bo,T[j]=St),St.getTargetRaySpace()},this.getControllerGrip=function(j){let St=T[j];return St===void 0&&(St=new Bo,T[j]=St),St.getGripSpace()},this.getHand=function(j){let St=T[j];return St===void 0&&(St=new Bo,T[j]=St),St.getHandSpace()};function K(j){const St=E.indexOf(j.inputSource);if(St===-1)return;const Ct=T[St];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,c||o),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ct);for(let j=0;j<T.length;j++){const St=E[j];St!==null&&(E[j]=null,T[j].disconnect(St))}D=null,H=null,p.reset();for(const j in m)delete m[j];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,M=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),L!==null){const j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ct),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,zt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=v.stencil?Ai:Pi,zt=v.stencil?Es:oi);const Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Zn(u.textureWidth,u.textureHeight,{format:ii,type:Nn,depthTexture:new Ts(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Zn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ct(j){for(let St=0;St<j.removed.length;St++){const Ct=j.removed[St],zt=E.indexOf(Ct);zt>=0&&(E[zt]=null,T[zt].disconnect(Ct))}for(let St=0;St<j.added.length;St++){const Ct=j.added[St];let zt=E.indexOf(Ct);if(zt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(Ct),zt=Gt;break}else if(E[Gt]===null){E[Gt]=Ct,zt=Gt;break}if(zt===-1)break}const wt=T[zt];wt&&wt.connect(Ct)}}function Y(j,St){St===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(St.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let St=j.near,Ct=j.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Ct=p.depthFar)),X.near=U.near=R.near=St,X.far=U.far=R.far=Ct,(D!==X.near||H!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,H=X.far),X.layers.mask=j.layers.mask|6,R.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;const zt=j.parent,wt=X.cameras;Y(X,zt);for(let Gt=0;Gt<wt.length;Gt++)Y(wt[Gt],zt);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),ot(j,X,zt)};function ot(j,St,Ct){Ct===null?j.matrix.copy(St.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(St.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(St.projectionMatrix),j.projectionMatrixInverse.copy(St.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=or*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(j){return m[j]};let at=null;function It(j,St){if(h=St.getViewerPose(c||o),g=St,h!==null){const Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let zt=!1;Ct.length!==X.cameras.length&&(X.cameras.length=0,zt=!0);for(let Vt=0;Vt<Ct.length;Vt++){const ee=Ct[Vt];let se=null;if(d!==null)se=d.getViewport(ee);else{const xt=f.getViewSubImage(u,ee);se=xt.viewport,Vt===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let rt=B[Vt];rt===void 0&&(rt=new Xn,rt.layers.enable(Vt),rt.viewport=new Ge,B[Vt]=rt),rt.matrix.fromArray(ee.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ee.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(se.x,se.y,se.width,se.height),Vt===0&&(X.matrix.copy(rt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),zt===!0&&X.cameras.push(rt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const Vt=f.getDepthInformation(Ct[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Vt=0;Vt<Ct.length;Vt++){const ee=Ct[Vt].camera;if(ee){let se=m[ee];se||(se=new ou,m[ee]=se);const rt=f.getCameraImage(ee);se.sourceTexture=rt}}}}for(let Ct=0;Ct<T.length;Ct++){const zt=E[Ct],wt=T[Ct];zt!==null&&wt!==void 0&&wt.update(zt,St,c||o)}at&&at(j,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),g=null}const Ht=new Tu;Ht.setAnimationLoop(It),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}}const j_=new re,Ou=new ne;Ou.set(-1,0,0,0,1,0,0,0,1);function tx(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Su(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ou),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ex(n,t,e,i){let s={},r={};function o(v,b){const M=b.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,b){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));const T=b.program;i.updateUBOMapping(v,T);const E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const b=n.createBuffer(),M=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){const b=s[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,_=M.length;E<_;E++){const w=M[E];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)h(w[L],E,L,T);else h(w,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,M,T){if(u(v,b,M,T)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let L=0;L<_.length;L++){const R=_[L],U=x(R,!0);f(R,v.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function f(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function u(v,b,M,T){const E=v.value,_=b+"_"+M;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const w=T[_];let L=!1;for(let R=0;R<E.length;R++)d(E[R],w,R)===!0&&(L=!0);return L}return d(E,T,_)}function d(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{const T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){const b=v.uniforms;let M=0;const T=16;for(let _=0,w=b.length;_<w;_++){const L=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,U=L.length;R<U;R++){const B=L[R],X=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(b[_])||Array.isArray(B.value);let H=M;for(let W=0,ct=X.length;W<ct;W++){const Y=X[W],ot=x(Y,D),at=M%T,It=at%ot.boundary,Ht=at+It;M+=It,Ht!==0&&T-Ht<ot.storage&&(M+=T-Ht),W===0&&(H=M),M+=ot.storage}const K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((M-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function x(v,b){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){const b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}const nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function ix(){return jn===null&&(jn=new Xi(nx,16,16,Hi,Kn),jn.name="DFG_LUT",jn.minFilter=hn,jn.magFilter=hn,jn.wrapS=pi,jn.wrapT=pi,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class sx{constructor(t={}){const{canvas:e=Uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Nn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=d,p=new Set([vl,xl,_l]),m=new Set([Nn,oi,sr,Es,ml,gl]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],w=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,B=null,X=null,D=null,H=null;this._outputColorSpace=Ln;let K=0,W=0,ct=null,Y=-1,ot=null;const at=new Ge,It=new Ge;let Ht=null;const j=new kt(0);let St=0,Ct=e.width,zt=e.height,wt=1,Gt=null,ve=null;const Vt=new Ge(0,0,Ct,zt),ee=new Ge(0,0,Ct,zt);let se=!1;const rt=new ar,xt=new Al;let gt=!1,Pt=!1;const bt=new re,qt=new C,Bt=new Ge,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function pe(){return ct===null?wt:1}let O=i;function Ne(y,N){return e.getContext(y,N)}let Jt,Se,dt,Ue,Dt,Yt,A,S,z,ht,tt,pt,mt,Z,et,vt,I,nt,Q,P,F,k,J;try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",lt,!1),O===null){const N="webgl2";if(O=Ne(N,y),O===null)throw Ne(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(y){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),be("WebGLRenderer: "+y.message),y}function it(){Jt=new ag(O),Jt.init(),F=new Z_(O,Jt),Se=new $m(O,Jt,t,F),dt=new q_(O,Jt),Se.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),X=O.createFramebuffer(),D=O.createFramebuffer(),H=O.createFramebuffer(),Ue=new hg(O),Dt=new D_,Yt=new Y_(O,Jt,dt,Dt,Se,F,Ue),A=new og(R),S=new fp(O),k=new Zm(O,S),z=new lg(O,S,Ue,k),ht=new fg(O,z,S,k,Ue),nt=new ug(O,Se,Yt),et=new Jm(Dt),tt=new L_(R,A,Jt,Se,k,et),pt=new tx(R,Dt),mt=new N_,Z=new z_(Jt),I=new Ym(R,A,dt,ht,g,l),vt=new X_(R,ht,Se),J=new ex(O,Ue,Se,dt),Q=new Km(O,Jt,Ue),P=new cg(O,Jt,Ue),Ue.programs=tt.programs,R.capabilities=Se,R.extensions=Jt,R.properties=Dt,R.renderLists=mt,R.shadowMap=vt,R.state=dt,R.info=Ue}x!==Nn&&(L=new pg(x,e.width,e.height,a,s,r));const $=new Q_(R,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=Jt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Jt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(y){y!==void 0&&(wt=y,this.setSize(Ct,zt,!1))},this.getSize=function(y){return y.set(Ct,zt)},this.setSize=function(y,N,q=!0){if($.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=y,zt=N,e.width=Math.floor(y*wt),e.height=Math.floor(N*wt),q===!0&&(e.style.width=y+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Ct*wt,zt*wt).floor()},this.setDrawingBufferSize=function(y,N,q){Ct=y,zt=N,wt=q,e.width=Math.floor(y*q),e.height=Math.floor(N*q),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(x===Nn){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(at)},this.getViewport=function(y){return y.copy(Vt)},this.setViewport=function(y,N,q,G){y.isVector4?Vt.set(y.x,y.y,y.z,y.w):Vt.set(y,N,q,G),dt.viewport(at.copy(Vt).multiplyScalar(pe()).round())},this.getScissor=function(y){return y.copy(ee)},this.setScissor=function(y,N,q,G){y.isVector4?ee.set(y.x,y.y,y.z,y.w):ee.set(y,N,q,G),dt.scissor(It.copy(ee).multiplyScalar(pe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(y){dt.setScissorTest(se=y)},this.setOpaqueSort=function(y){Gt=y},this.setTransparentSort=function(y){ve=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,q=!0){let G=0;if(y){let V=!1;if(ct!==null){const yt=ct.texture.format;V=p.has(yt)}if(V){const yt=ct.texture.type,Mt=m.has(yt),ft=I.getClearColor(),Rt=I.getClearAlpha(),Nt=ft.r,te=ft.g,fe=ft.b;Mt?(v[0]=Nt,v[1]=te,v[2]=fe,v[3]=Rt,O.clearBufferuiv(O.COLOR,0,v)):(b[0]=Nt,b[1]=te,b[2]=fe,b[3]=Rt,O.clearBufferiv(O.COLOR,0,b))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),I.dispose(),mt.dispose(),Z.dispose(),Yt.dispose(),Dt.dispose(),A.dispose(),ht.dispose(),z.dispose(),k.dispose(),J.dispose(),tt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ot),$.removeEventListener("sessionend",ae),Pe.stop()};function _t(y){y.preventDefault(),fo("WebGLRenderer: Context Lost."),U=!0}function Et(){fo("WebGLRenderer: Context Restored."),U=!1;const y=Ue.autoReset,N=vt.enabled,q=vt.autoUpdate,G=vt.needsUpdate,V=vt.type;it(),Ue.autoReset=y,vt.enabled=N,vt.autoUpdate=q,vt.needsUpdate=G,vt.type=V}function lt(y){be("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Tt(y){const N=y.target;N.removeEventListener("dispose",Tt),Xt(N)}function Xt(y){Qt(y),Dt.remove(y)}function Qt(y){const N=Dt.get(y).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),y.isShaderMaterial&&tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,q,G,V,yt){N===null&&(N=Zt);const Mt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=en(y,N,q,G,V);dt.setMaterial(G,Mt);let Rt=q.index,Nt=1;if(G.wireframe===!0){if(Rt=z.getWireframeAttribute(q),Rt===void 0)return;Nt=2}const te=q.drawRange,fe=q.attributes.position;let Ft=te.start*Nt,ue=(te.start+te.count)*Nt;yt!==null&&(Ft=Math.max(Ft,yt.start*Nt),ue=Math.min(ue,(yt.start+yt.count)*Nt)),Rt!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,Rt.count)):fe!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,fe.count));const Ze=ue-Ft;if(Ze<0||Ze===1/0)return;k.setup(V,G,ft,q,Rt);let Oe,ye=Q;if(Rt!==null&&(Oe=S.get(Rt),ye=P,ye.setIndex(Oe)),V.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*pe()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(V.isLine){let $e=G.linewidth;$e===void 0&&($e=1),dt.setLineWidth($e*pe()),V.isLineSegments?ye.setMode(O.LINES):V.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else V.isPoints?ye.setMode(O.POINTS):V.isSprite&&ye.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))ye.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const $e=V._multiDrawStarts,Ut=V._multiDrawCounts,Ke=V._multiDrawCount,ge=Rt?S.get(Rt).bytesPerElement:1,$n=Dt.get(G).currentProgram.getUniforms();for(let pn=0;pn<Ke;pn++)$n.setValue(O,"_gl_DrawID",pn),ye.render($e[pn]/ge,Ut[pn])}else if(V.isInstancedMesh)ye.renderInstances(Ft,Ze,V.count);else if(q.isInstancedBufferGeometry){const $e=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ut=Math.min(q.instanceCount,$e);ye.renderInstances(Ft,Ze,Ut)}else ye.render(Ft,Ze)};function He(y,N,q,G){B!==null&&y.isNodeMaterial&&B.setObject(G,y),gt===!0&&et.setState(y,q,!1),y.transparent===!0&&y.side===gn&&y.forceSinglePass===!1?(y.side=Cn,y.needsUpdate=!0,Me(y,N,G),y.side=zi,y.needsUpdate=!0,Me(y,N,G),y.side=gn):Me(y,N,G)}this.compile=function(y,N,q=null){q===null&&(q=y),B!==null&&B.renderStart(y,N,q),E=Z.get(q),E.init(N),w.push(E),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),y!==q&&y.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Pt=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Pt),gt===!0&&et.setGlobalState(this.clippingPlanes,N),B!==null&&vt.render(E.state.shadowsArray,q,N);const G=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const yt=V.material;if(yt)if(Array.isArray(yt))for(let Mt=0;Mt<yt.length;Mt++){const ft=yt[Mt];He(ft,q,N,V),G.add(ft)}else He(yt,q,N,V),G.add(yt)}),E=w.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(y,N,q=null){const G=this.compile(y,N,q);return new Promise(V=>{function yt(){if(G.forEach(function(Mt){const Rt=Dt.get(Mt).currentProgram;(Rt===void 0||Rt.isReady())&&G.delete(Mt)}),G.size===0){V(y);return}setTimeout(yt,10)}Jt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Re=null;function me(y){Re&&Re(y)}function Ot(){Pe.stop()}function ae(){Pe.start()}const Pe=new Tu;Pe.setAnimationLoop(me),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(y){Re=y,$.setAnimationLoop(y),y===null?Pe.stop():Pe.start()},$.addEventListener("sessionstart",Ot),$.addEventListener("sessionend",ae),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(y,N);const q=$.enabled===!0&&$.isPresenting===!0,G=L!==null&&(ct===null||q)&&L.begin(R,ct);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,N,ct),E=Z.get(y,w.length),E.init(N),E.state.textureUnits=Yt.getTextureUnits(),w.push(E),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?xt.setFromArrayCamera(N):rt.setFromProjectionMatrix(bt,Yn,N.reversedDepth),Pt=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Pt),T=mt.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Mt=R.xr.getDepthSensingMesh();Mt!==null&&We(Mt,N,-1/0,R.sortObjects)}We(y,N,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(Gt,ve),oe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,oe&&I.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),gt===!0&&et.beginShadows();const V=E.state.shadowsArray;if(vt.render(V,y,N),gt===!0&&et.endShadows(),(G&&L.hasRenderPass())===!1){const Mt=T.opaque,ft=T.transmissive;if(E.setupLights(),N.isArrayCamera){const Rt=N.cameras;if(ft.length>0)for(let Nt=0,te=Rt.length;Nt<te;Nt++){const fe=Rt[Nt];At(Mt,ft,y,fe)}oe&&I.render(y);for(let Nt=0,te=Rt.length;Nt<te;Nt++){const fe=Rt[Nt];je(T,y,fe,fe.viewport)}}else ft.length>0&&At(Mt,ft,y,N),oe&&I.render(y),je(T,y,N)}ct!==null&&W===0&&(Yt.updateMultisampleRenderTarget(ct),Yt.updateRenderTargetMipmap(ct)),G&&L.end(R),y.isScene===!0&&y.onAfterRender(R,y,N),k.resetDefaultState(),Y=-1,ot=null,w.pop(),w.length>0?(E=w[w.length-1],Yt.setTextureUnits(E.state.textureUnits),gt===!0&&et.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function We(y,N,q,G){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){const Mt=N.isArrayCamera?xt:rt;if(!y.frustumCulled||y.intersectsFrustum(Mt)){G&&Bt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(bt);const ft=ht.update(y),Rt=y.material;Rt.visible&&T.push(y,ft,Rt,q,Bt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){const Mt=N.isArrayCamera?xt:rt;if(!y.frustumCulled||y.intersectsFrustum(Mt)){const ft=ht.update(y),Rt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Bt.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Bt.copy(ft.boundingSphere.center)),Bt.applyMatrix4(y.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){const Nt=ft.groups;for(let te=0,fe=Nt.length;te<fe;te++){const Ft=Nt[te],ue=Rt[Ft.materialIndex];ue&&ue.visible&&T.push(y,ft,ue,q,Bt.z,Ft,N)}}else Rt.visible&&T.push(y,ft,Rt,q,Bt.z,null,N)}}}const yt=y.children;for(let Mt=0,ft=yt.length;Mt<ft;Mt++)We(yt[Mt],N,q,G)}function je(y,N,q,G){const{opaque:V,transmissive:yt,transparent:Mt}=y;E.setupLightsView(q),gt===!0&&et.setGlobalState(R.clippingPlanes,q),G&&dt.viewport(at.copy(G)),V.length>0&&le(V,N,q),yt.length>0&&le(yt,N,q),Mt.length>0&&le(Mt,N,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function At(y,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){const Ft=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Zn(1,1,{generateMipmaps:!0,type:Ft?Kn:Nn,minFilter:ni,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}const yt=E.state.transmissionRenderTarget[G.id],Mt=G.viewport||at;yt.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);const ft=R.getRenderTarget(),Rt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(j),St=R.getClearAlpha(),St<1&&R.setClearColor(16777215,.5),R.clear(),oe&&I.render(q);const te=R.toneMapping;R.toneMapping=mi;const fe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),gt===!0&&et.setGlobalState(R.clippingPlanes,G),le(y,q,G),Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,Ze=N.length;ue<Ze;ue++){const Oe=N[ue],{object:ye,geometry:$e,material:Ut,group:Ke}=Oe;if(Ut.side===gn&&ye.layers.test(G.layers)){const ge=Ut.side;Ut.side=Cn,Ut.needsUpdate=!0,De(ye,q,G,$e,Ut,Ke),Ut.side=ge,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt))}R.setRenderTarget(ft,Rt,Nt),R.setClearColor(j,St),fe!==void 0&&(G.viewport=fe),R.toneMapping=te}function le(y,N,q){const G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,yt=y.length;V<yt;V++){const Mt=y[V],{object:ft,geometry:Rt,group:Nt}=Mt;let te=Mt.material;te.allowOverride===!0&&G!==null&&(te=G),ft.layers.test(q.layers)&&De(ft,N,q,Rt,te,Nt)}}function De(y,N,q,G,V,yt){B!==null&&V.isNodeMaterial&&B.setObject(y,V),y.onBeforeRender(R,N,q,G,V,yt),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,N,q,G,y,yt),V.transparent===!0&&V.side===gn&&V.forceSinglePass===!1?(V.side=Cn,V.needsUpdate=!0,R.renderBufferDirect(q,N,G,V,y,yt),V.side=zi,V.needsUpdate=!0,R.renderBufferDirect(q,N,G,V,y,yt),V.side=gn):R.renderBufferDirect(q,N,G,V,y,yt),y.onAfterRender(R,N,q,G,V,yt)}function ze(y){let N=0;for(const q of y)q.texture!==null&&N++;return N}function Me(y,N,q){N.isScene!==!0&&(N=Zt);const G=Dt.get(y),V=E.state.lights,yt=E.state.shadowsArray,Mt=V.state.version,ft=tt.getParameters(y,V.state,yt,N,q,E.state.lightProbeGridArray),Rt=tt.getProgramCacheKey(ft);let Nt=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=A.get(y.envMap||G.environment,te),G.envMapRotation=G.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Nt===void 0&&(y.addEventListener("dispose",Tt),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let fe=Nt.get(Rt);if(fe!==void 0){if(G.currentProgram===fe&&G.lightsStateVersion===Mt)return Xe(y,ft),fe}else ft.uniforms=tt.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,q,ft),y.onBeforeCompile(ft,R),fe=tt.acquireProgram(ft,Rt),Nt.set(Rt,fe),G.uniforms=ft.uniforms;const Ft=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ft.clippingPlanes=et.uniform),Xe(y,ft),G.needsLights=Ve(y),G.lightsStateVersion=Mt,G.needsLights&&(Ft.ambientLightColor.value=V.state.ambient,Ft.lightProbe.value=V.state.probe,Ft.sunLights.value=V.state.sun,Ft.sunLightShadows.value=V.state.sunShadow,Ft.directionalLights.value=V.state.directional,Ft.directionalLightShadows.value=V.state.directionalShadow,Ft.spotLights.value=V.state.spot,Ft.spotLightShadows.value=V.state.spotShadow,Ft.rectAreaLights.value=V.state.rectArea,Ft.ltc_1.value=V.state.rectAreaLTC1,Ft.ltc_2.value=V.state.rectAreaLTC2,Ft.pointLights.value=V.state.point,Ft.pointLightShadows.value=V.state.pointShadow,Ft.hemisphereLights.value=V.state.hemi,Ft.sunShadowMatrix.value=V.state.sunShadowMatrix,Ft.sunShadowCascade.value=V.state.sunShadowCascade,Ft.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ft.spotLightMatrix.value=V.state.spotLightMatrix,Ft.spotLightMap.value=V.state.spotLightMap,Ft.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=ze(E.state.lightProbeGridArray),G.currentProgram=fe,G.uniformsList=null,fe}function dn(y,N,q,G,V){const yt=Dt.get(y),Mt=yt.currentProgram.id+","+G+","+V;let ft=yt.programVariants.get(Mt);return ft===void 0?(ft=Me(y,N,q),yt.programVariants.set(Mt,ft)):(yt.currentProgram=ft,yt.uniformsList=null,yt.outputColorSpace=G,yt.toneMapping=V),ft}function tn(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=so.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Xe(y,N){const q=Dt.get(y);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function en(y,N,q,G,V){N.isScene!==!0&&(N=Zt),Yt.resetTextureUnits();const yt=N.fog,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ft=ct===null?R.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:xe.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=A.get(G.envMap||Mt,Rt),te=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,fe=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!q.morphAttributes.position,ue=!!q.morphAttributes.normal,Ze=!!q.morphAttributes.color;let Oe=mi;G.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Oe=R.toneMapping);const ye=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,$e=ye!==void 0?ye.length:0,Ut=Dt.get(G),Ke=E.state.lights;if(gt===!0&&(Pt===!0||y!==ot)){const qe=y===ot&&G.id===Y;et.setState(G,y,qe)}let ge=!1,$n=!1;G.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Ke.state.version||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==Nt||G.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==et.numPlanes||Ut.numIntersection!==et.numIntersection)||Ut.vertexAlphas!==te||Ut.vertexTangents!==fe||Ut.morphTargets!==Ft||Ut.morphNormals!==ue||Ut.morphColors!==Ze||Ut.morphTargetsCount!==$e||Ut.numLightProbeGrids!==ze(E.state.lightProbeGridArray)?ge=!0:(Ut.outputColorSpace!==ft||Ut.toneMapping!==Oe)&&($n=!0):(ge=!0,Ut.__version=G.version);let pn=Ut.currentProgram;(ge===!0||$n===!0)&&(pn=$n===!0?dn(G,N,V,ft,Oe):Me(G,N,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,pn,Ut));let Ni=!1,Jn=!1,li=!1;const _e=pn.getUniforms(),ln=Ut.uniforms;if(dt.useProgram(pn.program)&&(Ni=!0,Jn=!0,li=!0),G.id!==Y&&(Y=G.id,Jn=!0),Ni||ot!==y){dt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",y.projectionMatrix),_e.setValue(O,"viewMatrix",y.matrixWorldInverse);const nn=_e.map.cameraPosition;nn!==void 0&&nn.setValue(O,qt.setFromMatrixPosition(y.matrixWorld)),Se.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_e.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),ot!==y&&(ot=y,Jn=!0,li=!0)}if(Ut.needsLights&&(Ke.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",Ke.state.sunShadowMap,Yt),Ke.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",Ke.state.directionalShadowMap,Yt),Ke.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",Ke.state.spotShadowMap,Yt),Ke.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",Ke.state.pointShadowMap,Yt)),V.isSkinnedMesh){_e.setOptional(O,V,"bindMatrix"),_e.setOptional(O,V,"bindMatrixInverse");const qe=V.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),_e.setValue(O,"boneTexture",qe.boneTexture,Yt))}V.isBatchedMesh&&(_e.setOptional(O,V,"batchingTexture"),_e.setValue(O,"batchingTexture",V._matricesTexture,Yt),_e.setOptional(O,V,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",V._indirectTexture,Yt),_e.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",V._colorsTexture,Yt));const Tn=q.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&nt.update(V,q,pn),(Jn||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,_e.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(ln.envMapIntensity.value=N.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=ix()),Jn){if(_e.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&an(ln,li),yt&&G.fog===!0&&pt.refreshFogUniforms(ln,yt),pt.refreshMaterialUniforms(ln,G,wt,zt,E.state.transmissionRenderTarget[y.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){const qe=M;let nn=0;for(const Gn of E.state.lightProbeGridArray)Gn.texture!==null&&(qe.textures[nn]=Gn.texture,qe.min[nn]=Gn.boundingBox.min,qe.max[nn]=Gn.boundingBox.max,qe.resolution[nn]=Gn.resolution,nn++);for(const Gn in qe)qe[Gn].length=nn;ln.probesSH.value=qe.textures,ln.probesMin.value=qe.min,ln.probesMax.value=qe.max,ln.probesResolution.value=qe.resolution}so.upload(O,tn(Ut),ln,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(so.upload(O,tn(Ut),ln,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_e.setValue(O,"center",V.center),_e.setValue(O,"modelViewMatrix",V.modelViewMatrix),_e.setValue(O,"normalMatrix",V.normalMatrix),_e.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const qe=G.uniformsGroups;for(let nn=0,Gn=qe.length;nn<Gn;nn++){const pr=qe[nn];J.update(pr,pn),J.bind(pr,pn)}}return pn}function an(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Ve(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(y,N,q){const G=Dt.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Dt.get(y.texture).__webglTexture=N,Dt.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){const q=Dt.get(y);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,q=0){ct=y,K=N,W=q;let G=null,V=!1,yt=!1;if(y){const ft=Dt.get(y);if(ft.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),at.copy(y.viewport),It.copy(y.scissor),Ht=y.scissorTest,dt.viewport(at),dt.scissor(It),dt.setScissorTest(Ht),Y=-1;return}else if(ft.__webglFramebuffer===void 0)Yt.setupRenderTarget(y);else if(ft.__hasExternalTextures)Yt.rebindTextures(y,Dt.get(y.texture).__webglTexture,Dt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const te=y.depthTexture;if(ft.__boundDepthTexture!==te){if(te!==null&&Dt.has(te)&&(y.width!==te.image.width||y.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(y)}}const Rt=y.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);const Nt=Dt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?G=Nt[N][q]:G=Nt[N],V=!0):y.samples>0&&Yt.useMultisampledRTT(y)===!1?G=Dt.get(y).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[q]:G=Nt,at.copy(y.viewport),It.copy(y.scissor),Ht=y.scissorTest}else at.copy(Vt).multiplyScalar(wt).floor(),It.copy(ee).multiplyScalar(wt).floor(),Ht=se;if(q!==0&&(G=X),dt.bindFramebuffer(O.FRAMEBUFFER,G)&&dt.drawBuffers(y,G),dt.viewport(at),dt.scissor(It),dt.setScissorTest(Ht),V){const ft=Dt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,q)}else if(yt){const ft=N;for(let Rt=0;Rt<y.textures.length;Rt++){const Nt=Dt.get(y.textures[Rt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Rt,Nt.__webglTexture,q,ft)}}else if(y!==null&&q!==0){const ft=Dt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,q)}Y=-1};function En(y){const N=Dt.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=Se.textureFormatReadable(y.format),N.__typeReadable=Se.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,q,G,V,yt,Mt,ft=0){if(!(y&&y.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){dt.bindFramebuffer(O.FRAMEBUFFER,Rt);try{const Nt=y.textures[ft],te=Nt.format,fe=Nt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);const Ft=En(Nt);if(Ft.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-G&&q>=0&&q<=y.height-V&&O.readPixels(N,q,G,V,F.convert(te),F.convert(fe),yt)}finally{const Nt=ct!==null?Dt.get(ct).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(y,N,q,G,V,yt,Mt,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(N>=0&&N<=y.width-G&&q>=0&&q<=y.height-V){dt.bindFramebuffer(O.FRAMEBUFFER,Rt);const Nt=y.textures[ft],te=Nt.format,fe=Nt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);const Ft=En(Nt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(N,q,G,V,F.convert(te),F.convert(fe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ze=ct!==null?Dt.get(ct).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,Ze);const Oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Of(O,Oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ue),O.deleteSync(Oe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,q=0){const G=Math.pow(2,-q),V=Math.floor(y.image.width*G),yt=Math.floor(y.image.height*G),Mt=N!==null?N.x:0,ft=N!==null?N.y:0;Yt.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Mt,ft,V,yt),dt.unbindTexture()},this.copyTextureToTexture=function(y,N,q=null,G=null,V=0,yt=0){let Mt,ft,Rt,Nt,te,fe,Ft,ue,Ze;const Oe=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(q!==null)Mt=q.max.x-q.min.x,ft=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,te=q.min.y,fe=q.isBox3?q.min.z:0;else{const _e=Math.pow(2,-V);Mt=Math.floor(Oe.width*_e),ft=Math.floor(Oe.height*_e),y.isDataArrayTexture?Rt=Oe.depth:y.isData3DTexture?Rt=Math.floor(Oe.depth*_e):Rt=1,Nt=0,te=0,fe=0}G!==null?(Ft=G.x,ue=G.y,Ze=G.z):(Ft=0,ue=0,Ze=0);const ye=F.convert(N.format),$e=F.convert(N.type);let Ut;N.isData3DTexture?(Yt.setTexture3D(N,0),Ut=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Yt.setTexture2DArray(N,0),Ut=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(N,0),Ut=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Ke=dt.getParameter(O.UNPACK_ROW_LENGTH),ge=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),$n=dt.getParameter(O.UNPACK_SKIP_PIXELS),pn=dt.getParameter(O.UNPACK_SKIP_ROWS),Ni=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,Oe.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Oe.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),dt.pixelStorei(O.UNPACK_SKIP_ROWS,te),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,fe);const Jn=y.isDataArrayTexture||y.isData3DTexture,li=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const _e=Dt.get(y),ln=Dt.get(N),Tn=Dt.get(_e.__renderTarget),qe=Dt.get(ln.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Tn.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let nn=0;nn<Rt;nn++)Jn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(y).__webglTexture,V,fe+nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,yt,Ze+nn)),O.blitFramebuffer(Nt,te,Nt+Mt,te+ft,Ft,ue,Ft+Mt,ue+ft,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||Dt.has(y)){const _e=Dt.get(y),ln=Dt.get(N);dt.bindFramebuffer(O.READ_FRAMEBUFFER,D),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Tn=0;Tn<Rt;Tn++)Jn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,V,fe+Tn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,V),li?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,yt,Ze+Tn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,yt),V!==0?O.blitFramebuffer(Nt,te,Nt+Mt,te+ft,Ft,ue,Ft+Mt,ue+ft,O.COLOR_BUFFER_BIT,O.NEAREST):li?O.copyTexSubImage3D(Ut,yt,Ft,ue,Ze+Tn,Nt,te,Mt,ft):O.copyTexSubImage2D(Ut,yt,Ft,ue,Nt,te,Mt,ft);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else li?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Ut,yt,Ft,ue,Ze,Mt,ft,Rt,ye,$e,Oe.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,yt,Ft,ue,Ze,Mt,ft,Rt,ye,Oe.data):O.texSubImage3D(Ut,yt,Ft,ue,Ze,Mt,ft,Rt,ye,$e,Oe):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Ft,ue,Mt,ft,ye,$e,Oe.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Ft,ue,Oe.width,Oe.height,ye,Oe.data):O.texSubImage2D(O.TEXTURE_2D,yt,Ft,ue,Mt,ft,ye,$e,Oe);dt.pixelStorei(O.UNPACK_ROW_LENGTH,Ke),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,$n),dt.pixelStorei(O.UNPACK_SKIP_ROWS,pn),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ni),yt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ut),dt.unbindTexture()},this.initRenderTarget=function(y){Dt.get(y).__webglFramebuffer===void 0&&Yt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Yt.setTextureCube(y,0):y.isData3DTexture?Yt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Yt.setTexture2DArray(y,0):Yt.setTexture2D(y,0),dt.unbindTexture()},this.resetState=function(){K=0,W=0,ct=null,dt.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}function ps(n,t){const e={};for(const i of n)e[i]=t(i);return e}function aM(n){const t=Object.keys(n).sort((i,s)=>n[s].elevation-n[i].elevation),e={};for(const[i,s]of t.entries()){const{extent:r,openings:o,elevation:a}=n[s],l=t.slice(i+1).find(h=>{const f=n[h];if(f.extent[1]<=r[0]||f.extent[0]>=r[1])return!1;if(f.elevation===a)throw new Error(`Overlapping decks: ${s}, ${h}`);return!0});l!==void 0&&(e[s]=l);const c=l===void 0?void 0:n[l];if(r[0]>=r[1])throw new Error(`Invalid deck dimensions: ${s}`);for(const[h,f]of o.entries())if(!c||f<=Math.max(r[0],c.extent[0])||f>=Math.min(r[1],c.extent[1])||h&&o[h-1]>=f)throw new Error(`Invalid hatch on ${s} at ${f}`)}return{decks:t,landings:e,levels:ps(t,i=>n[i].elevation),deckNames:ps(t,i=>n[i].name),deckExtents:ps(t,i=>n[i].extent),openingsByDeck:ps(t,i=>n[i].openings)}}class lM{plan;half;textureSpan;constructor(t){this.plan=t,this.half=t.stations.at(-1)[0];const e=Math.max(...t.stations.map(([,i])=>i));if(this.textureSpan=[2*Math.ceil(this.half),2*Math.ceil(e)],t.stations[0][0]!==-this.half||t.stations.some(([i,s],r)=>s<0||r>0&&i<=t.stations[r-1][0]))throw new Error("Hull stations must run from stern to bow about midships")}beam=t=>{const e=this.plan.stations;for(let i=1;i<e.length;i++){const[s,r]=e[i];if(t>s)continue;const[o,a]=e[i-1];return t<o?a:a+(r-a)*(t-o)/(s-o)}return 0};widthAt=(t,e)=>{const i=Math.max(0,-e),s=t<0?this.plan.stern:this.plan.bow,r=si.clamp((Math.abs(t)-s.taperStart)/s.taperLength,0,1);return this.beam(t)*Math.sqrt(1-Math.min(1,i/this.plan.depth)**5)*(1-r**3*Math.min(1,i/s.taperDepth)**s.taperPower)};sheer=t=>(t<0?this.plan.stern.rise:this.plan.bow.rise)*(t/this.half)**4;shellPoint=(t,e,i,s=0)=>{const r=t<0?this.plan.stern:this.plan.bow,o=this.sheer(t)*si.smoothstep(e,...this.plan.liftRange),a=r.rake*(Math.abs(t)/this.half)**r.rakePower;return[t+a*si.smoothstep(-e,...this.plan.rakeRange),e+o,i*(this.widthAt(t,e)+s)]};floorWidth=(t,e)=>{const i=this.plan.floorTaper,s=e<i.below?si.smoothstep(t,...i.range)*i.gain+i.minimum:1;return Math.max(.08,(this.widthAt(t,e)-.025)*s)}}function rx(n,t,e){const i=[];for(let s=0;s<n.length-1;s++){const r=n[s],o=e?e[r]:n[s+1];if(o)for(const a of t[r])i.push({x:a,top:r,bottom:o})}return i}function th(n,t,e,i=.52){return[t.x+(e===t.top?i:-i),n[e],0]}function ox(n,t,e,i,s,r=1.3,o=2){let a,l=1/0;for(const c of n){if(c.top!==t)continue;const f=(Math.hypot(e[0]-c.x,e[2])+Math.hypot(i[0]-c.x,i[2]))/r+o*(s?.get(c)??0);f<l&&(a=c,l=f)}return a}function cM(n,t,e){return e>=t[n[0]]?n[0]:n.find(i=>t[i]===e)??n[0]}function ax(n,t,e){return n.findIndex(i=>t[i]===e)}function hM(n,t,e){for(const i of n)if(e>=t[i])return i;return n[n.length-1]}function uM(n,t,e){const i=ax(n,t,e);return i>0&&i<n.length-1}function lx(n,t,e){const i=[t],s=[e];let r=t,o=e;for(;r!==o;){const a=n.levels[r]>=n.levels[o],l=n.landings[a?r:o];if(!l)throw new Error(`No deck route from ${t} to ${e}`);a?i.push(r=l):s.push(o=l)}return s.pop(),i.concat(s.reverse())}class fM{ladders;plan;crossings;constructor(t){this.plan=t,this.ladders=rx(t.decks,t.openingsByDeck,t.landings),this.crossings=ps(t.decks,e=>ps(t.decks,i=>lx(t,e,i)))}append(t,e,i,s,r,o,a,l){const c=this.crossings[i][s],{levels:h}=this.plan;for(let f=0;f<c.length;f++){const u=c[f],d=c[f+1],g=t.length;if(d===void 0)e[u].passage(t,r,o);else{const x=h[u]>h[d]?u:d,p=ox(this.ladders,x,r,o,a);if(!p)throw new Error(`No ladder from ${u} to ${d}`);a?.set(p,(a.get(p)??0)+1),e[u].passage(t,r,th(h,p,u)),r=th(h,p,d)}if(l)for(let x=g;x<t.length;x++)l.poses.push("walk"),l.legDeck.push(u);d!==void 0&&(t.push(r),l?.poses.push("climb"),l?.legDeck.push(d))}}}const bn=Math.PI/180,al=1852,Nl=Math.PI*2,cx=3600;function dM(n){return["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"][Math.round(n/22.5)&15]}function hx(n,t,e){const i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)}function pM(n,t){const e=Math.round(Math.abs(n)*60);return`${Math.floor(e/60)}°${String(e%60).padStart(2,"0")}′${t}`}function mM(n){return Math.sqrt(n)*1.34}function ux(n,t,e){return-23.44*bn*Math.cos(Nl*(e+n/t)/365.25)}function gM(n,t,e,i){const s=ux(n,t,e),r=i*bn;return Math.asin(Math.sin(r)*Math.sin(s)-Math.cos(r)*Math.cos(s)*Math.cos(Nl*n/t))}function _M(n,t,e,i,s){const r=Nl*(n%t/t-.5),o=e*bn;return Math.PI+Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(o)-Math.tan(i)*Math.cos(o))-s*bn}function Fu(n,t){const e=(t.windBearing+180-n.heading)*bn,i=t.wind*Math.cos(e)-n.speed,s=t.wind*Math.sin(e);n.apparentWind=Math.hypot(i,s),n.apparentAngle=Math.atan2(s,i)}function fx(n){return Math.max(-34*bn,Math.min(34*bn,-n.apparentAngle/2))}function dx(n,t){const e=Math.cos(t-fx(n));return Math.max(.045,e**3)}function xM(n,t,e,i){const s=Math.abs(Math.sin((e-n)*bn/2));return i?"Moored":t<1?"Becalmed":s<.49?"In irons":s<.61?"Close-hauled":s<.8?"Beam reach":s<.967?"Broad reach":"Running"}function vM(n,t){n.rudder=0,n.heel=0,n.speed=0,Fu(n,t)}function MM(n,t,e,i,s,r,o,a,l){const c=a.steered?Math.max(-1,Math.min(1,a.headingError*.54)):0;n.rudder+=(c-n.rudder)*(1-Math.exp(-i/4));const h=(.023*Math.sin(e*.038)+.014*Math.sin(e*.129))*s.swell,f=Math.min(1,n.speed/4),u=(1-f)*Math.sqrt(r.spread)*Math.min(1,s.wind/9),d=n.rudder*(.38*f+.247*u);n.heading=(n.heading+i*(d+h)+360)%360,Fu(n,s);const g=Math.abs(Math.atan2(Math.sin((s.windBearing-n.heading)*bn),Math.cos((s.windBearing-n.heading)*bn))),x=hx(g,52*bn,86*bn)*(.86+.17*Math.sin(g)),p=s.wind*.465*x*Math.sqrt(r.spread)*dx(n,r.brace)*(.55+.0045*r.soundCanvas),m=t*Math.tanh(p/t),v=(o?8.05:4.9)-2.9*s.mist,b=Math.min(l,m-Math.max(0,m-v)*s.ice),M=b>n.speed?62:37,T=n.speed;n.speed+=(b-T)*(1-Math.exp(-i/M));const E=(T+n.speed)*.5*i*(al/cx),_=Math.sin(n.apparentAngle)*n.apparentWind;return n.leeway=_*.17*r.spread,n.heel+=(Math.max(-.175,Math.min(.175,_*n.apparentWind*r.spread*4e-4))-n.heel)*(1-Math.exp(-i/11)),E}function SM(n,t,e,i){const s=(t+e)*bn,r=i*Math.cos(s)/al,o=i*Math.sin(s)/al;n.north+=r,n.east+=o,n.latitude+=r/60,n.longitude+=o/(60*Math.cos(n.latitude*bn))}function px(n,t,e){const{setback:i,drop:s}=t,r=[];for(const a of[-1,1]){const l=a*(n*.963-.52)/3;for(let c=0;c<=3;c++){const h=a*.52+c*l;if(r.push(0,-.036,h,-i,-s+.049,h),c!==3)for(let f=0;f<6;f++)for(const u of[f/6,(f+1)/6])r.push(-i,-s+.049-.055*Math.sin(u*Math.PI),h+u*l)}}const o=new Ee;return o.setAttribute("position",new $t(r,3)),new Ei(o,e)}function Bu(n,t){const e=Math.max(0,Math.min(1,(n-t.threshold)/t.range));return t.maxDrop*(1-e*e*(3-2*e))}function eh(n,t,e,i,s,r,o){o[0]=n+s+Math.sin(e)*i-Math.cos(e)*r.setback,o[1]=t-r.drop,o[2]=Math.cos(e)*i+Math.sin(e)*r.setback}function yM(n,t,e,i,s,r,o,a){const l=i*s.turn,c=s.height-Bu(e,a);return eh(s.mastX,c,l,s.side*1.19,r,o,n),eh(s.mastX,c,l,s.side*s.span*.54,r,o,t),Math.PI/2+l}const nh={type:"change"},Ul={type:"start"},ku={type:"end"},Yr=new bo,ih=new ti,mx=Math.cos(70*si.DEG2RAD),cn=new C,Pn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},aa=1e-6;class gx extends hp{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:fs.ROTATE,TWO:fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new vn,this._lastTargetPosition=new C,this._quat=new vn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lc,this._sphericalDelta=new Lc,this._scale=1,this._panOffset=new C,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new C,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xx.bind(this),this._onPointerDown=_x.bind(this),this._onPointerUp=vx.bind(this),this._onContextMenu=Tx.bind(this),this._onMouseWheel=yx.bind(this),this._onKeyDown=bx.bind(this),this._onTouchStart=wx.bind(this),this._onTouchMove=Ex.bind(this),this._onMouseDown=Mx.bind(this),this._onMouseMove=Sx.bind(this),this._interceptControlDown=Ax.bind(this),this._interceptControlUp=Rx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nh),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;cn.copy(e).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),e.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=cn.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Yr.origin.copy(this.object.position),Yr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yr.direction))<mx?this.object.lookAt(this.target):(ih.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yr.intersectPlane(ih,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>aa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>aa||this._lastTargetPosition.distanceToSquared(this.target)>aa?(this.dispatchEvent(nh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pn/60*this.autoRotateSpeed*t:Pn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){cn.setFromMatrixColumn(e,0),cn.multiplyScalar(-t),this._panOffset.add(cn)}_panUp(t,e){this.screenSpacePanning===!0?cn.setFromMatrixColumn(e,1):(cn.setFromMatrixColumn(e,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(t),this._panOffset.add(cn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;cn.copy(s).sub(this.target);let r=cn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function _x(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function vx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ku),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Mx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case _s.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case _s.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Ul)}function Sx(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function yx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(Ul),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ku))}function bx(n){this.enabled!==!1&&this._handleKeyDown(n)}function wx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case fs.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case fs.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Ul)}function Ex(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function Tx(n){this.enabled!==!1&&n.preventDefault()}function Ax(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bM(n,t,e,i){n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-t,right:t,bottom:-e,top:e,near:1,far:130}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.016,n.shadow.bias=-15e-5,n.target.position.set(0,i,0)}function wM(){const n=new sx({antialias:!0,powerPreference:"high-performance"});return n.setPixelRatio(Math.min(devicePixelRatio,1.65)),n.shadowMap.enabled=!0,n.shadowMap.type=Zs,n.localClippingEnabled=!0,n}function EM(n,t){const e=new gx(n,t.domElement);return e.enableDamping=!0,e.dampingFactor=.14,e.rotateSpeed=.58,e.panSpeed=.83,e}class TM{finishes=[];materials=new Set;clipOnly(t){t.traverse(e=>{if(e instanceof Be||e instanceof io||e instanceof El)if(Array.isArray(e.material))for(const i of e.material)this.materials.add(i);else this.materials.add(e.material)})}collect(t,e,i){this.clipOnly(t);const s={color:e,transparent:!0,opacity:i,depthWrite:!1,side:gn,blending:er},r=new Tl(s),o=new ys({...s,opacity:.105});t.traverse(a=>{(a instanceof Be||a instanceof io)&&this.finishes.push({mesh:a,normal:a.material,ghost:a instanceof io?o:r})})}display(t,e,i){for(const{mesh:s,normal:r,ghost:o}of this.finishes)s.material=e?o:r,s.castShadow=!e&&s instanceof Be;for(const s of this.materials)s.clippingPlanes=i,s.clipShadows=i!==null;t.shadowMap.enabled=!e}}function Ps(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0;const f=[];for(let u=0;u<n.length;++u){const d=n[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=sh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);const g=sh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function sh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new on(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const x=h.getComponent(u,g);a.setComponent(u+f,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Li(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function dr(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new su(i);return s.colorSpace=Ln,s.anisotropy=8,s.wrapS=s.wrapT=Gi,s}function AM(n){const t=Li(1848);return dr(1024,512,e=>{const i=n?32:64;for(let s=0;s<512;s+=i){const r=49+t()*9;e.fillStyle=`hsl(${30+t()*5} 39% ${r}%)`,e.fillRect(0,s,1024,i);for(let a=0;a<i*9;++a){const l=t()*1224-200,c=s+t()*i,h=12+t()*255;e.strokeStyle=t()<.6?"#371d1026":"#fff3c530",e.lineWidth=t()+.25,e.beginPath(),e.moveTo(l,c),e.bezierCurveTo(l+h*.4,c-1,l+h*.75,c+t()*2,l+h,c),e.stroke()}for(let a=0;a<3;a++){const l=t()*1024,c=s+t()*i,h=10+t()*30,f=e.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,t()<.5?"#1c120d22":"#00000018"),f.addColorStop(1,"#00000000"),e.fillStyle=f,e.fillRect(l-h,c-h,h*2,h*2)}e.fillStyle="#301d17ad",e.fillRect(0,s,1024,1.6),e.fillStyle="#ffdfada0",e.fillRect(0,s+1.6,1024,1);const o=48+t()*916;e.fillStyle="#302218bb",e.fillRect(o,s,1.5,i);for(const a of[-5,5])for(const l of[6,i-6])e.beginPath(),e.arc(o+a,s+l,1.6,0,Math.PI*2),e.fill()}})}const Cx=new C(0,1,0),rh=new _n,Px=new ke(1,12,8),Lx=new Le(1,1,1,8);class ll{parts=[];add(t,e,i,s,r){const o=t.index?t.toNonIndexed():t.clone();o.deleteAttribute("uv"),o.scale(...s),r&&o.applyQuaternion(r),o.translate(...i);const a=new kt(e),l=new Float32Array(o.attributes.position.count*3);for(let c=0;c<l.length;c+=3)a.toArray(l,c);o.setAttribute("color",new on(l,3)),this.parts.push(o)}box(t,e,i,s){this.add(rh,t,e,i,s&&new vn().setFromEuler(new On(...s)))}oval(t,e,i,s){this.add(Px,t,e,i,s&&new vn().setFromEuler(new On(...s)))}beam(t,e,i,s,r=!1){const o=new C().subVectors(new C(...i),new C(...e)),a=o.length(),l=r?s*2:s;this.add(r?rh:Lx,t,[(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2],[l,a,l],new vn().setFromUnitVectors(Cx,o.normalize()))}build(){const t=Ps(this.parts);this.parts.length=0;const e=new Be(t,new de({vertexColors:!0,roughness:.77}));return e.castShadow=e.receiveShadow=!0,e}}class Dx{points=[];uv=[];triangles=[];quad(t,e,i,s,r,o,a,l,c=l){const h=this.points.length/3;this.points.push(...t,...e,...i,...s),this.uv.push(r,a,o,a,o,l,r,c),this.triangles.push(h,h+1,h+2,h,h+2,h+3)}mesh(t){const e=new Ee;e.setAttribute("position",new $t(this.points,3)),e.setAttribute("uv",new $t(this.uv,2)),e.setIndex(this.triangles),e.computeVertexNormals();const i=new Be(e,t);return i.castShadow=i.receiveShadow=!0,i}}const oh=[-1,1],ah=5386783,Ix=11826998,lh=7947815,Nx=2107441,Ux=15186280;class RM extends wo{structure;constructor(t){const{decks:e,openingsByDeck:i}=t.layout;super(new _n,new de({color:12946772,roughness:.84}),e.reduce((s,r)=>s+i[r].length+1,0)),this.structure=t,this.frustumCulled=!1,this.visible=!1}setPlane(t,e){const{decks:i,levels:s,deckExtents:r,openingsByDeck:o}=this.structure.layout,{floorWidth:a}=this.structure.hull;this.count=0;const l=new re;for(const c of i){if(e!=="all"&&e!==c)continue;const h=s[c];let[f,u]=r[c];for(;f<u&&a(f,h)<Math.abs(t);)f+=.05;for(;u>f&&a(u,h)<Math.abs(t);)u-=.05;if(u<=f)continue;const d=o[c];for(let g=0;g<=d.length;g++){const x=g===d.length||Math.abs(t)>.625?u:Math.min(u,d[g]-.72);if(x>f&&(l.makeScale(x-f,.112,.025).setPosition((x+f)*.5,h-.056,t),this.setMatrixAt(this.count++,l)),x===u)break;f=Math.max(f,x+1.44)}}this.instanceMatrix.needsUpdate=!0}}function CM(n,t,e,i,s=new de){const{decks:r,levels:o,deckExtents:a,openingsByDeck:l}=n.layout,{floorWidth:c}=n.hull,h=new Qe,f=o[t],u=new Dx,d=new ll,[g,x]=a[t],p=l[t],m=[g,x,...p.flatMap(T=>[T-.72,T+.72])];for(let T=g+.45;T<x;T+=.45)m.push(T);m.sort((T,E)=>T-E);for(let T=1;T<m.length;T++){const E=m[T-1],_=m[T],w=p.some(L=>Math.abs((E+_)/2-L)<.72)?.625:0;for(const L of oh){const R=c(E,f)*L,U=c(_,f)*L;d.beam(ah,[E,f-.04,R],[_,f-.04,U],.078,!0),d.beam(Ix,[E,f+.047,R],[_,f+.047,U],.039,!0),u.quad([E,f,w*L],[_,f,w*L],[_,f,U],[E,f,R],E/6,_/6,w*L/3,U/3,R/3)}}for(const T of p)for(const E of oh)d.box(ah,[T,f+.034,E*.66],[1.65,.19,.086]),d.box(lh,[T+E*.762,f+.034,0],[.09,.19,1.4]);for(const{x:T,radius:E}of n.masts){const _=r[r.indexOf(t)-1],w=_?o[_]-f:.28;d.beam(lh,[T,f,0],[T,f+w,0],E),d.beam(Nx,[T,f,0],[T,f+.12,0],E+.064),d.beam(Ux,[T,f+.12,0],[T,f+.154,0],E+.032)}s.setValues({color:16773071,map:e,aoMap:i,roughness:.87,side:gn});const v=u.mesh(s),b=v.geometry.attributes.position,M=new Float32Array(b.count*2);for(let T=0;T<b.count;T++)M[T*2]=b.getX(T)/n.textureSpan[0]+.5,M[T*2+1]=b.getZ(T)/n.textureSpan[1]+.5;return v.geometry.setAttribute("uv1",new on(M,2)),h.add(v,d.build()),h}const Ox=[[0,4,7,9,7,4,2,4,0,4,7,12,9,null,7,null,5,2,5,9,7,4,2,4,0,2,4,2,0,null,0,null],[12,11,9,7,9,12,14,null,11,7,4,7,9,null,7,null,5,9,7,5,4,7,2,4,5,2,-1,2,0,null,0,null]],zu=.245;function Mo(n){return Math.sin(Math.PI*n/zu)}class Fx{note=0;next=0;wave;sound;play(t,e){const i=t.currentTime;if(!e){this.next&&(this.sound.gain.setTargetAtTime(0,i,.039),this.next=0,this.note=0);return}if(!this.wave){this.wave=t.createPeriodicWave(new Float32Array(12),new Float32Array([0,1,.59,.41,.21,.19,.21,.125,.092,.052,.034,.01])),this.sound=t.createGain(),this.sound.gain.value=0;const d=t.createBiquadFilter();d.type="peaking",d.frequency.value=535,d.gain.value=3.1,this.sound.connect(d).connect(t.destination)}if(this.next||this.sound.gain.setTargetAtTime(.073,i,.068),this.next>i+.084)return;const s=Ox[Math.floor(this.note/64)%2],r=this.note%32,o=s[r],a=s[r+1]===null?2:1,l=Math.max(i,this.next),c=l+a*zu,h=293.665*2**(o/12),f=t.createOscillator(),u=t.createGain();f.setPeriodicWave(this.wave),f.frequency.setValueAtTime(h*.994,l),f.frequency.linearRampToValueAtTime(h,l+.028);for(let d=1;d<=a*4;d++)f.frequency.linearRampToValueAtTime(h*(1+.0027*Math.sin(d*1.87)),l+.028+d*.049);u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(r%4===0?1:.79,l+.028),u.gain.linearRampToValueAtTime(.56,c-.067),u.gain.linearRampToValueAtTime(0,c+.019),f.connect(u).connect(this.sound),f.start(l),f.stop(c+.03),this.note+=a,this.next=c}}const we={footH:.07,shin:.44,thigh:.44,pelvis:.14,torso:.36,neck:.07,headR:.095,shoulderW:.19,hipW:.11,upperArm:.27,foreArm:.25},Zr=we.footH+we.shin+we.thigh,Bx=new vn().setFromEuler(new On(0,Math.PI/2,Math.PI/2,"ZYX")),kx=new C(0,1,0),ch=new vn,hh=new vn;function uh(n,t){const e=new Te;e.position.set(t*we.shoulderW,-.02,.01),n.add(e);const i=new Te;i.position.set(0,-.27,0),e.add(i);const s=new Te;return s.position.set(0,-.25,0),i.add(s),{shoulder:e,elbow:i,wrist:s}}function fh(n,t){const e=new Te;e.position.set(t*we.hipW,0,0),n.add(e);const i=new Te;i.position.set(0,-.44,0),e.add(i);const s=new Te;return s.position.set(0,-.44,0),i.add(s),{hip:e,knee:i,ankle:s}}function zx(){const n=new Te,t=new Te;n.add(t);const e=new Te;t.add(e);const i=new Te;i.position.set(0,we.pelvis,0),e.add(i);const s=new Te;s.position.set(0,we.torso,0),i.add(s);const r=new Te;r.position.set(0,we.neck+we.headR,0),s.add(r);const o=uh(s,-1),a=uh(s,1),l=fh(e,-1),c=fh(e,1);return{root:n,anchor:t,hips:e,spine:i,chest:s,head:r,shoulderL:o.shoulder,elbowL:o.elbow,wristL:o.wrist,shoulderR:a.shoulder,elbowR:a.elbow,wristR:a.wrist,hipL:l.hip,kneeL:l.knee,ankleL:l.ankle,hipR:c.hip,kneeR:c.knee,ankleR:c.ankle}}function Gx(n){return Math.acos(n<-1?-1:n>1?1:n)}const Gu=.56;function Hx(n){return n.stride/Gu+n.id*2.399963/Math.PI}function us(n,t,e,i,s=0,r=0){const o=i-we.footH-r,a=Math.hypot(o,s),l=Gx((a*a-we.thigh**2-we.shin**2)/(2*we.thigh*we.shin)),c=-Math.atan2(s,o)-Math.atan2(we.shin*Math.sin(l),we.thigh+we.shin*Math.cos(l));n.rotation.set(c,0,0),t.rotation.x=l,e.rotation.x=-c-l}function dh(n,t,e,i,s){const r=s>=1,o=r?s-1:s,a=r?.5-o-Math.cos(Math.PI*o):.5-o,l=r?.1*Math.sin(Math.PI*o)**2:0;us(n,t,e,i,a*Gu,l)}function Vx(n,t,e){const i=t.id*2.399963%(Math.PI*2),s=Math.sin(e*.6+i),r=Math.sin(e*1.3+i*1.7),o=t.station?.activity;if(n.root.position.set(t.x,t.y,t.z),n.anchor.position.set(0,0,0),n.anchor.rotation.set(0,0,0),n.root.rotation.set(0,t.yaw,0),n.hips.position.set(0,Zr,0),n.spine.position.set(0,we.pelvis,0),n.spine.rotation.set(r*.015,0,0),n.chest.rotation.set(0,0,0),n.head.rotation.set(0,0,0),n.shoulderL.rotation.set(.08,0,-.09),n.shoulderR.rotation.set(.08,0,.09),n.elbowL.rotation.set(-.24,0,0),n.elbowR.rotation.set(-.24,0,0),n.wristL.rotation.set(0,0,0),n.wristR.rotation.set(0,0,0),n.hipL.rotation.set(0,0,.025+s*.015),n.hipR.rotation.set(0,0,-.025-s*.015),n.kneeL.rotation.set(.04,0,0),n.kneeR.rotation.set(.04,0,0),n.ankleL.rotation.set(0,0,0),n.ankleR.rotation.set(0,0,0),t.pose==="sleep"){ch.setFromAxisAngle(kx,t.yaw),hh.copy(ch).multiply(Bx),n.root.quaternion.copy(hh),n.anchor.position.set(0,-.876,0),n.spine.rotation.x=.135,n.hipL.rotation.set(-.237,0,.064),n.hipR.rotation.set(-.229,0,-.064),n.kneeL.rotation.x=.375,n.kneeR.rotation.x=.36,n.shoulderL.rotation.set(-.153,0,.29),n.shoulderR.rotation.set(-.142,0,-.292),n.elbowL.rotation.set(-.55,0,.41),n.elbowR.rotation.set(-.57,0,-.48),n.head.rotation.y=.25,n.head.rotation.x=.1+r*.01,n.root.updateMatrixWorld(!0);return}switch(t.pose){case"stand":{if(n.head.rotation.y=Math.sin(e*.25+i)*.12,n.head.rotation.x=Math.sin(e*.33+i)*.04,o==="steer")n.shoulderL.rotation.x=-.97+.08*s,n.shoulderR.rotation.x=-.97-.08*s,n.shoulderL.rotation.z=-.39,n.shoulderR.rotation.z=.39,n.elbowL.rotation.x=-.9,n.elbowR.rotation.x=-.9,n.wristL.rotation.z=.3,n.wristR.rotation.z=-.3;else if(o==="service")n.shoulderL.rotation.set(-.55,0,.3),n.shoulderR.rotation.set(-.55,0,-.3),n.elbowL.rotation.x=-1.85,n.elbowR.rotation.x=-1.85;else if(o==="guard"||o==="inspect")n.spine.rotation.x=-.03,o==="inspect"&&(n.head.rotation.y=Math.sin(e*.35+i)*.4,n.head.rotation.x=.08);else if(o==="teach"){const a=Math.max(0,Math.sin(e*.9+i));n.shoulderL.rotation.set(-.85,0,.22),n.elbowL.rotation.x=-1.55,n.shoulderR.rotation.set(-.5-a*.4,0,-.35),n.elbowR.rotation.x=-.9-a*.3,n.head.rotation.y=Math.sin(e*.4+i)*.2,n.head.rotation.x=.1}else if(o==="signal"){const a=e*1.1+i;n.shoulderL.rotation.set(-1.9+Math.sin(a)*.4,0,.5),n.shoulderR.rotation.set(-.5+Math.sin(a+1.4)*.4,0,-.9),n.elbowL.rotation.x=-.1,n.elbowR.rotation.x=-.15,n.head.rotation.x=0}else if(o==="lead"){const a=Math.sin(e*1.3+i);n.spine.rotation.x=.1+Math.max(0,a)*.2,n.shoulderR.rotation.set(-.3+a*.9,0,-.25),n.elbowR.rotation.x=-.2-Math.max(0,-a)*.5,n.shoulderL.rotation.set(-.15,0,.1),n.elbowL.rotation.x=-.3,n.head.rotation.x=.1+Math.max(0,a)*.1}else if(o==="drink"){const a=Math.max(0,Math.sin(e*.8+i));n.shoulderR.rotation.set(-1.3-a*.5,0,-.15),n.elbowR.rotation.x=-1.6-a*.7,n.head.rotation.x=-.1-a*.25}break}case"look":{n.hipL.rotation.z=-.09,n.hipR.rotation.z=.03,o==="observe"||o==="survey"||o==="sextant"?(n.head.rotation.y=.07,n.shoulderR.rotation.set(-.98,0,-.19),n.elbowR.rotation.set(-2.15,0,-.36),n.shoulderL.rotation.set(-1.47,0,.36),n.elbowL.rotation.set(-1.04,0,.27)):t.id%3===0?(n.head.rotation.y=Math.sin(e*.15+i)*.35,n.head.rotation.x=-.1,n.shoulderR.rotation.set(-1.3,0,-.5),n.elbowR.rotation.set(-1.9,0,.3)):(n.head.rotation.y=Math.sin(e*.18+i)*.5,n.head.rotation.x=-.08);break}case"salute":{n.shoulderR.rotation.set(-1.44,0,.29),n.elbowR.rotation.set(-2.17,0,-.61),n.wristR.rotation.x=-.2,n.head.rotation.x=-.02;break}case"walk":{const a=Hx(t)%2,l=Math.cos(a*Math.PI),c=-l,h=Zr-.06+.032*(1-l*l);n.hips.position.y=h,dh(n.hipL,n.kneeL,n.ankleL,h,a),dh(n.hipR,n.kneeR,n.ankleR,h,(a+1)%2),n.shoulderL.rotation.x=-c*.5,n.shoulderR.rotation.x=-l*.5,n.elbowL.rotation.x=-.3-Math.max(0,c)*.4,n.elbowR.rotation.x=-.3-Math.max(0,l)*.4,o==="service"?(n.shoulderL.rotation.set(-.55,0,.3),n.shoulderR.rotation.set(-.55,0,-.3),n.elbowL.rotation.x=-1.85,n.elbowR.rotation.x=-1.85):(t.fuel??0)>0&&(n.shoulderR.rotation.set(-.25,0,-.1),n.elbowR.rotation.x=-1.35,n.chest.rotation.z=.06),n.chest.rotation.y=-l*.09,n.head.rotation.y=Math.sin(e*.2+i)*.08;break}case"climb":{const a=t.stride*8.35+i,l=Math.sin(a),c=Math.sin(a+Math.PI);n.spine.rotation.x=.28,n.shoulderL.rotation.x=-2.2-Math.max(0,l)*.6,n.shoulderR.rotation.x=-2.2-Math.max(0,c)*.6,n.elbowL.rotation.x=-.3-Math.max(0,-l)*.7,n.elbowR.rotation.x=-.3-Math.max(0,-c)*.7,n.hipL.rotation.x=-.5-Math.max(0,c)*.7,n.hipR.rotation.x=-.5-Math.max(0,l)*.7,n.kneeL.rotation.x=.7+Math.max(0,c)*.9,n.kneeR.rotation.x=.7+Math.max(0,l)*.9,n.head.rotation.x=-.12,n.wristL.rotation.z=.25,n.wristR.rotation.z=-.25;break}case"work":{const a=e*2.4+i;if(n.chest.rotation.y=Math.sin(a)*.12,n.hips.position.y=Zr-.07,us(n.hipL,n.kneeL,n.ankleL,n.hips.position.y),us(n.hipR,n.kneeR,n.ankleR,n.hips.position.y),o==="carpentry"){const l=Math.sin(a*1.5);n.spine.rotation.x=.55+Math.max(0,l)*.08,n.shoulderL.rotation.set(-.85-l*.25,0,.12),n.shoulderR.rotation.set(-.85-l*.25,0,-.12),n.elbowL.rotation.x=-.35-Math.max(0,-l)*.5,n.elbowR.rotation.x=-.35-Math.max(0,-l)*.5,n.head.rotation.x=.3}else if(o==="splice"){const l=Math.sin(a*1.8);n.spine.rotation.x=.45,n.shoulderL.rotation.set(-.95,0,.3+l*.1),n.shoulderR.rotation.set(-.95,0,-.3-l*.1),n.elbowL.rotation.x=-1.1,n.elbowR.rotation.x=-1.1,n.wristL.rotation.z=l*.3,n.wristR.rotation.z=-l*.3,n.head.rotation.x=.35}else if(o==="windlass")n.spine.rotation.x=.3-.14*Math.sin(e*1.83),n.head.rotation.x=.24;else if(o==="pump"){const l=-Math.sin(e*3.1),c=Math.max(0,l);n.spine.rotation.x=.3+c*.15,n.shoulderL.rotation.x=-.6-c*.7,n.shoulderR.rotation.x=-.6-c*.7,n.elbowL.rotation.x=-.3-(1-c)*.6,n.elbowR.rotation.x=-.3-(1-c)*.6,n.head.rotation.x=.15}else if(o==="melt"||o==="cook"){const l=e*1.6+i;n.spine.rotation.x=.4,n.shoulderR.rotation.set(-.8,0,-.1),n.elbowR.rotation.set(-.9+Math.sin(l)*.2,0,Math.cos(l)*.2),n.shoulderL.rotation.set(-.5,0,.2),n.elbowL.rotation.x=-.5,n.head.rotation.x=.25}else if(o==="tend"){const l=Math.sin(a*1.4);n.spine.rotation.x=.5+Math.max(0,l)*.1,n.shoulderR.rotation.set(-.55-Math.max(0,l)*.5,0,-.08),n.elbowR.rotation.x=-.25-Math.max(0,-l)*.6,n.shoulderL.rotation.set(-.4,0,.15),n.elbowL.rotation.x=-.45,n.head.rotation.x=.3}else if(o==="draw"){const l=Math.max(0,Math.sin(a*1.3));n.spine.rotation.x=.45-l*.1,n.shoulderL.rotation.set(-.9+l*.2,0,.18),n.shoulderR.rotation.set(-.9+l*.2,0,-.18),n.elbowL.rotation.x=-.9,n.elbowR.rotation.x=-.9,n.head.rotation.x=.2}else n.spine.rotation.x=.62,n.shoulderL.rotation.x=-1.05+Math.sin(a)*.2,n.shoulderR.rotation.x=-1.05-Math.sin(a)*.2,n.shoulderL.rotation.z=.15,n.shoulderR.rotation.z=-.15,n.elbowL.rotation.x=-.55,n.elbowR.rotation.x=-.55,n.head.rotation.x=.35;break}case"haul":{const a=e*1.7+i,l=Math.sin(a),c=(1-l)/2;n.spine.rotation.x=o==="reef"?.322-.093*l:.12-l*.34,n.shoulderL.rotation.x=-.5-c*1.25,n.shoulderR.rotation.x=-.5-c*1.25,n.shoulderL.rotation.z=.08,n.shoulderR.rotation.z=-.08,n.elbowL.rotation.x=-.25-(1-c)*1.45,n.elbowR.rotation.x=-.25-(1-c)*1.45,n.hips.position.y=Zr-.05,us(n.hipL,n.kneeL,n.ankleL,n.hips.position.y,.14),us(n.hipR,n.kneeR,n.ankleR,n.hips.position.y,-.14),n.head.rotation.x=.1-l*.05,n.wristL.rotation.z=.2,n.wristR.rotation.z=-.2;break}case"sit":{if(n.hips.position.y=.54,n.hipL.rotation.x=-1.51,n.hipR.rotation.x=-1.48,n.kneeL.rotation.x=1.53,n.kneeR.rotation.x=1.58,o==="fiddle")n.spine.rotation.x=.082,n.head.rotation.z=.21,n.head.rotation.y=-.27,n.head.rotation.x=.14+Mo(e)*.029;else if(o==="listen")n.spine.rotation.x=.19,n.head.rotation.y=Math.sin(.55*e+i)*.46,n.head.rotation.x=.081+Mo(e)*.051,n.shoulderL.rotation.x=-.38,n.shoulderR.rotation.x=-.36,n.elbowL.rotation.x=-.63,n.elbowR.rotation.x=-.79;else if(o==="meal"){const a=Math.max(0,Math.sin(e*1.7+i));n.spine.rotation.x=.31+r*.05-a*.16,n.shoulderL.rotation.x=-1.17,n.shoulderR.rotation.x=-1.18+.133*Math.sin(e*1.7+i),n.elbowL.rotation.x=-.74,n.elbowR.rotation.x=-.74-.1*Math.sin(e*1.7+i)-a*1.47,n.elbowR.rotation.z=-.18-a*.23,n.head.rotation.y=s*.18,n.head.rotation.x=.16+.07*r}else if(o==="drink"){const a=Math.max(0,Math.sin(e*.8+i));n.spine.rotation.x=.1,n.shoulderL.rotation.x=-.3,n.elbowL.rotation.x=-.6,n.shoulderR.rotation.set(-1.25-a*.5,0,-.15),n.elbowR.rotation.x=-1.55-a*.7,n.head.rotation.x=-.1-a*.25}else if(o==="read")n.spine.rotation.x=.28,n.shoulderL.rotation.set(-1.02,0,.22),n.shoulderR.rotation.set(-1,0,-.22),n.elbowL.rotation.x=-1.55,n.elbowR.rotation.x=-1.55,n.wristL.rotation.x=.15,n.wristR.rotation.x=.15,n.head.rotation.x=.42+r*.02,n.head.rotation.y=Math.sin(e*.3+i)*.06;else if(o==="write"||o==="lesson"){const a=Math.sin(e*2.1+i),l=o==="lesson";n.spine.rotation.x=.3,n.shoulderL.rotation.set(l?-1.05:-.86,0,.26),n.shoulderR.rotation.set(-.95,0,-.1+a*.05),n.elbowL.rotation.x=l?-1.65:-1.5,n.elbowR.rotation.x=-1.35,n.wristR.rotation.x=-.2+a*.12,n.head.rotation.x=l?.34:.38,n.head.rotation.y=-.1}else if(o==="play"){const a=Math.max(0,Math.sin(e*1.1+i));n.spine.rotation.x=.26+a*.05,n.shoulderL.rotation.set(-.95,0,.3),n.shoulderR.rotation.set(-1.05-a*.25,0,-.26),n.elbowL.rotation.x=-1.35,n.elbowR.rotation.x=-1.2-a*.3,n.head.rotation.x=.3,n.head.rotation.y=s*.1}else if(o==="stitch"){const a=Math.max(0,Math.sin(e*2.1+i));n.spine.rotation.x=.33,n.shoulderL.rotation.set(-.8,0,.3),n.shoulderR.rotation.set(-.95-a*.3,0,-.16),n.elbowL.rotation.x=-1.4,n.elbowR.rotation.x=-1.1-a*.5,n.wristR.rotation.x=a*.3,n.head.rotation.x=.4}else n.spine.rotation.x=.22+r*.04,n.shoulderL.rotation.x=-.3,n.shoulderR.rotation.x=-.3,n.elbowL.rotation.x=-.6,n.elbowR.rotation.x=-.6,n.head.rotation.y=s*.2,n.head.rotation.x=.05;break}case"kneel":{if(n.hips.position.y=we.thigh+.096,us(n.hipL,n.kneeL,n.ankleL,n.hips.position.y,o==="dogs"?.31:.44),o==="dogs"&&n.spine.position.set(0,.052,.13),n.hipR.rotation.set(0,0,0),n.kneeR.rotation.x=Math.PI/2+.18,n.ankleR.rotation.x=.57,o==="scrub"){const a=Math.sin(e*2.8+i);n.spine.rotation.x=.95+Math.abs(a)*.08,n.shoulderR.rotation.set(-1.25,0,-.15+a*.35),n.elbowR.rotation.x=-.5,n.shoulderL.rotation.set(-1.1,0,.25),n.elbowL.rotation.x=-.3,n.head.rotation.x=-.1}else if(o==="treat"){const a=Math.sin(e*1.6+i);n.spine.rotation.x=.9,n.shoulderL.rotation.set(-1.1,0,.2),n.shoulderR.rotation.set(-1+a*.1,0,-.2),n.elbowL.rotation.x=-.6,n.elbowR.rotation.x=-.55,n.head.rotation.x=-.15}else if(o==="draw"){const a=Math.max(0,Math.sin(e*1.5+i));n.spine.rotation.x=.85-a*.25,n.shoulderL.rotation.set(-1.3+a*.3,0,.15),n.shoulderR.rotation.set(-1.3+a*.3,0,-.15),n.elbowL.rotation.x=-.4-a*.3,n.elbowR.rotation.x=-.4-a*.3,n.head.rotation.x=-.05}else if(o==="dogs"){const a=Math.sin(e*1.3+i);n.spine.rotation.x=1.65+a*.025,n.head.rotation.x=-.47}else{const a=Math.sin(e*2.35+i);n.spine.rotation.x=1.08+.12*a,n.head.rotation.x=-.16,n.shoulderL.rotation.x=-1.4,n.shoulderR.rotation.x=-1.15+.3*a,n.elbowL.rotation.x=-.17,n.elbowR.rotation.x=-.24}break}case"load":{const a=e*1.9+i,l=Math.max(0,Math.sin(a));n.spine.rotation.x=.42+l*.1,n.shoulderL.rotation.set(-.8-l*.5,0,.12),n.shoulderR.rotation.set(-.8-l*.5,0,-.12),n.elbowL.rotation.x=-.35-(1-l)*.65,n.elbowR.rotation.x=-.35-(1-l)*.65,n.head.rotation.x=.22;break}case"attention":{n.spine.rotation.x=-.02,n.shoulderL.rotation.set(.03,0,-.02),n.shoulderR.rotation.set(.03,0,.02),n.elbowL.rotation.x=-.03,n.elbowR.rotation.x=-.03,n.head.rotation.set(0,0,0);break}}n.root.updateMatrixWorld(!0)}class Ro extends Be{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const i=this,s=e.color!==void 0?new kt(e.color):new kt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Ro.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new ti,f=new C,u=new C,d=new C,g=new re,x=new C(0,0,-1),p=new Ge,m=new C,v=new C,b=new Ge,M=new re,T=new Zn(r,o,{samples:c,type:Kn}),E=new _i({name:l.name!==void 0?l.name:"unspecified",uniforms:yu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=T.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=M,this.material=E,this.onBeforeRender=function(_,w,L){const R=this.getReflectionCamera(L);if(u.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(L.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(u,d),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(u),g.extractRotation(L.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),v.subVectors(u,x),v.reflect(f).negate(),v.add(u),R.position.copy(m),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(f),R.lookAt(v),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(R.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const B=R.projectionMatrix;R.isOrthographicCamera?(b.x=(Math.sign(p.x)+B.elements[8])/B.elements[0],b.y=(Math.sign(p.y)+B.elements[9])/B.elements[5],b.z=-L.far,b.w=1):(b.x=(Math.sign(p.x)+B.elements[8])/B.elements[0],b.y=(Math.sign(p.y)+B.elements[9])/B.elements[5],b.z=-1,b.w=(1+B.elements[10])/B.elements[14]),p.multiplyScalar(2/p.dot(b)),B.elements[2]=p.x,B.elements[6]=p.y,R.isOrthographicCamera?(B.elements[10]=p.z-a,B.elements[14]=p.w-1):(B.elements[10]=p.z+1-a,B.elements[14]=p.w),i.visible=!1;const X=_.getRenderTarget(),D=_.xr.enabled,H=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(T),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(w,R),_.xr.enabled=D,_.shadowMap.autoUpdate=H,_.setRenderTarget(X);const K=L.viewport;K!==void 0&&_.state.viewport(K),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()},this.getReflectionCamera=function(_){let w=this._reflectionCameras.get(_);return w===void 0&&(w=_.clone(),this._reflectionCameras.set(_,w)),w}}}Ro.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Hu=`
uniform sampler2D grain;
uniform vec3 sun;
uniform float daylight, seconds, cloudCover, mist, snow;
uniform vec2 windTo;
float noise2(vec2 p) {
  vec2 f = fract(p);
  return texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
}
float field(vec2 p) {
  float n = 0., w=.55;
  for(int i=0;i<5;i++) {
    n += w * noise2(p);
    p=mat2(1.74,-1.13,1.13,1.74)*p+11.; w*=.49;
  }
  return n;
}
vec3 overcast(){
  return mix(vec3(.382,.438,.535),vec3(.79,.856,.896),daylight);
}
vec3 air(vec3 d) {
  float h = max(0.,d.y);
  float g = max(0.,dot(d,sun));
  vec3 top=mix(vec3(.069,.144,.264),vec3(.121,.353,.58),daylight);
  vec3 horizon=mix(vec3(.978,.597,.364),vec3(.83,.897,.92),daylight);
  vec3 sky=mix(top,horizon,exp(-6.3*h));
  sky+=vec3(1.,.798,.525)*(.16*pow(g,8.)+.28*pow(g,140.)+1.1*pow(g,3700.));
  return mix(sky,overcast(),clamp(.22*cloudCover+mist*.43+snow*.24,0.,.94));
}`,Wx=`
varying vec3 direction;
${Hu}
void main(){
  vec3 dir=normalize(direction);
  vec3 color=air(dir);
  vec2 plane=dir.xz/(max(0.,dir.y)+.065)*1.75;
  vec2 bank=plane*vec2(.82,1.68)-windTo*seconds*.008;
  float cloud=field(bank);
  float thin=field(plane*vec2(.5,4.)-6.31-windTo*.003*seconds);
  float weight=smoothstep(.67-.36*cloudCover,.92-.32*cloudCover,cloud+.13*thin)*smoothstep(.006,.115,dir.y);
  float silver=field(bank+sun.xz*.23);
  vec3 lit=mix(vec3(1.,.685,.46),vec3(1.,.995,.961),daylight);
  vec3 shade=mix(vec3(.213,.247,.324),vec3(.402,.528,.628),daylight);
  vec3 lightCloud=mix(lit,shade,smoothstep(.27,.82,silver));
  lightCloud+=.18*max(0.,silver-cloud)*lit;
  color=mix(color,lightCloud,weight*.92);
  color=mix(color,lit,.13*smoothstep(.47,.81,thin)*smoothstep(.07,.4,dir.y));
  color=mix(color,overcast(),clamp(mist*(.43+.51*exp(-6.*max(0.,dir.y)))+snow*.17,0.,.96));
  gl_FragColor=sRGBTransferEOTF(vec4(color,1.));
  #include <colorspace_fragment>
}`;function PM(n){const t=new Be(new ke(1600,32,24),new _i({uniforms:n,side:Cn,depthWrite:!1,vertexShader:"varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Wx}));return t.renderOrder=-2,t}function LM(n){const t=Li(n),e=new Uint8Array(256*256*4);for(let s=0;s<e.length;s++)e[s]=t()*256;const i=new Xi(e,256,256);return i.wrapS=i.wrapT=Gi,i.magFilter=i.minFilter=hn,i.needsUpdate=!0,i}const ms=[[53,.37,.43],[28,-.92,.26],[17,1.12,.17],[8.6,-.42,.085],[4.3,.16,.042],[2.4,-1.3,.017]].map(([n,t,e])=>{const i=2*Math.PI/n;return{k:i,angle:t,amplitude:e,omega:Math.sqrt(9.81*i)}}),Vu=17.5;function Xx(n){const t=n.half/Vu,e=(17*t).toFixed(4),i=(1.71*Math.sqrt(t)).toFixed(4),s=(2*t).toFixed(4),r=(3*t).toFixed(4),o=(22*t).toFixed(4);return`
uniform mat4 textureMatrix;
uniform vec4 waves[${ms.length}];
uniform float speed;
varying vec4 image;
varying vec3 point;
varying vec2 slope;
void main(){
  point=(modelMatrix*vec4(position,1.)).xyz;
  image=textureMatrix*vec4(position,1.);
  slope=vec2(0.);
  for(int i=0;i<${ms.length};i++){
    vec4 w=waves[i];
    float phase=dot(point.xz,w.xy)+w.z;
    point.y+=w.w*sin(phase);
    slope+=w.w*w.xy*cos(phase);
  }
  float aft=${e}-point.x;
  float wave=abs(point.z)-sqrt(max(0.,aft))*${i};
  point.y+=.021*speed*exp(-wave*wave)*smoothstep(.0,${s},aft)*(1.-smoothstep(${r},${o},aft));
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`}function qx(n){const t=n.textureSpan[1]/2;return`
uniform sampler2D waterline;
const float halfLength = ${n.half.toFixed(5)};
float beamAt(float x) {
  return texture2D(waterline,vec2(.5+.5*x/halfLength,.5)).r*${t.toFixed(5)};
}`}function Yx(n){const t=n.half/Vu,e=i=>(i*t).toFixed(4);return`
${Hu}
uniform float distanceRun,speed,wind,seaLevel;
uniform mat4 worldToHull;
${qx(n)}
uniform sampler2D tDiffuse;
varying vec4 image;
varying vec3 point;
varying vec2 slope;
void main(){
  vec3 localPoint=(worldToHull*vec4(point,1.)).xyz;
  if(abs(localPoint.x)<halfLength){
    float inside=beamAt(localPoint.x);
    if(abs(localPoint.z)<inside-.19)discard;
  }
  vec2 p=point.xz+vec2(distanceRun,0.);
  vec3 v=normalize(cameraPosition-point);
  float dist=distance(cameraPosition,point);
  float wave=seconds*.42;
  vec2 ripples=vec2(0.);
  float strength=.32;
  vec2 uv=p*vec2(.58,1.08);
  for(int i=0;i<5;i++){
    ripples+=strength*(texture2D(grain,(uv-windTo*wave)/256.).rg-.5);
    uv=mat2(1.38,-1.53,1.53,1.38)*uv;
    strength*=.62;
  }
  vec2 flow=-slope+ripples*(.21+wind*.021);
  vec3 normal=normalize(vec3(flow.x,1.,flow.y));
  normal=normalize(mix(normal,vec3(0.,1.,0.),smoothstep(57.,380.,dist)*.83));
  vec3 r=reflect(-v,normal);
  float facing=clamp(dot(normal,v),0.,1.);
  float fleck=pow(max(0.,dot(r,sun)),490.);
  float crest=smoothstep(-.33,.43,point.y-seaLevel);
  float shoal=field(p*.052);
  vec3 deep=mix(vec3(.014,.081,.145),vec3(.11,.409,.455),shoal*.66+crest*.36);
  vec2 reflectionUV=image.xy/image.w+flow*(.013+1.16/max(dist,14.));
  vec3 mirrored=sRGBTransferOETF(texture2D(tDiffuse,clamp(reflectionUV,.002,.998))).rgb;
  float reflected=1.-smoothstep(.46,.502,max(abs(reflectionUV.y-.5),abs(reflectionUV.x-.5)));
  vec3 environment=mix(air(r),mirrored,reflected*.87);
  float fresnel=.048+.79*pow(1.-facing,4.);
  vec3 color=mix(deep*(.58+.42*daylight),environment,fresnel);
  color+=vec3(1.,.887,.67)*fleck*1.36*(1.-cloudCover*.83);
  float x=point.x,z=abs(point.z);
  float d=length(vec2((x-${e(.45)})/4.05,z));
  color*=.59+.41*smoothstep(${e(3.5)},${e(6.8)},d);
  float aft=${e(16.84)}-x;
  float edge=${e(4.25)}*sqrt(max(0.,1.-pow(min(1.,abs(x-${e(.45)})/${e(16.8)}),3.5)));
  float bowWave=abs(z-(${e(1)}+aft*.245+sin(aft*.86)*${e(.26)}));
  float trail=(1.-smoothstep(${e(.01)},max(${e(.2)},${e(1.2)}+aft*.055),bowWave))*smoothstep(0.,${e(6)},aft);
  float churn=1.-smoothstep(${e(.21)},${e(1.75)},abs(z-edge));
  float froth=field(vec2(p.x*1.08+seconds*.34,p.y*2.8)+ripples*.69);
  float wake=(churn*.94+trail*.78)*(1.-smoothstep(${e(22)},${e(67)},aft))*smoothstep(${e(-.86)},${e(.6)},aft);
  wake+=(1.-smoothstep(0.,max(${e(1)},${e(3)}+.045*aft),z+ripples.x))*smoothstep(${e(28)},${e(38)},aft)*(1.-smoothstep(${e(31)},${e(74)},aft));
  float foam=smoothstep(.44,.87,froth+.27*min(1.,wake))*min(1.,wake)*min(1.,speed*.24);
  float breakers=smoothstep(.64,.94,froth+.1*crest)*smoothstep(11.,26.,wind)*crest;
  color=mix(color,vec3(.854,.942,.96)*(.72+.28*daylight),min(1.,foam+breakers));
  float haze=1.-exp(-max(0.,dist-38.)*(.003+mist*mist*.014));
  color=mix(color,mix(air(vec3(0.,0.,1.)),overcast(),mist),haze);
  gl_FragColor=vec4(color,1.);
}`}function Zx(){const e=[],i=[];for(let r=0;r<=190;r++){const o=r<140?r*.43:60.2*Math.pow(1.073,r-140);for(let a=0;a<244;a++){const l=Math.PI*2*a/244;if(e.push(Math.sin(l)*o,-Math.cos(l)*o,0),r===0)continue;const c=r*244+a,h=r*244+(a+1)%244;i.push(c-244,c,h,h,h-244,c-244)}}const s=new Ee;return s.setAttribute("position",new $t(e,3)),s.setIndex(i),s}class DM extends Ro{spectrum=ms.map(()=>new Ge);grain;waterline;worldToHull=new re;phases=new Float64Array(ms.length);distanceRun={value:0};speed={value:0};wind={value:0};windSea=.25;heave=0;pitch=0;roll=0;constructor(t,e){super(Zx(),{textureWidth:Math.min(768,innerWidth),textureHeight:Math.min(512,innerHeight),multisample:0,shader:{name:"Ship wake",uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:Xx(e),fragmentShader:Yx(e)}});const i=this.material,s=e.textureSpan[1]/2,r=e.plan.waterline,o=new Uint8Array(256);for(let l=0;l<o.length;l++)o[l]=Math.round(e.widthAt((l+.5)*2*e.half/o.length-e.half,r)*255/s);const a=new Xi(o,o.length,1,ur);a.magFilter=a.minFilter=hn,a.needsUpdate=!0,this.waterline=a,this.grain=t.grain.value,Object.assign(i.uniforms,t,{waves:{value:this.spectrum},distanceRun:this.distanceRun,speed:this.speed,wind:this.wind,seaLevel:{value:r},worldToHull:{value:this.worldToHull},waterline:{value:a}}),this.rotation.x=-Math.PI/2,this.position.y=r,this.renderOrder=1}update(t,e,i){this.heave=this.pitch=this.roll=0;const s=(i.windBearing+180-i.heading)*bn;this.windSea+=Math.sin(s-this.windSea)*(1-Math.exp(-t/12)),this.speed.value=i.speed,this.wind.value=i.wind,this.distanceRun.value=(this.distanceRun.value+e)%32768;for(let r=0;r<ms.length;r++){const{k:o,angle:a,amplitude:l,omega:c}=ms[r],h=r===0?(45-i.heading)*bn:a+this.windSea,f=o*Math.cos(h),u=o*Math.sin(h);this.phases[r]=(this.phases[r]+f*e-c*t)%(Math.PI*2);const d=this.phases[r]+r*4.32,g=l*i.swell;this.spectrum[r].set(f,u,d,g);const x=g*Math.exp(-o*4.8);this.heave+=Math.sin(d)*x,this.pitch+=Math.cos(d)*x*f,this.roll-=Math.cos(d)*x*u*1.86}}}function IM(n){return dr(1024,512,t=>{const e=Li(n);t.fillStyle="#fff8e4",t.fillRect(0,0,1024,512);for(let i=0;i<16;i++){const s=i*64,r=t.createLinearGradient(s,0,s+64,0);r.addColorStop(0,"#74533645"),r.addColorStop(.05,"#7556391d"),r.addColorStop(.35,"#fffbf309"),r.addColorStop(.88,`rgba(154,115,77,${e()*.112})`),r.addColorStop(1,"#fff9dc44"),t.fillStyle=r,t.fillRect(s,0,64,512),t.fillStyle="#704b2835",t.fillRect(s,0,1.6,512);for(let o=0;o<512;o+=6)t.fillRect(s+3,o,1,3);for(let o=0;o<12;o++)t.fillStyle=`rgba(129,88,47,${e()*.043})`,t.fillRect(s+e()*62,e()*256,e()*6,e()*300)}for(const i of[0,507])t.fillStyle="#8758275e",t.fillRect(0,i,1024,5);for(let i=0;i<6600;i++)t.fillStyle=i%3?"#7f573114":"#fff9e952",t.fillRect(e()*1024,e()*512,.5+4*e(),1);for(const i of[0,1024])for(const s of[0,512])t.fillStyle="#aa805834",t.beginPath(),t.moveTo(i,s),t.lineTo(i?944:80,s),t.lineTo(i,s?425:87),t.fill();for(const i of[158,315]){t.fillStyle="#76502c2e",t.fillRect(0,i,1024,4),t.fillStyle="#482f2182";for(let s=32;s<1024;s+=64)t.fillRect(s,i,2,11+e()*13)}})}function NM(){const n=document.createElement("canvas");n.width=256,n.height=160;const t=n.getContext("2d");t.fillStyle="#f2f1ea",t.fillRect(0,0,n.width,n.height),t.strokeStyle="#b5121b",t.lineWidth=20,t.beginPath(),t.moveTo(n.width/2,0),t.lineTo(n.width/2,n.height),t.moveTo(0,n.height/2),t.lineTo(n.width,n.height/2),t.stroke();const e=n.width*.42,i=n.height*.5;t.fillStyle="#17296b",t.fillRect(0,0,e,i),t.strokeStyle="#f2f1ea",t.lineWidth=6,t.beginPath(),t.moveTo(0,0),t.lineTo(e,i),t.moveTo(e,0),t.lineTo(0,i),t.stroke(),t.strokeStyle="#b5121b",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(e,i),t.moveTo(e,0),t.lineTo(0,i),t.stroke(),t.fillStyle="#b5121b",t.fillRect(e*.46,0,e*.08,i),t.fillRect(0,i*.46,e,i*.08);const s=new su(n);return s.colorSpace=Ln,s}function ki(n,t,e){return[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}function rn(n,t=0,e=0,i=0){const s=new re,r=new vn().setFromEuler(new On(e,i,t,"XYZ"));return s.compose(new C(...n),r,new C(1,1,1)),s}function Ys(n,t,e,i=8){const s=new Le(t,n,e,i,1,!1);return s.translate(0,e/2,0),s}function Kx(n,t){const e=Ys(t,t*.35,n).rotateX(Math.PI/2),i=e.clone().rotateY(Math.PI),s=Ps([e,i]);return e.dispose(),i.dispose(),s}function $x(n,t,e,i,s,r){const o=Math.hypot(e-n,i-t),a=Math.atan2(i-t,e-n),l=new Le(r,s,o,8);l.rotateZ(-Math.PI/2);const c=new re;return c.makeRotationZ(a),c.setPosition((n+e)/2,(t+i)/2,0),{geometry:l,matrix:c}}class la{parts=[];add(t,e){t.applyMatrix4(e),this.parts.push(t)}mergeInto(t){return new Be(Ps(this.parts,!1),t)}}function ca(n,t,e){if(t<=n)return e>=t?1:0;const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}function ha(n,t,e){const i=t.clone().normalize();let s=e.clone();s=s.sub(i.clone().multiplyScalar(s.dot(i))).normalize();const r=new C().crossVectors(i,s).normalize(),o=new re;return o.makeBasis(i,s,r),o.setPosition(new C(...n)),o}function ph(n,t,e,i){const s=new Float32Array((n+1)*(t+1)*3),r=[];for(let l=0;l<=t;l++)for(let c=0;c<=n;c++){const h=(l*(n+1)+c)*3;s[h]=c/n*e,s[h+1]=-(l/t)*i,s[h+2]=0,r.push(c/n,1-l/t)}const o=[];for(let l=0;l<t;l++)for(let c=0;c<n;c++){const h=l*(n+1)+c,f=l*(n+1)+c+1,u=(l+1)*(n+1)+c,d=(l+1)*(n+1)+c+1;o.push(h,u,f,f,u,d)}const a=new Ee;return a.setAttribute("position",new on(s.slice(),3)),a.setAttribute("uv",new $t(r,2)),a.setIndex(o),a.computeVertexNormals(),{geom:a,base:s,nx:n,ny:t}}function UM(n){const t=Object.fromEntries(n.masts.map(P=>[P.name,P])),e=t.fore,i=t.mizzen,s=n.materials,r=new de(s.darkTimber),o=new de(s.lightTimber),a=new de(s.block),l=new ys({color:s.rigLine.color}),c=new ys({color:s.braceLine.color}),h=new ys({color:s.trimLine.color,transparent:!0,opacity:s.trimLine.opacity,depthWrite:!1}),f=new de({map:s.sail.texture,color:s.sail.color,emissive:s.sail.emissive,roughness:s.sail.roughness,metalness:0,side:gn,vertexColors:!0}),u=new la,d=new la,g=new la,x=[];function p(P,F){x.push(P[0],P[1],P[2],F[0],F[1],F[2])}function m(P,F,k,J,it,$,_t){const{geometry:Et,matrix:lt}=$x(P,F,k,J,it,$);_t?_t.add(new Be(Et.applyMatrix4(lt),r)):u.add(Et,lt)}function v(P){const{x:F,levels:k,halfBeam:J,shroudCount:it,hasRoyal:$}=P,_t=[F,0,0];u.add(Ys(P.lowerRadii[0],P.lowerRadii[1],k.lowerTop),rn(_t));{const Tt=new Le(1.05,1.05,.14,8);d.add(Tt,rn([F,k.lowerTop+.05,0]));const Xt=new kn(1.05,.05,6,8);Xt.rotateX(Math.PI/2),u.add(Xt,rn([F,k.lowerTop+.14,0]));const Qt=new _n(.9,.12,.14);u.add(Qt.clone(),rn([F,k.lowerTop-.1,-.5])),u.add(Qt.clone(),rn([F,k.lowerTop-.1,.5]))}const Et=k.crosstrees-k.lowerTop;u.add(Ys(P.topmastRadii[0],P.topmastRadii[1],Et),rn([F,k.lowerTop,0]));{const Tt=new _n(.75,.1,.1);u.add(Tt,rn([F,k.crosstrees,0]));const Xt=new _n(.6,.1,.12);u.add(Xt.clone(),rn([F,k.crosstrees-.08,-.35])),u.add(Xt.clone(),rn([F,k.crosstrees-.08,.35]))}const lt=k.topgallantTop-k.crosstrees;if(u.add(Ys(P.topgallantRadii[0],P.topgallantRadii[1],lt),rn([F,k.crosstrees,0])),$){const Tt=k.truck-k.topgallantTop,[Xt,Qt]=P.royalRadii;u.add(Ys(Xt,Qt,Tt),rn([F,k.topgallantTop,0]))}u.add(new ke(.08,8,6),rn([F,k.truck,0]));for(const Tt of[-1,1]){for(let Xt=0;Xt<it;Xt++){const Qt=F-.34-Xt*.42,He=Tt*(n.beamAt(Qt)+n.chainStandoff),Re=[Qt,.76,He],me=[F,k.lowerTop,Tt*.84];if(p([Qt,-.4,Tt*n.beamAt(Qt)],Re),p(Re,me),g.add(new Le(.1,.1,.06,10),rn(Re,0,Math.PI/2)),Xt>0){const Ot=Qt+.42,ae=Tt*(n.beamAt(Ot)+n.chainStandoff),Pe=Math.floor(k.lowerTop/.43);for(let We=1;We<=Pe;We++){const je=We/(Pe+1),At=ki([Ot,.76,ae],me,je),le=ki(Re,me,je);p(At,le)}}}for(let Xt=0;Xt<3;Xt++){const Qt=Tt*(.5+Xt*.22),He=[F-.3+Xt*.25,k.lowerTop,Qt],Re=[F,k.crosstrees,Tt*.1];if(p(He,Re),Xt>0){const me=Tt*(.5+(Xt-1)*.22),Ot=5;for(let ae=1;ae<=Ot;ae++){const Pe=ae/(Ot+1),We=ki([F-.3+(Xt-1)*.25,k.lowerTop,me],Re,Pe),je=ki(He,Re,Pe);p(We,je)}}}p([F,k.crosstrees,Tt*.3],[F-2.6,0,Tt*(J+n.chainStandoff)*.85]),$&&p([F,k.topgallantTop,Tt*.2],[F-2,0,Tt*(J+n.chainStandoff)*.7])}}for(const P of n.masts)v(P);const{heel:b,cap:M,jibBoomTip:T}=n.bowsprit;m(b[0],b[1],M[0],M[1],n.bowsprit.heelRadii[0],n.bowsprit.heelRadii[1]),m(M[0],M[1],T[0],T[1],n.bowsprit.jibRadii[0],n.bowsprit.jibRadii[1]);for(const[P,F]of n.standingRigExtras)p(P,F);const E=new Qe,_={},w=[];function L(P){const F=t[P.mast].x+n.yardOffset,k=Kx(P.halfSpan,P.midR),J=new Be(k,o),it=new Qe;it.position.set(F,P.y,0);const $=new Be(new Le(P.midR*1.3,P.midR*1.2,n.yardOffset,8),r);$.rotation.z=Math.PI/2,$.position.set(F-n.yardOffset/2,P.y,0),it.add(J,px(P.halfSpan,n.footrope,l)),E.add(it,$),_[P.key]={mesh:it,truss:$,y:P.y,mastXpos:F,halfSpan:P.halfSpan,mast:P.mast,reefable:P.reefable??!1},w.push({yardKey:P.key,side:-1},{yardKey:P.key,side:1})}for(const P of n.yards)L(P);const R=Object.keys(_),U=new _n(.16,.26,.12),B=new wo(U,a,w.length);B.instanceMatrix.setUsage(no);const X=i.x,{boom:D,gaff:H}=n.mizzenSpars,K=H.tipX-n.mizzenSpars.ensignHoistInset,W=new Qe;W.position.x=X,m(0,D.innerY,D.tipX,D.tipY,D.radii[0],D.radii[1],W),m(0,H.innerY,H.tipX,H.tipY,H.radii[0],H.radii[1],W);const ct=new Ee,Y=[];for(const[P,F]of n.mizzenSpars.fallsSegments)Y.push(...P,...F);ct.setAttribute("position",new $t(Y,3)),W.add(new Ei(ct,l));const ot=new Ee,at=new on(new Float32Array(12),3).setUsage(no);ot.setAttribute("position",at);const It=new Ei(ot,c);It.frustumCulled=!1;for(const P of[-1,1]){const F=P<0?1:3,[k,J,it]=n.mizzenSpars.boomTackleBelay;at.setXYZ(F,k,J,P*it)}if(n.crowsNest){const[P,F,k]=n.crowsNest.position,J=new Le(.95,.8,1.1,10,1,!0);d.add(J,rn([P,F,k]));const it=new kn(.95,.05,6,10);it.rotateX(Math.PI/2),u.add(it,rn([P,F+.55,k]));const $=new Le(.9,.9,.08,10);u.add($,rn([P,F-.5,k]));for(const _t of[-.41,-.12,.27]){const Et=new kn(.87+.13*_t,.025,5,10);Et.rotateX(Math.PI/2),u.add(Et,rn([P,F+_t,k]))}for(let _t=0;_t<10;_t++){const Et=_t*Math.PI/5;p([P+.8*Math.cos(Et),F-.52,.8*Math.sin(Et)],[P+.95*Math.cos(Et),F+.55,.95*Math.sin(Et)])}m(P,F-.6,e.x,F-.6,.08,.08),m(P,F-.6,e.x,F-1.6,.07,.07);for(const _t of[-1,1]){const Et=[e.x-.16,e.levels.lowerTop+.12,_t*.99],lt=[P,F-.46,_t*.56];for(const Tt of[-.24,.24])p([Et[0]+Tt,Et[1],Et[2]],[P+Tt,lt[1],lt[2]]);for(let Tt=0;Tt<10;Tt++){const[Xt,Qt,He]=ki(Et,lt,Tt/10);p([Xt-.24,Qt,He],[Xt+.24,Qt,He])}}}const Ht={};{const P=new _n(.16,.14,.22),F=new Le(.035,.045,.24,6),k=new kn(.11,.028,5,10);k.rotateX(Math.PI/2);for(const J of R){const it=_[J],$=it.mast==="fore",_t=it.mast==="main"?"mizzen":"main";$&&(it.braceLead=_[J.replace("fore","main")]);const Et=t[_t],lt=t[it.mast],Tt=Math.min(it.y*.83,Et.levels.truck-1),Xt=Math.max(.21,.82+(Et.halfBeam-.82)*(1-Tt/Et.levels.lowerTop)),Qt=J.endsWith("course")?lt.levels.lowerTop-.24:Math.min(lt.levels.truck,it.y+(J.endsWith("royal")?1.5:3.05)),He=(it.y-10)*.022;Ht[J]=[];for(const Re of[-1,1]){const me=[it.mastXpos-n.yardOffset,Qt,Re*.09],Ot=[Et.x+($?-.56:.22),Tt,Re*Xt],ae=[Et.x+($?-1.9:.25)-He,1,Re*(Et.halfBeam-.15)];Ht[J].push({side:Re,lift:me,block:Ot,pin:ae}),g.add(P.clone(),rn(Ot)),d.add(F.clone(),rn([ae[0],ae[1]+.12,ae[2]])),g.add(k.clone(),rn([ae[0]+.1*Re,ae[1]-.02,ae[2]]))}}}const j=new Qe;j.add(u.mergeInto(r),d.mergeInto(o),g.mergeInto(a));const St=[];function Ct(P){const[F,k]=P.split("_"),J=k==="royal"?"topgallant":k==="topgallant"?"topsail":k==="topsail"?"course":void 0;return J?_[F+"_"+J]:void 0}function zt(P){const F=_[P.yardKey],k=Ct(P.yardKey);St.push({key:P.key,kind:"square",anchor:[F.mastXpos,F.y,0],halfSpanTop:F.halfSpan-.32,halfSpanBottom:k?k.halfSpan*.926:F.halfSpan*1.038,dropHeight:P.dropHeight,minSpread:P.minSpread,maxSpread:P.maxSpread,segX:16,segY:10,reefRows:P.reefRows,yardKey:P.yardKey})}for(const P of n.squareSails)zt(P);function wt(P,F,k,J,it,$,_t,Et){p(k,F);const lt=F[0]-k[0],Tt=ki(F,k,_t/lt),Xt=ki(k,F,Et/lt);St.push({key:P,kind:"triangle",anchor:Tt,halfSpanTop:0,halfSpanBottom:0,dropHeight:0,p0:Tt,p1:Xt,clew:J,minSpread:it,maxSpread:$,segX:9,segY:12})}function Gt(P){const F=_[P.throughYardKey],k=(F.y+.48-P.tack[1])/(P.tack[0]-F.mastXpos),J=[F.mastXpos-n.yardOffset,F.y+.48+k*n.yardOffset,0];wt(P.key,P.tack,J,P.clew,P.minSpread,P.maxSpread,P.tackClip,n.yardOffset+1.05)}for(const P of n.staySails)Gt(P);for(const P of n.triSails)wt(P.key,P.tack,P.head,P.clew,P.minSpread,P.maxSpread,P.tackClip,P.headClip);const ve=new Ee;ve.setAttribute("position",new $t(x,3));const Vt=new Ei(ve,l);j.add(Vt,E,B);function ee(P){St.push({key:P.key,kind:"quad",anchor:P.tack,halfSpanTop:0,halfSpanBottom:0,dropHeight:0,corners:[P.tack,P.clew,P.peak,P.throat],minSpread:P.minSpread,maxSpread:P.maxSpread,segX:8,segY:6})}for(const P of n.quadSails)ee(P);const se=new Qe,rt=[];function xt(P){const F=P.segX,k=P.segY,J=new Float32Array((F+1)*(k+1)*3),it=new Float32Array((F+1)*(k+1)*3),$=[],_t=[],Et=[];for(let Ot=0;Ot<=F;Ot++)Et.push([]);const lt=[];if(P.reefRows)for(const Ot of P.reefRows)lt.push(Math.round(Ot*k));let Tt;if(P.kind==="square"){Tt=ha(P.anchor,new C(0,0,1),new C(0,-1,0));const Ot=Ct(P.key)?Math.max(.86,.11*P.dropHeight):.11*P.dropHeight;for(let ae=0;ae<=k;ae++){const Pe=ae/k,We=P.halfSpanTop+(P.halfSpanBottom-P.halfSpanTop)*Pe,je=Pe*P.dropHeight;for(let At=0;At<=F;At++){const le=At/F,De=(le-.5)*2*We,ze=(ae*(F+1)+At)*3;J[ze]=De,J[ze+1]=je-Ot*Math.sin(le*Math.PI)*Pe*Pe,J[ze+2]=0,it[ze]=(le-.5)*2*P.halfSpanTop;const Me=Math.sin(le*Math.PI),dn=Math.abs(Math.sin(le*Math.PI*8));it[ze+1]=Pe*(.125+Me*.186+dn*.096),it[ze+2]=Math.sin(Pe*Math.PI)*(.086+Me*.105+dn*.066)+Math.sin(le*Math.PI*3+ae)*.027,$.push(le,1-Pe);const tn=.92+.08*Math.sin(le*Math.PI);_t.push(tn,tn,tn*.97),Et[At].push(ze/3)}}}else if(P.kind==="triangle"){const Ot=P.p0,ae=P.p1,Pe=P.clew,We=new C(ae[0]-Ot[0],ae[1]-Ot[1],ae[2]-Ot[2]);Tt=ha(Ot,We,new C(1,0,0));const je=new re().copy(Tt).invert(),At=new C(0,0,0),le=new C(...ae).applyMatrix4(je),De=new C(...Pe).applyMatrix4(je);for(let ze=0;ze<=k;ze++){const Me=ze/k,dn=At.clone().lerp(le,Me),tn=De.clone().lerp(le,Me);for(let Xe=0;Xe<=F;Xe++){const en=Xe/F,an=dn.clone().lerp(tn,en),Ve=(ze*(F+1)+Xe)*3;J[Ve]=an.x,J[Ve+1]=an.y-.037,J[Ve+2]=0,it[Ve]=le.x*Me,it[Ve+1]=-.037-.076*en*(1-Me),it[Ve+2]=Math.sin(Me*Math.PI*5+en*3)*.035*en*(1-Me),$.push(en,Me);const En=.93+.07*(1-en);_t.push(En,En,En*.97),Et[Xe].push(Ve/3)}}}else{const[Ot,ae,Pe,We]=P.corners,je=new C(ae[0]-Ot[0],ae[1]-Ot[1],ae[2]-Ot[2]),At=new C(We[0]-Ot[0],We[1]-Ot[1],We[2]-Ot[2]);Tt=ha(Ot,je,At);const le=new re().copy(Tt).invert(),De=Xe=>new C(...Xe).applyMatrix4(le),ze=De(Ot),Me=De(ae),dn=De(Pe),tn=De(We);for(let Xe=0;Xe<=k;Xe++){const en=Xe/k,an=ze.clone().lerp(tn,en),Ve=Me.clone().lerp(dn,en);for(let En=0;En<=F;En++){const y=En/F,N=an.clone().lerp(Ve,y),q=(Xe*(F+1)+En)*3;if(J[q]=N.x,J[q+1]=N.y,J[q+2]=N.z,P.key==="spanker"){const V=Math.min(1,en**14+.014*(1-en));it[q]=an.x+(N.x-an.x)*V,it[q+1]=an.y+(N.y-an.y)*V,it[q+2]=Math.sin(y*Math.PI*7)*.075*(1-en)}else it[q]=N.x,it[q+1]=N.y*.022,it[q+2]=Math.sin(y*Math.PI*3)*.04*(1-en);$.push(y,en);const G=.93+.07*Math.sin(y*Math.PI);_t.push(G,G,G*.97),Et[En].push(q/3)}}}const Xt=[];for(let Ot=0;Ot<k;Ot++)for(let ae=0;ae<F;ae++){const Pe=Ot*(F+1)+ae,We=Ot*(F+1)+ae+1,je=(Ot+1)*(F+1)+ae,At=(Ot+1)*(F+1)+ae+1;Xt.push(Pe,je,We,We,je,At)}const Qt=new Ee;Qt.setAttribute("position",new on(J.slice(),3)),Qt.setAttribute("uv",new $t($,2)),Qt.setAttribute("color",new $t(_t,3)),Qt.setIndex(Xt),Qt.computeVertexNormals();const He=new Be(Qt,f);He.receiveShadow=!0,He.frustumCulled=!1;const Re=new Qe;Re.matrixAutoUpdate=!1,Re.matrix.copy(Tt),Re.add(He),se.add(Re);const me=[];for(let Ot=0;Ot<=F;Ot++)me.push(Ot);for(let Ot=1;Ot<=k;Ot++)me.push(Ot*(F+1)+F);for(let Ot=F-1;Ot>=0;Ot--)me.push(k*(F+1)+Ot);for(let Ot=k-1;Ot>=1;Ot--)me.push(Ot*(F+1));return{def:P,group:Re,mesh:He,geom:Qt,base:J,furled:it,nx:F,ny:k,perimeter:me,seamCols:Et,reefRowIdx:lt,restFrame:Tt}}for(const P of St)rt.push(xt(P));let gt=0;for(const P of rt)gt+=P.perimeter.length,gt+=Math.max(0,P.seamCols.length-2)*P.ny,gt+=P.reefRowIdx.length*P.nx;const Pt=new Float32Array(gt*2*3),bt=new Ee;bt.setAttribute("position",new on(Pt,3)),bt.setDrawRange(0,0);const qt=new Ei(bt,h),Bt=R.reduce((P,F)=>P+(_[F].braceLead?8:6),0),Zt=new Float32Array(Bt*2*3),oe=new Ee;oe.setAttribute("position",new on(Zt,3));const pe=new Ei(oe,c),O=[];for(const P of rt){const{def:F,nx:k,ny:J}=P;if(F.yardKey){const it=Ct(F.yardKey);for(const $ of[-1,1]){const _t=J*(k+1)+($<0?0:k),Et=F.anchor[0]-7.8,lt=it?[0,.08,$*it.halfSpan*.96]:[Et,.95,$*(n.beamAt(Et)-.092)];O.push({sail:P,corner:_t,point:lt,yard:it})}}else if(F.kind==="triangle"&&F.clew){const it=F.clew[0]>e.x?16.1:F.clew[0]-1.38;for(const $ of[-1,1])O.push({sail:P,corner:k,point:[it,.93,$*(n.beamAt(it)-.19)]})}}const Ne=new Ee,Jt=new on(new Float32Array(O.length*6),3).setUsage(no);Ne.setAttribute("position",Jt);const Se=new Ei(Ne,c);Se.frustumCulled=!1;const dt=new C;function Ue(P,F){return dt.set(0,-.08,F*P.halfSpan).applyQuaternion(P.mesh.quaternion).add(P.mesh.position)}function Dt(P){let F=0;for(const{sail:k,corner:J,point:it,yard:$}of O)P<=k.def.minSpread&&!$||(dt.fromBufferAttribute(k.geom.attributes.position,J).applyMatrix4(k.group.matrix),Jt.setXYZ(F++,dt.x,dt.y,dt.z),$?(dt.set(...it).applyQuaternion($.mesh.quaternion).add($.mesh.position),Jt.setXYZ(F++,dt.x,dt.y,dt.z)):Jt.setXYZ(F++,...it));Ne.setDrawRange(0,F),Jt.needsUpdate=!0}const Yt=new de({map:n.flags.ensignTexture,side:gn,roughness:.75}),A=new de({color:n.flags.pennantColor,side:gn,roughness:.7}),S=ph(n.flags.ensignSize.nx,n.flags.ensignSize.ny,n.flags.ensignSize.w,n.flags.ensignSize.h),z=new Be(S.geom,Yt),ht=new Qe;ht.position.set(X+H.tipX,H.tipY,0),ht.rotation.y=-n.flags.defaultWindBearing,ht.add(z);const tt=ph(n.flags.pennantSize.nx,n.flags.pennantSize.ny,n.flags.pennantSize.w,n.flags.pennantSize.h),pt=new Be(tt.geom,A),mt=new Qe;mt.position.set(t.main.x,t.main.levels.truck+n.flags.pennantHoistInset,0),mt.rotation.y=ht.rotation.y,mt.add(pt);const Z=new Qe;Z.name="rig",Z.add(j),Z.add(W,It),Z.add(se),Z.add(qt),Z.add(pe),Z.add(Se),Z.add(ht),Z.add(mt);const et=new C,vt=new C,I=new re,nt=new re;function Q(P,F,k,J,it=n.flags.defaultWindBearing){const $=Math.min(1.2,Math.max(0,J/18)),_t=.082*$,Et=1.1+$*2.4,lt=Math.min(.6,Math.max(-.6,k)),Tt=vt.set(Math.cos(it),0,Math.sin(it)),Xt=Math.atan2(Tt.z,-Tt.x)*ca(0,.22,Math.abs(Tt.z))*Math.min(1,$*2),Qt=si.clamp(Xt*.415,-.44,.44)*ca(.15,.5,F);W.rotation.y=Qt,ht.position.set(X+K*Math.cos(Qt),H.tipY,-K*Math.sin(Qt));const He=D.tipX*.79;for(const At of[0,2])at.setXYZ(At,X+He*Math.cos(Qt),D.innerY+(D.tipY-D.innerY)*.79,-He*Math.sin(Qt));at.needsUpdate=!0;const Re=Bu(F,n.yardDropCurve);for(const At of R){const le=_[At];le.mesh.rotation.y=lt*n.yardTurn[le.mast];const De=le.reefable?Re:0;le.truss.position.y=le.mesh.position.y=le.y-De}for(let At=0;At<w.length;At++){const le=w[At],De=_[le.yardKey];B.setMatrixAt(At,nt.compose(Ue(De,le.side),De.mesh.quaternion,De.mesh.scale))}B.instanceMatrix.needsUpdate=!0;let me=0;for(const At of rt){let le=1;const De=ca(At.def.minSpread,At.def.maxSpread,F),ze=At.group.matrix,Me=At.def.yardKey?_[At.def.yardKey]:void 0;let dn=0,tn=0,Xe=0,en=0;if(Me){dn=Math.abs(Math.sin(Me.mesh.rotation.y)),tn=n.yardOffset*Math.cos(Me.mesh.rotation.y);const Mt=t[Me.mast];Xe=Mt.levels.lowerTop,en=(Mt.halfBeam+n.chainStandoff-.84)/(Xe-.76),le-=(Me.y-Me.mesh.position.y)/At.def.dropHeight,ze.makeRotationY(Me.mesh.rotation.y).multiply(At.restFrame).setPosition(Me.mesh.position)}else if(At.def.kind==="triangle")ze.multiplyMatrices(At.restFrame,I.makeRotationX(Xt*.16*De));else{const[Mt,ft]=At.def.anchor;ze.makeRotationY(Qt).multiply(At.restFrame).setPosition(X+(Mt-X)*Math.cos(Qt),ft,-(Mt-X)*Math.sin(Qt))}At.group.matrixWorldNeedsUpdate=!0;const an=At.geom.attributes.position,Ve=an.array,y=et.setFromMatrixColumn(ze,2).dot(Tt),N=Math.sign(y||1)*Math.max(.22,Math.abs(y)),q=1+(1-Math.abs(N))*1.6,G=(At.def.kind==="square"?At.def.dropHeight*.28:.68)*(.55+.45*$)*N;for(let Mt=0;Mt<=At.ny;Mt++)for(let ft=0;ft<=At.nx;ft++){const Nt=(Mt*(At.nx+1)+ft)*3,te=At.base[Nt],fe=At.base[Nt+1],Ft=At.furled[Nt],ue=At.furled[Nt+1],Ze=At.furled[Nt+2],Oe=Ft+(te-Ft)*De,ye=ue+(fe*le-ue)*De,$e=ft/At.nx,Ut=Mt/At.ny,Ke=Math.sin(Math.PI*Ut),ge=Math.sin(Math.PI*$e),$n=At.def.kind==="square"?Ke*(.7+.3*ge):At.def.kind==="triangle"?(.27+Ke*.73)*(1-Ut)*(ge+$e*.84*Ke):Ke*(.82*ge+$e*.45),pn=.78+.22*Ut,Ni=$e*2.3+Ut*1.6+P*Et,Jn=(Math.sin(Ni)*_t+Math.sin(Ni*2.3+ft)*_t*.35)*q,li=G*De*(.55+.45*Ke)*$n*pn*le,_e=(ft%2?-.018:.018)*$,ln=At.def.kind==="square"?_e*Ke*(1-ge*.42):0;let Tn=Ze*(1-De)+li+(Jn*$n+ln)*De;if(Me){const nn=(.84+en*(Xe-Me.mesh.position.y+ye))*dn-tn+.05,Gn=1.16-tn,pr=Math.max(nn,Gn,.17-.27*ye,-.27,.17-.41*(At.def.dropHeight*le-ye)),qu=.17+.39*ye;Tn=si.clamp(Tn+.17,pr,qu)}Ve[Nt]=Oe,Ve[Nt+1]=ye,Ve[Nt+2]=Tn}an.needsUpdate=!0,At.geom.computeVertexNormals();const V=At.group.matrix,yt=Mt=>{const ft=Mt*3;dt.set(Ve[ft],Ve[ft+1],Ve[ft+2]).applyMatrix4(V),Pt[me++]=dt.x,Pt[me++]=dt.y,Pt[me++]=dt.z};for(let Mt=0;Mt<At.perimeter.length;Mt++)yt(At.perimeter[Mt]),yt(At.perimeter[(Mt+1)%At.perimeter.length]);for(let Mt=1;Mt<At.seamCols.length-1;Mt++){const ft=At.seamCols[Mt];for(let Rt=0;Rt<ft.length-1;Rt++)yt(ft[Rt]),yt(ft[Rt+1])}for(const Mt of At.reefRowIdx)for(let ft=0;ft<At.nx;ft++)yt(Mt*(At.nx+1)+ft),yt(Mt*(At.nx+1)+ft+1)}bt.attributes.position.needsUpdate=!0,bt.setDrawRange(0,me/3),Dt(F);let Ot=0;for(const At of R){const le=_[At],De=le.braceLead;for(const{side:ze,lift:Me,block:dn,pin:tn}of Ht[At])Zt.set(Me,Ot),Ue(le,ze).toArray(Zt,Ot+3),dt.toArray(Zt,Ot+6),Ot+=9,De&&(Ue(De,ze).toArray(Zt,Ot),dt.toArray(Zt,Ot+3),Ot+=6),Zt.set(dn,Ot),Zt.set(dn,Ot+3),Zt.set(tn,Ot+6),Ot+=9}oe.attributes.position.needsUpdate=!0;const ae=(At,le,De,ze)=>{const Me=At.geom.attributes.position,dn=Me.array;for(let tn=0;tn<=At.ny;tn++)for(let Xe=0;Xe<=At.nx;Xe++){const an=(tn*(At.nx+1)+Xe)*3,Ve=Xe/At.nx,En=At.base[an],y=At.base[an+1],N=(1-$*ze)*-.18*Ve*Ve,q=Math.sin(Ve*6-P*(2.2+$*3.5))*le*Ve*(.3+$),G=Math.sin(Ve*10-P*(3.1+$*4.2)+1.7)*le*.4*Ve;dn[an]=En,dn[an+1]=y+N,dn[an+2]=(q+G)*De}Me.needsUpdate=!0,At.geom.computeVertexNormals()},Pe=-it,We=it+Qt,je=Math.sin(We);ht.rotation.y=Math.cos(We)>0&&Math.abs(je)<Math.sin(.48)?Qt-(je<0?-.48:.48):Pe,mt.rotation.y=Pe,ae(S,.22,1,.7),ae(tt,.14,1,.85)}return{root:Z,update:Q}}function OM(n){return n*2.03}function mh(n,t){return t.bias+t.amplitude*Math.sin(n*t.frequency)}const Jx={iron:2369579,brass:14461272,timber:6962209},Kr=.09,gh=1.2,ua=.015;class FM extends Qe{lever;plunger;constructor(t,e,i=Jx){super(),this.position.set(t,0,e);const{iron:s,brass:r,timber:o}=i,a=new ll;a.beam(s,[-.39,.065,0],[.39,-.065,0],.036),a.beam(o,[.3,-.06,0],[.58,-.085,0],.044),a.beam(r,[-Kr,ua,-.079],[-Kr,ua,.079],.018),this.lever=a.build(),this.lever.position.set(Kr,gh,0);const l=new ll;l.beam(r,[0,-.62,0],[0,-.055,0],.022),l.beam(s,[0,-.62,0],[0,-.567,0],.084),l.beam(s,[0,-.062,-.059],[0,-.062,.059],.019);for(const c of[-1,1]){const h=c*.053;l.box(s,[0,-.032,h],[.061,.077,.019]),l.oval(r,[0,0,h],[.034,.031,.014])}this.plunger=l.build(),this.add(this.lever,this.plunger),this.stroke(0)}stroke(t){this.lever.rotation.z=t,this.plunger.position.y=gh+ua*Math.cos(t)-Kr*Math.sin(t)}}const Ri=new Te,Qx=new kt(16760168),jx=new kt(10330264),_h=new kt(14873343),ro=new kt;function cl(n,t,e,i=!1){const s=new Tl({map:n,depthWrite:!1,transparent:!0,opacity:e,blending:i?er:vs,side:gn,forceSinglePass:!0}),r=new wo(new qi(1,1),s,t);return r.count=0,r.frustumCulled=!1,r.renderOrder=3,r.instanceMatrix.setUsage(no),r}function gs(n,t,e,i,s,r,o){Ri.position.set(t,e,i),Ri.scale.set(s,r,1),Ri.updateMatrix(),n.setMatrixAt(n.count,Ri.matrix),n.setColorAt(n.count,o),n.count++}class tv{root=new Qe;shadow;glow;lamps=[new xo(16760438,0,5.4,1.52),new xo(16760438,0,5.4,1.52)];face=new vn;floors;fittings;rooms;constructor(t,e,i,s){this.fittings=t,this.floors=e,this.rooms=i;const r=dr(64,64,a=>{const l=a.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffffffa"),l.addColorStop(.33,"#ffffff91"),l.addColorStop(.73,"#ffffff1e"),l.addColorStop(1,"#ffffff00"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.shadow=cl(r,s,.58),this.shadow.material.color.set(1773842);const o=i.reduce((a,l)=>a+t[l].lamps.length,0);this.glow=cl(r,o+s+7,.21,!0),this.root.add(this.shadow,this.glow,...this.lamps)}illuminate(t,e,i,s,r,o,a,l){this.glow.count=this.shadow.count=0;for(const u of i){if(u.y!==this.floors[u.deck]||u.pose==="sleep"||u.pose==="climb")continue;const d=u.pose==="kneel"?1.04:.86,g=u.pose==="sit"?.37:.048,x=u.yaw;Ri.rotation.set(-Math.PI/2,x,0,"YXZ"),gs(this.shadow,u.x+g*Math.sin(x),u.y+.011,u.z+g*Math.cos(x),d,u.pose==="walk"?1.05:d,ro.setScalar(1))}this.face.copy(e.quaternion).invert().multiply(t.quaternion),Ri.quaternion.copy(this.face);const c=.95+.043*Math.sin(s*8)+.03*Math.sin(s*11.9);for(const u of this.rooms)if(!(r!==u&&r!=="all"&&!o))for(const d of this.fittings[u].lamps)d.z*l>a||gs(this.glow,d.x,d.y,d.z,.84*c,1.12*c,Qx);const h=r==="all"?this.rooms[0]:r,f=this.fittings[h].lamps;for(let u=0;u<this.lamps.length;u++){const d=this.lamps[u];if(d.intensity=0,!this.rooms.includes(h))continue;let g=1/0,x;for(const p of f){if(p.z*l>a||u&&p.equals(this.lamps[0].position))continue;const m=o?p.distanceToSquared(t.position):Math.abs(p.x-(u===0?-9.9:5.5));m<g&&(x=p,g=m)}x&&(d.position.copy(x),d.intensity=(o?4.4:h===this.rooms[0]?1.94:2.89)*c)}return c}upload(){hl(this.shadow),hl(this.glow)}faceCamera(){Ri.quaternion.copy(this.face)}}function hl(n){n.visible=n.count>0,n.visible&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))}class BM extends tv{smoke;hearth=new xo(16746548,0,3.9,1.6);constructor(t,e,i){super(t,e,["lower","hold"],i);const s=dr(128,128,r=>{const o=Li(993);for(let a=0;a<56;a++){const l=a*2.39,c=o()*39,h=64+Math.cos(l)*c,f=64+Math.sin(l)*c,u=r.createRadialGradient(h,f,0,h,f,17+o()*12);u.addColorStop(0,"#ffffff9d"),u.addColorStop(1,"#ffffff00"),r.fillStyle=u,r.fillRect(0,0,128,128)}});this.smoke=cl(s,44,.136),this.hearth.position.set(-4.48,e.hold+.54,-.7),this.root.add(this.smoke,this.hearth)}update(t,e,i,s,r,o,a,l,c,h,f,u){this.smoke.count=0;const d=this.illuminate(t,e,i,o,a,l,c,h),g=l||a==="all"||a==="hold";this.hearth.intensity=g&&-.7*h<=c&&f?1.56*d:0;for(const x of s)x.z*h>c||(Ri.rotation.set(-Math.PI/2,x.yaw,0,"YXZ"),gs(this.shadow,x.x,.011,x.z,.79*x.size,1.29*x.size,ro.setScalar(1)));if(this.faceCamera(),u&&(l||a==="lower"||a==="all")&&c>=0)for(let x=0;x<7;x++){const p=(o*.39+x/7)%1,m=.105+p*.29;gs(this.glow,9.85+p*.081*Math.sin(x),this.floors.lower+1.25+p*.651,-.4+Math.sin(7*p+x)*.066,m,m*1.6,ro.copy(_h).multiplyScalar((1-p)**2))}if(a==="all"||a==="upper"){const x=Math.min(1,Math.max(0,(4-r.temperature)*.18));for(const p of i){if(!x||p.deck!=="upper"||p.pose==="climb"||p.pose==="kneel"||p.y<0)continue;const m=(o*(1+p.station.effort*.48)+p.id*2.362)%4.14;if(m>.94)continue;const v=.052+m*.41,b=m*r.apparentWind*.074;gs(this.glow,p.x+.155*Math.sin(p.yaw)+b*Math.cos(r.apparentAngle),p.y+1.54+m*.128,p.z+.155*Math.cos(p.yaw)+b*Math.sin(r.apparentAngle),v,v*.86,ro.copy(_h).multiplyScalar(x*(1-m)))}u&&c>=0&&this.plume(10.35,1.38,0,r,o,1.06),f&&c>=.5*h&&this.plume(-4.5,.49,.5,r,o+.3,.64)}this.upload(),hl(this.smoke)}plume(t,e,i,s,r,o){for(let a=0;a<22;a++){const l=(r*.43+a/22)%1,c=s.apparentWind*.69*l**1.32,h=o*(.17+l*1.4),f=1.07*Math.sqrt(l)+.173*Math.sin(a*19.7)*l;gs(this.smoke,t+c*Math.cos(s.apparentAngle),e+f,i+c*Math.sin(s.apparentAngle)+.21*l*Math.sin(a*7.63),h,h,jx)}}}function ie(n,t){const e=new kt(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return n.setAttribute("color",new on(s,3)),n}function Mn(n){const t=Ps(n,!1);for(const e of n)e.dispose();if(!t)throw new Error("figure geometry merge failed");return t}const Un=16777215;function zn(n,t=.025,e=Un){const s=new Le(1,1,1,20,n.length-1,!0),r=s.attributes.position;ie(s,e);const o=new kt(e);for(const[h,[f,u,d,g=0]]of n.entries())for(let x=0;x<=20;x++){const p=h*21+x,m=x/20*Math.PI*2,v=Math.sin(m*5+f*10)+.55*Math.cos(m*3-f*17),b=1+t*v;r.setXYZ(p,u*Math.sin(m)*b,f,g+d*Math.cos(m)*b);const M=1-t*Math.max(0,-v)*3;s.attributes.color.setXYZ(p,o.r*M,o.g*M,o.b*M)}s.computeVertexNormals();const a=s.attributes.normal,l=new C,c=new C;for(let h=0;h<r.count;h+=21)l.fromBufferAttribute(a,h).add(c.fromBufferAttribute(a,h+20)).normalize(),a.setXYZ(h,l.x,l.y,l.z),a.setXYZ(h+20,l.x,l.y,l.z);return s}function ev(){const n=we.headR,t=new ke(n,24,18),e=t.attributes.position;ie(t,Un);const i=t.attributes.color;for(let a=0;a<e.count;a++){const l=e.getX(a)/n,c=e.getY(a)/n,h=e.getZ(a)/n,f=Math.max(0,-c),u=Math.max(0,h),d=Math.exp(-(((Math.abs(l)-.327)/.247)**2+((c-.065)/.135)**2))*u,g=Math.exp(-(((Math.abs(l)-.45)/.264)**2+((c+.2)/.233)**2))*u,x=.888-.179*f,p=.035*Math.exp(-(((c+.42)/.145)**2))*u;e.setXYZ(a,l*n*x,n*(c*1.124-.043),n*(h*(h>0?.948:1.074)+f*f*.53-.087*d+.052*g+p));const m=.98-.26*d-.28*Math.pow(f,2);i.setXYZ(a,m,m-.105*g,m-.101*g)}t.computeVertexNormals();const s=[t],r=new ke(n,10,7);r.scale(.116,.26,.127),r.rotateX(-.45),r.translate(0,-.081*n,.952*n),s.push(ie(r,16771552));for(const a of[-1,1]){const l=new ke(n,9,7);l.scale(.119,.246,.123),l.rotateX(-.22),l.translate(a*n*.871,-.107*n,-.04*n);const c=new ke(n,7,5);c.scale(.084,.077,.086),c.translate(a*.084*n,-.226*n,.959*n),s.push(ie(l,16769236),ie(c,16242633))}const o=new Le(.057,.062,.112,12);return o.translate(0,-.123,-.016),s.push(ie(o,14206126)),Mn(s)}function nv(){const n=we.headR,t=[];for(const e of[-1,1]){const i=new ke(n,9,6);i.scale(.132,.047,.061),i.rotateY(.41*e),i.translate(.311*n*e,.021*n,.827*n);const s=new ke(n,8,6);s.scale(.057,.051,.039),s.translate(.306*n*e,.025*n,.875*n),t.push(ie(i,12564647),ie(s,2628891))}return Mn(t)}function iv(){const n=we.headR,t=[];for(const s of[-1,1]){const r=new ke(n,9,5);r.scale(.198,.038,.046),r.rotateZ(.067*s),r.rotateY(.411*s),r.translate(.338*n*s,.149*n,.857*n);const o=new ke(n,6,4);o.scale(.043,.019,.039),o.translate(.096*n*s,-.268*n,1.002*n),t.push(ie(r,5255974),ie(o,6503217))}const e=new ke(n,12,6);e.scale(.223,.058,.069),e.translate(0,-.487*n,.965*n);const i=new ke(n,10,5);return i.scale(.209,.023,.038),i.translate(0,-.472*n,1.004*n),t.push(ie(e,11892067),ie(i,5844776)),Mn(t)}function sv(){const n=we.headR,t=new ke(n,18,7,-.37,Math.PI+.74,0,Math.PI/2),e=t.attributes.position;for(let i=0;i<e.count;i++){const s=e.getY(i)/n,r=Math.max(0,e.getZ(i)/n),o=-.08-.48*r**3;e.setXYZ(i,e.getX(i)*(1-r*.25),n*(o*(1-s)-1.34*s),e.getZ(i)*.915+n*s*.465)}return t.scale(-1,1,1),t.computeVertexNormals(),ie(t,Un)}function rv(){const n=we.headR,t=[];for(const e of[-1,1]){const i=new ke(n,8,5);i.scale(.236,.084,.095),i.rotateZ(-.28*e),i.rotateY(.27*e),i.translate(e*.158*n,-n*.382,n*.958),t.push(ie(i,Un))}return Mn(t)}function ov(){const n=we.headR,t=new ke(n,20,9,0,Math.PI*2,0,Math.PI/2),e=t.attributes.position;for(let i=0;i<e.count;i++){const s=Math.acos(Math.min(1,e.getY(i)/n))/(Math.PI/2),r=Math.atan2(e.getX(i),e.getZ(i)),o=1.53-.59*Math.cos(r)+.085*Math.cos(5*r)+.045*Math.sin(11*r),a=n*Math.sin(s*o)*(1+.024*Math.sin(r*14+s));e.setXYZ(i,a*Math.sin(r)*.955,n*(Math.cos(s*o)*1.175-.025),a*Math.cos(r)*(Math.cos(r)<0?1.137:1.049))}return t.computeVertexNormals(),ie(t,Un)}function av(){const n=we.headR,t=new Le(n*1.02,n*1.12,n*.76,16);t.translate(0,n*.98,0);const e=new Le(n*1.56,n*1.56,n*.085,20);e.translate(0,n*.612,0);const i=new Le(n*1.12,n*1.14,n*.21,16);return i.translate(0,n*.75,0),Mn([ie(t,Un),ie(e,Un),ie(i,3221539)])}function lv(){const n=we.headR,t=zn([[.137,0,0,-.029],[.132,.043,.046,-.028],[.116,.079,.083,-.019],[.086,.099,.106,-.01],[.064,.106,.105],[.035,.101,.103]],.039),e=zn([[.067,.101,.1],[.062,.112,.111],[.052,.113,.112],[.035,.111,.11],[.029,.106,.105],[.031,n,n]],.018,14605269);return Mn([t,e])}function cv(){const n=we.headR,t=new ke(n,22,10),e=t.attributes.position;for(let s=0;s<e.count;s++){const r=e.getX(s)/n,o=e.getY(s)/n,a=e.getZ(s)/n,l=Math.max(0,o),c=Math.max(0,Math.abs(a)-.35)*2.2;e.setXYZ(s,r*n*.92,n*(.16+l*(.42+c)-Math.max(0,-o)*.22),a*n*1.62)}t.computeVertexNormals();const i=new ke(.03,8,6);return i.scale(1,.7,1),i.translate(0,.18*n,n*1.05),t.translate(0,.068,0),i.translate(0,.068,0),Mn([ie(t,1315085),ie(i,1781586)])}function hv(){const n=Mn([ie(new Le(.112,.103,.174,16).translate(0,.132,0),2170656),ie(new Le(.102,.103,.012,16).translate(0,.05,.047),1184532),ie(new ke(.028,8,5).scale(1,1.32,.25).translate(0,.123,.108),12162388),ie(new ke(.023,8,5).scale(1,1.8,1).translate(.088,.235,.02),15657182)]),t=[];for(const i of[-1,1])for(const s of[-1,1]){const r=new _n(.045,.55,.012,1,12,1);r.rotateZ(i*.54).translate(0,.15,0);const o=r.attributes.position;for(let a=0;a<o.count;a++){const l=o.getX(a),c=.156*Math.sqrt(1-(l/.213)**2);o.setZ(a,o.getZ(a)+s*(c+.005*i))}r.computeVertexNormals(),t.push(ie(r,15656920))}const e=Mn([ie(new _n(.055,.44,.093).translate(0,-.53,0),5845533),ie(new Le(.021,.035,.91,8).translate(0,.094,0),7553573),ie(new Le(.015,.02,1.04,8).translate(0,.174,.024),3618103),ie(new _n(.063,.024,.102).translate(0,-.71,0),11175243)]);return{shako:n,belts:Mn(t),musket:e}}function uv(){const n=we.headR,t=new Le(1.24*n,n,.68*n,18);t.translate(0,.936*n,0);const e=new Le(1.09*n,1.05*n,.35*n,18);e.translate(0,.59*n,0);const i=new ke(n,12,5);i.scale(.947,.065,.684),i.rotateX(.22),i.translate(0,.41*n,.789*n);const s=new Le(.142*n,.142*n,.055*n,8);return s.rotateX(Math.PI/2),s.translate(0,.744*n,1.1*n),Mn([ie(t,1516344),ie(e,1052433),ie(i,2038035),ie(s,15385963)])}function fv(){const n=[];for(const t of[-1,1]){const e=new _n(.109,.019,.076);e.translate(t*.155,we.torso+.04,0),n.push(ie(e,12290366));for(let i=0;i<5;i++){const s=new ke(.011,6,4);s.translate(t*(.061-i*.004),.32-i*.065,.139-i*.005),n.push(ie(s,15055461))}}return Mn(n)}function dv(){const n=we.neck,t=new ke(n*.5,8,6);t.translate(0,.006,.151);const e=new Eo(.043,.166,7);e.scale(1,1,.43),e.translate(0,-.076,.151);const i=new kn(.118,.025,6,15);return i.rotateX(Math.PI*.5),i.translate(0,.04,.008),Mn([ie(t,Un),ie(e,Un),ie(i,Un)])}function pv(){const n=zn([[.411,.073,.076],[.391,.124,.104,-.007],[.369,.194,.123,-.008],[.341,.224,.135],[.292,.218,.148,.003],[.24,.204,.148,.003],[.167,.182,.137,.004],[.108,.177,.133,.008],[.073,.184,.14,.009],[.052,.179,.135,.009],[.03,.185,.138,.007],[-.021,.173,.13],[-.045,.15,.109],[-.081,.107,.084],[-.11,0,0]]),t=zn([[.437,.07,.074],[.432,.089,.087],[.412,.094,.096],[.402,.092,.094],[.381,.124,.116]],.022,15131868),e=new Le(.005,.004,.317,5);return e.rotateX(.066),e.translate(0,.17,.145),Mn([n,t,ie(e,7630176)])}function mv(){const n=zn([[.191,0,0],[.178,.119,.094],[.148,.158,.121],[.119,.177,.137],[.063,.19,.146,-.011],[.012,.192,.148,-.015],[-.038,.171,.125,-.016],[-.062,.126,.09],[-.068,0,0]]),t=new kn(.175,.018,6,14);t.rotateX(Math.PI/2),t.scale(1,1,.77),t.translate(0,.14,0);const e=new _n(.035,.03,.015);return e.translate(0,.14,.14),ie(t,4864038),ie(e,9202478),Mn([n,t,e])}function gv(){return zn([[.052,0,0],[.039,.054,.063],[.011,.073,.087],[-.044,.08,.091],[-.103,.072,.081],[-.15,.071,.079,.005],[-.198,.063,.068],[-.221,.069,.073],[-.237,.061,.066],[-.27,.063,.069,-.006],[-.27-.036,.052,.053],[-.27-.057,0,0]],.034)}function _v(){return zn([[.052,0,0],[.033,.052,.055],[0,.062,.064],[-.042,.068,.071],[-.083,.064,.068,.005],[-.149,.053,.055],[-.176,.059,.058],[-.19,.051,.051],[-.25+.045,.057,.055],[-.25+.038,.047,.045],[-.25+.006,.045,.044],[-.25,.034,.032],[-.25,0,0]],.032)}function xh(n=!1){const t=new ke(1,12,9);t.scale(.037,.046,.021),t.translate(0,-.027,0);const e=[ie(t,Un)];for(let s=0;s<4;s++){const r=(s-1.5)*.017,o=[.033,.046,.052,.044][s],a=new Js(.009,n?.024:o,3,7);if(a.rotateX(n?1.27:.27+s*.043),a.translate(r,n?-.063:-.049-o/2,n?0:-.007),e.push(ie(a,16115935)),n){const l=new Js(.009,.021,2,7);l.translate(r,-.049,-.017),e.push(ie(l,Un))}}const i=new Js(.013,.033,3,8);return i.rotateZ(n?-.96:.47),i.translate(n?.021:.034,-.035,n?-.022:-.009),e.push(ie(i,Un)),Mn(e)}function xv(){return zn([[.066,0,0],[.035,.084,.106],[0,.101,.128,-.008],[-.085,.104,.124],[-.18,.099,.112,.009],[-.3,.084,.094,.013],[-.351,.093,.097],[-.376,.086,.092],[-.44,.088,.096,.006],[-.44-.052,.071,.075],[-.44-.083,0,0]],.033)}function vv(){return zn([[.065,0,0],[.04,.071,.078],[0,.088,.09],[-.048,.092,.094],[-.102,.086,.095,-.008],[-.164,.089,.101,-.013],[-.233,.077,.086,-.009],[-.264,.084,.089],[-.282,.074,.08],[-.44+.13,.078,.082],[-.44+.068,.055,.058]],.037)}function Mv(){return zn([[.131,.189,.152],[.072,.202,.168],[-.023,.211,.179],[-.137,.217,.185],[-.284,.236,.196],[-.413,.252,.209],[-.429,.25,.206]],.047)}function Sv(){const n=zn([[.144,.065,.073],[.145,.083,.09],[.134,.087,.093],[.122,.08,.086],[.058,.067,.076],[.032,.071,.081],[.016,.065,.082,.008],[-.007,.065,.114,.039],[-.022,.065,.14,.061],[-.048,.066,.146,.064]],.01),t=zn([[-.045,.066,.146,.064],[-.051,.07,.15,.064],[-.07,.068,.148,.064],[-.07,0,0,.064]],0,8746857);return Mn([n,t])}function yv(){return{head:ev(),faceDetail:iv(),eyes:nv(),hair:ov(),hat:av(),watchCap:lv(),serviceCap:uv(),bicorne:cv(),uniformTrim:fv(),scarf:dv(),beard:sv(),mustache:rv(),torso:pv(),hips:mv(),coatSkirt:Mv(),upperArm:gv(),lowerArm:_v(),hand:xh(),handGrip:xh(!0),upperLeg:xv(),lowerLeg:vv(),foot:Sv()}}const vh=new C(0,-1,0),Hs=new C,Vs=new C,$r=new C,fa=new C,Mh=new vn,Wu=new re;function jt(n,t,e,i,s){const r=t?n.shoulderR:n.shoulderL,o=t?n.elbowR:n.elbowL,a=t?n.wristR:n.wristL,l=we.upperArm,c=we.foreArm+.046;Hs.set(e,i,s).applyMatrix4(Wu).sub(r.position);const h=si.clamp(Hs.length(),.095,l+c-1e-4);Vs.copy(Hs).normalize();const f=(l*l+h*h-c*c)/(2*h),u=Math.sqrt(Math.max(0,l*l-f*f));$r.set(t?.53:-.53,-1,-.65),$r.addScaledVector(Vs,-$r.dot(Vs)).normalize(),fa.copy(Vs).multiplyScalar(f).addScaledVector($r,u),Hs.copy(Vs).multiplyScalar(h).sub(fa).normalize(),r.quaternion.setFromUnitVectors(vh,fa.normalize()),Mh.copy(r.quaternion).invert(),o.quaternion.setFromUnitVectors(vh,Hs.applyQuaternion(Mh)),a.rotation.set(0,0,0),r.updateMatrixWorld(!0)}function bv(n,t,e,i,s){const r=t.station?.activity,o=t.id*2.399963%(Math.PI*2),a=t.path?t.path.length===0:t.arrived??!0;if(t.pose!=="sleep"&&t.pose!=="climb"&&(a||r==="service"||r==="supply"||(t.fuel??0)>0)){if(Wu.copy(n.chest.matrixWorld).invert().multiply(n.root.matrixWorld),r==="reef"){const{drop:l,setback:c}=s.footrope,h=.5+.5*Math.sin(1.7*e+o);jt(n,!0,.162,l+.072,c),jt(n,!1,-.19-.12*h,l-.237+.3*h,c-.026)}else if(t.pose==="haul"&&r!=="steer"){const l=.5+.5*Math.sin(e*1.7+o);jt(n,!1,-.07,1.51-.51*l,.58-.28*l),jt(n,!0,.07,1.37-.51*l,.48-.28*l)}else if(t.pose==="walk"&&(t.fuel??0)>0)jt(n,!0,.33,.85,.06);else if(t.pose==="salute")jt(n,!0,.087,1.655,.099);else if(t.pose==="load"){const l=Math.max(0,Math.sin(e*1.9+o));jt(n,!0,.11,.98-.26*l,.46+.3*l),jt(n,!1,-.11,.98-.26*l,.46+.3*l)}else if(r==="dogs"&&s.feedingPanReach!==void 0){const{feedingPanReach:l}=s,c=Math.max(0,Math.sin(e*1.3+o));jt(n,!1,-.098,.075,l),jt(n,!0,.054,.087+.14*c,l+.15*c)}else if(r==="inspect"&&t.pose==="kneel")jt(n,!1,-.11,.56,.44),jt(n,!0,.18,.37,.58+.08*Math.sin(e*2.35+o));else if(r==="guard"||r==="inspect")jt(n,!0,-.035,1.082,-.217),jt(n,!1,.044,1.048,-.225);else if(r==="bell")jt(n,!1,.51*Math.sin(t.bellSwing??0)-.225,1.48-.51*Math.cos(t.bellSwing??0),.41);else if(r==="sextant")jt(n,!0,.145,1.479,.222),jt(n,!1,-.01,1.382,.39);else if(r==="chipLog")jt(n,!0,.128,1.314,.425),jt(n,!1,-.151,1.314,.425);else if(r==="steer"){const l=.052*Math.sin(e*.61+o);jt(n,!1,-.5*Math.cos(.65+l),1+.5*Math.sin(.65+l),.466),jt(n,!0,.5*Math.cos(.65-l),1+.5*Math.sin(.65-l),.466)}else if(r==="windlass"&&s.windlass){const l=mh(e,s.windlass),c=.55+.66*Math.cos(l),h=.63-.66*Math.sin(l);jt(n,!0,.137,c,h),jt(n,!1,-.137,c,h)}else if(r==="pump"&&s.pump){const l=mh(e,s.pump);for(const c of[!1,!0]){const h=c?.525:.355,f=-.06-(h-.3)*.09;jt(n,c,h*Math.cos(l)-f*Math.sin(l)-.44,1.2+h*Math.sin(l)+f*Math.cos(l),.465)}}else if(r==="observe"||r==="survey")jt(n,!0,.042,1.602,.204),jt(n,!1,.042,1.592,.466);else if(r==="service"||r==="supply")jt(n,!0,.14,1.196,.355),jt(n,!1,-.14,1.196,.355);else if(r==="teach")jt(n,!1,-.153,1.124,.328);else if(r==="drink"){const l=Math.max(0,Math.sin(e*.8+o));jt(n,!0,.19-.125*l,1.14+.41*l,.335-.18*l)}else if(r==="read"){const l=t.pose==="sit"?.963:1.129;jt(n,!1,-.155,l,.463),jt(n,!0,.155,l,.463)}else if(r==="fiddle"){const l=Mo(e);jt(n,!0,.167+l*.09,1.14-l*.021,.315+l*.016),jt(n,!1,-.19,1.105,.506+Math.sin(e*8.6)*.017)}else if(r==="listen")jt(n,!0,.082,.831+.025*Math.max(0,Mo(e)),.551),jt(n,!1,-.105,.837,.545);else if(r==="cook"){const l=e*2.4+o;jt(n,!0,.058+.069*Math.cos(l),1.365+Math.sin(2*l)*.035,.443+.07*Math.sin(l)),jt(n,!1,-.203,1.081,.435)}else if(r==="meal"){const l=tf(t)?Math.max(0,Math.sin(e*1.7+o)):0;jt(n,!0,.084-.061*l,.895+.224*l,.535-.249*l),jt(n,!1,-.14,.854,.562)}else if(r==="write"||r==="lesson"){const l=t.pose==="sit"?.852:1.076;jt(n,!0,.083+Math.sin(e*3.6+o)*.043,l,.507),jt(n,!1,-.134,l,.464)}else if(r==="play"){const l=Math.max(0,Math.sin(e*1.1+o));jt(n,!0,.073,.848+.064*l,.505+.219*l),jt(n,!1,-.14,.854,.55)}else if(r==="scrub"&&t.pose==="kneel")jt(n,!0,.18+.23*Math.sin(e*2.8+o),.138,.437);else if(r==="tend")jt(n,!0,.09,.926,.468+Math.sin(e*2.86+o)*.092);else if(r==="draw"){const l=.94+.1*Math.max(0,Math.sin(e*3.12+o));jt(n,!0,.15,l,.5),jt(n,!1,-.15,l,.5)}}i.left.set(0,-.046,0).applyMatrix4(n.wristL.matrixWorld),i.right.set(0,-.046,0).applyMatrix4(n.wristR.matrixWorld)}function wv(n){let t=n*2654435761>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Sh=[15185292,14261878,13077085,15779748,12155988,9067066,7029798],da=[2759698,4139546,7029795,9071162,12105912,1709330,8016432,14270602],yh=[1840143,2891026,3810582];function Je(n,t,e){const i=new kt(t),s={h:0,s:0,l:0};return i.getHSL(s),s.h=(s.h+(n()-.5)*e*.08+1)%1,s.s=si.clamp(s.s+(n()-.5)*e*.25,0,1),s.l=si.clamp(s.l+(n()-.5)*e*.18,.04,.96),i.setHSL(s.h,s.s,s.l),i}function Ev(n,t="arctic"){const e=wv(n.id*7919+13),i=Je(e,Sh[Math.floor(e()*Sh.length)],.6),r=n.id<20&&e()<.3?da[4]:da[Math.floor(e()*da.length)],o=Je(e,r,.6),a=Je(e,yh[Math.floor(e()*yh.length)],.5),l=[11156020,3100538,14274472,7024186][Math.floor(e()*4)],c=Je(e,l,.5);let h=new kt(16777215),f=h,u=new kt(16777215),d=new kt(2236962),g="wool",x=!1;switch(n.uniform){case"officer":h=Je(e,1385272,.45),f=h,u=t==="napoleonic"?Je(e,14209725,.22):Je(e,2437703,.4),d=Je(e,989736,.3),g=t==="napoleonic"?"bicorne":"service",x=!1;break;case"marine":h=Je(e,9182244,.4),f=h,u=t==="napoleonic"?Je(e,14209725,.22):Je(e,3422020,.35),d=Je(e,1184271,.25),g=t==="napoleonic"?"bicorne":"service",x=!1;break;case"sailor":h=Je(e,[14210244,3492704,14801343,8753555,13618368][n.id%5],.5),f=h,u=Je(e,1846338,.45),g=e()<.26?"round":"wool",d=Je(e,g==="round"?13085810:[3290952,7547174,3164257,6050124][n.id%4],.3),x=e()<.7;break;case"cook":h=Je(e,15131090,.4),f=i.clone(),u=Je(e,7038296,.4),d=Je(e,15525850,.2),x=e()<.3;break;default:h=Je(e,7031346,.5),f=h,u=Je(e,4868674,.4),d=Je(e,2761760,.3),x=e()<.4;break}const p=e();let m="none";n.uniform==="officer"?m=p<.3?"mustache":p<.5?"full":p<.68?"stubble":"none":n.uniform==="marine"?m=p<.55?"mustache":p<.65?"full":"none":p<.28?m="full":p<.52?m="stubble":p<.62&&(m="mustache");const v=.97+e()*.1,b=.93+e()*.16,M=(n.uniform==="officer"||n.uniform==="marine")&&e()<.8;return{skin:i,hair:o,coat:h,sleeve:f,trouser:u,hat:d,boot:a,scarf:c,headwear:g,hasScarf:x,beardStyle:m,hairScaleY:v,build:b,hasCoatSkirt:M}}function Tv(){const t=new Uint8Array(65536),e=Li(1852);for(let s=0;s<t.length;s+=4){const r=s/4,a=195+((r+Math.floor(r/128))%4<2?23:0)+37*e();t[s]=t[s+1]=t[s+2]=a,t[s+3]=255}const i=new Xi(t,128,128);return i.wrapS=i.wrapT=Gi,i.repeat.set(2,1),i.generateMipmaps=!0,i.minFilter=ni,i.magFilter=hn,i.needsUpdate=!0,i}const Av={steer:!0,splice:!0,scrub:!0,carpentry:!0,service:!0,pump:!0,windlass:!0,melt:!0,cook:!0,tend:!0,coal:!0,observe:!0,survey:!0,lead:!0,chipLog:!0,bell:!0,fiddle:!0,sextant:!0,signal:!0,draw:!0,supply:!0,drink:!0,meal:!0,read:!0,write:!0,lesson:!0,teach:!0},Rv=400;function Fe(n,t,e){const i=new wo(n,t,e);return i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,i}function bh(n){const t=n.clone().scale(-1,1,1),e=t.index.array;for(let i=0;i<e.length;i+=3){const s=e[i];e[i]=e[i+2],e[i+2]=s}return t}function kM(n,t,e,i){const s=new Qe;s.name="figures";const r=yv(),o=zx(),a=Array.from({length:n},()=>({left:new C,right:new C})),l=new de({vertexColors:!0,roughness:.65,metalness:0}),c=Tv(),h=new de({map:c,vertexColors:!0,roughness:.92}),f=new de({vertexColors:!0,roughness:.78,metalness:0}),u=new de({vertexColors:!0,roughness:.7,metalness:.05}),d=new de({map:c,vertexColors:!0,roughness:.85}),g=new de({vertexColors:!0,roughness:.55,metalness:.08}),x=Fe(r.head,l,n),p=Fe(r.faceDetail,l,n),m=Fe(r.eyes,l,n),v=new C(1,1,1),b=new C(.71,.76,.74),M=new kt(7367777),T=Fe(r.hair,f,n),E=Fe(r.hat,u,n),_=Fe(r.watchCap,u,n),w=Fe(r.serviceCap,u,n),L=Fe(r.bicorne,u,n),R=Fe(r.uniformTrim,u,n),U={round:E,wool:_,service:w,bicorne:L},B=Fe(r.scarf,d,n),X=Fe(r.beard,f,n),D=Fe(r.mustache,f,n),H=Fe(r.torso,h,n),K=Fe(r.hips,h,n),W=Fe(r.coatSkirt,h,n),ct=Fe(r.upperArm,h,n*2),Y=Fe(r.lowerArm,h,n*2),ot=Fe(r.hand,l,n),at=Fe(r.handGrip,l,n),It=Fe(bh(r.hand),l,n),Ht=Fe(bh(r.handGrip),l,n),j=Fe(r.upperLeg,h,n*2),St=Fe(r.lowerLeg,h,n*2),Ct=Fe(r.foot,g,n*2),zt=[E,_,w,L,R,X,D,B,W,ot,at,It,Ht],wt=e==="napoleonic"?hv():null,Gt=wt&&Fe(wt.shako,u,n),ve=wt&&Fe(wt.belts,h,n),Vt=wt&&Fe(wt.musket,u,n);Gt&&ve&&Vt&&zt.push(Gt,ve,Vt);const ee=[x,T,H,K];zt.push(p,m);const se=[ct,Y,j,St,Ct];s.add(...ee,...se,...zt);const rt=new qi(1.412,.538,20,14),xt=rt.attributes.position,gt=new Float32Array(xt.count*3),Pt=new kt(4610165),bt=new kt(14272929);for(let tt=0;tt<xt.count;tt++){const pt=xt.getX(tt),mt=-xt.getY(tt),Z=pt+.208,et=Math.abs(mt/.269)**4,I=.267+(Math.sin(pt*28+mt*4)*.011+Math.cos(mt*22+pt*6)*.008)-et*.205-.023*Math.max(0,pt),nt=1-.287*(Z/.93)**4;xt.setXYZ(tt,Z,I,mt*nt),(pt<-.53&&pt>-.67?bt:Pt).toArray(gt,tt*3)}rt.computeVertexNormals(),rt.setAttribute("color",new on(gt,3));const qt=Fe(rt,new de({vertexColors:!0,roughness:.94,side:gn}),n);s.add(qt);const Bt=new re,Zt=new kn(.42,.025,10,32);Zt.rotateX(Math.PI/2);const oe=new Eo(.07,.22,12);oe.rotateZ(Math.PI);const pe=new de({color:14266956,roughness:.3,metalness:.75,emissive:3811848,emissiveIntensity:.4}),O=new Be(Zt,pe),Ne=new Be(oe,pe),Jt=new Qe;Jt.add(O,Ne),Jt.visible=!1,s.add(Jt);const Se=new Map,dt=new re,Ue=new C,Dt=new C,Yt=new C,A=new C,S=new kt;new kt(1,1,1);function z(tt,pt,mt,Z){tt.setMatrixAt(pt,Z?dt.copy(mt.matrixWorld).scale(Z):mt.matrixWorld)}function ht(tt,pt,mt,Z,et){const vt=tt.length;for(const k of ee)k.count=vt;for(const k of se)k.count=vt*2;let I=0,nt=0,Q=0,P=!1,F=1.95;qt.count=0;for(const k of zt)k.count=0;for(let k=0;k<vt;k++){const J=tt[k];let it=Se.get(J.id);it||(it=Ev(J,e),Se.set(J.id,it)),Vx(o,J,pt),bv(o,J,pt,a[J.id],t);const $=J.id===mt||Ue.set(J.x,J.y,J.z).distanceToSquared(et)<=Rv,_t=J.pose==="sleep";if(_t){if(Bt.makeRotationY(J.yaw).setPosition(J.x,J.y,J.z),J.station?.hammock!==void 0){const me=Z[J.station.hammock].matrix;o.root.applyMatrix4(me),o.root.updateMatrixWorld(!0),Bt.premultiply(me)}qt.setMatrixAt(qt.count++,Bt)}if(z(x,k,o.head),$){z(p,p.count++,o.head);const me=(pt+J.id*2.394)%(3.23+J.id%9*.379);v.y=_t?.12:Math.min(1,.12+Math.abs(me-.105)*9),z(m,m.count++,o.head,v)}const Et=it.build*(e==="arctic"&&J.deck==="upper"?1.12:1);if(Dt.set(_t?.865*Et:Et,1,Et),z(H,k,o.spine,Dt),Dt.x=Et,z(K,k,o.hips,Dt),Yt.set(1,it.hairScaleY,1),z(T,k,o.head,Yt),J.deck!==void 0&&i.has(J.deck)){const me=Gt&&J.uniform==="marine"?Gt:U[it.headwear];(me===E||me===_)&&me.setColorAt(me.count,it.hat),z(me,me.count++,o.head),$&&it.hasCoatSkirt&&J.pose!=="kneel"&&(W.setColorAt(W.count,it.coat),z(W,W.count++,o.hips,Dt))}if(ve&&Vt&&J.uniform==="marine"&&(z(ve,ve.count++,o.spine,Dt),J.pose==="attention"&&(dt.makeRotationY(J.yaw).setPosition(a[J.id].right),Vt.setMatrixAt(Vt.count++,dt))),$&&(it.headwear==="service"||it.headwear==="bicorne")&&!_t&&z(R,R.count++,o.spine,Dt),$&&it.hasScarf&&J.pose!=="sleep"&&(B.setColorAt(B.count,it.scarf),z(B,B.count++,o.chest)),$&&(it.beardStyle==="full"||it.beardStyle==="stubble")){const me=it.beardStyle==="stubble";A.set(1,me?.88:1,me?.97:1.03),S.copy(it.hair),me&&S.lerp(it.skin,.39),X.setColorAt(X.count,S),z(X,X.count++,o.head,A)}$&&(it.beardStyle==="full"||it.beardStyle==="mustache")&&(D.setColorAt(D.count,it.hair),z(D,D.count++,o.head));const lt=k*2,Tt=k*2+1;z(ct,lt,o.shoulderL,Dt),z(ct,Tt,o.shoulderR,Dt),z(Y,lt,o.elbowL,Dt),z(Y,Tt,o.elbowR,Dt),z(j,lt,o.hipL,Dt),z(j,Tt,o.hipR,Dt),z(St,lt,o.kneeL,Dt),z(St,Tt,o.kneeR,Dt),z(Ct,lt,o.ankleL,_t?b:Dt),z(Ct,Tt,o.ankleR,_t?b:Dt);const Xt=J.station?.activity,Qt=J.pose==="climb"||J.pose==="haul"||J.pose==="load"||(Xt?Av[Xt]:!1),He=Qt?at:ot,Re=Qt?Ht:It;He.setColorAt(He.count,it.skin),Re.setColorAt(Re.count,it.skin),z(He,He.count++,o.wristL),z(Re,Re.count++,o.wristR),x.setColorAt(k,it.skin),T.setColorAt(k,it.hair),H.setColorAt(k,it.coat),K.setColorAt(k,it.trouser),S.copy(it.sleeve),ct.setColorAt(lt,S),ct.setColorAt(Tt,S),Y.setColorAt(lt,S),Y.setColorAt(Tt,S),j.setColorAt(lt,it.trouser),j.setColorAt(Tt,it.trouser),St.setColorAt(lt,it.trouser),St.setColorAt(Tt,it.trouser),Ct.setColorAt(lt,_t?M:it.boot),Ct.setColorAt(Tt,_t?M:it.boot),J.id===mt&&(I=J.x,nt=J.y,Q=J.z,F=J.pose==="sleep"?.62:J.pose==="sit"?1.53:1.95,P=!0)}for(const k of zt)k.count&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0));for(const k of ee)k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0);for(const k of se)k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0);qt.count&&(qt.instanceMatrix.needsUpdate=!0),Jt.visible=P,P&&(O.position.set(I,nt+.02,Q),O.rotation.y=pt*.6,Ne.position.set(I,nt+F,Q),Ne.rotation.y=pt*1.4)}return{root:s,update:ht,hands:a}}const Cv=[{offset:0,color:"#ffffffe0"},{offset:.49,color:"#ffffff85"},{offset:1,color:"#ffffff00"}];function Pv(n){return dr(128,128,t=>{const e=t.createRadialGradient(64,64,0,64,64,64);for(const{offset:i,color:s}of n)e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,128,128)})}function Lv(n){return new El(new wl({map:n,depthWrite:!1}))}function zM(n,t=16750882){return new El(new wl({map:n,depthWrite:!1,color:t,blending:er}))}class GM{root=new Qe;mount;flash;smoke=[];age=1/0;constructor(t,e=48){this.mount=t;const i=Pv(Cv);for(let s=0;s<e;s++){const r=Lv(i);this.smoke.push(r),this.root.add(r)}this.flash=new xo(16757845,0,12),this.flash.position.set(t.x,t.flashHeight,t.z),this.root.add(this.flash),this.root.visible=!1}start(){this.age=0,this.root.visible=!0}update(t){if(!this.root.visible)return;this.age+=t,this.flash.intensity=Math.max(0,1-this.age*3)*190;const{x:e,z:i,smokeHeight:s}=this.mount;for(const[r,o]of this.smoke.entries()){const a=Math.max(0,this.age-r%3*.072),l=1-Math.exp(-1.5*a),c=(r%3-1)*3;o.position.set(e+c+l*Math.cos(r*8.33)*1.3+a*.65,s+l*Math.sin(r*13.1)+a*.48,i+l*(2.1+Math.sin(r*5)*1.75)+a*.43),o.material.opacity=Math.max(0,.82-a*.135),o.material.color.set(a<.15?16761939:15198174),o.scale.setScalar(.94+l*1.48+a*.49)}this.age>6.4&&(this.root.visible=!1)}}function Dv(n,t){const e=n.currentTime,i=n.createBufferSource();i.buffer=t;const s=n.createBiquadFilter();s.frequency.setValueAtTime(4100,e),s.frequency.exponentialRampToValueAtTime(90,e+.36);const r=n.createGain();r.gain.setValueAtTime(.83,e),r.gain.exponentialRampToValueAtTime(1e-4,e+3),i.connect(s).connect(r).connect(n.destination),i.start(e),i.stop(e+3)}class HM{context;noise;surf;wind;rigging;seaFilter;fiddle=new Fx;nextCreak=0;nextSlap=0;nextSound=0;random=Li(1845);enabled=!1;async toggle(){if(!this.context){const t=this.context=new AudioContext,e=this.noise=t.createBuffer(1,t.sampleRate*5,t.sampleRate),i=e.getChannelData(0),s=Li(190);for(let u=0;u<i.length;u++)i[u]=s()*2-1;const r=t.createBufferSource();r.buffer=e,r.loop=!0;const o=this.seaFilter=t.createBiquadFilter();o.type="lowpass",o.frequency.value=520;const a=this.surf=t.createGain();a.gain.value=.115;const l=this.rigging=t.createBiquadFilter();l.type="bandpass",l.Q.value=3.2;const c=this.wind=t.createGain();c.gain.value=0,r.connect(l).connect(c).connect(t.destination);const h=t.createOscillator();h.frequency.value=.149;const f=t.createGain();f.gain.value=260,h.connect(f).connect(o.frequency),h.start(),r.connect(o).connect(a).connect(t.destination),r.start()}this.enabled?await this.context.suspend():await this.context.resume(),this.enabled=!this.enabled}knock(t,e,i,s=0){const r=this.context,o=r.currentTime+s,a=r.createBufferSource();a.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=2.15;const c=r.createGain();c.gain.setValueAtTime(1e-5,o),c.gain.exponentialRampToValueAtTime(i,o+e*.095),c.gain.exponentialRampToValueAtTime(1e-5,o+e),a.connect(l).connect(c).connect(r.destination),a.start(o,this.random()*2),a.stop(o+e)}creak(t){const e=this.context,i=e.currentTime,s=e.createOscillator(),r=e.createGain(),o=88+this.random()*84;s.type="triangle",s.frequency.setValueAtTime(o,i);for(let a=1;a<=13;a++)s.frequency.linearRampToValueAtTime(o*(1+.29*Math.sin(a*.225)+this.random()*.072),i+a*.054),r.gain.linearRampToValueAtTime(t*Math.sin(Math.PI*a/14)*(.45+.55*this.random()),i+a*.054);r.gain.setValueAtTime(0,i),r.gain.exponentialRampToValueAtTime(1e-5,i+.81),s.connect(r).connect(e.destination),s.start(i),s.stop(i+.83)}ambience(t,e,i,s,r){const o=this.context;this.fiddle.play(o,r&&!i);const a=o.currentTime;if(s&&(this.knock(175,.24,.49),this.knock(1120,.125,.051,.052)),a<this.nextSound)return;this.nextSound=a+.145;const l=Math.min(1,t.apparentWind/24);this.seaFilter.frequency.setTargetAtTime(e?176:405+t.speed*47,a,.15),this.rigging.frequency.setTargetAtTime(248+l*621+Math.sin(a*.882)*46,a,.28),this.wind.gain.setTargetAtTime(i?0:(e?.034:.193)*l,a,.32),this.surf.gain.setTargetAtTime(i?0:(e?.054:.121)*(.34+t.swell),a,.23),!i&&(a>this.nextCreak&&(this.nextCreak=a+2.8+this.random()*9/(.68+t.swell),this.creak(e?.025:.012)),a>this.nextSlap&&(this.nextSlap=a+1.24+this.random()*3,this.knock(e?208:520,1.58,(e?.052:.15)*t.swell),t.ice>.56&&this.random()>.56&&this.knock(807,.48,.096,.28)))}pipe(){if(!this.enabled||!this.context)return;const t=this.context,e=t.currentTime,i=t.createOscillator(),s=t.createGain();i.frequency.setValueAtTime(1396,e),i.frequency.exponentialRampToValueAtTime(2650,e+.16),i.frequency.exponentialRampToValueAtTime(2420,e+.46),i.frequency.exponentialRampToValueAtTime(1490,e+.75),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.025,e+.065),s.gain.exponentialRampToValueAtTime(1e-4,e+.82),i.connect(s).connect(t.destination),i.start(e),i.stop(e+.83)}bells(t){if(!this.enabled||!this.context)return;const e=this.context;for(let i=0;i<t;i++)for(const s of[601,901,1447,2167]){const r=e.currentTime+Zu(i),o=e.createOscillator();o.frequency.value=s;const a=e.createGain();a.gain.setValueAtTime(58/s,r),a.gain.exponentialRampToValueAtTime(1e-4,r+1.9),o.connect(a).connect(e.destination),o.start(r),o.stop(r+2)}}salute(){!this.enabled||!this.context||!this.noise||Dv(this.context,this.noise)}}function Iv(n){const i=new Uint8Array(131072),s=Li(n);for(let o=0;o<128;o++){const a=.75+s()*.235;for(let l=0;l<256;l++){const c=3*Math.sin(l*.044+o*.11)+6*Math.cos(l*.019+o*.024),h=Math.min(1,a+.074*Math.sin((o+c)*.73)+.047*s()),f=(o*256+l)*4;i[f]=255*h,i[f+1]=255*h**1.12,i[f+2]=255*h**1.33,i[f+3]=255}}const r=new Xi(i,256,128);return r.magFilter=hn,r.minFilter=ni,r.generateMipmaps=!0,r.wrapS=r.wrapT=Gi,r.anisotropy=4,r.needsUpdate=!0,r}const pa=Iv(1850),st={oak:new de({map:pa,color:9790778,roughness:.82,metalness:.02}),deal:new de({map:pa,color:13744012,roughness:.86,metalness:.02}),walnut:new de({map:pa,color:5518624,roughness:.55,metalness:.05}),paintBuff:new de({color:14931886,roughness:.9}),paintGreen:new de({color:4020546,roughness:.85}),paintWhite:new de({color:15525071,roughness:.85}),ironDark:new de({color:3883333,roughness:.55,metalness:.29}),ironStove:new de({color:2630954,roughness:.4,metalness:.32}),brass:new de({color:13475662,roughness:.28,metalness:.35}),copper:new de({color:11759933,roughness:.32,metalness:.28}),canvas:new de({color:13944476,roughness:.95,side:gn}),rope:new de({color:11506274,roughness:.92}),mattress:new de({color:15130050,roughness:.9}),blanketRed:new de({color:8991536,roughness:.88}),blanketBlue:new de({color:2767712,roughness:.88}),coal:new de({color:1513242,roughness:1}),sack:new de({color:11834207,roughness:.95}),glass:new de({color:12572646,roughness:.12,metalness:.05,transparent:!0,opacity:.5}),lanternGlow:new de({color:16768918,emissive:16751150,emissiveIntensity:2.4,roughness:.4}),felt:new de({color:2902583,roughness:.95})};function Nv(n,t,e){const i=new Xi(n,t,e,ur);return i.channel=1,i.magFilter=i.minFilter=hn,i.needsUpdate=!0,i}class wh extends Qe{obstacles=[];lamps=[];pixels;shade;floor;texelsPerMetre;halfSpan;shadowWidth;shadowHeight;exclude;constructor({floor:t,textureSpan:e,texelsPerMetre:i=24,exclude:s}){super(),this.floor=t,this.texelsPerMetre=i,this.halfSpan=[e[0]/2,e[1]/2],this.shadowWidth=Math.round(e[0]*i),this.shadowHeight=Math.round(e[1]*i),this.exclude=s,this.pixels=new Uint8Array(this.shadowWidth*this.shadowHeight).fill(255),this.shade=Nv(this.pixels,this.shadowWidth,this.shadowHeight)}shadeDeck({min:t,max:e}){const i=this.floor,s=Math.max(0,t.y-i);if(s>.82||e.y<i+.02)return;const r=.21+s*.39,o=.78/(1+s*4),a=this.pixels,l=this.texelsPerMetre,[c,h]=this.halfSpan,f=Math.max(0,Math.floor((t.x-r+c)*l)),u=Math.min(this.shadowWidth,Math.ceil((e.x+r+c)*l)),d=Math.max(0,Math.floor((t.z-r+h)*l)),g=Math.min(this.shadowHeight,Math.ceil((e.z+r+h)*l));for(let x=d;x<g;x++){const p=(x+.5)/l-h,m=Math.max(t.z-p,0,p-e.z);for(let v=f;v<u;v++){const b=(v+.5)/l-c,M=Math.max(t.x-b,0,b-e.x),T=Math.max(0,1-Math.sqrt(M*M+m*m)/r),E=x*this.shadowWidth+v;a[E]=Math.min(a[E],255*(1-o*T*T))}}}addObstacle(t,e=!0){t.computeBoundingBox();const i=t.boundingBox,s=this.floor;e&&this.shadeDeck(i),!(i.max.y<s+.65||i.min.y>s+1.68)&&(i.max.y-i.min.y<.12&&i.max.x-i.min.x<.38&&i.max.z-i.min.z<.38||this.obstacles.push(i.expandByScalar(.12)))}markSeating(t){this.obstacles.push(...t)}clearAt(t,e){if(this.exclude?.(t,e))return!1;for(const{min:i,max:s}of this.obstacles)if(t>=i.x&&t<=s.x&&e>=i.z&&e<=s.z)return!1;return!0}}class VM{chairs=[];lamps=[];bins=new Map;push(t,e){let i=this.bins.get(e);i||(i=[],this.bins.set(e,i)),i.push(t)}build(t){t instanceof wh&&(t.lamps.push(...this.lamps),t.markSeating(this.chairs));for(const[e,i]of this.bins){if(t instanceof wh)for(const o of i)t.addObstacle(o);const s=Ps(i,!1);if(!s)continue;const r=new Be(s,e);r.castShadow=!0,r.receiveShadow=!0,t.add(r);for(const o of i)o.dispose()}}}function Xu(n,t,e,i,s=0){return s&&n.rotateY(s),n.translate(t,e,i),n}function Wt(n,t,e,i,s,r,o,a,l=0){n.push(Xu(new _n(e,i,s),r,o+i/2,a,l),t)}function Ae(n,t,e,i,s,r,o,a,l=14){n.push(Xu(new Le(e,i,s,l),r,o+s/2,a),t)}function ri(n,t,e,i,s,r,o,a,l=10){const c=new Le(e,e,i,l);a==="x"?c.rotateZ(Math.PI/2):c.rotateX(Math.PI/2),c.translate(s,r,o),n.push(c,t)}function bs(n,t,e,i,s,r,o,a="y"){const l=new kn(e,i,8,18);a==="x"?l.rotateY(Math.PI/2):l.rotateX(Math.PI/2),l.translate(s,r,o),n.push(l,t)}function tr(n,t,e,i,s,r,o=1){const a=new ke(e,10,8);a.scale(1,o,1),a.translate(i,s,r),n.push(a,t)}function WM(n,t,e){const i=new qi(1.8,.55,16,10),s=i.getAttribute("position");for(let r=0;r<s.count;r++){const o=s.getX(r),a=o/.9,l=s.getY(r)/.275,c=.307-.142*a**4,h=.145*a*a+(.279-.082*a*a)*Math.abs(l)**3+.006*Math.cos(a*28+l*4);s.setXYZ(r,n+o,t+h,e-l*c)}return i.computeVertexNormals(),i}function XM(n,t,e,i,s,r,o,a){Wt(n,st.deal,i,.3,s,t,r,e,o),Wt(n,st.mattress,i-.08,.1,s-.08,t,r+.3,e,o);const l=o?0:-i/2+.18,c=o?-i/2+.18:0;Wt(n,st.mattress,.26,.09,s-.14,t+l,r+.41,e+c,o),Wt(n,a,i*.55,.09,s-.1,t-l*.6,r+.41,e-c*.6,o)}function qM(n,t,e,i){Wt(n,st.walnut,.7,.75,.46,t,i,e),Wt(n,st.oak,.8,.05,.52,t,i+.75,e),Wt(n,st.brass,.12,.04,.03,t,i+.8,e+.2),Ae(n,st.oak,.18,.18,.05,t+.55,i+.42,e),Ae(n,st.walnut,.03,.03,.42,t+.55,i,e)}function YM(n,t,e,i){const s=[st.oak,st.walnut,st.paintGreen,st.oak,st.deal][Math.floor(Math.abs(t*17+e*7))%5];Wt(n,s,.6,.38,.38,t,i,e);for(const r of[-1,1]){ri(n,st.rope,.013,.218,t+r*.314,i+.205,e,"z",6);for(const o of[-1,1])Wt(n,st.brass,.047,.052,.046,t+r*.286,i+.012,e+o*.174)}Wt(n,st.walnut,.64,.05,.4,t,i+.38,e);for(const r of[-1,1])Wt(n,st.ironDark,.037,.012,.414,t+r*.19,i+.43,e),Wt(n,st.ironDark,.037,.43,.011,t+r*.19,i,e-Math.sign(e)*.193),Wt(n,st.rope,.022,.029,.19,t+r*.315,i+.23,e);Wt(n,st.brass,.065,.1,.02,t,i+.28,e-Math.sign(e)*.2)}function Uv(n,t,e,i,s,r,o,a=0){if(Wt(n,st.deal,t,e,i,s,r,o),a>0){const l=e*.82/a;for(let c=0;c<a;c++){const h=r+e*.09+l*(c+.5);Wt(n,st.walnut,t*.86,l*.82,.018,s,h,o+i/2),Wt(n,st.brass,.1,.014,.016,s,h,o+i/2+.01)}}else Wt(n,st.walnut,t*.9,e*.35,.02,s,r+e*.6,o+i/2),Wt(n,st.brass,.04,.04,.02,s,r+e*.55,o+i/2+.01)}function ZM(n,t,e,i){for(const r of[-1,1])for(const o of[-1,1])Ae(n,st.walnut,.018,.022,.43,t+r*.17,e,i+o*.17,8);Ae(n,st.oak,.22,.2,.04,t,e+.43,i,12),Wt(n,st.canvas,.38,.03,.38,t,e+.45,i)}function KM(n,t,e,i,s=0){const r=Math.cos(s),o=Math.sin(s),a=(h,f)=>[t+h*r+f*o,e-h*o+f*r];for(const h of[-.17,.17])for(const f of[-.17,.17]){const[u,d]=a(h,f);Ae(n,st.walnut,.017,.021,.46,u,i,d,8)}Wt(n,st.oak,.4,.035,.4,t,i+.46,e,s),Wt(n,st.canvas,.36,.02,.36,t,i+.49,e,s);const[l,c]=a(0,.19);Wt(n,st.walnut,.38,.42,.03,l,i+.46,c,s)}function $M(n,t,e,i){Uv(n,1.2,.74,.3,t,e,i,3),Wt(n,st.oak,1.24,.03,.34,t,e+.74,i);for(const s of[-.42,-.14,.14])Ae(n,st.glass,.035,.05,.14,t+s,e+.77,i-.06,10),Ae(n,st.walnut,.012,.012,.03,t+s,e+.91,i-.06,8);for(const s of[.3,.42])Ae(n,st.glass,.028,.032,.06,t+s,e+.77,i+.07,8)}function JM(n,t,e,i,s=!1){Wt(n,st.oak,.5,.46,.42,t,i,e),bs(n,st.walnut,.145,.032,t,i+.475,e);const r=.5;Ae(n,st.ironDark,.06,.07,r,t,i-r,e,10),Wt(n,st.oak,.46,.035,.1,t,i+.46,e-.2),s&&(ri(n,st.brass,.012,.7,t,i+1.5,e+.25,"x"),Wt(n,st.canvas,.66,.9,.018,t,i+1.05,e+.25))}function QM(n,t,e,i){Ae(n,st.oak,.14,.095,.091,t,e,i,16),bs(n,st.deal,.137,.008,t,e+.09,i),Ae(n,st.walnut,.131,.13,.003,t,e+.091,i,16);for(let s=0;s<4;s++)Ae(n,st.ironDark,.075,.068,.012,t+.22,e+s*.012,i-.09,12);for(const s of[-.21,-.087])Ae(n,st.ironDark,.046,.046,.088,t+s,e,i+.157),bs(n,st.deal,.044,.003,t+s,e+.089,i+.157),bs(n,st.ironDark,.023,.005,t+s,e+.046,i+.21,"x")}function jM(n,t,e,i){for(let s=0;s<2;s++)for(let r=0;r<3;r++)Ae(n,st.ironDark,.07,.07,.11,t+(r-1)*.15,e+s*.11,i,10)}function t1(n,t,e,i,s){Wt(n,st.oak,e-t,.05,.1,(t+e)/2,s,i)}function e1(n,t,e,i){const s=(r,o,a,l)=>{for(const c of[-1,1]){const h=o+c*l*.5;Wt(n,st.ironDark,a*.92,.012,.045,r,i,h),Wt(n,st.oak,a*.92,.055,.04,r,i+.012,h)}for(let c=0;c<5;c++){const h=r-a*.4+a*.8*c/4;Wt(n,st.deal,.035,.03,l+.05,h,i+.067,o)}};s(t,e-.32,2.2,.46),s(t-.1,e+.34,1.5,.4),ri(n,st.canvas,.14,1.1,t+.6,i+.237,e,"z");for(const r of[-1,0,1]){const o=new kn(.145,.013,6,16);o.translate(t+.6,i+.237,e+r*.3),n.push(o,st.rope)}for(let r=0;r<4;r++)bs(n,st.rope,.1-r*.015,.016,t-1,i+.02+r*.018,e,"y")}function n1(n,t){const s=new Qe;s.name="helm-wheel",s.position.set(n,t,0);const r=new kn(.5,.045,8,18);r.rotateY(Math.PI/2);const o=[r];for(let h=0;h<8;h++){const f=h/8*Math.PI*2,u=(.1+.5)/2,d=new Le(.022,.022,.5-.1,6);d.rotateX(f),d.translate(0,Math.cos(f)*u,Math.sin(f)*u),o.push(d)}for(let h=0;h<4;h++){const f=h/4*Math.PI*2+Math.PI/8,u=.5+.06,d=new Le(.02,.02,.12,6);d.rotateX(f),d.translate(0,Math.cos(f)*u,Math.sin(f)*u),o.push(d)}const a=new Be(Ps(o,!1),st.walnut);a.castShadow=!0,a.receiveShadow=!0,s.add(a);for(const h of o)h.dispose();const l=new Le(.1,.1,.16,10);l.rotateZ(Math.PI/2);const c=new Be(l,st.brass);return c.castShadow=!0,c.receiveShadow=!0,s.add(c),s}function i1(n,t,e,i,s=.26,r=.6){const o=s*.865;Ae(n,st.oak,s,o,r*.5,t,e,i,14),Ae(n,st.oak,o,s,r*.5,t,e+r*.5,i,14);for(const a of[.058,.26,.74,.942]){const l=s*(1.024-.274*Math.abs(a-.5));Ae(n,st.ironDark,l,l,r*.041,t,e+r*(a-.02),i,14)}Ae(n,st.deal,o*.9,o*.9,.006,t,e+r,i,14),Ae(n,st.walnut,s*.116,s*.116,.009,t+s*.43,e+r+.006,i,8);for(const a of[-1,1])Wt(n,st.oak,s*1.32,.003,.008,t,e+r+.007,i+a*.312*s)}function s1(n,t,e,i,s=.4){Wt(n,st.sack,s,s,s,t,e,i);for(const r of[-1,1]){const o=t+r*s*.32;Wt(n,st.walnut,.033,.012,s*1.02,o,e+s,i);for(const a of[-1,1])Wt(n,st.walnut,.033,s,.014,o,e,i+a*s*.5)}}function r1(n,t,e,i){tr(n,st.sack,.3,t,e+.2,i,.75),tr(n,st.sack,.26,t+.3,e+.17,i+.12,.7),tr(n,st.sack,.24,t-.05,e+.18,i-.3,.68)}function Ov(n,t,e,i,s=()=>0){n.lamps.push(new C(t,e+.145,i)),Ae(n,st.brass,.03,.05,.05,t,e,i,8);for(const r of[-1,1])for(const o of[-1,1])Wt(n,st.ironDark,.012,.2,.012,t+r*.054,e+.05,i+o*.054);if(Wt(n,st.lanternGlow,.1,.19,.1,t,e+.05,i),Ae(n,st.brass,.04,.03,.05,t,e+.25,i,8),bs(n,st.brass,.05,.012,t,e+.32,i),e<0){const r=s(e);Ae(n,st.ironDark,.009,.009,r-e-.318,t,e+.318,i,6)}}function Eh(n,t,e,i,s,r,o=st.paintBuff){const a=Math.abs(i-e);Wt(n,o,.07,r,a,t,s,(e+i)/2),Wt(n,st.walnut,.09,.06,a,t,s,(e+i)/2);const l=(e+i)/2,c=Math.max(1,Math.round(a/.55));for(let h=0;h<=c;h++){const f=l+(a-.044)*(h/c-.5);Wt(n,o,.093,r,.042,t,s,f)}Wt(n,o,.099,.063,a,t,s+.67,l),Wt(n,st.walnut,.114,.066,a,t,s+r-.047,l)}function o1(n,t,e,i,s,r,o=st.paintBuff){e>r+.1&&(Eh(n,t,r,e,i,s,o),Eh(n,t,-e,-r,i,s,o)),Wt(n,st.walnut,.1,.08,r*2,t,i+s,0)}function a1(n,t,e,i,s){Wt(n,st.deal,e,.06,.78,t,i+.74,0),n.chairs.push(new Ii(new C(t-e/2-.05,i,-s-.19),new C(t+e/2+.05,i+.49,s+.19)));for(const r of[.3,-.3])Ae(n,st.walnut,.03,.03,.74,t-e/2+.15,i,r),Ae(n,st.walnut,.03,.03,.74,t+e/2-.15,i,r);for(const r of[1,-1]){const o=r*s;Wt(n,st.oak,e,.05,.28,t,i+.44,o),Ae(n,st.walnut,.025,.025,.44,t-e/2+.2,i,o),Ae(n,st.walnut,.025,.025,.44,t+e/2-.2,i,o)}}function l1(n,t,e,i,s){const r=e+(t%2?.58:-.58),o=[st.blanketRed,st.felt,st.blanketBlue,st.canvas][t%4];if(t%3!==0){const a=new ke(1,10,7);a.scale(.205,.235,.151),a.translate(r,i+.214,s),n.push(a,t%2?st.canvas:st.sack),Ae(n,st.canvas,.099,.056,.086,r,i+.416,s,8),Ae(n,st.walnut,.076,.083,.024,r,i+.422,s,8)}else for(const a of[-1,1])Wt(n,st.walnut,.23,.079,.1,r,i,s+a*.068),Ae(n,st.walnut,.065,.045,.182,r-.053,i+.047,s+a*.068,8);if(t%5===0)for(let a=0;a<2;a++)Wt(n,o,.35,.063,.283,e,i+.443+.064*a,s,.04*a);else if(t%4===0){ri(n,o,.096,.391,e,i+.536,s,"x");for(const a of[-1,1])ri(n,st.rope,.1,.018,e+a*.12,i+.536,s,"x")}else t%4===1&&(Wt(n,st.felt,.212,.039,.142,e,i+.434,s,.11),Wt(n,st.mattress,.209,.03,.142,e+.005,i+.438,s,.11))}function c1(n,t,e,i,s){Wt(n,st.paintWhite,i,.22,s,t,0,e),Wt(n,st.glass,i-.14,.03,s-.14,t,.22,e);for(const r of[-i/2+.1,0,i/2-.1])Wt(n,st.walnut,.03,.05,s-.1,t+r,.21,e)}function h1(n,t,e,i,s,r){Wt(n,st.paintWhite,i,r,s,t,0,e),Wt(n,st.walnut,i-.06,r-.06,s-.06,t,.03,e),Wt(n,st.glass,i-.1,r*.4,.02,t-i/2+.03,r*.45,e),Wt(n,st.walnut,.24,.045,.18,t-i/2-.082,r*.7-.045,e),Ov(n,t-i/2-.1,r*.7,e)}function ma(n,t,e,i){const s=new cu(e);n.push(new Ll(s,e.length,i,6),t)}function Fv(n,t,e,i,s){for(const r of[-1,1]){for(const[o,a,l,c]of[[1.121,1,st.walnut,.038],[1.015,.923,st.paintGreen,.048],[.838,.788,st.deal,.018]]){const h=[];for(let f=0;f<=s;f++){const u=2*f/s-1,d=.66*Math.pow(1-u*u,.74);h.push(new C(t+u*i/2,o+u*u*.22,e+d*a*r))}ma(n,l,h,c)}for(const o of[-.55,-.21,.19,.54]){const a=t+o*i/2,l=.66*Math.pow(1-o*o,.74),c=1.12+o*o*.22;for(const h of[-1,1])Ae(n,st.walnut,.019,.021,.105,a+h*.052,c,e+l*r,8)}for(const o of[.104,.174]){const a=e+r*o;ri(n,st.deal,.021,i*.568,t-.19*r,1.056,a,"x",8),ri(n,st.walnut,.027,.229,t-.099*r,1.056,a,"x",8),Wt(n,st.oak,i*.16,.08,.026,t+r*(i*.349-.19),1.021,a)}}for(const r of[-.112,0,.112])Wt(n,st.deal,i*.59,.051,.105,t,.665,e+r);for(let r=2;r<s-1;r+=2){const o=2*r/s-1,a=t+o*i/2,l=.656*Math.pow(1-o*o,.74),c=o*o*.22,h=[[-1,1.119],[-.66,.696],[0,.538],[.66,.696],[1,1.119]].map(([f,u])=>new C(a,u+c,e+l*f));ma(n,st.oak,h,.022)}for(const r of[-1,1]){const o=t+r*i*.33;tr(n,st.walnut,.071,o,1.29,e,1.27);for(const a of[-1,1])Ae(n,st.rope,.015,.015,.67,o+a*.044,1.269,e,6),ma(n,st.rope,[new C(o,1.24,e),new C(o,1.137,e+.14*a),new C(o,1.002,e+.303*a)],.018)}}function u1(n,t,e,i,s){for(const r of[-1,1]){const o=r*e,a=18;Fv(n,t,o,i,a);const l=[],c=[];for(let f=0;f<=a;f++){const u=2*f/a-1,d=t+u*i/2,g=.66*Math.pow(1-u*u,.74),x=u*u*.22;if(l.push(d,1.12+x,o-g,d,.69+x,o-g*.68,d,.52+x,o,d,.69+x,o+g*.68,d,1.12+x,o+g),f>0)for(let p=0;p<4;p++){const m=f*5+p;c.push(m-5,m,m+1,m-5,m+1,m-4)}f>1&&f<17&&f%3===0&&Wt(n,st.oak,.18,.065,g*1.85,d,.96,o)}const h=new Ee;h.setAttribute("position",new $t(l,3)),h.setAttribute("uv",new $t(new Float32Array(l.length/3*2),2)),h.setIndex(c),h.computeVertexNormals(),st.paintWhite.side=gn,n.push(h,st.paintWhite),ri(n,st.walnut,.052,i*.78,t,.58,o,"x");for(const f of[-1,1]){const u=t+i*.33*f,d=r*(s(u,0)-.25);Ae(n,st.ironDark,.05,.07,2.08,u,0,d),ri(n,st.ironDark,.057,Math.abs(o-d)+.12,u,2.04,(o+d)/2,"z"),ri(n,st.ironDark,.043,.218,u,1.94,o,"x"),tr(n,st.oak,.088,u,1.9,o,1.25)}}}const Bv=8,ga=2e6,kv=32*1024*1024,Th=256,zv=32767;function Jr(n){return n<=zv?new Int16Array(n):new Int32Array(n)}function Gv(n,t){const[e,i]=n;let s=0;for(let r=0;r<=Th;r++)s=Math.max(s,t(e+(i-e)*r/Th));return s}function Hv(n){const t=Math.max(Math.abs(n.extent[0]),Math.abs(n.extent[1])),e=Gv(n.extent,n.halfWidth)+.5,i=Math.max(2*t,1e-6)*Math.max(2*e,1e-6),s=n.resolution??Bv;let r=Math.min(s,Math.sqrt(ga/i));for(;;){const o=2*Math.ceil(t*r)+3,a=2*Math.ceil(e*r)+3;if(o*a<=ga)return{resolution:r,columns:o,rows:a};r*=.99*Math.sqrt(ga/(o*a))}}class f1{columns;rows;resolution;count;steps;cardinal;aisle;queue;routes=new Map;edges;height;constructor(t,e){const{resolution:i,columns:s,rows:r}=Hv(t),o=r*s;this.columns=s,this.rows=r,this.resolution=i,this.count=o,this.steps=[-1,1,-s,s,-s-1,s-1,-s+1,s+1],this.cardinal=this.steps.slice(0,4),this.aisle=Jr(o),this.queue=Jr(o),this.edges=new Uint8Array(o),this.height=t.level;const[a,l]=t.extent,c=new Uint8Array(o);for(let x=0;x<o;x++){const p=this.xOf(x),m=this.zOf(x);p<a||p>l||Math.abs(m)>t.halfWidth(p)||e.clearAt(p,m)&&(c[x]=1)}const h=Jr(o);let f=0,u=0,d=0;for(let x=0;x<o;x++){if(!c[x]||h[x])continue;h[x]=++f,this.queue[0]=x;let p=1;for(let m=0;m<p;m++){const v=this.queue[m];for(const b of this.cardinal){const M=v+b;!c[M]||h[M]||(this.queue[p++]=M,h[M]=f)}}p>d&&(d=p,u=f)}if(!d)throw new Error("No open passage on deck");let g=0;this.aisle.fill(-1);for(let x=0;x<o;x++)if(h[x]===u){this.aisle[x]=x,this.queue[g++]=x;for(let p=0;p<this.steps.length;p++){const m=this.steps[p];if(h[x+m]===u){if(p>=4){const v=m>0?s:-s;if(h[x+v]!==u||h[x+m-v]!==u)continue}this.edges[x]|=1<<p}}}for(let x=0;x<g;x++){const p=this.queue[x];for(const m of this.cardinal){const v=p+m;Math.abs(m)===1&&Math.floor(p/s)!==Math.floor(v/s)||this.aisle[v]===-1&&(this.aisle[v]=this.aisle[p],this.queue[g++]=v)}}}index(t,e){const i=Math.round(t*this.resolution)+(this.columns-1)/2,s=Math.round(e*this.resolution)+(this.rows-1)/2;return Math.max(0,Math.min(this.columns-1,i))+this.columns*Math.max(0,Math.min(this.rows-1,s))}xOf(t){return(t%this.columns-(this.columns-1)*.5)/this.resolution}zOf(t){return(Math.floor(t/this.columns)-(this.rows-1)*.5)/this.resolution}landing(t,e){const i=this.aisle[this.index(t,e)];return[this.xOf(i),this.height,this.zOf(i)]}toStation(t){const e=this.routes.get(t);if(e)return e;const i=this.routes.entries().next().value;let s;i&&(this.routes.size+1)*i[1].byteLength>kv?(this.routes.delete(i[0]),s=i[1].fill(0)):s=Jr(this.count),this.queue[0]=t,s[t]=t;let r=1;for(let o=0;o<r;o++){const a=this.queue[o],l=this.edges[a];for(let c=0;c<this.steps.length;c++){if(!(l&1<<c))continue;const h=a+this.steps[c];s[h]||(s[h]=a,this.queue[r++]=h)}}return this.routes.set(t,s),s}visible(t,e){const i=e%this.columns-t%this.columns,s=Math.floor(e/this.columns)-Math.floor(t/this.columns),r=Math.sign(i),o=Math.sign(s)*this.columns,a=Math.abs(i),l=Math.abs(s);let c=t,h=0,f=0;for(;c!==e;){if(this.aisle[c+r]!==c+r||this.aisle[c+o]!==c+o||this.aisle[c+r+o]!==c+r+o)return!1;const u=(h+1)*l-(f+1)*a;u<=0&&(c+=r,h++),u>=0&&(c+=o,f++)}return!0}canPass(t,e,i){const s=this.index(t,e),r=this.index(i[0],i[2]);return this.aisle[s]===s&&this.visible(s,this.aisle[r])}passage(t,e,i){const s=this.aisle[this.index(e[0],e[2])],r=this.aisle[this.index(i[0],i[2])];if(s!==this.index(e[0],e[2])&&t.push([this.xOf(s),this.height,this.zOf(s)]),!this.visible(s,r)){const o=this.toStation(r);let a=s,l=s;for(;l!==r;){const c=o[l];this.visible(a,c)||(t.push([this.xOf(l),this.height,this.zOf(l)]),a=l),l=c}}r!==this.index(i[0],i[2])&&t.push([this.xOf(r),this.height,this.zOf(r)]),t.push(i)}}export{ps as $,vM as A,MM as B,SM as C,fM as D,Zu as E,bn as F,yM as G,lM as H,Zv as I,dM as J,Qe as K,AM as L,Dx as M,de as N,gn as O,si as P,Xi as Q,Yv as R,Kv as S,Hi as T,hn as U,C as V,Hx as W,Li as X,we as Y,Gu as Z,RM as _,Qv as a,Ps as a$,CM as a0,Te as a1,ll as a2,kn as a3,wo as a4,dr as a5,Be as a6,qi as a7,Tl as a8,kt as a9,Ll as aA,El as aB,wl as aC,er as aD,au as aE,Mu as aF,Eu as aG,Zn as aH,Ln as aI,Ts as aJ,tM as aK,Il as aL,ni as aM,rl as aN,Nd as aO,vu as aP,hM as aQ,ox as aR,NM as aS,IM as aT,UM as aU,Eo as aV,no as aW,tf as aX,gh as aY,FM as aZ,Kr as a_,ke as aa,iM as ab,Ee as ac,$t as ad,rM as ae,sM as af,jh as ag,ut as ah,LM as ai,PM as aj,DM as ak,bM as al,on as am,eM as an,_i as ao,_n as ap,Hu as aq,qx as ar,ms as as,Ge as at,Cn as au,Ei as av,xo as aw,nM as ax,Le as ay,cu as az,Xv as b,wM as b0,Xn as b1,EM as b2,TM as b3,ti as b4,oM as b5,GM as b6,On as b7,BM as b8,kM as b9,n1 as bA,h1 as bB,c1 as bC,e1 as bD,wh as bE,Ov as bF,o1 as bG,WM as bH,vn as bI,l1 as bJ,u1 as bK,f1 as bL,HM as bM,eh as bN,Bu as bO,Pv as bP,Lv as bQ,zM as bR,tv as bS,mh as ba,OM as bb,r1 as bc,s1 as bd,ri as be,t1 as bf,i1 as bg,Eh as bh,Wt as bi,Ae as bj,bs as bk,tr as bl,lu as bm,VM as bn,st as bo,jM as bp,Uv as bq,JM as br,XM as bs,qM as bt,KM as bu,a1 as bv,$M as bw,YM as bx,QM as by,ZM as bz,_a as c,aM as d,ul as e,$v as f,jv as g,qv as h,ax as i,uM as j,cM as k,th as l,Jv as m,gM as n,mM as o,ux as p,_M as q,hx as r,Wv as s,al as t,Fu as u,pM as v,Vv as w,fx as x,xM as y,dx as z};
