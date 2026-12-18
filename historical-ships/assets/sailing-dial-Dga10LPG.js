const Md={storm:"M2 11q2.5-3 5 0t5 0t5 0t5 0M2 16q2.5-3 5 0t5 0t5 0t5 0M2 21q2.5-3 5 0t5 0t5 0t5 0M3 5l2-3m3 5 3-5m3 4 2-4m3 4 2-3",barque:"M3 16h18l-4 4H6z M11 3v13 M11 4L4 13h7 M14 5l5 8h-5z",bottle:"M5 6h8c3 0 3 3 5 3h4v6h-4c-2 0-2 3-5 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z M20 9v6 M5 21h10 M6 9h6",cutaway:"M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10M7.5 9v10m9-10v10",xray:"M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4M12 11v10 M3 17l9-4 9 4M12 3v10",pause:"M8 5v14M16 5v14",play:"M7 4v16l13-8z",plus:"M12 5v14M5 12h14",minus:"M5 12h14",reset:"M4 9a8.3 8.3 0 1 1 .8 8m-.8-8V3m0 6h6",tag:"M3 3h9l10 10-9 9L3 12zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",expand:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",contract:"M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3",close:"M5 5l14 14M19 5L5 19",flip:"M3 8h17l-4-4M21 16H4l4 4",eye:"M2 12Q12-3 22 12Q12 27 2 12M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 1v1m0 3h.01",mute:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",sails:"M3 18h18l-4 3H6zM12 2v16M4 15q5-6 6-11v11z M14 4q1 6 6 11h-6zM12 3h5l-2 2h-3",bell:"M4 18q3-2 3-9a5 5 0 0 1 10 0q0 7 3 9H4M11 4V2h2v2m-3 16q2 4 4 0M6 15h12",burst:"M12 2l2 7 6-5-3 7 6 2-7 2 3 6-6-4-3 6-1-7-7 2 5-6-5-4 7 1z",flag:"M5 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0M3 22h4",crew:"M15 8a3.4 3.4 0 1 1-6.8 0A3.4 3.4 0 1 1 15 8M5 20c0-8 14-8 14 0zM5 7q-4 3 0 6m14-6q4 3 0 6M2 19q0-3 3-4m17 4q0-3-3-4",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 .5M5 12l4 .5m6-3 4-.5m-4 3.5 4-.5",next:"M9 5l7 7-7 7",back:"M15 5l-7 7 7 7"};function yi(n){if(["ship","upper","lower","hold"].includes(n)){const t=n==="upper"?9:n==="lower"?13:17;return`<svg viewBox="0 0 24 22"><path d="M1 9q11 2 22 0l-4 7q-1 2-4 2H6q-3 0-4-4z"/>${n==="ship"?'<path d="M7 10V4m6 6V1m6 9V3M4 6h5m1-2h6m0 2h5"/>':`<path stroke-width="2.4" d="M${t===17?5:2} ${t}H${t===17?17:22}"/>`}</svg>`}return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Md[n]}"/></svg>`}function rc(n){const t=Array.from({length:60},(s,r)=>`<path d="M50 7v${r%5?2:5}" transform="rotate(${r*6} 50 50)"/>`).join(""),e=Array.from({length:8},(s,r)=>`<g transform="rotate(${r*45} 50 50)"><path d="M50 50l-7-7 7-${r%2?19:39}z" fill="currentColor"/><path d="M50 50l7-7-7-${r%2?19:39}z"/></g>`).join("");return`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="37"/>${t}${n?'<g id="needle"><path d="M50 17l-8 39 8-5 8 5z" fill="currentColor"/><path d="M50 80l8-24-8-5-8 5z"/></g><text x="50" y="14">N</text>':e}<circle cx="50" cy="50" r="4" fill="currentColor"/></svg>`}function Hv(){for(const n of document.querySelectorAll("[data-icon]"))n.innerHTML=yi(n.dataset.icon);for(const n of document.querySelectorAll(".rose"))n.innerHTML=rc(!1);document.getElementById("dial").innerHTML=rc(!0)}const Fo=86400,za=3600;function Gv(n,t=!1){const e=String(Math.floor(n/za)%24).padStart(2,"0"),i=String(Math.floor(n/60)%60).padStart(2,"0");return t?`${e}:${i}:${String(Math.floor(n)%60).padStart(2,"0")}`:`${e}:${i}`}function Sd(n){return Math.floor(n/2)*1.32+n%2*.39}const yd=[{start:0,name:"Middle watch"},{start:4,name:"Morning watch"},{start:8,name:"Forenoon watch"},{start:12,name:"Afternoon watch"},{start:16,name:"First dog watch"},{start:18,name:"Last dog watch"},{start:20,name:"First watch"}];function Vv(n,t=yd){const e=n%Fo/za;let i=0;for(;i+1<t.length&&t[i+1].start<=e;)i++;const s=i+Math.floor(n/Fo)*t.length,r=t[i],o=Math.floor((e-r.start)*2)||(r.start===18?4:8);return{name:r.name,number:s,on:s%2===0?"Port":"Starboard",bells:o}}function bd(n,t){const e=t.surnames[n%t.surnames.length];return`${t.given[(n*7+Math.floor(n/30)*9)%t.given.length]} ${e}`}function Wv(n,t,e,i){return t+n*e%i}function Xv(n,t,e){return n.map((i,s)=>e(s,bd(s,t),i))}function qv(n,t){return n.qualifications.includes(t)}class Yv{roles=new Map;tags=new Map;constructor(t){for(const e of t){const i=this.roles.get(e.role);i?i.push(e):this.roles.set(e.role,[e]);for(const s of e.qualifications){const r=this.tags.get(s);r?r.push(e):this.tags.set(s,[e])}}}role(t){return this.roles.get(t)??[]}qualified(t){return this.tags.get(t)??[]}}function Zv(n){return n.yearsAtSea*.65+n.energy*.09+n.warmth*.03+n.lessons/za*.15}class $v{capacity;occupants;constructor(t){this.capacity=t,this.occupants=new Array(t).fill(void 0)}isFreeFor(t,e){const i=this.occupants[t];return i===void 0||i===e}claim(t,e){this.occupants[t]=e}release(t){this.occupants[t]=void 0}findFree(t,e){for(let i=0;i<this.capacity;i++){const s=(t+i)%this.capacity;if(this.isFreeFor(s,e))return s}}}const Kv=[7,12,17.5],Jv=900,Qv=.7,wd={name:"Breakfast",food:"porridge and cocoa",stove:"Making cocoa and porridge",colour:14268023},Ed={name:"Dinner",food:"preserved beef and potatoes",stove:"Simmering the preserved beef",colour:9062704},Td={name:"Supper",food:"soup and ship’s biscuit",stove:"Making soup and ship’s biscuit",colour:11957558};function Ad(n){const t=n%Fo/za;return t<4||t>=15?Td:t<10?wd:Ed}function Jh(n){return n.station?.activity==="meal"&&(n.lastMeal??0)>=(n.dutySince??0)}const Ll="187",Cs={ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rd=0,ac=1,Cd=2,lr=1,Pd=2,sr=3,Qi=0,In=1,Mn=2,Ps=0,Ls=1,mr=2,oc=3,lc=4,Ld=5,bs=100,Dd=101,Id=102,Nd=103,Ud=104,Od=200,Fd=201,Bd=202,kd=203,Qh=204,jh=205,zd=206,Hd=207,Gd=208,Vd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,Bo=0,ko=1,zo=2,gr=3,Ho=4,Go=5,Vo=6,Wo=7,Dl=0,$d=1,Kd=2,wi=0,tu=1,eu=2,nu=3,iu=4,su=5,ru=6,au=7,ou=300,Os=301,_r=302,qa=303,Ya=304,ji=1e3,bi=1001,Xo=1002,bn=1003,Jd=1004,Pr=1005,fn=1006,Za=1007,hi=1008,Bn=1009,lu=1010,cu=1011,xr=1012,Il=1013,pi=1014,jn=1015,ni=1016,Nl=1017,Ul=1018,Fs=1020,hu=35902,uu=35899,du=1021,fu=1022,ui=1023,ki=1026,Fi=1027,Er=1028,Ol=1029,ts=1030,Fl=1031,Bl=1033,pa=33776,ma=33777,ga=33778,_a=33779,qo=35840,Yo=35841,Zo=35842,$o=35843,Ko=36196,Jo=37492,Qo=37496,jo=37488,tl=37489,Ea=37490,el=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,_l=36494,xl=36495,vl=36283,Ml=36284,Ta=36285,Sl=36286,Qd=3200,Aa=0,jd=1,Ui="",Un="srgb",Ra="srgb-linear",Ca="linear",Oe="srgb",$a=7680,tf=519,ef=512,nf=513,sf=514,pu=515,rf=516,af=517,mu=518,gu=519,_u=35044,xa=35048,cc="300 es",ti=2e3,vr=2001;function of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lf(){const n=Pa("canvas");return n.style.display="block",n}const hc={};function La(...n){const t="THREE."+n.shift();console.log(t,...n)}function xu(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=xu(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ae(...n){n=xu(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ds(...n){const t=n.join(" ");t in hc||(hc[t]=!0,Qt(...n))}function cf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const hf={[Bo]:Bo,[zo]:Vo,[Ho]:Ho,[gr]:Go,[ko]:ko,[Vo]:zo,[Wo]:Wo,[Go]:gr};class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uc=1234567;const cr=Math.PI/180,Mr=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function kl(n,t){return(n%t+t)%t}function uf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function df(n,t,e){return n!==t?(e-n)/(t-n):0}function hr(n,t,e){return(1-e)*n+e*t}function ff(n,t,e,i){return hr(n,t,1-Math.exp(-e*i))}function pf(n,t=1){return t-Math.abs(kl(n,t*2)-t)}function mf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function gf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _f(n,t){return n+Math.floor(Math.random()*(t-n+1))}function xf(n,t){return n+Math.random()*(t-n)}function vf(n){return n*(.5-Math.random())}function Mf(n){n!==void 0&&(uc=n);let t=uc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sf(n){return n*cr}function yf(n){return n*Mr}function bf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function wf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ef(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ha(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zl(n,t){if(t.constructor===Float32Array)return n;const e=Ha(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Hl(n,t){if(t.constructor===Float32Array)return n;const e=Ha(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const en={DEG2RAD:cr,RAD2DEG:Mr,generateUUID:Ai,clamp:he,euclideanModulo:kl,mapLinear:uf,inverseLerp:df,lerp:hr,damp:ff,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:_f,randFloat:xf,randFloatSpread:vf,seededRandom:Mf,degToRad:Sf,radToDeg:yf,isPowerOfTwo:bf,ceilPowerOfTwo:wf,floorPowerOfTwo:vu,setQuaternionFromProperEuler:Ef,normalize:Hl,denormalize:zl},ec=class ec{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;let ct=ec;class wn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nc=class nc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nc.prototype.isVector3=!0;let A=nc;const Ka=new A,dc=new wn,ic=class ic{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],y=s[4],M=s[7],T=s[2],E=s[5],_=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*p+o*y+l*E,r[6]=a*m+o*M+l*_,r[1]=c*x+h*v+d*T,r[4]=c*p+h*y+d*E,r[7]=c*m+h*M+d*_,r[2]=u*x+f*v+g*T,r[5]=u*p+f*y+g*E,r[8]=u*m+f*M+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ic.prototype.isMatrix3=!0;let ie=ic;const Ja=new ie,fc=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){const n={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ra]:{primaries:t,whitePoint:i,transfer:Ca,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}const Me=Tf();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rs;class Af{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rs===void 0&&(rs=Pa("canvas")),rs.width=t.width,rs.height=t.height;const s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ei(e[i]/255)*255):e[i]=Ei(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rf=0;class Gl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qa(s[a].image)):r.push(Qa(s[a]))}else r=Qa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Af.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}let Cf=0;const ja=new A;class Rn extends Hi{constructor(t=Rn.DEFAULT_IMAGE,e=Rn.DEFAULT_MAPPING,i=bi,s=bi,r=fn,a=hi,o=ui,l=Bn,c=Rn.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ai(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=ou;Rn.DEFAULT_ANISOTROPY=1;const sc=class sc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(f+1)/2,T=(m+1)/2,E=(h+u)/4,_=(d+x)/4,w=(g+p)/4;return y>M&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=_/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=_/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sc.prototype.isVector4=!0;let We=sc;class Pf extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Pf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Mu extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lf extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ka=class ka{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,p)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){const u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,If)}lookAt(t,e,i){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Ci.crossVectors(i,On),Ci.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ci.crossVectors(i,On)),Ci.normalize(),Lr.crossVectors(On,Ci),s[0]=Ci.x,s[4]=Lr.x,s[8]=On.x,s[1]=Ci.y,s[5]=Lr.y,s[9]=On.y,s[2]=Ci.z,s[6]=Lr.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],y=i[7],M=i[11],T=i[15],E=s[0],_=s[4],w=s[8],P=s[12],C=s[1],U=s[5],B=s[9],X=s[13],D=s[2],G=s[6],$=s[10],W=s[14],ht=s[3],Y=s[7],at=s[11],ot=s[15];return r[0]=a*E+o*C+l*D+c*ht,r[4]=a*_+o*U+l*G+c*Y,r[8]=a*w+o*B+l*$+c*at,r[12]=a*P+o*X+l*W+c*ot,r[1]=h*E+d*C+u*D+f*ht,r[5]=h*_+d*U+u*G+f*Y,r[9]=h*w+d*B+u*$+f*at,r[13]=h*P+d*X+u*W+f*ot,r[2]=g*E+x*C+p*D+m*ht,r[6]=g*_+x*U+p*G+m*Y,r[10]=g*w+x*B+p*$+m*at,r[14]=g*P+x*X+p*W+m*ot,r[3]=v*E+y*C+M*D+T*ht,r[7]=v*_+y*U+M*G+T*Y,r[11]=v*w+y*B+M*$+T*at,r[15]=v*P+y*X+M*W+T*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*f-c*u,y=o*f-c*d,M=o*u-l*d,T=a*f-c*h,E=a*u-l*h,_=a*d-o*h;return e*(x*v-p*y+m*M)-i*(g*v-p*T+m*E)+s*(g*y-x*T+m*_)-r*(g*M-x*E+p*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*o-i*a,y=e*l-s*a,M=e*c-r*a,T=i*l-s*o,E=i*c-r*o,_=s*c-r*l,w=h*x-d*g,P=h*p-u*g,C=h*m-f*g,U=d*p-u*x,B=d*m-f*x,X=u*m-f*p,D=v*X-y*B+M*U+T*C-E*P+_*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return t[0]=(o*X-l*B+c*U)*G,t[1]=(s*B-i*X-r*U)*G,t[2]=(x*_-p*E+m*T)*G,t[3]=(u*E-d*_-f*T)*G,t[4]=(l*C-a*X-c*P)*G,t[5]=(e*X-s*C+r*P)*G,t[6]=(p*M-g*_-m*y)*G,t[7]=(h*_-u*M+f*y)*G,t[8]=(a*B-o*C+c*w)*G,t[9]=(i*C-e*B-r*w)*G,t[10]=(g*E-x*M+m*v)*G,t[11]=(d*M-h*E-f*v)*G,t[12]=(o*P-a*U-l*w)*G,t[13]=(e*U-i*P+s*w)*G,t[14]=(x*y-g*T-p*v)*G,t[15]=(h*T-d*y+u*v)*G,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,p=a*d,m=o*d,v=l*c,y=l*h,M=l*d,T=i.x,E=i.y,_=i.z;return s[0]=(1-(x+m))*T,s[1]=(f+M)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(u+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+y)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=as.set(s[0],s[1],s[2]).length();const o=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);const c=1/a,h=1/o,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ti,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===vr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ti,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===vr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ka.prototype.isMatrix4=!0;let ae=ka;const as=new A,Yn=new ae,Df=new A(0,0,0),If=new A(1,1,1),Ci=new A,Lr=new A,On=new A,mc=new ae,gc=new wn;class zn{constructor(t=0,e=0,i=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Su{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nf=0;const _c=new A,os=new wn,_i=new ae,Dr=new A,Vs=new A,Uf=new A,Of=new wn,xc=new A(1,0,0),vc=new A(0,1,0),Mc=new A(0,0,1),Sc={type:"added"},Ff={type:"removed"},ls={type:"childadded",child:null},to={type:"childremoved",child:null};class we extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new A,e=new zn,i=new wn,s=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ie}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dr.copy(t):Dr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Vs,Dr,this.up):_i.lookAt(Dr,Vs,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),os.setFromRotationMatrix(_i),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),ls.child=t,this.dispatchEvent(ls),ls.child=null):Ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),to.child=t,this.dispatchEvent(to),to.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}we.DEFAULT_UP=new A(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class je extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bf={type:"move"};class eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function no(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=kl(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=no(a,r,t+1/3),this.g=no(a,r,t),this.b=no(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){const i=yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return Me.workingToColorSpace(An.copy(this),t),Math.round(he(An.r*255,0,255))*65536+Math.round(he(An.g*255,0,255))*256+Math.round(he(An.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(An.copy(this),e);const i=An.r,s=An.g,r=An.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Un){Me.workingToColorSpace(An.copy(this),t);const e=An.r,i=An.g,s=An.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Ir);const i=hr(Pi.h,Ir.h,e),s=hr(Pi.s,Ir.s,e),r=hr(Pi.l,Ir.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new kt;kt.NAMES=yu;class bu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new bu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jv extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Zn=new A,xi=new A,io=new A,vi=new A,cs=new A,hs=new A,yc=new A,so=new A,ro=new A,ao=new A,oo=new We,lo=new We,co=new We;class Wn{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),xi.subVectors(i,e),io.subVectors(t,e);const a=Zn.dot(Zn),o=Zn.dot(xi),l=Zn.dot(io),c=xi.dot(xi),h=xi.dot(io),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return oo.setScalar(0),lo.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,i),co.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(oo,r.x),a.addScaledVector(lo,r.y),a.addScaledVector(co,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),xi.subVectors(t,e),Zn.cross(xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Zn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Wn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;cs.subVectors(s,i),hs.subVectors(r,i),so.subVectors(t,i);const l=cs.dot(so),c=hs.dot(so);if(l<=0&&c<=0)return e.copy(i);ro.subVectors(t,s);const h=cs.dot(ro),d=hs.dot(ro);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(cs,a);ao.subVectors(t,r);const f=cs.dot(ao),g=hs.dot(ao);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(hs,o);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return yc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(yc,o);const m=1/(p+x+u);return a=x*m,o=u*m,e.copy(i).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Gi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nr.copy(i.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Ur.subVectors(this.max,Ws),us.subVectors(t.a,Ws),ds.subVectors(t.b,Ws),fs.subVectors(t.c,Ws),Li.subVectors(ds,us),Di.subVectors(fs,ds),Wi.subVectors(us,fs);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Wi.z,Wi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Wi.z,0,-Wi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Wi.y,Wi.x,0];return!ho(e,us,ds,fs,Ur)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,us,ds,fs,Ur))?!1:(Or.crossVectors(Li,Di),e=[Or.x,Or.y,Or.z],ho(e,us,ds,fs,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Mi=[new A,new A,new A,new A,new A,new A,new A,new A],$n=new A,Nr=new Gi,us=new A,ds=new A,fs=new A,Li=new A,Di=new A,Wi=new A,Ws=new A,Ur=new A,Or=new A,Xi=new A;function ho(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xi.fromArray(n,r);const o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=i.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const on=new A,Fr=new ct;let kf=0;class cn extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_u,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?Ha(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hl(t,this.array)}}class wu extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Eu extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Zt extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const zf=new Gi,Xs=new A,uo=new A;class ns{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);const e=Xs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(uo)),this.expandByPoint(Xs.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Hf=0;const Hn=new ae,fo=new we,ps=new A,Fn=new Gi,qs=new Gi,vn=new A;class be extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(of(t)?Eu:wu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return fo.lookAt(t),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Fn.min,qs.min),Fn.expandByPoint(vn),vn.addVectors(Fn.max,qs.max),Fn.expandByPoint(vn)):(Fn.expandByPoint(qs.min),Fn.expandByPoint(qs.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vn.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),vn.add(ps)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new A,l[P]=new A;const h=new A,d=new A,u=new A,f=new ct,g=new ct,x=new ct,p=new A,m=new A;function v(P,C,U){c[P]=c[C]=c[U]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,U),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(f),x.sub(f);const B=1/(g.x*x.y-x.x*g.y);isFinite(B)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(B),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(B),o[P].add(p),o[C].add(p),o[U].add(p),l[P].add(m),l[C].add(m),l[U].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,C=y.length;P<C;++P){const U=y[P],B=U.start,X=U.count;for(let D=B,G=B+X;D<G;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new A,T=new A,E=new A,_=new A;function w(P){E.fromBufferAttribute(s,P),_.copy(E);const C=o[P];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(_,C);const B=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,B)}for(let P=0,C=i.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,d=new A;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new cn(u,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=bc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=bc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function bc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ai()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Ln=new A;class Da{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Ha(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Da(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hl(t,this.data.array)}}const po=new A,Vf=new A,Wf=new ie;class oi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=po.subVectors(i,e).cross(Vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(po),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Wf.getNormalMatrix(t),s=this.coplanarPoint(po).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Xf=0;class Ri extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Ls,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=jh,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Vl extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ms;const Ys=new A,gs=new A,_s=new A,xs=new ct,Zs=new ct,Tu=new ae,Br=new A,$s=new A,kr=new A,wc=new ct,mo=new ct,Ec=new ct;class Wl extends we{constructor(t=new Vl){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gf(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Da(i,3,0,!1)),ms.setAttribute("uv",new Da(i,2,3,!1))}this.geometry=ms,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-_s.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;zr(Br.set(-.5,-.5,0),_s,a,gs,s,r),zr($s.set(.5,-.5,0),_s,a,gs,s,r),zr(kr.set(.5,.5,0),_s,a,gs,s,r),wc.set(0,0),mo.set(1,0),Ec.set(1,1);let o=t.ray.intersectTriangle(Br,$s,kr,!1,Ys);if(o===null&&(zr($s.set(-.5,.5,0),_s,a,gs,s,r),mo.set(0,1),o=t.ray.intersectTriangle(Br,kr,$s,!1,Ys),o===null))return;const l=t.ray.origin.distanceTo(Ys);l<t.near||l>t.far||e.push({distance:l,point:Ys.clone(),uv:Wn.getInterpolation(Ys,Br,$s,kr,wc,mo,Ec,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function zr(n,t,e,i,s,r){xs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Zs.x=r*xs.x-s*xs.y,Zs.y=s*xs.x+r*xs.y):Zs.copy(xs),n.copy(t),n.x+=Zs.x,n.y+=Zs.y,n.applyMatrix4(Tu)}const Si=new A,go=new A,Hr=new A,Gr=new A;class Ga{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){go.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(go);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Gr.dot(this.direction),l=-Gr.dot(Hr),c=Gr.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(go).addScaledVector(Hr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);const i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let _,w,P,C,U,B,X,D,G,$,W,ht;if(M>=T&&M>=E?(P=l,B=d,G=g,ht=m,l>=0?(_=c,w=h,C=u,U=f,X=x,D=p,$=v,W=y):(_=h,w=c,C=f,U=u,X=p,D=x,$=y,W=v)):T>=E?(P=c,B=u,G=x,ht=v,c>=0?(_=h,w=l,C=f,U=d,X=p,D=g,$=y,W=m):(_=l,w=h,C=d,U=f,X=g,D=p,$=m,W=y)):(P=h,B=f,G=p,ht=y,h>=0?(_=l,w=c,C=d,U=u,X=g,D=x,$=m,W=v):(_=c,w=l,C=u,U=d,X=x,D=g,$=v,W=m)),P===0)return null;const Y=_/P,at=w/P,ot=1/P,Nt=C-Y*B,Vt=U-at*B,j=X-Y*G,St=D-at*G,Ct=$-Y*ht,Ht=W-at*ht,wt=Ct*St-Ht*j,Gt=Nt*Ht-Vt*Ct,Se=j*Vt-St*Nt;if(s){if(wt<0||Gt<0||Se<0)return null}else if((wt<0||Gt<0||Se<0)&&(wt>0||Gt>0||Se>0))return null;const Wt=wt+Gt+Se;if(Wt===0)return null;const ne=ot*(wt*B+Gt*G+Se*ht);return(Wt>0?ne<0:ne>0)?null:this.at(ne/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xl extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Tc=new ae,qi=new Ga,Vr=new ns,Ac=new A,Wr=new A,Xr=new A,qr=new A,_o=new A,Yr=new A,Rc=new A,Zr=new A;class He extends we{constructor(t=new be,e=new Xl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(_o.fromBufferAttribute(d,t),a?Yr.addScaledVector(_o,h):Yr.addScaledVector(_o.sub(e),h))}e.add(Yr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Vr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Vr,Ac)===null||qi.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Tc.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Tc),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){const E=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);s=$r(this,m,t,i,c,h,d,E,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=$r(this,a,t,i,c,h,d,v,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){const E=M,_=M+1,w=M+2;s=$r(this,m,t,i,c,h,d,E,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=p,y=p+1,M=p+2;s=$r(this,a,t,i,c,h,d,v,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function qf(n,t,e,i,s,r,a,o){let l;if(t.side===In?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Qi,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:n}}function $r(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Wr),n.getVertexPosition(l,Xr),n.getVertexPosition(c,qr);const h=qf(n,t,e,i,Wr,Xr,qr,Rc);if(h){const d=new A;Wn.getBarycoord(Rc,Wr,Xr,qr,d),s&&(h.uv=Wn.getInterpolatedAttribute(s,o,l,c,d,new ct)),r&&(h.uv1=Wn.getInterpolatedAttribute(r,o,l,c,d,new ct)),a&&(h.normal=Wn.getInterpolatedAttribute(a,o,l,c,d,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new A,materialIndex:0};Wn.getNormal(Wr,Xr,qr,u.normal),h.face=u,h.barycoord=d}return h}class is extends Rn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=bn,h=bn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cc extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new ae,Pc=new ae,Kr=[],Lc=new Gi,Yf=new ae,Ks=new He,Js=new ns;class Jn extends He{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),Lc.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),Js.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Pc.multiplyMatrices(i,vs),Ks.matrixWorld=Pc,Ks.raycast(t,Kr);for(let a=0,o=Kr.length;a<o;a++){const l=Kr[a];l.instanceId=r,l.object=this,e.push(l)}Kr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,Er,jn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yi=new ns,Zf=new ct(.5,.5),Jr=new A;class Sr{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,m-g,T-v).normalize(),s[1].setComponents(c+a,f+h,m+g,T+v).normalize(),s[2].setComponents(c+o,f+d,m+x,T+y).normalize(),s[3].setComponents(c-o,f-d,m-x,T-y).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,m-p,T-M).normalize();else if(s[4].setComponents(c-l,f-u,m-p,T-M).normalize(),e===ti)s[5].setComponents(c+l,f+u,m+p,T+M).normalize();else if(e===vr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);const e=Zf.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dc=new ae;class ql{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Sr),i[s].setFromProjectionMatrix(Dc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Sr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new ql().copy(this)}}class Ns extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ia=new A,Na=new A,Ic=new ae,Qs=new Ga,Qr=new ns,xo=new A,Nc=new A;class va extends we{constructor(t=new be,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ia.fromBufferAttribute(e,s-1),Na.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ia.distanceTo(Na);t.setAttribute("lineDistance",new Zt(i,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Ic.copy(s).invert(),Qs.copy(t.ray).applyMatrix4(Ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){const m=h.getX(x),v=h.getX(x+1),y=jr(this,t,Qs,l,m,v,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(f),m=jr(this,t,Qs,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){const m=jr(this,t,Qs,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=jr(this,t,Qs,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jr(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(Ia.fromBufferAttribute(o,s),Na.fromBufferAttribute(o,r),e.distanceSqToSegment(Ia,Na,xo,Nc)>i)return;xo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xo);if(!(c<t.near||c>t.far))return{distance:c,point:Nc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Uc=new A,Oc=new A;class Ni extends va{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Uc.fromBufferAttribute(e,s),Oc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Uc.distanceTo(Oc);t.setAttribute("lineDistance",new Zt(i,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $f extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fc=new ae,yl=new Ga,ta=new ns,ea=new A;class tM extends we{constructor(t=new be,e=new $f){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Fc.copy(s).invert(),yl.copy(t.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){const p=c.getX(g);ea.fromBufferAttribute(d,p),Bc(ea,p,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)ea.fromBufferAttribute(d,g),Bc(ea,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bc(n,t,e,i,s,r,a){const o=yl.distanceSqToPoint(n);if(o<e){const l=new A;yl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Au extends Rn{constructor(t=[],e=Os,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ru extends Rn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bs extends Rn{constructor(t,e,i=pi,s,r,a,o=bn,l=bn,c,h=ki,d=1){if(h!==ki&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Cu extends Bs{constructor(t,e=pi,i=Os,s,r,a=bn,o=bn,l,c=ki){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Pu extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Sn extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function g(x,p,m,v,y,M,T,E,_,w,P){const C=M/_,U=T/w,B=M/2,X=T/2,D=E/2,G=_+1,$=w+1;let W=0,ht=0;const Y=new A;for(let at=0;at<$;at++){const ot=at*U-X;for(let Nt=0;Nt<G;Nt++){const Vt=Nt*C-B;Y[x]=Vt*v,Y[p]=ot*y,Y[m]=D,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Nt/_),d.push(1-at/w),W+=1}}for(let at=0;at<w;at++)for(let ot=0;ot<_;ot++){const Nt=u+ot+G*at,Vt=u+ot+G*(at+1),j=u+(ot+1)+G*(at+1),St=u+(ot+1)+G*at;l.push(Nt,Vt,St),l.push(Vt,j,St),ht+=6}o.addGroup(f,ht,P),f+=ht,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ur extends be{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=i*2+r,x=s+1,p=new A,m=new A;for(let v=0;v<=g;v++){let y=0,M=0,T=0,E=0;if(v<=i){const P=v/i,C=P*Math.PI/2;M=-h-t*Math.cos(C),T=t*Math.sin(C),E=-t*Math.cos(C),y=P*d}else if(v<=i+r){const P=(v-i)/r;M=-h+P*e,T=t,E=0,y=d+P*u}else{const P=(v-i-r)/i,C=P*Math.PI/2;M=h+t*Math.sin(C),T=t*Math.cos(C),E=t*Math.sin(C),y=d+u+P*d}const _=Math.max(0,Math.min(1,y/f));let w=0;v===0?w=.5/s:v===g&&(w=-.5/s);for(let P=0;P<=s;P++){const C=P/s,U=C*Math.PI*2,B=Math.sin(U),X=Math.cos(U);m.x=-T*X,m.y=M,m.z=T*B,o.push(m.x,m.y,m.z),p.set(-T*X,E,T*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+w,_)}if(v>0){const P=(v-1)*x;for(let C=0;C<s;C++){const U=P+C,B=P+C+1,X=v*x+C,D=v*x+C+1;a.push(U,B,X),a.push(B,D,X)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Lu extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new A,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class de extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const x=[],p=i/2;let m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function v(){const M=new A,T=new A;let E=0;const _=(e-t)/i;for(let w=0;w<=r;w++){const P=[],C=w/r,U=C*(e-t)+t;for(let B=0;B<=s;B++){const X=B/s,D=X*l+o,G=Math.sin(D),$=Math.cos(D);T.x=U*G,T.y=-C*i+p,T.z=U*$,d.push(T.x,T.y,T.z),M.set(G,_,$).normalize(),u.push(M.x,M.y,M.z),f.push(X,1-C),P.push(g++)}x.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){const C=x[P][w],U=x[P+1][w],B=x[P+1][w+1],X=x[P][w+1];(t>0||P!==0)&&(h.push(C,U,X),E+=3),(e>0||P!==r-1)&&(h.push(U,B,X),E+=3)}c.addGroup(m,E,0),m+=E}function y(M){const T=g,E=new ct,_=new A;let w=0;const P=M===!0?t:e,C=M===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;const U=g;for(let B=0;B<=s;B++){const D=B/s*l+o,G=Math.cos(D),$=Math.sin(D);_.x=P*$,_.y=p*C,_.z=P*G,d.push(_.x,_.y,_.z),u.push(0,C,0),E.x=G*.5+.5,E.y=$*.5*C+.5,f.push(E.x,E.y),g++}for(let B=0;B<s;B++){const X=T+B,D=U+B;M===!0?h.push(D,D+1,X):h.push(D+1,D,X),w+=3}c.addGroup(m,w,M===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tr extends de{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Tr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yl extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new A,M=new A,T=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],M),f(e[E+2],T),l(y,M,T,v)}function l(v,y,M,T){const E=T+1,_=[];for(let w=0;w<=E;w++){_[w]=[];const P=v.clone().lerp(M,w/E),C=y.clone().lerp(M,w/E),U=E-w;for(let B=0;B<=U;B++)B===0&&w===E?_[w][B]=P:_[w][B]=P.clone().lerp(C,B/U)}for(let w=0;w<E;w++)for(let P=0;P<2*(E-w)-1;P++){const C=Math.floor(P/2);P%2===0?(u(_[w][C+1]),u(_[w+1][C]),u(_[w][C])):(u(_[w][C+1]),u(_[w+1][C+1]),u(_[w+1][C]))}}function c(v){const y=new A;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const v=new A;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(M,1-T)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const y=a[v+0],M=a[v+2],T=a[v+4],E=Math.max(y,M,T),_=Math.min(y,M,T);E>.9&&_<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){const M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const v=new A,y=new A,M=new A,T=new A,E=new ct,_=new ct,w=new ct;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),E.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),T.copy(v).add(y).add(M).divideScalar(3);const U=p(T);x(E,C+0,v,U),x(_,C+2,y,U),x(w,C+4,M,U)}}function x(v,y,M,T){T<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yl(t.vertices,t.indices,t.radius,t.detail)}}class Du extends Yl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Du(t.radius,t.detail)}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new A,s=[],r=[],a=[],o=new A,l=new ae;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Zl extends mi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kf extends Zl{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const kc=new A,zc=new A,vo=new $l,Mo=new $l,So=new $l;class Iu extends mi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new A){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zc.subVectors(s[0],s[1]).add(s[0]),c=zc);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),vo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,p),Mo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,p),So.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Mo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),So.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(vo.calc(l),Mo.calc(l),So.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hc(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Jf(n,t){const e=1-n;return e*e*t}function Qf(n,t){return 2*(1-n)*n*t}function jf(n,t){return n*n*t}function dr(n,t,e,i){return Jf(n,t)+Qf(n,e)+jf(n,i)}function tp(n,t){const e=1-n;return e*e*e*t}function ep(n,t){const e=1-n;return 3*e*e*n*t}function np(n,t){return 3*(1-n)*n*n*t}function ip(n,t){return n*n*n*t}function fr(n,t,e,i,s){return tp(n,t)+ep(n,e)+np(n,i)+ip(n,s)}class Nu extends mi{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sp extends mi{constructor(t=new A,e=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new A){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y),fr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uu extends mi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rp extends mi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends mi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends mi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y),dr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Hc(o,l.x,c.x,h.x,d.x),Hc(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Ua=Object.freeze({__proto__:null,ArcCurve:Kf,CatmullRomCurve3:Iu,CubicBezierCurve:Nu,CubicBezierCurve3:sp,EllipseCurve:Zl,LineCurve:Uu,LineCurve3:rp,QuadraticBezierCurve:Ou,QuadraticBezierCurve3:Fu,SplineCurve:Bu});class ap extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Ua[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Gc extends ap{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Uu(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Ou(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new Nu(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Bu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){const c=new Zl(t,e,i,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class op extends Gc{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Gc().fromJSON(s))}return this}}function lp(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=ku(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=fp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){const f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return yr(r,a,e,o,l,c,0),a}function ku(n,t,e,i,s){let r;if(s===wp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Vc(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Vc(a/i|0,n[a],n[a+1],r);return r&&ks(r,r.next)&&(wr(r),r=r.next),r}function es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ks(e,e.next)||Ke(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function yr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&xp(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?hp(n,i,s,r):cp(n)){t.push(l.i,n.i,c.i),wr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=up(es(n),t),yr(n,t,e,i,s,r,2)):a===2&&dp(n,t,e,i,s,r):yr(es(n),t,e,i,s,r,1);break}}}function cp(n){const t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&rr(s,o,r,l,a,c,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hp(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Ke(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),x=Math.max(o,l,c),p=Math.max(h,d,u),m=bl(f,g,t,e,i),v=bl(x,p,t,e,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&rr(o,h,l,d,c,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&rr(o,h,l,d,c,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&rr(o,h,l,d,c,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&rr(o,h,l,d,c,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function up(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ks(i,s)&&Hu(i,e,e.next,s)&&br(i,s)&&br(s,i)&&(t.push(i.i,e.i,s.i),wr(e),wr(e.next),e=n=s),e=e.next}while(e!==n);return es(e)}function dp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sp(a,o)){let l=Gu(a,o);a=es(a,a.next),l=es(l,l.next),yr(a,t,e,i,s,r,0),yr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function fp(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ku(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Mp(c))}s.sort(pp);for(let r=0;r<s.length;r++)e=mp(s[r],e);return e}function pp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function mp(n,t){const e=gp(n,t);if(!e)return t;const i=Gu(e,n);return es(i,i.next),es(e,e.next)}function gp(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(ks(n,e))return e;do{if(ks(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&zu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);br(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&_p(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function _p(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function xp(n,t,e,i){let s=n;do s.z===0&&(s.z=bl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function bl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Mp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function zu(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function rr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&zu(n,t,e,i,s,r,a,o)}function Sp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!yp(n,t)&&(br(n,t)&&br(t,n)&&bp(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||ks(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ks(n,t){return n.x===t.x&&n.y===t.y}function Hu(n,t,e,i){const s=ia(Ke(n,t,e)),r=ia(Ke(n,t,i)),a=ia(Ke(e,i,n)),o=ia(Ke(e,i,t));return!!(s!==r&&a!==o||s===0&&na(n,e,t)||r===0&&na(n,i,t)||a===0&&na(e,n,i)||o===0&&na(e,t,i))}function na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ia(n){return n>0?1:n<0?-1:0}function yp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function br(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function bp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gu(n,t){const e=wl(n.i,n.x,n.y),i=wl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vc(n,t,e,i){const s=wl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Ep{static triangulate(t,e,i=2){return lp(t,e,i)}}class Ts{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Wc(t),Xc(i,t);let a=t.length;e.forEach(Wc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xc(i,e[l]);const o=Ep.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Wc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Vu extends be{constructor(t=new op([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Tp;let y,M=!1,T,E,_,w;if(m){y=m.getSpacedPoints(h),M=!0,u=!1;const rt=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,rt),E=new A,_=new A,w=new A}u||(p=0,f=0,g=0,x=0);const P=o.extractPoints(c);let C=P.shape;const U=P.holes;if(!Ts.isClockWise(C)){C=C.reverse();for(let rt=0,xt=U.length;rt<xt;rt++){const gt=U[rt];Ts.isClockWise(gt)&&(U[rt]=gt.reverse())}}function X(rt){const gt=10000000000000001e-36;let Pt=rt[0];for(let bt=1;bt<=rt.length;bt++){const $t=bt%rt.length,zt=rt[$t],Jt=zt.x-Pt.x,oe=zt.y-Pt.y,ge=Jt*Jt+oe*oe,O=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Fe=gt*O*O;if(ge<=Fe){rt.splice($t,1),bt--;continue}Pt=zt}}X(C),U.forEach(X);const D=U.length,G=C;for(let rt=0;rt<D;rt++){const xt=U[rt];C=C.concat(xt)}function $(rt,xt,gt){return xt||Ae("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(xt,gt)}const W=C.length;function ht(rt,xt,gt){let Pt,bt,$t;const zt=rt.x-xt.x,Jt=rt.y-xt.y,oe=gt.x-rt.x,ge=gt.y-rt.y,O=zt*zt+Jt*Jt,Fe=zt*ge-Jt*oe;if(Math.abs(Fe)>Number.EPSILON){const jt=Math.sqrt(O),Ee=Math.sqrt(oe*oe+ge*ge),ft=xt.x-Jt/jt,Be=xt.y+zt/jt,It=gt.x-ge/Ee,Kt=gt.y+oe/Ee,R=((It-ft)*ge-(Kt-Be)*oe)/(zt*ge-Jt*oe);Pt=ft+zt*R-rt.x,bt=Be+Jt*R-rt.y;const S=Pt*Pt+bt*bt;if(S<=2)return new ct(Pt,bt);$t=Math.sqrt(S/2)}else{let jt=!1;zt>Number.EPSILON?oe>Number.EPSILON&&(jt=!0):zt<-Number.EPSILON?oe<-Number.EPSILON&&(jt=!0):Math.sign(Jt)===Math.sign(ge)&&(jt=!0),jt?(Pt=-Jt,bt=zt,$t=Math.sqrt(O)):(Pt=zt,bt=Jt,$t=Math.sqrt(O/2))}return new ct(Pt/$t,bt/$t)}const Y=[];for(let rt=0,xt=G.length,gt=xt-1,Pt=rt+1;rt<xt;rt++,gt++,Pt++)gt===xt&&(gt=0),Pt===xt&&(Pt=0),Y[rt]=ht(G[rt],G[gt],G[Pt]);const at=[];let ot,Nt=Y.concat();for(let rt=0,xt=D;rt<xt;rt++){const gt=U[rt];ot=[];for(let Pt=0,bt=gt.length,$t=bt-1,zt=Pt+1;Pt<bt;Pt++,$t++,zt++)$t===bt&&($t=0),zt===bt&&(zt=0),ot[Pt]=ht(gt[Pt],gt[$t],gt[zt]);at.push(ot),Nt=Nt.concat(ot)}let Vt;if(p===0)Vt=Ts.triangulateShape(G,U);else{const rt=[],xt=[];for(let gt=0;gt<p;gt++){const Pt=gt/p,bt=f*Math.cos(Pt*Math.PI/2),$t=g*Math.sin(Pt*Math.PI/2)+x;for(let zt=0,Jt=G.length;zt<Jt;zt++){const oe=$(G[zt],Y[zt],$t);Gt(oe.x,oe.y,-bt),Pt===0&&rt.push(oe)}for(let zt=0,Jt=D;zt<Jt;zt++){const oe=U[zt];ot=at[zt];const ge=[];for(let O=0,Fe=oe.length;O<Fe;O++){const jt=$(oe[O],ot[O],$t);Gt(jt.x,jt.y,-bt),Pt===0&&ge.push(jt)}Pt===0&&xt.push(ge)}}Vt=Ts.triangulateShape(rt,xt)}const j=Vt.length,St=g+x;for(let rt=0;rt<W;rt++){const xt=u?$(C[rt],Nt[rt],St):C[rt];M?(_.copy(T.normals[0]).multiplyScalar(xt.x),E.copy(T.binormals[0]).multiplyScalar(xt.y),w.copy(y[0]).add(_).add(E),Gt(w.x,w.y,w.z)):Gt(xt.x,xt.y,0)}for(let rt=1;rt<=h;rt++)for(let xt=0;xt<W;xt++){const gt=u?$(C[xt],Nt[xt],St):C[xt];M?(_.copy(T.normals[rt]).multiplyScalar(gt.x),E.copy(T.binormals[rt]).multiplyScalar(gt.y),w.copy(y[rt]).add(_).add(E),Gt(w.x,w.y,w.z)):Gt(gt.x,gt.y,d/h*rt)}for(let rt=p-1;rt>=0;rt--){const xt=rt/p,gt=f*Math.cos(xt*Math.PI/2),Pt=g*Math.sin(xt*Math.PI/2)+x;for(let bt=0,$t=G.length;bt<$t;bt++){const zt=$(G[bt],Y[bt],Pt);Gt(zt.x,zt.y,d+gt)}for(let bt=0,$t=U.length;bt<$t;bt++){const zt=U[bt];ot=at[bt];for(let Jt=0,oe=zt.length;Jt<oe;Jt++){const ge=$(zt[Jt],ot[Jt],Pt);M?Gt(ge.x,ge.y+y[h-1].y,y[h-1].x+gt):Gt(ge.x,ge.y,d+gt)}}}Ct(),Ht();function Ct(){const rt=s.length/3;if(u){let xt=0,gt=W*xt;for(let Pt=0;Pt<j;Pt++){const bt=Vt[Pt];Se(bt[2]+gt,bt[1]+gt,bt[0]+gt)}xt=h+p*2,gt=W*xt;for(let Pt=0;Pt<j;Pt++){const bt=Vt[Pt];Se(bt[0]+gt,bt[1]+gt,bt[2]+gt)}}else{for(let xt=0;xt<j;xt++){const gt=Vt[xt];Se(gt[2],gt[1],gt[0])}for(let xt=0;xt<j;xt++){const gt=Vt[xt];Se(gt[0]+W*h,gt[1]+W*h,gt[2]+W*h)}}i.addGroup(rt,s.length/3-rt,0)}function Ht(){const rt=s.length/3;let xt=0;wt(G,xt),xt+=G.length;for(let gt=0,Pt=U.length;gt<Pt;gt++){const bt=U[gt];wt(bt,xt),xt+=bt.length}i.addGroup(rt,s.length/3-rt,1)}function wt(rt,xt){let gt=rt.length;for(;--gt>=0;){const Pt=gt;let bt=gt-1;bt<0&&(bt=rt.length-1);for(let $t=0,zt=h+p*2;$t<zt;$t++){const Jt=W*$t,oe=W*($t+1),ge=xt+Pt+Jt,O=xt+bt+Jt,Fe=xt+bt+oe,jt=xt+Pt+oe;Wt(ge,O,Fe,jt)}}}function Gt(rt,xt,gt){l.push(rt),l.push(xt),l.push(gt)}function Se(rt,xt,gt){ne(rt),ne(xt),ne(gt);const Pt=s.length/3,bt=v.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);re(bt[0]),re(bt[1]),re(bt[2])}function Wt(rt,xt,gt,Pt){ne(rt),ne(xt),ne(Pt),ne(xt),ne(gt),ne(Pt);const bt=s.length/3,$t=v.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);re($t[0]),re($t[1]),re($t[3]),re($t[1]),re($t[2]),re($t[3])}function ne(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function re(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ap(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ua[s.type]().fromJSON(s)),new Vu(i,t.options)}}const Tp={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(u,1-g),new ct(x,1-m)]:[new ct(o,1-l),new ct(h,1-d),new ct(f,1-g),new ct(p,1-m)]}};function Ap(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wu extends be{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new A,u=new ct,f=new A,g=new A,x=new A;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){const y=i+v*h*s,M=Math.sin(y),T=Math.cos(y);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*M,d.y=t[E].y,d.z=t[E].x*T,a.push(d.x,d.y,d.z),u.x=v/e,u.y=E/(t.length-1),o.push(u.x,u.y);const _=l[3*E+0]*M,w=l[3*E+1],P=l[3*E+0]*T;c.push(_,w,P)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const M=y+v*t.length,T=M,E=M+t.length,_=M+t.length+1,w=M+1;r.push(T,E,w),r.push(_,w,E)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wu(t.points,t.segments,t.phiStart,t.phiLength)}}class ss extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*u-a;for(let y=0;y<c;y++){const M=y*d-r;g.push(M,-v,0),x.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;f.push(y,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xu extends be{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new A,g=new ct;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const m=r+p/i*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){const p=x*(i+1);for(let m=0;m<i;m++){const v=m+p,y=v,M=v+i+1,T=v+i+2,E=v+1;o.push(y,M,E),o.push(M,T,E)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class De extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new A,u=new A,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const v=[],y=m/i,M=a+y*o,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T);let _=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const P=w/e,C=s+P*r;d.x=-E*Math.cos(C),d.y=T,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(P+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const y=h[m][v+1],M=h[m][v],T=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&f.push(y,M,E),(m!==i-1||l<Math.PI)&&f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yn extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],d=[],u=new A,f=new A,g=new A;for(let x=0;x<=i;x++){const p=a+x/i*o;for(let m=0;m<=s;m++){const v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){const m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,y=(s+1)*(x-1)+p,M=(s+1)*x+p;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Kl extends be{constructor(t=new Fu(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,l=new A,c=new ct;let h=new A;const d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),m()}function p(y){h=t.getPointAt(y/e,h);const M=a.normals[y],T=a.binormals[y];for(let E=0;E<=s;E++){const _=E/s*Math.PI*2,w=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+w*T.x,l.y=P*M.y+w*T.y,l.z=P*M.z+w*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const T=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),_=(s+1)*y+M,w=(s+1)*(y-1)+M;g.push(T,E,w),g.push(E,_,w)}}function v(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Kl(new Ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(qc(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Dn(n){const t={};for(let e=0;e<n.length;e++){const i=zs(n[e]);for(const s in i)t[s]=i[s]}return t}function qc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Yu={clone:zs,merge:Dn};var Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new A().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Lp extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ue extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class eM extends ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class nM extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dp extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ip extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Jl extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class iM extends Jl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const yo=new ae,Yc=new A,Zc=new A;class Zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yc),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sa=new A,ra=new wn,ri=new A;class $u extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,ra,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(sa,ra,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new A,$c=new ct,Kc=new ct;class Qn extends $u{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,$c,Kc),e.subVectors(Kc,$c)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Np extends Zu{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}}class Oa extends Jl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Np}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ku extends $u{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Up extends Zu{constructor(){super(new Ku(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sM extends Jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Up}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ms=-90,Ss=1;class El extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);const r=new Qn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);const a=new Qn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);const o=new Qn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);const l=new Qn(Ms,Ss,t,e);l.layers=this.layers,this.add(l);const c=new Qn(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Op extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Jc{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=he(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(he(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class rM extends Ni{constructor(t=10,e=10,i=4473924,s=8947848){i=new kt(i),s=new kt(s);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,f=0,g=-o;u<=e;u++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const x=u===r?i:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}const h=new be;h.setAttribute("position",new Zt(l,3)),h.setAttribute("color",new Zt(c,3));const d=new Ns({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Fp extends Hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Qc(n,t,e,i){const s=Bp(i);switch(e){case du:return n*t;case Er:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case ts:return n*t*2/s.components*s.byteLength;case Fl:return n*t*2/s.components*s.byteLength;case fu:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case Bl:return n*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:case $o:return Math.max(n,16)*Math.max(t,8)/4;case qo:case Zo:return Math.max(n,8)*Math.max(t,8)/2;case Ko:case Jo:case jo:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qo:case Ea:case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gl:case _l:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ta:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bp(n){switch(n){case Bn:case lu:return{byteLength:1,components:1};case xr:case cu:case ni:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case pi:case Il:case jn:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);function Ju(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kp(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,F0=`uniform sampler2D dfgLUT;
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
}`,B0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform float backgroundBlurriness;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,dg=`#define TOON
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
}`,fg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:zp,alphahash_pars_fragment:Hp,alphamap_fragment:Gp,alphamap_pars_fragment:Vp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:$p,begin_vertex:Kp,beginnormal_vertex:Jp,bsdfs:Qp,iridescence_fragment:jp,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:_0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:y0,fog_pars_vertex:b0,fog_fragment:w0,fog_pars_fragment:E0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:D0,lights_toon_pars_fragment:I0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:O0,lights_physical_pars_fragment:F0,lights_fragment_begin:B0,lights_fragment_maps:k0,lights_fragment_end:z0,lightprobes_pars_fragment:H0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:$0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:J0,morphinstance_vertex:Q0,morphcolor_vertex:j0,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:_m,dithering_pars_fragment:xm,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:ym,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Em,skinning_pars_vertex:Tm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Im,transmission_pars_fragment:Nm,uv_pars_fragment:Um,uv_pars_vertex:Om,uv_vertex:Fm,worldpos_vertex:Bm,background_vert:km,background_frag:zm,backgroundCube_vert:Hm,backgroundCube_frag:Gm,cube_vert:Vm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distance_vert:Ym,distance_frag:Zm,equirect_vert:$m,equirect_frag:Km,linedashed_vert:Jm,linedashed_frag:Qm,meshbasic_vert:jm,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:ag,meshphong_vert:og,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:dg,points_vert:fg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:_g,sprite_frag:xg},Lt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},li={basic:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Dn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Dn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Dn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Dn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Dn([Lt.points,Lt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Dn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Dn([Lt.common,Lt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Dn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Dn([Lt.sprite,Lt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Dn([Lt.common,Lt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Dn([Lt.lights,Lt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};li.physical={uniforms:Dn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const aa={r:0,b:0,g:0},vg=new ae,Qu=new ie;Qu.set(-1,0,0,0,1,0,0,0,1);function Mg(n,t,e,i,s,r){const a=new kt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=t.get(y,M)}return y}function g(v){let y=!1;const M=f(v);M===null?p(a,o):M&&M.isColor&&(p(M,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){const M=f(y);M&&M.isCubeTexture?(c===void 0&&(c=new He(new Sn(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:zs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qu),c.material.toneMapped=Me.getTransfer(M.colorSpace)!==Oe,(h!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new He(new ss(2,2),new Ti({name:"BackgroundMaterial",uniforms:zs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Me.getTransfer(M.colorSpace)!==Oe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(aa,qu(n)),e.buffers.color.setClear(aa.r,aa.g,aa.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:x,dispose:m}}function Sg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(U,B,X,D,G){let $=!1;const W=d(U,D,X,B);r!==W&&(r=W,c(r.object)),$=f(U,D,X,G),$&&g(U,D,X,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(U,B,X,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,B,X,D){const G=D.wireframe===!0;let $=i[B.id];$===void 0&&($={},i[B.id]=$);const W=U.isInstancedMesh===!0?U.id:0;let ht=$[W];ht===void 0&&(ht={},$[W]=ht);let Y=ht[X.id];Y===void 0&&(Y={},ht[X.id]=Y);let at=Y[G];return at===void 0&&(at=u(l()),Y[G]=at),at}function u(U){const B=[],X=[],D=[];for(let G=0;G<e;G++)B[G]=0,X[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:D,object:U,attributes:{},index:null}}function f(U,B,X,D){const G=r.attributes,$=B.attributes;let W=0;const ht=X.getAttributes();for(const Y in ht)if(ht[Y].location>=0){const ot=G[Y];let Nt=$[Y];if(Nt===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Nt=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Nt=U.instanceColor)),ot===void 0||ot.attribute!==Nt||Nt&&ot.data!==Nt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(U,B,X,D){const G={},$=B.attributes;let W=0;const ht=X.getAttributes();for(const Y in ht)if(ht[Y].location>=0){let ot=$[Y];ot===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));const Nt={};Nt.attribute=ot,ot&&ot.data&&(Nt.data=ot.data),G[Y]=Nt,W++}r.attributes=G,r.attributesNum=W,r.index=D}function x(){const U=r.newAttributes;for(let B=0,X=U.length;B<X;B++)U[B]=0}function p(U){m(U,0)}function m(U,B){const X=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;X[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),G[U]!==B&&(n.vertexAttribDivisor(U,B),G[U]=B)}function v(){const U=r.newAttributes,B=r.enabledAttributes;for(let X=0,D=B.length;X<D;X++)B[X]!==U[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function y(U,B,X,D,G,$,W){W===!0?n.vertexAttribIPointer(U,B,X,G,$):n.vertexAttribPointer(U,B,X,D,G,$)}function M(U,B,X,D){x();const G=D.attributes,$=X.getAttributes(),W=B.defaultAttributeValues;for(const ht in $){const Y=$[ht];if(Y.location>=0){let at=G[ht];if(at===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),at!==void 0){const ot=at.normalized,Nt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;const j=Vt.buffer,St=Vt.type,Ct=Vt.bytesPerElement,Ht=St===n.INT||St===n.UNSIGNED_INT||at.gpuType===Il;if(at.isInterleavedBufferAttribute){const wt=at.data,Gt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Se=at.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Wt=0;Wt<Y.locationSize;Wt++)m(Y.location+Wt,wt.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Wt=0;Wt<Y.locationSize;Wt++)p(Y.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Wt=0;Wt<Y.locationSize;Wt++)y(Y.location+Wt,Nt/Y.locationSize,St,ot,Gt*Ct,(Se+Nt/Y.locationSize*Wt)*Ct,Ht)}else{if(at.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)m(Y.location+wt,at.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<Y.locationSize;wt++)p(Y.location+wt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let wt=0;wt<Y.locationSize;wt++)y(Y.location+wt,Nt/Y.locationSize,St,ot,Nt*Ct,Nt/Y.locationSize*wt*Ct,Ht)}}else if(W!==void 0){const ot=W[ht];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(Y.location,ot);break;case 3:n.vertexAttrib3fv(Y.location,ot);break;case 4:n.vertexAttrib4fv(Y.location,ot);break;default:n.vertexAttrib1fv(Y.location,ot)}}}}v()}function T(){P();for(const U in i){const B=i[U];for(const X in B){const D=B[X];for(const G in D){const $=D[G];for(const W in $)h($[W].object),delete $[W];delete D[G]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const B=i[U.id];for(const X in B){const D=B[X];for(const G in D){const $=D[G];for(const W in $)h($[W].object),delete $[W];delete D[G]}}delete i[U.id]}function _(U){for(const B in i){const X=i[B];for(const D in X){const G=X[D];if(G[U.id]===void 0)continue;const $=G[U.id];for(const W in $)h($[W].object),delete $[W];delete G[U.id]}}}function w(U){for(const B in i){const X=i[B],D=U.isInstancedMesh===!0?U.id:0,G=X[D];if(G!==void 0){for(const $ in G){const W=G[$];for(const ht in W)h(W[ht].object),delete W[ht];delete G[$]}delete X[D],Object.keys(X).length===0&&delete i[B]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function yg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ui&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==jn&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:E}}function wg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new oi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const v=r?0:i,y=v*4;let M=m.clippingState||null;l.value=M,M=h(g,u,y,f);for(let T=0;T!==y;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=f;y!==x;++y,M+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}class Ql extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Au(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Ps});r.uniforms.tEquirect.value=e;const a=new He(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=fn),new El(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const jc=256,Eg=3,Tg=20,ju=256,td=16,Ag=3,Rg=new A,Cg=new kt;class Fa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new El(1,10,null),this._boxMesh=new He(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Rg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Cg));const p=new El(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jc,vu(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===_r?this._setSize(t.image.length===0?jc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=th(t,!1,!1),i=Math.log2(t)-Eg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=th(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Lg());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/td);for(let a=0;a<=i;a++){const o=Fa.lodToRoughness(a,i);if(a>i-Ag)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(ju*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function th(n,t,e){return new Ql(n,{minFilter:hi,generateMipmaps:t,type:ni,colorSpace:Ra,depthBuffer:e})}function Ar(n,t,e){return new Ti({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:In,blending:Ps,depthTest:!1,depthWrite:!1})}function Pg(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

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
	`)}function Lg(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function Dg(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function eh(){return Ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nh(){return Ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ig(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===qa||f===Ya)if(t.has(u)){const g=t.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new Ql(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===qa||f===Ya,x=f===Os||f===_r;if(g||x){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Fa(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Fa(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===qa?u.mapping=Os:f===Ya&&(u.mapping=_r),u}function l(u){let f=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Ng(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ds("WebGLRenderer: "+i+" extension not supported."),s}}}function Ug(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){const x=g.attributes;for(const p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const v=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Eu:wu,M=new y(Math.ceil(v/3)*6,1),T=M.array;if(x!==null){const _=x.array;m=x.version;for(let w=0,P=0;w<v;w+=3){const C=_[w+0],U=_[w+1],B=_[w+2];T[P++]=C,T[P++]=U,T[P++]=U,T[P++]=B,T[P++]=B,T[P++]=C}}else{m=p.version;for(let _=0,w=0;_<v;_+=3){const P=_+0,C=_+1,U=_+2;T[w++]=P,T[w++]=C,T[w++]=C,T[w++]=U,T[w++]=U,T[w++]=P}}M.version=m;const E=r.get(g);E&&t.remove(E),r.set(g,M)}function u(g){const x=r.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Og(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bg(n,t,e){const i=new WeakMap,s=new We;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*T*4*d),_=new Mu(E,M,T,d);_.type=jn,_.needsUpdate=!0;const w=y*4;for(let C=0;C<d;C++){const U=p[C],B=m[C],X=v[C],D=M*T*4*C;for(let G=0;G<U.count;G++){const $=G*w;f===!0&&(s.fromBufferAttribute(U,G),E[D+$+0]=s.x,E[D+$+1]=s.y,E[D+$+2]=s.z,E[D+$+3]=0),g===!0&&(s.fromBufferAttribute(B,G),E[D+$+4]=s.x,E[D+$+5]=s.y,E[D+$+6]=s.z,E[D+$+7]=0),x===!0&&(s.fromBufferAttribute(X,G),E[D+$+8]=s.x,E[D+$+9]=s.y,E[D+$+10]=s.z,E[D+$+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ct(M,T)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function kg(n,t,e,i,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const zg={[tu]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[iu]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function Hg(n,t,e,i,s,r){const a=new ei(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new be;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const d=new Lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new Ku(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,v=null,y=[],M=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<y.length;_++){const w=y[_];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;const E=a.width,_=a.height;y.length>0&&o===null&&(o=new ei(E,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new ei(E,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&y.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Bs(E,_),r===!0&&(c.format=Fi,c.type=Fs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<y.length;P++){const C=y[P];C.setSize&&C.setSize(E,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===wi&&y.length===0)return!1;if(v=E,E!==null){const _=E.width,w=E.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=wi,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=m,p=!0;let _=a,w=o;for(let P=0;P<y.length;P++){const C=y[P];C.enabled!==!1&&(C.render(T,w,_,E),C.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,d.defines={},Me.getTransfer(g)===Oe&&(d.defines.SRGB_TRANSFER="");const P=zg[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const ed=new Rn,nd=new Bs(1,1),id=new Cu(1),sd=new Mu,rd=new Lf,ad=new Au,ih=[],sh=[],rh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function Hs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Va(n,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function Wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function qg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;oh.set(i),n.uniformMatrix2fv(this.addr,!1,oh),gn(e,i)}}function Yg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;ah.set(i),n.uniformMatrix3fv(this.addr,!1,ah),gn(e,i)}}function Zg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;rh.set(i),n.uniformMatrix4fv(this.addr,!1,rh),gn(e,i)}}function $g(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function jg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function t_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function e_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function n_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function Wa(n){return n.version===0&&(n.compareFunction=gu,n.needsUpdate=!0),n}function i_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Wa(nd):r=ed,e.setTexture2D(t||r,s)}function s_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||rd,s)}function r_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wa(id):r=ad,e.setTextureCube(t||r,s)}function a_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||sd,s)}function o_(n){switch(n){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(n,t){n.uniform1fv(this.addr,t)}function c_(n,t){const e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function h_(n,t){const e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function u_(n,t){const e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function d_(n,t){const e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function f_(n,t){const e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function p_(n,t){const e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function m_(n,t){n.uniform1iv(this.addr,t)}function g_(n,t){n.uniform2iv(this.addr,t)}function __(n,t){n.uniform3iv(this.addr,t)}function x_(n,t){n.uniform4iv(this.addr,t)}function v_(n,t){n.uniform1uiv(this.addr,t)}function M_(n,t){n.uniform2uiv(this.addr,t)}function S_(n,t){n.uniform3uiv(this.addr,t)}function y_(n,t){n.uniform4uiv(this.addr,t)}function b_(n,t,e){const i=this.cache,s=t.length,r=Va(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Wa(nd):a=ed;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function w_(n,t,e){const i=this.cache,s=t.length,r=Va(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rd,r[a])}function E_(n,t,e){const i=this.cache,s=t.length,r=Va(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wa(id):a=ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function T_(n,t,e){const i=this.cache,s=t.length,r=Va(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sd,r[a])}function A_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return v_;case 36294:return M_;case 36295:return S_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}class R_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}}class C_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}}class P_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function lh(n,t){n.seq.push(t),n.map[t.id]=t}function L_(n,t,e){const i=n.name,s=i.length;for(bo.lastIndex=0;;){const r=bo.exec(i),a=bo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lh(e,c===void 0?new R_(o,n,t):new C_(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new P_(o),lh(e,d)),e=d}}}class Ma{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);L_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function ch(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const D_=37297;let I_=0;function N_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const hh=new ie;function U_(n){Me._getMatrix(hh,Me.workingColorSpace,n);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Ca:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N_(n.getShaderSource(t),o)}else return r}function O_(n,t){const e=U_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F_={[tu]:"Linear",[eu]:"Reinhard",[nu]:"Cineon",[iu]:"ACESFilmic",[ru]:"AgX",[au]:"Neutral",[su]:"Custom"};function B_(n,t){const e=F_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oa=new A;function k_(){Me.getLuminanceCoefficients(oa);const n=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function H_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ar(n){return n!==""}function dh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(n){return n.replace(V_,W_)}function W_(n,t){const e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tl(e)}const X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(n){return n.replace(X_,q_)}function q_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Y_={[lr]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Z_(n){return Y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $_={[_r]:"ENVMAP_MODE_REFRACTION"};function K_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const J_={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function Q_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":J_[n.combine]||"ENVMAP_BLENDING_NONE"}function j_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K_(e),d=Q_(e),u=z_(e),f=H_(r),g=s.createProgram();let x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ar).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(x=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?fe.tonemapping_pars_fragment:"",e.toneMapping!==wi?B_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,O_("linearToOutputTexel",e.outputColorSpace),k_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),a=Tl(a),a=dh(a,e),a=fh(a,e),o=Tl(o),o=dh(o,e),o=fh(o,e),a=ph(a),o=ph(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=m+x+a,y=m+p+o,M=ch(s,s.VERTEX_SHADER,v),T=ch(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(T)||"",D=U.trim(),G=B.trim(),$=X.trim();let W=!0,ht=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{const Y=uh(s,M,"vertex"),at=uh(s,T,"fragment");Ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+at)}else D!==""?Qt("WebGLProgram: Program Info Log:",D):(G===""||$==="")&&(ht=!1);ht&&(C.diagnostics={runnable:W,programLog:D,vertexShader:{log:G,prefix:x},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(T),_=new Ma(s,g),w=G_(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,D_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let tx=0;class ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new nx(t),e.set(t,i)),i}}class nx{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}}function ix(n){return n===ts||n===Ea||n===Ta}function sx(n,t,e,i,s,r){const a=new Su,o=new ex,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,P,C,U,B){const X=C.fog,D=U.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||G,$),ht=u[_.type];let Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&Qt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const at=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ot=at!==void 0?at.length:0;let Nt=0;D.morphAttributes.position!==void 0&&(Nt=1),D.morphAttributes.normal!==void 0&&(Nt=2),D.morphAttributes.color!==void 0&&(Nt=3);let Vt,j,St,Ct;if(ht){const lt=li[ht];Vt=lt.vertexShader,j=lt.fragmentShader}else{Vt=_.vertexShader,j=_.fragmentShader;const lt=o.getVertexShaderStage(_),Tt=o.getFragmentShaderStage(_);o.update(_,lt,Tt),St=lt.id,Ct=Tt.id}const Ht=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,Wt=!!_.map,ne=!!_.matcap,re=!!W,rt=re&&W.isPMREMTexture===!0,xt=!!_.aoMap,gt=!!_.lightMap,Pt=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,$t=!!_.displacementMap,zt=!!_.emissiveMap,Jt=!!_.metalnessMap,oe=!!_.roughnessMap,ge=_.anisotropy>0,O=_.clearcoat>0,Fe=_.diffuseRoughness>0,jt=_.dispersion>0,Ee=_.retroreflectivity>0,ft=_.iridescence>0,Be=_.sheen>0,It=_.transmission>0,Kt=ge&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,S=O&&!!_.clearcoatNormalMap,z=O&&!!_.clearcoatRoughnessMap,ut=Fe&&!!_.diffuseRoughnessMap,tt=ft&&!!_.iridescenceMap,pt=ft&&!!_.iridescenceThicknessMap,mt=Be&&!!_.sheenColorMap,Z=Be&&!!_.sheenRoughnessMap,et=!!_.specularMap,vt=!!_.specularColorMap,I=!!_.specularIntensityMap,nt=It&&!!_.transmissionMap,Q=It&&!!_.thicknessMap,L=!!_.gradientMap,F=!!_.alphaMap,k=_.alphaTest>0,J=!!_.alphaHash,it=!!_.extensions;let K=wi;_.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(K=n.toneMapping);const _t=rt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Et={shaderID:ht,shaderType:_.type,shaderName:_.name,vertexShader:Vt,fragmentShader:j,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,outputColorSpace:Ht===null?n.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:ne,envMap:re,envMapMode:re&&W.mapping,envMapPMREM:rt,envMapMaxLod:rt?_t.length-1:null,envMapSize:rt?_t[0].width:null,aoMap:xt,lightMap:gt,bumpMap:Pt,normalMap:bt,displacementMap:$t,emissiveMap:zt,normalMapObjectSpace:bt&&_.normalMapType===jd,normalMapTangentSpace:bt&&_.normalMapType===Aa,packedNormalMap:bt&&_.normalMapType===Aa&&ix(_.normalMap.format),metalnessMap:Jt,roughnessMap:oe,anisotropy:ge,anisotropyMap:Kt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Fe,diffuseRoughnessMap:ut,dispersion:jt,retroreflection:Ee,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:Be,sheenColorMap:mt,sheenRoughnessMap:Z,specularMap:et,specularColorMap:vt,specularIntensityMap:I,transmission:It,transmissionMap:nt,thicknessMap:Q,gradientMap:L,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:F,alphaTest:k,alphaHash:J,combine:_.combine,mapUv:Wt&&f(_.map.channel),aoMapUv:xt&&f(_.aoMap.channel),lightMapUv:gt&&f(_.lightMap.channel),bumpMapUv:Pt&&f(_.bumpMap.channel),normalMapUv:bt&&f(_.normalMap.channel),displacementMapUv:$t&&f(_.displacementMap.channel),emissiveMapUv:zt&&f(_.emissiveMap.channel),metalnessMapUv:Jt&&f(_.metalnessMap.channel),roughnessMapUv:oe&&f(_.roughnessMap.channel),anisotropyMapUv:Kt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:et&&f(_.specularMap.channel),specularColorMapUv:vt&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:nt&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:F&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||ge),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Wt||F),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:wt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(lt=>lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Oe,decodeVideoTextureEmissive:zt&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mn,flipSided:_.side===In,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(w,_),m(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const w=u[_.type];let P;if(w){const C=li[w];P=Yu.clone(C.uniforms)}else P=_.uniforms;return P}function y(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new j_(n,w,_,s),c.push(P),h.set(w,P)),P}function M(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function rx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ax(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _h(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,p,m){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);const y=o(u,f,g,x,p,m);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(u,f,g,x,p,m){const v=o(u,f,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||ax),i.length>1&&i.sort(f||gh),s.length>1&&s.sort(f||gh)}function d(){for(let u=t,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ox(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new _h,n.set(i,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function lx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new kt};break;case"SpotLight":e={position:new A,direction:new A,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function cx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let hx=0;function ux(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dx(n){const t=new lx,e=cx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const s=new A,r=new ae,a=new ae;function o(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,y=0,M=0,T=0,E=0,_=0,w=0,P=0,C=0;c.sort(ux);for(let B=0,X=c.length;B<X;B++){const D=c[B],G=D.color,$=D.intensity,W=D.distance;let ht=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ts?ht=D.shadow.map.texture:ht=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*$,d+=G.g*$,u+=G.b*$;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],$);C++}else if(D.isSunLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const at=D.shadow,ot=e.get(D);ot.shadowIntensity=at.intensity,ot.shadowBias=at.bias,ot.shadowNormalBias=at.normalBias,ot.shadowRadius=at.radius,ot.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),i.sunShadow[g]=ot,i.sunShadowMap[g]=ht;const Nt=at.getViewportCount();for(let Vt=0;Vt<Nt;Vt++)i.sunShadowMatrix[x+Vt]=at.getMatrix(Vt),i.sunShadowCascade[x+Vt]=at._cascadeData[Vt];x+=Nt,g++}i.sun[f]=Y,f++}else if(D.isDirectionalLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const at=D.shadow,ot=e.get(D);ot.shadowIntensity=at.intensity,ot.shadowBias=at.bias,ot.shadowNormalBias=at.normalBias,ot.shadowRadius=at.radius,ot.shadowMapSize=at.mapSize,i.directionalShadow[p]=ot,i.directionalShadowMap[p]=ht,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=Y,p++}else if(D.isSpotLight){const Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(G).multiplyScalar($),Y.distance=W,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[v]=Y;const at=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,at.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[v]=at.matrix,D.castShadow){const ot=e.get(D);ot.shadowIntensity=at.intensity,ot.shadowBias=at.bias,ot.shadowNormalBias=at.normalBias,ot.shadowRadius=at.radius,ot.shadowMapSize=at.mapSize,i.spotShadow[v]=ot,i.spotShadowMap[v]=ht,_++}v++}else if(D.isRectAreaLight){const Y=t.get(D);Y.color.copy(G).multiplyScalar($),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=Y,y++}else if(D.isPointLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const at=D.shadow,ot=e.get(D);ot.shadowIntensity=at.intensity,ot.shadowBias=at.bias,ot.shadowNormalBias=at.normalBias,ot.shadowRadius=at.radius,ot.shadowMapSize=at.mapSize,ot.shadowCameraNear=at.camera.near,ot.shadowCameraFar=at.camera.far,i.pointShadow[m]=ot,i.pointShadowMap[m]=ht,i.pointShadowMatrix[m]=D.shadow.matrix,E++}i.point[m]=Y,m++}else if(D.isHemisphereLight){const Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar($),Y.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[M]=Y,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const U=i.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==y||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==w||U.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=y,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=w,U.numLightProbes=C,i.version=hx++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,p=0;const m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}else if(M.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(M.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function xh(n){const t=new dx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fx(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new xh(n),t.set(s,[o])):r>=a.length?(o=new xh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`,gx=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],_x=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],vh=new ae,js=new A,wo=new A;function xx(n,t,e){let i=new Sr;const s=new ct,r=new ct,a=new We,o=new Dp,l=new Ip,c={},h=e.maxTextureSize,d={[Qi]:In,[In]:Qi,[Mn]:Mn},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:px,fragmentShader:mx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new He(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let m=this.type;this.render=function(E,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Pd&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);const P=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ps),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const X=m!==this.type;X&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=E.length;D<G;D++){const $=E[D],W=$.shadow;if(W===void 0){Qt("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ht=W.getFrameExtents();s.multiply(ht),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,W.mapSize.y=r.y));const Y=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===sr){if($.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ei(s.x,s.y,{format:ts,type:ni,minFilter:fn,magFilter:fn,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Bs(s.x,s.y,jn),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=ki,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn}else $.isPointLight?(W.map=new Ql(s.x),W.map.depthTexture=new Cu(s.x,pi)):(W.map=new ei(s.x,s.y),W.map.depthTexture=new Bs(s.x,s.y,pi)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=ki,this.type===lr?(W.map.depthTexture.compareFunction=Y?mu:pu,W.map.depthTexture.minFilter=fn,W.map.depthTexture.magFilter=fn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const at=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,w);const ot=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let Nt=0;Nt<at;Nt++){const Vt=W.getCamera(Nt);if($.isPointLight){const j=W.camera,St=W.matrix,Ct=$.distance||j.far;Ct!==j.far&&(j.far=Ct,j.updateProjectionMatrix()),js.setFromMatrixPosition($.matrixWorld),j.position.copy(js),wo.copy(j.position),wo.add(gx[Nt]),j.up.copy(_x[Nt]),j.lookAt(wo),j.updateMatrixWorld(),St.makeTranslation(-js.x,-js.y,-js.z),vh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(vh,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Nt),n.clear();else{Nt===0&&(n.setRenderTarget(W.map),n.clear());const j=W.getViewport(Nt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(a)}i=W.getFrustum(Nt),M(_,w,Vt,$,ot,this.type)}W.isPointLightShadow!==!0&&this.type===sr&&v(W,w),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(P,C,U)};function v(E,_){const w=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ei(s.x,s.y,{format:ts,type:ni}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,w,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,w,f,x,null)}function y(E,_,w,P){let C=null;const U=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const B=C.uuid,X=_.uuid;let D=c[B];D===void 0&&(D={},c[B]=D);let G=D[X];G===void 0&&(G=C.clone(),D[X]=G,_.addEventListener("dispose",T)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,P===sr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const B=n.properties.get(C);B.light=w}return C}function M(E,_,w,P,C,U){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===sr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const D=t.update(E),G=E.material;if(Array.isArray(G)){const $=D.groups;for(let W=0,ht=$.length;W<ht;W++){const Y=$[W],at=G[Y.materialIndex];if(at&&at.visible){const ot=y(E,at,P,U);E.onBeforeShadow(n,E,_,w,D,ot,Y),n.renderBufferDirect(w,null,D,ot,E,Y),E.onAfterShadow(n,E,_,w,D,ot,Y)}}}else if(G.visible){const $=y(E,G,P,U);E.onBeforeShadow(n,E,_,w,D,$,null),n.renderBufferDirect(w,null,D,$,E,null),E.onAfterShadow(n,E,_,w,D,$,null)}}const X=E.children;for(let D=0,G=X.length;D<G;D++)M(X[D],_,w,P,C,U)}function T(E){E.target.removeEventListener("dispose",T);for(const w in c){const P=c[w],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function vx(n,t){function e(){let I=!1;const nt=new We;let Q=null;const L=new We(0,0,0,0);return{setMask:function(F){Q!==F&&!I&&(n.colorMask(F,F,F,F),Q=F)},setLocked:function(F){I=F},setClear:function(F,k,J,it,K){K===!0&&(F*=it,k*=it,J*=it),nt.set(F,k,J,it),L.equals(nt)===!1&&(n.clearColor(F,k,J,it),L.copy(nt))},reset:function(){I=!1,Q=null,L.set(-1,0,0,0)}}}function i(){let I=!1,nt=!1,Q=null,L=null,F=null;return{setReversed:function(k){if(nt!==k){const J=t.get("EXT_clip_control");k?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),nt=k;const it=F;F=null,this.setClear(it)}},getReversed:function(){return nt},setTest:function(k){k?wt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(k){Q!==k&&!I&&(n.depthMask(k),Q=k)},setFunc:function(k){if(nt&&(k=hf[k]),L!==k){switch(k){case Bo:n.depthFunc(n.NEVER);break;case ko:n.depthFunc(n.ALWAYS);break;case zo:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case Go:n.depthFunc(n.GEQUAL);break;case Vo:n.depthFunc(n.GREATER);break;case Wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}L=k}},setLocked:function(k){I=k},setClear:function(k){F!==k&&(F=k,nt&&(k=1-k),n.clearDepth(k))},reset:function(){I=!1,Q=null,L=null,F=null,nt=!1}}}function s(){let I=!1,nt=null,Q=null,L=null,F=null,k=null,J=null,it=null,K=null;return{setTest:function(_t){I||(_t?wt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(_t){nt!==_t&&!I&&(n.stencilMask(_t),nt=_t)},setFunc:function(_t,Et,lt){(Q!==_t||L!==Et||F!==lt)&&(n.stencilFunc(_t,Et,lt),Q=_t,L=Et,F=lt)},setOp:function(_t,Et,lt){(k!==_t||J!==Et||it!==lt)&&(n.stencilOp(_t,Et,lt),k=_t,J=Et,it=lt)},setLocked:function(_t){I=_t},setClear:function(_t){K!==_t&&(n.clearStencil(_t),K=_t)},reset:function(){I=!1,nt=null,Q=null,L=null,F=null,k=null,J=null,it=null,K=null}}}const r=new e,a=new i,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,y=null,M=null,T=null,E=null,_=null,w=new kt(0,0,0),P=0,C=!1,U=null,B=null,X=null,D=null,G=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ht=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ht>=1):Y.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ht>=2);let at=null,ot={};const Nt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),j=new We().fromArray(Nt),St=new We().fromArray(Vt);function Ct(I,nt,Q,L){const F=new Uint8Array(4),k=n.createTexture();n.bindTexture(I,k),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<Q;J++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,L,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(nt+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return k}const Ht={};Ht[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Ht[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ht[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(n.DEPTH_TEST),a.setFunc(gr),Pt(!1),bt(ac),wt(n.CULL_FACE),xt(Ps);function wt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Gt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Se(I,nt){return u[I]!==nt?(n.bindFramebuffer(I,nt),u[I]=nt,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Wt(I,nt){let Q=g,L=!1;if(I){Q=f.get(nt),Q===void 0&&(Q=[],f.set(nt,Q));const F=I.textures;if(Q.length!==F.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let k=0,J=F.length;k<J;k++)Q[k]=n.COLOR_ATTACHMENT0+k;Q.length=F.length,L=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,L=!0);L&&n.drawBuffers(Q)}function ne(I){return x!==I?(n.useProgram(I),x=I,!0):!1}const re={[bs]:n.FUNC_ADD,[Dd]:n.FUNC_SUBTRACT,[Id]:n.FUNC_REVERSE_SUBTRACT};re[Nd]=n.MIN,re[Ud]=n.MAX;const rt={[Od]:n.ZERO,[Fd]:n.ONE,[Bd]:n.SRC_COLOR,[Qh]:n.SRC_ALPHA,[Wd]:n.SRC_ALPHA_SATURATE,[Gd]:n.DST_COLOR,[zd]:n.DST_ALPHA,[kd]:n.ONE_MINUS_SRC_COLOR,[jh]:n.ONE_MINUS_SRC_ALPHA,[Vd]:n.ONE_MINUS_DST_COLOR,[Hd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[Zd]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(I,nt,Q,L,F,k,J,it,K,_t){if(I===Ps){p===!0&&(Gt(n.BLEND),p=!1);return}if(p===!1&&(wt(n.BLEND),p=!0),I!==Ld){if(I!==m||_t!==C){if((v!==bs||T!==bs)&&(n.blendEquation(n.FUNC_ADD),v=bs,T=bs),_t)switch(I){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mr:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ae("WebGLState: Invalid blending: ",I);break}else switch(I){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oc:Ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ae("WebGLState: Invalid blending: ",I);break}y=null,M=null,E=null,_=null,w.set(0,0,0),P=0,m=I,C=_t}return}F=F||nt,k=k||Q,J=J||L,(nt!==v||F!==T)&&(n.blendEquationSeparate(re[nt],re[F]),v=nt,T=F),(Q!==y||L!==M||k!==E||J!==_)&&(n.blendFuncSeparate(rt[Q],rt[L],rt[k],rt[J]),y=Q,M=L,E=k,_=J),(it.equals(w)===!1||K!==P)&&(n.blendColor(it.r,it.g,it.b,K),w.copy(it),P=K),m=I,C=!1}function gt(I,nt){I.side===Mn?Gt(n.CULL_FACE):wt(n.CULL_FACE);let Q=I.side===In;nt&&(Q=!Q),Pt(Q),I.blending===Ls&&I.transparent===!1?xt(Ps):xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const L=I.stencilWrite;o.setTest(L),L&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),zt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function bt(I){I!==Rd?(wt(n.CULL_FACE),I!==B&&(I===ac?n.cullFace(n.BACK):I===Cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),B=I}function $t(I){I!==X&&(W&&n.lineWidth(I),X=I)}function zt(I,nt,Q){I?(wt(n.POLYGON_OFFSET_FILL),(D!==nt||G!==Q)&&(D=nt,G=Q,a.getReversed()&&(nt=-nt,Q=-Q),n.polygonOffset(nt,Q))):Gt(n.POLYGON_OFFSET_FILL)}function Jt(I){I?wt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function oe(I){I===void 0&&(I=n.TEXTURE0+$-1),at!==I&&(n.activeTexture(I),at=I)}function ge(I,nt,Q){Q===void 0&&(at===null?Q=n.TEXTURE0+$-1:Q=at);let L=ot[Q];L===void 0&&(L={type:void 0,texture:void 0},ot[Q]=L),(L.type!==I||L.texture!==nt)&&(at!==Q&&(n.activeTexture(Q),at=Q),n.bindTexture(I,nt||Ht[I]),L.type=I,L.texture=nt)}function O(){const I=ot[at];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(I){Ae("WebGLState:",I)}}function jt(){try{n.compressedTexImage3D(...arguments)}catch(I){Ae("WebGLState:",I)}}function Ee(){try{n.texSubImage2D(...arguments)}catch(I){Ae("WebGLState:",I)}}function ft(){try{n.texSubImage3D(...arguments)}catch(I){Ae("WebGLState:",I)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ae("WebGLState:",I)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ae("WebGLState:",I)}}function Kt(){try{n.texStorage2D(...arguments)}catch(I){Ae("WebGLState:",I)}}function R(){try{n.texStorage3D(...arguments)}catch(I){Ae("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){Ae("WebGLState:",I)}}function z(){try{n.texImage3D(...arguments)}catch(I){Ae("WebGLState:",I)}}function ut(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function tt(I,nt){d[I]!==nt&&(n.pixelStorei(I,nt),d[I]=nt)}function pt(I){j.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function mt(I){St.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function Z(I,nt){let Q=c.get(nt);Q===void 0&&(Q=new WeakMap,c.set(nt,Q));let L=Q.get(I);L===void 0&&(L=n.getUniformBlockIndex(nt,I.name),n.uniformBlockBinding(nt,L,L),Q.set(I,L))}function et(I,nt,Q){const F=c.get(nt).get(I);l[F]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,F,Q),l[F]=Q)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},at=null,ot={},u={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,y=null,M=null,T=null,E=null,_=null,w=new kt(0,0,0),P=0,C=!1,U=null,B=null,X=null,D=null,G=null,j.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Gt,bindFramebuffer:Se,drawBuffers:Wt,useProgram:ne,setBlending:xt,setMaterial:gt,setFlipSided:Pt,setCullFace:bt,setLineWidth:$t,setPolygonOffset:zt,setScissorTest:Jt,activeTexture:oe,bindTexture:ge,unbindTexture:O,compressedTexImage2D:Fe,compressedTexImage3D:jt,texImage2D:S,texImage3D:z,pixelStorei:tt,getParameter:ut,updateUBOMapping:Z,uniformBlockBinding:et,texStorage2D:Kt,texStorage3D:R,texSubImage2D:Ee,texSubImage3D:ft,compressedTexSubImage2D:Be,compressedTexSubImage3D:It,scissor:pt,viewport:mt,reset:vt}}function Mx(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Pa("canvas")}function v(R,S,z){let ut=1;const tt=Kt(R);if((tt.width>z||tt.height>z)&&(ut=z/Math.max(tt.width,tt.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const pt=Math.floor(ut*tt.width),mt=Math.floor(ut*tt.height);u===void 0&&(u=m(pt,mt));const Z=S?m(pt,mt):u;return Z.width=pt,Z.height=mt,Z.getContext("2d").drawImage(R,0,0,pt,mt),Qt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+mt+")."),Z}else return"data"in R&&Qt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function y(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,S,z,ut,tt,pt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let mt;ut&&(mt=t.get("EXT_texture_norm16"),mt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&mt&&(Z=mt.R16_EXT),z===n.SHORT&&mt&&(Z=mt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),S===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&mt&&(Z=mt.RG16_EXT),z===n.SHORT&&mt&&(Z=mt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&mt&&(Z=mt.RGB16_EXT),z===n.SHORT&&mt&&(Z=mt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){const et=pt?Ca:Me.getTransfer(tt);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=et===Oe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&mt&&(Z=mt.RGBA16_EXT),z===n.SHORT&&mt&&(Z=mt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(R,S){let z;return R?S===null||S===pi||S===Fs?z=n.DEPTH24_STENCIL8:S===jn?z=n.DEPTH32F_STENCIL8:S===xr&&(z=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===pi||S===Fs?z=n.DEPTH_COMPONENT24:S===jn?z=n.DEPTH_COMPONENT32F:S===xr&&(z=n.DEPTH_COMPONENT16),z}function w(R,S){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==bn&&R.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){const S=new WeakRef(R);i.get(R).__ref=S,g.add(S),x.register(R,S,S)}function C(R){const S=i.get(R).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function U(R){X(R.target)}function B(R){D(R.target)}function X(R){R.removeEventListener("dispose",U),C(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",B),C(R),ht(R)}function G(){for(const R of g){const S=R.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):X(S))}g.clear(),d.clear()}function $(R){const S=i.get(R);if(S.__webglInit===void 0)return;const z=R.source,ut=f.get(z);if(ut){const tt=ut[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&W(R),Object.keys(ut).length===0&&f.delete(z)}i.remove(R)}function W(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const z=R.source,ut=f.get(z);delete ut[S.__cacheKey],a.memory.textures--}function ht(R){const S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&X(z),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let pt=0;pt<S.__webglFramebuffer[tt].length;pt++)n.deleteFramebuffer(S.__webglFramebuffer[tt][pt]);else n.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[tt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ut=R.textures;for(let tt=0,pt=ut.length;tt<pt;tt++){const mt=i.get(ut[tt]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(ut[tt])}i.remove(R)}let Y=0;function at(){Y=0}function ot(){return Y}function Nt(R){Y=R}function Vt(){const R=Y;return R>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function j(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function St(R,S){const z=i.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const ut=R.image;if(ut===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(z,R,S);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function Ct(R,S){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){gt(z,R,S);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Ht(R,S){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){gt(z,R,S);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function wt(R,S){const z=i.get(R);if(R.version>0&&z.__version!==R.version){Pt(z,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}const Gt={[ji]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Xo]:n.MIRRORED_REPEAT},Se={[bn]:n.NEAREST,[Jd]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},Wt={[ef]:n.NEVER,[gu]:n.ALWAYS,[nf]:n.LESS,[pu]:n.LEQUAL,[sf]:n.EQUAL,[mu]:n.GEQUAL,[rf]:n.GREATER,[af]:n.NOTEQUAL};function ne(R,S){if(S.type===jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===Za||S.magFilter===Pr||S.magFilter===hi||S.minFilter===fn||S.minFilter===Za||S.minFilter===Pr||S.minFilter===hi)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Gt[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Gt[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Gt[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Se[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Se[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bn||S.minFilter!==Pr&&S.minFilter!==hi||S.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U),P(S));const ut=S.source;let tt=f.get(ut);tt===void 0&&(tt={},f.set(ut,tt));const pt=j(S);if(pt!==R.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[pt].usedTimes++;const mt=tt[R.__cacheKey];mt!==void 0&&(tt[R.__cacheKey].usedTimes--,mt.usedTimes===0&&W(S)),R.__cacheKey=pt,R.__webglTexture=tt[pt].texture}return z}function rt(R,S,z){return Math.floor(Math.floor(R/z)/S)}function xt(R,S,z,ut){const pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,ut,S.data);else{pt.sort((I,nt)=>I.start-nt.start);let mt=0;for(let I=1;I<pt.length;I++){const nt=pt[mt],Q=pt[I],L=nt.start+nt.count,F=rt(Q.start,S.width,4),k=rt(nt.start,S.width,4);Q.start<=L+1&&F===k&&rt(Q.start+Q.count-1,S.width,4)===F?nt.count=Math.max(nt.count,Q.start+Q.count-nt.start):(++mt,pt[mt]=Q)}pt.length=mt+1;const Z=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,nt=pt.length;I<nt;I++){const Q=pt[I],L=Math.floor(Q.start/4),F=Math.ceil(Q.count/4),k=L%S.width,J=Math.floor(L/S.width),it=F,K=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,k),e.pixelStorei(n.UNPACK_SKIP_ROWS,J),e.texSubImage2D(n.TEXTURE_2D,0,k,J,it,K,z,ut,S.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function gt(R,S,z){let ut=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=n.TEXTURE_3D);const tt=re(R,S),pt=S.source;e.bindTexture(ut,R.__webglTexture,n.TEXTURE0+z);const mt=i.get(pt);if(pt.version!==mt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const K=Me.getPrimaries(Me.workingColorSpace),_t=S.colorSpace===Ui?null:Me.getPrimaries(S.colorSpace),Et=S.colorSpace===Ui||K===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let et=v(S.image,!1,s.maxTextureSize);et=It(S,et);const vt=r.convert(S.format,S.colorSpace),I=r.convert(S.type);let nt=E(S.internalFormat,vt,I,S.normalized,S.colorSpace,S.isVideoTexture);ne(ut,S);let Q;const L=S.mipmaps,F=S.isVideoTexture!==!0,k=mt.__version===void 0||tt===!0,J=pt.dataReady,it=w(S,et);if(S.isDepthTexture)nt=_(S.format===Fi,S.type),k&&(F?e.texStorage2D(n.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,vt,I,null));else if(S.isDataTexture)if(L.length>0){F&&k&&e.texStorage2D(n.TEXTURE_2D,it,nt,L[0].width,L[0].height);for(let K=0,_t=L.length;K<_t;K++)Q=L[K],F?J&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Q.width,Q.height,vt,I,Q.data):e.texImage2D(n.TEXTURE_2D,K,nt,Q.width,Q.height,0,vt,I,Q.data);S.generateMipmaps=!1}else F?(k&&e.texStorage2D(n.TEXTURE_2D,it,nt,et.width,et.height),J&&xt(S,et,vt,I)):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,vt,I,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){F&&k&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,nt,L[0].width,L[0].height,et.depth);for(let K=0,_t=L.length;K<_t;K++)if(Q=L[K],S.format!==ui)if(vt!==null)if(F){if(J)if(S.layerUpdates.size>0){const Et=Qc(Q.width,Q.height,S.format,S.type);for(const lt of S.layerUpdates){const Tt=Q.data.subarray(lt*Et/Q.data.BYTES_PER_ELEMENT,(lt+1)*Et/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,lt,Q.width,Q.height,1,vt,Tt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Q.width,Q.height,et.depth,vt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,nt,Q.width,Q.height,et.depth,0,Q.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?J&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Q.width,Q.height,et.depth,vt,I,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,nt,Q.width,Q.height,et.depth,0,vt,I,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{F&&k&&e.texStorage2D(n.TEXTURE_2D,it,nt,L[0].width,L[0].height);for(let K=0,_t=L.length;K<_t;K++)Q=L[K],S.format!==ui?vt!==null?F?J&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,K,nt,Q.width,Q.height,0,Q.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?J&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Q.width,Q.height,vt,I,Q.data):e.texImage2D(n.TEXTURE_2D,K,nt,Q.width,Q.height,0,vt,I,Q.data)}else if(S.isDataArrayTexture)if(F){if(k&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,nt,et.width,et.height,et.depth),J)if(S.layerUpdates.size>0){const K=Qc(et.width,et.height,S.format,S.type);for(const _t of S.layerUpdates){const Et=et.data.subarray(_t*K/et.data.BYTES_PER_ELEMENT,(_t+1)*K/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,et.width,et.height,1,vt,I,Et)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,I,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,vt,I,et.data);else if(S.isData3DTexture)F?(k&&e.texStorage3D(n.TEXTURE_3D,it,nt,et.width,et.height,et.depth),J&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,I,et.data)):e.texImage3D(n.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,vt,I,et.data);else if(S.isFramebufferTexture){if(k)if(F)e.texStorage2D(n.TEXTURE_2D,it,nt,et.width,et.height);else{let K=et.width,_t=et.height;for(let Et=0;Et<it;Et++)e.texImage2D(n.TEXTURE_2D,Et,nt,K,_t,0,vt,I,null),K>>=1,_t>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),et.parentNode!==K){K.appendChild(et),d.add(S),K.onpaint=_t=>{const Et=_t.changedElements;for(const lt of d)Et.includes(lt.image)&&(lt.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{const Et=n.RGBA,lt=n.RGBA,Tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Et,lt,Tt,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(L.length>0){if(F&&k){const K=Kt(L[0]);e.texStorage2D(n.TEXTURE_2D,it,nt,K.width,K.height)}for(let K=0,_t=L.length;K<_t;K++)Q=L[K],F?J&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,vt,I,Q):e.texImage2D(n.TEXTURE_2D,K,nt,vt,I,Q);S.generateMipmaps=!1}else if(F){if(k){const K=Kt(et);e.texStorage2D(n.TEXTURE_2D,it,nt,K.width,K.height)}J&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,I,et)}else e.texImage2D(n.TEXTURE_2D,0,nt,vt,I,et);y(S)&&S.mipmapsAutoUpdate===!0&&M(ut),mt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Pt(R,S,z){if(S.image.length!==6)return;const ut=re(R,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const pt=i.get(tt);if(tt.version!==pt.__version||ut===!0){e.activeTexture(n.TEXTURE0+z);const mt=Me.getPrimaries(Me.workingColorSpace),Z=S.colorSpace===Ui?null:Me.getPrimaries(S.colorSpace),et=S.colorSpace===Ui||mt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const vt=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let lt=0;lt<6;lt++)!vt&&!I?nt[lt]=v(S.image[lt],!0,s.maxCubemapSize):nt[lt]=I?S.image[lt].image:S.image[lt],nt[lt]=It(S,nt[lt]);const Q=nt[0],L=r.convert(S.format,S.colorSpace),F=r.convert(S.type);let k=E(S.internalFormat,L,F,S.normalized,S.colorSpace);const J=S.isVideoTexture!==!0,it=pt.__version===void 0||ut===!0,K=tt.dataReady;let _t=w(S,Q);ne(n.TEXTURE_CUBE_MAP,S);let Et;if(S.isDepthTexture){if(k=_(S.format===Fi,S.type),it)if(J)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,k,Q.width,Q.height);else for(let lt=0;lt<6;lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,k,Q.width,Q.height,0,L,F,null)}else if(vt){J&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,k,Q.width,Q.height);for(let lt=0;lt<6;lt++){Et=nt[lt].mipmaps;for(let Tt=0;Tt<Et.length;Tt++){const Yt=Et[Tt];S.format!==ui?L!==null?J?K&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Yt.width,Yt.height,L,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,k,Yt.width,Yt.height,0,Yt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Yt.width,Yt.height,L,F,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,k,Yt.width,Yt.height,0,L,F,Yt.data)}}}else{if(Et=S.mipmaps,J&&it){Et.length>0&&_t++;const lt=Kt(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,k,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(I){J?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,nt[lt].width,nt[lt].height,L,F,nt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,k,nt[lt].width,nt[lt].height,0,L,F,nt[lt].data);for(let Tt=0;Tt<Et.length;Tt++){const te=Et[Tt].image[lt].image;J?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,te.width,te.height,L,F,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,k,te.width,te.height,0,L,F,te.data)}}else{J?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,L,F,nt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,k,L,F,nt[lt]);for(let Tt=0;Tt<Et.length;Tt++){const Yt=Et[Tt];J?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,L,F,Yt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,k,L,F,Yt.image[lt])}}}y(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function bt(R,S,z,ut,tt,pt){const mt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),et=E(z.internalFormat,mt,Z,z.normalized,z.colorSpace),vt=i.get(S),I=i.get(z);if(I.__renderTarget=S,!vt.__hasExternalTextures){const nt=Math.max(1,S.width>>pt),Q=Math.max(1,S.height>>pt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,et,nt,Q,S.depth,0,mt,Z,null):e.texImage2D(tt,pt,et,nt,Q,0,mt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ft(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,tt,I.__webglTexture,0,Ee(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,tt,I.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(R,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const ut=S.depthTexture,tt=ut&&ut.isDepthTexture?ut.type:null,pt=_(S.stencilBuffer,tt),mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(S),pt,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(S),pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,R)}else{const ut=S.textures;for(let tt=0;tt<ut.length;tt++){const pt=ut[tt],mt=r.convert(pt.format,pt.colorSpace),Z=r.convert(pt.type),et=E(pt.internalFormat,mt,Z,pt.normalized,pt.colorSpace);ft(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(S),et,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(S),et,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,et,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(R,S,z){const ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=i.get(S.depthTexture);tt.__renderTarget=S;const pt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),ut?wt(S.depthTexture,0):St(S.depthTexture,0);const mt=tt.__webglTexture,Z=Ee(S),et=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,vt=S.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ki)ft(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,et,mt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,vt,et,mt,0);else if(S.depthTexture.format===Fi)ft(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,et,mt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,vt,et,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(R){const S=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const ut=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",tt)};ut.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=ut}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let ut=0;ut<6;ut++)zt(S.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?zt(S.__webglFramebuffer[0],R,0):zt(S.__webglFramebuffer,R,0);else if(z){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=n.createRenderbuffer(),$t(S.__webglDepthbuffer[ut],R,!1);else{const tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),$t(S.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(R,S,z){const ut=i.get(R);S!==void 0&&bt(ut.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Jt(R)}function ge(R){const S=R.texture,z=i.get(R),ut=i.get(S);R.addEventListener("dispose",B),P(R);const tt=R.textures,pt=R.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=S.version,a.memory.textures++),pt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let et=0;et<S.mipmaps.length;et++)z.__webglFramebuffer[Z][et]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(mt)for(let Z=0,et=tt.length;Z<et;Z++){const vt=i.get(tt[Z]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){const et=tt[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);const vt=r.convert(et.format,et.colorSpace),I=r.convert(et.type),nt=E(et.internalFormat,vt,I,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),Q=Ee(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,nt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),ne(n.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)bt(z.__webglFramebuffer[Z][et],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,et);else bt(z.__webglFramebuffer[Z],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Z=0,et=tt.length;Z<et;Z++){const vt=tt[Z],I=i.get(vt);let nt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),ne(nt,vt),bt(z.__webglFramebuffer,R,vt,n.COLOR_ATTACHMENT0+Z,nt,0),y(vt)&&M(nt)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,ut.__webglTexture),ne(Z,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)bt(z.__webglFramebuffer[et],R,S,n.COLOR_ATTACHMENT0,Z,et);else bt(z.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Z,0);y(S)?M(Z):S.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Jt(R)}function O(R){const S=R.textures;for(let z=0,ut=S.length;z<ut;z++){const tt=S[z];if(y(tt)&&tt.mipmapsAutoUpdate===!0){const pt=T(R),mt=i.get(tt).__webglTexture;e.bindTexture(pt,mt),M(pt),e.unbindTexture()}}}const Fe=[];function jt(R){if(R.samples>0){if(ft(R)===!1){const S=R.textures,z=R.width,ut=R.height;let tt=n.COLOR_BUFFER_BIT;const pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(R),Z=S.length>1;if(Z)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[vt]);const I=i.get(S[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,z,ut,0,0,z,ut,tt,n.NEAREST),l===!0&&(Fe.length=0,Fe.push(n.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Fe.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[vt]);const I=i.get(S[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ee(R){return Math.min(s.maxSamples,R.samples)}function ft(R){const S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Be(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function It(R,S){const z=R.colorSpace,ut=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ra&&z!==Ui&&(Me.getTransfer(z)===Oe?(ut!==ui||tt!==Bn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ae("WebGLTextures: Unsupported texture color space:",z)),S}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=at,this.getTextureUnits=ot,this.setTextureUnits=Nt,this.setTexture2D=St,this.setTexture2DArray=Ct,this.setTexture3D=Ht,this.setTextureCube=wt,this.rebindTextures=oe,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ft,this.dispose=G}function Sx(n,t){function e(i,s=Ui){let r;const a=Me.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lu)return n.BYTE;if(i===cu)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===fu)return n.RGB;if(i===ui)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Er)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===_a)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Yo||i===Zo||i===$o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Jo||i===Qo||i===jo||i===tl||i===Ea||i===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===Jo)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qo)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jo)return r.COMPRESSED_R11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===el)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===_l||i===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vl||i===Ml||i===Ta||i===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Pu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ti({vertexShader:yx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends Hi{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new wx,m={},v=e.getContextAttributes();let y=null,M=null;const T=[],E=[],_=new ct;let w=null,P=null;const C=new Qn;C.viewport=new We;const U=new Qn;U.viewport=new We;const B=[C,U],X=new Op;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let St=T[j];return St===void 0&&(St=new eo,T[j]=St),St.getTargetRaySpace()},this.getControllerGrip=function(j){let St=T[j];return St===void 0&&(St=new eo,T[j]=St),St.getGripSpace()},this.getHand=function(j){let St=T[j];return St===void 0&&(St=new eo,T[j]=St),St.getHandSpace()};function $(j){const St=E.indexOf(j.inputSource);if(St===-1)return;const Ct=T[St];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,c||a),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ht);for(let j=0;j<T.length;j++){const St=E[j];St!==null&&(E[j]=null,T[j].disconnect(St))}D=null,G=null,p.reset();for(const j in m)delete m[j];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,M=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),P!==null){const j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ht=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=v.stencil?Fi:ki,Ht=v.stencil?Fs:pi);const Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ei(u.textureWidth,u.textureHeight,{format:ui,type:Bn,depthTexture:new Bs(u.textureWidth,u.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ei(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ht(j){for(let St=0;St<j.removed.length;St++){const Ct=j.removed[St],Ht=E.indexOf(Ct);Ht>=0&&(E[Ht]=null,T[Ht].disconnect(Ct))}for(let St=0;St<j.added.length;St++){const Ct=j.added[St];let Ht=E.indexOf(Ct);if(Ht===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(Ct),Ht=Gt;break}else if(E[Gt]===null){E[Gt]=Ct,Ht=Gt;break}if(Ht===-1)break}const wt=T[Ht];wt&&wt.connect(Ct)}}function Y(j,St){St===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(St.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let St=j.near,Ct=j.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Ct=p.depthFar)),X.near=U.near=C.near=St,X.far=U.far=C.far=Ct,(D!==X.near||G!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,G=X.far),X.layers.mask=j.layers.mask|6,C.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;const Ht=j.parent,wt=X.cameras;Y(X,Ht);for(let Gt=0;Gt<wt.length;Gt++)Y(wt[Gt],Ht);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),at(j,X,Ht)};function at(j,St,Ct){Ct===null?j.matrix.copy(St.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(St.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(St.projectionMatrix),j.projectionMatrixInverse.copy(St.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Mr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(j){return m[j]};let ot=null;function Nt(j,St){if(h=St.getViewerPose(c||a),g=St,h!==null){const Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ht=!1;Ct.length!==X.cameras.length&&(X.cameras.length=0,Ht=!0);for(let Wt=0;Wt<Ct.length;Wt++){const ne=Ct[Wt];let re=null;if(f!==null)re=f.getViewport(ne);else{const xt=d.getViewSubImage(u,ne);re=xt.viewport,Wt===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let rt=B[Wt];rt===void 0&&(rt=new Qn,rt.layers.enable(Wt),rt.viewport=new We,B[Wt]=rt),rt.matrix.fromArray(ne.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ne.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(re.x,re.y,re.width,re.height),Wt===0&&(X.matrix.copy(rt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ht===!0&&X.cameras.push(rt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const Wt=d.getDepthInformation(Ct[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Wt=0;Wt<Ct.length;Wt++){const ne=Ct[Wt].camera;if(ne){let re=m[ne];re||(re=new Pu,m[ne]=re);const rt=d.getCameraImage(ne);re.sourceTexture=rt}}}}for(let Ct=0;Ct<T.length;Ct++){const Ht=E[Ct],wt=T[Ct];Ht!==null&&wt!==void 0&&wt.update(Ht,St,c||a)}ot&&ot(j,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),g=null}const Vt=new Ju;Vt.setAnimationLoop(Nt),this.setAnimationLoop=function(j){ot=j},this.dispose=function(){}}}const Tx=new ae,od=new ie;od.set(-1,0,0,0,1,0,0,0,1);function Ax(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,qu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),y=v.envMap,M=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(od),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rx(n,t,e,i){let s={},r={};function a(v,y){const M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));const T=y.program;i.updateUBOMapping(v,T);const E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const y=n.createBuffer(),M=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=M.length;E<_;E++){const w=M[E];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)h(w[P],E,P,T);else h(w,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,M,T){if(u(v,y,M,T)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const C=_[P],U=x(C,!0);d(C,v.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function d(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function u(v,y,M,T){const E=v.value,_=y+"_"+M;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const w=T[_];let P=!1;for(let C=0;C<E.length;C++)f(E[C],w,C)===!0&&(P=!0);return P}return f(E,T,_)}function f(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const T=y[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let M=0;const T=16;for(let _=0,w=y.length;_<w;_++){const P=Array.isArray(y[_])?y[_]:[y[_]];for(let C=0,U=P.length;C<U;C++){const B=P[C],X=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(y[_])||Array.isArray(B.value);let G=M;for(let W=0,ht=X.length;W<ht;W++){const Y=X[W],at=x(Y,D),ot=M%T,Nt=ot%at.boundary,Vt=ot+Nt;M+=Nt,Vt!==0&&T-Vt<at.storage&&(M+=T-Vt),W===0&&(G=M),M+=at.storage}const $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((M-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function x(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){const y=v.target;y.removeEventListener("dispose",p),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const Cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ai=null;function Px(){return ai===null&&(ai=new is(Cx,16,16,ts,ni),ai.name="DFG_LUT",ai.minFilter=fn,ai.magFilter=fn,ai.wrapS=bi,ai.wrapT=bi,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}class Lx{constructor(t={}){const{canvas:e=lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=f,p=new Set([Bl,Fl,Ol]),m=new Set([Bn,pi,xr,Fs,Nl,Ul]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],w=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,B=null,X=null,D=null,G=null;this._outputColorSpace=Un;let $=0,W=0,ht=null,Y=-1,at=null;const ot=new We,Nt=new We;let Vt=null;const j=new kt(0);let St=0,Ct=e.width,Ht=e.height,wt=1,Gt=null,Se=null;const Wt=new We(0,0,Ct,Ht),ne=new We(0,0,Ct,Ht);let re=!1;const rt=new Sr,xt=new ql;let gt=!1,Pt=!1;const bt=new ae,$t=new A,zt=new We,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function ge(){return ht===null?wt:1}let O=i;function Fe(b,N){return e.getContext(b,N)}let jt,Ee,ft,Be,It,Kt,R,S,z,ut,tt,pt,mt,Z,et,vt,I,nt,Q,L,F,k,J;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",lt,!1),O===null){const N="webgl2";if(O=Fe(N,b),O===null)throw Fe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(b){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Ae("WebGLRenderer: "+b.message),b}function it(){jt=new Ng(O),jt.init(),F=new Sx(O,jt),Ee=new bg(O,jt,t,F),ft=new vx(O,jt),Ee.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),X=O.createFramebuffer(),D=O.createFramebuffer(),G=O.createFramebuffer(),Be=new Fg(O),It=new rx,Kt=new Mx(O,jt,ft,It,Ee,F,Be),R=new Ig(C),S=new kp(O),k=new Sg(O,S),z=new Ug(O,S,Be,k),ut=new kg(O,z,S,k,Be),nt=new Bg(O,Ee,Kt),et=new wg(It),tt=new sx(C,R,jt,Ee,k,et),pt=new Ax(C,It),mt=new ox,Z=new fx(jt),I=new Mg(C,R,ft,ut,g,l),vt=new xx(C,ut,Ee),J=new Rx(O,Be,Ee,ft),Q=new yg(O,jt,Be),L=new Og(O,jt,Be),Be.programs=tt.programs,C.capabilities=Ee,C.extensions=jt,C.properties=It,C.renderLists=mt,C.shadowMap=vt,C.state=ft,C.info=Be}x!==Bn&&(P=new Hg(x,e.width,e.height,o,s,r));const K=new Ex(C,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(b){b!==void 0&&(wt=b,this.setSize(Ct,Ht,!1))},this.getSize=function(b){return b.set(Ct,Ht)},this.setSize=function(b,N,q=!0){if(K.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=b,Ht=N,e.width=Math.floor(b*wt),e.height=Math.floor(N*wt),q===!0&&(e.style.width=b+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Ct*wt,Ht*wt).floor()},this.setDrawingBufferSize=function(b,N,q){Ct=b,Ht=N,wt=q,e.width=Math.floor(b*q),e.height=Math.floor(N*q),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===Bn){Ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ot)},this.getViewport=function(b){return b.copy(Wt)},this.setViewport=function(b,N,q,H){b.isVector4?Wt.set(b.x,b.y,b.z,b.w):Wt.set(b,N,q,H),ft.viewport(ot.copy(Wt).multiplyScalar(ge()).round())},this.getScissor=function(b){return b.copy(ne)},this.setScissor=function(b,N,q,H){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,N,q,H),ft.scissor(Nt.copy(ne).multiplyScalar(ge()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(b){ft.setScissorTest(re=b)},this.setOpaqueSort=function(b){Gt=b},this.setTransparentSort=function(b){Se=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,q=!0){let H=0;if(b){let V=!1;if(ht!==null){const yt=ht.texture.format;V=p.has(yt)}if(V){const yt=ht.texture.type,Mt=m.has(yt),dt=I.getClearColor(),Rt=I.getClearAlpha(),Ut=dt.r,ee=dt.g,me=dt.b;Mt?(v[0]=Ut,v[1]=ee,v[2]=me,v[3]=Rt,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Ut,y[1]=ee,y[2]=me,y[3]=Rt,O.clearBufferiv(O.COLOR,0,y))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),B=b},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),I.dispose(),mt.dispose(),Z.dispose(),Kt.dispose(),It.dispose(),R.dispose(),ut.dispose(),z.dispose(),k.dispose(),J.dispose(),tt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ft),K.removeEventListener("sessionend",le),Ie.stop()};function _t(b){b.preventDefault(),La("WebGLRenderer: Context Lost."),U=!0}function Et(){La("WebGLRenderer: Context Restored."),U=!1;const b=Be.autoReset,N=vt.enabled,q=vt.autoUpdate,H=vt.needsUpdate,V=vt.type;it(),Be.autoReset=b,vt.enabled=N,vt.autoUpdate=q,vt.needsUpdate=H,vt.type=V}function lt(b){Ae("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Tt(b){const N=b.target;N.removeEventListener("dispose",Tt),Yt(N)}function Yt(b){te(b),It.remove(b)}function te(b){const N=It.get(b).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),b.isShaderMaterial&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,q,H,V,yt){N===null&&(N=Jt);const Mt=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=rn(b,N,q,H,V);ft.setMaterial(H,Mt);let Rt=q.index,Ut=1;if(H.wireframe===!0){if(Rt=z.getWireframeAttribute(q),Rt===void 0)return;Ut=2}const ee=q.drawRange,me=q.attributes.position;let Bt=ee.start*Ut,pe=(ee.start+ee.count)*Ut;yt!==null&&(Bt=Math.max(Bt,yt.start*Ut),pe=Math.min(pe,(yt.start+yt.count)*Ut)),Rt!==null?(Bt=Math.max(Bt,0),pe=Math.min(pe,Rt.count)):me!=null&&(Bt=Math.max(Bt,0),pe=Math.min(pe,me.count));const Je=pe-Bt;if(Je<0||Je===1/0)return;k.setup(V,H,dt,q,Rt);let ke,Te=Q;if(Rt!==null&&(ke=S.get(Rt),Te=L,Te.setIndex(ke)),V.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*ge()),Te.setMode(O.LINES)):Te.setMode(O.TRIANGLES);else if(V.isLine){let tn=H.linewidth;tn===void 0&&(tn=1),ft.setLineWidth(tn*ge()),V.isLineSegments?Te.setMode(O.LINES):V.isLineLoop?Te.setMode(O.LINE_LOOP):Te.setMode(O.LINE_STRIP)}else V.isPoints?Te.setMode(O.POINTS):V.isSprite&&Te.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const tn=V._multiDrawStarts,Ot=V._multiDrawCounts,Qe=V._multiDrawCount,xe=Rt?S.get(Rt).bytesPerElement:1,ii=It.get(H).currentProgram.getUniforms();for(let xn=0;xn<Qe;xn++)ii.setValue(O,"_gl_DrawID",xn),Te.render(tn[xn]/xe,Ot[xn])}else if(V.isInstancedMesh)Te.renderInstances(Bt,Je,V.count);else if(q.isInstancedBufferGeometry){const tn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ot=Math.min(q.instanceCount,tn);Te.renderInstances(Bt,Je,Ot)}else Te.render(Bt,Je)};function Xe(b,N,q,H){B!==null&&b.isNodeMaterial&&B.setObject(H,b),gt===!0&&et.setState(b,q,!1),b.transparent===!0&&b.side===Mn&&b.forceSinglePass===!1?(b.side=In,b.needsUpdate=!0,ye(b,N,H),b.side=Qi,b.needsUpdate=!0,ye(b,N,H),b.side=Mn):ye(b,N,H)}this.compile=function(b,N,q=null){q===null&&(q=b),B!==null&&B.renderStart(b,N,q),E=Z.get(q),E.init(N),w.push(E),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),b!==q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Pt=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Pt),gt===!0&&et.setGlobalState(this.clippingPlanes,N),B!==null&&vt.render(E.state.shadowsArray,q,N);const H=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const yt=V.material;if(yt)if(Array.isArray(yt))for(let Mt=0;Mt<yt.length;Mt++){const dt=yt[Mt];Xe(dt,q,N,V),H.add(dt)}else Xe(yt,q,N,V),H.add(yt)}),E=w.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(b,N,q=null){const H=this.compile(b,N,q);return new Promise(V=>{function yt(){if(H.forEach(function(Mt){const Rt=It.get(Mt).currentProgram;(Rt===void 0||Rt.isReady())&&H.delete(Mt)}),H.size===0){V(b);return}setTimeout(yt,10)}jt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Pe=null;function _e(b){Pe&&Pe(b)}function Ft(){Ie.stop()}function le(){Ie.start()}const Ie=new Ju;Ie.setAnimationLoop(_e),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(b){Pe=b,K.setAnimationLoop(b),b===null?Ie.stop():Ie.start()},K.addEventListener("sessionstart",Ft),K.addEventListener("sessionend",le),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(b,N);const q=K.enabled===!0&&K.isPresenting===!0,H=P!==null&&(ht===null||q)&&P.begin(C,ht);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(N),N=K.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,ht),E=Z.get(b,w.length),E.init(N),E.state.textureUnits=Kt.getTextureUnits(),w.push(E),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?xt.setFromArrayCamera(N):rt.setFromProjectionMatrix(bt,ti,N.reversedDepth),Pt=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Pt),T=mt.get(b,_.length),T.init(),_.push(T),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Mt=C.xr.getDepthSensingMesh();Mt!==null&&Ye(Mt,N,-1/0,C.sortObjects)}Ye(b,N,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Gt,Se),oe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,oe&&I.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),gt===!0&&et.beginShadows();const V=E.state.shadowsArray;if(vt.render(V,b,N),gt===!0&&et.endShadows(),(H&&P.hasRenderPass())===!1){const Mt=T.opaque,dt=T.transmissive;if(E.setupLights(),N.isArrayCamera){const Rt=N.cameras;if(dt.length>0)for(let Ut=0,ee=Rt.length;Ut<ee;Ut++){const me=Rt[Ut];At(Mt,dt,b,me)}oe&&I.render(b);for(let Ut=0,ee=Rt.length;Ut<ee;Ut++){const me=Rt[Ut];nn(T,b,me,me.viewport)}}else dt.length>0&&At(Mt,dt,b,N),oe&&I.render(b),nn(T,b,N)}ht!==null&&W===0&&(Kt.updateMultisampleRenderTarget(ht),Kt.updateRenderTargetMipmap(ht)),H&&P.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),k.resetDefaultState(),Y=-1,at=null,w.pop(),w.length>0?(E=w[w.length-1],Kt.setTextureUnits(E.state.textureUnits),gt===!0&&et.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function Ye(b,N,q,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const Mt=N.isArrayCamera?xt:rt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){H&&zt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);const dt=ut.update(b),Rt=b.material;Rt.visible&&T.push(b,dt,Rt,q,zt.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const Mt=N.isArrayCamera?xt:rt;if(!b.frustumCulled||b.intersectsFrustum(Mt)){const dt=ut.update(b),Rt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),zt.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),zt.copy(dt.boundingSphere.center)),zt.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){const Ut=dt.groups;for(let ee=0,me=Ut.length;ee<me;ee++){const Bt=Ut[ee],pe=Rt[Bt.materialIndex];pe&&pe.visible&&T.push(b,dt,pe,q,zt.z,Bt,N)}}else Rt.visible&&T.push(b,dt,Rt,q,zt.z,null,N)}}}const yt=b.children;for(let Mt=0,dt=yt.length;Mt<dt;Mt++)Ye(yt[Mt],N,q,H)}function nn(b,N,q,H){const{opaque:V,transmissive:yt,transparent:Mt}=b;E.setupLightsView(q),gt===!0&&et.setGlobalState(C.clippingPlanes,q),H&&ft.viewport(ot.copy(H)),V.length>0&&ce(V,N,q),yt.length>0&&ce(yt,N,q),Mt.length>0&&ce(Mt,N,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function At(b,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const Bt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new ei(1,1,{generateMipmaps:!0,type:Bt?ni:Bn,minFilter:hi,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const yt=E.state.transmissionRenderTarget[H.id],Mt=H.viewport||ot;yt.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);const dt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor(j),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),oe&&I.render(q);const ee=C.toneMapping;C.toneMapping=wi;const me=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),gt===!0&&et.setGlobalState(C.clippingPlanes,H),ce(b,q,H),Kt.updateMultisampleRenderTarget(yt),Kt.updateRenderTargetMipmap(yt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let pe=0,Je=N.length;pe<Je;pe++){const ke=N[pe],{object:Te,geometry:tn,material:Ot,group:Qe}=ke;if(Ot.side===Mn&&Te.layers.test(H.layers)){const xe=Ot.side;Ot.side=In,Ot.needsUpdate=!0,Ne(Te,q,H,tn,Ot,Qe),Ot.side=xe,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&(Kt.updateMultisampleRenderTarget(yt),Kt.updateRenderTargetMipmap(yt))}C.setRenderTarget(dt,Rt,Ut),C.setClearColor(j,St),me!==void 0&&(H.viewport=me),C.toneMapping=ee}function ce(b,N,q){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,yt=b.length;V<yt;V++){const Mt=b[V],{object:dt,geometry:Rt,group:Ut}=Mt;let ee=Mt.material;ee.allowOverride===!0&&H!==null&&(ee=H),dt.layers.test(q.layers)&&Ne(dt,N,q,Rt,ee,Ut)}}function Ne(b,N,q,H,V,yt){B!==null&&V.isNodeMaterial&&B.setObject(b,V),b.onBeforeRender(C,N,q,H,V,yt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(C,N,q,H,b,yt),V.transparent===!0&&V.side===Mn&&V.forceSinglePass===!1?(V.side=In,V.needsUpdate=!0,C.renderBufferDirect(q,N,H,V,b,yt),V.side=Qi,V.needsUpdate=!0,C.renderBufferDirect(q,N,H,V,b,yt),V.side=Mn):C.renderBufferDirect(q,N,H,V,b,yt),b.onAfterRender(C,N,q,H,V,yt)}function Ge(b){let N=0;for(const q of b)q.texture!==null&&N++;return N}function ye(b,N,q){N.isScene!==!0&&(N=Jt);const H=It.get(b),V=E.state.lights,yt=E.state.shadowsArray,Mt=V.state.version,dt=tt.getParameters(b,V.state,yt,N,q,E.state.lightProbeGridArray),Rt=tt.getProgramCacheKey(dt);let Ut=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=R.get(b.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Tt),Ut=new Map,H.programs=Ut,H.programVariants=new Map);let me=Ut.get(Rt);if(me!==void 0){if(H.currentProgram===me&&H.lightsStateVersion===Mt)return Ze(b,dt),me}else dt.uniforms=tt.getUniforms(b),B!==null&&b.isNodeMaterial&&B.build(b,q,dt),b.onBeforeCompile(dt,C),me=tt.acquireProgram(dt,Rt),Ut.set(Rt,me),H.uniforms=dt.uniforms;const Bt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Bt.clippingPlanes=et.uniform),Ze(b,dt),H.needsLights=qe(b),H.lightsStateVersion=Mt,H.needsLights&&(Bt.ambientLightColor.value=V.state.ambient,Bt.lightProbe.value=V.state.probe,Bt.sunLights.value=V.state.sun,Bt.sunLightShadows.value=V.state.sunShadow,Bt.directionalLights.value=V.state.directional,Bt.directionalLightShadows.value=V.state.directionalShadow,Bt.spotLights.value=V.state.spot,Bt.spotLightShadows.value=V.state.spotShadow,Bt.rectAreaLights.value=V.state.rectArea,Bt.ltc_1.value=V.state.rectAreaLTC1,Bt.ltc_2.value=V.state.rectAreaLTC2,Bt.pointLights.value=V.state.point,Bt.pointLightShadows.value=V.state.pointShadow,Bt.hemisphereLights.value=V.state.hemi,Bt.sunShadowMatrix.value=V.state.sunShadowMatrix,Bt.sunShadowCascade.value=V.state.sunShadowCascade,Bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Bt.spotLightMatrix.value=V.state.spotLightMatrix,Bt.spotLightMap.value=V.state.spotLightMap,Bt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Ge(E.state.lightProbeGridArray),H.currentProgram=me,H.uniformsList=null,me}function _n(b,N,q,H,V){const yt=It.get(b),Mt=yt.currentProgram.id+","+H+","+V;let dt=yt.programVariants.get(Mt);return dt===void 0?(dt=ye(b,N,q),yt.programVariants.set(Mt,dt)):(yt.currentProgram=dt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=V),dt}function sn(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Ma.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Ze(b,N){const q=It.get(b);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function rn(b,N,q,H,V){N.isScene!==!0&&(N=Jt),Kt.resetTextureUnits();const yt=N.fog,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,dt=ht===null?C.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Me.workingColorSpace,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ut=R.get(H.envMap||Mt,Rt),ee=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,me=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Bt=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,Je=!!q.morphAttributes.color;let ke=wi;H.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ke=C.toneMapping);const Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tn=Te!==void 0?Te.length:0,Ot=It.get(H),Qe=E.state.lights;if(gt===!0&&(Pt===!0||b!==at)){const $e=b===at&&H.id===Y;et.setState(H,b,$e)}let xe=!1,ii=!1;H.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Qe.state.version||V.isBatchedMesh&&Ot.batching===!1||!V.isBatchedMesh&&Ot.batching===!0||V.isBatchedMesh&&Ot.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ot.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ot.instancing===!1||!V.isInstancedMesh&&Ot.instancing===!0||V.isSkinnedMesh&&Ot.skinning===!1||!V.isSkinnedMesh&&Ot.skinning===!0||V.isInstancedMesh&&Ot.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ot.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ot.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ot.instancingMorph===!1&&V.morphTexture!==null||Ot.envMap!==Ut||H.fog===!0&&Ot.fog!==yt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==et.numPlanes||Ot.numIntersection!==et.numIntersection)||Ot.vertexAlphas!==ee||Ot.vertexTangents!==me||Ot.morphTargets!==Bt||Ot.morphNormals!==pe||Ot.morphColors!==Je||Ot.morphTargetsCount!==tn||Ot.numLightProbeGrids!==Ge(E.state.lightProbeGridArray)?xe=!0:(Ot.outputColorSpace!==dt||Ot.toneMapping!==ke)&&(ii=!0):(xe=!0,Ot.__version=H.version);let xn=Ot.currentProgram;(xe===!0||ii===!0)&&(xn=ii===!0?_n(H,N,V,dt,ke):ye(H,N,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,xn,Ot));let Vi=!1,si=!1,gi=!1;const ve=xn.getUniforms(),un=Ot.uniforms;if(ft.useProgram(xn.program)&&(Vi=!0,si=!0,gi=!0),H.id!==Y&&(Y=H.id,si=!0),Vi||at!==b){ft.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",b.projectionMatrix),ve.setValue(O,"viewMatrix",b.matrixWorldInverse);const an=ve.map.cameraPosition;an!==void 0&&an.setValue(O,$t.setFromMatrixPosition(b.matrixWorld)),Ee.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),at!==b&&(at=b,si=!0,gi=!0)}if(Ot.needsLights&&(Qe.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",Qe.state.sunShadowMap,Kt),Qe.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",Qe.state.directionalShadowMap,Kt),Qe.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",Qe.state.spotShadowMap,Kt),Qe.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",Qe.state.pointShadowMap,Kt)),V.isSkinnedMesh){ve.setOptional(O,V,"bindMatrix"),ve.setOptional(O,V,"bindMatrixInverse");const $e=V.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ve.setValue(O,"boneTexture",$e.boneTexture,Kt))}V.isBatchedMesh&&(ve.setOptional(O,V,"batchingTexture"),ve.setValue(O,"batchingTexture",V._matricesTexture,Kt),ve.setOptional(O,V,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",V._indirectTexture,Kt),ve.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",V._colorsTexture,Kt));const Pn=q.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&nt.update(V,q,xn),(si||Ot.receiveShadow!==V.receiveShadow)&&(Ot.receiveShadow=V.receiveShadow,ve.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Px()),si){if(ve.setValue(O,"toneMappingExposure",C.toneMappingExposure),Ot.needsLights&&hn(un,gi),yt&&H.fog===!0&&pt.refreshFogUniforms(un,yt),pt.refreshMaterialUniforms(un,H,wt,Ht,E.state.transmissionRenderTarget[b.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){const $e=M;let an=0;for(const qn of E.state.lightProbeGridArray)qn.texture!==null&&($e.textures[an]=qn.texture,$e.min[an]=qn.boundingBox.min,$e.max[an]=qn.boundingBox.max,$e.resolution[an]=qn.resolution,an++);for(const qn in $e)$e[qn].length=an;un.probesSH.value=$e.textures,un.probesMin.value=$e.min,un.probesMax.value=$e.max,un.probesResolution.value=$e.resolution}Ma.upload(O,sn(Ot),un,Kt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ma.upload(O,sn(Ot),un,Kt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(O,"center",V.center),ve.setValue(O,"modelViewMatrix",V.modelViewMatrix),ve.setValue(O,"normalMatrix",V.normalMatrix),ve.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const $e=H.uniformsGroups;for(let an=0,qn=$e.length;an<qn;an++){const Cr=$e[an];J.update(Cr,xn),J.bind(Cr,xn)}}return xn}function hn(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function qe(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(b,N,q){const H=It.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),It.get(b.texture).__webglTexture=N,It.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const q=It.get(b);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,q=0){ht=b,$=N,W=q;let H=null,V=!1,yt=!1;if(b){const dt=It.get(b);if(dt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),ot.copy(b.viewport),Nt.copy(b.scissor),Vt=b.scissorTest,ft.viewport(ot),ft.scissor(Nt),ft.setScissorTest(Vt),Y=-1;return}else if(dt.__webglFramebuffer===void 0)Kt.setupRenderTarget(b);else if(dt.__hasExternalTextures)Kt.rebindTextures(b,It.get(b.texture).__webglTexture,It.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ee=b.depthTexture;if(dt.__boundDepthTexture!==ee){if(ee!==null&&It.has(ee)&&(b.width!==ee.image.width||b.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(b)}}const Rt=b.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);const Ut=It.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?H=Ut[N][q]:H=Ut[N],V=!0):b.samples>0&&Kt.useMultisampledRTT(b)===!1?H=It.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[q]:H=Ut,ot.copy(b.viewport),Nt.copy(b.scissor),Vt=b.scissorTest}else ot.copy(Wt).multiplyScalar(wt).floor(),Nt.copy(ne).multiplyScalar(wt).floor(),Vt=re;if(q!==0&&(H=X),ft.bindFramebuffer(O.FRAMEBUFFER,H)&&ft.drawBuffers(b,H),ft.viewport(ot),ft.scissor(Nt),ft.setScissorTest(Vt),V){const dt=It.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,q)}else if(yt){const dt=N;for(let Rt=0;Rt<b.textures.length;Rt++){const Ut=It.get(b.textures[Rt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,q,dt)}}else if(b!==null&&q!==0){const dt=It.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,q)}Y=-1};function Cn(b){const N=It.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Ee.textureFormatReadable(b.format),N.__typeReadable=Ee.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,q,H,V,yt,Mt,dt=0){if(!(b&&b.isWebGLRenderTarget)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){ft.bindFramebuffer(O.FRAMEBUFFER,Rt);try{const Ut=b.textures[dt],ee=Ut.format,me=Ut.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);const Bt=Cn(Ut);if(Bt.__formatReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&q>=0&&q<=b.height-V&&O.readPixels(N,q,H,V,F.convert(ee),F.convert(me),yt)}finally{const Ut=ht!==null?It.get(ht).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,N,q,H,V,yt,Mt,dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(N>=0&&N<=b.width-H&&q>=0&&q<=b.height-V){ft.bindFramebuffer(O.FRAMEBUFFER,Rt);const Ut=b.textures[dt],ee=Ut.format,me=Ut.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);const Bt=Cn(Ut);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(N,q,H,V,F.convert(ee),F.convert(me),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Je=ht!==null?It.get(ht).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Je);const ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await cf(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(pe),O.deleteSync(ke),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,q=0){const H=Math.pow(2,-q),V=Math.floor(b.image.width*H),yt=Math.floor(b.image.height*H),Mt=N!==null?N.x:0,dt=N!==null?N.y:0;Kt.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Mt,dt,V,yt),ft.unbindTexture()},this.copyTextureToTexture=function(b,N,q=null,H=null,V=0,yt=0){let Mt,dt,Rt,Ut,ee,me,Bt,pe,Je;const ke=b.isCompressedTexture?b.mipmaps[yt]:b.image;if(q!==null)Mt=q.max.x-q.min.x,dt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,ee=q.min.y,me=q.isBox3?q.min.z:0;else{const ve=Math.pow(2,-V);Mt=Math.floor(ke.width*ve),dt=Math.floor(ke.height*ve),b.isDataArrayTexture?Rt=ke.depth:b.isData3DTexture?Rt=Math.floor(ke.depth*ve):Rt=1,Ut=0,ee=0,me=0}H!==null?(Bt=H.x,pe=H.y,Je=H.z):(Bt=0,pe=0,Je=0);const Te=F.convert(N.format),tn=F.convert(N.type);let Ot;N.isData3DTexture?(Kt.setTexture3D(N,0),Ot=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Kt.setTexture2DArray(N,0),Ot=O.TEXTURE_2D_ARRAY):(Kt.setTexture2D(N,0),Ot=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Qe=ft.getParameter(O.UNPACK_ROW_LENGTH),xe=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),ii=ft.getParameter(O.UNPACK_SKIP_PIXELS),xn=ft.getParameter(O.UNPACK_SKIP_ROWS),Vi=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),ft.pixelStorei(O.UNPACK_SKIP_ROWS,ee),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,me);const si=b.isDataArrayTexture||b.isData3DTexture,gi=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const ve=It.get(b),un=It.get(N),Pn=It.get(ve.__renderTarget),$e=It.get(un.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let an=0;an<Rt;an++)si&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(b).__webglTexture,V,me+an),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(N).__webglTexture,yt,Je+an)),O.blitFramebuffer(Ut,ee,Ut+Mt,ee+dt,Bt,pe,Bt+Mt,pe+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||It.has(b)){const ve=It.get(b),un=It.get(N);ft.bindFramebuffer(O.READ_FRAMEBUFFER,D),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Pn=0;Pn<Rt;Pn++)si?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,V,me+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,V),gi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,yt,Je+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,yt),V!==0?O.blitFramebuffer(Ut,ee,Ut+Mt,ee+dt,Bt,pe,Bt+Mt,pe+dt,O.COLOR_BUFFER_BIT,O.NEAREST):gi?O.copyTexSubImage3D(Ot,yt,Bt,pe,Je+Pn,Ut,ee,Mt,dt):O.copyTexSubImage2D(Ot,yt,Bt,pe,Ut,ee,Mt,dt);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gi?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Ot,yt,Bt,pe,Je,Mt,dt,Rt,Te,tn,ke.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ot,yt,Bt,pe,Je,Mt,dt,Rt,Te,ke.data):O.texSubImage3D(Ot,yt,Bt,pe,Je,Mt,dt,Rt,Te,tn,ke):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Bt,pe,Mt,dt,Te,tn,ke.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Bt,pe,ke.width,ke.height,Te,ke.data):O.texSubImage2D(O.TEXTURE_2D,yt,Bt,pe,Mt,dt,Te,tn,ke);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Qe),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,ii),ft.pixelStorei(O.UNPACK_SKIP_ROWS,xn),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,Vi),yt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ot),ft.unbindTexture()},this.initRenderTarget=function(b){It.get(b).__webglFramebuffer===void 0&&Kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Kt.setTextureCube(b,0):b.isData3DTexture?Kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Kt.setTexture2DArray(b,0):Kt.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){$=0,W=0,ht=null,ft.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}function Dx(n,t,e){const i=[];for(let s=0;s<n.length-1;s++){const r=n[s],a=e?e[r]:n[s+1];if(a)for(const o of t[r])i.push({x:o,top:r,bottom:a})}return i}function Mh(n,t,e,i=.52){const s=e===t.top;return[t.x+(s?i:-i),n[e],s?0:t.bottomZ??0]}function Ix(n,t,e,i,s,r=1.3,a=2){let o,l=1/0;for(const c of n){if(c.top!==t)continue;const d=(Math.hypot(e[0]-c.x,e[2])+Math.hypot(i[0]-c.x,i[2]))/r+a*(s?.get(c)??0);d<l&&(o=c,l=d)}return o}function aM(n,t,e){return e>=t[n[0]]?n[0]:n.find(i=>t[i]===e)??n[0]}function Nx(n,t,e){return n.findIndex(i=>t[i]===e)}function oM(n,t,e){const i=Nx(n,t,e);return i>0&&i<n.length-1}function Ki(n,t){const e={};for(const i of n)e[i]=t(i);return e}function Ux(n){const t=Object.keys(n).sort((a,o)=>n[o].elevation-n[a].elevation),e={};for(const[a,o]of t.entries()){const{extent:l,openings:c,elevation:h}=n[o],d=t.slice(a+1).find(f=>{const g=n[f];if(g.extent[1]<=l[0]||g.extent[0]>=l[1])return!1;if(g.elevation===h)throw new Error(`Overlapping decks: ${o}, ${f}`);return!0});d!==void 0&&(e[o]=d);const u=d===void 0?void 0:n[d];if(l[0]>=l[1])throw new Error(`Invalid deck dimensions: ${o}`);for(const[f,g]of c.entries())if(!u||g<=Math.max(l[0],u.extent[0])||g>=Math.min(l[1],u.extent[1])||f&&c[f-1]>=g)throw new Error(`Invalid hatch on ${o} at ${g}`)}const i=Ki(t,a=>n[a].openings),s=Ki(t,a=>{const o=i[a].map(c=>({start:c-.72,end:c+.72,halfWidth:.625})),l=n[a].well;return l&&(o.push(l),o.sort((c,h)=>c.start-h.start)),o}),r=Dx(t,i,e);for(const a of r)a.bottomZ=n[a.top].ladderFeet?.[a.x]??0;return{decks:t,ladders:r,landings:e,levels:Ki(t,a=>n[a].elevation),deckNames:Ki(t,a=>n[a].name),deckExtents:Ki(t,a=>n[a].extent),openingsByDeck:i,cutoutsByDeck:s}}class Ox{plan;half;textureSpan;constructor(t){this.plan=t,this.half=t.stations.at(-1)[0];const e=Math.max(...t.stations.map(([,i])=>i));if(this.textureSpan=[2*Math.ceil(this.half),2*Math.ceil(e)],t.stations[0][0]!==-this.half||t.stations.some(([i,s],r)=>s<0||r>0&&i<=t.stations[r-1][0]))throw new Error("Hull stations must run from stern to bow about midships")}beam=t=>{const e=this.plan.stations;for(let i=1;i<e.length;i++){const[s,r]=e[i];if(t>s)continue;const[a,o]=e[i-1];return t<a?o:o+(r-o)*(t-a)/(s-a)}return 0};widthAt=(t,e)=>{const i=Math.max(0,-e),s=t<0?this.plan.stern:this.plan.bow,r=en.clamp((Math.abs(t)-s.taperStart)/s.taperLength,0,1);return this.beam(t)*Math.sqrt(1-Math.min(1,i/this.plan.depth)**5)*(1-r**3*Math.min(1,i/s.taperDepth)**s.taperPower)};sheer=t=>(t<0?this.plan.stern.rise:this.plan.bow.rise)*(t/this.half)**4;shellPoint=(t,e,i,s=0)=>{const r=t<0?this.plan.stern:this.plan.bow,a=this.sheer(t)*en.smoothstep(e,...this.plan.liftRange),o=r.rake*(Math.abs(t)/this.half)**r.rakePower;return[t+o*en.smoothstep(-e,...this.plan.rakeRange),e+a,i*(this.widthAt(t,e)+s)]};floorWidth=(t,e)=>{const i=this.plan.floorTaper,s=e<i.below?en.smoothstep(t,...i.range)*i.gain+i.minimum:1;return Math.max(.08,(this.widthAt(t,e)-.025)*s)}}const Fx={upper:{name:"Upper deck",label:"Upper",elevation:0,extent:[-17.5,17.39],openings:[-7.7,-1,8.25]},lower:{name:"Lower deck",label:"Lower",elevation:-2.22,extent:[-17.13,17.39],openings:[-1,8.25]},hold:{name:"Hold & platforms",label:"Hold",elevation:-4.72,extent:[-14.46,16.2],openings:[]}},lM={upper:{start:[-11.1,1.65],limits:[-16.75,16.4]},lower:{start:[-.12,1.39],limits:[-16.75,16.4]},hold:{start:[-8.64,-.89],limits:[-13.4,14.4]}},cM={upper:[-17,16.6],lower:[-16.8,16.4],hold:[-14,15.5]},Bx={waterline:-2.68,depth:6.28,segments:100,plankWidth:.23,stations:[[-17.5,2.34],[-16,2.78],[-13,3.44],[-10,3.87],[-6,4.18],[-1,4.34],[5,4.32],[9,4.13],[12,3.8],[14,3.33],[15.5,2.59],[16.5,1.76],[17.5,.12]],stern:{rise:.56,rake:2.75,rakePower:5,taperStart:10,taperLength:7.5,taperDepth:3.8,taperPower:1},bow:{rise:.84,rake:-1.2,rakePower:8,taperStart:11,taperLength:6.5,taperDepth:6.28,taperPower:2},liftRange:[-3.5,.3],rakeRange:[1.45,5.9],floorTaper:{below:-3,range:[-16.5,-11],minimum:.44,gain:.55},lining:[[-4.97,-2.28,9794120],[-2.28,-1.49,5399119],[-1.49,-.06,15327167]],bands:[[-6.28,-5.65,4599073],[-5.65,-3,6504235],[-3,-2.58,5843740],[-2.58,-1.25,1648178],[-1.25,-.53,15326915],[-.53,.82,1779762]]},ld=Ux(Fx),{decks:hM,levels:kx,deckNames:uM,deckExtents:dM,openingsByDeck:zx}=ld,Al=new Ox(Bx),{beam:Hx,widthAt:fM}=Al,Ji={fore:11,main:-2.4,mizzen:-11.8},pM={layout:ld,hull:Al,masts:[{x:Ji.fore,radius:.282},{x:Ji.main,radius:.32},{x:Ji.mizzen,radius:.21}],textureSpan:Al.textureSpan},mM={fore:{lowerTop:13,crosstrees:21,topgallantTop:26,truck:29.5},main:{lowerTop:14,crosstrees:23,topgallantTop:28,truck:31},mizzen:{lowerTop:11,crosstrees:18,topgallantTop:22,truck:22}},Gx=.21,Vx=.65,gM=[Ji.fore-1.34,17,0],Sa=[1.25,3.45,5.65,7.85,10.05],_M=Sa.length*6;function xM(n){const t=Math.floor(n/Sa.length);return[Sa[n%Sa.length],kx.lower+1.657,(t<3?-1:1)*(2.05+.67*(t%3))]}const vM=zx.upper;function Wx(n,t,e){const i=[t],s=[e];let r=t,a=e;for(;r!==a;){const o=n.levels[r]>=n.levels[a],l=n.landings[o?r:a];if(!l)throw new Error(`No deck route from ${t} to ${e}`);o?i.push(r=l):s.push(a=l)}return s.pop(),i.concat(s.reverse())}class Xx{ladders;plan;crossings;constructor(t){this.plan=t,this.ladders=t.ladders,this.crossings=Ki(t.decks,e=>Ki(t.decks,i=>Wx(t,e,i)))}append(t,e,i,s,r,a,o,l){const c=this.crossings[i][s],{levels:h}=this.plan;for(let d=0;d<c.length;d++){const u=c[d],f=c[d+1],g=t.length;if(f===void 0)e[u].passage(t,r,a);else{const x=h[u]>h[f]?u:f,p=Ix(this.ladders,x,r,a,o);if(!p)throw new Error(`No ladder from ${u} to ${f}`);o?.set(p,(o.get(p)??0)+1),e[u].passage(t,r,Mh(h,p,u)),r=Mh(h,p,f)}if(l)for(let x=g;x<t.length;x++)l.poses.push("walk"),l.legDeck.push(u);f!==void 0&&(t.push(r),l?.poses.push("climb"),l?.legDeck.push(f))}}}const pn=Math.PI/180,Rl=1852,jl=Math.PI*2,qx=3600;function MM(n,t){return(n-t+540)%360-180}function Yx(n){return["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"][Math.round(n/22.5)&15]}function Zx(n,t,e){const i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)}function SM(n,t){const e=Math.round(Math.abs(n)*60);return`${Math.floor(e/60)}°${String(e%60).padStart(2,"0")}′${t}`}function yM(n){return Math.sqrt(n)*1.34}function $x(n,t,e){return-23.44*pn*Math.cos(jl*(e+n/t)/365.25)}function bM(n,t,e,i){const s=$x(n,t,e),r=i*pn;return Math.asin(Math.sin(r)*Math.sin(s)-Math.cos(r)*Math.cos(s)*Math.cos(jl*n/t))}function wM(n,t,e,i,s){const r=jl*(n%t/t-.5),a=e*pn;return Math.PI+Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(a)-Math.tan(i)*Math.cos(a))-s*pn}function cd(n,t){const e=(t.windBearing+180-n.heading)*pn,i=t.wind*Math.cos(e)-n.speed,s=t.wind*Math.sin(e);n.apparentWind=Math.hypot(i,s),n.apparentAngle=Math.atan2(s,i)}function hd(n){return Math.max(-34*pn,Math.min(34*pn,-n.apparentAngle/2))}function Kx(n,t){const e=Math.cos(t-hd(n));return Math.max(.045,e**3)}function EM(n,t,e,i){const s=Math.abs(Math.sin((e-n)*pn/2));return i?"Moored":t<1?"Becalmed":s<.49?"In irons":s<.61?"Close-hauled":s<.8?"Beam reach":s<.967?"Broad reach":"Running"}function TM(n,t){n.rudder=0,n.heel=0,n.speed=0,cd(n,t)}function AM(n,t,e,i,s,r,a,o,l,c){const h=o.steered?Math.max(-1,Math.min(1,o.headingError*.54)):0;n.rudder+=(h-n.rudder)*(1-Math.exp(-i/4));const d=(.023*Math.sin(e*.038)+.014*Math.sin(e*.129))*s.swell,u=Math.min(1,n.speed/4),f=(1-u)*Math.sqrt(r.spread)*Math.min(1,s.wind/9),g=n.rudder*(.38*u+.247*f);n.heading=(n.heading+i*(g+d)+360)%360,cd(n,s);const x=Math.abs(Math.atan2(Math.sin((s.windBearing-n.heading)*pn),Math.cos((s.windBearing-n.heading)*pn))),p=Zx(x,52*pn,86*pn)*(.86+.17*Math.sin(x)),m=s.wind*.465*p*Math.sqrt(r.spread)*Kx(n,r.brace)*(.55+.0045*r.soundCanvas),v=t*Math.tanh(m/t),y=c?Math.hypot(v*(1-c.dragFraction),c.shaftKnots):v,M=(a?8.05:4.9)-2.9*s.mist,T=Math.min(l,y-Math.max(0,y-M)*s.ice),E=T>n.speed?62:37,_=n.speed;n.speed+=(T-_)*(1-Math.exp(-i/E));const w=(_+n.speed)*.5*i*(Rl/qx),P=Math.sin(n.apparentAngle)*n.apparentWind;return n.leeway=P*.17*r.spread,n.heel+=(Math.max(-.175,Math.min(.175,P*n.apparentWind*r.spread*4e-4))-n.heel)*(1-Math.exp(-i/11)),w}function RM(n,t,e,i){const s=(t+e)*pn,r=i*Math.cos(s)/Rl,a=i*Math.sin(s)/Rl;n.north+=r,n.east+=a,n.latitude+=r/60,n.longitude+=a/(60*Math.cos(n.latitude*pn))}function Jx(n,t,e){const{setback:i,drop:s}=t,r=[];for(const o of[-1,1]){const l=o*(n*.963-.52)/3;for(let c=0;c<=3;c++){const h=o*.52+c*l;if(r.push(0,-.036,h,-i,-s+.049,h),c!==3)for(let d=0;d<6;d++)for(const u of[d/6,(d+1)/6])r.push(-i,-s+.049-.055*Math.sin(u*Math.PI),h+u*l)}}const a=new be;return a.setAttribute("position",new Zt(r,3)),new Ni(a,e)}function ud(n,t){const e=Math.max(0,Math.min(1,(n-t.threshold)/t.range));return t.maxDrop*(1-e*e*(3-2*e))}function Sh(n,t,e,i,s,r,a){a[0]=n+s+Math.sin(e)*i-Math.cos(e)*r.setback,a[1]=t-r.drop,a[2]=Math.cos(e)*i+Math.sin(e)*r.setback}function CM(n,t,e,i,s,r,a,o){const l=i*s.turn,c=s.height-ud(e,o);return Sh(s.mastX,c,l,s.side*1.19,r,a,n),Sh(s.mastX,c,l,s.side*s.span*.54,r,a,t),Math.PI/2+l}const yh={type:"change"},tc={type:"start"},dd={type:"end"},la=new Ga,bh=new oi,Qx=Math.cos(70*en.DEG2RAD),dn=new A,Nn=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Eo=1e-6;class jx extends Fp{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new wn,this._lastTargetPosition=new A,this._quat=new wn().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jc,this._sphericalDelta=new Jc,this._scale=1,this._panOffset=new A,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new A,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e1.bind(this),this._onPointerDown=t1.bind(this),this._onPointerUp=n1.bind(this),this._onContextMenu=c1.bind(this),this._onMouseWheel=r1.bind(this),this._onKeyDown=a1.bind(this),this._onTouchStart=o1.bind(this),this._onTouchMove=l1.bind(this),this._onMouseDown=i1.bind(this),this._onMouseMove=s1.bind(this),this._interceptControlDown=h1.bind(this),this._interceptControlUp=u1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Le.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yh),this.update(),this.state=Le.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=dn.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(la.origin.copy(this.object.position),la.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(la.direction))<Qx?this.object.lookAt(this.target):(bh.setFromNormalAndCoplanarPoint(this.object.up,this.target),la.intersectPlane(bh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Eo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Eo||this._lastTargetPosition.distanceToSquared(this.target)>Eo?(this.dispatchEvent(yh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Nn/60*this.autoRotateSpeed*t:Nn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function t1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function e1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function n1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dd),this.state=Le.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function i1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Le.DOLLY;break;case Cs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}break;case Cs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(tc)}function s1(n){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function r1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(n.preventDefault(),this.dispatchEvent(tc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(dd))}function a1(n){this.enabled!==!1&&this._handleKeyDown(n)}function o1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1){this.state=Le.NONE;break}this._handleTouchStartRotate(n),this.state=Le.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1){this.state=Le.NONE;break}this._handleTouchStartPan(n),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Le.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(tc)}function l1(n){switch(this._trackPointer(n),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Le.NONE}}function c1(n){this.enabled!==!1&&n.preventDefault()}function h1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function PM(n,t,e,i){n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-t,right:t,bottom:-e,top:e,near:1,far:130}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.016,n.shadow.bias=-15e-5,n.target.position.set(0,i,0)}function LM(){const n=new Lx({antialias:!0,powerPreference:"high-performance"});return n.setPixelRatio(Math.min(devicePixelRatio,1.65)),n.shadowMap.enabled=!0,n.shadowMap.type=lr,n.localClippingEnabled=!0,n}function DM(n,t){const e=new jx(n,t.domElement);return e.enableDamping=!0,e.dampingFactor=.14,e.rotateSpeed=.58,e.panSpeed=.83,e}class IM{finishes=[];materials=new Set;clipOnly(t){t.traverse(e=>{if(e instanceof He||e instanceof va||e instanceof Wl)if(Array.isArray(e.material))for(const i of e.material)this.materials.add(i);else this.materials.add(e.material)})}collect(t,e,i){this.clipOnly(t);const s={color:e,transparent:!0,opacity:i,depthWrite:!1,side:Mn,blending:mr},r=new Xl(s),a=new Ns({...s,opacity:.105});t.traverse(o=>{(o instanceof He||o instanceof va)&&this.finishes.push({mesh:o,normal:o.material,ghost:o instanceof va?a:r})})}display(t,e,i){for(const{mesh:s,normal:r,ghost:a}of this.finishes)s.material=e?a:r,s.castShadow=!e&&s instanceof He;for(const s of this.materials)s.clippingPlanes=i,s.clipShadows=i!==null;t.shadowMap.enabled=!e}}function Gs(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0;const d=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=wh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);const g=wh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function wh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new cn(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const x=h.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function zi(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function Rr(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Ru(i);return s.colorSpace=Un,s.anisotropy=8,s.wrapS=s.wrapT=ji,s}function NM(n){const t=zi(1848);return Rr(1024,512,e=>{const i=n?32:64;for(let s=0;s<512;s+=i){const r=49+t()*9;e.fillStyle=`hsl(${30+t()*5} 39% ${r}%)`,e.fillRect(0,s,1024,i);for(let o=0;o<i*9;++o){const l=t()*1224-200,c=s+t()*i,h=12+t()*255;e.strokeStyle=t()<.6?"#371d1026":"#fff3c530",e.lineWidth=t()+.25,e.beginPath(),e.moveTo(l,c),e.bezierCurveTo(l+h*.4,c-1,l+h*.75,c+t()*2,l+h,c),e.stroke()}for(let o=0;o<3;o++){const l=t()*1024,c=s+t()*i,h=10+t()*30,d=e.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,t()<.5?"#1c120d22":"#00000018"),d.addColorStop(1,"#00000000"),e.fillStyle=d,e.fillRect(l-h,c-h,h*2,h*2)}e.fillStyle="#301d17ad",e.fillRect(0,s,1024,1.6),e.fillStyle="#ffdfada0",e.fillRect(0,s+1.6,1024,1);const a=48+t()*916;e.fillStyle="#302218bb",e.fillRect(a,s,1.5,i);for(const o of[-5,5])for(const l of[6,i-6])e.beginPath(),e.arc(a+o,s+l,1.6,0,Math.PI*2),e.fill()}})}const d1=new A(0,1,0),Eh=new Sn,f1=new De(1,12,8),p1=new de(1,1,1,8);class di{parts=[];add(t,e,i,s,r){const a=t.index?t.toNonIndexed():t.clone();a.deleteAttribute("uv"),a.scale(...s),r&&a.applyQuaternion(r),a.translate(...i);const o=new kt(e),l=new Float32Array(a.attributes.position.count*3);for(let c=0;c<l.length;c+=3)o.toArray(l,c);a.setAttribute("color",new cn(l,3)),this.parts.push(a)}box(t,e,i,s){this.add(Eh,t,e,i,s&&new wn().setFromEuler(new zn(...s)))}oval(t,e,i,s){this.add(f1,t,e,i,s&&new wn().setFromEuler(new zn(...s)))}beam(t,e,i,s,r=!1){const a=new A().subVectors(new A(...i),new A(...e)),o=a.length(),l=r?s*2:s;this.add(r?Eh:p1,t,[(e[0]+i[0])/2,(e[1]+i[1])/2,(e[2]+i[2])/2],[l,o,l],new wn().setFromUnitVectors(d1,a.normalize()))}build(){const t=Gs(this.parts);this.parts.length=0;const e=new He(t,new ue({vertexColors:!0,roughness:.77}));return e.castShadow=e.receiveShadow=!0,e}}class m1{points=[];uv=[];triangles=[];quad(t,e,i,s,r,a,o,l,c=l){const h=this.points.length/3;this.points.push(...t,...e,...i,...s),this.uv.push(r,o,a,o,a,l,r,c),this.triangles.push(h,h+1,h+2,h,h+2,h+3)}mesh(t){const e=new be;e.setAttribute("position",new Zt(this.points,3)),e.setAttribute("uv",new Zt(this.uv,2)),e.setIndex(this.triangles),e.computeVertexNormals();const i=new He(e,t);return i.castShadow=i.receiveShadow=!0,i}}const Th=[-1,1],Ah=5386783,g1=11826998,Rh=7947815,_1=2107441,x1=15186280;class UM extends Jn{structure;constructor(t){const{decks:e,cutoutsByDeck:i}=t.layout;super(new Sn,new ue({color:12946772,roughness:.84}),e.reduce((s,r)=>s+i[r].length+1,0)),this.structure=t,this.frustumCulled=!1,this.visible=!1}setPlane(t,e){const{decks:i,levels:s,deckExtents:r,cutoutsByDeck:a}=this.structure.layout,{floorWidth:o}=this.structure.hull;this.count=0;const l=new ae;for(const c of i){if(e!=="all"&&e!==c)continue;const h=s[c];let[d,u]=r[c];for(;d<u&&o(d,h)<Math.abs(t);)d+=.05;for(;u>d&&o(u,h)<Math.abs(t);)u-=.05;if(u<=d)continue;const f=a[c];for(let g=0;g<=f.length;g++){const x=f[g];if(x&&Math.abs(t)>x.halfWidth)continue;const p=x?Math.min(u,x.start):u;if(p>d&&(l.makeScale(p-d,.112,.025).setPosition((p+d)*.5,h-.056,t),this.setMatrixAt(this.count++,l)),p===u)break;d=Math.max(d,x.end)}}this.instanceMatrix.needsUpdate=!0}}function OM(n,t,e,i,s=new ue){const{decks:r,levels:a,deckExtents:o,cutoutsByDeck:l}=n.layout,{floorWidth:c}=n.hull,h=new je,d=a[t],u=new m1,f=new di,[g,x]=o[t],p=l[t],m=[g,x,...p.flatMap(({start:T,end:E})=>[T,E])];for(let T=g+.45;T<x;T+=.45)m.push(T);m.sort((T,E)=>T-E);for(let T=1;T<m.length;T++){const E=m[T-1],_=m[T],w=p.find(P=>E>=P.start&&_<=P.end)?.halfWidth??0;for(const P of Th){const C=c(E,d)*P,U=c(_,d)*P;f.beam(Ah,[E,d-.04,C],[_,d-.04,U],.078,!0),f.beam(g1,[E,d+.047,C],[_,d+.047,U],.039,!0),u.quad([E,d,w*P],[_,d,w*P],[_,d,U],[E,d,C],E/6,_/6,w*P/3,U/3,C/3)}}for(const{start:T,end:E,halfWidth:_}of p)for(const w of Th)f.box(Ah,[(T+E)/2,d+.034,w*(_+.035)],[E-T+.21,.19,.086]),f.box(Rh,[(w<0?T:E)+w*.042,d+.034,0],[.09,.19,2*_+.15]);for(const{x:T,radius:E}of n.masts){const _=r[r.indexOf(t)-1],w=_?a[_]-d:.28;f.beam(Rh,[T,d,0],[T,d+w,0],E),f.beam(_1,[T,d,0],[T,d+.12,0],E+.064),f.beam(x1,[T,d+.12,0],[T,d+.154,0],E+.032)}s.setValues({color:16773071,map:e,aoMap:i,roughness:.87,side:Mn});const v=u.mesh(s),y=v.geometry.attributes.position,M=new Float32Array(y.count*2);for(let T=0;T<y.count;T++)M[T*2]=y.getX(T)/n.textureSpan[0]+.5,M[T*2+1]=y.getZ(T)/n.textureSpan[1]+.5;return v.geometry.setAttribute("uv1",new cn(M,2)),h.add(v,f.build()),h}const v1=[[0,4,7,9,7,4,2,4,0,4,7,12,9,null,7,null,5,2,5,9,7,4,2,4,0,2,4,2,0,null,0,null],[12,11,9,7,9,12,14,null,11,7,4,7,9,null,7,null,5,9,7,5,4,7,2,4,5,2,-1,2,0,null,0,null]],fd=.245;function Ba(n){return Math.sin(Math.PI*n/fd)}class M1{note=0;next=0;wave;sound;play(t,e){const i=t.currentTime;if(!e){this.next&&(this.sound.gain.setTargetAtTime(0,i,.039),this.next=0,this.note=0);return}if(!this.wave){this.wave=t.createPeriodicWave(new Float32Array(12),new Float32Array([0,1,.59,.41,.21,.19,.21,.125,.092,.052,.034,.01])),this.sound=t.createGain(),this.sound.gain.value=0;const f=t.createBiquadFilter();f.type="peaking",f.frequency.value=535,f.gain.value=3.1,this.sound.connect(f).connect(t.destination)}if(this.next||this.sound.gain.setTargetAtTime(.073,i,.068),this.next>i+.084)return;const s=v1[Math.floor(this.note/64)%2],r=this.note%32,a=s[r],o=s[r+1]===null?2:1,l=Math.max(i,this.next),c=l+o*fd,h=293.665*2**(a/12),d=t.createOscillator(),u=t.createGain();d.setPeriodicWave(this.wave),d.frequency.setValueAtTime(h*.994,l),d.frequency.linearRampToValueAtTime(h,l+.028);for(let f=1;f<=o*4;f++)d.frequency.linearRampToValueAtTime(h*(1+.0027*Math.sin(f*1.87)),l+.028+f*.049);u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(r%4===0?1:.79,l+.028),u.gain.linearRampToValueAtTime(.56,c-.067),u.gain.linearRampToValueAtTime(0,c+.019),d.connect(u).connect(this.sound),d.start(l),d.stop(c+.03),this.note+=o,this.next=c}}const Re={footH:.07,shin:.44,thigh:.44,pelvis:.14,torso:.36,neck:.07,headR:.095,shoulderW:.19,hipW:.11,upperArm:.27,foreArm:.25},ca=Re.footH+Re.shin+Re.thigh,S1=new wn().setFromEuler(new zn(0,Math.PI/2,Math.PI/2,"ZYX")),y1=new A(0,1,0),Ch=new wn,Ph=new wn;function Lh(n,t){const e=new we;e.position.set(t*Re.shoulderW,-.02,.01),n.add(e);const i=new we;i.position.set(0,-.27,0),e.add(i);const s=new we;return s.position.set(0,-.25,0),i.add(s),{shoulder:e,elbow:i,wrist:s}}function Dh(n,t){const e=new we;e.position.set(t*Re.hipW,0,0),n.add(e);const i=new we;i.position.set(0,-.44,0),e.add(i);const s=new we;return s.position.set(0,-.44,0),i.add(s),{hip:e,knee:i,ankle:s}}function b1(){const n=new we,t=new we;n.add(t);const e=new we;t.add(e);const i=new we;i.position.set(0,Re.pelvis,0),e.add(i);const s=new we;s.position.set(0,Re.torso,0),i.add(s);const r=new we;r.position.set(0,Re.neck+Re.headR,0),s.add(r);const a=Lh(s,-1),o=Lh(s,1),l=Dh(e,-1),c=Dh(e,1);return{root:n,anchor:t,hips:e,spine:i,chest:s,head:r,shoulderL:a.shoulder,elbowL:a.elbow,wristL:a.wrist,shoulderR:o.shoulder,elbowR:o.elbow,wristR:o.wrist,hipL:l.hip,kneeL:l.knee,ankleL:l.ankle,hipR:c.hip,kneeR:c.knee,ankleR:c.ankle}}function w1(n){return Math.acos(n<-1?-1:n>1?1:n)}const pd=.56;function E1(n){return n.stride/pd+n.id*2.399963/Math.PI}function ws(n,t,e,i,s=0,r=0){const a=i-Re.footH-r,o=Math.hypot(a,s),l=w1((o*o-Re.thigh**2-Re.shin**2)/(2*Re.thigh*Re.shin)),c=-Math.atan2(s,a)-Math.atan2(Re.shin*Math.sin(l),Re.thigh+Re.shin*Math.cos(l));n.rotation.set(c,0,0),t.rotation.x=l,e.rotation.x=-c-l}function Ih(n,t,e,i,s){const r=s>=1,a=r?s-1:s,o=r?.5-a-Math.cos(Math.PI*a):.5-a,l=r?.1*Math.sin(Math.PI*a)**2:0;ws(n,t,e,i,o*pd,l)}function T1(n,t,e){const i=t.id*2.399963%(Math.PI*2),s=Math.sin(e*.6+i),r=Math.sin(e*1.3+i*1.7),a=t.station?.activity;if(n.root.position.set(t.x,t.y,t.z),n.anchor.position.set(0,0,0),n.anchor.rotation.set(0,0,0),n.root.rotation.set(0,t.yaw,0),n.hips.position.set(0,ca,0),n.spine.position.set(0,Re.pelvis,0),n.spine.rotation.set(r*.015,0,0),n.chest.rotation.set(0,0,0),n.head.rotation.set(0,0,0),n.shoulderL.rotation.set(.08,0,-.09),n.shoulderR.rotation.set(.08,0,.09),n.elbowL.rotation.set(-.24,0,0),n.elbowR.rotation.set(-.24,0,0),n.wristL.rotation.set(0,0,0),n.wristR.rotation.set(0,0,0),n.hipL.rotation.set(0,0,.025+s*.015),n.hipR.rotation.set(0,0,-.025-s*.015),n.kneeL.rotation.set(.04,0,0),n.kneeR.rotation.set(.04,0,0),n.ankleL.rotation.set(0,0,0),n.ankleR.rotation.set(0,0,0),t.pose==="sleep"){Ch.setFromAxisAngle(y1,t.yaw),Ph.copy(Ch).multiply(S1),n.root.quaternion.copy(Ph),n.anchor.position.set(0,-.876,0),n.spine.rotation.x=.135,n.hipL.rotation.set(-.237,0,.064),n.hipR.rotation.set(-.229,0,-.064),n.kneeL.rotation.x=.375,n.kneeR.rotation.x=.36,n.shoulderL.rotation.set(-.153,0,.29),n.shoulderR.rotation.set(-.142,0,-.292),n.elbowL.rotation.set(-.55,0,.41),n.elbowR.rotation.set(-.57,0,-.48),n.head.rotation.y=.25,n.head.rotation.x=.1+r*.01,n.root.updateMatrixWorld(!0);return}switch(t.pose){case"stand":{if(n.head.rotation.y=Math.sin(e*.25+i)*.12,n.head.rotation.x=Math.sin(e*.33+i)*.04,a==="steer")n.shoulderL.rotation.x=-.97+.08*s,n.shoulderR.rotation.x=-.97-.08*s,n.shoulderL.rotation.z=-.39,n.shoulderR.rotation.z=.39,n.elbowL.rotation.x=-.9,n.elbowR.rotation.x=-.9,n.wristL.rotation.z=.3,n.wristR.rotation.z=-.3;else if(a==="service")n.shoulderL.rotation.set(-.55,0,.3),n.shoulderR.rotation.set(-.55,0,-.3),n.elbowL.rotation.x=-1.85,n.elbowR.rotation.x=-1.85;else if(a==="guard"||a==="inspect")n.spine.rotation.x=-.03,a==="inspect"&&(n.head.rotation.y=Math.sin(e*.35+i)*.4,n.head.rotation.x=.08);else if(a==="teach"){const o=Math.max(0,Math.sin(e*.9+i));n.shoulderL.rotation.set(-.85,0,.22),n.elbowL.rotation.x=-1.55,n.shoulderR.rotation.set(-.5-o*.4,0,-.35),n.elbowR.rotation.x=-.9-o*.3,n.head.rotation.y=Math.sin(e*.4+i)*.2,n.head.rotation.x=.1}else if(a==="signal"){const o=e*1.1+i;n.shoulderL.rotation.set(-1.9+Math.sin(o)*.4,0,.5),n.shoulderR.rotation.set(-.5+Math.sin(o+1.4)*.4,0,-.9),n.elbowL.rotation.x=-.1,n.elbowR.rotation.x=-.15,n.head.rotation.x=0}else if(a==="lead"){const o=Math.sin(e*1.3+i);n.spine.rotation.x=.1+Math.max(0,o)*.2,n.shoulderR.rotation.set(-.3+o*.9,0,-.25),n.elbowR.rotation.x=-.2-Math.max(0,-o)*.5,n.shoulderL.rotation.set(-.15,0,.1),n.elbowL.rotation.x=-.3,n.head.rotation.x=.1+Math.max(0,o)*.1}else if(a==="drink"){const o=Math.max(0,Math.sin(e*.8+i));n.shoulderR.rotation.set(-1.3-o*.5,0,-.15),n.elbowR.rotation.x=-1.6-o*.7,n.head.rotation.x=-.1-o*.25}break}case"look":{n.hipL.rotation.z=-.09,n.hipR.rotation.z=.03,a==="observe"||a==="survey"||a==="sextant"?(n.head.rotation.y=.07,n.shoulderR.rotation.set(-.98,0,-.19),n.elbowR.rotation.set(-2.15,0,-.36),n.shoulderL.rotation.set(-1.47,0,.36),n.elbowL.rotation.set(-1.04,0,.27)):t.id%3===0?(n.head.rotation.y=Math.sin(e*.15+i)*.35,n.head.rotation.x=-.1,n.shoulderR.rotation.set(-1.3,0,-.5),n.elbowR.rotation.set(-1.9,0,.3)):(n.head.rotation.y=Math.sin(e*.18+i)*.5,n.head.rotation.x=-.08);break}case"salute":{n.shoulderR.rotation.set(-1.44,0,.29),n.elbowR.rotation.set(-2.17,0,-.61),n.wristR.rotation.x=-.2,n.head.rotation.x=-.02;break}case"walk":{const o=E1(t)%2,l=Math.cos(o*Math.PI),c=-l,h=ca-.06+.032*(1-l*l);n.hips.position.y=h,Ih(n.hipL,n.kneeL,n.ankleL,h,o),Ih(n.hipR,n.kneeR,n.ankleR,h,(o+1)%2),n.shoulderL.rotation.x=-c*.5,n.shoulderR.rotation.x=-l*.5,n.elbowL.rotation.x=-.3-Math.max(0,c)*.4,n.elbowR.rotation.x=-.3-Math.max(0,l)*.4,a==="service"?(n.shoulderL.rotation.set(-.55,0,.3),n.shoulderR.rotation.set(-.55,0,-.3),n.elbowL.rotation.x=-1.85,n.elbowR.rotation.x=-1.85):(t.fuel??0)>0&&(n.shoulderR.rotation.set(-.25,0,-.1),n.elbowR.rotation.x=-1.35,n.chest.rotation.z=.06),n.chest.rotation.y=-l*.09,n.head.rotation.y=Math.sin(e*.2+i)*.08;break}case"climb":{const o=t.stride*8.35+i,l=Math.sin(o),c=Math.sin(o+Math.PI);n.spine.rotation.x=.28,n.shoulderL.rotation.x=-2.2-Math.max(0,l)*.6,n.shoulderR.rotation.x=-2.2-Math.max(0,c)*.6,n.elbowL.rotation.x=-.3-Math.max(0,-l)*.7,n.elbowR.rotation.x=-.3-Math.max(0,-c)*.7,n.hipL.rotation.x=-.5-Math.max(0,c)*.7,n.hipR.rotation.x=-.5-Math.max(0,l)*.7,n.kneeL.rotation.x=.7+Math.max(0,c)*.9,n.kneeR.rotation.x=.7+Math.max(0,l)*.9,n.head.rotation.x=-.12,n.wristL.rotation.z=.25,n.wristR.rotation.z=-.25;break}case"work":{const o=e*2.4+i;if(n.chest.rotation.y=Math.sin(o)*.12,n.hips.position.y=ca-.07,ws(n.hipL,n.kneeL,n.ankleL,n.hips.position.y),ws(n.hipR,n.kneeR,n.ankleR,n.hips.position.y),a==="carpentry"){const l=Math.sin(o*1.5);n.spine.rotation.x=.55+Math.max(0,l)*.08,n.shoulderL.rotation.set(-.85-l*.25,0,.12),n.shoulderR.rotation.set(-.85-l*.25,0,-.12),n.elbowL.rotation.x=-.35-Math.max(0,-l)*.5,n.elbowR.rotation.x=-.35-Math.max(0,-l)*.5,n.head.rotation.x=.3}else if(a==="splice"){const l=Math.sin(o*1.8);n.spine.rotation.x=.45,n.shoulderL.rotation.set(-.95,0,.3+l*.1),n.shoulderR.rotation.set(-.95,0,-.3-l*.1),n.elbowL.rotation.x=-1.1,n.elbowR.rotation.x=-1.1,n.wristL.rotation.z=l*.3,n.wristR.rotation.z=-l*.3,n.head.rotation.x=.35}else if(a==="windlass")n.spine.rotation.x=.3-.14*Math.sin(e*1.83),n.head.rotation.x=.24;else if(a==="pump"){const l=-Math.sin(e*3.1),c=Math.max(0,l);n.spine.rotation.x=.3+c*.15,n.shoulderL.rotation.x=-.6-c*.7,n.shoulderR.rotation.x=-.6-c*.7,n.elbowL.rotation.x=-.3-(1-c)*.6,n.elbowR.rotation.x=-.3-(1-c)*.6,n.head.rotation.x=.15}else if(a==="melt"||a==="cook"){const l=e*1.6+i;n.spine.rotation.x=.4,n.shoulderR.rotation.set(-.8,0,-.1),n.elbowR.rotation.set(-.9+Math.sin(l)*.2,0,Math.cos(l)*.2),n.shoulderL.rotation.set(-.5,0,.2),n.elbowL.rotation.x=-.5,n.head.rotation.x=.25}else if(a==="tend"){const l=Math.sin(o*1.4);n.spine.rotation.x=.5+Math.max(0,l)*.1,n.shoulderR.rotation.set(-.55-Math.max(0,l)*.5,0,-.08),n.elbowR.rotation.x=-.25-Math.max(0,-l)*.6,n.shoulderL.rotation.set(-.4,0,.15),n.elbowL.rotation.x=-.45,n.head.rotation.x=.3}else if(a==="draw"){const l=Math.max(0,Math.sin(o*1.3));n.spine.rotation.x=.45-l*.1,n.shoulderL.rotation.set(-.9+l*.2,0,.18),n.shoulderR.rotation.set(-.9+l*.2,0,-.18),n.elbowL.rotation.x=-.9,n.elbowR.rotation.x=-.9,n.head.rotation.x=.2}else n.spine.rotation.x=.62,n.shoulderL.rotation.x=-1.05+Math.sin(o)*.2,n.shoulderR.rotation.x=-1.05-Math.sin(o)*.2,n.shoulderL.rotation.z=.15,n.shoulderR.rotation.z=-.15,n.elbowL.rotation.x=-.55,n.elbowR.rotation.x=-.55,n.head.rotation.x=.35;break}case"haul":{const o=e*1.7+i,l=Math.sin(o),c=(1-l)/2;n.spine.rotation.x=a==="reef"?.322-.093*l:.12-l*.34,n.shoulderL.rotation.x=-.5-c*1.25,n.shoulderR.rotation.x=-.5-c*1.25,n.shoulderL.rotation.z=.08,n.shoulderR.rotation.z=-.08,n.elbowL.rotation.x=-.25-(1-c)*1.45,n.elbowR.rotation.x=-.25-(1-c)*1.45,n.hips.position.y=ca-.05,ws(n.hipL,n.kneeL,n.ankleL,n.hips.position.y,.14),ws(n.hipR,n.kneeR,n.ankleR,n.hips.position.y,-.14),n.head.rotation.x=.1-l*.05,n.wristL.rotation.z=.2,n.wristR.rotation.z=-.2;break}case"sit":{if(n.hips.position.y=.54,n.hipL.rotation.x=-1.51,n.hipR.rotation.x=-1.48,n.kneeL.rotation.x=1.53,n.kneeR.rotation.x=1.58,a==="fiddle")n.spine.rotation.x=.082,n.head.rotation.z=.21,n.head.rotation.y=-.27,n.head.rotation.x=.14+Ba(e)*.029;else if(a==="listen")n.spine.rotation.x=.19,n.head.rotation.y=Math.sin(.55*e+i)*.46,n.head.rotation.x=.081+Ba(e)*.051,n.shoulderL.rotation.x=-.38,n.shoulderR.rotation.x=-.36,n.elbowL.rotation.x=-.63,n.elbowR.rotation.x=-.79;else if(a==="meal"){const o=Math.max(0,Math.sin(e*1.7+i));n.spine.rotation.x=.31+r*.05-o*.16,n.shoulderL.rotation.x=-1.17,n.shoulderR.rotation.x=-1.18+.133*Math.sin(e*1.7+i),n.elbowL.rotation.x=-.74,n.elbowR.rotation.x=-.74-.1*Math.sin(e*1.7+i)-o*1.47,n.elbowR.rotation.z=-.18-o*.23,n.head.rotation.y=s*.18,n.head.rotation.x=.16+.07*r}else if(a==="drink"){const o=Math.max(0,Math.sin(e*.8+i));n.spine.rotation.x=.1,n.shoulderL.rotation.x=-.3,n.elbowL.rotation.x=-.6,n.shoulderR.rotation.set(-1.25-o*.5,0,-.15),n.elbowR.rotation.x=-1.55-o*.7,n.head.rotation.x=-.1-o*.25}else if(a==="read")n.spine.rotation.x=.28,n.shoulderL.rotation.set(-1.02,0,.22),n.shoulderR.rotation.set(-1,0,-.22),n.elbowL.rotation.x=-1.55,n.elbowR.rotation.x=-1.55,n.wristL.rotation.x=.15,n.wristR.rotation.x=.15,n.head.rotation.x=.42+r*.02,n.head.rotation.y=Math.sin(e*.3+i)*.06;else if(a==="write"||a==="lesson"){const o=Math.sin(e*2.1+i),l=a==="lesson";n.spine.rotation.x=.3,n.shoulderL.rotation.set(l?-1.05:-.86,0,.26),n.shoulderR.rotation.set(-.95,0,-.1+o*.05),n.elbowL.rotation.x=l?-1.65:-1.5,n.elbowR.rotation.x=-1.35,n.wristR.rotation.x=-.2+o*.12,n.head.rotation.x=l?.34:.38,n.head.rotation.y=-.1}else if(a==="play"){const o=Math.max(0,Math.sin(e*1.1+i));n.spine.rotation.x=.26+o*.05,n.shoulderL.rotation.set(-.95,0,.3),n.shoulderR.rotation.set(-1.05-o*.25,0,-.26),n.elbowL.rotation.x=-1.35,n.elbowR.rotation.x=-1.2-o*.3,n.head.rotation.x=.3,n.head.rotation.y=s*.1}else if(a==="stitch"){const o=Math.max(0,Math.sin(e*2.1+i));n.spine.rotation.x=.33,n.shoulderL.rotation.set(-.8,0,.3),n.shoulderR.rotation.set(-.95-o*.3,0,-.16),n.elbowL.rotation.x=-1.4,n.elbowR.rotation.x=-1.1-o*.5,n.wristR.rotation.x=o*.3,n.head.rotation.x=.4}else n.spine.rotation.x=.22+r*.04,n.shoulderL.rotation.x=-.3,n.shoulderR.rotation.x=-.3,n.elbowL.rotation.x=-.6,n.elbowR.rotation.x=-.6,n.head.rotation.y=s*.2,n.head.rotation.x=.05;break}case"kneel":{if(n.hips.position.y=Re.thigh+.096,ws(n.hipL,n.kneeL,n.ankleL,n.hips.position.y,a==="dogs"?.31:.44),a==="dogs"&&n.spine.position.set(0,.052,.13),n.hipR.rotation.set(0,0,0),n.kneeR.rotation.x=Math.PI/2+.18,n.ankleR.rotation.x=.57,a==="scrub"){const o=Math.sin(e*2.8+i);n.spine.rotation.x=.95+Math.abs(o)*.08,n.shoulderR.rotation.set(-1.25,0,-.15+o*.35),n.elbowR.rotation.x=-.5,n.shoulderL.rotation.set(-1.1,0,.25),n.elbowL.rotation.x=-.3,n.head.rotation.x=-.1}else if(a==="treat"){const o=Math.sin(e*1.6+i);n.spine.rotation.x=.9,n.shoulderL.rotation.set(-1.1,0,.2),n.shoulderR.rotation.set(-1+o*.1,0,-.2),n.elbowL.rotation.x=-.6,n.elbowR.rotation.x=-.55,n.head.rotation.x=-.15}else if(a==="draw"){const o=Math.max(0,Math.sin(e*1.5+i));n.spine.rotation.x=.85-o*.25,n.shoulderL.rotation.set(-1.3+o*.3,0,.15),n.shoulderR.rotation.set(-1.3+o*.3,0,-.15),n.elbowL.rotation.x=-.4-o*.3,n.elbowR.rotation.x=-.4-o*.3,n.head.rotation.x=-.05}else if(a==="dogs"){const o=Math.sin(e*1.3+i);n.spine.rotation.x=1.65+o*.025,n.head.rotation.x=-.47}else{const o=Math.sin(e*2.35+i);n.spine.rotation.x=1.08+.12*o,n.head.rotation.x=-.16,n.shoulderL.rotation.x=-1.4,n.shoulderR.rotation.x=-1.15+.3*o,n.elbowL.rotation.x=-.17,n.elbowR.rotation.x=-.24}break}case"load":{const o=e*1.9+i,l=Math.max(0,Math.sin(o));n.spine.rotation.x=.42+l*.1,n.shoulderL.rotation.set(-.8-l*.5,0,.12),n.shoulderR.rotation.set(-.8-l*.5,0,-.12),n.elbowL.rotation.x=-.35-(1-l)*.65,n.elbowR.rotation.x=-.35-(1-l)*.65,n.head.rotation.x=.22;break}case"attention":{n.spine.rotation.x=-.02,n.shoulderL.rotation.set(.03,0,-.02),n.shoulderR.rotation.set(.03,0,.02),n.elbowL.rotation.x=-.03,n.elbowR.rotation.x=-.03,n.head.rotation.set(0,0,0);break}}n.root.updateMatrixWorld(!0)}class Xa extends He{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const i=this,s=e.color!==void 0?new kt(e.color):new kt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Xa.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new oi,d=new A,u=new A,f=new A,g=new ae,x=new A(0,0,-1),p=new We,m=new A,v=new A,y=new We,M=new ae,T=new ei(r,a,{samples:c,type:ni}),E=new Ti({name:l.name!==void 0?l.name:"unspecified",uniforms:Yu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=T.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=M,this.material=E,this.onBeforeRender=function(_,w,P){const C=this.getReflectionCamera(P);if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(P.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(u,f),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(u),g.extractRotation(P.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),v.subVectors(u,x),v.reflect(d).negate(),v.add(u),C.position.copy(m),C.up.set(0,1,0),C.up.applyMatrix4(g),C.up.reflect(d),C.lookAt(v),C.far=P.far,C.updateMatrixWorld(),C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(C.projectionMatrix),M.multiply(C.matrixWorldInverse),M.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(C.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const B=C.projectionMatrix;C.isOrthographicCamera?(y.x=(Math.sign(p.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(p.y)+B.elements[9])/B.elements[5],y.z=-P.far,y.w=1):(y.x=(Math.sign(p.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(p.y)+B.elements[9])/B.elements[5],y.z=-1,y.w=(1+B.elements[10])/B.elements[14]),p.multiplyScalar(2/p.dot(y)),B.elements[2]=p.x,B.elements[6]=p.y,C.isOrthographicCamera?(B.elements[10]=p.z-o,B.elements[14]=p.w-1):(B.elements[10]=p.z+1-o,B.elements[14]=p.w),i.visible=!1;const X=_.getRenderTarget(),D=_.xr.enabled,G=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(T),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(w,C),_.xr.enabled=D,_.shadowMap.autoUpdate=G,_.setRenderTarget(X);const $=P.viewport;$!==void 0&&_.state.viewport($),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()},this.getReflectionCamera=function(_){let w=this._reflectionCameras.get(_);return w===void 0&&(w=_.clone(),this._reflectionCameras.set(_,w)),w}}}Xa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const md=`
uniform sampler2D grain;
uniform vec3 sun;
uniform float daylight, seconds, cloudCover, mist, snow;
uniform float night, compassBearing;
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
}`,A1=`
varying vec3 direction;
${md}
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
  if (night > 0.) {
    vec3 dark=mix(vec3(.045,.079,.143),vec3(.174,.232,.313),exp(-5.*max(0.,dir.y)));
    float ca=cos(compassBearing), sa=sin(compassBearing);
    vec2 bearing=mat2(ca,sa,-sa,ca)*dir.xz;
    vec2 chart=bearing*147./(1.+max(0.,dir.y));
    float star=texture2D(grain,(floor(chart)+.5)/256.).b;
    float pin=1.-smoothstep(.018,.16,length(fract(chart)-.5));
    float clearSky=smoothstep(.04,.31,dir.y)*(1.-weight)*(1.-cloudCover);
    dark+=pin*smoothstep(.968,1.,star)*clearSky;
    dark+=lightCloud*weight*.108;
    color=mix(color,dark,night);
  }
  gl_FragColor=sRGBTransferEOTF(vec4(color,1.));
  #include <colorspace_fragment>
}`;function FM(n){const t=new He(new De(1600,32,24),new Ti({uniforms:n,side:In,depthWrite:!1,vertexShader:"varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:A1}));return t.renderOrder=-2,t}function BM(n){const t=zi(n),e=new Uint8Array(256*256*4);for(let s=0;s<e.length;s++)e[s]=t()*256;const i=new is(e,256,256);return i.wrapS=i.wrapT=ji,i.magFilter=i.minFilter=fn,i.needsUpdate=!0,i}const As=[[53,.37,.43],[28,-.92,.26],[17,1.12,.17],[8.6,-.42,.085],[4.3,.16,.042],[2.4,-1.3,.017]].map(([n,t,e])=>{const i=2*Math.PI/n;return{k:i,angle:t,amplitude:e,omega:Math.sqrt(9.81*i)}}),gd=17.5;function R1(n){const t=n.half/gd,e=(17*t).toFixed(4),i=(1.71*Math.sqrt(t)).toFixed(4),s=(2*t).toFixed(4),r=(3*t).toFixed(4),a=(22*t).toFixed(4);return`
uniform mat4 textureMatrix;
uniform vec4 waves[${As.length}];
uniform float speed;
varying vec4 image;
varying vec3 point;
varying vec2 slope;
void main(){
  point=(modelMatrix*vec4(position,1.)).xyz;
  image=textureMatrix*vec4(position,1.);
  slope=vec2(0.);
  for(int i=0;i<${As.length};i++){
    vec4 w=waves[i];
    float phase=dot(point.xz,w.xy)+w.z;
    point.y+=w.w*sin(phase);
    slope+=w.w*w.xy*cos(phase);
  }
  float aft=${e}-point.x;
  float wave=abs(point.z)-sqrt(max(0.,aft))*${i};
  point.y+=.021*speed*exp(-wave*wave)*smoothstep(.0,${s},aft)*(1.-smoothstep(${r},${a},aft));
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`}function C1(n){const t=n.textureSpan[1]/2;return`
uniform sampler2D waterline;
const float halfLength = ${n.half.toFixed(5)};
float beamAt(float x) {
  return texture2D(waterline,vec2(.5+.5*x/halfLength,.5)).r*${t.toFixed(5)};
}`}function P1(n){const t=n.half/gd,e=i=>(i*t).toFixed(4);return`
${md}
uniform float distanceRun,speed,wind,seaLevel;
uniform mat4 worldToHull;
${C1(n)}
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
  color*=mix(vec3(1.),vec3(.119,.208,.34),night);
  gl_FragColor=vec4(color,1.);
}`}function L1(){const e=[],i=[];for(let r=0;r<=190;r++){const a=r<140?r*.43:60.2*Math.pow(1.073,r-140);for(let o=0;o<244;o++){const l=Math.PI*2*o/244;if(e.push(Math.sin(l)*a,-Math.cos(l)*a,0),r===0)continue;const c=r*244+o,h=r*244+(o+1)%244;i.push(c-244,c,h,h,h-244,c-244)}}const s=new be;return s.setAttribute("position",new Zt(e,3)),s.setIndex(i),s}class kM extends Xa{spectrum=As.map(()=>new We);grain;waterline;worldToHull=new ae;phases=new Float64Array(As.length);distanceRun={value:0};speed={value:0};wind={value:0};windSea=.25;heave=0;pitch=0;roll=0;constructor(t,e){super(L1(),{textureWidth:Math.min(768,innerWidth),textureHeight:Math.min(512,innerHeight),multisample:0,shader:{name:"Ship wake",uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:R1(e),fragmentShader:P1(e)}});const i=this.material,s=e.textureSpan[1]/2,r=e.plan.waterline,a=new Uint8Array(256);for(let l=0;l<a.length;l++)a[l]=Math.round(e.widthAt((l+.5)*2*e.half/a.length-e.half,r)*255/s);const o=new is(a,a.length,1,Er);o.magFilter=o.minFilter=fn,o.needsUpdate=!0,this.waterline=o,this.grain=t.grain.value,Object.assign(i.uniforms,t,{waves:{value:this.spectrum},distanceRun:this.distanceRun,speed:this.speed,wind:this.wind,seaLevel:{value:r},worldToHull:{value:this.worldToHull},waterline:{value:o}}),this.rotation.x=-Math.PI/2,this.position.y=r,this.renderOrder=1}update(t,e,i){this.heave=this.pitch=this.roll=0;const s=(i.windBearing+180-i.heading)*pn;this.windSea+=Math.sin(s-this.windSea)*(1-Math.exp(-t/12)),this.speed.value=i.speed,this.wind.value=i.wind,this.distanceRun.value=(this.distanceRun.value+e)%32768;for(let r=0;r<As.length;r++){const{k:a,angle:o,amplitude:l,omega:c}=As[r],h=r===0?(45-i.heading)*pn:o+this.windSea,d=a*Math.cos(h),u=a*Math.sin(h);this.phases[r]=(this.phases[r]+d*e-c*t)%(Math.PI*2);const f=this.phases[r]+r*4.32,g=l*i.swell;this.spectrum[r].set(d,u,f,g);const x=g*Math.exp(-a*4.8);this.heave+=Math.sin(f)*x,this.pitch+=Math.cos(f)*x*d,this.roll-=Math.cos(f)*x*u*1.86}}}const Ue=n=>document.getElementById(n);function zM(n,t){const e=Ue(n);e.textContent!==t&&(e.textContent=t)}const D1=1.53,I1=1.58,To=2.2,N1=Math.PI/2,U1=.22;class HM{plan;paths;routes;climb;constructor(t,e,i=[]){this.plan=t,this.paths=e,this.routes=new Xx(t),this.climb=i}deckAt(t){const{decks:e,levels:i,deckExtents:s}=this.plan;for(const r of e){const[a,o]=s[r];if(t.y>=i[r]&&t.x>=a&&t.x<=o)return r}return e[e.length-1]}path(t,e,i,s){const r=[t.clone()],a=this.climb,o=this.plan.levels[this.plan.decks[0]]+2;if(a.length&&t.y>o)for(let u=a.length-1;u>=0;u--)r.push(new A(...a[u]));const l=a.length&&i[1]>o,c=[],h=r[r.length-1].toArray(),d=l?a[0]:i;this.routes.append(c,this.paths,e,s,h,d);for(const u of c){const[f,g,x]=u;r.push(new A(f,u===d?g:g+D1,x))}if(l){for(let u=1;u<a.length;u++)r.push(new A(...a[u]));r.push(new A(...i))}return r}}function Nh(n,t){return Math.atan2(Math.sin(t-n),Math.cos(t-n))}class O1{points;distances=[0];before=new A;ahead=new A;distance;yaw;pitch;arrivalYaw;elapsed=0;duration;constructor(t,e){this.points=t;for(let i=1;i<this.points.length;i++)this.distances.push(this.distances[i-1]+this.points[i].distanceTo(this.points[i-1]));this.distance=this.distances[this.distances.length-1],this.duration=To+this.distance/I1,this.yaw=Math.atan2(e.z,e.x),this.pitch=Math.atan2(e.y,Math.hypot(e.x,e.z))}sample(t,e){const i=this.distances.findIndex(r=>r>=t);if(i<=0){e.copy(this.points[i===0?0:this.points.length-1]);return}const s=(t-this.distances[i-1])/(this.distances[i]-this.distances[i-1]);e.lerpVectors(this.points[i-1],this.points[i],s)}pose(t,e,i){const s=this.elapsed,r=this.duration-s,a=Math.min(1,this.duration/3),o=this.distance/(this.duration-a),l=s<a?o*s*s/(2*a):r<a?this.distance-o*r*r/(2*a):o*(s-a/2);this.sample(l,t);const c=Math.min(U1,l,this.distance-l);this.sample(l-c,this.before),this.sample(l+c,this.ahead),t.multiplyScalar(2).add(this.before).add(this.ahead).multiplyScalar(.25),this.sample(l-.45,this.before),this.sample(l+1.45,this.ahead);const h=this.ahead.sub(this.before),d=Math.hypot(h.x,h.z),u=en.smoothstep(this.distance,1,3)*en.smoothstep(r,0,To),f=1-Math.exp(-i*3.2*u);if(d>.01){const y=Nh(this.yaw,Math.atan2(h.z,h.x))*f,M=N1*i*en.smoothstep(s,0,.5);this.yaw+=en.clamp(y,-M,M)}this.pitch+=(en.clamp(Math.atan2(h.y,d)-.1,-.88,.82)-this.pitch)*f;const g=this.ahead.subVectors(e,this.points[this.points.length-1]),x=en.smoothstep(s,Math.max(0,this.duration-To-1),this.duration),p=Math.atan2(g.z,g.x);if(x>0){const y=this.arrivalYaw??this.yaw;this.arrivalYaw=y+Nh(y,p)}const m=en.lerp(this.yaw,this.arrivalYaw??this.yaw,x),v=en.lerp(this.pitch,Math.atan2(g.y,Math.hypot(g.x,g.z)),x);e.set(Math.cos(m)*Math.cos(v),Math.sin(v),Math.sin(m)*Math.cos(v)).add(t)}}const Uh=3,F1=4,ha=matchMedia("(prefers-reduced-motion: reduce)"),tr=[1,1.25,1.5];function Oh(n){return`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`}function B1(){const n=document.createElement("section");return n.hidden=!0,n.id="walkthrough",n.innerHTML=`<div class="tourTop">
      <label class="plate"><span id="tourCount"></span><select id="tourStops" aria-label="Choose a tour stop"></select></label>
      <button class="plate" id="exitTour">Exit tour ${yi("close")}</button>
    </div>
    <div id="tourPointer" aria-hidden="true"><span id="tourLabel"></span></div>
    <div class="tourFoot">
      <div aria-live="polite" aria-atomic="true">
        <small id="tourDeck"></small><h2 id="tourTitle"></h2><p id="tourCaption"></p>
      </div>
      <button id="skipWalk" hidden>Skip walk ${yi("next")}</button>
      <div class="tourTransport">
        <button id="tourPrevious" aria-label="Previous stop">${yi("back")}</button>
        <button id="tourPlayback"></button>
        <button id="tourNext" aria-label="Next stop">${yi("next")}</button>
        <progress id="tourProgress" aria-label="Narration progress"></progress>
        <span id="tourTime" title="Narration time"></span>
        <button id="tourPace" title="Tour speed" aria-label="Tour speed">1×</button>
        <button id="tourVoice"></button>
      </div>
    </div>`,document.body.append(n),n}class GM{root=B1();menu=Ue("tourStops");progress=Ue("tourProgress");clock=Ue("tourTime");playback=Ue("tourPlayback");voice=Ue("tourVoice");pointer=Ue("tourPointer");script;deckNames;routes;duration;track;trackDelta=0;audio=new Audio;eye=new A;destination=new A;aim=new A;detailTarget=new A;showingDetail=!1;sight=new A;index=0;elapsed=0;stalled=0;pace=0;silent=!1;paused=!0;constructor(t,e,i){this.script=t,this.deckNames=e,this.routes=i,this.duration=t.cues.at(-1).end,this.root.setAttribute("aria-label",`Guided tour of ${t.ship}`),this.progress.max=this.duration;for(const[s,r]of t.stops.entries())this.menu.add(new Option(r.title,String(s)));this.menu.onchange=()=>{this.seek(this.menu.selectedIndex),this.playback.focus()},Ue("tourPrevious").onclick=()=>this.travel(this.index-1),Ue("tourNext").onclick=()=>this.travel(this.index+1),Ue("skipWalk").onclick=()=>this.seek(this.index),Ue("tourPace").onclick=()=>{this.pace=(this.pace+1)%tr.length,this.audio.playbackRate=tr[this.pace],Ue("tourPace").textContent=`${tr[this.pace]}×`},this.playback.onclick=()=>this.paused?this.play():this.pause(),this.voice.onclick=()=>{this.audio.muted=!this.audio.muted,this.updateVoice()},document.addEventListener("visibilitychange",()=>{document.hidden&&this.active&&this.pause()}),window.addEventListener("keydown",s=>{this.active&&(s.code==="Escape"&&Ue("exitTour").click(),!(s.target instanceof HTMLSelectElement)&&(s.code==="Space"&&(s.preventDefault(),s.repeat||this.playback.click()),s.code==="ArrowLeft"&&Ue("tourPrevious").click(),s.code==="ArrowRight"&&Ue("tourNext").click()))})}get active(){return!this.root.hidden}get walking(){return!!this.track&&!this.paused}start(){this.root.hidden=!1,(!this.audio.src||this.audio.error)&&(this.audio.src=this.script.audio),this.audio.playbackRate=tr[this.pace],this.silent=!1,this.updateVoice(),this.seek(0),this.play(),this.playback.focus()}stop(){this.pause(),this.root.hidden=!0}play(){this.elapsed>=this.duration&&this.seek(0),this.paused=!1,this.stalled=0,this.playback.innerHTML=`${yi("pause")}Pause`,!this.silent&&!this.track&&this.audio.play().catch(t=>{!this.paused&&t.name!=="AbortError"&&this.captionsOnly()})}pause(){this.paused=!0,this.audio.pause(),this.playback.innerHTML=`${yi("play")}${this.elapsed>=this.duration?"Replay":"Resume"}`}captionsOnly(){this.audio.pause(),this.silent=!0,this.updateVoice()}updateVoice(){this.voice.disabled=this.silent;const t=this.audio.muted||this.silent;this.voice.innerHTML=yi(t?"mute":"sound"),this.voice.title=this.silent?"Narration unavailable · captions only":t?"Unmute narration":"Mute narration",this.voice.setAttribute("aria-label",this.voice.title)}seek(t){this.track=void 0,this.pointer.hidden=!1,Ue("tourCaption").hidden=!1,Ue("skipWalk").hidden=!0,this.elapsed=this.script.cues[t].start,this.stalled=0,!this.silent&&(this.audio.currentTime<this.elapsed||this.audio.currentTime>=this.elapsed+.5)&&(this.audio.currentTime=this.elapsed),this.show(t),this.paused?this.playback.innerHTML=`${yi("play")}Resume`:this.audio.paused&&this.play(),this.updateProgress()}travel(t){if(this.paused||this.track||ha.matches){this.seek(t);return}const{stops:e,cues:i}=this.script,s=e[this.index].deck,r=e[t];this.audio.pause(),this.track=new O1(this.routes.path(this.eye,s,r.from,r.deck),this.sight),this.trackDelta=0,this.elapsed=i[t].start,this.show(t),this.pointer.hidden=!0,Ue("tourCaption").hidden=!0,Ue("skipWalk").hidden=!1,Ue("tourDeck").textContent=`Walking to · ${this.deckNames[r.deck]}`,this.updateProgress()}show(t){const{stops:e,ship:i}=this.script;this.index=t,this.showingDetail=!1;const s=e[t];this.menu.selectedIndex=t,Ue("tourCount").textContent=`${t+1} / ${e.length}`,Ue("tourTitle").textContent=s.title,Ue("tourDeck").textContent=`${i} · ${this.deckNames[s.deck]}`,Ue("tourLabel").textContent=s.label,Ue("tourCaption").textContent=s.caption,Ue("tourPrevious").disabled=t===0,Ue("tourNext").disabled=t===e.length-1,this.destination.set(...s.to),s.focus&&this.detailTarget.set(...s.focus.target)}updateProgress(){this.progress.value=this.elapsed,this.clock.textContent=`${Oh(this.elapsed)} / ${Oh(this.duration)}`}advance(t){if(this.paused)return;const e=t*tr[this.pace];if(this.track){this.track.elapsed+=e,this.trackDelta=e,(this.track.elapsed>=this.track.duration||ha.matches)&&this.seek(this.index);return}const i=this.elapsed,{stops:s,cues:r}=this.script;if(this.silent?this.elapsed=Math.min(this.duration,i+e):this.audio.ended?this.elapsed=this.duration:!this.audio.seeking&&this.audio.currentTime>i?(this.elapsed=Math.min(this.duration,this.audio.currentTime),this.stalled=0):(this.stalled+=t,this.stalled>=F1&&this.captionsOnly()),this.index+1<s.length&&this.elapsed>=r[this.index].end){this.travel(this.index+1);return}const a=r[this.index];if(!this.showingDetail&&this.elapsed>=a.detail){this.showingDetail=!0;const o=s[this.index];Ue("tourCaption").textContent=o.detail,o.focus&&(Ue("tourLabel").textContent=o.focus.label)}(Math.floor(i)!==Math.floor(this.elapsed)||this.elapsed>=this.duration)&&this.updateProgress(),this.elapsed>=this.duration&&this.pause()}pose(t,e,i){const s=this.script.stops[this.index],r=this.script.cues[this.index],a=ha.matches?.5:en.smoothstep(this.elapsed,r.start,r.end);if(this.track||this.eye.set(...s.from).lerp(this.destination,a),typeof s.target=="function"?s.target(i,this.aim):this.aim.set(...s.target),this.track)this.track.pose(this.eye,this.aim,this.trackDelta);else if(s.focus){const o=ha.matches?Number(this.showingDetail):en.smoothstep(this.elapsed,r.detail-Uh/2,r.detail+Uh/2);this.aim.lerp(this.detailTarget,o)}if(this.trackDelta=0,this.sight.subVectors(this.aim,this.eye),!t.view?.enabled||t.view.width!==innerWidth||t.view.height!==innerHeight){const o=innerHeight<=520&&innerWidth>innerHeight,l=o?.27:.5,c=o?.53:.36;this.root.style.setProperty("--aim-x",`${l*100}%`),this.root.style.setProperty("--aim-y",`${c*100}%`),t.fov=t.aspect<.8?88:66,t.setViewOffset(innerWidth,innerHeight,(.5-l)*innerWidth,(.5-c)*innerHeight,innerWidth,innerHeight)}return t.position.copy(this.eye),t.lookAt(this.aim),t.position.applyMatrix4(e.matrixWorld),t.quaternion.premultiply(e.quaternion),this.track?this.routes.deckAt(this.eye):s.deck}obscuresView=t=>{const e=t.x-this.eye.x,i=t.z-this.eye.z;if(e*e+i*i<1.1&&t.y<this.eye.y+.4&&t.y>this.eye.y-2.1)return!0;if(!this.track&&t.deck!==this.script.stops[this.index].deck)return!1;const s=this.sight,r=en.clamp((e*s.x+i*s.z)/Math.max(1e-4,s.x*s.x+s.z*s.z),0,1),a=this.eye.y+r*s.y-t.y;return a<-.1||a>1.92?!1:(e-r*s.x)**2+(i-r*s.z)**2<(r<.12?.6:.43)**2}}function VM(n){return Rr(1024,512,t=>{const e=zi(n);t.fillStyle="#fff8e4",t.fillRect(0,0,1024,512);for(let i=0;i<16;i++){const s=i*64,r=t.createLinearGradient(s,0,s+64,0);r.addColorStop(0,"#74533645"),r.addColorStop(.05,"#7556391d"),r.addColorStop(.35,"#fffbf309"),r.addColorStop(.88,`rgba(154,115,77,${e()*.112})`),r.addColorStop(1,"#fff9dc44"),t.fillStyle=r,t.fillRect(s,0,64,512),t.fillStyle="#704b2835",t.fillRect(s,0,1.6,512);for(let a=0;a<512;a+=6)t.fillRect(s+3,a,1,3);for(let a=0;a<12;a++)t.fillStyle=`rgba(129,88,47,${e()*.043})`,t.fillRect(s+e()*62,e()*256,e()*6,e()*300)}for(const i of[0,507])t.fillStyle="#8758275e",t.fillRect(0,i,1024,5);for(let i=0;i<6600;i++)t.fillStyle=i%3?"#7f573114":"#fff9e952",t.fillRect(e()*1024,e()*512,.5+4*e(),1);for(const i of[0,1024])for(const s of[0,512])t.fillStyle="#aa805834",t.beginPath(),t.moveTo(i,s),t.lineTo(i?944:80,s),t.lineTo(i,s?425:87),t.fill();for(const i of[158,315]){t.fillStyle="#76502c2e",t.fillRect(0,i,1024,4),t.fillStyle="#482f2182";for(let s=32;s<1024;s+=64)t.fillRect(s,i,2,11+e()*13)}})}function WM(){const n=document.createElement("canvas");n.width=256,n.height=160;const t=n.getContext("2d");t.fillStyle="#f2f1ea",t.fillRect(0,0,n.width,n.height),t.strokeStyle="#b5121b",t.lineWidth=20,t.beginPath(),t.moveTo(n.width/2,0),t.lineTo(n.width/2,n.height),t.moveTo(0,n.height/2),t.lineTo(n.width,n.height/2),t.stroke();const e=n.width*.42,i=n.height*.5;t.fillStyle="#17296b",t.fillRect(0,0,e,i),t.strokeStyle="#f2f1ea",t.lineWidth=6,t.beginPath(),t.moveTo(0,0),t.lineTo(e,i),t.moveTo(e,0),t.lineTo(0,i),t.stroke(),t.strokeStyle="#b5121b",t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(e,i),t.moveTo(e,0),t.lineTo(0,i),t.stroke(),t.fillStyle="#b5121b",t.fillRect(e*.46,0,e*.08,i),t.fillRect(0,i*.46,e,i*.08);const s=new Ru(n);return s.colorSpace=Un,s}function Zi(n,t,e){return[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}function ln(n,t=0,e=0,i=0){const s=new ae,r=new wn().setFromEuler(new zn(e,i,t,"XYZ"));return s.compose(new A(...n),r,new A(1,1,1)),s}function or(n,t,e,i=8){const s=new de(t,n,e,i,1,!1);return s.translate(0,e/2,0),s}function k1(n,t){const e=or(t,t*.35,n).rotateX(Math.PI/2),i=e.clone().rotateY(Math.PI),s=Gs([e,i]);return e.dispose(),i.dispose(),s}function z1(n,t,e,i,s,r){const a=Math.hypot(e-n,i-t),o=Math.atan2(i-t,e-n),l=new de(r,s,a,8);l.rotateZ(-Math.PI/2);const c=new ae;return c.makeRotationZ(o),c.setPosition((n+e)/2,(t+i)/2,0),{geometry:l,matrix:c}}class Ao{parts=[];add(t,e){t.applyMatrix4(e),this.parts.push(t)}mergeInto(t){return new He(Gs(this.parts,!1),t)}}function Ro(n,t,e){if(t<=n)return e>=t?1:0;const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}function Co(n,t,e){const i=t.clone().normalize();let s=e.clone();s=s.sub(i.clone().multiplyScalar(s.dot(i))).normalize();const r=new A().crossVectors(i,s).normalize(),a=new ae;return a.makeBasis(i,s,r),a.setPosition(new A(...n)),a}function Fh(n,t,e,i){const s=new Float32Array((n+1)*(t+1)*3),r=[];for(let l=0;l<=t;l++)for(let c=0;c<=n;c++){const h=(l*(n+1)+c)*3;s[h]=c/n*e,s[h+1]=-(l/t)*i,s[h+2]=0,r.push(c/n,1-l/t)}const a=[];for(let l=0;l<t;l++)for(let c=0;c<n;c++){const h=l*(n+1)+c,d=l*(n+1)+c+1,u=(l+1)*(n+1)+c,f=(l+1)*(n+1)+c+1;a.push(h,u,d,d,u,f)}const o=new be;return o.setAttribute("position",new cn(s.slice(),3)),o.setAttribute("uv",new Zt(r,2)),o.setIndex(a),o.computeVertexNormals(),{geom:o,base:s,nx:n,ny:t}}function XM(n){const t=Object.fromEntries(n.masts.map(L=>[L.name,L])),e=t.fore,i=t.mizzen,s=n.materials,r=new ue(s.darkTimber),a=new ue(s.lightTimber),o=new ue(s.block),l=new Ns({color:s.rigLine.color}),c=new Ns({color:s.braceLine.color}),h=new Ns({color:s.trimLine.color,transparent:!0,opacity:s.trimLine.opacity,depthWrite:!1}),d=new ue({map:s.sail.texture,color:s.sail.color,emissive:s.sail.emissive,roughness:s.sail.roughness,metalness:0,side:Mn,vertexColors:!0}),u=new Ao,f=new Ao,g=new Ao,x=[];function p(L,F){x.push(L[0],L[1],L[2],F[0],F[1],F[2])}function m(L,F,k,J,it,K,_t){const{geometry:Et,matrix:lt}=z1(L,F,k,J,it,K);_t?_t.add(new He(Et.applyMatrix4(lt),r)):u.add(Et,lt)}function v(L){const{x:F,levels:k,halfBeam:J,shroudCount:it,hasRoyal:K}=L,_t=[F,0,0];u.add(or(L.lowerRadii[0],L.lowerRadii[1],k.lowerTop),ln(_t));{const Tt=new de(1.05,1.05,.14,8);f.add(Tt,ln([F,k.lowerTop+.05,0]));const Yt=new yn(1.05,.05,6,8);Yt.rotateX(Math.PI/2),u.add(Yt,ln([F,k.lowerTop+.14,0]));const te=new Sn(.9,.12,.14);u.add(te.clone(),ln([F,k.lowerTop-.1,-.5])),u.add(te.clone(),ln([F,k.lowerTop-.1,.5]))}const Et=k.crosstrees-k.lowerTop;u.add(or(L.topmastRadii[0],L.topmastRadii[1],Et),ln([F,k.lowerTop,0]));{const Tt=new Sn(.75,.1,.1);u.add(Tt,ln([F,k.crosstrees,0]));const Yt=new Sn(.6,.1,.12);u.add(Yt.clone(),ln([F,k.crosstrees-.08,-.35])),u.add(Yt.clone(),ln([F,k.crosstrees-.08,.35]))}const lt=k.topgallantTop-k.crosstrees;if(u.add(or(L.topgallantRadii[0],L.topgallantRadii[1],lt),ln([F,k.crosstrees,0])),K){const Tt=k.truck-k.topgallantTop,[Yt,te]=L.royalRadii;u.add(or(Yt,te,Tt),ln([F,k.topgallantTop,0]))}u.add(new De(.08,8,6),ln([F,k.truck,0]));for(const Tt of[-1,1]){for(let Yt=0;Yt<it;Yt++){const te=F-.34-Yt*.42,Xe=Tt*(n.beamAt(te)+n.chainStandoff),Pe=[te,.76,Xe],_e=[F,k.lowerTop,Tt*.84];if(p([te,-.4,Tt*n.beamAt(te)],Pe),p(Pe,_e),g.add(new de(.1,.1,.06,10),ln(Pe,0,Math.PI/2)),Yt>0){const Ft=te+.42,le=Tt*(n.beamAt(Ft)+n.chainStandoff),Ie=Math.floor(k.lowerTop/.43);for(let Ye=1;Ye<=Ie;Ye++){const nn=Ye/(Ie+1),At=Zi([Ft,.76,le],_e,nn),ce=Zi(Pe,_e,nn);p(At,ce)}}}for(let Yt=0;Yt<3;Yt++){const te=Tt*(.5+Yt*.22),Xe=[F-.3+Yt*.25,k.lowerTop,te],Pe=[F,k.crosstrees,Tt*.1];if(p(Xe,Pe),Yt>0){const _e=Tt*(.5+(Yt-1)*.22),Ft=5;for(let le=1;le<=Ft;le++){const Ie=le/(Ft+1),Ye=Zi([F-.3+(Yt-1)*.25,k.lowerTop,_e],Pe,Ie),nn=Zi(Xe,Pe,Ie);p(Ye,nn)}}}p([F,k.crosstrees,Tt*.3],[F-2.6,0,Tt*(J+n.chainStandoff)*.85]),K&&p([F,k.topgallantTop,Tt*.2],[F-2,0,Tt*(J+n.chainStandoff)*.7])}}for(const L of n.masts)v(L);const{heel:y,cap:M,jibBoomTip:T}=n.bowsprit;m(y[0],y[1],M[0],M[1],n.bowsprit.heelRadii[0],n.bowsprit.heelRadii[1]),m(M[0],M[1],T[0],T[1],n.bowsprit.jibRadii[0],n.bowsprit.jibRadii[1]);for(const[L,F]of n.standingRigExtras)p(L,F);const E=new je,_={},w=[];function P(L){const F=t[L.mast].x+n.yardOffset,k=k1(L.halfSpan,L.midR),J=new He(k,a),it=new je;it.position.set(F,L.y,0);const K=new He(new de(L.midR*1.3,L.midR*1.2,n.yardOffset,8),r);K.rotation.z=Math.PI/2,K.position.set(F-n.yardOffset/2,L.y,0),it.add(J,Jx(L.halfSpan,n.footrope,l)),E.add(it,K),_[L.key]={mesh:it,truss:K,y:L.y,mastXpos:F,halfSpan:L.halfSpan,mast:L.mast,reefable:L.reefable??!1},w.push({yardKey:L.key,side:-1},{yardKey:L.key,side:1})}for(const L of n.yards)P(L);const C=Object.keys(_),U=new Sn(.16,.26,.12),B=new Jn(U,o,w.length);B.instanceMatrix.setUsage(xa);const X=i.x,{boom:D,gaff:G}=n.mizzenSpars,$=G.tipX-n.mizzenSpars.ensignHoistInset,W=new je;W.position.x=X,m(0,D.innerY,D.tipX,D.tipY,D.radii[0],D.radii[1],W),m(0,G.innerY,G.tipX,G.tipY,G.radii[0],G.radii[1],W);const ht=new be,Y=[];for(const[L,F]of n.mizzenSpars.fallsSegments)Y.push(...L,...F);ht.setAttribute("position",new Zt(Y,3)),W.add(new Ni(ht,l));const at=new be,ot=new cn(new Float32Array(12),3).setUsage(xa);at.setAttribute("position",ot);const Nt=new Ni(at,c);Nt.frustumCulled=!1;for(const L of[-1,1]){const F=L<0?1:3,[k,J,it]=n.mizzenSpars.boomTackleBelay;ot.setXYZ(F,k,J,L*it)}if(n.crowsNest){const[L,F,k]=n.crowsNest.position,J=new de(.95,.8,1.1,10,1,!0);f.add(J,ln([L,F,k]));const it=new yn(.95,.05,6,10);it.rotateX(Math.PI/2),u.add(it,ln([L,F+.55,k]));const K=new de(.9,.9,.08,10);u.add(K,ln([L,F-.5,k]));for(const _t of[-.41,-.12,.27]){const Et=new yn(.87+.13*_t,.025,5,10);Et.rotateX(Math.PI/2),u.add(Et,ln([L,F+_t,k]))}for(let _t=0;_t<10;_t++){const Et=_t*Math.PI/5;p([L+.8*Math.cos(Et),F-.52,.8*Math.sin(Et)],[L+.95*Math.cos(Et),F+.55,.95*Math.sin(Et)])}m(L,F-.6,e.x,F-.6,.08,.08),m(L,F-.6,e.x,F-1.6,.07,.07);for(const _t of[-1,1]){const Et=[e.x-.16,e.levels.lowerTop+.12,_t*.99],lt=[L,F-.46,_t*.56];for(const Tt of[-.24,.24])p([Et[0]+Tt,Et[1],Et[2]],[L+Tt,lt[1],lt[2]]);for(let Tt=0;Tt<10;Tt++){const[Yt,te,Xe]=Zi(Et,lt,Tt/10);p([Yt-.24,te,Xe],[Yt+.24,te,Xe])}}}const Vt={};{const L=new Sn(.16,.14,.22),F=new de(.035,.045,.24,6),k=new yn(.11,.028,5,10);k.rotateX(Math.PI/2);for(const J of C){const it=_[J],K=it.mast==="fore",_t=it.mast==="main"?"mizzen":"main";K&&(it.braceLead=_[J.replace("fore","main")]);const Et=t[_t],lt=t[it.mast],Tt=Math.min(it.y*.83,Et.levels.truck-1),Yt=Math.max(.21,.82+(Et.halfBeam-.82)*(1-Tt/Et.levels.lowerTop)),te=J.endsWith("course")?lt.levels.lowerTop-.24:Math.min(lt.levels.truck,it.y+(J.endsWith("royal")?1.5:3.05)),Xe=(it.y-10)*.022;Vt[J]=[];for(const Pe of[-1,1]){const _e=[it.mastXpos-n.yardOffset,te,Pe*.09],Ft=[Et.x+(K?-.56:.22),Tt,Pe*Yt],le=[Et.x+(K?-1.9:.25)-Xe,1,Pe*(Et.halfBeam-.15)];Vt[J].push({side:Pe,lift:_e,block:Ft,pin:le}),g.add(L.clone(),ln(Ft)),f.add(F.clone(),ln([le[0],le[1]+.12,le[2]])),g.add(k.clone(),ln([le[0]+.1*Pe,le[1]-.02,le[2]]))}}}const j=new je;j.add(u.mergeInto(r),f.mergeInto(a),g.mergeInto(o));const St=[];function Ct(L){const[F,k]=L.split("_"),J=k==="royal"?"topgallant":k==="topgallant"?"topsail":k==="topsail"?"course":void 0;return J?_[F+"_"+J]:void 0}function Ht(L){const F=_[L.yardKey],k=Ct(L.yardKey);St.push({key:L.key,kind:"square",anchor:[F.mastXpos,F.y,0],halfSpanTop:F.halfSpan-.32,halfSpanBottom:k?k.halfSpan*.926:F.halfSpan*1.038,dropHeight:L.dropHeight,minSpread:L.minSpread,maxSpread:L.maxSpread,segX:16,segY:10,reefRows:L.reefRows,yardKey:L.yardKey})}for(const L of n.squareSails)Ht(L);function wt(L,F,k,J,it,K,_t,Et){p(k,F);const lt=F[0]-k[0],Tt=Zi(F,k,_t/lt),Yt=Zi(k,F,Et/lt);St.push({key:L,kind:"triangle",anchor:Tt,halfSpanTop:0,halfSpanBottom:0,dropHeight:0,p0:Tt,p1:Yt,clew:J,minSpread:it,maxSpread:K,segX:9,segY:12})}function Gt(L){const F=_[L.throughYardKey],k=(F.y+.48-L.tack[1])/(L.tack[0]-F.mastXpos),J=[F.mastXpos-n.yardOffset,F.y+.48+k*n.yardOffset,0];wt(L.key,L.tack,J,L.clew,L.minSpread,L.maxSpread,L.tackClip,n.yardOffset+1.05)}for(const L of n.staySails)Gt(L);for(const L of n.triSails)wt(L.key,L.tack,L.head,L.clew,L.minSpread,L.maxSpread,L.tackClip,L.headClip);const Se=new be;Se.setAttribute("position",new Zt(x,3));const Wt=new Ni(Se,l);j.add(Wt,E,B);function ne(L){St.push({key:L.key,kind:"quad",anchor:L.tack,halfSpanTop:0,halfSpanBottom:0,dropHeight:0,corners:[L.tack,L.clew,L.peak,L.throat],minSpread:L.minSpread,maxSpread:L.maxSpread,segX:8,segY:6})}for(const L of n.quadSails)ne(L);const re=new je,rt=[];function xt(L){const F=L.segX,k=L.segY,J=new Float32Array((F+1)*(k+1)*3),it=new Float32Array((F+1)*(k+1)*3),K=[],_t=[],Et=[];for(let Ft=0;Ft<=F;Ft++)Et.push([]);const lt=[];if(L.reefRows)for(const Ft of L.reefRows)lt.push(Math.round(Ft*k));let Tt;if(L.kind==="square"){Tt=Co(L.anchor,new A(0,0,1),new A(0,-1,0));const Ft=Ct(L.key)?Math.max(.86,.11*L.dropHeight):.11*L.dropHeight;for(let le=0;le<=k;le++){const Ie=le/k,Ye=L.halfSpanTop+(L.halfSpanBottom-L.halfSpanTop)*Ie,nn=Ie*L.dropHeight;for(let At=0;At<=F;At++){const ce=At/F,Ne=(ce-.5)*2*Ye,Ge=(le*(F+1)+At)*3;J[Ge]=Ne,J[Ge+1]=nn-Ft*Math.sin(ce*Math.PI)*Ie*Ie,J[Ge+2]=0,it[Ge]=(ce-.5)*2*L.halfSpanTop;const ye=Math.sin(ce*Math.PI),_n=Math.abs(Math.sin(ce*Math.PI*8));it[Ge+1]=Ie*(.125+ye*.186+_n*.096),it[Ge+2]=Math.sin(Ie*Math.PI)*(.086+ye*.105+_n*.066)+Math.sin(ce*Math.PI*3+le)*.027,K.push(ce,1-Ie);const sn=.92+.08*Math.sin(ce*Math.PI);_t.push(sn,sn,sn*.97),Et[At].push(Ge/3)}}}else if(L.kind==="triangle"){const Ft=L.p0,le=L.p1,Ie=L.clew,Ye=new A(le[0]-Ft[0],le[1]-Ft[1],le[2]-Ft[2]);Tt=Co(Ft,Ye,new A(1,0,0));const nn=new ae().copy(Tt).invert(),At=new A(0,0,0),ce=new A(...le).applyMatrix4(nn),Ne=new A(...Ie).applyMatrix4(nn);for(let Ge=0;Ge<=k;Ge++){const ye=Ge/k,_n=At.clone().lerp(ce,ye),sn=Ne.clone().lerp(ce,ye);for(let Ze=0;Ze<=F;Ze++){const rn=Ze/F,hn=_n.clone().lerp(sn,rn),qe=(Ge*(F+1)+Ze)*3;J[qe]=hn.x,J[qe+1]=hn.y-.037,J[qe+2]=0,it[qe]=ce.x*ye,it[qe+1]=-.037-.076*rn*(1-ye),it[qe+2]=Math.sin(ye*Math.PI*5+rn*3)*.035*rn*(1-ye),K.push(rn,ye);const Cn=.93+.07*(1-rn);_t.push(Cn,Cn,Cn*.97),Et[Ze].push(qe/3)}}}else{const[Ft,le,Ie,Ye]=L.corners,nn=new A(le[0]-Ft[0],le[1]-Ft[1],le[2]-Ft[2]),At=new A(Ye[0]-Ft[0],Ye[1]-Ft[1],Ye[2]-Ft[2]);Tt=Co(Ft,nn,At);const ce=new ae().copy(Tt).invert(),Ne=Ze=>new A(...Ze).applyMatrix4(ce),Ge=Ne(Ft),ye=Ne(le),_n=Ne(Ie),sn=Ne(Ye);for(let Ze=0;Ze<=k;Ze++){const rn=Ze/k,hn=Ge.clone().lerp(sn,rn),qe=ye.clone().lerp(_n,rn);for(let Cn=0;Cn<=F;Cn++){const b=Cn/F,N=hn.clone().lerp(qe,b),q=(Ze*(F+1)+Cn)*3;if(J[q]=N.x,J[q+1]=N.y,J[q+2]=N.z,L.key==="spanker"){const V=Math.min(1,rn**14+.014*(1-rn));it[q]=hn.x+(N.x-hn.x)*V,it[q+1]=hn.y+(N.y-hn.y)*V,it[q+2]=Math.sin(b*Math.PI*7)*.075*(1-rn)}else it[q]=N.x,it[q+1]=N.y*.022,it[q+2]=Math.sin(b*Math.PI*3)*.04*(1-rn);K.push(b,rn);const H=.93+.07*Math.sin(b*Math.PI);_t.push(H,H,H*.97),Et[Cn].push(q/3)}}}const Yt=[];for(let Ft=0;Ft<k;Ft++)for(let le=0;le<F;le++){const Ie=Ft*(F+1)+le,Ye=Ft*(F+1)+le+1,nn=(Ft+1)*(F+1)+le,At=(Ft+1)*(F+1)+le+1;Yt.push(Ie,nn,Ye,Ye,nn,At)}const te=new be;te.setAttribute("position",new cn(J.slice(),3)),te.setAttribute("uv",new Zt(K,2)),te.setAttribute("color",new Zt(_t,3)),te.setIndex(Yt),te.computeVertexNormals();const Xe=new He(te,d);Xe.receiveShadow=!0,Xe.frustumCulled=!1;const Pe=new je;Pe.matrixAutoUpdate=!1,Pe.matrix.copy(Tt),Pe.add(Xe),re.add(Pe);const _e=[];for(let Ft=0;Ft<=F;Ft++)_e.push(Ft);for(let Ft=1;Ft<=k;Ft++)_e.push(Ft*(F+1)+F);for(let Ft=F-1;Ft>=0;Ft--)_e.push(k*(F+1)+Ft);for(let Ft=k-1;Ft>=1;Ft--)_e.push(Ft*(F+1));return{def:L,group:Pe,mesh:Xe,geom:te,base:J,furled:it,nx:F,ny:k,perimeter:_e,seamCols:Et,reefRowIdx:lt,restFrame:Tt}}for(const L of St)rt.push(xt(L));let gt=0;for(const L of rt)gt+=L.perimeter.length,gt+=Math.max(0,L.seamCols.length-2)*L.ny,gt+=L.reefRowIdx.length*L.nx;const Pt=new Float32Array(gt*2*3),bt=new be;bt.setAttribute("position",new cn(Pt,3)),bt.setDrawRange(0,0);const $t=new Ni(bt,h),zt=C.reduce((L,F)=>L+(_[F].braceLead?8:6),0),Jt=new Float32Array(zt*2*3),oe=new be;oe.setAttribute("position",new cn(Jt,3));const ge=new Ni(oe,c),O=[];for(const L of rt){const{def:F,nx:k,ny:J}=L;if(F.yardKey){const it=Ct(F.yardKey);for(const K of[-1,1]){const _t=J*(k+1)+(K<0?0:k),Et=F.anchor[0]-7.8,lt=it?[0,.08,K*it.halfSpan*.96]:[Et,.95,K*(n.beamAt(Et)-.092)];O.push({sail:L,corner:_t,point:lt,yard:it})}}else if(F.kind==="triangle"&&F.clew){const it=F.clew[0]>e.x?n.headsailBelayX:F.clew[0]-1.38;for(const K of[-1,1])O.push({sail:L,corner:k,point:[it,.93,K*(n.beamAt(it)-.19)]})}}const Fe=new be,jt=new cn(new Float32Array(O.length*6),3).setUsage(xa);Fe.setAttribute("position",jt);const Ee=new Ni(Fe,c);Ee.frustumCulled=!1;const ft=new A;function Be(L,F){return ft.set(0,-.08,F*L.halfSpan).applyQuaternion(L.mesh.quaternion).add(L.mesh.position)}function It(L){let F=0;for(const{sail:k,corner:J,point:it,yard:K}of O)L<=k.def.minSpread&&!K||(ft.fromBufferAttribute(k.geom.attributes.position,J).applyMatrix4(k.group.matrix),jt.setXYZ(F++,ft.x,ft.y,ft.z),K?(ft.set(...it).applyQuaternion(K.mesh.quaternion).add(K.mesh.position),jt.setXYZ(F++,ft.x,ft.y,ft.z)):jt.setXYZ(F++,...it));Fe.setDrawRange(0,F),jt.needsUpdate=!0}const Kt=new ue({map:n.flags.ensignTexture,side:Mn,roughness:.75}),R=new ue({color:n.flags.pennantColor,side:Mn,roughness:.7}),S=Fh(n.flags.ensignSize.nx,n.flags.ensignSize.ny,n.flags.ensignSize.w,n.flags.ensignSize.h),z=new He(S.geom,Kt),ut=new je;ut.position.set(X+G.tipX,G.tipY,0),ut.rotation.y=-n.flags.defaultWindBearing,ut.add(z);const tt=Fh(n.flags.pennantSize.nx,n.flags.pennantSize.ny,n.flags.pennantSize.w,n.flags.pennantSize.h),pt=new He(tt.geom,R),mt=new je;mt.position.set(t.main.x,t.main.levels.truck+n.flags.pennantHoistInset,0),mt.rotation.y=ut.rotation.y,mt.add(pt);const Z=new je;Z.name="rig",Z.add(j),Z.add(W,Nt),Z.add(re),Z.add($t),Z.add(ge),Z.add(Ee),Z.add(ut),Z.add(mt);const et=new A,vt=new A,I=new ae,nt=new ae;function Q(L,F,k,J,it=n.flags.defaultWindBearing){const K=Math.min(1.2,Math.max(0,J/18)),_t=.082*K,Et=1.1+K*2.4,lt=Math.min(.6,Math.max(-.6,k)),Tt=vt.set(Math.cos(it),0,Math.sin(it)),Yt=Math.atan2(Tt.z,-Tt.x)*Ro(0,.22,Math.abs(Tt.z))*Math.min(1,K*2),te=en.clamp(Yt*.415,-.44,.44)*Ro(.15,.5,F);W.rotation.y=te,ut.position.set(X+$*Math.cos(te),G.tipY,-$*Math.sin(te));const Xe=D.tipX*.79;for(const At of[0,2])ot.setXYZ(At,X+Xe*Math.cos(te),D.innerY+(D.tipY-D.innerY)*.79,-Xe*Math.sin(te));ot.needsUpdate=!0;const Pe=ud(F,n.yardDropCurve);for(const At of C){const ce=_[At];ce.mesh.rotation.y=lt*n.yardTurn[ce.mast];const Ne=ce.reefable?Pe:0;ce.truss.position.y=ce.mesh.position.y=ce.y-Ne}for(let At=0;At<w.length;At++){const ce=w[At],Ne=_[ce.yardKey];B.setMatrixAt(At,nt.compose(Be(Ne,ce.side),Ne.mesh.quaternion,Ne.mesh.scale))}B.instanceMatrix.needsUpdate=!0;let _e=0;for(const At of rt){let ce=1;const Ne=Ro(At.def.minSpread,At.def.maxSpread,F),Ge=At.group.matrix,ye=At.def.yardKey?_[At.def.yardKey]:void 0;let _n=0,sn=0,Ze=0,rn=0;if(ye){_n=Math.abs(Math.sin(ye.mesh.rotation.y)),sn=n.yardOffset*Math.cos(ye.mesh.rotation.y);const Mt=t[ye.mast];Ze=Mt.levels.lowerTop,rn=(Mt.halfBeam+n.chainStandoff-.84)/(Ze-.76),ce-=(ye.y-ye.mesh.position.y)/At.def.dropHeight,Ge.makeRotationY(ye.mesh.rotation.y).multiply(At.restFrame).setPosition(ye.mesh.position)}else if(At.def.kind==="triangle")Ge.multiplyMatrices(At.restFrame,I.makeRotationX(Yt*.16*Ne));else{const[Mt,dt]=At.def.anchor;Ge.makeRotationY(te).multiply(At.restFrame).setPosition(X+(Mt-X)*Math.cos(te),dt,-(Mt-X)*Math.sin(te))}At.group.matrixWorldNeedsUpdate=!0;const hn=At.geom.attributes.position,qe=hn.array,b=et.setFromMatrixColumn(Ge,2).dot(Tt),N=Math.sign(b||1)*Math.max(.22,Math.abs(b)),q=1+(1-Math.abs(N))*1.6,H=(At.def.kind==="square"?At.def.dropHeight*.28:.68)*(.55+.45*K)*N;for(let Mt=0;Mt<=At.ny;Mt++)for(let dt=0;dt<=At.nx;dt++){const Ut=(Mt*(At.nx+1)+dt)*3,ee=At.base[Ut],me=At.base[Ut+1],Bt=At.furled[Ut],pe=At.furled[Ut+1],Je=At.furled[Ut+2],ke=Bt+(ee-Bt)*Ne,Te=pe+(me*ce-pe)*Ne,tn=dt/At.nx,Ot=Mt/At.ny,Qe=Math.sin(Math.PI*Ot),xe=Math.sin(Math.PI*tn),ii=At.def.kind==="square"?Qe*(.7+.3*xe):At.def.kind==="triangle"?(.27+Qe*.73)*(1-Ot)*(xe+tn*.84*Qe):Qe*(.82*xe+tn*.45),xn=.78+.22*Ot,Vi=tn*2.3+Ot*1.6+L*Et,si=(Math.sin(Vi)*_t+Math.sin(Vi*2.3+dt)*_t*.35)*q,gi=H*Ne*(.55+.45*Qe)*ii*xn*ce,ve=(dt%2?-.018:.018)*K,un=At.def.kind==="square"?ve*Qe*(1-xe*.42):0;let Pn=Je*(1-Ne)+gi+(si*ii+un)*Ne;if(ye){const an=(.84+rn*(Ze-ye.mesh.position.y+Te))*_n-sn+.05,qn=1.16-sn,Cr=Math.max(an,qn,.17-.27*Te,-.27,.17-.41*(At.def.dropHeight*ce-Te)),vd=.17+.39*Te;Pn=en.clamp(Pn+.17,Cr,vd)}qe[Ut]=ke,qe[Ut+1]=Te,qe[Ut+2]=Pn}hn.needsUpdate=!0,At.geom.computeVertexNormals();const V=At.group.matrix,yt=Mt=>{const dt=Mt*3;ft.set(qe[dt],qe[dt+1],qe[dt+2]).applyMatrix4(V),Pt[_e++]=ft.x,Pt[_e++]=ft.y,Pt[_e++]=ft.z};for(let Mt=0;Mt<At.perimeter.length;Mt++)yt(At.perimeter[Mt]),yt(At.perimeter[(Mt+1)%At.perimeter.length]);for(let Mt=1;Mt<At.seamCols.length-1;Mt++){const dt=At.seamCols[Mt];for(let Rt=0;Rt<dt.length-1;Rt++)yt(dt[Rt]),yt(dt[Rt+1])}for(const Mt of At.reefRowIdx)for(let dt=0;dt<At.nx;dt++)yt(Mt*(At.nx+1)+dt),yt(Mt*(At.nx+1)+dt+1)}bt.attributes.position.needsUpdate=!0,bt.setDrawRange(0,_e/3),It(F);let Ft=0;for(const At of C){const ce=_[At],Ne=ce.braceLead;for(const{side:Ge,lift:ye,block:_n,pin:sn}of Vt[At])Jt.set(ye,Ft),Be(ce,Ge).toArray(Jt,Ft+3),ft.toArray(Jt,Ft+6),Ft+=9,Ne&&(Be(Ne,Ge).toArray(Jt,Ft),ft.toArray(Jt,Ft+3),Ft+=6),Jt.set(_n,Ft),Jt.set(_n,Ft+3),Jt.set(sn,Ft+6),Ft+=9}oe.attributes.position.needsUpdate=!0;const le=(At,ce,Ne,Ge)=>{const ye=At.geom.attributes.position,_n=ye.array;for(let sn=0;sn<=At.ny;sn++)for(let Ze=0;Ze<=At.nx;Ze++){const hn=(sn*(At.nx+1)+Ze)*3,qe=Ze/At.nx,Cn=At.base[hn],b=At.base[hn+1],N=(1-K*Ge)*-.18*qe*qe,q=Math.sin(qe*6-L*(2.2+K*3.5))*ce*qe*(.3+K),H=Math.sin(qe*10-L*(3.1+K*4.2)+1.7)*ce*.4*qe;_n[hn]=Cn,_n[hn+1]=b+N,_n[hn+2]=(q+H)*Ne}ye.needsUpdate=!0,At.geom.computeVertexNormals()},Ie=-it,Ye=it+te,nn=Math.sin(Ye);ut.rotation.y=Math.cos(Ye)>0&&Math.abs(nn)<Math.sin(.48)?te-(nn<0?-.48:.48):Ie,mt.rotation.y=Ie,le(S,.22,1,.7),le(tt,.14,1,.85)}return{root:Z,update:Q}}function qM(n){return n*2.03}function Bh(n,t){return t.bias+t.amplitude*Math.sin(n*t.frequency)}const H1={iron:2369579,brass:14461272,timber:6962209},ua=.09,kh=1.2,Po=.015;class YM extends je{lever;plunger;constructor(t,e,i=H1){super(),this.position.set(t,0,e);const{iron:s,brass:r,timber:a}=i,o=new di;o.beam(s,[-.39,.065,0],[.39,-.065,0],.036),o.beam(a,[.3,-.06,0],[.58,-.085,0],.044),o.beam(r,[-ua,Po,-.079],[-ua,Po,.079],.018),this.lever=o.build(),this.lever.position.set(ua,kh,0);const l=new di;l.beam(r,[0,-.62,0],[0,-.055,0],.022),l.beam(s,[0,-.62,0],[0,-.567,0],.084),l.beam(s,[0,-.062,-.059],[0,-.062,.059],.019);for(const c of[-1,1]){const h=c*.053;l.box(s,[0,-.032,h],[.061,.077,.019]),l.oval(r,[0,0,h],[.034,.031,.014])}this.plunger=l.build(),this.add(this.lever,this.plunger),this.stroke(0)}stroke(t){this.lever.rotation.z=t,this.plunger.position.y=kh+Po*Math.cos(t)-ua*Math.sin(t)}}const Bi=new we,G1=new kt(16760168),V1=new kt(10330264),zh=new kt(14873343),ya=new kt;function Cl(n,t,e,i=!1){const s=new Xl({map:n,depthWrite:!1,transparent:!0,opacity:e,blending:i?mr:Ls,side:Mn,forceSinglePass:!0}),r=new Jn(new ss(1,1),s,t);return r.count=0,r.frustumCulled=!1,r.renderOrder=3,r.instanceMatrix.setUsage(xa),r}function Rs(n,t,e,i,s,r,a){Bi.position.set(t,e,i),Bi.scale.set(s,r,1),Bi.updateMatrix(),n.setMatrixAt(n.count,Bi.matrix),n.setColorAt(n.count,a),n.count++}class W1{root=new je;shadow;glow;lamps=[new Oa(16760438,0,5.4,1.52),new Oa(16760438,0,5.4,1.52)];face=new wn;floors;fittings;rooms;constructor(t,e,i,s){this.fittings=t,this.floors=e,this.rooms=i;const r=Rr(64,64,o=>{const l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffffffa"),l.addColorStop(.33,"#ffffff91"),l.addColorStop(.73,"#ffffff1e"),l.addColorStop(1,"#ffffff00"),o.fillStyle=l,o.fillRect(0,0,64,64)});this.shadow=Cl(r,s,.58),this.shadow.material.color.set(1773842);const a=i.reduce((o,l)=>o+t[l].lamps.length,0);this.glow=Cl(r,a+s+7,.21,!0),this.root.add(this.shadow,this.glow,...this.lamps)}illuminate(t,e,i,s,r,a,o,l){this.glow.count=this.shadow.count=0;for(const u of i){if(u.y!==this.floors[u.deck]||u.pose==="sleep"||u.pose==="climb")continue;const f=u.pose==="kneel"?1.04:.86,g=u.pose==="sit"?.37:.048,x=u.yaw;Bi.rotation.set(-Math.PI/2,x,0,"YXZ"),Rs(this.shadow,u.x+g*Math.sin(x),u.y+.011,u.z+g*Math.cos(x),f,u.pose==="walk"?1.05:f,ya.setScalar(1))}this.face.copy(e.quaternion).invert().multiply(t.quaternion),Bi.quaternion.copy(this.face);const c=.95+.043*Math.sin(s*8)+.03*Math.sin(s*11.9);for(const u of this.rooms)if(!(r!==u&&r!=="all"&&!a))for(const f of this.fittings[u].lamps)f.z*l>o||Rs(this.glow,f.x,f.y,f.z,.84*c,1.12*c,G1);const h=r==="all"?this.rooms[0]:r,d=this.fittings[h].lamps;for(let u=0;u<this.lamps.length;u++){const f=this.lamps[u];if(f.intensity=0,!this.rooms.includes(h))continue;let g=1/0,x;for(const p of d){if(p.z*l>o||u&&p.equals(this.lamps[0].position))continue;const m=a?p.distanceToSquared(t.position):Math.abs(p.x-(u===0?-9.9:5.5));m<g&&(x=p,g=m)}x&&(f.position.copy(x),f.intensity=(a?4.4:h===this.rooms[0]?1.94:2.89)*c)}return c}upload(){Pl(this.shadow),Pl(this.glow)}faceCamera(){Bi.quaternion.copy(this.face)}}function Pl(n){n.visible=n.count>0,n.visible&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))}class ZM extends W1{smoke;hearth=new Oa(16746548,0,3.9,1.6);constructor(t,e,i){super(t,e,["lower","hold"],i);const s=Rr(128,128,r=>{const a=zi(993);for(let o=0;o<56;o++){const l=o*2.39,c=a()*39,h=64+Math.cos(l)*c,d=64+Math.sin(l)*c,u=r.createRadialGradient(h,d,0,h,d,17+a()*12);u.addColorStop(0,"#ffffff9d"),u.addColorStop(1,"#ffffff00"),r.fillStyle=u,r.fillRect(0,0,128,128)}});this.smoke=Cl(s,44,.136),this.hearth.position.set(-4.48,e.hold+.54,-.7),this.root.add(this.smoke,this.hearth)}update(t,e,i,s,r,a,o,l,c,h,d,u){this.smoke.count=0;const f=this.illuminate(t,e,i,a,o,l,c,h),g=l||o==="all"||o==="hold";this.hearth.intensity=g&&-.7*h<=c&&d?1.56*f:0;for(const x of s)x.z*h>c||(Bi.rotation.set(-Math.PI/2,x.yaw,0,"YXZ"),Rs(this.shadow,x.x,.011,x.z,.79*x.size,1.29*x.size,ya.setScalar(1)));if(this.faceCamera(),u&&(l||o==="lower"||o==="all")&&c>=0)for(let x=0;x<7;x++){const p=(a*.39+x/7)%1,m=.105+p*.29;Rs(this.glow,9.85+p*.081*Math.sin(x),this.floors.lower+1.25+p*.651,-.4+Math.sin(7*p+x)*.066,m,m*1.6,ya.copy(zh).multiplyScalar((1-p)**2))}if(o==="all"||o==="upper"){const x=Math.min(1,Math.max(0,(4-r.temperature)*.18));for(const p of i){if(!x||p.deck!=="upper"||p.pose==="climb"||p.pose==="kneel"||p.y<0)continue;const m=(a*(1+p.station.effort*.48)+p.id*2.362)%4.14;if(m>.94)continue;const v=.052+m*.41,y=m*r.apparentWind*.074;Rs(this.glow,p.x+.155*Math.sin(p.yaw)+y*Math.cos(r.apparentAngle),p.y+1.54+m*.128,p.z+.155*Math.cos(p.yaw)+y*Math.sin(r.apparentAngle),v,v*.86,ya.copy(zh).multiplyScalar(x*(1-m)))}u&&c>=0&&this.plume(10.35,1.38,0,r,a,1.06),d&&c>=.5*h&&this.plume(-4.5,.49,.5,r,a+.3,.64)}this.upload(),Pl(this.smoke)}plume(t,e,i,s,r,a){for(let o=0;o<22;o++){const l=(r*.43+o/22)%1,c=s.apparentWind*.69*l**1.32,h=a*(.17+l*1.4),d=1.07*Math.sqrt(l)+.173*Math.sin(o*19.7)*l;Rs(this.smoke,t+c*Math.cos(s.apparentAngle),e+d,i+c*Math.sin(s.apparentAngle)+.21*l*Math.sin(o*7.63),h,h,V1)}}}function se(n,t){const e=new kt(t),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return n.setAttribute("color",new cn(s,3)),n}function En(n){const t=Gs(n,!1);for(const e of n)e.dispose();if(!t)throw new Error("figure geometry merge failed");return t}const kn=16777215;function Xn(n,t=.025,e=kn){const s=new de(1,1,1,20,n.length-1,!0),r=s.attributes.position;se(s,e);const a=new kt(e);for(const[h,[d,u,f,g=0]]of n.entries())for(let x=0;x<=20;x++){const p=h*21+x,m=x/20*Math.PI*2,v=Math.sin(m*5+d*10)+.55*Math.cos(m*3-d*17),y=1+t*v;r.setXYZ(p,u*Math.sin(m)*y,d,g+f*Math.cos(m)*y);const M=1-t*Math.max(0,-v)*3;s.attributes.color.setXYZ(p,a.r*M,a.g*M,a.b*M)}s.computeVertexNormals();const o=s.attributes.normal,l=new A,c=new A;for(let h=0;h<r.count;h+=21)l.fromBufferAttribute(o,h).add(c.fromBufferAttribute(o,h+20)).normalize(),o.setXYZ(h,l.x,l.y,l.z),o.setXYZ(h+20,l.x,l.y,l.z);return s}function X1(){const n=Re.headR,t=new De(n,24,18),e=t.attributes.position;se(t,kn);const i=t.attributes.color;for(let o=0;o<e.count;o++){const l=e.getX(o)/n,c=e.getY(o)/n,h=e.getZ(o)/n,d=Math.max(0,-c),u=Math.max(0,h),f=Math.exp(-(((Math.abs(l)-.327)/.247)**2+((c-.065)/.135)**2))*u,g=Math.exp(-(((Math.abs(l)-.45)/.264)**2+((c+.2)/.233)**2))*u,x=.888-.179*d,p=.035*Math.exp(-(((c+.42)/.145)**2))*u;e.setXYZ(o,l*n*x,n*(c*1.124-.043),n*(h*(h>0?.948:1.074)+d*d*.53-.087*f+.052*g+p));const m=.98-.26*f-.28*Math.pow(d,2);i.setXYZ(o,m,m-.105*g,m-.101*g)}t.computeVertexNormals();const s=[t],r=new De(n,10,7);r.scale(.116,.26,.127),r.rotateX(-.45),r.translate(0,-.081*n,.952*n),s.push(se(r,16771552));for(const o of[-1,1]){const l=new De(n,9,7);l.scale(.119,.246,.123),l.rotateX(-.22),l.translate(o*n*.871,-.107*n,-.04*n);const c=new De(n,7,5);c.scale(.084,.077,.086),c.translate(o*.084*n,-.226*n,.959*n),s.push(se(l,16769236),se(c,16242633))}const a=new de(.057,.062,.112,12);return a.translate(0,-.123,-.016),s.push(se(a,14206126)),En(s)}function q1(){const n=Re.headR,t=[];for(const e of[-1,1]){const i=new De(n,9,6);i.scale(.132,.047,.061),i.rotateY(.41*e),i.translate(.311*n*e,.021*n,.827*n);const s=new De(n,8,6);s.scale(.057,.051,.039),s.translate(.306*n*e,.025*n,.875*n),t.push(se(i,12564647),se(s,2628891))}return En(t)}function Y1(){const n=Re.headR,t=[];for(const s of[-1,1]){const r=new De(n,9,5);r.scale(.198,.038,.046),r.rotateZ(.067*s),r.rotateY(.411*s),r.translate(.338*n*s,.149*n,.857*n);const a=new De(n,6,4);a.scale(.043,.019,.039),a.translate(.096*n*s,-.268*n,1.002*n),t.push(se(r,5255974),se(a,6503217))}const e=new De(n,12,6);e.scale(.223,.058,.069),e.translate(0,-.487*n,.965*n);const i=new De(n,10,5);return i.scale(.209,.023,.038),i.translate(0,-.472*n,1.004*n),t.push(se(e,11892067),se(i,5844776)),En(t)}function Z1(){const n=Re.headR,t=new De(n,18,7,-.37,Math.PI+.74,0,Math.PI/2),e=t.attributes.position;for(let i=0;i<e.count;i++){const s=e.getY(i)/n,r=Math.max(0,e.getZ(i)/n),a=-.08-.48*r**3;e.setXYZ(i,e.getX(i)*(1-r*.25),n*(a*(1-s)-1.34*s),e.getZ(i)*.915+n*s*.465)}return t.scale(-1,1,1),t.computeVertexNormals(),se(t,kn)}function $1(){const n=Re.headR,t=[];for(const e of[-1,1]){const i=new De(n,8,5);i.scale(.236,.084,.095),i.rotateZ(-.28*e),i.rotateY(.27*e),i.translate(e*.158*n,-n*.382,n*.958),t.push(se(i,kn))}return En(t)}function K1(){const n=Re.headR,t=new De(n,20,9,0,Math.PI*2,0,Math.PI/2),e=t.attributes.position;for(let i=0;i<e.count;i++){const s=Math.acos(Math.min(1,e.getY(i)/n))/(Math.PI/2),r=Math.atan2(e.getX(i),e.getZ(i)),a=1.53-.59*Math.cos(r)+.085*Math.cos(5*r)+.045*Math.sin(11*r),o=n*Math.sin(s*a)*(1+.024*Math.sin(r*14+s));e.setXYZ(i,o*Math.sin(r)*.955,n*(Math.cos(s*a)*1.175-.025),o*Math.cos(r)*(Math.cos(r)<0?1.137:1.049))}return t.computeVertexNormals(),se(t,kn)}function J1(){const n=Re.headR,t=new de(n*1.02,n*1.12,n*.76,16);t.translate(0,n*.98,0);const e=new de(n*1.56,n*1.56,n*.085,20);e.translate(0,n*.612,0);const i=new de(n*1.12,n*1.14,n*.21,16);return i.translate(0,n*.75,0),En([se(t,kn),se(e,kn),se(i,3221539)])}function Q1(){const n=Re.headR,t=Xn([[.137,0,0,-.029],[.132,.043,.046,-.028],[.116,.079,.083,-.019],[.086,.099,.106,-.01],[.064,.106,.105],[.035,.101,.103]],.039),e=Xn([[.067,.101,.1],[.062,.112,.111],[.052,.113,.112],[.035,.111,.11],[.029,.106,.105],[.031,n,n]],.018,14605269);return En([t,e])}function j1(){const n=Re.headR,t=new De(n,22,10),e=t.attributes.position;for(let s=0;s<e.count;s++){const r=e.getX(s)/n,a=e.getY(s)/n,o=e.getZ(s)/n,l=Math.max(0,a),c=Math.max(0,Math.abs(o)-.35)*2.2;e.setXYZ(s,r*n*.92,n*(.16+l*(.42+c)-Math.max(0,-a)*.22),o*n*1.62)}t.computeVertexNormals();const i=new De(.03,8,6);return i.scale(1,.7,1),i.translate(0,.18*n,n*1.05),t.translate(0,.068,0),i.translate(0,.068,0),En([se(t,1315085),se(i,1781586)])}function tv(){const n=En([se(new de(.112,.103,.174,16).translate(0,.132,0),2170656),se(new de(.102,.103,.012,16).translate(0,.05,.047),1184532),se(new De(.028,8,5).scale(1,1.32,.25).translate(0,.123,.108),12162388),se(new De(.023,8,5).scale(1,1.8,1).translate(.088,.235,.02),15657182)]),t=[];for(const i of[-1,1])for(const s of[-1,1]){const r=new Sn(.045,.55,.012,1,12,1);r.rotateZ(i*.54).translate(0,.15,0);const a=r.attributes.position;for(let o=0;o<a.count;o++){const l=a.getX(o),c=.156*Math.sqrt(1-(l/.213)**2);a.setZ(o,a.getZ(o)+s*(c+.005*i))}r.computeVertexNormals(),t.push(se(r,15656920))}const e=En([se(new Sn(.055,.44,.093).translate(0,-.53,0),5845533),se(new de(.021,.035,.91,8).translate(0,.094,0),7553573),se(new de(.015,.02,1.04,8).translate(0,.174,.024),3618103),se(new Sn(.063,.024,.102).translate(0,-.71,0),11175243)]);return{shako:n,belts:En(t),musket:e}}function ev(){const n=Re.headR,t=new de(1.24*n,n,.68*n,18);t.translate(0,.936*n,0);const e=new de(1.09*n,1.05*n,.35*n,18);e.translate(0,.59*n,0);const i=new De(n,12,5);i.scale(.947,.065,.684),i.rotateX(.22),i.translate(0,.41*n,.789*n);const s=new de(.142*n,.142*n,.055*n,8);return s.rotateX(Math.PI/2),s.translate(0,.744*n,1.1*n),En([se(t,1516344),se(e,1052433),se(i,2038035),se(s,15385963)])}function nv(){const n=[];for(const t of[-1,1]){const e=new Sn(.109,.019,.076);e.translate(t*.155,Re.torso+.04,0),n.push(se(e,12290366));for(let i=0;i<5;i++){const s=new De(.011,6,4);s.translate(t*(.061-i*.004),.32-i*.065,.139-i*.005),n.push(se(s,15055461))}}return En(n)}function iv(){const n=Re.neck,t=new De(n*.5,8,6);t.translate(0,.006,.151);const e=new Tr(.043,.166,7);e.scale(1,1,.43),e.translate(0,-.076,.151);const i=new yn(.118,.025,6,15);return i.rotateX(Math.PI*.5),i.translate(0,.04,.008),En([se(t,kn),se(e,kn),se(i,kn)])}function sv(){const n=Xn([[.411,.073,.076],[.391,.124,.104,-.007],[.369,.194,.123,-.008],[.341,.224,.135],[.292,.218,.148,.003],[.24,.204,.148,.003],[.167,.182,.137,.004],[.108,.177,.133,.008],[.073,.184,.14,.009],[.052,.179,.135,.009],[.03,.185,.138,.007],[-.021,.173,.13],[-.045,.15,.109],[-.081,.107,.084],[-.11,0,0]]),t=Xn([[.437,.07,.074],[.432,.089,.087],[.412,.094,.096],[.402,.092,.094],[.381,.124,.116]],.022,15131868),e=new de(.005,.004,.317,5);return e.rotateX(.066),e.translate(0,.17,.145),En([n,t,se(e,7630176)])}function rv(){const n=Xn([[.191,0,0],[.178,.119,.094],[.148,.158,.121],[.119,.177,.137],[.063,.19,.146,-.011],[.012,.192,.148,-.015],[-.038,.171,.125,-.016],[-.062,.126,.09],[-.068,0,0]]),t=new yn(.175,.018,6,14);t.rotateX(Math.PI/2),t.scale(1,1,.77),t.translate(0,.14,0);const e=new Sn(.035,.03,.015);return e.translate(0,.14,.14),se(t,4864038),se(e,9202478),En([n,t,e])}function av(){return Xn([[.052,0,0],[.039,.054,.063],[.011,.073,.087],[-.044,.08,.091],[-.103,.072,.081],[-.15,.071,.079,.005],[-.198,.063,.068],[-.221,.069,.073],[-.237,.061,.066],[-.27,.063,.069,-.006],[-.27-.036,.052,.053],[-.27-.057,0,0]],.034)}function ov(){return Xn([[.052,0,0],[.033,.052,.055],[0,.062,.064],[-.042,.068,.071],[-.083,.064,.068,.005],[-.149,.053,.055],[-.176,.059,.058],[-.19,.051,.051],[-.25+.045,.057,.055],[-.25+.038,.047,.045],[-.25+.006,.045,.044],[-.25,.034,.032],[-.25,0,0]],.032)}function Hh(n=!1){const t=new De(1,12,9);t.scale(.037,.046,.021),t.translate(0,-.027,0);const e=[se(t,kn)];for(let s=0;s<4;s++){const r=(s-1.5)*.017,a=[.033,.046,.052,.044][s],o=new ur(.009,n?.024:a,3,7);if(o.rotateX(n?1.27:.27+s*.043),o.translate(r,n?-.063:-.049-a/2,n?0:-.007),e.push(se(o,16115935)),n){const l=new ur(.009,.021,2,7);l.translate(r,-.049,-.017),e.push(se(l,kn))}}const i=new ur(.013,.033,3,8);return i.rotateZ(n?-.96:.47),i.translate(n?.021:.034,-.035,n?-.022:-.009),e.push(se(i,kn)),En(e)}function lv(){return Xn([[.066,0,0],[.035,.084,.106],[0,.101,.128,-.008],[-.085,.104,.124],[-.18,.099,.112,.009],[-.3,.084,.094,.013],[-.351,.093,.097],[-.376,.086,.092],[-.44,.088,.096,.006],[-.44-.052,.071,.075],[-.44-.083,0,0]],.033)}function cv(){return Xn([[.065,0,0],[.04,.071,.078],[0,.088,.09],[-.048,.092,.094],[-.102,.086,.095,-.008],[-.164,.089,.101,-.013],[-.233,.077,.086,-.009],[-.264,.084,.089],[-.282,.074,.08],[-.44+.13,.078,.082],[-.44+.068,.055,.058]],.037)}function hv(){return Xn([[.131,.189,.152],[.072,.202,.168],[-.023,.211,.179],[-.137,.217,.185],[-.284,.236,.196],[-.413,.252,.209],[-.429,.25,.206]],.047)}function uv(){const n=Xn([[.144,.065,.073],[.145,.083,.09],[.134,.087,.093],[.122,.08,.086],[.058,.067,.076],[.032,.071,.081],[.016,.065,.082,.008],[-.007,.065,.114,.039],[-.022,.065,.14,.061],[-.048,.066,.146,.064]],.01),t=Xn([[-.045,.066,.146,.064],[-.051,.07,.15,.064],[-.07,.068,.148,.064],[-.07,0,0,.064]],0,8746857);return En([n,t])}function dv(){return{head:X1(),faceDetail:Y1(),eyes:q1(),hair:K1(),hat:J1(),watchCap:Q1(),serviceCap:ev(),bicorne:j1(),uniformTrim:nv(),scarf:iv(),beard:Z1(),mustache:$1(),torso:sv(),hips:rv(),coatSkirt:hv(),upperArm:av(),lowerArm:ov(),hand:Hh(),handGrip:Hh(!0),upperLeg:lv(),lowerLeg:cv(),foot:uv()}}const Gh=new A(0,-1,0),er=new A,nr=new A,da=new A,Lo=new A,Vh=new wn,_d=new ae;function qt(n,t,e,i,s){const r=t?n.shoulderR:n.shoulderL,a=t?n.elbowR:n.elbowL,o=t?n.wristR:n.wristL,l=Re.upperArm,c=Re.foreArm+.046;er.set(e,i,s).applyMatrix4(_d).sub(r.position);const h=en.clamp(er.length(),.095,l+c-1e-4);nr.copy(er).normalize();const d=(l*l+h*h-c*c)/(2*h),u=Math.sqrt(Math.max(0,l*l-d*d));da.set(t?.53:-.53,-1,-.65),da.addScaledVector(nr,-da.dot(nr)).normalize(),Lo.copy(nr).multiplyScalar(d).addScaledVector(da,u),er.copy(nr).multiplyScalar(h).sub(Lo).normalize(),r.quaternion.setFromUnitVectors(Gh,Lo.normalize()),Vh.copy(r.quaternion).invert(),a.quaternion.setFromUnitVectors(Gh,er.applyQuaternion(Vh)),o.rotation.set(0,0,0),r.updateMatrixWorld(!0)}function fv(n,t,e,i,s){const r=t.station?.activity,a=t.id*2.399963%(Math.PI*2),o=t.path?t.path.length===0:t.arrived??!0;if(t.pose!=="sleep"&&t.pose!=="climb"&&(o||r==="service"||r==="supply"||(t.fuel??0)>0)){if(_d.copy(n.chest.matrixWorld).invert().multiply(n.root.matrixWorld),r==="reef"){const{drop:l,setback:c}=s.footrope,h=.5+.5*Math.sin(1.7*e+a);qt(n,!0,.162,l+.072,c),qt(n,!1,-.19-.12*h,l-.237+.3*h,c-.026)}else if(r==="coal"&&(t.pose==="load"||t.pose==="haul")){const l=.5+.5*Math.sin(e*1.9+a);qt(n,!0,.09,1.03,-.04+l*.19),qt(n,!1,-.04,.81+l*.18,.29+l*.19)}else if(t.pose==="haul"&&r!=="steer"){const l=.5+.5*Math.sin(e*1.7+a);qt(n,!1,-.07,1.51-.51*l,.58-.28*l),qt(n,!0,.07,1.37-.51*l,.48-.28*l)}else if(t.pose==="walk"&&(t.fuel??0)>0)qt(n,!0,.33,.85,.06);else if(t.pose==="salute")qt(n,!0,.087,1.655,.099);else if(t.pose==="load"){const l=Math.max(0,Math.sin(e*1.9+a));if(t.station?.boreHeight!==void 0){const c=(l-.5)*.24*(t.station.stroke??1);qt(n,!0,.155+c,t.station.boreHeight,.51),qt(n,!1,-.155+c,t.station.boreHeight,.51)}else qt(n,!0,.11,.98-.26*l,.46+.3*l),qt(n,!1,-.11,.98-.26*l,.46+.3*l)}else if(r==="dogs"&&s.feedingPanReach!==void 0){const{feedingPanReach:l}=s,c=Math.max(0,Math.sin(e*1.3+a));qt(n,!1,-.098,.075,l),qt(n,!0,.054,.087+.14*c,l+.15*c)}else if(r==="inspect"&&t.pose==="kneel")qt(n,!1,-.11,.56,.44),qt(n,!0,.18,.37,.58+.08*Math.sin(e*2.35+a));else if(r==="guard"||r==="inspect")qt(n,!0,-.035,1.082,-.217),qt(n,!1,.044,1.048,-.225);else if(r==="bell")qt(n,!1,.51*Math.sin(t.bellSwing??0)-.225,1.48-.51*Math.cos(t.bellSwing??0),.41);else if(r==="sextant")qt(n,!0,.145,1.479,.222),qt(n,!1,-.01,1.382,.39);else if(r==="chipLog")qt(n,!0,.128,1.314,.425),qt(n,!1,-.151,1.314,.425);else if(r==="steer"){const l=.052*Math.sin(e*.61+a);qt(n,!1,-.5*Math.cos(.65+l),1+.5*Math.sin(.65+l),.466),qt(n,!0,.5*Math.cos(.65-l),1+.5*Math.sin(.65-l),.466)}else if(r==="windlass"&&s.windlass){const l=Bh(e,s.windlass),c=.55+.66*Math.cos(l),h=.63-.66*Math.sin(l);qt(n,!0,.137,c,h),qt(n,!1,-.137,c,h)}else if(r==="pump"&&s.pump){const l=Bh(e,s.pump);for(const c of[!1,!0]){const h=c?.525:.355,d=-.06-(h-.3)*.09;qt(n,c,h*Math.cos(l)-d*Math.sin(l)-.44,1.2+h*Math.sin(l)+d*Math.cos(l),.465)}}else if(r==="observe"||r==="survey")qt(n,!0,.042,1.602,.204),qt(n,!1,.042,1.592,.466);else if(r==="service"||r==="supply")qt(n,!0,.14,1.196,.355),qt(n,!1,-.14,1.196,.355);else if(r==="teach")qt(n,!1,-.153,1.124,.328);else if(r==="drink"){const l=Math.max(0,Math.sin(e*.8+a));qt(n,!0,.19-.125*l,1.14+.41*l,.335-.18*l)}else if(r==="splice"&&t.pose==="stand"){const l=.05*Math.sin(e*2.4+a);qt(n,!1,-.164,1.035,.4-l),qt(n,!0,.164,1.035,.4+l)}else if(r==="stitch"&&t.pose==="kneel"){const l=Math.max(0,Math.sin(e*2.1+a));qt(n,!1,-.146,.56,.41),qt(n,!0,.056,.56+.21*l,.44)}else if(r==="read"){const l=t.pose==="sit"?.963:1.129;qt(n,!1,-.155,l,.463),qt(n,!0,.155,l,.463)}else if(r==="fiddle"){const l=Ba(e);qt(n,!0,.167+l*.09,1.14-l*.021,.315+l*.016),qt(n,!1,-.19,1.105,.506+Math.sin(e*8.6)*.017)}else if(r==="listen")qt(n,!0,.082,.831+.025*Math.max(0,Ba(e)),.551),qt(n,!1,-.105,.837,.545);else if(r==="cook"){const l=e*2.4+a;qt(n,!0,.058+.069*Math.cos(l),1.365+Math.sin(2*l)*.035,.443+.07*Math.sin(l)),qt(n,!1,-.203,1.081,.435)}else if(r==="meal"){const l=Jh(t)?Math.max(0,Math.sin(e*1.7+a)):0;qt(n,!0,.084-.061*l,.895+.224*l,.535-.249*l),qt(n,!1,-.14,.854,.562)}else if(r==="write"||r==="lesson"){const l=t.pose==="sit"?.852:1.076;qt(n,!0,.083+Math.sin(e*3.6+a)*.043,l,.507),qt(n,!1,-.134,l,.464)}else if(r==="play"){const l=Math.max(0,Math.sin(e*1.1+a));qt(n,!0,.073,.848+.064*l,.505+.219*l),qt(n,!1,-.14,.854,.55)}else if(r==="scrub"&&t.pose==="kneel")qt(n,!0,.18+.23*Math.sin(e*2.8+a),.138,.437);else if(r==="tend")qt(n,!0,.09,.926,.468+Math.sin(e*2.86+a)*.092);else if(r==="draw"){const l=.94+.1*Math.max(0,Math.sin(e*3.12+a));qt(n,!0,.15,l,.5),qt(n,!1,-.15,l,.5)}}i.left.set(0,-.046,0).applyMatrix4(n.wristL.matrixWorld),i.right.set(0,-.046,0).applyMatrix4(n.wristR.matrixWorld)}function pv(n){let t=n*2654435761>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Wh=[15185292,14261878,13077085,15779748,12155988,9067066,7029798],Do=[2759698,4139546,7029795,9071162,12105912,1709330,8016432,14270602],Xh=[1840143,2891026,3810582];function Ve(n,t,e){const i=new kt(t),s={h:0,s:0,l:0};return i.getHSL(s),s.h=(s.h+(n()-.5)*e*.08+1)%1,s.s=en.clamp(s.s+(n()-.5)*e*.25,0,1),s.l=en.clamp(s.l+(n()-.5)*e*.18,.04,.96),i.setHSL(s.h,s.s,s.l),i}function mv(n,t="arctic"){const e=pv(n.id*7919+13),i=Ve(e,Wh[Math.floor(e()*Wh.length)],.6),r=n.id<20&&e()<.3?Do[4]:Do[Math.floor(e()*Do.length)],a=Ve(e,r,.6),o=Ve(e,Xh[Math.floor(e()*Xh.length)],.5),l=[11156020,3100538,14274472,7024186][Math.floor(e()*4)],c=Ve(e,t==="victorian"?1384753:l,.5);let h=new kt(16777215),d=h,u=new kt(16777215),f=new kt(2236962),g="wool",x=!1;switch(n.uniform){case"officer":h=Ve(e,1385272,.45),d=h,u=t==="napoleonic"?Ve(e,14209725,.22):Ve(e,2437703,.4),f=Ve(e,989736,.3),g=t==="napoleonic"?"bicorne":"service",x=!1;break;case"marine":h=Ve(e,9182244,.4),d=h,u=t==="napoleonic"?Ve(e,14209725,.22):Ve(e,3422020,.35),f=Ve(e,1184271,.25),g=t==="napoleonic"?"bicorne":"service",x=!1;break;case"sailor":if(t==="victorian"){h=Ve(e,n.id%3?2111576:14868431,.22),d=h,u=Ve(e,1584198,.25),g="round",f=Ve(e,1648963,.22),x=!0;break}h=Ve(e,[14210244,3492704,14801343,8753555,13618368][n.id%5],.5),d=h,u=Ve(e,1846338,.45),g=e()<.26?"round":"wool",f=Ve(e,g==="round"?13085810:[3290952,7547174,3164257,6050124][n.id%4],.3),x=e()<.7;break;case"cook":h=Ve(e,15131090,.4),d=i.clone(),u=Ve(e,7038296,.4),f=Ve(e,15525850,.2),x=e()<.3;break;default:if(t==="victorian"){h=Ve(e,n.id%2?6643280:4342851,.42),d=i,u=Ve(e,2697516,.36),f=Ve(e,3025703,.22);break}h=Ve(e,7031346,.5),d=h,u=Ve(e,4868674,.4),f=Ve(e,2761760,.3),x=e()<.4;break}const p=e();let m="none";n.uniform==="officer"?m=p<.3?"mustache":p<.5?"full":p<.68?"stubble":"none":n.uniform==="marine"?m=p<.55?"mustache":p<.65?"full":"none":p<.28?m="full":p<.52?m="stubble":p<.62&&(m="mustache");const v=.97+e()*.1,y=.93+e()*.16,M=(n.uniform==="officer"||n.uniform==="marine")&&e()<.8;return{skin:i,hair:a,coat:h,sleeve:d,trouser:u,hat:f,boot:o,scarf:c,headwear:g,hasScarf:x,beardStyle:m,hairScaleY:v,build:y,hasCoatSkirt:M}}function gv(){const t=new Uint8Array(65536),e=zi(1852);for(let s=0;s<t.length;s+=4){const r=s/4,o=195+((r+Math.floor(r/128))%4<2?23:0)+37*e();t[s]=t[s+1]=t[s+2]=o,t[s+3]=255}const i=new is(t,128,128);return i.wrapS=i.wrapT=ji,i.repeat.set(2,1),i.generateMipmaps=!0,i.minFilter=hi,i.magFilter=fn,i.needsUpdate=!0,i}const _v={steer:!0,splice:!0,scrub:!0,carpentry:!0,service:!0,pump:!0,windlass:!0,melt:!0,cook:!0,tend:!0,coal:!0,observe:!0,survey:!0,lead:!0,chipLog:!0,bell:!0,fiddle:!0,sextant:!0,signal:!0,draw:!0,supply:!0,drink:!0,meal:!0,read:!0,write:!0,lesson:!0,teach:!0},xv=400;function ze(n,t,e){const i=new Jn(n,t,e);return i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,i}function qh(n){const t=n.clone().scale(-1,1,1),e=t.index.array;for(let i=0;i<e.length;i+=3){const s=e[i];e[i]=e[i+2],e[i+2]=s}return t}function $M(n,t,e,i){const s=new je;s.name="figures";const r=dv(),a=b1(),o=Array.from({length:n},()=>({left:new A,right:new A})),l=new ue({vertexColors:!0,roughness:.65,metalness:0}),c=gv(),h=new ue({map:c,vertexColors:!0,roughness:.92}),d=new ue({vertexColors:!0,roughness:.78,metalness:0}),u=new ue({vertexColors:!0,roughness:.7,metalness:.05}),f=new ue({map:c,vertexColors:!0,roughness:.85}),g=new ue({vertexColors:!0,roughness:.55,metalness:.08}),x=ze(r.head,l,n),p=ze(r.faceDetail,l,n),m=ze(r.eyes,l,n),v=new A(1,1,1),y=new A(.71,.76,.74),M=new kt(7367777),T=ze(r.hair,d,n),E=ze(r.hat,u,n),_=ze(r.watchCap,u,n),w=ze(r.serviceCap,u,n),P=ze(r.bicorne,u,n),C=ze(r.uniformTrim,u,n),U={round:E,wool:_,service:w,bicorne:P},B=ze(r.scarf,f,n),X=ze(r.beard,d,n),D=ze(r.mustache,d,n),G=ze(r.torso,h,n),$=ze(r.hips,h,n),W=ze(r.coatSkirt,h,n),ht=ze(r.upperArm,h,n*2),Y=ze(r.lowerArm,h,n*2),at=ze(r.hand,l,n),ot=ze(r.handGrip,l,n),Nt=ze(qh(r.hand),l,n),Vt=ze(qh(r.handGrip),l,n),j=ze(r.upperLeg,h,n*2),St=ze(r.lowerLeg,h,n*2),Ct=ze(r.foot,g,n*2),Ht=[E,_,w,P,C,X,D,B,W,at,ot,Nt,Vt],wt=e==="napoleonic"?tv():null,Gt=wt&&ze(wt.shako,u,n),Se=wt&&ze(wt.belts,h,n),Wt=wt&&ze(wt.musket,u,n);Gt&&Se&&Wt&&Ht.push(Gt,Se,Wt);const ne=[x,T,G,$];Ht.push(p,m);const re=[ht,Y,j,St,Ct];s.add(...ne,...re,...Ht);const rt=new ss(1.412,.538,20,14),xt=rt.attributes.position,gt=new Float32Array(xt.count*3),Pt=new kt(4610165),bt=new kt(14272929);for(let tt=0;tt<xt.count;tt++){const pt=xt.getX(tt),mt=-xt.getY(tt),Z=pt+.208,et=Math.abs(mt/.269)**4,I=.267+(Math.sin(pt*28+mt*4)*.011+Math.cos(mt*22+pt*6)*.008)-et*.205-.023*Math.max(0,pt),nt=1-.287*(Z/.93)**4;xt.setXYZ(tt,Z,I,mt*nt),(pt<-.53&&pt>-.67?bt:Pt).toArray(gt,tt*3)}rt.computeVertexNormals(),rt.setAttribute("color",new cn(gt,3));const $t=ze(rt,new ue({vertexColors:!0,roughness:.94,side:Mn}),n);s.add($t);const zt=new ae,Jt=new yn(.42,.025,10,32);Jt.rotateX(Math.PI/2);const oe=new Tr(.07,.22,12);oe.rotateZ(Math.PI);const ge=new ue({color:14266956,roughness:.3,metalness:.75,emissive:3811848,emissiveIntensity:.4}),O=new He(Jt,ge),Fe=new He(oe,ge),jt=new je;jt.add(O,Fe),jt.visible=!1,s.add(jt);const Ee=new Map,ft=new ae,Be=new A,It=new A,Kt=new A,R=new A,S=new kt;new kt(1,1,1);function z(tt,pt,mt,Z){tt.setMatrixAt(pt,Z?ft.copy(mt.matrixWorld).scale(Z):mt.matrixWorld)}function ut(tt,pt,mt,Z,et){const vt=tt.length;for(const k of ne)k.count=vt;for(const k of re)k.count=vt*2;let I=0,nt=0,Q=0,L=!1,F=1.95;$t.count=0;for(const k of Ht)k.count=0;for(let k=0;k<vt;k++){const J=tt[k];let it=Ee.get(J.id);it||(it=mv(J,e),Ee.set(J.id,it)),T1(a,J,pt),fv(a,J,pt,o[J.id],t);const K=J.id===mt||Be.set(J.x,J.y,J.z).distanceToSquared(et)<=xv,_t=J.pose==="sleep";if(_t){if(zt.makeRotationY(J.yaw).setPosition(J.x,J.y,J.z),J.station?.hammock!==void 0){const _e=Z[J.station.hammock].matrix;a.root.applyMatrix4(_e),a.root.updateMatrixWorld(!0),zt.premultiply(_e)}$t.setMatrixAt($t.count++,zt)}if(z(x,k,a.head),K){z(p,p.count++,a.head);const _e=(pt+J.id*2.394)%(3.23+J.id%9*.379);v.y=_t?.12:Math.min(1,.12+Math.abs(_e-.105)*9),z(m,m.count++,a.head,v)}const Et=it.build*(e==="arctic"&&J.deck==="upper"?1.12:1);if(It.set(_t?.865*Et:Et,1,Et),z(G,k,a.spine,It),It.x=Et,z($,k,a.hips,It),Kt.set(1,it.hairScaleY,1),z(T,k,a.head,Kt),J.deck!==void 0&&i.has(J.deck)){const _e=Gt&&J.uniform==="marine"?Gt:U[it.headwear];(_e===E||_e===_)&&_e.setColorAt(_e.count,it.hat),z(_e,_e.count++,a.head),K&&it.hasCoatSkirt&&J.pose!=="kneel"&&(W.setColorAt(W.count,it.coat),z(W,W.count++,a.hips,It))}if(Se&&Wt&&J.uniform==="marine"&&(z(Se,Se.count++,a.spine,It),J.pose==="attention"&&(ft.makeRotationY(J.yaw).setPosition(o[J.id].right),Wt.setMatrixAt(Wt.count++,ft))),K&&(it.headwear==="service"||it.headwear==="bicorne")&&!_t&&z(C,C.count++,a.spine,It),K&&it.hasScarf&&J.pose!=="sleep"&&(B.setColorAt(B.count,it.scarf),z(B,B.count++,a.chest)),K&&(it.beardStyle==="full"||it.beardStyle==="stubble")){const _e=it.beardStyle==="stubble";R.set(1,_e?.88:1,_e?.97:1.03),S.copy(it.hair),_e&&S.lerp(it.skin,.39),X.setColorAt(X.count,S),z(X,X.count++,a.head,R)}K&&(it.beardStyle==="full"||it.beardStyle==="mustache")&&(D.setColorAt(D.count,it.hair),z(D,D.count++,a.head));const lt=k*2,Tt=k*2+1;z(ht,lt,a.shoulderL,It),z(ht,Tt,a.shoulderR,It),z(Y,lt,a.elbowL,It),z(Y,Tt,a.elbowR,It),z(j,lt,a.hipL,It),z(j,Tt,a.hipR,It),z(St,lt,a.kneeL,It),z(St,Tt,a.kneeR,It),z(Ct,lt,a.ankleL,_t?y:It),z(Ct,Tt,a.ankleR,_t?y:It);const Yt=J.station?.activity,te=J.pose==="climb"||J.pose==="haul"||J.pose==="load"||(Yt?_v[Yt]:!1),Xe=te?ot:at,Pe=te?Vt:Nt;Xe.setColorAt(Xe.count,it.skin),Pe.setColorAt(Pe.count,it.skin),z(Xe,Xe.count++,a.wristL),z(Pe,Pe.count++,a.wristR),x.setColorAt(k,it.skin),T.setColorAt(k,it.hair),G.setColorAt(k,it.coat),$.setColorAt(k,it.trouser),S.copy(it.sleeve),ht.setColorAt(lt,S),ht.setColorAt(Tt,S),Y.setColorAt(lt,S),Y.setColorAt(Tt,S),j.setColorAt(lt,it.trouser),j.setColorAt(Tt,it.trouser),St.setColorAt(lt,it.trouser),St.setColorAt(Tt,it.trouser),Ct.setColorAt(lt,_t?M:it.boot),Ct.setColorAt(Tt,_t?M:it.boot),J.id===mt&&(I=J.x,nt=J.y,Q=J.z,F=J.pose==="sleep"?.62:J.pose==="sit"?1.53:1.95,L=!0)}for(const k of Ht)k.count&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0));for(const k of ne)k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0);for(const k of re)k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0);$t.count&&($t.instanceMatrix.needsUpdate=!0),jt.visible=L,L&&(O.position.set(I,nt+.02,Q),O.rotation.y=pt*.6,Fe.position.set(I,nt+F,Q),Fe.rotation.y=pt*1.4)}return{root:s,update:ut,hands:o}}const vv=[{offset:0,color:"#ffffffe0"},{offset:.49,color:"#ffffff85"},{offset:1,color:"#ffffff00"}];function Mv(n){return Rr(128,128,t=>{const e=t.createRadialGradient(64,64,0,64,64,64);for(const{offset:i,color:s}of n)e.addColorStop(i,s);t.fillStyle=e,t.fillRect(0,0,128,128)})}function Sv(n){return new Wl(new Vl({map:n,depthWrite:!1}))}function KM(n,t=16750882){return new Wl(new Vl({map:n,depthWrite:!1,color:t,blending:mr}))}class JM{root=new je;mount;flash;smoke=[];age=1/0;constructor(t,e=48){this.mount=t;const i=Mv(vv);for(let s=0;s<e;s++){const r=Sv(i);this.smoke.push(r),this.root.add(r)}this.flash=new Oa(16757845,0,12),this.flash.position.set(t.x,t.flashHeight,t.z),this.root.add(this.flash),this.root.visible=!1}start(){this.age=0,this.root.visible=!0}update(t){if(!this.root.visible)return;this.age+=t,this.flash.intensity=Math.max(0,1-this.age*3)*190;const{x:e,z:i,smokeHeight:s}=this.mount;for(const[r,a]of this.smoke.entries()){const o=Math.max(0,this.age-r%3*.072),l=1-Math.exp(-1.5*o),c=(r%3-1)*3;a.position.set(e+c+l*Math.cos(r*8.33)*1.3+o*.65,s+l*Math.sin(r*13.1)+o*.48,i+l*(2.1+Math.sin(r*5)*1.75)+o*.43),a.material.opacity=Math.max(0,.82-o*.135),a.material.color.set(o<.15?16761939:15198174),a.scale.setScalar(.94+l*1.48+o*.49)}this.age>6.4&&(this.root.visible=!1)}}function yv(n,t){const e=n.currentTime,i=n.createBufferSource();i.buffer=t;const s=n.createBiquadFilter();s.frequency.setValueAtTime(4100,e),s.frequency.exponentialRampToValueAtTime(90,e+.36);const r=n.createGain();r.gain.setValueAtTime(.83,e),r.gain.exponentialRampToValueAtTime(1e-4,e+3),i.connect(s).connect(r).connect(n.destination),i.start(e),i.stop(e+3)}const Vn=7881510,ys=14922850,ci=1911600,ba=12424021,$i=16049342,ir=2762790,wa=9211794;function bv(){const n=new di;n.add(new de(.18,.15,.27,12),Vn,[0,.14,0],[1,1,1]);for(const t of[.052,.23])n.beam(ci,[0,t,0],[0,t+.023,0],.18);return n.beam(5802125,[0,.264,0],[0,.28,0],.162),n.add(new yn(.178,.009,5,12,Math.PI),ci,[0,.24,0],[1,1.48,1]),n}function Yh(n){const t=new di,e=n?.21:.15,i=n?.22:.17;return t.add(new de(.17,.2,.15,12),ci,[0,.075,0],[1,1,1]),t.add(new de(e-.02,e-.04,i,14),5923688,[0,.075+i/2,0],[1,1,1]),t.add(new yn(e,.012,5,16,Math.PI),3817024,[0,.075+i+.03,0],[1,1.1,1]),n&&t.beam(8013094,[0,i+.073,0],[0,i+.082,0],e-.026),t}function wv(n){const t=new di;switch(n){case"fiddle":{for(const i of[.019,.213])t.oval(8995107,[0,0,i],[.094-i*.048,.038,.107]);t.box(8995107,[0,0,.115],[.121,.052,.197]),t.box(ci,[0,.021,.334],[.037,.026,.347]),t.box(14268536,[0,.049,.15],[.071,.041,.009]),t.oval(Vn,[0,.03,.53],[.021,.032,.04]);for(const i of[-1,1]){t.beam(ci,[.048*i,.037,.065],[.04*i,.034,.136],.004);for(let s=0;s<2;s++){const r=i*(.006+s*.009);t.beam($i,[r,.067,.01],[r,.059,.486],.0017),t.beam(Vn,[0,.028,.444+.03*s],[i*.044,.028,.444+.03*s],.008)}}return t}case"read":case"write":case"lesson":if(n==="lesson")return t.box(2763822,[0,0,0],[.24,.3,.012]),t.box(Vn,[0,-.155,0],[.26,.03,.02]),t;for(const e of[-1,1]){t.box(5842719,[e*.092,0,0],[.186,.022,.224],[0,0,e*.12]),t.box($i,[e*.092,.014,0],[.169,.015,.208],[0,0,e*.12]);for(let i=0;i<6;i++)t.box(5653809,[e*.092,.026,i*.023-.067],[.128,.005,.004],[0,0,e*.12])}return n==="write"&&t.beam(ci,[.092,.035,.03],[.19,.16,.03],.008),t;case"teach":return t.box(11838082,[0,0,.09],[.22,.016,.16],[0,0,.22]),t.box($i,[-.055,.009,.09],[.1,.012,.145],[0,0,.22]),t.box($i,[.065,.009,.09],[.1,.012,.145],[0,0,.14]),t;case"play":t.box(Vn,[0,.012,0],[.39,.02,.39]);for(let e=0;e<8;e++)for(let i=0;i<8;i++)if((e+i)%2===0){const s=(e-3.5)*.046,r=(i-3.5)*.046;t.box($i,[s,.025,r],[.046,.005,.046])}return t;case"meal":t.add(new de(.125,.075,.064,14),16246467,[0,.045,0],[1,1,1]),t.beam(12157761,[-.175,.003,-.039],[-.175,.021,-.039],.074);for(let e=0;e<7;e++)t.beam(8016684,[-.175+.047*Math.sin(e*.897),.021,-.039+.047*Math.cos(e*.897)],[-.175+.047*Math.sin(e*.897),.023,-.039+.047*Math.cos(e*.897)],.004);return t.beam(13224383,[.184,0,.05],[.184,.13,.05],.059),t.beam(7223594,[.184,.128,.05],[.184,.132,.05],.053),t;case"drink":return t.add(new de(.028,.024,.05,10),wa,[0,.025,0],[1,1,1]),t.add(new yn(.026,.004,5,10),7040882,[0,.05,0],[1,1,1]),t;case"sextant":{const e=new yn(.244,.009,5,22,Math.PI/3);e.rotateZ(-Math.PI*2/3),e.rotateY(Math.PI/2),t.add(e,ys,[0,0,.171],[1,1,1]);for(const i of[.05,.19,.293])t.beam(ys,[0,0,.171],[0,-.214,i],.009);return t.beam(ci,[0,0,0],[0,0,.119],.023),t.beam(ys,[0,0,.101],[0,0,.254],.017),t.beam(Vn,[.096,-.088,.126],[.096,-.182,.126],.022),t.beam(ys,[.096,-.13,.126],[0,-.13,.126],.012),t.box(5467767,[0,-.012,.18],[.055,.071,.009],[0,.46,0]),t.box(4543563,[0,.006,.262],[.057,.051,.011]),t}case"observe":case"survey":return t.beam(ci,[0,0,0],[0,0,.22],.034),t.beam(ys,[0,0,.18],[0,0,.55],.046),t.beam(ci,[0,0,.52],[0,0,.62],.058),t.beam(7973043,[0,0,.62],[0,0,.625],.045),t;case"splice":for(let e=0;e<6;e++)t.add(new yn(.15+e*.022,.014,5,23).rotateX(Math.PI/2),ba,[0,.02,0],[1,1,1]);return t.beam(ba,[-.18,.02,.18],[-.43,.02,.21],.014),t;case"stitch":t.box($i,[0,.013,0],[.44,.018,.39]),t.beam(11838082,[-.215,.061,-.17],[.215,.061,-.17],.055);for(let e=0;e<11;e++)t.box(6441789,[.03*e-.15,.025,.065],[.014,.003,.012]);return t;case"carpentry":return t.box(Vn,[0,.036,0],[.8,.062,.16]),t.box(ys,[.2,.085,0],[.04,.025,.17]),t;case"scrub":case"service":return bv();case"coal":return t.add(new de(.1,.13,.16,10),1841688,[0,.08,0],[1,1,1]),t.beam(ir,[-.1,.18,0],[.1,.18,0],.012),t;case"draw":return t.add(new de(.14,.17,.26,10),13351306,[0,.14,0],[1,1,1]),t.add(new De(.1,8,6),13351306,[0,.27,0],[1,.6,1]),t.beam(7035450,[0,.29,-.05],[0,.29,.05],.012),t;case"dogs":return t.add(new de(.11,.09,.04,12),ir,[0,.02,0],[1,1,1]),t.add(new De(.035,6,5),7223594,[.02,.045,.01],[1,.6,1]),t;case"melt":return Yh(!1);case"cook":return Yh(!0);case"tend":return t.beam(ir,[0,0,0],[.5,.1,0],.014),t.beam(ir,[.5,.1,0],[.55,.16,-.02],.012),t;case"signal":for(const e of[-1,1])t.beam(14209728,[e*.02,-.02,0],[e*.02,.26,0],.012),t.box(e<0?11156020:14273338,[e*.02,.26,e*.07],[.012,.16,.14],[0,e*.9,0]);return t;case"lead":return t.add(new Tr(.042,.193,8),7040882,[0,-.096,0],[1,1,1]),t.add(new yn(.023,.007,5,10),ir,[0,.011,0],[1,1,1]),t;case"chipLog":t.beam(Vn,[-.205,0,0],[.205,0,0],.019),t.beam(ba,[-.087,0,0],[.087,0,0],.066);for(const e of[-1,1])t.beam(Vn,[.083*e,0,0],[.102*e,0,0],.097);return t;default:throw new Error(`No equipment for ${n}`)}}const Ev=["meal","fiddle","drink","read","write","lesson","teach","play","observe","survey","splice","stitch","carpentry","scrub","service","coal","melt","cook","tend","signal","lead","chipLog","sextant","draw","dogs"],Dt=new we,Tv=new A(0,1,0),Av=new kt,Rv=new kt(15648889),Cv=new kt(5511441),Io=new A,Gn=new A,Kn=new A;function Oi(n,t,e){Io.subVectors(e,t);const i=Io.length();i<.001||(Dt.position.lerpVectors(t,e,.5),Dt.scale.set(1,i,1),Dt.quaternion.setFromUnitVectors(Tv,Io.multiplyScalar(1/i)),Dt.updateMatrix(),n.setMatrixAt(n.count++,Dt.matrix))}function Pv(n,t,e){const i=Math.sign(t.z),{x:s,z:r}=t,a=s>12?13.65:s>5?Ji.fore:s<-10?Ji.mizzen:Ji.main;Gn.set(a-.5,1.08,i*(Hx(a)+Gx)),Kn.set(s+.15,.04,r-i*.14),Oi(n,Gn,e.left),Oi(n,e.left,e.right),Oi(n,e.right,Kn),Dt.scale.setScalar(1)}class QM{root=new je;models=new Map;ropes;spoons;fare;ladles;brushes;pieces;bow;constructor(t,e=Ev){this.ropes=new Jn(new de(.018,.018,1,6),new ue({color:ba}),t*3);const i=new di;i.beam(Vn,[.063,0,0],[-.589,.124,-.108],.006),i.beam($i,[.013,-.021,0],[-.589,.106,-.108],.004),i.box(ci,[.033,-.009,0],[.075,.031,.021]),this.bow=i.build(),this.root.add(this.bow);const s=new di;s.beam(wa,[0,0,.04],[0,.018,-.117],.008),s.add(new De(.031,8,5),wa,[0,.018,-.133],[.73,.19,1.1]);const r=new di;r.box(6371610,[0,0,0],[.18,.047,.087]),r.box(13610365,[0,-.043,0],[.174,.047,.082]),r.beam(Vn,[0,0,0],[0,.092,0],.026);const a=s.build(),o=r.build();this.spoons=new Jn(a.geometry,a.material,t),this.fare=new Jn(new de(.111,.106,.014,14),new ue({roughness:.68}),t);const l=new di;l.beam(Vn,[0,0,0],[0,-.281,.133],.012),l.oval(wa,[0,-.278,.147],[.041,.019,.064]);const c=l.build();this.ladles=new Jn(c.geometry,c.material,t),this.brushes=new Jn(o.geometry,o.material,t),this.pieces=new Jn(new de(.018,.018,.012,10),new ue,e.includes("play")?t*24:0);for(const h of[this.ropes,this.spoons,this.brushes,this.pieces,this.fare,this.ladles])h.frustumCulled=!1,this.root.add(h);for(const h of e){const d=wv(h).build(),u=new Jn(d.geometry,d.material,t);u.frustumCulled=!1,u.receiveShadow=!0,this.models.set(h,u),this.root.add(u)}}update(t,e,i,s){this.bow.visible=!1,this.ropes.count=this.spoons.count=this.brushes.count=this.pieces.count=0,this.fare.count=this.ladles.count=0;for(const r of this.models.values())r.count=0;for(const r of t){const a=i[r.id],o=r.path?r.path.length>0:!r.arrived;s!==void 0&&r.pose==="haul"&&!o&&r.station.activity!=="reef"&&Pv(this.ropes,r,a);const l=(r.fuel??0)>0&&r.pose==="walk",c=r.station.activity==="supply"&&(r.rations??0)>0,h=l?"coal":c?"draw":r.station.activity;if(!h||o&&!l&&!c&&!(h==="service"&&r.pose==="walk"))continue;const d=this.models.get(h);if(!d)continue;Dt.position.set(r.x,r.y,r.z),Dt.rotation.set(0,r.yaw,0);const u=r.id*2.399963%(Math.PI*2),f=e*2.4+u;if(h==="fiddle")this.bow.visible=!0,this.bow.position.copy(a.right),this.bow.rotation.set(0,r.yaw,0),Dt.translateX(-.091).translateY(1.117).translateZ(.117),Dt.rotateY(-.265);else if(h==="observe"||h==="survey"||h==="sextant")Dt.translateY(1.611).translateZ(.096).translateX(.042);else if(h==="scrub")r.pose==="kneel"&&(Dt.position.copy(a.right),Dt.position.y=r.y+.068,Dt.updateMatrix(),this.brushes.setMatrixAt(this.brushes.count++,Dt.matrix)),Dt.position.set(r.x,r.y+.008,r.z),Dt.translateX(-.56);else if(h==="service")Dt.position.lerpVectors(a.left,a.right,.5),Dt.translateY(-.418);else if(h==="meal"&&r.pose==="sit"){if(!Jh(r))continue;Dt.position.copy(a.right),Dt.rotateX(.32*Math.max(0,Math.sin(e*1.7+u))),Dt.updateMatrix(),this.spoons.setMatrixAt(this.spoons.count++,Dt.matrix),Dt.rotation.set(0,r.yaw,0),Dt.position.set(r.x,r.y+.806,r.z),Dt.translateZ(.657),Dt.translateY(.078),Dt.updateMatrix(),this.fare.setColorAt(this.fare.count,Av.setHex(Ad(r.lastMeal??e).colour)),this.fare.setMatrixAt(this.fare.count++,Dt.matrix),Dt.translateY(-.078)}else if(h==="splice"&&r.pose==="stand")Dt.position.lerpVectors(a.left,a.right,.5),Dt.translateY(-.02),Dt.rotateY(-.29*Math.sin(f));else if(h==="stitch"&&r.pose==="kneel")Dt.position.copy(a.left),Dt.translateX(.146).translateY(-.024);else if(h==="read")Dt.position.lerpVectors(a.left,a.right,.5),Dt.rotateX(-.37);else if(h==="drink")Dt.position.copy(a.right),Dt.translateY(-.023),Dt.rotateX(-.59*Math.max(0,Math.sin(e*.8+u)));else if(r.pose==="sit"){if(h==="play"&&r.station.game&&r.id!==r.station.game.port)continue;let g=.806,x=.657;if(h==="play")g=.805,x=.9,r.station.game&&this.placePieces(r);else if(h==="write"||h==="lesson")g=.811,x=.61,h==="lesson"&&(g=.895,x=.51,Dt.rotateX(.53));else if(h==="stitch"){x=.73;const p=Math.max(0,Math.sin(e*2.1+u));Dt.rotateX(-p*.2)}Dt.translateY(g).translateZ(x)}else if(r.pose==="kneel")Dt.translateZ(h==="dogs"?Vx:.44);else if(h==="teach")Dt.position.copy(a.left),Dt.translateZ(-.09);else if(h==="lead"){const g=.5+.5*Math.sin(e*.69+u);Gn.set(r.x,1.38,-3.05),Kn.set(r.x+g*.28,1-4.5*g,-3.42-.65*g),Oi(this.ropes,a.right,Gn),Oi(this.ropes,Gn,Kn),Dt.position.copy(Kn),Dt.scale.setScalar(1),Dt.rotation.set(0,r.yaw,0)}else if(h==="chipLog")Gn.lerpVectors(a.left,a.right,.5),s!==void 0&&s>0&&(Kn.set(-17.57,1.518,Gn.z),Oi(this.ropes,Gn,Kn),Gn.set(-19.4-s*.27,-2.67,Kn.z),Oi(this.ropes,Kn,Gn),Kn.set(-19.4-s,-2.77,Gn.z+.4),Oi(this.ropes,Gn,Kn),Dt.scale.setScalar(1),Dt.rotation.set(0,r.yaw,0)),Dt.position.lerpVectors(a.left,a.right,.5);else if(h==="signal")Dt.position.copy(a.right);else if(h==="coal")Dt.position.copy(a.right),Dt.translateY(-.18);else if(h==="cook"||h==="melt"){if(h==="cook"&&(Dt.position.copy(a.right),Dt.updateMatrix(),this.ladles.setMatrixAt(this.ladles.count++,Dt.matrix),s===void 0))continue;Dt.position.set(r.x,r.y+.853,r.z>0?.455:-.454)}else if(h==="tend")Dt.position.copy(a.right),Dt.rotateY(Math.PI/2);else if(h==="write")Dt.position.lerpVectors(a.left,a.right,.5),Dt.translateY(-.05);else{let g=.91,x=.52;if(h==="carpentry"){const p=Math.sin(f*1.5);g=.78,x=.62+Math.max(0,p)*.05}else if(h==="splice"){const p=Math.sin(f*1.8);g=.86,x=.42,Dt.rotateY(p*.15)}else h==="draw"&&(Dt.position.lerpVectors(a.left,a.right,.5),g=-.136,x=0);Dt.translateY(g).translateZ(x)}Dt.updateMatrix(),d.setMatrixAt(d.count++,Dt.matrix)}for(const r of this.models.values())r.count&&(r.instanceMatrix.needsUpdate=!0);this.ropes.count&&(this.ropes.instanceMatrix.needsUpdate=!0),this.spoons.count&&(this.spoons.instanceMatrix.needsUpdate=!0),this.ladles.count&&(this.ladles.instanceMatrix.needsUpdate=!0),this.fare.count&&(this.fare.instanceMatrix.needsUpdate=!0,this.fare.instanceColor.needsUpdate=!0),this.brushes.count&&(this.brushes.instanceMatrix.needsUpdate=!0)}placePieces(t){const e=t.station.game.squares;for(let i=0;i<64;i++){const s=e[i];if(!s)continue;const r=t.x+((i&7)-3.5)*.046,a=((i>>3)-3.5)*.046;Dt.position.set(r,t.y+.84,a),Dt.scale.y=Math.abs(s),Dt.updateMatrix(),this.pieces.setMatrixAt(this.pieces.count,Dt.matrix),this.pieces.setColorAt(this.pieces.count++,s>0?Rv:Cv)}this.pieces.instanceMatrix.needsUpdate=!0,this.pieces.instanceColor&&(this.pieces.instanceColor.needsUpdate=!0),Dt.position.set(t.x,t.y,t.z),Dt.scale.y=1}}class jM{context;noise;surf;wind;rigging;seaFilter;fiddle=new M1;nextCreak=0;nextSlap=0;nextStroke=0;nextSound=0;random=zi(1845);enabled=!1;async toggle(){if(!this.context){const t=this.context=new AudioContext,e=this.noise=t.createBuffer(1,t.sampleRate*5,t.sampleRate),i=e.getChannelData(0),s=zi(190);for(let u=0;u<i.length;u++)i[u]=s()*2-1;const r=t.createBufferSource();r.buffer=e,r.loop=!0;const a=this.seaFilter=t.createBiquadFilter();a.type="lowpass",a.frequency.value=520;const o=this.surf=t.createGain();o.gain.value=.115;const l=this.rigging=t.createBiquadFilter();l.type="bandpass",l.Q.value=3.2;const c=this.wind=t.createGain();c.gain.value=0,r.connect(l).connect(c).connect(t.destination);const h=t.createOscillator();h.frequency.value=.149;const d=t.createGain();d.gain.value=260,h.connect(d).connect(a.frequency),h.start(),r.connect(a).connect(o).connect(t.destination),r.start()}this.enabled?await this.context.suspend():await this.context.resume(),this.enabled=!this.enabled}knock(t,e,i,s=0){const r=this.context,a=r.currentTime+s,o=r.createBufferSource();o.buffer=this.noise;const l=r.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=2.15;const c=r.createGain();c.gain.setValueAtTime(1e-5,a),c.gain.exponentialRampToValueAtTime(i,a+e*.095),c.gain.exponentialRampToValueAtTime(1e-5,a+e),o.connect(l).connect(c).connect(r.destination),o.start(a,this.random()*2),o.stop(a+e)}creak(t){const e=this.context,i=e.currentTime,s=e.createOscillator(),r=e.createGain(),a=88+this.random()*84;s.type="triangle",s.frequency.setValueAtTime(a,i);for(let o=1;o<=13;o++)s.frequency.linearRampToValueAtTime(a*(1+.29*Math.sin(o*.225)+this.random()*.072),i+o*.054),r.gain.linearRampToValueAtTime(t*Math.sin(Math.PI*o/14)*(.45+.55*this.random()),i+o*.054);r.gain.setValueAtTime(0,i),r.gain.exponentialRampToValueAtTime(1e-5,i+.81),s.connect(r).connect(e.destination),s.start(i),s.stop(i+.83)}ambience(t,e,i,s,r){const a=this.context;this.fiddle.play(a,r&&!i);const o=a.currentTime;if(s&&(this.knock(175,.24,.49),this.knock(1120,.125,.051,.052)),o<this.nextSound)return;this.nextSound=o+.145;const l=Math.min(1,t.apparentWind/24);this.seaFilter.frequency.setTargetAtTime(e?176:405+t.speed*47,o,.15),this.rigging.frequency.setTargetAtTime(248+l*621+Math.sin(o*.882)*46,o,.28),this.wind.gain.setTargetAtTime(i?0:(e?.034:.193)*l,o,.32),this.surf.gain.setTargetAtTime(i?0:(e?.054:.121)*(.34+t.swell),o,.23),!i&&(o>this.nextCreak&&(this.nextCreak=o+2.8+this.random()*9/(.68+t.swell),this.creak(e?.025:.012)),o>this.nextSlap&&(this.nextSlap=o+1.24+this.random()*3,this.knock(e?208:520,1.58,(e?.052:.15)*t.swell),t.ice>.56&&this.random()>.56&&this.knock(807,.48,.096,.28)))}engine(t,e){if(!this.enabled||!this.context||t===0)return;const i=this.context.currentTime;if(i<this.nextStroke)return;this.nextStroke=i+Math.min(1,15/t);const s=Math.min(1,t/25)*(e?.23:.045);this.knock(94,.28,s),this.knock(375,.17,s*.36,.043)}pipe(){if(!this.enabled||!this.context)return;const t=this.context,e=t.currentTime,i=t.createOscillator(),s=t.createGain();i.frequency.setValueAtTime(1396,e),i.frequency.exponentialRampToValueAtTime(2650,e+.16),i.frequency.exponentialRampToValueAtTime(2420,e+.46),i.frequency.exponentialRampToValueAtTime(1490,e+.75),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.025,e+.065),s.gain.exponentialRampToValueAtTime(1e-4,e+.82),i.connect(s).connect(t.destination),i.start(e),i.stop(e+.83)}bells(t){if(!this.enabled||!this.context)return;const e=this.context;for(let i=0;i<t;i++)for(const s of[601,901,1447,2167]){const r=e.currentTime+Sd(i),a=e.createOscillator();a.frequency.value=s;const o=e.createGain();o.gain.setValueAtTime(58/s,r),o.gain.exponentialRampToValueAtTime(1e-4,r+1.9),a.connect(o).connect(e.destination),a.start(r),a.stop(r+2)}}salute(){!this.enabled||!this.context||!this.noise||yv(this.context,this.noise)}}function Lv(n){const i=new Uint8Array(131072),s=zi(n);for(let a=0;a<128;a++){const o=.75+s()*.235;for(let l=0;l<256;l++){const c=3*Math.sin(l*.044+a*.11)+6*Math.cos(l*.019+a*.024),h=Math.min(1,o+.074*Math.sin((a+c)*.73)+.047*s()),d=(a*256+l)*4;i[d]=255*h,i[d+1]=255*h**1.12,i[d+2]=255*h**1.33,i[d+3]=255}}const r=new is(i,256,128);return r.magFilter=fn,r.minFilter=hi,r.generateMipmaps=!0,r.wrapS=r.wrapT=ji,r.anisotropy=4,r.needsUpdate=!0,r}const No=Lv(1850),st={oak:new ue({map:No,color:9790778,roughness:.82,metalness:.02}),deal:new ue({map:No,color:13744012,roughness:.86,metalness:.02}),walnut:new ue({map:No,color:5518624,roughness:.55,metalness:.05}),paintBuff:new ue({color:14931886,roughness:.9}),paintGreen:new ue({color:4020546,roughness:.85}),paintWhite:new ue({color:15525071,roughness:.85}),ironDark:new ue({color:3883333,roughness:.55,metalness:.29}),ironStove:new ue({color:2630954,roughness:.4,metalness:.32}),brass:new ue({color:13475662,roughness:.28,metalness:.35}),copper:new ue({color:11759933,roughness:.32,metalness:.28}),canvas:new ue({color:13944476,roughness:.95,side:Mn}),rope:new ue({color:11506274,roughness:.92}),mattress:new ue({color:15130050,roughness:.9}),blanketRed:new ue({color:8991536,roughness:.88}),blanketBlue:new ue({color:2767712,roughness:.88}),coal:new ue({color:1513242,roughness:1}),sack:new ue({color:11834207,roughness:.95}),glass:new ue({color:12572646,roughness:.12,metalness:.05,transparent:!0,opacity:.5}),lanternGlow:new ue({color:16768918,emissive:16751150,emissiveIntensity:2.4,roughness:.4}),felt:new ue({color:2902583,roughness:.95})};function Dv(n,t,e){const i=new is(n,t,e,Er);return i.channel=1,i.magFilter=i.minFilter=fn,i.needsUpdate=!0,i}class Zh extends je{obstacles=[];benches=[];lamps=[];pixels;shade;floor;texelsPerMetre;halfSpan;shadowWidth;shadowHeight;exclude;constructor({floor:t,textureSpan:e,texelsPerMetre:i=24,exclude:s}){super(),this.floor=t,this.texelsPerMetre=i,this.halfSpan=[e[0]/2,e[1]/2],this.shadowWidth=Math.round(e[0]*i),this.shadowHeight=Math.round(e[1]*i),this.exclude=s,this.pixels=new Uint8Array(this.shadowWidth*this.shadowHeight).fill(255),this.shade=Dv(this.pixels,this.shadowWidth,this.shadowHeight)}shadeDeck({min:t,max:e}){const i=this.floor,s=Math.max(0,t.y-i);if(s>.82||e.y<i+.02)return;const r=.21+s*.39,a=.78/(1+s*4),o=this.pixels,l=this.texelsPerMetre,[c,h]=this.halfSpan,d=Math.max(0,Math.floor((t.x-r+c)*l)),u=Math.min(this.shadowWidth,Math.ceil((e.x+r+c)*l)),f=Math.max(0,Math.floor((t.z-r+h)*l)),g=Math.min(this.shadowHeight,Math.ceil((e.z+r+h)*l));for(let x=f;x<g;x++){const p=(x+.5)/l-h,m=Math.max(t.z-p,0,p-e.z);for(let v=d;v<u;v++){const y=(v+.5)/l-c,M=Math.max(t.x-y,0,y-e.x),T=Math.max(0,1-Math.sqrt(M*M+m*m)/r),E=x*this.shadowWidth+v;o[E]=Math.min(o[E],255*(1-a*T*T))}}}addObstacle(t,e=!0,i=!1){t.computeBoundingBox();const s=t.boundingBox,r=this.floor;e&&this.shadeDeck(s),!(!i&&s.max.y<r+.65||s.min.y>r+1.68)&&(s.max.y-s.min.y<.12&&s.max.x-s.min.x<.38&&s.max.z-s.min.z<.38||this.obstacles.push(s.expandByScalar(.12)))}markSeating(t){this.benches.push(...t),this.obstacles.push(...t)}overheadClear(t,e,i){if(this.exclude?.(t,e)||this.exclude?.(t-.93,e)||this.exclude?.(t+.93,e))return!1;for(const{min:s,max:r}of this.obstacles)if(!(r.y<i||s.x>t+.98||r.x<t-.98)&&e+.29>s.z&&e-.29<r.z)return!1;return this.lamps.every(s=>Math.abs(s.x-t)>1.2||Math.abs(s.z-e)>.49)}clearAt(t,e){if(this.exclude?.(t,e))return!1;for(const{min:i,max:s}of this.obstacles)if(t>=i.x&&t<=s.x&&e>=i.z&&e<=s.z)return!1;return!0}}class tS{chairs=[];lamps=[];bins=new Map;push(t,e){let i=this.bins.get(e);i||(i=[],this.bins.set(e,i)),i.push(t)}build(t){t instanceof Zh&&(t.lamps.push(...this.lamps),t.markSeating(this.chairs));for(const[e,i]of this.bins){if(t instanceof Zh)for(const a of i)t.addObstacle(a,!0,e===st.mattress);const s=Gs(i,!1);if(!s)continue;const r=new He(s,e);r.castShadow=!0,r.receiveShadow=!0,t.add(r);for(const a of i)a.dispose()}}}function xd(n,t,e,i,s=0){return s&&n.rotateY(s),n.translate(t,e,i),n}function Xt(n,t,e,i,s,r,a,o,l=0){n.push(xd(new Sn(e,i,s),r,a+i/2,o,l),t)}function Ce(n,t,e,i,s,r,a,o,l=14){n.push(xd(new de(e,i,s,l),r,a+s/2,o),t)}function fi(n,t,e,i,s,r,a,o,l=10){const c=new de(e,e,i,l);o==="x"?c.rotateZ(Math.PI/2):c.rotateX(Math.PI/2),c.translate(s,r,a),n.push(c,t)}function Us(n,t,e,i,s,r,a,o="y"){const l=new yn(e,i,8,18);o==="x"?l.rotateY(Math.PI/2):l.rotateX(Math.PI/2),l.translate(s,r,a),n.push(l,t)}function pr(n,t,e,i,s,r,a=1){const o=new De(e,10,8);o.scale(1,a,1),o.translate(i,s,r),n.push(o,t)}function eS(n,t,e){const i=new ss(1.8,.55,16,10),s=i.getAttribute("position");for(let r=0;r<s.count;r++){const a=s.getX(r),o=a/.9,l=s.getY(r)/.275,c=.307-.142*o**4,h=.145*o*o+(.279-.082*o*o)*Math.abs(l)**3+.006*Math.cos(o*28+l*4);s.setXYZ(r,n+a,t+h,e-l*c)}return i.computeVertexNormals(),i}function nS(n,t,e,i,s,r,a,o){Xt(n,st.deal,i,.3,s,t,r,e,a),Xt(n,st.mattress,i-.08,.1,s-.08,t,r+.3,e,a);const l=a?0:-i/2+.18,c=a?-i/2+.18:0;Xt(n,st.mattress,.26,.09,s-.14,t+l,r+.41,e+c,a),Xt(n,o,i*.55,.09,s-.1,t-l*.6,r+.41,e-c*.6,a)}function iS(n,t,e,i){Xt(n,st.walnut,.7,.75,.46,t,i,e),Xt(n,st.oak,.8,.05,.52,t,i+.75,e),Xt(n,st.brass,.12,.04,.03,t,i+.8,e+.2),Ce(n,st.oak,.18,.18,.05,t+.55,i+.42,e),Ce(n,st.walnut,.03,.03,.42,t+.55,i,e)}function sS(n,t,e,i){const s=[st.oak,st.walnut,st.paintGreen,st.oak,st.deal][Math.floor(Math.abs(t*17+e*7))%5];Xt(n,s,.6,.38,.38,t,i,e);for(const r of[-1,1]){fi(n,st.rope,.013,.218,t+r*.314,i+.205,e,"z",6);for(const a of[-1,1])Xt(n,st.brass,.047,.052,.046,t+r*.286,i+.012,e+a*.174)}Xt(n,st.walnut,.64,.05,.4,t,i+.38,e);for(const r of[-1,1])Xt(n,st.ironDark,.037,.012,.414,t+r*.19,i+.43,e),Xt(n,st.ironDark,.037,.43,.011,t+r*.19,i,e-Math.sign(e)*.193),Xt(n,st.rope,.022,.029,.19,t+r*.315,i+.23,e);Xt(n,st.brass,.065,.1,.02,t,i+.28,e-Math.sign(e)*.2)}function Iv(n,t,e,i,s,r,a,o=0){if(Xt(n,st.deal,t,e,i,s,r,a),o>0){const l=e*.82/o;for(let c=0;c<o;c++){const h=r+e*.09+l*(c+.5);Xt(n,st.walnut,t*.86,l*.82,.018,s,h,a+i/2),Xt(n,st.brass,.1,.014,.016,s,h,a+i/2+.01)}}else Xt(n,st.walnut,t*.9,e*.35,.02,s,r+e*.6,a+i/2),Xt(n,st.brass,.04,.04,.02,s,r+e*.55,a+i/2+.01)}function rS(n,t,e,i){for(const r of[-1,1])for(const a of[-1,1])Ce(n,st.walnut,.018,.022,.43,t+r*.17,e,i+a*.17,8);Ce(n,st.oak,.22,.2,.04,t,e+.43,i,12),Xt(n,st.canvas,.38,.03,.38,t,e+.45,i)}function aS(n,t,e,i,s=0){const r=Math.cos(s),a=Math.sin(s),o=(h,d)=>[t+h*r+d*a,e-h*a+d*r];for(const h of[-.17,.17])for(const d of[-.17,.17]){const[u,f]=o(h,d);Ce(n,st.walnut,.017,.021,.46,u,i,f,8)}Xt(n,st.oak,.4,.035,.4,t,i+.46,e,s),Xt(n,st.canvas,.36,.02,.36,t,i+.49,e,s);const[l,c]=o(0,.19);Xt(n,st.walnut,.38,.42,.03,l,i+.46,c,s)}function oS(n,t,e,i){Iv(n,1.2,.74,.3,t,e,i,3),Xt(n,st.oak,1.24,.03,.34,t,e+.74,i);for(const s of[-.42,-.14,.14])Ce(n,st.glass,.035,.05,.14,t+s,e+.77,i-.06,10),Ce(n,st.walnut,.012,.012,.03,t+s,e+.91,i-.06,8);for(const s of[.3,.42])Ce(n,st.glass,.028,.032,.06,t+s,e+.77,i+.07,8)}function lS(n,t,e,i,s=!1){Xt(n,st.oak,.5,.46,.42,t,i,e),Us(n,st.walnut,.145,.032,t,i+.475,e);const r=.5;Ce(n,st.ironDark,.06,.07,r,t,i-r,e,10),Xt(n,st.oak,.46,.035,.1,t,i+.46,e-.2),s&&(fi(n,st.brass,.012,.7,t,i+1.5,e+.25,"x"),Xt(n,st.canvas,.66,.9,.018,t,i+1.05,e+.25))}function cS(n,t,e,i){Ce(n,st.oak,.14,.095,.091,t,e,i,16),Us(n,st.deal,.137,.008,t,e+.09,i),Ce(n,st.walnut,.131,.13,.003,t,e+.091,i,16);for(let s=0;s<4;s++)Ce(n,st.ironDark,.075,.068,.012,t+.22,e+s*.012,i-.09,12);for(const s of[-.21,-.087])Ce(n,st.ironDark,.046,.046,.088,t+s,e,i+.157),Us(n,st.deal,.044,.003,t+s,e+.089,i+.157),Us(n,st.ironDark,.023,.005,t+s,e+.046,i+.21,"x")}function hS(n,t,e,i){for(let s=0;s<2;s++)for(let r=0;r<3;r++)Ce(n,st.ironDark,.07,.07,.11,t+(r-1)*.15,e+s*.11,i,10)}function uS(n,t,e,i,s){Xt(n,st.oak,e-t,.05,.1,(t+e)/2,s,i)}function dS(n,t,e,i){const s=(r,a,o,l)=>{for(const c of[-1,1]){const h=a+c*l*.5;Xt(n,st.ironDark,o*.92,.012,.045,r,i,h),Xt(n,st.oak,o*.92,.055,.04,r,i+.012,h)}for(let c=0;c<5;c++){const h=r-o*.4+o*.8*c/4;Xt(n,st.deal,.035,.03,l+.05,h,i+.067,a)}};s(t,e-.32,2.2,.46),s(t-.1,e+.34,1.5,.4),fi(n,st.canvas,.14,1.1,t+.6,i+.237,e,"z");for(const r of[-1,0,1]){const a=new yn(.145,.013,6,16);a.translate(t+.6,i+.237,e+r*.3),n.push(a,st.rope)}for(let r=0;r<4;r++)Us(n,st.rope,.1-r*.015,.016,t-1,i+.02+r*.018,e,"y")}function fS(n,t){const s=new je;s.name="helm-wheel",s.position.set(n,t,0);const r=new yn(.5,.045,8,18);r.rotateY(Math.PI/2);const a=[r];for(let h=0;h<8;h++){const d=h/8*Math.PI*2,u=(.1+.5)/2,f=new de(.022,.022,.5-.1,6);f.rotateX(d),f.translate(0,Math.cos(d)*u,Math.sin(d)*u),a.push(f)}for(let h=0;h<4;h++){const d=h/4*Math.PI*2+Math.PI/8,u=.5+.06,f=new de(.02,.02,.12,6);f.rotateX(d),f.translate(0,Math.cos(d)*u,Math.sin(d)*u),a.push(f)}const o=new He(Gs(a,!1),st.walnut);o.castShadow=!0,o.receiveShadow=!0,s.add(o);for(const h of a)h.dispose();const l=new de(.1,.1,.16,10);l.rotateZ(Math.PI/2);const c=new He(l,st.brass);return c.castShadow=!0,c.receiveShadow=!0,s.add(c),s}function pS(n,t,e,i,s=.26,r=.6){const a=s*.865;Ce(n,st.oak,s,a,r*.5,t,e,i,14),Ce(n,st.oak,a,s,r*.5,t,e+r*.5,i,14);for(const o of[.058,.26,.74,.942]){const l=s*(1.024-.274*Math.abs(o-.5));Ce(n,st.ironDark,l,l,r*.041,t,e+r*(o-.02),i,14)}Ce(n,st.deal,a*.9,a*.9,.006,t,e+r,i,14),Ce(n,st.walnut,s*.116,s*.116,.009,t+s*.43,e+r+.006,i,8);for(const o of[-1,1])Xt(n,st.oak,s*1.32,.003,.008,t,e+r+.007,i+o*.312*s)}function mS(n,t,e,i,s=.4){Xt(n,st.sack,s,s,s,t,e,i);for(const r of[-1,1]){const a=t+r*s*.32;Xt(n,st.walnut,.033,.012,s*1.02,a,e+s,i);for(const o of[-1,1])Xt(n,st.walnut,.033,s,.014,a,e,i+o*s*.5)}}function gS(n,t,e,i){pr(n,st.sack,.3,t,e+.2,i,.75),pr(n,st.sack,.26,t+.3,e+.17,i+.12,.7),pr(n,st.sack,.24,t-.05,e+.18,i-.3,.68)}function Nv(n,t,e,i,s=()=>0){n.lamps.push(new A(t,e+.145,i)),Ce(n,st.brass,.03,.05,.05,t,e,i,8);for(const r of[-1,1])for(const a of[-1,1])Xt(n,st.ironDark,.012,.2,.012,t+r*.054,e+.05,i+a*.054);if(Xt(n,st.lanternGlow,.1,.19,.1,t,e+.05,i),Ce(n,st.brass,.04,.03,.05,t,e+.25,i,8),Us(n,st.brass,.05,.012,t,e+.32,i),e<0){const r=s(e);Ce(n,st.ironDark,.009,.009,r-e-.318,t,e+.318,i,6)}}function $h(n,t,e,i,s,r,a=st.paintBuff){const o=Math.abs(i-e);Xt(n,a,.07,r,o,t,s,(e+i)/2),Xt(n,st.walnut,.09,.06,o,t,s,(e+i)/2);const l=(e+i)/2,c=Math.max(1,Math.round(o/.55));for(let h=0;h<=c;h++){const d=l+(o-.044)*(h/c-.5);Xt(n,a,.093,r,.042,t,s,d)}Xt(n,a,.099,.063,o,t,s+.67,l),Xt(n,st.walnut,.114,.066,o,t,s+r-.047,l)}function _S(n,t,e,i,s,r,a=st.paintBuff){e>r+.1&&($h(n,t,r,e,i,s,a),$h(n,t,-e,-r,i,s,a)),Xt(n,st.walnut,.1,.08,r*2,t,i+s,0)}function xS(n,t,e,i,s){Xt(n,st.deal,e,.06,.78,t,i+.74,0),n.chairs.push(new Gi(new A(t-e/2-.05,i,-s-.19),new A(t+e/2+.05,i+.49,s+.19)));for(const r of[.3,-.3])Ce(n,st.walnut,.03,.03,.74,t-e/2+.15,i,r),Ce(n,st.walnut,.03,.03,.74,t+e/2-.15,i,r);for(const r of[1,-1]){const a=r*s;Xt(n,st.oak,e,.05,.28,t,i+.44,a),Ce(n,st.walnut,.025,.025,.44,t-e/2+.2,i,a),Ce(n,st.walnut,.025,.025,.44,t+e/2-.2,i,a)}}function vS(n,t,e,i,s){const r=e+(t%2?.58:-.58),a=[st.blanketRed,st.felt,st.blanketBlue,st.canvas][t%4];if(t%3!==0){const o=new De(1,10,7);o.scale(.205,.235,.151),o.translate(r,i+.214,s),n.push(o,t%2?st.canvas:st.sack),Ce(n,st.canvas,.099,.056,.086,r,i+.416,s,8),Ce(n,st.walnut,.076,.083,.024,r,i+.422,s,8)}else for(const o of[-1,1])Xt(n,st.walnut,.23,.079,.1,r,i,s+o*.068),Ce(n,st.walnut,.065,.045,.182,r-.053,i+.047,s+o*.068,8);if(t%5===0)for(let o=0;o<2;o++)Xt(n,a,.35,.063,.283,e,i+.443+.064*o,s,.04*o);else if(t%4===0){fi(n,a,.096,.391,e,i+.536,s,"x");for(const o of[-1,1])fi(n,st.rope,.1,.018,e+o*.12,i+.536,s,"x")}else t%4===1&&(Xt(n,st.felt,.212,.039,.142,e,i+.434,s,.11),Xt(n,st.mattress,.209,.03,.142,e+.005,i+.438,s,.11))}function MS(n,t,e,i,s){Xt(n,st.paintWhite,i,.22,s,t,0,e),Xt(n,st.glass,i-.14,.03,s-.14,t,.22,e);for(const r of[-i/2+.1,0,i/2-.1])Xt(n,st.walnut,.03,.05,s-.1,t+r,.21,e)}function SS(n,t,e,i,s,r){Xt(n,st.paintWhite,i,r,s,t,0,e),Xt(n,st.walnut,i-.06,r-.06,s-.06,t,.03,e),Xt(n,st.glass,i-.1,r*.4,.02,t-i/2+.03,r*.45,e),Xt(n,st.walnut,.24,.045,.18,t-i/2-.082,r*.7-.045,e),Nv(n,t-i/2-.1,r*.7,e)}function Uo(n,t,e,i){const s=new Iu(e);n.push(new Kl(s,e.length,i,6),t)}function Uv(n,t,e,i,s){for(const r of[-1,1]){for(const[a,o,l,c]of[[1.121,1,st.walnut,.038],[1.015,.923,st.paintGreen,.048],[.838,.788,st.deal,.018]]){const h=[];for(let d=0;d<=s;d++){const u=2*d/s-1,f=.66*Math.pow(1-u*u,.74);h.push(new A(t+u*i/2,a+u*u*.22,e+f*o*r))}Uo(n,l,h,c)}for(const a of[-.55,-.21,.19,.54]){const o=t+a*i/2,l=.66*Math.pow(1-a*a,.74),c=1.12+a*a*.22;for(const h of[-1,1])Ce(n,st.walnut,.019,.021,.105,o+h*.052,c,e+l*r,8)}for(const a of[.104,.174]){const o=e+r*a;fi(n,st.deal,.021,i*.568,t-.19*r,1.056,o,"x",8),fi(n,st.walnut,.027,.229,t-.099*r,1.056,o,"x",8),Xt(n,st.oak,i*.16,.08,.026,t+r*(i*.349-.19),1.021,o)}}for(const r of[-.112,0,.112])Xt(n,st.deal,i*.59,.051,.105,t,.665,e+r);for(let r=2;r<s-1;r+=2){const a=2*r/s-1,o=t+a*i/2,l=.656*Math.pow(1-a*a,.74),c=a*a*.22,h=[[-1,1.119],[-.66,.696],[0,.538],[.66,.696],[1,1.119]].map(([d,u])=>new A(o,u+c,e+l*d));Uo(n,st.oak,h,.022)}for(const r of[-1,1]){const a=t+r*i*.33;pr(n,st.walnut,.071,a,1.29,e,1.27);for(const o of[-1,1])Ce(n,st.rope,.015,.015,.67,a+o*.044,1.269,e,6),Uo(n,st.rope,[new A(a,1.24,e),new A(a,1.137,e+.14*o),new A(a,1.002,e+.303*o)],.018)}}function yS(n,t,e,i,s){for(const r of[-1,1]){const a=r*e,o=18;Uv(n,t,a,i,o);const l=[],c=[];for(let d=0;d<=o;d++){const u=2*d/o-1,f=t+u*i/2,g=.66*Math.pow(1-u*u,.74),x=u*u*.22;if(l.push(f,1.12+x,a-g,f,.69+x,a-g*.68,f,.52+x,a,f,.69+x,a+g*.68,f,1.12+x,a+g),d>0)for(let p=0;p<4;p++){const m=d*5+p;c.push(m-5,m,m+1,m-5,m+1,m-4)}d>1&&d<17&&d%3===0&&Xt(n,st.oak,.18,.065,g*1.85,f,.96,a)}const h=new be;h.setAttribute("position",new Zt(l,3)),h.setAttribute("uv",new Zt(new Float32Array(l.length/3*2),2)),h.setIndex(c),h.computeVertexNormals(),st.paintWhite.side=Mn,n.push(h,st.paintWhite),fi(n,st.walnut,.052,i*.78,t,.58,a,"x");for(const d of[-1,1]){const u=t+i*.33*d,f=r*(s(u,0)-.25);Ce(n,st.ironDark,.05,.07,2.08,u,0,f),fi(n,st.ironDark,.057,Math.abs(a-f)+.12,u,2.04,(a+f)/2,"z"),fi(n,st.ironDark,.043,.218,u,1.94,a,"x"),pr(n,st.oak,.088,u,1.9,a,1.25)}}}const Ov=8,Oo=2e6,Fv=32*1024*1024,Kh=256,Bv=32767;function fa(n){return n<=Bv?new Int16Array(n):new Int32Array(n)}function kv(n,t){const[e,i]=n;let s=0;for(let r=0;r<=Kh;r++)s=Math.max(s,t(e+(i-e)*r/Kh));return s}function zv(n){const t=Math.max(Math.abs(n.extent[0]),Math.abs(n.extent[1])),e=kv(n.extent,n.halfWidth)+.5,i=Math.max(2*t,1e-6)*Math.max(2*e,1e-6),s=n.resolution??Ov;let r=Math.min(s,Math.sqrt(Oo/i));for(;;){const a=2*Math.ceil(t*r)+3,o=2*Math.ceil(e*r)+3;if(a*o<=Oo)return{resolution:r,columns:a,rows:o};r*=.99*Math.sqrt(Oo/(a*o))}}class bS{columns;rows;resolution;count;steps;cardinal;aisle;queue;routes=new Map;edges;height;constructor(t,e){const{resolution:i,columns:s,rows:r}=zv(t),a=r*s;this.columns=s,this.rows=r,this.resolution=i,this.count=a,this.steps=[-1,1,-s,s,-s-1,s-1,-s+1,s+1],this.cardinal=this.steps.slice(0,4),this.aisle=fa(a),this.queue=fa(a),this.edges=new Uint8Array(a),this.height=t.level;const[o,l]=t.extent,c=new Uint8Array(a);for(let x=0;x<a;x++){const p=this.xOf(x),m=this.zOf(x);p<o||p>l||Math.abs(m)>t.halfWidth(p)||e.clearAt(p,m)&&(c[x]=1)}const h=fa(a);let d=0,u=0,f=0;for(let x=0;x<a;x++){if(!c[x]||h[x])continue;h[x]=++d,this.queue[0]=x;let p=1;for(let m=0;m<p;m++){const v=this.queue[m];for(const y of this.cardinal){const M=v+y;!c[M]||h[M]||(this.queue[p++]=M,h[M]=d)}}p>f&&(f=p,u=d)}if(!f)throw new Error("No open passage on deck");let g=0;this.aisle.fill(-1);for(let x=0;x<a;x++)if(h[x]===u){this.aisle[x]=x,this.queue[g++]=x;for(let p=0;p<this.steps.length;p++){const m=this.steps[p];if(h[x+m]===u){if(p>=4){const v=m>0?s:-s;if(h[x+v]!==u||h[x+m-v]!==u)continue}this.edges[x]|=1<<p}}}for(let x=0;x<g;x++){const p=this.queue[x];for(const m of this.cardinal){const v=p+m;Math.abs(m)===1&&Math.floor(p/s)!==Math.floor(v/s)||this.aisle[v]===-1&&(this.aisle[v]=this.aisle[p],this.queue[g++]=v)}}}index(t,e){const i=Math.round(t*this.resolution)+(this.columns-1)/2,s=Math.round(e*this.resolution)+(this.rows-1)/2;return Math.max(0,Math.min(this.columns-1,i))+this.columns*Math.max(0,Math.min(this.rows-1,s))}xOf(t){return(t%this.columns-(this.columns-1)*.5)/this.resolution}zOf(t){return(Math.floor(t/this.columns)-(this.rows-1)*.5)/this.resolution}landing(t,e){const i=this.aisle[this.index(t,e)];return[this.xOf(i),this.height,this.zOf(i)]}toStation(t){const e=this.routes.get(t);if(e)return e;const i=this.routes.entries().next().value;let s;i&&(this.routes.size+1)*i[1].byteLength>Fv?(this.routes.delete(i[0]),s=i[1].fill(0)):s=fa(this.count),this.queue[0]=t,s[t]=t;let r=1;for(let a=0;a<r;a++){const o=this.queue[a],l=this.edges[o];for(let c=0;c<this.steps.length;c++){if(!(l&1<<c))continue;const h=o+this.steps[c];s[h]||(s[h]=o,this.queue[r++]=h)}}return this.routes.set(t,s),s}visible(t,e){const i=e%this.columns-t%this.columns,s=Math.floor(e/this.columns)-Math.floor(t/this.columns),r=Math.sign(i),a=Math.sign(s)*this.columns,o=Math.abs(i),l=Math.abs(s);let c=t,h=0,d=0;for(;c!==e;){if(this.aisle[c+r]!==c+r||this.aisle[c+a]!==c+a||this.aisle[c+r+a]!==c+r+a)return!1;const u=(h+1)*l-(d+1)*o;u<=0&&(c+=r,h++),u>=0&&(c+=a,d++)}return!0}canPass(t,e,i){const s=this.index(t,e),r=this.index(i[0],i[2]);return this.aisle[s]===s&&this.visible(s,this.aisle[r])}passage(t,e,i){const s=this.aisle[this.index(e[0],e[2])],r=this.aisle[this.index(i[0],i[2])];if(s!==this.index(e[0],e[2])&&t.push([this.xOf(s),this.height,this.zOf(s)]),!this.visible(s,r)){const a=this.toStation(r);let o=s,l=s;for(;l!==r;){const c=a[l];this.visible(o,c)||(t.push([this.xOf(l),this.height,this.zOf(l)]),o=l),l=c}}r!==this.index(i[0],i[2])&&t.push([this.xOf(r),this.height,this.zOf(r)]),t.push(i)}}const wS=`<div class="sail-dial">
<svg viewBox="0 0 126 110" aria-label="Plan view of the yards and apparent wind, bow up" fill="none" stroke="currentColor">
  <g transform="translate(63 55)">
    <circle r="47" opacity=".45"/>
    <circle r="38" stroke-dasharray="1 4" stroke-width="3" opacity=".5"/>
    <path d="M-51 0h9M51 0h-9M0 -51v8M0 51v-8"/>
    <path d="M0-30Q-13-21-10 14L-7 24Q0 28 7 24L10 14Q13-21 0-30Z" fill="#779997" fill-opacity=".21"/>
    <path d="M0-38v64"/>
    <g stroke="#f1cd8e" stroke-width="2"><path id="foreYard" d="M-15-15H15"/><path id="mainYard" d="M-19 5H19"/></g>
    <g id="windVector" stroke="#8fe7dc" stroke-width="1.6"><path d="M-4 53V31M0 54V27M4 53V31M-7 34L0 27L7 34"/></g>
  </g>
  <g font-size="9" stroke="none" fill="currentColor"><text x="1" y="58">P</text><text x="118" y="58">S</text></g>
</svg>
<div><small id="pointOfSail"></small><span id="relativeWind"></span><span id="windStrength"></span><span id="trim"></span></div></div>`;function ES(n,t,e,i){const s=t/pn;document.getElementById("foreYard").setAttribute("transform",`rotate(${s} 0 -15)`),document.getElementById("mainYard").setAttribute("transform",`rotate(${s} 0 5)`),document.getElementById("windVector").setAttribute("transform",`rotate(${n.apparentAngle/pn})`),document.getElementById("pointOfSail").textContent=i,document.getElementById("relativeWind").textContent=`Heading ${Math.round(n.heading)%360}° ${Yx(n.heading)}`,document.getElementById("windStrength").textContent=`Apparent wind ${n.apparentWind.toFixed(1)} kn`;const r=Math.round(hd(n)/pn);document.getElementById("trim").textContent=e===0?"No sail drive under bare poles":i==="In irons"?"Wind too far ahead":i==="Becalmed"?"Waiting for wind":Math.abs(s-r)<4?"Yards drawing well":`Best trim near ${r>0?"+":""}${r}°`}export{A as $,$x as A,Zx as B,wM as C,Xx as D,Rl as E,cd as F,SM as G,hd as H,EM as I,Kx as J,TM as K,AM as L,RM as M,Sd as N,pn as O,CM as P,_M as Q,Yv as R,$v as S,Zv as T,Yx as U,je as V,NM as W,m1 as X,ue as Y,Mn as Z,en as _,Qv as a,Vu as a$,is as a0,ts as a1,fn as a2,E1 as a3,zi as a4,Re as a5,pd as a6,Al as a7,UM as a8,Ki as a9,Ti as aA,Sn as aB,md as aC,C1 as aD,As as aE,We as aF,In as aG,Ni as aH,Oa as aI,eM as aJ,de as aK,Iu as aL,Kl as aM,Wl as aN,Vl as aO,mr as aP,Lu as aQ,Wu as aR,Ku as aS,ei as aT,Un as aU,Bs as aV,jv as aW,Ql as aX,hi as aY,El as aZ,op as a_,OM as aa,we as ab,di as ac,yn as ad,Jn as ae,vM as af,fM as ag,Rr as ah,He as ai,ss as aj,Xl as ak,kt as al,De as am,nM as an,be as ao,Zt as ap,sM as aq,iM as ar,bu as as,ct as at,BM as au,FM as av,kM as aw,PM as ax,cn as ay,tM as az,Xv as b,Fx as b$,WM as b0,VM as b1,XM as b2,Tr as b3,xa as b4,kh as b5,YM as b6,ua as b7,Gs as b8,LM as b9,Du as bA,tS as bB,st as bC,hS as bD,Iv as bE,lS as bF,nS as bG,iS as bH,aS as bI,xS as bJ,oS as bK,sS as bL,cS as bM,rS as bN,fS as bO,SS as bP,MS as bQ,dS as bR,Zh as bS,Nv as bT,_S as bU,eS as bV,wn as bW,vS as bX,yS as bY,bS as bZ,cM as b_,Qn as ba,DM as bb,IM as bc,oi as bd,rM as be,JM as bf,zn as bg,ZM as bh,GM as bi,HM as bj,$M as bk,QM as bl,lM as bm,Bh as bn,qM as bo,Vx as bp,gS as bq,mS as br,fi as bs,uS as bt,pS as bu,$h as bv,Xt as bw,Ce as bx,Us as by,pr as bz,xM as c,Hv as c0,jM as c1,yi as c2,uM as c3,wS as c4,Gv as c5,ES as c6,Jh as c7,Ox as c8,Ux as c9,Uo as ca,Sh as cb,ud as cc,ae as cd,Mv as ce,KM as cf,Sv as cg,Xu as ch,Ue as ci,zM as cj,yd as ck,W1 as cl,Fo as d,za as e,Kv as f,Ad as g,qv as h,mM as i,Hx as j,Ji as k,kx as l,Jv as m,Gx as n,gM as o,pM as p,Nx as q,hM as r,Wv as s,oM as t,aM as u,Mh as v,Vv as w,MM as x,bM as y,yM as z};
